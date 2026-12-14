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

export class TenantClienteService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'TenantCliente';

  Page(obj: any): Observable<any> {
    var tmp = {
      model: obj,
    };

    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, tmp);
  }

  Load(id: number): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

   List(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/List`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: any): Observable<any> {    
    if (obj.id != null) {      
      return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<any>()));
    }
    else {
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<any>()));
    }
  }

  ConsultarCnpj(cnpj): Observable<any> {
    const url = `${this.baseUrl}/TenantCliente/ConsultarCnpj/${cnpj}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  ConsultarDadosEmpresa(cnpj): Observable<any> {
    const url = `${this.baseUrl}/TenantCliente/ConsultarDadosEmpresa/${cnpj}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ConsultarEnderecos(pessoaId): Observable<any> {
    const url = `${this.baseUrl}/TenantCliente/ConsultarEnderecos/${pessoaId}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }


}