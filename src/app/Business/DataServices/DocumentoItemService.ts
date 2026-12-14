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

export class DocumentoItemService extends BaseService {

  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {
    super(notificationService);
  }

  private readonly baseUrl = environment["endPoint"];
  private readonly controller = 'DocumentoItem';

  Page(obj: any, docid): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/${docid}`, obj);
  }

  Load(id): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  List(docitem): Observable<any> {
    const url = `${this.baseUrl}/${this.controller}/List/${docitem}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  Delete(_id): Observable<any> {    
   let tmp={
    id:_id
   }
    const url = `${this.baseUrl}/${this.controller}/Delete`;
    return this.httpClient.post<any>(url, tmp, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));

  }


  InsertOrUpdate(obj, idsRemove): Observable<any> {

    let tmp = {
      models: obj,
      guidsToRemove: idsRemove
    }
    return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/InsertOrUpdate`, tmp)
      .pipe(catchError(this.handleError<any>()));
  }

  Update(obj) {
    return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
      .pipe(catchError(this.handleError<any>()));

    // if (obj.id!='00000000-0000-0000-0000-000000000000' ) {     
    //     return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj)
    //     .pipe(catchError(this.handleError<any>()));
    // }
    // else{                
    //   return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj)
    //   .pipe(catchError(this.handleError<any>()));
    // }
  }
}