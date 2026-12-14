import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { InputRoutingModule } from 'src/app/DemoPages/Material/FormControls/input/input-routing.module';
import { MatrixNotaFiscalModalComponent } from 'src/app/Pages/matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';

@Component({
  selector: 'app-consulta-nota-grid',
  templateUrl: './consulta-nota-grid.component.html',
  styleUrls: ['./consulta-nota-grid.component.sass']
})
export class ConsultaNotaGridComponent implements OnInit {

  @ViewChild("notaFiscalModal") notaFiscalModal: MatrixNotaFiscalModalComponent;
  @Input() data;

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
  }

  
  SelecionouNota(item) {    
    let docid = item.tntDocId;    
    let tenant = localStorage.getItem('tenant-selecionada');
    this.dashboardService.GetNotaFiscal(tenant, docid).subscribe(px => {
      this.notaFiscalModal.data = px;
      console.log(px);
      this.notaFiscalModal.openLarge(px.notaFiscal.numero)
    });
  }

}

//comentario3
