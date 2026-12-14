import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { BaseService } from '../Services/BaseService';
import { NotificationService } from '../Services/NotificationService';
import { map, catchError } from 'rxjs/operators';
import { NotificationResult } from '../Interfaces/NotificationResult';
import { createUser } from './../Models/login';
import { Pager } from '../Models/pager';


@Injectable({
    providedIn: 'root'
})

export class GenericListService extends BaseService {
          
  constructor(
    private httpClient: HttpClient,
    notificationService: NotificationService) {    
    super(notificationService);
  }

    private readonly baseUrl = environment["endPoint"];
    

    
   Meses()
   {
    const m=[
      {id:1,name:'Janeiro'},{id:2,name:'Fevereiro'},{id:3,name:'Março'},{id:4,name:'Abril'},
      {id:5,name:'Maio'},{id:6,name:'Junho'},{id:7,name:'Julho'},{id:8,name:'Agosto'},
      {id:9,name:'Setembro'},{id:10,name:'Outubro'},{id:11,name:'Novembro'},{id:12,name:'Dezembro'},
    ];
    return m;
   }

   TiposDespesa()
   {
    const m=[
      {id:1,name:'Despesa tipo 1'},{id:2,name:'Despesa tipo 2'}
    ];
    return m;
   }


   TiposRntrc(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetTiposRntrc`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  TiposConta(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetTiposConta`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  PlantaDepositoTipoEnderecos(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetPlantaDepositoTipoEnderecos`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListCondicaoFaturamento(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListCondicaoFaturamento`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListClienteCodigo(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListClienteCodigo`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ComprovaMaisClienteCodigo(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ComprovaMaisClienteCodigo`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListIntegracao(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListIntegracao`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListOcorrencia(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListOcorrencia`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListCfopCte(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListCfopCte`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListEstados(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListEstados`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  ListMunicipios(uf): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListMunicipios/${uf}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListBairros(municipioId): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListBairros/${municipioId}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListCrt(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListCrt`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListPlantas(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListPlantas`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListUsersByTenant(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListUsersByTenant`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListOperacoes(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListOperacoes`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  ListCCTipoLancamento(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListCCTipoLancamento`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }
  ListTarefaStatus(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListTarefaStatus`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError<any>()));
  }

  UFDistintas(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/UFDistintas`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });    
  }
  MunDistintos(uf): Observable<any> {
    const url = `${this.baseUrl}/GenericList/MunDistintos/${uf}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }
  MunicipioById(id): Observable<any> {
    const url = `${this.baseUrl}/GenericList/MunicipioById/${id}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }
  BairrosDistintos(munId): Observable<any> {
    const url = `${this.baseUrl}/GenericList/BairrosDistintos/${munId}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() })      
  }
  CepsPorBairro(bairroId): Observable<any> {
    const url = `${this.baseUrl}/GenericList/CepsPorBairro/${bairroId}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

   GetNumerador(filialid, tipodocid,serie): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetNumerador/${filialid}/${tipodocid}/${serie}`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

    GetFreteRegiao(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetFreteRegiao`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

     GetTiposCodificacao(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetCodificacaoItems`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }
  
 GetTipoContratos(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetTipoContratos`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetDtStatus(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetDtStatus`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetDtTipos(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GeDtTipo`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetRomaneioTipos(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetRomaneioTipos`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }
  GetSeguradoras(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetSeguradoras`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  ListModalCte(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/ListModalCte`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetMDfeTipoEmitentes(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetMDfeTipoEmitentes`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetMDfeTipoEmissao(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetMDfeTipoEmissao`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetMDfeTipoCarga(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetMDfeTipoCarga`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

   GetListBancos(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetListBancos`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }

  GetTituloStatus(): Observable<any> {
    const url = `${this.baseUrl}/GenericList/GetTituloStatus`;
    return this.httpClient.get<any>(url, { headers: this.getAuthHeaders() });      
  }
}