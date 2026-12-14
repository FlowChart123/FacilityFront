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

export class ClienteTntService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Cliente';

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);
  }

  VerificarClienteTnt(PessoaId: any): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/VerificarClienteTnt/${PessoaId}`);
  }

  Load(pessoaId, tenantID): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Load/${pessoaId}/${tenantID}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  LoadByPessoaId(id: number): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/LoadByPessoaId/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListByTenant(id: any): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ListByTenant/${id}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  SheetOcorrencias(clienteCodigoId: any): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/SheetOcorrencias/${clienteCodigoId}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }

  UpdateOcorrencias(obj: any,codigoClienteId): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/UpdateOcorrencias/${codigoClienteId}`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  Update(obj: any): Observable<any> {
    return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/InsertOrUpdate`, obj)
      .pipe(catchError(this.handleError<any>()));
  }
}