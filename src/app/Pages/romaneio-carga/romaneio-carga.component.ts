import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { forkJoin } from 'rxjs';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { RomaneioService } from 'src/app/Business/DataServices/RomaneioService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { RomaneioCargaResultDto, RomaneioCargaDocumentoResultDto, RomaneioCargaParadaResultDto } from 'src/app/Business/Models/romaneio-carga.model';
import { environment } from 'src/environments/environment';

declare var RenderDinamico: (data: any, color: string, zIndex: number) => void;

/** Cores distintas por romaneio no mapa (rota + marcadores). */
const MAP_COLORS = ['#0000CC', '#CC0000', '#00AA00', '#9932CC', '#FF8C00', '#008B8B', '#8B4513', '#4B0082', '#DC143C', '#2E8B57'];

interface GeoJsonLineString {
  type: string;
  coordinates: [number, number][];
}

@Component({
  selector: 'app-romaneio-carga',
  templateUrl: './romaneio-carga.component.html',
  providers: [RomaneioService]
})
export class RomaneioCargaComponent extends BasePageComponent implements OnInit {
  cargas: RomaneioCargaResultDto[] = [];
  documentos: RomaneioCargaDocumentoResultDto[] = [];
  selectedRomaneio: RomaneioCargaResultDto | null = null;
  loadingCargas = false;
  loadingDocumentos = false;
  paradas: RomaneioCargaParadaResultDto[] = [];
  loadingParadas = false;
  romaneioStatusId = 5;
  hasTenantFilial = false;
  mapLoaded = false;
  /** IDs dos romaneios marcados para exibir no mapa. */
  selectedForMapIds = new Set<string>();
  loadingMap = false;
  private routePolylines: any[] = [];
  private paradaMarkers: any[] = [];
  private romaneioMap: any = null;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2,
    private romaneioService: RomaneioService,
    private notifier: NotificationService
  ) {
    super();
  }

  ngOnInit(): void {
    this.hasTenantFilial = !!(localStorage.getItem('tenant-selecionada') && localStorage.getItem('filial-selecionada'));
    this.loadCargas();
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

  private clearMapRoute(): void {
    if (typeof RenderDinamico === 'function') {
      RenderDinamico(null, '#0000CC', 1);
    }
    this.routePolylines.forEach(p => { if (p) p.setMap(null); });
    this.routePolylines = [];
    this.paradaMarkers.forEach(m => m.setMap(null));
    this.paradaMarkers = [];
  }

  /** Marca/desmarca romaneio para exibir no mapa (evita propagar clique da linha). */
  toggleRomaneioForMap(event: Event, item: RomaneioCargaResultDto): void {
    event.stopPropagation();
    if (this.selectedForMapIds.has(item.id)) {
      this.selectedForMapIds.delete(item.id);
    } else {
      this.selectedForMapIds.add(item.id);
    }
    this.selectedForMapIds = new Set(this.selectedForMapIds);
  }

  /** Retorna true se o romaneio está marcado para o mapa. */
  isSelectedForMap(romaneioId: string): boolean {
    return this.selectedForMapIds.has(romaneioId);
  }

  /** Quantidade de romaneios marcados para o mapa. */
  get selectedForMapCount(): number {
    return this.selectedForMapIds.size;
  }

  /** Normaliza paradas da API (PascalCase ou camelCase) para camelCase. */
  private normalizeParadas(list: any[]): RomaneioCargaParadaResultDto[] {
    return list.map(p => ({
      paradaOrdem: p.paradaOrdem ?? p.ParadaOrdem,
      cnpjCpf: p.cnpjCpf ?? p.CnpjCpf,
      destinatario: p.destinatario ?? p.Destinatario,
      enderecoServicoId: p.enderecoServicoId ?? p.EnderecoServicoId,
      tipo: p.tipo ?? p.Tipo,
      logradouro: p.logradouro ?? p.Logradouro,
      numero: p.numero ?? p.Numero,
      complemento: p.complemento ?? p.Complemento,
      municipio: p.municipio ?? p.Municipio,
      uf: p.uf ?? p.Uf,
      bairro: p.bairro ?? p.Bairro,
      cep: p.cep ?? p.Cep,
      latitude: p.latitude ?? p.Latitude,
      longitude: p.longitude ?? p.Longitude,
      totalDocs: p.totalDocs ?? p.TotalDocs,
      servico: p.servico ?? p.Servico,
      servicosFinalizados: p.servicosFinalizados ?? p.ServicosFinalizados,
      valorNota: p.valorNota ?? p.ValorNota,
      pesoBruto: p.pesoBruto ?? p.PesoBruto,
      volumes: p.volumes ?? p.Volumes
    }));
  }

  /** Acesso a parada aceitando camelCase ou PascalCase (API pode retornar qualquer um). */
  private paradaVal<T>(p: any, key: string): T | undefined {
    const v = p[key];
    if (v !== undefined && v !== null) return v as T;
    const pascal = key.charAt(0).toUpperCase() + key.slice(1);
    return p[pascal] as T | undefined;
  }

  private buildParadaInfoContent(p: any): string {
    const ordem = this.paradaVal<number>(p, 'paradaOrdem');
    const parts: string[] = [
      ordem != null ? `<strong>Parada ${ordem}</strong>` : '',
      this.paradaVal<string>(p, 'destinatario') ? `Cliente: ${this.paradaVal(p, 'destinatario')}` : '',
      this.paradaVal<string>(p, 'cnpjCpf') ? `CNPJ/CPF: ${this.paradaVal(p, 'cnpjCpf')}` : '',
      [this.paradaVal(p, 'tipo'), this.paradaVal(p, 'logradouro'), this.paradaVal(p, 'numero')].filter(Boolean).join(', '),
      this.paradaVal<string>(p, 'complemento') ? `Complemento: ${this.paradaVal(p, 'complemento')}` : '',
      this.paradaVal<string>(p, 'bairro') ? `Bairro: ${this.paradaVal(p, 'bairro')}` : '',
      this.paradaVal(p, 'municipio') && this.paradaVal(p, 'uf') ? `${this.paradaVal(p, 'municipio')} / ${this.paradaVal(p, 'uf')}` : (this.paradaVal(p, 'municipio') || this.paradaVal(p, 'uf') || ''),
      this.paradaVal<string>(p, 'cep') ? `CEP: ${this.paradaVal(p, 'cep')}` : '',
      this.paradaVal<number>(p, 'totalDocs') != null ? `Documentos: ${this.paradaVal(p, 'totalDocs')}` : '',
      this.paradaVal<number>(p, 'volumes') != null ? `Volumes: ${this.paradaVal(p, 'volumes')}` : ''
    ];
    return parts.filter(Boolean).join('<br/>');
  }

  private drawParadasOnMap(map: any, paradas: any[], color: string): void {
    const g = (window as any).google;
    if (!g || !g.maps) return;
    paradas.forEach(p => {
      const lat = this.paradaVal<number>(p, 'latitude');
      const lng = this.paradaVal<number>(p, 'longitude');
      if (lat == null || lng == null) return;
      const position = { lat: Number(lat), lng: Number(lng) };
      const ordem = this.paradaVal<number>(p, 'paradaOrdem');
      const dest = this.paradaVal<string>(p, 'destinatario');
      const marker = new g.maps.Marker({
        position,
        map,
        title: `Parada ${ordem ?? '?'} - ${dest || 'Sem nome'}`,
        label: { text: String(ordem ?? '?'), color: 'white' },
        icon: {
          path: g.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: color,
          fillOpacity: 1,
          strokeColor: '#fff',
          strokeWeight: 2
        }
      });
      const content = this.buildParadaInfoContent(p);
      const info = new g.maps.InfoWindow({ content });
      marker.addListener('click', () => {
        this.paradaMarkers.forEach(m => { try { (m as any).info?.close(); } catch { } });
        info.open(map, marker);
        (marker as any).info = info;
      });
      this.paradaMarkers.push(marker);
    });
  }

  private drawLineStringOnMap(map: any, geoJson: GeoJsonLineString, color: string): { path: { lat: number; lng: number }[] } | null {
    if (!geoJson.coordinates || geoJson.coordinates.length < 2) return null;
    const path = geoJson.coordinates.map(([lng, lat]) => ({ lat, lng }));
    const g = (window as any).google;
    if (!g || !g.maps) return null;
    const polyline = new g.maps.Polyline({
      path,
      geodesic: true,
      strokeColor: color,
      strokeOpacity: 0.9,
      strokeWeight: 5,
      map
    });
    this.routePolylines.push(polyline);
    return { path };
  }

  private initAndRenderMap(roteirizacaoJson: string | null, paradas: RomaneioCargaParadaResultDto[]): void {
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openOnly('Configure a chave do Google Maps (api-key-maps) para exibir o mapa.', 'Atenção', 'warning', 'romaneio-carga-map-key');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR`;
    this.loadScript(url).then(() => {
      let attempts = 0;
      const maxAttempts = 30;
      const tryRender = () => {
        const mapEl = this.document.getElementById('mapRomaneioCarga');
        if (!mapEl && attempts < maxAttempts) {
          attempts++;
          setTimeout(tryRender, 100);
          return;
        }
        if (!mapEl) return;
        const g = (window as any).google;
        if (!g?.maps) return;
        this.clearMapRoute();
        try {
          this.romaneioMap = new g.maps.Map(mapEl, {
            zoom: 12,
            center: { lat: -23.55, lng: -46.63 },
            mapTypeId: 'roadmap',
            scrollwheel: true,
            mapTypeControl: true,
            streetViewControl: false
          });
          this.mapLoaded = true;
          const bounds = new g.maps.LatLngBounds();
          if (roteirizacaoJson) {
            const data = JSON.parse(roteirizacaoJson) as any;
            if (data?.type === 'LineString' && Array.isArray(data.coordinates)) {
              const result = this.drawLineStringOnMap(this.romaneioMap, data, '#0000CC');
              if (result?.path) result.path.forEach((p: { lat: number; lng: number }) => bounds.extend(p));
            } else if (data?.rotas || Array.isArray(data)) {
              const payload = Array.isArray(data) ? { rotas: data } : data;
              if (typeof RenderDinamico === 'function') RenderDinamico(payload, '#0000CC', 1);
            }
          }
          if (paradas?.length) {
            this.drawParadasOnMap(this.romaneioMap, paradas, '#0000CC');
            paradas.forEach(p => {
              const lat = this.paradaVal<number>(p, 'latitude');
              const lng = this.paradaVal<number>(p, 'longitude');
              if (lat != null && lng != null) bounds.extend({ lat: Number(lat), lng: Number(lng) });
            });
          }
          if (this.routePolylines.length > 0 || this.paradaMarkers.length > 0) {
            this.romaneioMap.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
          }
        } catch (err) {
          this.clearMapRoute();
        }
      };
      setTimeout(tryRender, 400);
    }).catch(() => {
      this.notifier.openOnly('Erro ao carregar o mapa.', 'Erro', 'error', 'romaneio-carga-map-error');
    });
  }

  loadCargas(): void {
    const tenantId = localStorage.getItem('tenant-selecionada');
    const filialId = Number(localStorage.getItem('filial-selecionada') || 0);

    if (!tenantId || !filialId) {
      this.notifier.openOnly('Selecione o tenant e a filial para carregar as cargas.', 'Atenção', 'warning', 'romaneio-carga-warning');
      return;
    }

    this.loadingCargas = true;
    this.romaneioService
      .GetRomaneioCarga(tenantId, filialId, this.romaneioStatusId)
      .subscribe({
        next: (data) => {
          this.cargas = data || [];
          this.loadingCargas = false;
        },
        error: () => {
          this.loadingCargas = false;
          this.notifier.openOnly('Erro ao carregar cargas.', 'Erro', 'error', 'romaneio-carga-error');
        }
      });
  }

  onSelectRomaneio(item: RomaneioCargaResultDto): void {
    this.selectedRomaneio = item;
    this.loadDocumentos(item.id);
    const tenantId = localStorage.getItem('tenant-selecionada');
    if (tenantId) {
      this.loadingParadas = true;
      this.paradas = [];
      this.romaneioService.GetRomaneioCargaParada(tenantId, item.id).subscribe({
        next: (data) => {
          this.paradas = this.normalizeParadas(data || []);
          this.loadingParadas = false;
        },
        error: () => {
          this.loadingParadas = false;
        }
      });
    }
  }

  /** Carrega paradas dos romaneios marcados e desenha todos no mapa com cores distintas. */
  exibirRomaneiosNoMapa(): void {
    if (this.selectedForMapIds.size === 0) return;
    const tenantId = localStorage.getItem('tenant-selecionada');
    if (!tenantId) {
      this.notifier.openOnly('Selecione o tenant para exibir o mapa.', 'Atenção', 'warning', 'romaneio-map-tenant');
      return;
    }
    const selectedItems = this.cargas.filter(c => this.selectedForMapIds.has(c.id));
    if (selectedItems.length === 0) return;
    this.loadingMap = true;
    const requests = selectedItems.map(item =>
      this.romaneioService.GetRomaneioCargaParada(tenantId, item.id)
    );
    forkJoin(requests).subscribe({
      next: (results: any[]) => {
        this.loadingMap = false;
        const romaneiosData: { item: RomaneioCargaResultDto; paradas: RomaneioCargaParadaResultDto[]; color: string }[] = selectedItems.map((item, idx) => ({
          item,
          paradas: this.normalizeParadas(results[idx] || []),
          color: MAP_COLORS[idx % MAP_COLORS.length]
        }));
        setTimeout(() => this.initAndRenderMapMulti(romaneiosData), 100);
      },
      error: () => {
        this.loadingMap = false;
        this.notifier.openOnly('Erro ao carregar paradas para o mapa.', 'Erro', 'error', 'romaneio-map-error');
      }
    });
  }

  private initAndRenderMapMulti(romaneiosData: { item: RomaneioCargaResultDto; paradas: RomaneioCargaParadaResultDto[]; color: string }[]): void {
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openOnly('Configure a chave do Google Maps (api-key-maps) para exibir o mapa.', 'Atenção', 'warning', 'romaneio-carga-map-key');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR`;
    this.loadScript(url).then(() => {
      let attempts = 0;
      const maxAttempts = 30;
      const tryRender = () => {
        const mapEl = this.document.getElementById('mapRomaneioCarga');
        if (!mapEl && attempts < maxAttempts) {
          attempts++;
          setTimeout(tryRender, 100);
          return;
        }
        if (!mapEl) return;
        const g = (window as any).google;
        if (!g?.maps) return;
        this.clearMapRoute();
        try {
          this.romaneioMap = new g.maps.Map(mapEl, {
            zoom: 12,
            center: { lat: -23.55, lng: -46.63 },
            mapTypeId: 'roadmap',
            scrollwheel: true,
            mapTypeControl: true,
            streetViewControl: false
          });
          this.mapLoaded = true;
          const bounds = new g.maps.LatLngBounds();
          romaneiosData.forEach(({ item, paradas, color }) => {
            if (item.roteirizacaoJson) {
              try {
                const data = JSON.parse(item.roteirizacaoJson) as any;
                if (data?.type === 'LineString' && Array.isArray(data.coordinates)) {
                  const result = this.drawLineStringOnMap(this.romaneioMap, data, color);
                  if (result?.path) result.path.forEach((p: { lat: number; lng: number }) => bounds.extend(p));
                }
              } catch { }
            }
            if (paradas?.length) {
              this.drawParadasOnMap(this.romaneioMap, paradas, color);
              paradas.forEach(p => {
                const lat = this.paradaVal<number>(p, 'latitude');
                const lng = this.paradaVal<number>(p, 'longitude');
                if (lat != null && lng != null) bounds.extend({ lat: Number(lat), lng: Number(lng) });
              });
            }
          });
          if (this.routePolylines.length > 0 || this.paradaMarkers.length > 0) {
            this.romaneioMap.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
          }
        } catch (err) {
          this.clearMapRoute();
        }
      };
      setTimeout(tryRender, 400);
    }).catch(() => {
      this.notifier.openOnly('Erro ao carregar o mapa.', 'Erro', 'error', 'romaneio-carga-map-error');
    });
  }

  loadDocumentos(romaneioId: string): void {
    this.loadingDocumentos = true;
    this.documentos = [];
    this.romaneioService.GetRomaneioCargaDocumento(romaneioId).subscribe({
      next: (data) => {
        this.documentos = data || [];
        this.loadingDocumentos = false;
      },
      error: () => {
        this.loadingDocumentos = false;
        this.notifier.openOnly('Erro ao carregar documentos do romaneio.', 'Erro', 'error', 'romaneio-carga-doc-error');
      }
    });
  }

  Edit(): void {}
  Adding(): void {}
  PrintContent(): void {
    super.onPrintByClass('printer');
  }
}
