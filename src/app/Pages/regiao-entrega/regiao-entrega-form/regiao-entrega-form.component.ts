import {
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Renderer2 } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { RegiaoEntregaService } from 'src/app/Business/DataServices/RegiaoEntregaService';
import { RegiaoEntregaItemService } from 'src/app/Business/DataServices/RegiaoEntregaItemService';
import { RegiaoEntrega } from 'src/app/Business/Models/regiao-entrega.model';
import { RegiaoEntregaItem } from 'src/app/Business/Models/regiao-entrega-item.model';
import { AuthService } from 'src/app/Business/Services/AuthService';
import * as JSZip from 'jszip';

@Component({
  selector: 'app-regiao-entrega-form',
  templateUrl: './regiao-entrega-form.component.html',
  providers: [RegiaoEntregaService, RegiaoEntregaItemService],
})
export class RegiaoEntregaFormComponent {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;

  submitted = false;
  form: FormGroup;
  title = 'REGIÃO DE ENTREGA';
  editMode = false;

  @Input() model: RegiaoEntrega | null;

  itemsList: RegiaoEntregaItem[] = [];
  showItemForm = false;
  editingItemId: string | null = null;
  itemForm: FormGroup | null = null;
  mapItemInitialized = false;
  mapItemLoading = false;
  private mapItem: any = null;
  private currentPolygonItem: any = null;

  simulacaoArquivos: { nome: string; wkts: string[] }[] = [];
  mapSimulacaoInitialized = false;
  mapSimulacaoLoading = false;
  private mapSimulacao: any = null;
  private polygonsSimulacao: any[] = [];
  private labelOverlaysSimulacao: any[] = [];
  private readonly simulacaoCores = ['#3388ff', '#33bb88', '#dd6644', '#aa44dd', '#ddaa00', '#22aacc'];

