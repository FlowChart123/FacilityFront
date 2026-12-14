import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Claim } from '../Models/claim';


@Injectable({
    providedIn: 'root'
})

export class ClaimService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Claim';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }

   List() : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);        
    }

    ListForRole(roleid) : Observable<any[]> {                
      return this.httpClient.get<any[]>(`${this.baseUrl}/${this.controller}/ListForRole/${roleid}`);        
    }

     ListForUser(userId) : Observable<any[]> {                
      return this.httpClient.get<any[]>(`${this.baseUrl}/${this.controller}/ListForUser/${userId}`);        
    }

    SetForUser(userId, claimValue, claimType, status) : Observable<any[]> {                
      return this.httpClient.get<any[]>(`${this.baseUrl}/${this.controller}/SetForUser/${userId}/${claimValue}/${claimType}/${status}`);        
    }
    
    Load(id: number): Observable<Claim> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Claim>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Claim>()));          
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    


    InsertOrUpdate(obj: Claim) : Observable<any> {         
      if (obj.id!=null ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<Claim>()));
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Claim>()));
      }
    }   

    
}