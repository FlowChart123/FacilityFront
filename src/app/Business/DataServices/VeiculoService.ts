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

export class VeiculoService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='Veiculo';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }

    CalcFrete(obj: any) : Observable<any> {                
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/CalcularFrete/`, obj);        
    }
    
    Load(id): Observable<Veiculo> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<Veiculo>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Veiculo>()));          
    }

    LoadByCodigo(codigo): Observable<Veiculo> {
        const url = `${this.baseUrl}/${this.controller}/LoadByCodigo/${codigo}`;
        return this.httpClient.get<Veiculo>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<Veiculo>()));          
    }

    LoadPlaca(placa: string): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/LoadPlaca/${placa}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
  }

    ByCurrentUser(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/ByUser`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    ListCarroceriasTipo(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/ListCarroceriasTipo`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    ListTipoRodado(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/ListTipoRodado`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    VeiculosTipo(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/TiposVeiculo`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    VeiculosPorTipo(id, filialId): Observable<any[]> {            
      const url = `${this.baseUrl}/${this.controller}/VeiculosPorTipo/${id}/${filialId}`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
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