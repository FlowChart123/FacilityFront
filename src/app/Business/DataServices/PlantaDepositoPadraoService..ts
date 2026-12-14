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

export class PlantaDepositoPadraoService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='PlantaDepositoPadrao';

    Page(obj: any, depositoId) : Observable<any> {                
        obj.extra=depositoId.toString();
        console.log(depositoId);
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }
    
    Load(id: number): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));          
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }


    GerarPadrao(obj: any) : Observable<any> {         
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/GerarSequencia`, obj)
      .pipe(catchError(this.handleError<any>()));

    }  

    GerarManualmente(obj: any) : Observable<any> {         
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/GerarManualmente`, obj)
      .pipe(catchError(this.handleError<any>()));

    }  


    ExcluirPadrao(obj: any) : Observable<any> {         
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/ExcluirPadrao`, obj)
      .pipe(catchError(this.handleError<any>()));

    }  



    ExcluirPosicoes(plantaDepositoId: any) : Observable<any> {         
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/ExcluirPosicoes/${plantaDepositoId}`)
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