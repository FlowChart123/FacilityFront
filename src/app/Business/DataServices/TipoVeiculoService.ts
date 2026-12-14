import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Veiculo } from '../Models/veiculo';

@Injectable({
    providedIn: 'root'
})

export class VeiculoTipoService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='VeiculoTipo';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }

    List() : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);        
  }


    CalcFrete(obj: any) : Observable<any> {                
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/CalcularFrete/`, obj);        
    }
    
    Load(id: number): Observable<Veiculo> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Veiculo>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Veiculo>()));          
    }

   
    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    InsertOrUpdate(obj: Veiculo) : Observable<any> {         
      if (obj.id!=null ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
          .pipe(catchError(this.handleError<Veiculo>()));
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<Veiculo>()));
      }
    }  


}