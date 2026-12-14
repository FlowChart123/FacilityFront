import { AfterViewInit, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Renderer2 } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { RotaService } from 'src/app/Business/DataServices/RotaService';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { MatrixNotaFiscalModalComponent } from '../../matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';
import { formatDate } from '@angular/common';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

@Component({
  selector: 'app-rota-list',
  templateUrl: './rotas-list.component.html',
  providers: [RotaService],
  styleUrls: ['./rotas-list.css']

})
export class RotasListComponent implements OnInit, AfterViewInit {

  @ViewChild("notaFiscal") notaFiscal: MatrixNotaFiscalModalComponent;
  @ViewChild('modalMapaParada') modalMapaParada: any;

  data = [];
  data2 = [];
  data3 = [];
  data4 = [];
  tabindex = 0;
  dataSelecionada = '';
  paradaParaMapa: any = null;
  private modalMapaRef: NgbModalRef | null = null;
  private paradaMarker: any = null;
  private mapParadaModal: any = null;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private renderer2: Renderer2,
    private _supService: RotaService,
    private dashboardService: DashboardService,
    private modalService: NgbModal,
    private notifier: NotificationService,
  ) {
    EventEmitterService.get('dataDashboard').subscribe(px => {
      this.dataSelecionada = px;
      this.initialize();
    })

  }
  ngOnInit(): void {
    this.dataSelecionada = formatDate(new Date(), 'yyyy-MM-dd', 'en');
    this.initialize();
    setTimeout(() => {
      this.initialize();
    }, 60000);
  }


  initialize() {
    this._supService.Rotas(this.dataSelecionada).subscribe(px => {
      this.data = px;
    })
  }

  dtSelecionado = null;
  Selecionar(dt) {
    this.data2 = [];
    this.data3 = [];
    this.data4 = [];
    this.dtSelecionado = dt; //coloquei isso por causa da corhex
    this._supService.RotaDt(dt.dtId).subscribe(px => {
      this.data2 = px;
      if (px.length > 0) {

        this.Selecionar2(px[0]);
      }
      this.tabindex = 1;
    })
  }

  Selecionar2(dt) {
    this.data3 = [];
    this.data4 = [];
    this._supService.RotaDtParadas(dt.dtId).subscribe(px => {
      this.data3 = px;
    })
  }

  getModel(item) {
    let tmp = {
      total: item.servico,
      value: item.servicosFinalizados,
      cor: item.corHex
    }
    return tmp;
  }
  getate(dt) {
    return dt == null ? null : dt;
  }

  onTabSelected(id) {
    this.tabindex = id;
  }

  SelecionarParada(item) {
    let dtId = this.dtSelecionado.dtId;
    let enderecoId = item.enderecoServicoId;
    this._supService.RotaDtParadasNotas(dtId, enderecoId).subscribe(px => {
      this.data4 = px;
    })
  }

  limite(texto: string): string {
    // Pega do índice 0 até o 30
    let tmp = texto.substring(0, 30);
    if (texto.length > 30) {
      return tmp + '...';
    }
    else {
      return tmp;
    }
  }

  OpenNota(item) {
    let tenant = localStorage.getItem('tenant-selecionada');
    let docId = item.documentoId;
    this.dashboardService.GetNotaFiscal(tenant, docId).subscribe(px => {
      this.notaFiscal.data = px;
      this.notaFiscal.openLarge(item.numero)
    });
  }

  /** Verifica se a parada tem latitude/longitude válidas para exibir no mapa. */
  temCoordenadas(parada: any): boolean {
    if (!parada) return false;
    const lat = parada.latitude ?? parada.lat;
    const lng = parada.longitude ?? parada.lng;
    const latN = typeof lat === 'number' ? lat : parseFloat(lat);
    const lngN = typeof lng === 'number' ? lng : parseFloat(lng);
    return Number.isFinite(latN) && Number.isFinite(lngN) && (latN !== 0 || lngN !== 0);
  }

  /** Abre o modal com o mapa da parada. */
  AbrirMapaParada(item: any): void {
    this.paradaParaMapa = item;
    if (this.modalMapaRef) {
      this.modalMapaRef.close();
      this.modalMapaRef = null;
    }
    this.modalMapaRef = this.modalService.open(this.modalMapaParada, { size: 'lg', centered: true });
    this.modalMapaRef.result.catch(() => {
      this.modalMapaRef = null;
      this.paradaMarker = null;
      this.mapParadaModal = null;
    });
    setTimeout(() => this.initMapParadaModal(), 200);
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

  private initMapParadaModal(): void {
    const parada = this.paradaParaMapa;
    if (!parada || !this.temCoordenadas(parada)) return;
    const lat = parseFloat(parada.latitude ?? parada.lat);
    const lng = parseFloat(parada.longitude ?? parada.lng);
    const apikey = localStorage.getItem('api-key-maps');
    if (!apikey) {
      this.notifier.openToast('Configure a chave do Google Maps (api-key-maps) para exibir o mapa.', 'Atenção', 'warning');
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apikey}&v=3.53&language=pt-BR&region=BR`;
    this.loadScript(url)
      .then(() => {
        const mapEl = this.document.getElementById('mapParadaModal');
        if (!mapEl) return;
        const g = (window as any).google;
        if (!g?.maps) return;
        if (this.paradaMarker) {
          this.paradaMarker.setMap(null);
          this.paradaMarker = null;
        }
        this.mapParadaModal = new g.maps.Map(mapEl, {
          zoom: 16,
          center: { lat, lng },
          mapTypeId: 'roadmap',
          mapTypeControl: true,
          streetViewControl: true,
        });
        this.paradaMarker = new g.maps.Marker({
          position: { lat, lng },
          map: this.mapParadaModal,
          title: parada.destinatario || parada.logradouro || 'Parada',
        });
      })
      .catch(() => {
        this.notifier.openToast('Erro ao carregar o mapa.', 'Erro', 'error');
      });
  }

  ngAfterViewInit(): void {
    EventEmitterService.get('header-data').emit('show');
    //EventEmitterService.get('header-codigo-cliente').emit('hide'); 
  }
}


