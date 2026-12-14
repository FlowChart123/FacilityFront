import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { EmpresaService } from 'src/app/Business/DataServices/EmpresaService';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';

declare var $: any;


@Component({
  selector: 'app-mega-menu',
  templateUrl: './mega-menu.component.html',
  providers: [FilialService, AuthService, TenantService, EmpresaService, EventEmitterService, UsuarioService]
})


export class MegamenuComponent implements OnInit, AfterViewInit {
  @ViewChild('seletortenant') seletortenant: ElementRef<HTMLInputElement>;

  public value = false;
  selectFilial = '';
  empresas = [];
  label = '';
  selectEmpresa = '';
  tenants = [];
  _selectTenant = '';
  useMegaMenu=true;

  public set selectTenant(value: string) {
    this._selectTenant = value;
    this.SendEvents();
  }
  public get selectTenant(): string {
    return this._selectTenant;
  }

  UpdateList(id) {
    this.selectTenant = id;
    this.autoService.setTenantSelecionada(this.selectTenant);
    this.selectFilial = null;
    this.selectEmpresa = null;
    this.autoService.setFilialSelecionada('', '');
    this.getEmpresas();
  }

  ngAfterViewInit(): void {
    const component = this;
  }

  hiddenMenu(force = null) {
    let _url = window.document.URL;
    let ishidden = false;
    if (_url.toLowerCase().indexOf('dashboards') > -1) {
      ishidden = false;
    }
    else {
      ishidden = true;
    }

    if (force != null) {
      ishidden = force;
    }

    //NO COMPROVAMAIS É LIBERADO:
    let sistema=this.autoService.getSistema();
    if (sistema && sistema==2)
    {
      ishidden=false;
    }
    return ishidden;
  }

  constructor(
    private tenantService: TenantService,
    private empreaService: EmpresaService,
    private autoService: AuthService,
    private userService: UsuarioService,
    private router: Router,

  ) { }

  ngOnInit() {
    var user_id = localStorage.getItem('user_id');    
    if (user_id) {
      this.userService
      .GetUltimoAcesso(user_id)
      .subscribe(p => {
        if (p) {
          this._selectTenant = p.tenantid;
          this.selectFilial = p.filialid;
          this.selectEmpresa = p.empresaid;
          this.getListagem();
        }
      });
    }
  }
  forceMegamenu = false;
  getListagem() {
    try {
      this.tenantService
      .ByCurrentUser()
      .subscribe(p => {
        if (!p || p.length == 0) {
          this.autoService.setTenantSelecionada('');
          this.router.navigate(["./pages/login"]);
        }
        this.tenants = p;                    
        let currentTenant = null;
        if (this._selectTenant!=null)        
          currentTenant = this._selectTenant;
        else{          
          currentTenant = this.tenants[0].id;
          this.autoService.setTenantSelecionada(currentTenant);
        }

        if ((currentTenant == null || currentTenant == '0') && p.length > 0) {
          this.forceMegamenu = true;          
          this.autoService.setTenantSelecionada(null);
        }
        else {         
          this.forceMegamenu = false;
          this.selectTenant = currentTenant;
          this.autoService.setTenantSelecionada(currentTenant);          
          this.getEmpresas();
        }
      });
    }
    catch (e) { }
  }
  
  getEmpresas() {   
    if (!this.selectTenant) return;
    let currentFilial = this.selectFilial;
    
    this.empreaService.ByCurrentUser(this.selectTenant).subscribe(p => {
      if (!p) return;      
      const empresasIds = [...new Set(p.map(item => item.empresaId))];
      const empresasFiliais = empresasIds.map(eid => {
        return {
          empresaId: eid,
          empresa: p.find(item => item.empresaId === eid)?.empresa,
          filiais: p.filter(item => item.empresaId === eid)
        };
      });
      p=empresasFiliais;
      p.map(x => {
        x.filiais.map(l => {
          l.check = false;
        })
      })

      this.empresas = p;

      let findher = false;
      if ((currentFilial != null && currentFilial != '') && p.length > 0) {
        p.forEach(a => {
          a.filiais.forEach(b => {            
            if (b.filialId == currentFilial) {
              b.check = true;
              this.label = a.empresa + ' / ' + b.filial;
              this.selectFilial = b.filialId;
              findher = true;              
            }
          })
        })
      }

      if (findher == false) {
        try {
          this.selectFilial = p[0].filiais[0].filialId;
          this.label = p[0].filiais[0].filial;
          this.selectEmpresa = p[0].empresa;
          this.filialNome = p[0].filiais[0].filial;
        }
        catch (e) { }
      }
      this.autoService.setFilialSelecionada(this.selectFilial, this.selectEmpresa, this.filialNome, this.empresaNome);
    })
  }
  empresaNome = null
  filialNome = null

  hideMegamenu() {
    this.value = !this.value;
  }

  SelecionarFilial(fid, eid) {    
    
    this.autoService.setFilialSelecionada(fid, eid);
    var user_id = localStorage.getItem('user_id');    
    this.userService.SetarUltimoAcesso(user_id)
      .subscribe(p => { });
    this.forceMegamenu = false;

    this.empresas.forEach(a => {
      a.filiais.forEach(b => {
        if (b.filialId == fid) {
          b.check = true;
          this.label = a.empresa + ' / ' + b.filial;
          this.selectFilial = b.filialId;
          this.selectEmpresa = a.empresaId;
          this.empresaNome = a.empresa;
          this.filialNome = b.filial;
        }
        else {
          b.check = false;
        }
      })
    })



    this.autoService.setFilialSelecionada(fid, this.selectEmpresa, this.filialNome, this.empresaNome);
    this.SendEvents();
  }

  SelecionouTenant() {
    this.SendEvents();
  }

  SendEvents() {
    let tmp = {
      tenantId: this.selectTenant,
      filialId: this.selectFilial,
      active: this.useMegaMenu
    }
    EventEmitterService.get('statement').emit(tmp);

  }

  selecionarTenant(value?) {
    this.selectTenant = value;
    this.autoService.setTenantSelecionada(value);
    this.getEmpresasByTenant(value);
  }


  getEmpresasByTenant(tenantId) {
    if (!tenantId) return;
    let currentFilial = this.selectFilial;
    this.empreaService
      .ByTenantSelected(tenantId)
      .subscribe(p => {
        if (!p) return;
        const empresasIds = [...new Set(p.map(item => item.empresaId))];

        const empresasFiliais = empresasIds.map(eid => {
          return {
            empresaId: eid,
            empresa: p.find(item => item.empresaId === eid)?.empresa,
            filiais: p.filter(item => item.empresaId === eid)
          };
        });

        p = empresasFiliais;

        p.map(x => {
          x.filiais.map(l => {
            l.check = false;
          })
        })
        this.empresas = p;
        let findher = false;
        if ((currentFilial != null && currentFilial != '') && p.length > 0) {
          p.forEach(a => {
            a.filiais.forEach(b => {
              if (b.filialId == currentFilial) {
                b.check = true;
                this.label = a.empresa + ' / ' + b.filial;
                this.selectFilial = b.filialId;
                findher = true;
              }
            })
          })
        }

        if (findher == false) {
          try {
            this.selectFilial = p[0].filiais[0].filialId;
            this.label = p[0].empresa + ' / ' + p[0].filiais[0].filial;
          }
          catch (e) { }
        }
        this.autoService.setFilialSelecionada(this.selectFilial, this.selectEmpresa);
      })
  }

  OnDisabledMegamenu()
  {
    this.SendEvents();
    //envia o evento mas não salva no storage a opçao do checkbox
  }
}
