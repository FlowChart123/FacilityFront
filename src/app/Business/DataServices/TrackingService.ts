import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { map, catchError } from 'rxjs/operators';
import { NotificationResult } from '../Interfaces/NotificationResult';
import { createUser } from './../Models/login';
import { Pager } from '../Models/pager';
import { Categoria } from '../Models/categoria';
import { AuthService } from '../Services/AuthService';


@Injectable({
    providedIn: 'root'
})

export class CMDashboardService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='CMDashboard';

    Tracking001(codigoCliente,data) : Observable<any> {          
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/Tracking001/${codigoCliente}/${data}`);        
    }

    RotasDoDia(codigoCliente,data) : Observable<any> {          
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/RotasDoDia/${codigoCliente}/${data}`);        
    }

    Servicos(codigoCliente,data) : Observable<any> {          
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/Servicos/${codigoCliente}/${data}`);        
    }

    Ocorrencias(codigoCliente,data) : Observable<any> {          
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/Ocorrencias/${codigoCliente}/${data}`);        
    }
    
}