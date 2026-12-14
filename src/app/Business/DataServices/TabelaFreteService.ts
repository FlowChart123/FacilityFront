import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { BaseService } from "../Services/BaseService";
import { NotificationService } from "../Services/NotificationService";
import { catchError } from "rxjs/operators";
import { TabelaFrete } from "../Models/tabela-frete";

@Injectable({
  providedIn: "root",
})
export class TabelaFreteService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = "TabelaFrete";

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(
      `${this.baseUrl}/${this.controller}/Page/`,
      obj
    );
  }

  Load(id: number): Observable<TabelaFrete> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient
      .get<TabelaFrete>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<TabelaFrete>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient
      .post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  InsertOrUpdate(obj: TabelaFrete): Observable<any> {
    if (obj.id != null) {
      return this.httpClient
        .put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<TabelaFrete>()));
    } else {
      return this.httpClient
        .post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
        .pipe(catchError(this.handleError<TabelaFrete>()));
    }
  }
}
