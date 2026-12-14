import { formatDate } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NgbModal, ModalDismissReasons, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DashboardService } from 'src/app/Business/DataServices/DashboardService';
import { RoteirizacaoService } from 'src/app/Business/DataServices/RoteirizacaoService';
import { environment } from 'src/environments/environment';
import { BaseService } from 'src/app/Business/Services/BaseService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
declare var findVal: any;

/** Arquivo/evento eletrônico do documento (ex.: XML da NF). O ID correto para download é ArquivoId. */
export interface DocumentoArquivoDto {
  codigoSefaz?: number;
  descricao?: string;
  protocolo?: string;
  dataEvento?: string | Date;
  /** ID do arquivo no servidor de arquivos (usado no download de XML/PDF). */
  ArquivoId?: string;
  arquivoId?: string;
  ano?: number;
}

/** Item da nota fiscal (linha do documento). */
export interface NotaFiscalItemDto {
  nItem?: number;
  cProd?: string;
  descricao?: string;
  cEan?: string;
  ncm?: string;
  qCom?: number;
  quantidade?: number;
  uCom?: string;
  vUnCom?: number;
  lote?: string;
  vProd?: number;
  xPed?: string;
}

/** Dados completos da nota fiscal retornados pela API (NotaFiscalCompletaDto). */
export interface NotaFiscalCompletaData {
  notaFiscal?: NotaFiscalModalData;
  emitente?: any;
  remetente?: any;
  destinatario?: any;
  ocorrencias?: any[];
  itens?: NotaFiscalItemDto[];
}

export interface NotaFiscalModalData {
  documentoId?: string;
  DocumentoId?: string;
  numero?: number;
  serie?: string;
  dataEmissao?: string | Date;
  emissao?: string | Date;
  dataEntrada?: string | Date;
  dataPrevisaoEntrega?: string | Date;
  dataConclusao?: string | Date;
  agendamentoData?: string | Date;
  agendamentoPeriodo?: string;
  numeroCliente?: string;
  /** Lista de arquivos/eventos do documento (ex.: XML). */
  arquivos?: DocumentoArquivoDto[];
}

@Component({
  selector: 'app-matrix-notafiscal-modal',
  templateUrl: './matrix-nota-fiscal-modal.component.html',
  styleUrls: ['./matrix-nota-fiscal-modal.component.css']
})
export class MatrixNotaFiscalModalComponent extends BaseService implements OnInit {

  @ViewChild('content') content: TemplateRef<any>;

  @Input() data: NotaFiscalCompletaData | null;
  modal: NgbModalRef;
  files=[
    {codsefaz:'100', data: new Date(), idarquivo:'a953f522-d01b-4d8e-8c4b-656b747f580c', ano: '2026'},

  ]
  private notifier: NotificationService;

  constructor(
    private modalService: NgbModal,
    private dashboardService: DashboardService,
    private http: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
    this.notifier = notificationService;
  }


  ngOnInit(): void {
  }

  open() {
    this.modalService.open(this.content).result.then((result) => {

    }, (reason) => {

    });
    
  }

  Confirm() {
    this.modalService.dismissAll();
  }

  openCentred() {
    this.modalService.open(this.content, { centered: true });
  }

  openSmall() {
    this.modalService.open(this.content, {
      size: 'sm'
    });
  }

  close() {
    this.modal.close();

  }

  numero='';

  /** Lista de arquivos do documento que possuem ArquivoId (para download de XML). */
  getArquivosComXml(): DocumentoArquivoDto[] {
    const list = this.data?.notaFiscal?.arquivos ?? (this.data?.notaFiscal as any)?.Arquivos;
    if (!list || !Array.isArray(list)) return [];
    return list.filter(a => !!this.getArquivoId(a));
  }

  /** Retorna itens para a tabela: arquivos da API quando existirem, senão a lista fixa (files). */
  getItemsParaTabela(): any[] {
    const arquivos = this.getArquivosComXml();
    if (arquivos.length > 0) return arquivos;
    return this.files;
  }

  hasXmlFileId(): boolean {
    const arquivos = this.getArquivosComXml();
    if (arquivos.length > 0) return true;
    const id = this.data?.notaFiscal?.documentoId ?? this.data?.notaFiscal?.DocumentoId;
    return !!id;
  }

  /** Retorna o ID do arquivo; o correto é ArquivoId (vindo da API). */
  private getArquivoId(arquivo: DocumentoArquivoDto | any): string | null {
    const id = (arquivo as any)?.ArquivoId ?? (arquivo as any)?.arquivoId ?? (arquivo as any)?.idarquivo;
    return id != null && id !== '' ? String(id) : null;
  }

  /** Baixa o XML usando um item da lista de arquivos (ID correto: ArquivoId). */
  downloadXmlArquivo(arquivo: DocumentoArquivoDto | any): void {
    const fileId = this.getArquivoId(arquivo);
    if (!fileId) return;
    const ano = Number((arquivo as any)?.ano ?? (arquivo as any)?.Ano ?? new Date().getFullYear());
    const desc = (arquivo as any)?.descricao ?? (arquivo as any)?.Descricao ?? `arquivo-${fileId}`;
    this.doDownloadXml(fileId, ano, desc);
  }

