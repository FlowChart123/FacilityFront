import { formatDate } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';

@Component({
  selector: 'app-sla-filial-2-mes-page',
  templateUrl: './sla-filial-2-mes-page.component.html',
  styleUrls: ['./sla-filial-2-mes-page.component.css']
})
export class SlaFilial2MesPageComponent extends BasePageComponent implements OnInit, AfterViewInit {


  data=null;
  tenantSelecionado='';
  clienteCodigo=0;

  Edit(l: any) {
    throw new Error('Method not implemented.');
  }
  Adding() {
    throw new Error('Method not implemented.');
  }
  PrintContent() {
    throw new Error('Method not implemented.');
  }

  constructor(private dashboardService:DashboardService) { 
    super();
    EventEmitterService.get('statement').subscribe(px=>{
      this.tenantSelecionado=px.tenantId
      this.getMAtrix();
    })
     EventEmitterService.get('dataDashboard').subscribe(px=>{
      this.dataDashboard=px;
      this.getMAtrix();
    })

  }

  ngOnInit(): void {
    this.dataDashboard = formatDate(new Date(), 'yyyy-MM-dd', 'en');
    this.tenantSelecionado=localStorage.getItem('tenant-selecionada');
    this.getMAtrix();
  }

  dataDashboard='';
  getMAtrix(){    
    //   let d=this.dataDashboard.split('-');
    // let dt=d[0] + '-' + d[1];
     this.dashboardService.MatrixFilial2Mes(this.tenantSelecionado,this.clienteCodigo).subscribe(px=>{      
      this.data=px;
    });
  }

  ngAfterViewInit(): void {
    //EventEmitterService.get('header-data').emit('hide');
    EventEmitterService.get('header-codigo-cliente').emit('show'); 
  }
}
