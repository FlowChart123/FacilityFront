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
import { Produto } from '../Models/produto';

@Injectable({
    providedIn: 'root'
})
 
export class ProdutoEmbalagensService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='ProdutoEmbalagens';

    Page(obj: Pager) : Observable<any> {          
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: number): Observable<Produto> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Produto>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Produto>()));
          
    }

    List(id) : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/${id}`);        
    }
    
    

    InsertOrUpdate(obj: any) : Observable<any> {              
      if (obj.id ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<Produto>()));
      }
      else{        
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj);
        // .pipe(catchError(this.handleError<Produto>()));
      }
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      let tmp=[];
      let o = ids.replace('.','').replace('.','');

      tmp.push(o);  
           console.log(o); 
      return this.httpClient.post<any>(url, tmp, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }
   
}