  mapTypeItem = 'clean';
  mapTypeSimulacao = 'clean';
  private readonly mapTypeCleanStyle = [
    { featureType: 'poi', elementType: 'all', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', elementType: 'all', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative', elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'water', elementType: 'labels', stylers: [{ visibility: 'simplified' }] },
  ];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2,
    private principalsService: RegiaoEntregaService,
    private itemService: RegiaoEntregaItemService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.Initialize();
  }

  Initialize(): void {
    this.submitted = false;
    if (this.model && this.model.id && this.model.id !== '') {
      this.editMode = true;
      this._get_record(this.model.id);
    } else {
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm(): void {
    this.form = this.fb.group({
      id: [this.model?.id],
      tenantId: [this.model?.tenantId],
      filialId: [this.model?.filialId],
      nome: [this.model?.nome ?? '', [Validators.required]],
      descricao: [this.model?.descricao ?? ''],
      ativo: [this.model?.ativo ?? true],
      ordem: [this.model?.ordem ?? null],
    });
    if (this.model?.id) {
      this.loadItems();
    }
  }

  get f() {
    return this.form.controls;
  }

  _get_newModel(): void {
    const tenantId = this.authService.getTenantSelecionada();
    this.model = {
      id: '',
      tenantId: tenantId || '',
      filialId: undefined,
      nome: '',
      descricao: '',
      ativo: true,
      ordem: undefined,
    } as RegiaoEntrega;
    this.createForm();
  }

  _get_record(id: string): void {
    this.editMode = true;
    this.principalsService.Load(id).subscribe((p) => {
      this.model = p;
      this.createForm();
    });
  }

  Back(): void {
    this.model = null;
    this.form = null;
    this.itemForm = null;
    this.showItemForm = false;
    this.simulacaoArquivos = [];
    this.OnCallBack.emit({ mode: 'back', result: '---' });
  }

  SaveEnd(): void {
    this.submitted = true;
    if (this.form.invalid) return;
    const vr = this.form.value;
    if (!vr.tenantId) {
      vr.tenantId = this.authService.getTenantSelecionada();
    }
    this.principalsService.InsertOrUpdate(vr).subscribe({
      next: (res) => {
        this.notifier.openToast('Informações salvas com sucesso!', 'Confirmado!', 'success');
        if (res?.id) {
          this.model = res as RegiaoEntrega;
          this.loadItems();
        }
      },
      error: (err) => {
        let errorMessage = 'Erro ao salvar registro.';
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMessage = err.error;
          } else if (err.error.message) {
            errorMessage = err.error.message;
          } else if (err.error.error && typeof err.error.error === 'string') {
            errorMessage = err.error.error;
          }
        } else if (err.message) {
          errorMessage = err.message;
        }
        this.notifier.openToast(errorMessage, 'Erro!', 'error');
      },
    });
  }

  loadItems(): void {
    if (!this.model?.id) return;
    this.itemService.ListByRegiaoEntrega(this.model.id).subscribe({
      next: (list) => {
        this.itemsList = list || [];
      },
      error: () => {
        this.itemsList = [];
      },
    });
  }

  createItemForm(item?: RegiaoEntregaItem): void {
    const tenantId = this.authService.getTenantSelecionada();
    this.itemForm = this.fb.group({
      id: [item?.id ?? ''],
      regiaoEntregaId: [this.model?.id ?? ''],
      tenantId: [tenantId ?? ''],
      filialId: [this.model?.filialId ?? null],
      nome: [item?.nome ?? '', [Validators.required]],
      descricao: [item?.descricao ?? ''],
      bordasWkt: [item?.bordasWkt ?? '', [Validators.required]],
      ativo: [item?.ativo ?? true],
      ordem: [item?.ordem ?? null],
    });
  }

  novoItem(): void {
    this.editingItemId = null;
    this.createItemForm();
    this.showItemForm = true;
  }

  editarItem(it: RegiaoEntregaItem): void {
    this.editingItemId = it.id;
    this.createItemForm(it);
    this.showItemForm = true;
  }

  cancelarItem(): void {
    this.showItemForm = false;
    this.editingItemId = null;
    this.itemForm = null;
  }

  salvarItem(): void {
    if (!this.itemForm || this.itemForm.invalid) return;
    const payload = { ...this.itemForm.value };
    this.itemService.InsertOrUpdate(payload).subscribe({
      next: () => {
        this.notifier.openToast('Item salvo com sucesso!', 'OK', 'success');
        this.loadItems();
        this.cancelarItem();
      },
      error: (err) => {
        const msg = typeof err.error === 'string' ? err.error : err.message || 'Erro ao salvar item.';
        this.notifier.openToast(msg, 'Erro!', 'error');
      },
    });
  }

  excluirItem(it: RegiaoEntregaItem): void {
    if (!confirm('Excluir este item?')) return;
    this.itemService.Delete([it.id]).subscribe({
      next: () => {
        this.notifier.openToast('Item excluído.', 'OK', 'success');
        this.loadItems();
      },
      error: (err) => {
        const msg = typeof err.error === 'string' ? err.error : err.message || 'Erro ao excluir.';
        this.notifier.openToast(msg, 'Erro!', 'error');
      },
    });
  }

  private loadScript(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.document.querySelector(`script[src="${url}"]`)) {
        resolve();
        return;
      }
      const script = this.renderer2.createElement('script');
      script.type = 'text/javascript';
      script.src = url;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Falha ao carregar script do mapa'));
      this.renderer2.appendChild(this.document.body, script);
    });
  }

  private pathToWkt(path: { lat: number; lng: number }[]): string {
    if (!path || path.length < 3) return '';
    const pts = path.map((p) => `${p.lng} ${p.lat}`);
    if (pts[0] !== pts[pts.length - 1]) pts.push(pts[0]);
    return `POLYGON((${pts.join(', ')}))`;
  }

  private wktToPath(wkt: string): { lat: number; lng: number }[] {
    if (!wkt || typeof wkt !== 'string') return [];
    const match = wkt.match(/POLYGON\s*\(\s*\(\s*(.+?)\s*\)\s*\)/is);
    if (!match) return [];
    const coords = match[1].split(',').map((s) => s.trim().split(/\s+/));
    return coords
      .filter((p) => p.length >= 2)
      .map((p) => ({ lng: parseFloat(p[0]), lat: parseFloat(p[1]) }));
  }

  private centroidOfPath(path: { lat: number; lng: number }[]): { lat: number; lng: number } | null {
    if (!path || path.length < 2) return null;
    let lat = 0;
    let lng = 0;
    const n = path.length;
    for (const p of path) {
      lat += p.lat;
      lng += p.lng;
    }
    return { lat: lat / n, lng: lng / n };
  }

  initMapForItem(): void {
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openToast('Configure a chave do Google Maps (api-key-maps) para usar o mapa.', 'Atenção', 'warning');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR&libraries=drawing`;
    this.mapItemLoading = true;
    this.loadScript(url)
      .then(() => {
        const mapEl = this.document.getElementById('mapRegiaoEntregaItem');
        if (!mapEl) {
          this.mapItemLoading = false;
          this.notifier.openToast('Elemento do mapa não encontrado.', 'Erro', 'error');
          return;
        }
        const g = (window as any).google;
        if (!g?.maps) {
          this.mapItemLoading = false;
          return;
        }
        if (this.currentPolygonItem) {
          this.currentPolygonItem.setMap(null);
          this.currentPolygonItem = null;
        }
        if (this.mapItem) this.mapItem = null;
        try {
          this.mapItem = new g.maps.Map(mapEl, {
            zoom: 10,
            center: { lat: -23.55, lng: -46.63 },
            mapTypeId: this.mapTypeItem === 'clean' ? 'roadmap' : this.mapTypeItem,
            mapTypeControl: false,
            streetViewControl: false,
          });
          this.registrarMapaLimpo(this.mapItem, g);
          if (this.mapTypeItem === 'clean') this.mapItem.setMapTypeId('clean');
          const drawingManager = new g.maps.drawing.DrawingManager({
            drawingMode: g.maps.drawing.OverlayType.POLYGON,
            drawingControl: true,
            drawingControlOptions: {
              position: g.maps.ControlPosition.TOP_CENTER,
              drawingModes: [g.maps.drawing.OverlayType.POLYGON],
            },
            polygonOptions: {
              fillColor: '#3388ff',
              fillOpacity: 0.3,
              strokeWeight: 2,
              strokeColor: '#3388ff',
              editable: false,
              draggable: false,
            },
          });
          drawingManager.setMap(this.mapItem);
          g.maps.event.addListener(drawingManager, 'polygoncomplete', (polygon: any) => {
            const path = polygon.getPath();
            const arr: { lat: number; lng: number }[] = [];
            for (let i = 0; i < path.getLength(); i++) {
              const p = path.getAt(i);
              arr.push({ lat: p.lat(), lng: p.lng() });
            }
            const wkt = this.pathToWkt(arr);
            if (wkt && this.itemForm) {
              this.itemForm.get('bordasWkt')?.setValue(wkt);
              this.itemForm.get('bordasWkt')?.updateValueAndValidity();
              this.drawWktOnMapItem(wkt);
            }
            polygon.setMap(null);
            this.notifier.openToast('Polígono definido. Campo WKT preenchido.', 'OK', 'success');
          });
          const wkt = this.itemForm?.get('bordasWkt')?.value;
          if (wkt && typeof wkt === 'string' && wkt.trim().toUpperCase().startsWith('POLYGON')) {
            this.drawWktOnMapItem(wkt);
          }
          this.mapItemInitialized = true;
        } catch (err) {
          this.notifier.openToast('Erro ao inicializar o mapa.', 'Erro', 'error');
        }
        this.mapItemLoading = false;
      })
      .catch(() => {
        this.mapItemLoading = false;
        this.notifier.openToast('Erro ao carregar o mapa.', 'Erro', 'error');
      });
  }

  private drawWktOnMapItem(wkt: string): void {
    const path = this.wktToPath(wkt);
    if (path.length < 3 || !this.mapItem) return;
    const g = (window as any).google;
    if (!g?.maps) return;
    if (this.currentPolygonItem) {
      this.currentPolygonItem.setMap(null);
      this.currentPolygonItem = null;
    }
    this.currentPolygonItem = new g.maps.Polygon({
      paths: path,
      map: this.mapItem,
      fillColor: '#3388ff',
      fillOpacity: 0.3,
      strokeWeight: 2,
      strokeColor: '#3388ff',
    });
    const bounds = new g.maps.LatLngBounds();
    path.forEach((p) => bounds.extend(p));
    this.mapItem.fitBounds(bounds, { top: 40, right: 40, bottom: 40, left: 40 });
  }

  clearMapItemPolygon(): void {
    if (this.currentPolygonItem) {
      this.currentPolygonItem.setMap(null);
      this.currentPolygonItem = null;
    }
    if (this.itemForm) {
      this.itemForm.get('bordasWkt')?.setValue('');
      this.itemForm.get('bordasWkt')?.updateValueAndValidity();
    }
    this.notifier.openToast('Polígono removido.', 'OK', 'info');
  }

  onImportItemFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file) return;
    const name = (file.name || '').toLowerCase();
    if (!name.endsWith('.kml') && !name.endsWith('.kmz')) {
      this.notifier.openToast('Selecione um arquivo .kml ou .kmz', 'Arquivo inválido', 'warning');
      input.value = '';
      return;
    }
    if (name.endsWith('.kml')) {
      const reader = new FileReader();
      reader.onload = () => {
        const text = reader.result as string;
        this.applyImportedWktForItem(this.parseKmlToWkt(text));
        input.value = '';
      };
      reader.readAsText(file, 'UTF-8');
    } else {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const buffer = reader.result as ArrayBuffer;
          const zip = await JSZip.loadAsync(buffer);
          const kmlEntry = Object.keys(zip.files).find((k) => k.toLowerCase().endsWith('.kml'));
          if (!kmlEntry) {
            this.notifier.openToast('Arquivo KMZ não contém um arquivo .kml', 'Erro', 'error');
            input.value = '';
            return;
          }
          const kmlText = await zip.files[kmlEntry].async('string');
          this.applyImportedWktForItem(this.parseKmlToWkt(kmlText));
        } catch (e) {
          this.notifier.openToast('Erro ao ler o arquivo KMZ. Verifique se o arquivo está correto.', 'Erro', 'error');
        }
        input.value = '';
      };
      reader.readAsArrayBuffer(file);
    }
  }

  private parseKmlToWkt(kmlText: string): string | null {
    if (!kmlText || typeof kmlText !== 'string') return null;
    const parser = new DOMParser();
    const doc = parser.parseFromString(kmlText, 'text/xml');
    const polygon = doc.querySelector('Polygon');
    const coordinatesEl = polygon
      ? polygon.querySelector('coordinates')
      : doc.querySelector('coordinates');
    if (!coordinatesEl || !coordinatesEl.textContent) return null;
    const raw = coordinatesEl.textContent.trim().replace(/\s+/g, ' ');
    const tokens = raw.split(' ').filter((s) => s.length > 0);
    const points: { lng: number; lat: number }[] = [];
    for (const t of tokens) {
      const parts = t.split(',');
      if (parts.length >= 2) {
        const lng = parseFloat(parts[0]);
        const lat = parseFloat(parts[1]);
        if (!Number.isNaN(lng) && !Number.isNaN(lat)) points.push({ lng, lat });
      }
    }
    if (points.length < 3) return null;
    const pts = points.map((p) => `${p.lng} ${p.lat}`);
    if (pts[0] !== pts[pts.length - 1]) pts.push(pts[0]);
    return `POLYGON((${pts.join(', ')}))`;
  }

  private applyImportedWktForItem(wkt: string | null): void {
    if (!wkt) {
      this.notifier.openToast('Nenhum polígono encontrado no arquivo.', 'Importação', 'warning');
      return;
    }
    if (!this.itemForm) return;
    this.itemForm.get('bordasWkt')?.setValue(wkt);
    this.itemForm.get('bordasWkt')?.updateValueAndValidity();
    if (this.mapItemInitialized && this.mapItem) {
      this.drawWktOnMapItem(wkt);
    }
    this.notifier.openToast('Polígono importado no item.', 'OK', 'success');
  }

  onSimulacaoFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input?.files;
    if (!files?.length) return;
    const promises: Promise<{ nome: string; wkts: string[] } | null>[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const nome = file.name || `Arquivo ${i + 1}`;
      const n = nome.toLowerCase();
      if (!n.endsWith('.kml') && !n.endsWith('.kmz')) continue;
      promises.push(this.lerArquivoSimulacao(file, nome));
    }
    input.value = '';
    if (promises.length === 0) return;
    Promise.all(promises).then((results) => {
      const adicionados = results.filter((r) => r != null && r.wkts.length > 0) as { nome: string; wkts: string[] }[];
      adicionados.forEach((a) => this.simulacaoArquivos.push(a));
      if (this.simulacaoArquivos.length > 0) {
        this.notifier.openToast(
          adicionados.length + ' arquivo(s) adicionado(s) à simulação. Carregue o mapa para visualizar.',
          'Simulação',
          'success'
        );
        if (this.mapSimulacaoInitialized && this.mapSimulacao) this.drawAllPolygonsSimulacao();
      }
    });
  }

  private lerArquivoSimulacao(file: File, nome: string): Promise<{ nome: string; wkts: string[] } | null> {
    const isKml = nome.toLowerCase().endsWith('.kml');
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (isKml) {
          const text = reader.result as string;
          const wkts = this.parseKmlToWktList(text);
          resolve(wkts.length > 0 ? { nome, wkts } : null);
        } else {
          const buffer = reader.result as ArrayBuffer;
          JSZip.loadAsync(buffer)
            .then((zip) => {
              const kmlEntry = Object.keys(zip.files).find((k) => k.toLowerCase().endsWith('.kml'));
              if (!kmlEntry) return null;
              return zip.files[kmlEntry].async('string');
            })
            .then((kmlText) => {
              if (!kmlText) { resolve(null); return; }
              const wkts = this.parseKmlToWktList(kmlText);
              resolve(wkts.length > 0 ? { nome, wkts } : null);
            })
            .catch(() => resolve(null));
        }
      };
      if (isKml) reader.readAsText(file, 'UTF-8');
      else reader.readAsArrayBuffer(file);
    });
  }

  private parseKmlToWktList(kmlText: string): string[] {
    if (!kmlText || typeof kmlText !== 'string') return [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(kmlText, 'text/xml');
    const polygons = doc.querySelectorAll('Polygon');
    const result: string[] = [];
    polygons.forEach((polyEl) => {
      const coordinatesEl = polyEl.querySelector('coordinates');
      if (!coordinatesEl?.textContent) return;
      const raw = coordinatesEl.textContent.trim().replace(/\s+/g, ' ');
      const tokens = raw.split(' ').filter((s) => s.length > 0);
      const points: { lng: number; lat: number }[] = [];
      for (const t of tokens) {
        const parts = t.split(',');
        if (parts.length >= 2) {
          const lng = parseFloat(parts[0]);
          const lat = parseFloat(parts[1]);
          if (!Number.isNaN(lng) && !Number.isNaN(lat)) points.push({ lng, lat });
        }
      }
      if (points.length >= 3) {
        const pts = points.map((p) => `${p.lng} ${p.lat}`);
        if (pts[0] !== pts[pts.length - 1]) pts.push(pts[0]);
        result.push(`POLYGON((${pts.join(', ')}))`);
      }
    });
    if (result.length === 0) {
      const single = this.parseKmlToWkt(kmlText);
      if (single) result.push(single);
    }
    return result;
  }

  initMapSimulacao(): void {
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openToast('Configure a chave do Google Maps (api-key-maps) para usar o mapa.', 'Atenção', 'warning');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR`;
    this.mapSimulacaoLoading = true;
    this.loadScript(url)
      .then(() => {
        const mapEl = this.document.getElementById('mapRegiaoEntregaSimulacao');
        if (!mapEl) {
          this.mapSimulacaoLoading = false;
          return;
        }
        const g = (window as any).google;
        if (!g?.maps) {
          this.mapSimulacaoLoading = false;
          return;
        }
        this.polygonsSimulacao.forEach((p) => p.setMap(null));
        this.polygonsSimulacao = [];
        if (this.mapSimulacao) this.mapSimulacao = null;
        this.mapSimulacao = new g.maps.Map(mapEl, {
          zoom: 10,
          center: { lat: -23.55, lng: -46.63 },
          mapTypeId: this.mapTypeSimulacao === 'clean' ? 'roadmap' : this.mapTypeSimulacao,
          mapTypeControl: false,
          streetViewControl: false,
        });
        this.registrarMapaLimpo(this.mapSimulacao, g);
        if (this.mapTypeSimulacao === 'clean') this.mapSimulacao.setMapTypeId('clean');
        this.mapSimulacaoInitialized = true;
        this.drawAllPolygonsSimulacao();
        this.mapSimulacaoLoading = false;
      })
      .catch(() => {
        this.mapSimulacaoLoading = false;
        this.notifier.openToast('Erro ao carregar o mapa.', 'Erro', 'error');
      });
  }

  private drawAllPolygonsSimulacao(): void {
    if (!this.mapSimulacao) return;
    const g = (window as any).google;
    if (!g?.maps) return;
    this.polygonsSimulacao.forEach((p) => p.setMap(null));
    this.polygonsSimulacao = [];
    this.removeLabelOverlaysSimulacao();
    const bounds = new g.maps.LatLngBounds();
    let hasAny = false;
    this.simulacaoArquivos.forEach((arq, idxArq) => {
      const cor = this.simulacaoCores[idxArq % this.simulacaoCores.length];
      let firstPath: { lat: number; lng: number }[] | null = null;
      arq.wkts.forEach((wkt) => {
        const path = this.wktToPath(wkt);
        if (path.length < 3) return;
        if (!firstPath) firstPath = path;
        const poly = new g.maps.Polygon({
          paths: path,
          map: this.mapSimulacao,
          fillColor: cor,
          fillOpacity: 0.35,
          strokeWeight: 2,
          strokeColor: cor,
        });
        this.polygonsSimulacao.push(poly);
        path.forEach((p) => bounds.extend(p));
        hasAny = true;
      });
      const pos = firstPath ? this.centroidOfPath(firstPath) : null;
      if (pos && arq.nome) {
        const overlay = this.createLabelOverlaySimulacao(g, pos, arq.nome, cor);
        if (overlay) this.labelOverlaysSimulacao.push(overlay);
      }
    });
    if (hasAny) this.mapSimulacao.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
  }

  private removeLabelOverlaysSimulacao(): void {
    this.labelOverlaysSimulacao.forEach((o) => {
      if (o?.setMap) o.setMap(null);
    });
    this.labelOverlaysSimulacao = [];
  }

  private createLabelOverlaySimulacao(
    g: any,
    position: { lat: number; lng: number },
    nome: string,
    cor: string
  ): any {
    const self = this;
    const overlay = new (class extends g.maps.OverlayView {
      div: HTMLDivElement | null = null;
      position: { lat: number; lng: number };
      nome: string;
      cor: string;
      constructor(pos: { lat: number; lng: number }, n: string, c: string) {
        super();
        this.position = pos;
        this.nome = n;
        this.cor = c;
      }
      onAdd() {
        this.div = self.document.createElement('div');
        this.div.style.cssText =
          'position:absolute;background:white;border:1px solid #ccc;border-radius:4px;padding:4px 8px;font-size:12px;white-space:nowrap;max-width:180px;overflow:hidden;text-overflow:ellipsis;box-shadow:0 1px 3px rgba(0,0,0,0.2);z-index:10;';
        this.div.innerHTML =
          '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:middle;background:' +
          this.cor +
          ';"></span><span style="vertical-align:middle;">' +
          this.nome.replace(/</g, '&lt;').replace(/>/g, '&gt;') +
          '</span>';
        const panes = this.getPanes();
        if (panes?.floatPane) panes.floatPane.appendChild(this.div);
      }
      draw() {
        if (!this.div || !this.getMap()) return;
        const proj = this.getProjection();
        if (!proj) return;
        const point = proj.fromLatLngToDivPixel(new g.maps.LatLng(this.position.lat, this.position.lng));
        if (point) {
          this.div.style.left = point.x + 'px';
          this.div.style.top = point.y + 'px';
          this.div.style.transform = 'translate(-50%, -100%)';
        }
      }
      onRemove() {
        if (this.div?.parentNode) this.div.parentNode.removeChild(this.div);
        this.div = null;
      }
    })(position, nome, cor);
    overlay.setMap(this.mapSimulacao);
    return overlay;
  }

  removerSimulacaoArquivo(index: number): void {
    this.simulacaoArquivos.splice(index, 1);
    if (this.mapSimulacaoInitialized && this.mapSimulacao) this.drawAllPolygonsSimulacao();
  }

  limparSimulacao(): void {
    this.simulacaoArquivos = [];
    if (this.mapSimulacao) {
      this.polygonsSimulacao.forEach((p) => p.setMap(null));
      this.polygonsSimulacao = [];
      this.removeLabelOverlaysSimulacao();
    }
    this.notifier.openToast('Simulação limpa.', 'OK', 'info');
  }

  private registrarMapaLimpo(map: any, g: any): void {
    if (!map || !g?.maps?.StyledMapType) return;
    const styled = new g.maps.StyledMapType(this.mapTypeCleanStyle, { name: 'Mapa limpo' });
    map.mapTypes.set('clean', styled);
  }

  setMapTypeItem(type: string): void {
    this.mapTypeItem = type;
    if (!this.mapItem) return;
    this.mapItem.setMapTypeId(type === 'clean' ? 'clean' : type);
  }

  setMapTypeSimulacao(type: string): void {
    this.mapTypeSimulacao = type;
    if (!this.mapSimulacao) return;
    this.mapSimulacao.setMapTypeId(type === 'clean' ? 'clean' : type);
  }
}
