import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { RegiaoBase } from '../Models/regiao-base';

@Injectable({
  providedIn: 'root'
})
export class RegiaoBaseService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment['endPoint'];
  private readonly controller = 'RegiaoEntrega';

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/RegiaoBasePage`,
      obj,
      { headers: this.getAuthHeaders() }
    ).pipe(catchError(this.handleError<any>()));
  }

  Load(id: string): Observable<RegiaoBase> {
    const url = `${this.baseUrl}/${this.controller}/RegiaoBaseLoad/${id}`;
    return this.httpClient.get<RegiaoBase>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<RegiaoBase>()));
  }

  List(): Observable<RegiaoBase[]> {
    const url = `${this.baseUrl}/${this.controller}/RegiaoBaseList`;
    return this.httpClient.get<RegiaoBase[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<RegiaoBase[]>()));
  }

  Delete(ids: string[]): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RegiaoBaseDelete`;
    return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  Insert(obj: RegiaoBase): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/RegiaoBaseInsert`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  Update(obj: RegiaoBase): Observable<any> {
    return this.httpClient.put<any>(
      `${this.baseUrl}/${this.controller}/RegiaoBaseUpdate`,
      obj,
      { headers: this.getAuthHeaders() }
    );
  }

  InsertOrUpdate(obj: RegiaoBase): Observable<any> {
    const id = (obj as any).id ?? (obj as any).Id;
    if (id) {
      return this.Update(obj);
    }
    return this.Insert(obj);
  }
}
