import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { ContaContabil } from '../Models/conta-contabil';

@Injectable({
    providedIn: 'root'
})

export class ContaContabilService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='ContaContabil';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: number): Observable<ContaContabil> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<ContaContabil>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<ContaContabil>()));          
    }

   List(): Observable<ContaContabil[]> {
      const url = `${this.baseUrl}/${this.controller}/List`;
      return this.httpClient.get<ContaContabil[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<ContaContabil[]>()));          
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }


    InsertOrUpdate(obj: ContaContabil) : Observable<any> {         
      if (obj.id!=null && obj.id != 0) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj, { headers: this.getAuthHeaders() });
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj, { headers: this.getAuthHeaders() });
      }
    }   
}

