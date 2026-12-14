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
export class TituloCentroCustoService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Titulo';

    Page(obj: any): Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/CentroCusto/Page`, obj, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));        
    }
    
    Load(id: number): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/CentroCusto/Load/${id}`;
        return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));          
    }

   List(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/CentroCusto/List`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    Delete(ids: number[]): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/CentroCusto/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
    }

    InsertOrUpdate(obj: any): Observable<any> {         
      if (obj.id != null && obj.id != 0) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/CentroCusto/Update`, obj, { headers: this.getAuthHeaders() })
            .pipe(catchError(this.handleError<any>()));
      }
      else {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/CentroCusto/Insert`, obj, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));
      }
    }

    GetByTituloId(tituloId: string): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/CentroCusto/GetByTituloId/${tituloId}`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));
    }   
}

