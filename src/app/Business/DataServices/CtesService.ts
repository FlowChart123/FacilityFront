import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { BaseService } from "../Services/BaseService";
import { NotificationService } from "../Services/NotificationService";
import { catchError } from "rxjs/operators";
import { Ctes } from "../Models/ctes";


@Injectable({
  providedIn: "root",
})
export class CtesService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = "documento";

  Page(obj: any): Observable<any> {
    const ret = this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/enviar-grid-cte/`,
      obj
    );

    return ret;
  }

  getGridCte(body) {
    return this.httpClient
      .post<any[]>(`${this.baseUrl}/${this.controller}/enviar-grid-cte`, body)
      .pipe(catchError(this.handleError<any>()));
  }
  Load(id: number): Observable<Ctes> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<Ctes>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Ctes>()));
  }

  LoadCte(id: number): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/LoadCTe/${id}`;
    return this.httpClient
      .get<Ctes>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Ctes>()));
  }
  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient
      .post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: Ctes): Observable<any> {
    if (obj.id != null) {
      return this.httpClient
        .put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<Ctes>()));
    } else {
      return this.httpClient
        .post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Ctes>()));
    }
  }

  buscarRotas(obj: any): Observable<any[]> {
    return this.httpClient
      .post<any>(`${this.baseUrl}/frete/localizar-rotas`, obj)
      .pipe(catchError(this.handleError<any[]>()));
  }

  calcularFrete(obj: any): Observable<any> {
    return this.httpClient
      .post<any>(`${this.baseUrl}/frete/calcular-frete`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  cancelarCte(obj: any): Observable<any> {
    return this.httpClient
      .post<any>(`${this.baseUrl}/${this.controller}/cancelar-cte`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  enviarSefaz(obj: any): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/enviar-cte-sefaz`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  retornarEndereco(cep: string): Observable<any> {
    const url = `${this.baseUrl}/frete/retornar-endereco/${cep}`;
    return this.httpClient
      .get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
}
