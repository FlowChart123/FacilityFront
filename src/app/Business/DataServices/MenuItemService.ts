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
import { MenuItem } from '../Models/menuitem';
import { LeftMenuModel } from '../UIModels/LeftMenu';

declare var crypto: any;


@Injectable({
    providedIn: 'root'
})

export class MenuItemService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='MenuItem';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: number): Observable<MenuItem> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<MenuItem>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<MenuItem>()));          
    }

    List() : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);        
    }
    

    Delete(id: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete/${id}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    

    ChangePosition(obj): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/ChangePosition`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    InsertOrUpdate(obj: MenuItem) : Observable<any> {         
      if (obj.id!=null ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<MenuItem>()));
      }
      else{                
        //vou por um id apenas pra postar o guid
        obj.id=crypto.randomUUID();

        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<MenuItem>()));
      }
    }

    LeftMenu(id,modo): Observable<any[]> {      
      //id do sistema 1 facility 2 comprovamais
      //modo 0 = o sidebar em si, 1 o menu de cadastro
      const url = `${this.baseUrl}/${this.controller}/ListMenu/${id}/${modo}`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));
    }

    PartialMenu(sistemaid,modo,id): Observable<any[]> {      
      //id do sistema 1 facility 2 comprovamais
      //modo 0 = o sidebar em si, 1 o menu de cadastro
      const url = `${this.baseUrl}/${this.controller}/PartialMenu/${sistemaid}/${modo}/${id}`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));
    }

    SaveBatch(batch: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/InsertBatch`;
      return this.httpClient.post<any>(url, batch,  { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
    }
    
   
}