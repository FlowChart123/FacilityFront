import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { BaseService } from "../Services/BaseService";
import { NotificationService } from "../Services/NotificationService";
import { catchError } from "rxjs/operators";
import { Documento } from "../Models/documentos";
import {
  ModelCteCompor,
  RetornoGravarCte,
} from "../Models/model-cte-compor";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class DocumentosService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = "Documento";

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/Page/`,
      obj
    );
  }

  Load(id: number): Observable<Documento> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<Documento>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Documento>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient
      .post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: Documento): Observable<any> {
    if (obj.id != null) {
      return this.httpClient
        .put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<Documento>()));
    } else {
      return this.httpClient
        .post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Documento>()));
    }
  }

  getByChave(chave: string, tenantId?: string | null): Observable<Documento> {
    const tnt = (
      tenantId ??
      localStorage.getItem("tenant-selecionada") ??
      ""
    ).toString();
    const q = tnt ? `?tenantId=${encodeURIComponent(tnt)}` : "";
    const url = `${this.baseUrl}/${this.controller}/GetByChave/${encodeURIComponent(
      chave
    )}${q}`;
    return this.httpClient
      .get<Documento>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Documento>()));
  }

  getByAny(parametro: string): Observable<Documento[]> {
    const url = `${this.baseUrl}/${this.controller
      }/GetByAny/${parametro}/${(localStorage.getItem("tenant-selecionada") || "")
        .toString()}`;
    return this.httpClient
      .get<Documento[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Documento[]>()));
  }

  getTipoServico(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetTipoServico`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getTipoCte(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetTipoCte`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getCfopCte(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetCfopCte`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetServicoPrestado(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetServicoPrestado`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getEstados(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ListEstados`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getMunicipiosByEstado(idEstado): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ListMunicipiosByEstado/${idEstado}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  gravarCte(
    obj: ModelCteCompor,
    tenantId: string
  ): Observable<RetornoGravarCte> {
    return this.comporCte(tenantId, obj);
  }

  getListaDocumentoByCliente(tenantId): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/RetornarListDocsPorCliente/${tenantId}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getListaDocumentoByRemetente(tenantId): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/RetornarListDocsPorRemetente/${tenantId}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getListaDocumentoByDestinatario(tenantId): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/RetornarListDocsPorDestinatario/${tenantId}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  getListaDocumentoByRemetenteDetalhe(tenantId, body: any): Observable<any[]> {
    return this.httpClient
      .post<any[]>(
        `${this.baseUrl}/${this.controller}/RetornarListDocsPorRemetenteDetalhe/${tenantId}`,
        body
      )
      .pipe(catchError(this.handleError<any[]>()));
  }

  getListaDocumentoByDestinatarioDetalhe(
    tenantId,
    body: any
  ): Observable<any[]> {
    return this.httpClient
      .post<any[]>(
        `${this.baseUrl}/${this.controller}/RetornarListaDocsPorDestinatarioDetalhe/${tenantId}`,
        body
      )
      .pipe(catchError(this.handleError<any[]>()));
  }

  getListaDocumentoByClientesoDetalhe(tenantId, body: any): Observable<any[]> {
    return this.httpClient
      .post<any[]>(
        `${this.baseUrl}/${this.controller}/RetornarListaDocsPorClientesDetalhe/${tenantId}`,
        body
      )
      .pipe(catchError(this.handleError<any[]>()));
  }

  comporCte(
    tenantId: string,
    body: ModelCteCompor
  ): Observable<RetornoGravarCte> {
    return this.httpClient
      .post<RetornoGravarCte>(
        `${this.baseUrl}/${this.controller}/comporCte/${tenantId}`,
        body
      )
      .pipe(catchError(this.handleError<RetornoGravarCte>()));
  }

  getModalCte(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetModalCte`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
  getGridCte(body) {
    return this.httpClient
      .post<any[]>(`${this.baseUrl}/${this.controller}/enviar-grid-cte`, body)
      .pipe(catchError(this.handleError<any>()));
  }

  postFiles(files: any): Observable<any> {
    return this.httpClient
      .post<any[]>(`${this.baseUrl}/${this.controller}/add-files-xml`, files)
      .pipe(catchError(this.handleError<any>()));
  }

  postFilesNew(files: any, tenantId): Observable<any> {
    return this.httpClient
      .post<any[]>(
        `${this.baseUrl}/${this.controller}/new-add-files-xml/${tenantId}`,
        files
      )
      .pipe(catchError(this.handleError<any>()));
  }

  importarFornecedorXML(chave: string, tenantId: string): Observable<any> {
    const url = `${this.baseUrl}/roveri/importar-xml-nfe/${chave}/${tenantId}`;
    return this.httpClient
      .get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  GetNotaFiscalByNumero(numero): Observable<any> {
    const url = `${this.baseUrl}/Documento/get-nota-fiscal-numero/${numero}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ConsultaNotaDireto(obj): Observable<any> {
    const url = `${this.baseUrl}/Documento/ConsultaNotaDireto`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  ConsultaNotaAvancado(obj): Observable<any> {
    const url = `${this.baseUrl}/Documento/ConsultaNotaAvancado`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  
  

  
}
