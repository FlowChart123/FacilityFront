import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Motorista } from '../Models/motorista';

@Injectable({
  providedIn: 'root'
})

export class MotoristaService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Motorista';

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);
  }

  VerificarMotoristaTnt(PessoaId: any, fid): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/VerificarMotoristaTnt/${PessoaId}/${fid}`);
  }


  Teste()
  {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/VerificarMotoristaTnt/7a6e344c-53fa-476e-9bda-532d830f2dec/15`);
    
  }
  Load(id: number): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListByTenant(id: any): Observable<Motorista[]> {
    const url = `${this.baseUrl}/${this.controller}/ListByTenant/${id}`;
    return this.httpClient.get<Motorista[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Motorista[]>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }


  InsertOrUpdate(obj: Motorista): Observable<any> {
    if (obj.id != null) {
      return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<Motorista>()));
    }
    else {
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Motorista>()));
    }
  }
}