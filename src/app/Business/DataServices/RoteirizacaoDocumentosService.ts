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

export class RoteirizacaoDocumentosService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='RoteirizacaoDocumentos';
    
    ForLastMile(obj): Observable<any> {      
      const url = `${this.baseUrl}/${this.controller}/ForLastMile`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    ForUFMunicipio(obj): Observable<any> {      
      const url = `${this.baseUrl}/${this.controller}/ForUFMunicipio`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    ForFilialDestino(obj): Observable<any> {      
      const url = `${this.baseUrl}/${this.controller}/ForFilialDestino`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    ForDestinatario(obj): Observable<any> {      
      const url = `${this.baseUrl}/${this.controller}/ForDestinatario`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    ForBaseCep(modo,obj): Observable<any> {      
      const url = `${this.baseUrl}/${this.controller}/ForBaseCep/${modo}`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

    ForPrincipal(obj): Observable<any> {      
      const url = `${this.baseUrl}/${this.controller}/ForPrincipal`;
      return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })       
      .pipe(catchError(this.handleError<any>()));          
    }

}