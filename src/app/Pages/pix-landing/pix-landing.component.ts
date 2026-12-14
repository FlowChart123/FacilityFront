import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { WooviService } from 'src/app/Business/DataServices/WooviService';
import { PixForm } from 'src/app/Business/Models/pix-form';
import { ContaContabilService } from 'src/app/Business/DataServices/ContaContabilService';
import { TituloService } from 'src/app/Business/DataServices/TituloService';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { Router } from '@angular/router';
import { PixModalComponent } from '../pix/components/pix-modal/pix-modal.component';



@Component({
  selector: 'app-pix-landing',
  templateUrl: './pix-landing.component.html',
  styleUrls: ['./pix-landing.component.css'],
})
export class PixLandingComponent extends BasePageComponent implements OnInit {
@ViewChild("pixmodal") pixmodal: PixModalComponent;
  constructor(
    private tituloService: TituloService,
    private authservice: AuthService,
    private router: Router,
    private notifier: NotificationService, private ws: WooviService,
    private changes: ChangeDetectorRef) {
    super();
  }

  data = [];

  ngOnInit(): void {
    this.GetVencimentos();

  }


  GetVencimentos() {
    this.data = [];
    this.tituloService.DividasAtivas().subscribe(px => {
      px.map(l => {
        if (l.faltamDias < 0) {
          this.data.push(l);
        }
      })
      if (this.data.length == 0) {
        this.router.navigate(["./"], {});
        //this.authservice.Logout();        
      }
    });

  }

  Adding() {
  }

  Edit(p) {
  }


  PrintContent() {
    super.onPrintByClass('printer');
  }

  copyToClipboard(val: string) {
    navigator.clipboard.writeText(val);
    alert('Código Pix copiado para a área de transferência!');
    // Aqui você poderia usar um Toast ou SnackBar para uma UX mais refinada
  }

  Pagar(item){
    localStorage.setItem('payment',JSON.stringify(item));    
    this.pixmodal.open();
  }
  Sair(){
    this.authservice.Logout();
  }
  FechouModal(){
    this.GetVencimentos();
  }

  getAbs(dias){
    //se ta nessa tela é pq há dias em atraso
    return Math.abs(dias);
  }
}
