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

export class RoteirizacaoService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Roteirizacao';

  ListPlanta(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListPlanta`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  ListFilialOrigem(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListFilialOrigem`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  ListFilialDestino(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListFilialDestino`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListEnderecosMapaDinamico(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListEnderecosMapaDinamico`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListCanal(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListCanal`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
  }
  ListSegmento(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListSegmento`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
  }
  ListDestinatario(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListDestinatario`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
  }
  ListRemetente(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListRemetente`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
  }

  GetUserId(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/FilialsForUser`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  RemoverDocumentoRomaneio(id): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RemoverDocumento/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListStatusSistema(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/ListStatusSistema`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
  }

  ListTipoPartidaChegada(): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/ListTipoPartidaChegada/`);
  }


  RomaneioSaldo(docs): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RomaneioSaldo`;
    return this.httpClient.post<any>(url, docs, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  RemoverDocumentos(docs): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RemoverDocumentos`;
    return this.httpClient.post<any>(url, docs, { headers: this.getAuthHeaders() })
  }

  MapaDinamico(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/MapaDinamico`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
  }
}