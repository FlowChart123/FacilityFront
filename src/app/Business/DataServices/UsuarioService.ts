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

export class UsuarioService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller='users';

    Page(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Page/`, obj);        
    }


    SetMegaMenu(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/SetMegaMenu/`, obj);        
    }

    OrderMenu(obj: any) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/OrderMenu/`, obj);        
    }

    GetMegaMenu(id: any) : Observable<any> {                
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/GetMegaMenu/${id}`);        
    }

    
    RemovetMegaMenu(id: any) : Observable<any> {                
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/RemoveMegaMenu/${id}`);        
    }
    

    PageOperacao(obj: any) : Observable<any> {                
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/PageOperacao/`, obj);        
    }

    List() : Observable<any> {                
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/List/`);        
    }
    
    Load(id: number): Observable<any> {
        const url = `${this.baseUrl}/${this.controller}/Load/${id}`;
        return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
          .pipe(catchError(this.handleError<any>()));          
    }

    
    TestRole(userid): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/TestRole/${userid}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    SetarUltimoAcesso(userid): Observable<any> {         
      const url = `${this.baseUrl}/${this.controller}/SetarUltimoAcesso/${userid}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    GetUltimoAcesso(userid): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/GetUltimoAcesso/${userid}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    Delete(ids: any): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/Delete`;
      return this.httpClient.post<any>(url, ids, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
        
    }

    ByCurrentUser(): Observable<any[]> {
      const url = `${this.baseUrl}/${this.controller}/ByUser`;
      return this.httpClient.get<any[]>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any[]>()));          
    }

    InsertOrUpdate(obj: any) : Observable<any> {         
      if (obj.id!=null ) {     
          return this.httpClient.put<any>(`${this.baseUrl}/${this.controller}/Update`, obj);          
      }
      else{                
        return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/Insert`, obj);        
      }
    }  

    
    ListarRoles(id: string): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/ListarRoles/${id}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    AllRoles(): Observable<any> {
      const url = `${this.baseUrl}/${this.controller}/AllRoles`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));          
    }

    AddRole(userid,rolename) : Observable<any> {         
      let obj={
        iduser:userid,
        role:rolename
      };
      
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/AssociarRole`, obj)
      .pipe(catchError(this.handleError<any>()));

    }  

    AddFilial(_userid,_tenantid, _filialid) : Observable<any> {         
      let obj={
        userid:_userid,
        filialid:_filialid,
        tenantid:_tenantid
      };      
      
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/AddFilial`, obj)
      .pipe(catchError(this.handleError<any>()));

    }  
    DesassociarFilial(_userid,_tenantid, _filialid) : Observable<any> {         
      
      return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/DesassociarFilial/${_userid}/${_tenantid}/${_filialid}`)
      .pipe(catchError(this.handleError<any>()));

    } 

    listFiliais(userid,tenantid)
    {      
      const url = `${this.baseUrl}/${this.controller}/ListarFiliais/${userid}/${tenantid}`;
      return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
        .pipe(catchError(this.handleError<any>()));
    }

    RemoveRole(userid,rolename) : Observable<any> {         
      let obj={
        iduser:userid,
        role:rolename
      };      
      return this.httpClient.post<any>(`${this.baseUrl}/${this.controller}/ExcluirRegra`, obj)
      .pipe(catchError(this.handleError<any>()));
    } 
}