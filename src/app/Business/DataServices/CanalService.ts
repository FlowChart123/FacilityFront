import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Canal } from '../Models/canal';

@Injectable({
    providedIn: 'root'
})

export class CanalService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Canal';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: number): Observable<Canal> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Canal>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Canal>()));          
    }

   List(): Observable<Canal[]> {
      const url = `${this.baseUrl}/${this.controller}/List`;
      return this.httpClient.get<Canal[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<Canal[]>()));          
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }


    InsertOrUpdate(obj: Canal) : Observable<any> {         
      if (obj.id!=null ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<Canal>()));
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Canal>()));
      }
    }   
}