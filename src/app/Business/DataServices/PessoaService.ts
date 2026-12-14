import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { BaseService } from "../Services/BaseService";
import { NotificationService } from "../Services/NotificationService";
import { map, catchError } from "rxjs/operators";
import { NotificationResult } from "../Interfaces/NotificationResult";
import { createUser } from "./../Models/login";
import { Pager } from "../Models/pager";
import { Pessoa } from "../Models/pessoa";
import { PessoaFisicaComplemento } from "../Models/pessoaFisicaComplemento";
import { PessoaJuridica } from "../Models/pessoaJuridica";

@Injectable({
  providedIn: "root",
})
export class PessoaService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = "Pessoa";

  Page(obj: any): Observable<any> {    
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/Page/`,
      obj
    );
  }

  PageFornecedores(obj: any): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/PageFornecedores/`,
      obj
    );
  }

  
  Load(id: string): Observable<Pessoa> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<Pessoa>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Pessoa>()));
  }

  List(): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);
  }

  ListTiposTomador(): Observable<any> {
    return this.httpClient.get<any>(
      `${this.baseUrl}/${this.controller}/ListTiposTomador/`
    );
  }

  ListTiposContato(): Observable<any> {
    return this.httpClient.get<any>(
      `${this.baseUrl}/${this.controller}/ListTiposContato/`
    );
  }

  LoadByCpf(cpf: string): Observable<Pessoa> {
    const url = `${this.baseUrl}/${this.controller}/LoadCpf/${cpf}`;
    return this.httpClient.get<Pessoa>(url, { headers: this.getAuthHeaders() });
  }

  LoadByCnpj(cnpj: string): Observable<Pessoa> {
    const url = `${this.baseUrl}/${this.controller}/LoadCnpj/${cnpj}`;
    return this.httpClient.get<Pessoa>(url, { headers: this.getAuthHeaders() });
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient
      .post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: Pessoa): Observable<any> {
    return this.httpClient
        .post<any>(`${this.baseUrl}/${this.controller}/InsertOrUpdate`, obj)
        .pipe(catchError(this.handleError<Pessoa>()));
  }

  UpdateComplementosFisica(obj: PessoaFisicaComplemento): Observable<any> {
    return this.httpClient
      .put<any>(
        `${this.baseUrl}/${this.controller}/UpdateComplementosFisica`,
        obj
      )
      .pipe(catchError(this.handleError<PessoaFisicaComplemento>()));
  }

  UpdateComplementosJuridica(obj: PessoaJuridica): Observable<any> {
    return this.httpClient
      .put<any>(
        `${this.baseUrl}/${this.controller}/UpdateComplementosJuridica`,
        obj
      )
      .pipe(catchError(this.handleError<PessoaJuridica>()));
  }

  PessoaCompleta(id: string): Observable<Pessoa> {
    const url = `${this.baseUrl}/${this.controller}/PessoaCompleta/${id}`;
    return this.httpClient
      .get<Pessoa>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Pessoa>()));
  }
}
