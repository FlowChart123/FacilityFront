import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { BaseService } from "../Services/BaseService";
import { NotificationService } from "../Services/NotificationService";
import { catchError } from "rxjs/operators";
import { EtiquetaAnyMarketing } from "../Models/EtiquetaAnyMarketing";

@Injectable({
  providedIn: "root",
})
export class EtiquetaAnyMarketingService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = "documento";

  Load(): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}/PesquisarDocumentosPorRemetente/1D149B9D-E191-4519-8AD4-778E06F3A229`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }

  Delete(): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Documento/PesquisarDocumentosPorRemetente/1D149B9D-E191-4519-8AD4-778E06F3A229`;
    return this.httpClient
      .get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
}
