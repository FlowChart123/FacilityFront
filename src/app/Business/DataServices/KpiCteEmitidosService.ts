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
export class KpiCteEmitidosService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment['endPoint'];
  private readonly controller = 'KpiCteEmitidos';

  /**
   * Lista dados do KPI CT-e emitidos (tenantId + período YYYY-MM).
   */
  listar(tenantId: string, anoMesInicial: string, anoMesFinal: string): Observable<any[]> {
    const url = `${this.baseUrl}/${this.controller}?tenantId=${encodeURIComponent(tenantId)}&anoMesInicial=${encodeURIComponent(anoMesInicial)}&anoMesFinal=${encodeURIComponent(anoMesFinal)}`;
    return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any[]>()));
  }
}
