import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { BaseService } from "../Services/BaseService";
import { NotificationService } from "../Services/NotificationService";
import { catchError } from "rxjs/operators";
import { Tenant } from "../Models/tenant";
import { Romaneio } from "../Models/romaneio";

@Injectable({
  providedIn: "root",
})
export class RomaneioService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = "Romaneio";

  Kanban(filialId): Observable<any> {
    return this.httpClient.get<any>(
      `${this.baseUrl}/${this.controller}/Kanban/${filialId}`
    );
  }

  RomaneioTipo(id): Observable<any> {
    return this.httpClient.get<any>(
      `${this.baseUrl}/${this.controller}/RomaneioTipo/${id}`
    );
  }

  UpdateKanban(obj): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/UpdateKanban/`,
      obj
    );
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete/${ids}`;
    return this.httpClient
      .get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  TiposRomaneio(): Observable<any> {
    return this.httpClient.get<any>(
      `${this.baseUrl}/${this.controller}/TiposRomaneio/`
    );
  }

  List(): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);
  }

  InsertOrUpdate(obj: Romaneio): Observable<any> {
    if (obj.id != null) {
      return this.httpClient
        .put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<Tenant>()));
    } else {
      return this.httpClient
        .post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Tenant>()));
    }
  }

  InsertRomaneio(obj: any): Observable<any> {
    return this.httpClient
      .post<any>(`${this.baseUrl}/${this.controller}/InsertRomaneio`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  EditRomaneio(obj: any): Observable<any> {
    return this.httpClient
      .put<any>(`${this.baseUrl}/${this.controller}/InsertRomaneio`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/Page/`,
      {... obj, orderDirection:'desc', search: 'filialId=' + localStorage.getItem("filial-selecionada").toString()}
    );
  }

  PageByFilial(obj: any, filialId): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/PageByFilial/`,
      {... obj, orderDirection:'desc', filialId }
    );
  }

  Load(id: number): Observable<Romaneio> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<Romaneio>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Romaneio>()));
  }

  GetRomaneioCarga(tenantId: string, filialId: number, romaneioStatusId: number = 5): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/get-romaneio-carga?tenantId=${tenantId}&filialId=${filialId}&romaneioStatusId=${romaneioStatusId}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetRomaneioCargaDocumento(romaneioId: string): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/get-romaneio-carga-documento?romaneioId=${romaneioId}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetRomaneioCargaParada(tenantId: string, romaneioId: string): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/get-romaneio-carga-parada?tenantId=${tenantId}&romaneioId=${romaneioId}`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
}
