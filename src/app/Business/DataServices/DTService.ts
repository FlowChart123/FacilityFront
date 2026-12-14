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

export class DtService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'DocumentoTransporte';

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);
  }

  LoadBucketByMDFE(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/LoadBucketByMDFE/`, obj);
  }

  AssignRomaneiosMdfe(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/AssignRomaneiosMdfe/`, obj);
  }

  
  Load(id: number): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  List(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/List`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }

  DeleteBucket(id: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/DeleteBucket/${id}`;
    return this.httpClient.delete<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }

  SaveBucket(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/SaveBucket`, obj)
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: any): Observable<any> {
    if (obj.id != '00000000-0000-0000-0000-000000000000') {
      return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<any>()));
    }
    else {
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<any>()));
    }
  }


  ListDocumentos(_dtId, _romaneioId): Observable<any> {
    var tmp = {
      dtId: _dtId,
      romaneioId: _romaneioId
    }
    const url = `${this.baseUrl}/${this.controller}/ListDocumentos`;
    return this.httpClient
      .post<any>(url, tmp, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  AddDocumento(romaneioId, documentoId): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/AddDocumento/${romaneioId}/${documentoId}`;
    return this.httpClient
      .get<any>(url, { headers: this.getAuthHeaders() })
  }
  MixRomaneio(numero, romaneioid): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/MixRomaneio/${numero}/${romaneioid}`;
    return this.httpClient
      .get<any>(url, { headers: this.getAuthHeaders() })
  }
  RemoveDocumento(romaneioId, documentoId): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RemoveDocumento/${romaneioId}/${documentoId}`;
    return this.httpClient
      .get<any>(url, { headers: this.getAuthHeaders() })
  }
}