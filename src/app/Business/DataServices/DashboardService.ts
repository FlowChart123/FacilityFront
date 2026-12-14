import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})

export class DashboardService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'dashboard';

  Page(obj: any, f: any, tp): Observable<any> {
    var tmp = {
      model: obj,
      filter: f,
      tipoSearch: tp
    };

    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, tmp);
  }

  

  MatrizPendencias(dias,tenantId, filialId, clienteCodigoId): Observable<any> {
    const url = `${this.baseUrl}/MatrixPendencias/GetMatrix/${dias}/${tenantId}/${filialId}/${clienteCodigoId}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  
  ListarNotas(filialId: number, data: string, anterior = false): Observable<any> {
    const url = `${this.baseUrl}/Documento/get-nota-fiscal-filial-data-entrada/${filialId}/${data}?anterior=${anterior ? 'true' : 'false'}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  GetNotaFiscal(tenantId,id): Observable<any> {
    const url = `${this.baseUrl}/Documento/get-nota-fiscal/${tenantId}/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  
  
  MatrixSla(tenantId,clienteCodigo): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/MatrixSla/${tenantId}/${clienteCodigo}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  MatrixClienteMes(tenantId,clienteCodigo,dt): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/MatrixClienteMes/${tenantId}/${clienteCodigo}/${dt}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  
  MatrixFilialMes(tenantId,clienteCodigo,dt): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/MatrixFilialMes/${tenantId}/${clienteCodigo}/${dt}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  MatrixFilial2Mes(tenantId,clienteCodigo): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/MatrixFilial2Mes/${tenantId}/${clienteCodigo}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  

  
}