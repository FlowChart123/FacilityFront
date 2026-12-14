import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
//import { error } from 'console';
import { LoginService } from 'src/app/Business/DataServices/LoginService';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {

  slideConfig2 = {
    className: 'center',
    centerMode: true,
    infinite: true,
    centerPadding: '0',
    slidesToShow: 1,
    speed: 500,
    dots: true,
  };

  tipoLogin=1; //padrão
  trocarSenha=false;

  constructor(public formBuilder: FormBuilder,
    private router: Router,
    private loginService: LoginService,
    public authService: AuthService,
    private notifier: NotificationService,  
    private route: ActivatedRoute,) {
      this.tipoLogin=this.authService.getSistema();
  }

  loginForm: FormGroup;
  trocaSenhaForm: FormGroup;

  loading=false;

  ngOnInit(): void {

    this.loginForm = this.formBuilder.group
      (
        {
          email: ['', [Validators.required, Validators.email]],
          senha: ['', [Validators.required]],          
          novaSenha:['', [Validators.required]],          
          senhaConfirmacao: ['', [Validators.required]],    
          tipoLogin: [this.tipoLogin],          
        }
      )

      
      this.loginForm.controls['senhaConfirmacao'].disable();
      this.loginForm.controls['novaSenha'].disable();
  }

  get dadosForm() {
    return this, this.loginForm.controls;
  }

  gotoTrocaSenha(res){
      this.loginForm.controls['senhaConfirmacao'].enable();
          this.loginForm.controls['novaSenha'].enable();
          this.dadosTrocaSenha=res;
          this.trocarSenha=true;
          this.loading=false;
    
  }

  loginUser() {  
    this.loading = true;
    this.loginService.login(this.loginForm.value).subscribe(            
      res => {                           
        //this.gotoTrocaSenha(res);        
        console.log(res);
        //return;
        if (res.trocarSenha === true) {
          this.gotoTrocaSenha(res);
          return;
        }

        this.authService.setData(res);
        this.loading = false;
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';        
        if (returnUrl)
          this.router.navigate([returnUrl]);
        else
          this.router.navigate(['/']);        
      },
      err => {     
        this.loading = false;    
        if(err.status==0)
        {
          this.notifier.openToast('Não foi possível alcaçar o servidor.',"Login!","error");    
        }
        else{        
          //this.gotoTrocaSenha(this.loginForm.value);
           this.notifier.openToast('Login não confere!',"Login!","info");            
      }
    }
    )

  }

  dadosTrocaSenha=null;
  trocarSenhaPost(){
    
     this.loginService.changePassword(this.loginForm.value).subscribe(px=>{
        this.trocarSenha=false;        
        this.loginForm.controls['senhaConfirmacao'].disable();    
        this.loginForm.controls['novaSenha'].disable();
     });    
  }
  
  CancelarTrocaSenha(){
    this.dadosTrocaSenha=null;
    this.loginForm.controls['senhaConfirmacao'].disable();
    this.loginForm.controls['novaSenha'].disable();
    this.trocarSenha=false;
  }

  Error()
  {
    this.loading=false;
  }

}
