
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree, RouterStateSnapshot, CanDeactivate } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../Services/AuthService';
import { EventEmitterService } from '../Services/EventEmitterService';



@Injectable(
  {
    providedIn: 'root',
  }
)
export class AuthGuard implements CanActivate, CanDeactivate<any> {


  constructor(private authService: AuthService
    , private router: Router,

  ) { }



  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {

    let sistemaLogado = this.authService.getSistema().toString();
    const requiredSistemas = next.data['sistema'];

    
    return new Promise(resolve => {
      this.authService.UsuarioEstaAutenticado().then(status => {
        let blnUnAuthorize = true;
        if (!this.VerifySistema(requiredSistemas, sistemaLogado)) blnUnAuthorize = false;
        
        
        //se os controles tiveres true e estiver mudando de pagina....
        EventEmitterService.get('header-data').emit('hide');
        EventEmitterService.get('header-codigo-cliente').emit('hide');  
        /////////////////////////////////////////////////////////////////
       
        

        //alert(next.url);
        //alert(state.url);

        if (!blnUnAuthorize) {
          //this.router.navigate(["./pages/login"],{ queryParams: { returnUrl:"" }});
          localStorage.clear();
          this.router.navigate(["./pages/login"], {});
          localStorage.setItem('logged', '0');
        }
        else {
          if (status) {
            this.authService.ensureSessionTimersFromStorage();
          }

          let l = localStorage.getItem('logged');
          if (l == '0') {
            localStorage.setItem('logged', '1');
            this.router.navigate([state.url]);
          }

          //this.router.navigate([''],{ queryParams: { returnUrl: '' }});                                        
        }

        resolve(status);
      }

      )
        .catch(() => {
          this.router.navigate(["login"]);
          resolve(false);
        })


    });
  }

  VerifySistema(lista, logado) {
    let allow = false;
    lista.map(px => {
      if (logado == px) allow = true;
    })
    return allow;
  }


  canDeactivate(component: any, currentRoute: ActivatedRouteSnapshot, currentState: RouterStateSnapshot): boolean {
    console.log('Saindo da rota:', currentState.url);
    return true;
  }

}