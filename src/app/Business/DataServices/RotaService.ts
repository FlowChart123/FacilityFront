import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';

@Injectable({
    providedIn: 'root'
})

export class RotaService extends BaseService {

    constructor(
        private httpClient: HttpClient,
        notificationService: NotificationService) {
        super(notificationService);
    }

    private readonly baseUrl = environment["endPoint"];
    private readonly controller = 'Rota';

    Rotas(data): Observable<any> {
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/Rotas/${data}`);
    }
    RotaDt(id): Observable<any> {
        return this.httpClient.get<any>(`${this.baseUrl}/${this.controller}/RotaDt/${id}`);
    }

    RotaDtParadas(id: string): Observable<any> {
        return this.httpClient.get<any>(
            `${this.baseUrl}/${this.controller}/RotaDtParadas/${id}`
        );
    }

    RotaDtParadasNotas(id: string, enderecoId: string): Observable<any> {
        return this.httpClient.get<any>(
            `${this.baseUrl}/${this.controller}/RotaDtParadasNotas/${id}/${enderecoId}`
        );
    }



}