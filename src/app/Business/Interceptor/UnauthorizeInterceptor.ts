import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class UnauthorizedInterceptor implements HttpInterceptor {

  // O Router é injetado para permitir o redirecionamento
  constructor(private router: Router) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    // Continua com a requisição normal
    return next.handle(request).pipe(
      // 'catchError' é um operador RxJS que captura erros na cadeia do Observable
      catchError((error: HttpErrorResponse) => {
        
        // **1. Verifica o Status HTTP**
        if (error.status === 401) {
          // O status 401 (Unauthorized) indica falha de autenticação/token expirado          
          console.error('Erro 401 - Não Autorizado. Redirecionando para o Login...');

          // **2. Ação de Logout (Opcional, mas recomendado)**
          // Você deve limpar o token ou quaisquer dados de sessão armazenados
          // Exemplo (adapte ao seu serviço de autenticação):
          // this.authService.logout(); 
          localStorage.removeItem('token_de_autenticacao');

          // **3. Redireciona para a tela de Login**
          // Certifique-se de que 'login' é a rota configurada para sua tela de login
          this.router.navigate(['/.pages/login']);
          

          // **Observação:** Em alguns casos de CORS, o status pode vir como 0. 
          // Se isso ocorrer, e você tiver certeza de que é um erro de auth, 
          // a configuração do CORS no backend .NET pode precisar de ajustes, 
          // mas o 401 é o ideal para este tratamento.
        }
        
        // Propaga o erro para que o componente que fez a chamada possa lidar com ele, 
        // caso não seja um 401 (ex: 404, 500, etc.)
        return throwError(() => error);
      })
    );
  }
}