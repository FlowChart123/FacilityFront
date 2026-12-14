import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { TituloTnt } from '../Models/titulo-tnt';

@Injectable({
    providedIn: 'root'
})

export class TituloTntService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Titulo';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: string): Observable<TituloTnt> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<TituloTnt>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<TituloTnt>()));          
    }

   List(): Observable<TituloTnt[]> {
      const url = `${this.baseUrl}/${this.controller}/List`;
      return this.httpClient.get<TituloTnt[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<TituloTnt[]>()));          
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    InsertOrUpdate(obj: TituloTnt) : Observable<any> {         
      if (obj.id!=null && obj.id != '' && obj.id != '00000000-0000-0000-0000-000000000000') {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj, { headers: this.getAuthHeaders() });
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj, { headers: this.getAuthHeaders() });
      }
    }

    GetTipoTituloContasAPagar(): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/TipoTitulo/ContasAPagar`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    GetTipoDocumentoContasAPagar(): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/TipoDocumento/ContasAPagar`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    InsertOrUpdateTituloCompleto(obj: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/InsertOrUpdateTituloCompleto`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }   
}

