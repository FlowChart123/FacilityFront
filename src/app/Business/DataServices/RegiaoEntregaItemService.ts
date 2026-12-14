import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { RegiaoEntregaItem } from '../Models/regiao-entrega-item.model';

@Injectable({
  providedIn: 'root',
})
export class RegiaoEntregaItemService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment['endPoint'];
  private readonly controller = 'RegiaoEntregaItem';

  Page(obj: any): Observable<any> {
    return this.httpClient
      .post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj, {
        headers: this.getAuthHeaders(),
      })
      .pipe(catchError(this.handleError<any>()));
  }

  Load(id: string): Observable<RegiaoEntregaItem> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<RegiaoEntregaItem>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<RegiaoEntregaItem>()));
  }

  ListByRegiaoEntrega(regiaoEntregaId: string): Observable<RegiaoEntregaItem[]> {
    const url = `${this.baseUrl}/${this.controller}/ListByRegiaoEntrega/${regiaoEntregaId}`;
    return this.httpClient
      .get<RegiaoEntregaItem[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<RegiaoEntregaItem[]>()));
  }

  Delete(ids: string[]): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient
      .post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  Insert(obj: RegiaoEntregaItem): Observable<RegiaoEntregaItem> {
    return this.httpClient.post<RegiaoEntregaItem>(
      `${this.baseUrl}/${this.controller}/Insert`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  Update(obj: RegiaoEntregaItem): Observable<RegiaoEntregaItem> {
    return this.httpClient.put<RegiaoEntregaItem>(
      `${this.baseUrl}/${this.controller}/Update`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  InsertOrUpdate(obj: RegiaoEntregaItem): Observable<RegiaoEntregaItem> {
    if (obj.id != null && obj.id !== '') {
      return this.Update(obj);
    }
    return this.Insert(obj);
  }
}
