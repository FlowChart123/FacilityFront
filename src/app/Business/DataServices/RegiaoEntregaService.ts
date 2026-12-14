import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { RegiaoEntrega } from '../Models/regiao-entrega.model';

@Injectable({
  providedIn: 'root',
})
export class RegiaoEntregaService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment['endPoint'];
  private readonly controller = 'RegiaoEntrega';

  Page(obj: any): Observable<any> {
    return this.httpClient
      .post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj, {
        headers: this.getAuthHeaders(),
      })
      .pipe(catchError(this.handleError<any>()));
  }

  Load(id: string): Observable<RegiaoEntrega> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<RegiaoEntrega>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<RegiaoEntrega>()));
  }

  List(): Observable<RegiaoEntrega[]> {
    const url = `${this.baseUrl}/${this.controller}/List`;
    return this.httpClient
      .get<RegiaoEntrega[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<RegiaoEntrega[]>()));
  }

  Delete(ids: string[]): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient
      .post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  Insert(obj: RegiaoEntrega): Observable<RegiaoEntrega> {
    return this.httpClient.post<RegiaoEntrega>(
      `${this.baseUrl}/${this.controller}/Insert`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  Update(obj: RegiaoEntrega): Observable<RegiaoEntrega> {
    return this.httpClient.put<RegiaoEntrega>(
      `${this.baseUrl}/${this.controller}/Update`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  InsertOrUpdate(obj: RegiaoEntrega): Observable<RegiaoEntrega> {
    if (obj.id != null && obj.id !== '') {
      return this.Update(obj);
    }
    return this.Insert(obj);
  }
}
