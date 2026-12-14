import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Cep } from '../Models/cep';

@Injectable({
    providedIn: 'root'
})

export class CepService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Cep';

    Page(obj: any, f:any, tp) : Observable<any> {                
      var tmp={
        model:obj,
        filter:f,
        tipoSearch: tp
      };

        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, tmp);        
    }
    
    Load(id: number): Observable<Cep> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Cep>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Cep>()));          
    }




  
}