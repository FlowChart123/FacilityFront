import {
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Renderer2 } from '@angular/core';
import { RegiaoBaseService } from 'src/app/Business/DataServices/RegiaoBaseService';
import { RegiaoBaseItemService } from 'src/app/Business/DataServices/RegiaoBaseItemService';
import { RegiaoBase } from 'src/app/Business/Models/regiao-base';
import { RegiaoBaseItem } from 'src/app/Business/Models/regiao-base-item.model';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import * as JSZip from 'jszip';

@Component({
  selector: 'app-regiao-base-form',
  templateUrl: './regiao-base-form.component.html',
  providers: [RegiaoBaseService, RegiaoBaseItemService]
})
export class RegiaoBaseFormComponent {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('importItemFileInput') importItemFileInputRef: ElementRef<HTMLInputElement> | null = null;
  @Input() model: RegiaoBase | null;

  private multiImportMode = false;

  submitted = false;
  form: FormGroup | null = null;
  title = 'REGIÃO BASE';
  editMode = false;

  itemsList: RegiaoBaseItem[] = [];
  showItemForm = false;
  editingItemId: string | null = null;
  itemForm: FormGroup | null = null;

  mapAllItemsInitialized = false;
  mapAllItemsLoading = false;
  showMarkersOnMap = true;
  private mapAllItems: any = null;
  private polygonsAllItems: any[] = [];
  private labelOverlaysAllItems: any[] = [];
  mapTypeAllItems = 'clean';
  private readonly coresItens = ['#3388ff', '#33bb88', '#dd6644', '#aa44dd', '#ddaa00', '#22aacc', '#886600', '#0088aa'];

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
    private principalsService: RegiaoBaseService,
    private itemService: RegiaoBaseItemService,
    private fb: FormBuilder,
    private notifier: NotificationService
  ) {}

  ngOnInit(): void {
    this.Initialize();
  }

  get f() {
    return this.form?.controls ?? {};
  }

  Initialize() {
    this.submitted = false;
    if (this.model?.id) {
      this.editMode = true;
      this._get_record(this.model.id);
    } else {
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    this.form = this.fb.group({
      id: [this.model?.id],
      nome: [this.model?.nome ?? '', [Validators.required]],
      descricao: [this.model?.descricao ?? ''],
      ativo: [this.model?.ativo ?? true]
    });
    if (this.model?.id) {
      this.loadItems();
    }
  }

  loadItems(): void {
    if (!this.model?.id) return;
    this.itemService.ListByRegiaoBase(this.model.id).subscribe({
      next: (list) => {
        this.itemsList = list || [];
        if (this.mapAllItemsInitialized && this.mapAllItems) {
          this.drawAllItemsOnMap();
        }
      },
      error: () => {
        this.itemsList = [];
      },
    });
  }

  createItemForm(item?: RegiaoBaseItem): void {
    this.itemForm = this.fb.group({
      id: [item?.id ?? ''],
      regiaoBaseId: [this.model?.id ?? ''],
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

  editarItem(it: RegiaoBaseItem): void {
    this.editingItemId = it.id ?? null;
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
    const vr = this.itemForm.value;
    const payload: RegiaoBaseItem = {
      id: vr.id || undefined,
      regiaoBaseId: this.model!.id!,
      nome: vr.nome,
      descricao: vr.descricao ?? '',
      bordasWkt: vr.bordasWkt ?? '',
      ativo: vr.ativo ?? true,
      ordem: vr.ordem ?? undefined,
    };
    this.itemService.InsertOrUpdate(payload).subscribe({
      next: () => {
        this.notifier.openToast('Item salvo com sucesso!', 'OK', 'success');
        this.loadItems();
        this.cancelarItem();
      },
      error: (err) => {
        const body = err?.error;
        const msg = typeof body === 'string' ? body : (body?.message || err?.message || 'Erro ao salvar item.');
        this.notifier.openToast(msg, 'Erro!', 'error');
      },
    });
  }

  excluirItem(it: RegiaoBaseItem): void {
    if (!it.id || !confirm('Excluir este item?')) return;
    this.itemService.Delete([it.id]).subscribe({
      next: () => {
        this.notifier.openToast('Item excluído.', 'OK', 'success');
        this.loadItems();
      },
      error: (err) => {
        const body = err?.error;
        const msg = typeof body === 'string' ? body : (body?.message || err?.message || 'Erro ao excluir.');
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

  private wktToPath(wkt: string): { lat: number; lng: number }[] {
    if (!wkt || typeof wkt !== 'string') return [];
    const match = wkt.match(/POLYGON\s*\(\s*\(\s*(.+?)\s*\)\s*\)/is);
    if (!match) return [];
    const coords = match[1].split(',').map((s) => s.trim().split(/\s+/));
    return coords
      .filter((p) => p.length >= 2)
      .map((p) => ({ lng: parseFloat(p[0]), lat: parseFloat(p[1]) }));
  }

  triggerImportItemFile(multi: boolean): void {
    this.multiImportMode = multi;
    this.importItemFileInputRef?.nativeElement?.click();
  }

  onImportItemFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input?.files;
    if (!files?.length) return;
    const useMulti = this.multiImportMode || files.length > 1;
    this.multiImportMode = false;
    if (useMulti) {
      this.onImportMultiItemFiles(event);
    } else {
      this.onImportItemFile(event);
    }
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
    const fileName = file.name || '';
    if (name.endsWith('.kml')) {
      const reader = new FileReader();
      reader.onload = () => {
        const text = reader.result as string;
        this.applyImportedWktForItem(this.parseKmlToWkt(text), fileName);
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
          const nameToUse = fileName || kmlEntry.split('/').pop() || kmlEntry;
          this.applyImportedWktForItem(this.parseKmlToWkt(kmlText), nameToUse);
        } catch (e) {
          this.notifier.openToast('Erro ao ler o arquivo KMZ. Verifique se o arquivo está correto.', 'Erro', 'error');
        }
        input.value = '';
      };
      reader.readAsArrayBuffer(file);
    }
  }

  onImportMultiItemFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input?.files;
    if (!files?.length) return;
    if (!this.model?.id) {
      this.notifier.openToast('Salve a região base na aba Principal antes de importar vários arquivos.', 'Atenção', 'warning');
      input.value = '';
      return;
    }
    const regiaoBaseId = this.model.id;
    const fileList: File[] = Array.from(files).filter((f) => {
      const n = (f.name || '').toLowerCase();
      return n.endsWith('.kml') || n.endsWith('.kmz');
    });
    if (fileList.length === 0) {
      this.notifier.openToast('Nenhum arquivo .kml ou .kmz válido.', 'Arquivo inválido', 'warning');
      input.value = '';
      return;
    }
    this.importMultiItemFilesProcess(fileList, regiaoBaseId, 0, 0, () => {
      input.value = '';
      this.loadItems();
      if (this.mapAllItemsInitialized && this.mapAllItems) {
        this.drawAllItemsOnMap();
      }
    });
  }

  private importMultiItemFilesProcess(
    fileList: File[],
    regiaoBaseId: string,
    index: number,
    createdCount: number,
    onComplete: () => void
  ): void {
    if (index >= fileList.length) {
      this.notifier.openToast(
        `${createdCount} item(ns) criado(s) e adicionado(s) ao mapa.`,
        'Importação',
        createdCount > 0 ? 'success' : 'info'
      );
      onComplete();
      return;
    }
    const file = fileList[index];
    const fileName = file.name || `arquivo_${index + 1}`;
    const nomeSemExtensao = fileName.replace(/\.[kK][mM][lLzZ]$/, '').trim() || fileName;
    const isKml = (file.name || '').toLowerCase().endsWith('.kml');
    const readNext = (countIncrement = 0) =>
      this.importMultiItemFilesProcess(fileList, regiaoBaseId, index + 1, createdCount + countIncrement, onComplete);
    const createAndNext = (wkt: string) => {
      const payload: RegiaoBaseItem = {
        regiaoBaseId,
        nome: nomeSemExtensao,
        descricao: fileName,
        bordasWkt: wkt,
        ativo: true,
      };
      this.itemService.Insert(payload).subscribe({
        next: () => readNext(1),
        error: (err) => {
          const msg = typeof err?.error === 'string' ? err.error : err?.message || 'Erro ao salvar item.';
          this.notifier.openToast(`${fileName}: ${msg}`, 'Erro', 'error');
          readNext(0);
        },
      });
    };
    if (isKml) {
      const reader = new FileReader();
      reader.onload = () => {
        const wkt = this.parseKmlToWkt(reader.result as string);
        if (wkt) {
          createAndNext(wkt);
        } else {
          this.notifier.openToast(`${fileName}: nenhum polígono encontrado.`, 'Aviso', 'warning');
          this.importMultiItemFilesProcess(fileList, regiaoBaseId, index + 1, createdCount, onComplete);
        }
      };
      reader.readAsText(file, 'UTF-8');
    } else {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const zip = await JSZip.loadAsync(reader.result as ArrayBuffer);
          const kmlEntry = Object.keys(zip.files).find((k) => k.toLowerCase().endsWith('.kml'));
          if (!kmlEntry) {
            this.notifier.openToast(`${fileName}: KMZ sem .kml.`, 'Aviso', 'warning');
            readNext();
            return;
          }
          const kmlText = await zip.files[kmlEntry].async('string');
          const wkt = this.parseKmlToWkt(kmlText);
          if (wkt) {
            createAndNext(wkt);
          } else {
            this.notifier.openToast(`${fileName}: nenhum polígono encontrado.`, 'Aviso', 'warning');
            readNext();
          }
        } catch (e) {
          this.notifier.openToast(`${fileName}: erro ao ler KMZ.`, 'Erro', 'error');
          readNext();
        }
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

  private applyImportedWktForItem(wkt: string | null, fileName?: string): void {
    if (!wkt) {
      this.notifier.openToast('Nenhum polígono encontrado no arquivo.', 'Importação', 'warning');
      return;
    }
    if (!this.itemForm) return;
    this.itemForm.get('bordasWkt')?.setValue(wkt);
    this.itemForm.get('bordasWkt')?.updateValueAndValidity();
    if (fileName && fileName.trim()) {
      const nomeSemExtensao = fileName.replace(/\.[kK][mM][lLzZ]$/, '').trim() || fileName;
      this.itemForm.get('nome')?.setValue(nomeSemExtensao);
      this.itemForm.get('nome')?.updateValueAndValidity();
      this.itemForm.get('descricao')?.setValue(fileName);
      this.itemForm.get('descricao')?.updateValueAndValidity();
    }
    this.notifier.openToast('Polígono importado. Nome e descrição preenchidos com o nome do arquivo. Salve o item.', 'OK', 'success');
  }

  private registrarMapaLimpo(map: any, g: any): void {
    if (!map || !g?.maps?.StyledMapType) return;
    const styled = new g.maps.StyledMapType(this.mapTypeCleanStyle, { name: 'Mapa limpo' });
    map.mapTypes.set('clean', styled);
  }

  private centroidOfPath(path: { lat: number; lng: number }[]): { lat: number; lng: number } | null {
    if (!path || path.length < 2) return null;
    let lat = 0;
    let lng = 0;
    for (const p of path) {
      lat += p.lat;
      lng += p.lng;
    }
    return { lat: lat / path.length, lng: lng / path.length };
  }

  initMapAllItems(): void {
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openToast('Configure a chave do Google Maps (api-key-maps) para usar o mapa.', 'Atenção', 'warning');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR`;
    this.mapAllItemsLoading = true;
    this.loadScript(url)
      .then(() => {
        const mapEl = this.document.getElementById('mapRegiaoBaseAllItems');
        if (!mapEl) {
          this.mapAllItemsLoading = false;
          this.notifier.openToast('Elemento do mapa não encontrado.', 'Erro', 'error');
          return;
        }
        const g = (window as any).google;
        if (!g?.maps) {
          this.mapAllItemsLoading = false;
          return;
        }
        this.polygonsAllItems.forEach((p) => p.setMap(null));
        this.polygonsAllItems = [];
        if (this.mapAllItems) this.mapAllItems = null;
        try {
          this.mapAllItems = new g.maps.Map(mapEl, {
            zoom: 10,
            center: { lat: -23.55, lng: -46.63 },
            mapTypeId: this.mapTypeAllItems === 'clean' ? 'roadmap' : this.mapTypeAllItems,
            mapTypeControl: false,
            streetViewControl: false,
          });
          this.registrarMapaLimpo(this.mapAllItems, g);
          if (this.mapTypeAllItems === 'clean') this.mapAllItems.setMapTypeId('clean');
          this.mapAllItemsInitialized = true;
          this.drawAllItemsOnMap();
          this.notifier.openToast('Mapa carregado. Todos os itens com polígono são exibidos.', 'OK', 'success');
        } catch (err) {
          this.notifier.openToast('Erro ao inicializar o mapa.', 'Erro', 'error');
        }
        this.mapAllItemsLoading = false;
      })
      .catch(() => {
        this.mapAllItemsLoading = false;
        this.notifier.openToast('Erro ao carregar o mapa.', 'Erro', 'error');
      });
  }

  private drawAllItemsOnMap(): void {
    if (!this.mapAllItems) return;
    const g = (window as any).google;
    if (!g?.maps) return;
    this.polygonsAllItems.forEach((p) => p.setMap(null));
    this.polygonsAllItems = [];
    this.removeLabelOverlaysAllItems();
    const bounds = new g.maps.LatLngBounds();
    let hasAny = false;
    this.itemsList.forEach((item, idx) => {
      const wkt = item.bordasWkt;
      if (!wkt || typeof wkt !== 'string' || !wkt.trim().toUpperCase().startsWith('POLYGON')) return;
      const path = this.wktToPath(wkt);
      if (path.length < 3) return;
      const cor = this.coresItens[idx % this.coresItens.length];
      const poly = new g.maps.Polygon({
        paths: path,
        map: this.mapAllItems,
        fillColor: cor,
        fillOpacity: 0.35,
        strokeWeight: 2,
        strokeColor: cor,
      });
      this.polygonsAllItems.push(poly);
      path.forEach((p) => bounds.extend(p));
      hasAny = true;
      const pos = this.centroidOfPath(path);
      if (pos && item.nome) {
        const overlay = this.createLabelOverlayAllItems(g, pos, item.nome, cor);
        if (overlay) this.labelOverlaysAllItems.push(overlay);
      }
    });
    if (hasAny) {
      this.mapAllItems.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
    }
  }

  private removeLabelOverlaysAllItems(): void {
    this.labelOverlaysAllItems.forEach((o) => {
      if (o?.setMap) o.setMap(null);
    });
    this.labelOverlaysAllItems = [];
  }

  private createLabelOverlayAllItems(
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
    overlay.setMap(this.showMarkersOnMap ? this.mapAllItems : null);
    return overlay;
  }

  updateMarkersVisibility(): void {
    if (!this.mapAllItems) return;
    this.labelOverlaysAllItems.forEach((o) => {
      if (o?.setMap) o.setMap(this.showMarkersOnMap ? this.mapAllItems : null);
    });
  }

  setMapTypeAllItems(type: string): void {
    this.mapTypeAllItems = type;
    if (!this.mapAllItems) return;
    this.mapAllItems.setMapTypeId(type === 'clean' ? 'clean' : type);
  }

  _get_newModel() {
    this.model = {
      nome: '',
      descricao: '',
      ativo: true
    } as RegiaoBase;
    this.createForm();
  }

  _get_record(id: string) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;
      this.createForm();
    });
  }

  Back() {
    this.model = null;
    this.form = null;
    this.itemForm = null;
    this.showItemForm = false;
    this.itemsList = [];
    this.OnCallBack.emit({ mode: 'back', result: '---' });
  }

  SaveEnd() {
    this.submitted = true;
    if (this.form?.invalid) return;
    const vr = this.form?.value;
    // Enviar em PascalCase para o back-end .NET
    const payload: any = {
      Nome: vr.nome,
      Descricao: vr.descricao ?? '',
      Ativo: vr.ativo ?? true
    };
    if (vr.id) {
      payload.id = vr.id;
      payload.Id = vr.id;
    }
    this.principalsService.InsertOrUpdate(payload).subscribe({
      next: (res) => {
        this.notifier.openToast('Informações salvas com sucesso!', 'Confirmado!', 'success');
        this.OnCallBack.emit({ mode: 'saved' });
        if (res?.id) {
          this.model = { ...this.model!, id: res.id, nome: res.nome, descricao: res.descricao, ativo: res.ativo };
          this.loadItems();
        } else if (!this.model?.id) {
          this.Back();
        }
      },
      error: (err) => {
        const body = err?.error;
        const msg = typeof body === 'string' ? body : (body?.message || err?.message || 'Não foi possível salvar.');
        this.notifier.openToast(msg, 'Erro', 'error');
      }
    });
  }
}
