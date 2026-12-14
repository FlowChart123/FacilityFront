import { AfterViewInit, Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';

import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { CodigoClienteSerchModalComponent } from 'src/app/Pages/comprovaMais/Shared/codigo-cliente-serch-modal/codigo-cliente-serch-modal.component';
import { GraphDshboard001Component } from 'src/app/Pages/shared/graficos/graph-dashboard-001/graph-dashboard-001.component';
import { TrackingChartComponent } from '../../shared/graficos/tracking-chart/tracking-chart.component';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { formatDate } from '@angular/common';
import { CMDashboardService } from 'src/app/Business/DataServices/TrackingService';
import { RotasDoDiaChartComponent } from '../../shared/graficos/rotas-do-dia-chart/rotas-do-dia-chart.component';
import { ServicosChartComponent } from '../../shared/graficos/servicos-chart/servicos-chart.component';
declare var $:any;

@Component({
  selector: 'app-cm-dashboard001',
  templateUrl: './cm-dashboard001.component.html',
  styleUrls: ['./cm-dashboard001.component.css']
})
export class CMDashboard001Component implements OnInit, AfterViewInit {

  @ViewChild('dash001') dash001: GraphDshboard001Component;

  @ViewChild('tracking') tracking: TrackingChartComponent;  
  @ViewChild('rotasDoDia') rotasDoDia: RotasDoDiaChartComponent;
  @ViewChild('servicos') servicos: ServicosChartComponent;
  
  dataSelecionada;

  constructor(
    private notifier: NotificationService,
    private ts: CMDashboardService,

    private service: DashboardService) {

    EventEmitterService.get('dataDashboard').subscribe(px => {
      this.dataSelecionada = px;
      this.Refresh();
    })
     EventEmitterService.get('statement').subscribe(px => {      
      this.Refresh();
    })

     EventEmitterService.get('cliente-codigo').subscribe(px => {      
      this.Refresh();
    })

  }
  ocorrencias = [];
  getModelOcorrencia(n) {
    return {
      title: n.ocorrencia,
      //subTitle: 'sub-título se houver',
      total: n.totalNotas,
      value: n.notas
    }
  };

  getCC(){
    let cli=localStorage.getItem('cliente-codigo');
    if (!cli) cli='0';  
    let c = parseInt(cli);
    return c;
  }
  getTrcking() {
    let c = this.getCC();
    this.ts.Tracking001(c, this.dataSelecionada).subscribe(px => {
      this.tracking.SetData(px);
    })
  }

  getRotasDoDia() {
    let c = this.getCC();
    this.ts.RotasDoDia(c, this.dataSelecionada).subscribe(px => {      
      this.rotasDoDia.SetData(px);
    })
  }

  getServicos() {
    let c = this.getCC();
    this.ts.Servicos(c, this.dataSelecionada).subscribe(px => {      
      this.servicos.SetData(px);
    })
  }

  ngOnInit(): void {
    this.dataSelecionada = formatDate(new Date(), 'yyyy-MM-dd', 'en');
    this.Refresh();
  }

  getOcorrencias(){
     let c = this.getCC();
    this.ts.Ocorrencias(c, this.dataSelecionada).subscribe(px => {         
      this.ocorrencias=px;
    })
  }

  Refresh() {
  //  this.getDashboard001();
   this.getTrcking();
   this.getRotasDoDia();
   this.getServicos();
   this.getOcorrencias();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    $('canvas').css('width','100%')    
  }

  ngAfterViewInit(): void {
    EventEmitterService.get('header-data').emit('show');
    EventEmitterService.get('header-codigo-cliente').emit('show'); 
  }
}


