import { AfterViewInit, Component, HostBinding, OnInit, ViewChild } from '@angular/core';
import { select } from '@angular-redux/store';
import { Observable } from 'rxjs';
import { faEllipsisV } from '@fortawesome/free-solid-svg-icons';
import { ThemeOptions } from '../../../theme-options';
import { Title } from '@angular/platform-browser';
import { formatDate } from '@angular/common';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { Router } from '@angular/router';
import { CodigoClienteSerchModalComponent } from 'src/app/Pages/comprovaMais/Shared/codigo-cliente-serch-modal/codigo-cliente-serch-modal.component';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';
import { TituloService } from 'src/app/Business/DataServices/TituloService';
import { DotsComponent } from './elements/dots/dots.component';
import { PixModalComponent } from 'src/app/Pages/pix/components/pix-modal/pix-modal.component';
import { AuthService } from 'src/app/Business/Services/AuthService';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit, AfterViewInit {
  @ViewChild('clienteCodigoModal') clienteCodigoModal: CodigoClienteSerchModalComponent;
  @ViewChild('dots') dots: DotsComponent;
  @ViewChild("pixmodal") pixmodal: PixModalComponent;

  faEllipsisV = faEllipsisV;
  dataApp = '';
  showData = false;
  showClienteCodigo = false;
  messages = []; //provisoriamente

  constructor(public globals: ThemeOptions,
    private titleService: Title,
    private router: Router,
    private userService: UsuarioService,
    private tituloService: TituloService,
    private authservice: AuthService
  ) {

    EventEmitterService.get('header-data').subscribe(px => {
      if (px == 'hide') {
        this.showData = false;
      }
      else {
        this.showData = true;
      }
    })
    EventEmitterService.get('statement').subscribe(px => {
      this.takePayments();
    });
    EventEmitterService.get('header-codigo-cliente').subscribe(px => {
      if (px == 'hide') {
        this.showClienteCodigo = false;
      }
      else {
        this.showClienteCodigo = true;
      }
      this.takePayments();
    })

  }

  onchangeDate(d) {
    EventEmitterService.get('dataDashboard').emit(this.dataApp);
  }

  ngOnInit(): void {
    this.dataApp = formatDate(new Date(), 'yyyy-MM-dd', 'en');


    let tl = this.authservice.getSistema().toString();
    if (tl == "2")
      this.titleService.setTitle('Comprova+');
    else
      this.titleService.setTitle('Facility');

    this.getUserRoles();
    this.takePayments();



  }

  alreadyOpen = false;
  takePayments() {
    //ver as dividas ativas
    let toPayment = [];
    this.tituloService.DividasAtivas().subscribe(px => {
      px.map(l => {
        if (l.faltamDias < 0) {
          toPayment.push(l);
        }
      })
      if (toPayment.length > 0) {
        //this.router.navigate(["./pix-landing"], {});

      }
      if (px && px.length > 0) {
        this.messages = px;
        if (this.alreadyOpen == false) {
          this.alreadyOpen = true;
          this.dots.openNotifications();
        }
      }
    })
  }

  ngAfterViewInit(): void {
    let cc = localStorage.getItem('codigo-cliente-logado');
    this.clienteCodigoModal.Disabled = false;

    if (cc) {
      let c2 = JSON.parse(cc);
      if (c2.role == 'CLIENTE')
      // if (c2.role=='Super')
      {
        let codigo = c2.clienteCodigoId;
        let tid = c2.tenantId;
        let t = c2.tenant;
        this.clienteCodigoModal.Disabled = true;
        this.clienteCodigoModal.getDadosWithInitialize(codigo);
      }
    }
  }
  @HostBinding('class.isActive')
  get isActiveAsGetter() {
    return this.isActive;
  }

  isActive: boolean;

  @select('config') public config$: Observable<any>;

  toggleSidebarMobile() {
    this.globals.toggleSidebarMobile = !this.globals.toggleSidebarMobile;
  }

  toggleHeaderMobile() {
    this.globals.toggleHeaderMobile = !this.globals.toggleHeaderMobile;
  }

  GettipoLogin() {
    return this.authservice.getSistema().toString();
  }

  GoHome() {
    this.router.navigate(['/']);
  }

  OpenClienteCodigo() {
    this.clienteCodigoModal.open();
  }

  clienteCodigoSelected(item) {
    if (item != null) {
      localStorage.setItem('cliente-codigo', item.id);
      localStorage.setItem('cliente-nome', item.cliente);
      EventEmitterService.get('cliente-codigo').emit(item);
    }
    else {
      if (this.clienteCodigoModal.Disabled == true) return;
      localStorage.removeItem('cliente-codigo');
      localStorage.removeItem('cliente-nome');
      EventEmitterService.get('cliente-codigo').emit(null);
    }

  }


  hideCloseIcon() {
    let cli = localStorage.getItem('cliente-codigo');
    if (cli) return false;
    else return true;
  }
  getCC() {
    let cli = localStorage.getItem('cliente-codigo');

    if (!cli) {
      cli = '0';
      let c = parseInt(cli);
      return c;
    }

    let nome = localStorage.getItem('cliente-nome');
    return nome;
  }

  getUserRoles() {
    let user = localStorage.getItem('user_id');
    if (user) {
      this.userService.ListarRoles(user).subscribe(px => {
        //console.log('Roles: ',px);
      });
    }
  }

  OnPagar(item) {
    localStorage.setItem('payment', JSON.stringify(item));
    this.pixmodal.open();
  }
}
