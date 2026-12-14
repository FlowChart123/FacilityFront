import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { map, catchError } from 'rxjs/operators';
import { NotificationResult } from '../Interfaces/NotificationResult';
import { createUser } from './../Models/login';
import { Pager } from '../Models/pager';
import { Despesa } from '../Models/despesa';


@Injectable({
    providedIn: 'root'
})

export class OrdemServicoService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='OrdemServico';

    Page(obj: Pager) : Observable<any> {          
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: number): Observable<Despesa> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Despesa>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Despesa>()));
          
    }

    InsertOrUpdate(obj: any) : Observable<any> {     
      if (obj.id!='00000000-0000-0000-0000-000000000000') {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj);
          // .pipe(catchError(this.handleError<Despesa>()));
      }
      else{        
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj);
        // .pipe(catchError(this.handleError<Despesa>()));
      }
    }

       Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }
   
}