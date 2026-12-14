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

export class RoteirizacaoDetalhesService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='RoteirizacaoDetalhes';
    
    GetDetalhes(modo,obj): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/Detalhes/${modo}`;
        return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
         
        .pipe(catchError(this.handleError<any>()));          
    }
    
    DetalhesForLastmile(obj): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/DetalhesForLastmile`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    DetalhesForUfMunicipio(obj): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/DetalhesForUfMunicipio`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    DetalhesForFilialDestino(obj): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/DetalhesForFilialDestino`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }


    DetalhesForDestinatario(obj): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/DetalhesForDestinatario`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    DetalhesForCep(modo,obj): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/DetalhesForCep/${modo}`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }    

}