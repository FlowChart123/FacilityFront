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
 
export class ProdutoTntService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='ProdutoTnt';

    Page(obj: Pager) : Observable<any> {          
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
     PagePlus(obj: Pager,clienteId) : Observable<any> {                      
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/PagePlus/${clienteId}`, obj);        
    }

    Load(id: number): Observable<Produto> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Produto>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Produto>()));
          
    }

     LoadByCodigo(codigo): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/LoadByCodigo/${codigo}`;
        return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));          
    }

    LoadCodigo(codigo: string): Observable<Produto> {
      const url = `${this.baseUrl}/${this.controller}/LoadCodigo/${codigo}`;
      return this.httpClient.get<Produto>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<Produto>()));
        
  }
    List() : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);        
    }
    InsertOrUpdate(obj: any) : Observable<any> {     
         return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/InsertOrUpdate`, obj)
          .pipe(catchError(this.handleError<Produto>()));
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }
   
}