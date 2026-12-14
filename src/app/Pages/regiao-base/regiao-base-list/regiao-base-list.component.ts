import { Component, Inject, ViewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Renderer2 } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { RegiaoBaseService } from 'src/app/Business/DataServices/RegiaoBaseService';
import { RegiaoBaseItemService } from 'src/app/Business/DataServices/RegiaoBaseItemService';
import { RegiaoBaseItem } from 'src/app/Business/Models/regiao-base-item.model';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

@Component({
  selector: 'app-regiao-base-list',
  templateUrl: './regiao-base-list.component.html',
  providers: [RegiaoBaseService, RegiaoBaseItemService]
})
export class RegiaoBaseListComponent extends DatagridComponent {

  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  mapRegioesInitialized = false;
  mapRegioesLoading = false;
  showMarkersOnMapRegioes = true;
  private mapRegioes: any = null;
  private polygonsRegioes: any[] = [];
  private labelOverlaysRegioes: any[] = [];
  private readonly coresRegioes = ['#3388ff', '#33bb88', '#dd6644', '#aa44dd', '#ddaa00', '#22aacc', '#886600', '#0088aa'];

  constructor(
    private _supService: RegiaoBaseService,
    private itemService: RegiaoBaseItemService,
    private notifier: NotificationService,
    @Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2
  ) {
    super();
    super.records$.subscribe(p => {
      this.data = (p || []).map((x: any) => ({ ...x, _mapSelected: x._mapSelected === true }));
    });
    this.defaultSortField = 'nome';
  }

  selectedForMapCount(): number {
    return (this.data || []).filter((p: any) => p._mapSelected === true).length;
  }

  onMapSelectionChange(): void {
    // Opcional: atualizar mapa automaticamente ao mudar seleção
  }

  _search(): Observable<any> {
    return this._supService.Page(this._getSearchModel());
  }

  _edit(l: any) {
    this.OnEdit.emit(l);
  }

  _remove(obj: any) {
    this.deleteModal.open();
  }

  ConfirmDelete() {
    const selecionados = this.data.filter((p: any) => p._selected === true);
    const ids: string[] = selecionados.map((p: any) => p.id);
    this._supService.Delete(ids).subscribe(() => {
      this.refresh();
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

  private centroidOfPath(path: { lat: number; lng: number }[]): { lat: number; lng: number } | null {
    if (!path || path.length < 2) return null;
    let lat = 0, lng = 0;
    for (const p of path) { lat += p.lat; lng += p.lng; }
    return { lat: lat / path.length, lng: lng / path.length };
  }

  private removeLabelOverlaysRegioes(): void {
    this.labelOverlaysRegioes.forEach((o) => { if (o?.setMap) o.setMap(null); });
    this.labelOverlaysRegioes = [];
  }

  private createLabelOverlayRegioes(g: any, position: { lat: number; lng: number }, nome: string, cor: string): any {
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
          this.cor + ';"></span><span style="vertical-align:middle;">' +
          (this.nome || '').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</span>';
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
    overlay.setMap(self.showMarkersOnMapRegioes ? self.mapRegioes : null);
    return overlay;
  }

  updateMarkersVisibilityRegioes(): void {
    if (!this.mapRegioes) return;
    this.labelOverlaysRegioes.forEach((o) => {
      if (o?.setMap) o.setMap(this.showMarkersOnMapRegioes ? this.mapRegioes : null);
    });
  }

  loadMapWithSelectedRegioes(): void {
    const selected = (this.data || []).filter((p: any) => p._mapSelected === true);
    if (selected.length === 0) {
      this.notifier.openToast('Marque "No mapa" em pelo menos uma região.', 'Atenção', 'warning');
      return;
    }
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openToast('Configure a chave do Google Maps (api-key-maps) para usar o mapa.', 'Atenção', 'warning');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR`;
    this.mapRegioesLoading = true;
    this.loadScript(url)
      .then(() => {
        const mapEl = this.document.getElementById('mapRegiaoBaseListRegioes');
        if (!mapEl) {
          this.mapRegioes = null;
          this.mapRegioesInitialized = false;
          this.mapRegioesLoading = false;
          this.notifier.openToast('Elemento do mapa não encontrado. Tente novamente.', 'Atenção', 'warning');
          return;
        }
        const g = (window as any).google;
        if (!g?.maps) {
          this.mapRegioesLoading = false;
          return;
        }
        this.polygonsRegioes.forEach((p) => p.setMap(null));
        this.polygonsRegioes = [];
        this.removeLabelOverlaysRegioes();
        const mapDivStillInDom = this.mapRegioes?.getDiv && this.document.body.contains(this.mapRegioes.getDiv());
        if (!this.mapRegioes || !mapDivStillInDom) {
          this.mapRegioes = new g.maps.Map(mapEl, {
            zoom: 10,
            center: { lat: -23.55, lng: -46.63 },
            mapTypeId: 'roadmap',
            mapTypeControl: true,
            streetViewControl: false,
          });
          this.mapRegioesInitialized = true;
        }
        const requests = selected.map((reg: any) =>
          this.itemService.ListByRegiaoBase(reg.id).pipe(
            map((items) => ({ regiao: reg, items: items || [] }))
          )
        );
        forkJoin(requests).subscribe({
          next: (results: { regiao: any; items: RegiaoBaseItem[] }[]) => {
            const bounds = new g.maps.LatLngBounds();
            let hasAny = false;
            results.forEach((r, regionIdx) => {
              const cor = this.coresRegioes[regionIdx % this.coresRegioes.length];
              (r.items || []).forEach((item) => {
                const wkt = item.bordasWkt;
                if (!wkt || typeof wkt !== 'string' || !wkt.trim().toUpperCase().startsWith('POLYGON')) return;
                const path = this.wktToPath(wkt);
                if (path.length < 3) return;
                const poly = new g.maps.Polygon({
                  paths: path,
                  map: this.mapRegioes,
                  fillColor: cor,
                  fillOpacity: 0.35,
                  strokeWeight: 2,
                  strokeColor: cor,
                });
                this.polygonsRegioes.push(poly);
                path.forEach((p) => bounds.extend(p));
                hasAny = true;
                const pos = this.centroidOfPath(path);
                if (pos && item.nome) {
                  const overlay = this.createLabelOverlayRegioes(g, pos, item.nome, cor);
                  this.labelOverlaysRegioes.push(overlay);
                }
              });
            });
            if (hasAny) {
              this.mapRegioes.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
            }
            this.mapRegioesLoading = false;
            this.notifier.openToast('Mapa atualizado com os itens das regiões selecionadas.', 'OK', 'success');
          },
          error: () => {
            this.mapRegioesLoading = false;
            this.notifier.openToast('Erro ao carregar itens das regiões.', 'Erro', 'error');
          },
        });
      })
      .catch(() => {
        this.mapRegioesLoading = false;
        this.notifier.openToast('Erro ao carregar o mapa.', 'Erro', 'error');
      });
  }
}
