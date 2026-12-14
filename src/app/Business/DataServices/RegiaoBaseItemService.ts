import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { RegiaoBaseItem } from '../Models/regiao-base-item.model';

@Injectable({
  providedIn: 'root',
})
export class RegiaoBaseItemService extends BaseService {
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly baseUrl = environment['endPoint'];
  private readonly controller = 'RegiaoEntrega';

  ListByRegiaoBase(regiaoBaseId: string): Observable<RegiaoBaseItem[]> {
    const url = `${this.baseUrl}/${this.controller}/RegiaoBaseItemListByRegiaoBase/${regiaoBaseId}`;
    return this.httpClient.get<RegiaoBaseItem[]>(url, {
      headers: this.getAuthHeaders(),
    });
  }

  Load(id: string): Observable<RegiaoBaseItem> {
    const url = `${this.baseUrl}/${this.controller}/RegiaoBaseItemLoad/${id}`;
    return this.httpClient.get<RegiaoBaseItem>(url, {
      headers: this.getAuthHeaders(),
    });
  }

  Delete(ids: string[]): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RegiaoBaseItemDelete`;
    return this.httpClient.post<any>(url, ids, {
      headers: this.getAuthHeaders(),
    });
  }

  Insert(obj: RegiaoBaseItem): Observable<RegiaoBaseItem> {
    return this.httpClient.post<RegiaoBaseItem>(
      `${this.baseUrl}/${this.controller}/RegiaoBaseItemInsert`,
      this.toPayload(obj),
      { headers: this.getAuthHeaders() }
    );
  }

  Update(obj: RegiaoBaseItem): Observable<RegiaoBaseItem> {
    return this.httpClient.put<RegiaoBaseItem>(
      `${this.baseUrl}/${this.controller}/RegiaoBaseItemUpdate`,
      this.toPayload(obj),
      { headers: this.getAuthHeaders() }
    );
  }

  InsertOrUpdate(obj: RegiaoBaseItem): Observable<RegiaoBaseItem> {
    if (obj.id) {
      return this.Update(obj);
    }
    return this.Insert(obj);
  }

  private toPayload(obj: RegiaoBaseItem): any {
    return {
      Id: obj.id,
      RegiaoBaseId: obj.regiaoBaseId,
      Nome: obj.nome,
      Descricao: obj.descricao ?? '',
      BordasWkt: obj.bordasWkt ?? '',
      Ordem: obj.ordem ?? null,
      Ativo: obj.ativo ?? true,
    };
  }
}
