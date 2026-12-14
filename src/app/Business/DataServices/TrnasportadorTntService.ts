import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Motorista } from '../Models/motorista';

@Injectable({
    providedIn: 'root'
})

export class TransportadorTntService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='TransportadorTnt';

    Page(obj: any) : Observable<any> {                 
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    VerificarTransportadorTnt(PessoaId: any): Observable<any> {
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/VerificarTransportadorTnt/${PessoaId}`);
    }

    Load(id: number): Observable<Motorista> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Motorista>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Motorista>()));          
    }

    LoadByPessoaId(id: number): Observable<Motorista> {
      const url = `${this.baseUrl}/${this.controller}/LoadByPessoaId/${id}`;
      return this.httpClient.get<Motorista>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<Motorista>()));          
  }

    ListByTenant(id: any): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/ListByTenant/${id}`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
  }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }


    Update(obj: any) : Observable<any> {         
      return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<any>()));
    }   
}