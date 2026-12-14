import { HttpClient } from '@angular/common/http';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { environment } from 'src/environments/environment';
import { BaseService } from 'src/app/Business/Services/BaseService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

@Component({
  selector: 'app-nota-fiscal-ocorrencia-imagens',
  templateUrl: './nota-fiscal-ocorrencia-imagens.component.html',
  styleUrls: ['./nota-fiscal-ocorrencia-imagens.component.css']
})
export class NotaFiscalOcorrenciaImagensComponent extends BaseService implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;

  constructor(
    private modalService: NgbModal,
    private http: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }
  modal: NgbModalRef;

  data: any[];

  ngOnInit(): void {
  }

  open(arquivos: any[]) {
    this.data = arquivos || [];
    this.modalService.open(this.content).result.then(() => {}, () => {});
  }

  /** URL do proxy (mesmo endpoint do XML): id e ano, download true ou false. */
  getProxyUrl(item: any, download: boolean): string {
    const id = item?.imagemId ?? item?.ImagemId;
    const ano = item?.ano ?? item?.Ano ?? new Date().getFullYear();
    const base = (environment as any).endPoint || '';
    return `${base}/Documento/download-xml?id=${encodeURIComponent(id)}&ano=${ano}&download=${download}`;
  }

  /** Baixa o arquivo (download=true). */
  downloadArquivo(item: any) {
    const id = item?.imagemId ?? item?.ImagemId;
    if (!id) return;
    const url = this.getProxyUrl(item, true);
    const tipo = (item?.tipoArquivo ?? item?.TipoArquivo ?? 'arquivo').toString();
    const ext = tipo === 'xml' || tipo === 'Pdf' || tipo === 'xlsx' ? tipo.toLowerCase() : 'bin';
    this.http.get(url, { responseType: 'blob', headers: this.getAuthHeaders() }).subscribe({
      next: (blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', `ocorrencia-${id}.${ext}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
        this.notificationService.openToast('Download iniciado.', 'OK', 'success');
      },
      error: (err) => {
        this.notificationService.openToast(err?.message || 'Erro ao baixar.', 'Erro', 'error');
      },
    });
  }

  /** Abre o arquivo em nova aba (download=false). */
  mostrarArquivo(item: any) {
    const id = item?.imagemId ?? item?.ImagemId;
    if (!id) return;
    const url = this.getProxyUrl(item, false);  
    this.http.get(url, { responseType: 'blob', headers: this.getAuthHeaders() }).subscribe({
      next: (blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');
        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      },
      error: (err) => {
        this.notificationService.openToast(err?.message || 'Erro ao abrir.', 'Erro', 'error');
      },
    });
  }

  getUrl(item){
    let ano = item.ano;
    let id = item.imagemId;
    let url = environment.filesApi + "/getfile/" + id + "/" + ano;    
    return url;
  }
  
  Download(item) {
    let url=this.getUrl(item);
      switch (item.tipoArquivo){
        case 'xml':
          //this.forcarDownloadXml(url, "documento.xml");
          break;
        case 'Pdf':
          window.open(url, '_blank');
          break;
        case 'txt':
          window.open(url, '_blank');
          break;        
        case 'xlsx':
         // this.forcarDownloadXml(url, "documento.xml");
          break;
        default:          
          window.open(url, '_blank');
          break;
      }        
  }

  IsPreviewer(item){
    let t = item.tipoArquivo;
    if (t=='jpg' || t=='Cnh' || t=='Clrv' || t=='Selfie' || t=='Assinatura' || t=='Conprovante de Entrega' || t=='Outras Imagens')
      return true;
    else return false;
  }
}
