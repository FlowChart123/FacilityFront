import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { VeiculoTipo } from '../Models/veiculoTipo';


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
    
    List() : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);        
    }


}