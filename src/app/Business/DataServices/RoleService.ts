import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { Role } from '../Models/role';

@Injectable({
  providedIn: 'root'
})

export class RoleService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'Roles';

  Page(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);
  }

  Load(id: number): Observable<Role> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient.get<Role>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<Role>()));
  }

  Delete(ids: any): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }

  AddClaimToRole(roleId, ClaimId): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/AddClaimToRole`;
    var obj = {
      idRole: roleId,
      idClaim: ClaimId
    }

    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  RemoveClaimInRole(roleId, ClaimId): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/RemoveClaimInRole`;
    var obj = {
      idRole: roleId,
      idClaim: ClaimId
    }

    return this.httpClient.post<any>(url, obj, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }



  InsertOrUpdate(obj: Role): Observable<any> {
    if (obj.id != null) {
      return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
        .pipe(catchError(this.handleError<Role>()));
    }
    else {
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, { name: obj.name })
        .pipe(catchError(this.handleError<Role>()));
    }
  }


  MenusForRole(roleId): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/GetMenusForRole/${roleId}`);
  }

  SetMenuForRole(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/SetMenuForRole/`, obj);
  }

  SetStatusBucket(obj: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/SetStatusBucket/`, obj);
  }


}