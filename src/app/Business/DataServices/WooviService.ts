import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { catchError } from 'rxjs/operators';
import { PixForm } from '../Models/pix-form';


@Injectable({
    providedIn: 'root'
})

export class WooviService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }
    private readonly baseUrl = environment["endPoint"];    
    
    PixDirect(obj: PixForm) : Observable<any> {                
        return this.httpClient.post<any>(`${this.baseUrl}/WooviPix/generate-pix/`, obj);        
    }        

    VerifyPayment(id) : Observable<any> {  
      //console.log(id);              
        return this.httpClient.get<any>(`${this.baseUrl}/WooviPix/verify-payment/${id}`);        
    }        
}