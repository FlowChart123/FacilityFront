import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, AfterViewInit, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { UsuarioService } from 'src/app/Business/DataServices/UsuarioService';
import { EmpresaService } from 'src/app/Business/DataServices/EmpresaService';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { ClaimService } from 'src/app/Business/DataServices/ClaimsService';


declare var $: any;

const now = new Date();

@Component({
  selector: 'app-usuarios-form',
  templateUrl: './usuarios-form.component.html',
  styleUrls: ['./usuarios-form.component.css'],
  providers: [GenericListService, UsuarioService],

})
export class UsuariosFormComponent implements OnInit, AfterViewInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  allroles = [];
  activeroles = [];
  empresas = [];
  

  constructor(
    private principalsService: UsuarioService,
    private empresaService: EmpresaService,
    private authService: AuthService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private claims: ClaimService,
    
  ) { }

  ngAfterViewInit(): void {
    setTimeout(() => {
      $('#slepassword').val('');
      this.form.controls['password'].setValue('');
    }, 1000);
  }

  @Input() model;

  ngOnInit(): void {
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'USUÁRIO';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'USUÁRIO';
      this.editMode = false;
      this._get_newModel();
    }

    if (this.model.id) {
      this.principalsService.AllRoles().subscribe(p => {
        this.allroles = p;
      });
      let tenantid = this.authService.getTenantSelecionada();

      this.empresaService.ByCurrentUser(tenantid).subscribe(p => {
       
        const empresasIds = [...new Set(p.map(item => item.empresaId))];

      const empresasFiliais = empresasIds.map(eid => {
        return {
          empresaId: eid,
          empresa: p.find(item => item.empresaId === eid)?.empresa,
          filiais: p.filter(item => item.empresaId === eid)
        };
      });
      
        this.empresas = empresasFiliais;

      this.principalsService
         .listFiliais(this.model.id, tenantid)
         .subscribe(px=> {
          console.log(px);
         });





        //pegar as filiais associadas a este usuário
        // this.principalsService
        // .listFiliais(this.model.id, tenantid)
        // .subscribe(px => {
        //   this.empresas.forEach(a => {
        //     console.log(a);
            // a.filiais.forEach(b => {
            //   b.value = false;
            //   px.forEach(pxz => {
            //     if (pxz.filialId == b.id 
            //      && pxz.tenantAspNetUsers.tenant.id == tenantid 
            //      && pxz.tenantAspNetUsers.aspNetUsersId == this.model.id) {
            //       b.value = true;
            //     }
            //   })
            // });
          })
       // });
      //})
       // });
      //})
    }

  }
  formatCnpjCpf(value) {
    const cnpjCpf = value.replace(/\D/g, '');

    if (cnpjCpf.length === 11) {
      return cnpjCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "\$1.\$2.\$3-\$4");
    }

    return cnpjCpf.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g, "\$1.\$2.\$3/\$4-\$5");
  }
  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          userName: [this.model.userName, [Validators.required]],
          email: [this.model.email, [Validators.required]],
          cpf: [(this.model.cpf != null && this.model.cpf.length > 1) ? this.formatCnpjCpf(this.model.cpf) : this.model.cpf, [Validators.required]],
          password: ['', []],
        }
      )
    if (!this.model.id) {
      this.form.controls['password'].addValidators([Validators.required]);
    }
   
    
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      userName: '',
      email: '',
    };
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;
      this.principalsService.ListarRoles(p.id).subscribe(px => {
        this.activeroles = px;
        this.allroles.map(ar => {
          let t = this.activeroles.filter(pp => { return pp == ar.name });
          if (t.length > 0) {
            ar.value = true;
          }
          else {
            ar.value = false;
          }
        });
      });
      this.createForm();
    })
  }

  ResetForm() {
    this.model = null;
    this.mode = 'zero';
  }

  Back() {
    this.ResetForm();
    this.form = null;
    var res = {
      mode: 'back',
      result: '---'
    }
    this.OnCallBack.emit(res);
  }

  SaveEnd() {
    this.submitted = true;
    if (this.form.invalid) return;
    this.form.get('cpf').setValue(this.formatCnpjCpf(this.form.get('cpf').value));
    var vr = this.form.value;    
    vr.tipoUser = 1;
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.model = p;
      this.Initialize();
    }, (err) => {
      this.notifier.openToast(err.error, "Erro!", "error");
    });
  }

  ChangeRole(r, v) {
    if (r.value == true) {
      this.principalsService.AddRole(this.model.id, r.name).subscribe(px => {
        this.notifier.openToast('Regra adicionada com sucesso!', "Confirmado!", "success");
      })
    }
    else {
      this.principalsService.RemoveRole(this.model.id, r.name).subscribe(px => {
        this.notifier.openToast('Regra removida com sucesso!', "Confirmado!", "success");
      })
    }
  }



  GetCanChangeFilial(f) {

    let filialsel = this.authService.getFilialSelecionada();

    let idlog = localStorage.getItem('user_id');
    if (this.model.id == idlog && f.id == filialsel) return false;
    else return true;
  }

  ChangeFilialAcesso(v) {
    let tenantid = this.authService.getTenantSelecionada();
    let userid = this.model.id;
    if (v.value == true) {
      this.principalsService.AddFilial(userid, tenantid, v.filialId).subscribe(px => {
        this.notifier.openToast('Filial adionada com sucesso!', "Confirmado!", "success");
      });
    }
    else {
      this.principalsService.DesassociarFilial(userid, tenantid, v.filialId).subscribe(px => {
        this.notifier.openToast('Filial removida com sucesso!', "Confirmado!", "success");
      });
    }
  }
  ChangeDropdown(tipo, evt) {

  }

}


