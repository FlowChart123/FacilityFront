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

export class TurnoTntService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='TurnoTnt';

    Page(obj: any, tenantId:any) : Observable<any> {                      
        obj.extra=tenantId;
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page`, obj);        
    }

    Load(id: number): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));          
    }

    ListUsersAttached(tenantid,turnoid): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/ListUsersAttached/${tenantid}/${turnoid}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    
    SetUserAttached(tenantid,turnoid,username,status): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/SetUserAttached/${tenantid}/${turnoid}/${username}/${status}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }


    
   
    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    InsertOrUpdate(obj: any) : Observable<any> {         
      if (obj.id!=null ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<any>()));
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<any>()));
      }
    }  


}