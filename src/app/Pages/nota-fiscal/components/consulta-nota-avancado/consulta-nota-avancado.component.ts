import { formatDate } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { MatrixNotaFiscalModalComponent } from 'src/app/Pages/matrix-pendencia-page/components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';
import { DatePipe } from '@angular/common';
import { ClienteSearchModalComponent } from 'src/app/Pages/cliente/components/cliente-search-modal/cliente-search-modal.component';
import { CodigoClienteSerchModalComponent } from 'src/app/Pages/comprovaMais/Shared/codigo-cliente-serch-modal/codigo-cliente-serch-modal.component';

@Component({
  selector: 'app-consulta-nota-avancado',
  templateUrl: './consulta-nota-avancado.component.html',
  styleUrls: ['./consulta-nota-avancado.component.css'],
  providers:[DatePipe]
})
export class ConsultaNotaAvancadoComponent implements OnInit, AfterViewInit {

  @ViewChild("notaFiscalModal") notaFiscalModal: MatrixNotaFiscalModalComponent;
  @ViewChild("clientes") clientesSearchModal: CodigoClienteSerchModalComponent;

  dataInicio=formatDate(new Date(), 'yyyy-MM-dd', 'en'); 
  dataFim=formatDate(new Date(), 'yyyy-MM-dd', 'en');   
  data = null;




  notaFiscal = null;
  loading = false;
  _clienteNome='Pesquisar cliente...';
  _clienteId=null;
  numeroNota='';

  emitenteCnpj='';
  emitenteNome='';
  remetenteCnpj='';
  remetenteNome='';
  destinatarioCnpj='';
  destinatarioCpf='';
  destinatarioNome='';
  destinatarioFantasia='';

  ufDestinatario='';
  municipioDestinatario='';

  constructor(
    private dashboardService: DashboardService,
    private documentoService: DocumentosService,
    private datePipe: DatePipe
  ) { }

  ngOnInit(): void {
    let tmp = localStorage.getItem('cliente-codigo');    
    if (tmp)
    {    
      this._clienteId=tmp;
      this._clienteNome=localStorage.getItem('cliente-nome');
    }
  }

  clear(id) {
    // if (id == 0)
    //   this.numeroNfe = '';
    // if (id == 1)
    //   this.chaveNfe = '';
    // if (id == 2)
    //   this.numeroCliente = '';
    // if (id == 3)
    //   this.idInterno = '';
    // this.Load2();
  }


  Load() {
       
  }


  Load2() {
    let codigoCli = localStorage.getItem('cliente-codigo');    

    if (!codigoCli)
    {
      alert('Observação: O cliente não foi informado!');
    }

    let tmp = {
     // codigoCliente:this._clienteId,
      codigoCliente: codigoCli,
      dataInicio:this.dataInicio,
      dataFim:this.dataFim,
      _clienteId:this._clienteId,
      emitenteCnpj:this.emitenteCnpj,
      emitenteNome:this.emitenteNome,
      remetenteCnpj:this.remetenteCnpj,
      remetenteNome:this.remetenteNome,
      destinatarioCnpj:this.destinatarioCnpj,
      destinatarioCpf:this.destinatarioCpf,
      destinatarioNome:this.destinatarioNome,
      destinatarioFantasia:this.destinatarioFantasia,
      ufDestinatario:this.ufDestinatario,
      municipioDestinatario:this.municipioDestinatario,
      numero: this.numeroNota
    }

    this.loading = true;
    this.documentoService.ConsultaNotaAvancado(tmp).subscribe(px => {
      this.loading = false;
      this.data = px;
    });    
  }
 
  LimparDados() {
    this._clienteNome='Pesquisar cliente...';
    this._clienteId=null;
    this.numeroNota='';
    this.emitenteCnpj='';
    this.emitenteNome='';
    this.remetenteCnpj='';
    this.remetenteNome='';
    this.destinatarioCnpj='';
    this.destinatarioCpf='';
    this.destinatarioNome='';
    this.destinatarioFantasia='';
    this.ufDestinatario='';
    this.municipioDestinatario='';
    this.data=[];
  }

  SelecionouNota(item) {    
    let docid = item.tntDocId;    
    let tenant = localStorage.getItem('tenant-selecionada');
    this.dashboardService.GetNotaFiscal(tenant, docid).subscribe(px => {
      this.notaFiscalModal.data = px;
      this.notaFiscalModal.openLarge(px.notaFiscal.numero)
    });
  }

  Disabled=false;
  OpenSearchCliente()
  {
    if (this.Disabled==true) return;
    this.clientesSearchModal.open();
  }

  SelecionouCliente(obj){
    this._clienteId=obj.id;
    this._clienteNome=obj.cliente;
  }

  ClearCliente(){
    if (this.Disabled==true) return;
    this._clienteNome='Pesquisar cliente...';
    this._clienteId=null;
  }

  setDate(dias){
    let h = new Date();
   let hoje = new Date();
   hoje.setDate(hoje.getDate() - dias);     
       
   this.dataInicio=this.datePipe.transform(hoje, 'yyyy-MM-dd');
   this.dataFim=this.datePipe.transform(h, 'yyyy-MM-dd');
  }

  ngAfterViewInit(): void {
    let cc=localStorage.getItem('codigo-cliente-logado');    
    if (cc){
      let c2=JSON.parse(cc);      
      if (c2.role=='CLIENTE')
      {        
        this.Disabled=true;
        this._clienteId=localStorage.getItem('cliente-codigo');
        this._clienteNome=localStorage.getItem('cliente-nome');
      }
    }
  }
}

//comentario1
