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

export class EnderecamentoService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Enderecamento';

  FindCep(cep): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/FindCep/${cep}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  UpdateEnderecoDocumento(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/endereco/UpdateEnderecoDocumento/`, obj);
  }

  

  ListMunicipios(uf): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ListMunicipios/${uf}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  ListBairros(mid): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ListBairros/${mid}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }


  ListUF(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/listuf`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  ListTiposEndereco(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/ListTiposEndereco`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  GetGoogleAddress(Addr): Observable<any> {
    var tmp={
      endereco: Addr
    };
    const url = `${this.baseUrl}/${this.controller}/GetGoogleAddress`;
    return this.httpClient.post<any>(url, tmp, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ParseAddressPacket(obj): Observable<any> {
  
    const url = `${this.baseUrl}/${this.controller}/ParseAddressPacket`;
    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
}