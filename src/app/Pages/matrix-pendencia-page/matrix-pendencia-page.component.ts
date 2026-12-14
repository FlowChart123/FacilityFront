import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { MatrixListaNotasModalComponent } from './components/matrix-lista-notas-modal/matrix-lista-notas-modal.component';
import { MatrixNotaFiscalModalComponent } from './components/matrix-nota-fiscal-modal/matrix-nota-fiscal-modal.component';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';

@Component({
  selector: 'app-matrix-pendencia-page',
  templateUrl: './matrix-pendencia-page.component.html',
  styleUrls: ['./matrix-pendencia-page.component.css']
})
export class MatrixPendenciaPageComponent extends BasePageComponent implements OnInit,AfterViewInit {

  @ViewChild("listaNotas") listaNotas: MatrixListaNotasModalComponent;
  @ViewChild("notaFiscal") notaFiscal: MatrixNotaFiscalModalComponent;

  data=[];
  tenantID='';
  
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
      this.tenantID=px.tenantId;      
      this.GetMatrix();
    });
  EventEmitterService.get('cliente-codigo').subscribe(px=>{  
      this.GetMatrix();
    });
  }

  data_original=[];
  TotalDias=30;
  TotalPages=1;
  PaginaAtual=1;
  dias=['30','21','14','7'];

  getCC(){
    let cli=localStorage.getItem('cliente-codigo');
    if (!cli) cli='0';  
    let c = parseInt(cli);
    return c;
  }

  ngOnInit(): void {
    this.tenantID=localStorage.getItem('tenant-selecionada');        
     this.GetMatrix();
  }

  selectModel(d){
    this.TotalDias=parseInt(d);
    this.recalc();
  }

  footer=[];
  total=0;
  matrix={};
  
  GetMatrix(){
    let cc=this.getCC();
    let fi=localStorage.getItem('filial-selecionada');
     this.dashboardService.MatrizPendencias(this.TotalDias,this.tenantID, fi, cc).subscribe(px=>{        
        this.matrix=px;
        this.data_original=px.linhas; 
            
          // if (px && px.linhas.length>0){
          //   // if (px[0].colunas && px[0].colunas.length>0 ){
          //   //   this.TotalPages= Math.max(1, Math.ceil(px[0].colunas.length/10));          
          //   //   this.PaginaAtual=1;
          //   // }
          // } 
        this.data=px.linhas;
        this.total=px.total;       
        this.footer=px.footer;
        
        //this.SolvaData(); //para paginar
      })
  }
  
  SolvaData(){
    this.data=[];
    this.data_original.map(a=>{
       let cols = a. colunas.slice(this.PaginaAtual-1,(this.PaginaAtual-1)+ 10);
       let line={...a};
       line.colunas=cols;       
       this.data.push(line);
    });
  }
  Proximo(){
    if (this.PaginaAtual==this.TotalPages) return;
    this.PaginaAtual++;
    this.SolvaData();
  }
  Anterior(){
    if (this.PaginaAtual==1) return;
    this.PaginaAtual--;
    this.SolvaData();
  }
  getFirst(): string {
    return this.data?.[0]?.colunas?.[0]?.data ?? '';
  }

  /** Primeira data completa da matriz (dataValue da primeira coluna), para uso na API "Anterior a". */
  getFirstDataValue(): string {
    return this.data?.[0]?.colunas?.[0]?.dataValue ?? this.data?.[0]?.colunas?.[0]?.data ?? '';
  }

  /** Converte data (yyyy-MM-dd, dd/MM/yyyy ou dd/MM) para yyyy-MM-dd para a API. */
  private toDataApi(dataValue: string): string | null {
    const s = String(dataValue ?? '').trim();
    if (!s) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const partes = s.split('/');
    if (partes.length === 2) {
      const dia = partes[0].padStart(2, '0');
      const mes = partes[1].padStart(2, '0');
      const ano = new Date().getFullYear();
      return `${ano}-${mes}-${dia}`;
    }
    if (partes.length !== 3) return null;
    const dia = partes[0].toString().padStart(2, '0');
    const mes = partes[1].toString().padStart(2, '0');
    const ano = partes[2].toString();
    return `${ano}-${mes}-${dia}`;
  }

  /** Coluna "Anterior a": lista notas com data < primeira data da matriz. */
  ListarNotasAnterior(item: { filialId?: number; FilialId?: number }): void {
    const filialId = item?.filialId ?? item?.FilialId;
    if (filialId == null) return;
    const first = this.getFirstDataValue();
    if (!first) return;
    const df = this.toDataApi(first);
    if (!df) return;
    this.dashboardService.ListarNotas(filialId, df, true).subscribe(px => {
      this.listaNotas.data = px;
      this.listaNotas.open();
    });
  }

  ListarNotas(obj: { dataValue?: string }, idRegiao: number): void {
    // obj.dataValue no formato dd/MM/yyyy; API espera yyyy-MM-dd.
    const df = this.toDataApi(obj?.dataValue ?? '');
    if (!df) return;
    this.dashboardService.ListarNotas(idRegiao, df, false).subscribe(px => {
      this.listaNotas.data = px;
      this.listaNotas.open();
    });
  }

  recalc(){
    this.GetMatrix();
  }
  
  SelecionouNota(item)
  {
    //lembrando que aqui no comprovamais nao tem tenant selecionado
    //console.log(item);
    
    //let tenant='AB219290-DF3B-4E9D-BD64-D236B2D653CA';
    let tenant = localStorage.getItem('tenant-selecionada');
    let docId=item.documentoId;    
    this.dashboardService.GetNotaFiscal(tenant,docId).subscribe(px=>{
      this.notaFiscal.data=px;
      this.notaFiscal.openLarge(item.numero)
    });
  }

  GetTotalRow(item){
    let t = 0;
    item.colunas.map(px=>{
      let vr=0;
      try {
        vr=px.valor!=null ? px.valor : 0;
        t+=vr;
      }
      catch(e){

      }         
    })
    return t;   
  }

  getMinHeader(d){
    let m = d.split('/');
    let x = d[0] + "/" + d[1];
    return x;
  }

  ngAfterViewInit(): void {
    //EventEmitterService.get('header-data').emit('hide');
    EventEmitterService.get('header-codigo-cliente').emit('show'); 
  }
}
