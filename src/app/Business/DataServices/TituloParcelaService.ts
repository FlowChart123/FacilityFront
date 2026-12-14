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
export class TituloParcelaService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Titulo';

    Page(obj: any): Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Parcela/Page`, obj, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));        
    }
    
    Load(id: string): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/Parcela/Load/${id}`;
        return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));          
    }

   List(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/Parcela/List`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    Delete(ids: string[]): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Parcela/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
    }

    InsertOrUpdate(obj: any): Observable<any> {         
      if (obj.id != null && obj.id !== '00000000-0000-0000-0000-000000000000' && obj.id !== '' && obj.id !== undefined) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Parcela/Update`, obj, { headers: this.getAuthHeaders() })
            .pipe(catchError(this.handleError<any>()));
      }
      else {
        // Remover o ID para insert
        const { id, ...insertObj } = obj;
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Parcela/Insert`, insertObj, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));
      }
    }

    GetByTituloId(tituloId: string): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/Parcela/GetByTituloId/${tituloId}`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));
    }

    GerarParcelas(model: any): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/Parcela/GerarParcelas`;
      return this.httpClient.post<any[]>(url, model, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));
    }
}


