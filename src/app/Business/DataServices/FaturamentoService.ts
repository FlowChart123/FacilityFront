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

export class FaturamentoService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'faturamento';

  Page(obj: any, f: any, tp): Observable<any> {
    var tmp = {
      model: obj,
      filter: f,
      tipoSearch: tp
    };

    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, tmp);
  }

  SalvarParcelamento(obj): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/SalvarParcelamento/`, obj);
  }

  Select01(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Select01`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  Select02(obj): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Select02`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }


  Historico(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Historico`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  LoadParcelas(tituloId): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/LoadParcelas/${tituloId}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  HistoricoDocumentos(id): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/HistoricoDocumentos/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  HistoricoRemove(items): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/HistoricoRemove`;
    return this.httpClient.post<any>(url, items, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  SalvarTituloDocumentos(obj) {
    const url = `${this.baseUrl}/${this.controller}/SalvarTituloDocumentos`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  
  gerarPdf(TituloId): Observable<ArrayBuffer> {    
    const url = `${this.baseUrl}/FaturamentoReport/Report1/${TituloId}`;
    return this.httpClient.get(url, {
      responseType: 'arraybuffer',
    });
  }

}