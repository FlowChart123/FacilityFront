import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Tenant } from '../Models/tenant';

@Injectable({
  providedIn: 'root'
})

export class FilialService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Filial';

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);
  }

  Load(id: number): Observable<Tenant> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient.get<Tenant>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Tenant>()));
  }

  List(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/List/`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }


  LoadByEmpresaId(id): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetByTenantId/${id}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  
  GetByTenantId(tenantId): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetByTenantId/${tenantId}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
  CurrentTenantId(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/CurrentTenantId`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  

  ByCurrentUser(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ByUser`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }


  InsertOrUpdate(obj: Tenant): Observable<any> {
    if (obj.id != null) {
      return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<Tenant>()));
    }
    else {
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Tenant>()));
    }
  }

  GetListByTenantId(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/List-tenant-filial`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
}