  /** Baixa o PDF do arquivo via proxy (evita CORS no get-files-pdf). Usa ArquivoId. */
  downloadPdfArquivo(arquivo: DocumentoArquivoDto | any): void {
    const id = this.getArquivoId(arquivo);
    if (!id) return;
    const ano = Number((arquivo as any)?.ano ?? (arquivo as any)?.Ano ?? new Date().getFullYear());
    const baseUrl = (environment as any).endPoint || '';
    const url = `${baseUrl}/Documento/download-pdf`;
    const body = { ano, ids: [id] };
    this.http.post(url, body, { responseType: 'blob', headers: this.getAuthHeaders() }).subscribe({
      next: (blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', `documentos_${ano}_${Date.now()}.zip`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
        this.notifier.openToast('Download do PDF iniciado.', 'OK', 'success');
      },
      error: (err) => {
        console.error('[Download PDF] Falha:', err?.status, err?.message, err?.error);
        const msg = err?.error?.message || err?.message || 'Erro ao baixar o PDF.';
        this.notifier.openToast(msg, 'Erro', 'error');
      },
    });
  }

  /** Baixa o primeiro XML disponível em notaFiscal.arquivos ou fallback documentoId + ano da emissão. */
  downloadXml(): void {
    if (!this.data?.notaFiscal) return;
    const arquivos = this.getArquivosComXml();
    if (arquivos.length > 0) {
      this.downloadXmlArquivo(arquivos[0]);
      return;
    }
    const fileId = this.data.notaFiscal.documentoId ?? this.data.notaFiscal.DocumentoId;
    if (!fileId) return;
    const emissao = this.data.notaFiscal.emissao ?? this.data.notaFiscal.dataEmissao ?? (this.data.notaFiscal as any).DataEmissao;
    const ano = emissao
      ? (typeof emissao === 'string' ? Number(emissao.substring(0, 4)) : new Date(emissao).getFullYear())
      : new Date().getFullYear();
    this.doDownloadXml(String(fileId), ano, `nota-fiscal-${this.data.notaFiscal.numero ?? fileId}`);
  }

  private doDownloadXml(fileId: string, ano: number, baseFileName: string): void {
    const baseUrl = (environment as any).endPoint || '';
    const url = `${baseUrl}/Documento/download-xml?id=${encodeURIComponent(fileId)}&ano=${ano}&download=true`;
    this.http.get(url, { responseType: 'blob', headers: this.getAuthHeaders() }).subscribe({
      next: (blob) => {
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', `${baseFileName}.xml`.replace(/\s+/g, '-'));
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
        this.notifier.openToast('Download do XML iniciado.', 'OK', 'success');
      },
      error: async (err) => {
        const status = err?.status ?? err?.statusCode;
        let msg = 'Erro ao baixar o XML.';
        if (status === 0) {
          msg = 'Falha de rede ou CORS (status 0). Verifique o console (F12) e a origem permitida na API de arquivos.';
        } else if (status === 404) {
          if (err?.error instanceof Blob) {
            try {
              const text = await (err.error as Blob).text();
              const obj = typeof text === 'string' && text.length ? JSON.parse(text) : null;
              if (obj?.message) msg = obj.message;
            } catch (_) {
              msg = 'Arquivo XML não encontrado. Verifique se o documento existe no servidor de arquivos.';
            }
          } else {
            msg = 'Arquivo XML não encontrado. Verifique se o documento existe no servidor de arquivos.';
          }
        } else if (err?.error instanceof Blob) {
          msg = err?.message || msg;
        } else if (typeof err?.error === 'string') {
          msg = err.error;
        } else if (err?.error?.message) {
          msg = err.error.message;
        } else if (err?.message) {
          msg = err.message;
        }
        this.notifier.openToast(msg, 'Erro', 'error');
      },
    });
  }

  openLarge(no: string | number) {
    this.numero = String(no ?? '');
    if (!this.data?.notaFiscal) return;
    const nf = this.data.notaFiscal;
    nf.dataEntrada = nf.dataEntrada ? formatDate(nf.dataEntrada as any, 'yyyy-MM-dd', 'en') : null;
    nf.emissao = nf.emissao ? formatDate(nf.emissao as any, 'yyyy-MM-dd', 'en') : null;
    nf.dataConclusao = nf.dataConclusao ? formatDate(nf.dataConclusao as any, 'yyyy-MM-dd', 'en') : null;
    nf.agendamentoData = nf.agendamentoData ? formatDate(nf.agendamentoData as any, 'yyyy-MM-dd', 'en') : null;
    nf.dataPrevisaoEntrega = nf.dataPrevisaoEntrega ? formatDate(nf.dataPrevisaoEntrega as any, 'yyyy-MM-dd', 'en') : null;
    this.modal = this.modalService.open(this.content, {});
  }

}
