import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { MatrixNotaFiscalModalComponent } from 'src/app/Pages/matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';

@Component({
  selector: 'app-consulta-nota-direta',
  templateUrl: './consulta-nota-direta.component.html',
  styleUrls: ['./consulta-nota-direta.component.css']
})
export class ConsultaNotaDiretaComponent implements OnInit, AfterViewInit {

  

  numeroNfe = '';
  chaveNfe = '';
  numeroCliente = '';
  idInterno = '';

  data = null;
  notaFiscal = null;
  loading = false;

  constructor(
    private dashboardService: DashboardService,
    private documentoService: DocumentosService
  ) { }

  ngOnInit(): void {
  }

  clear(id) {
    if (id == 0)
      this.numeroNfe = '';
    if (id == 1)
      this.chaveNfe = '';
    if (id == 2)
      this.numeroCliente = '';
    if (id == 3)
      this.idInterno = '';
    this.Load2();
  }


  Load() {
       
  }

  codigoCliente;
  Load2() {
    this.codigoCliente = localStorage.getItem('cliente-codigo');
    let tmp = {
      numerosCsv: this.numeroNfe,
      NumeroClienteCsv: this.numeroCliente,
      ChavesCsv: this.chaveNfe,
      TntDocIdsCsv: this.idInterno,
      CodigoCliente: this.codigoCliente
    }

    this.loading = true;
    this.documentoService.ConsultaNotaDireto(tmp).subscribe(px => {
      this.loading = false;      
      this.data = px;
    });    
  }

  LimparDados() {
    this.data = null;
    this.numeroNfe = '';
    this.chaveNfe = '';
    this.numeroCliente = '';
    this.idInterno = '';
  }
 ngAfterViewInit(): void {
    let cc=localStorage.getItem('codigo-cliente-logado');    
    if (cc){
      let c2=JSON.parse(cc);      
      if (c2.role!='CLIENTE')
      {        
        this.codigoCliente=null;       
      }
    }  
 }
}

//comentario2
