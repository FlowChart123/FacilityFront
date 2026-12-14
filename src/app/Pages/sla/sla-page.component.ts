import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';

@Component({
  selector: 'app-sla-page',
  templateUrl: './sla-page.component.html',
  styleUrls: ['./sla-page.component.css']
})
export class SlaPageComponent extends BasePageComponent implements OnInit, AfterViewInit {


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

  }

  ngOnInit(): void {
    this.tenantSelecionado=localStorage.getItem('tenant-selecionada');
    this.getMAtrix();
  }

  getMAtrix(){
    this.dashboardService.MatrixSla(this.tenantSelecionado,this.clienteCodigo).subscribe(px=>{      
      this.data=px;
    });     
  }

  ngAfterViewInit(): void {
    //EventEmitterService.get('header-data').emit('hide');
    EventEmitterService.get('header-codigo-cliente').emit('show'); 
  }
}
