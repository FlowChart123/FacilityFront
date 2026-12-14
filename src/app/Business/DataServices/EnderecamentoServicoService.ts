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
import { LeftMenuModel } from '../UIModels/LeftMenu';

@Injectable({
  providedIn: 'root'
})

export class EnderecamentoServicoService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Endereco';

  GetTipos(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetTipos`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetUf(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetUf`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetMunicipios(uf): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetMunicipios/${uf}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetBairros(municipioId): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetBairros/${municipioId}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
  GetLogradouros(municipioId, bairroId): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetLogradouros/${municipioId}/${bairroId}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
   GetByCep(cep): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/GetByCep/${cep}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
}