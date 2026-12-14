import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { TurnoTntService } from 'src/app/Business/DataServices/TurnoTntService.';
import { formatDate } from '@angular/common';


const now = new Date();

@Component({
  selector: 'app-turno-tnt-form',
  templateUrl: './turno-tnt-form.component.html',
  providers: [TurnoTntService, GenericListService, TenantService],

})
export class TurnoTntFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownTenant") dropdownTenant: SeletorDropdownComponent;
  @ViewChild("dropdownPlantas") dropdownPlantas: SeletorDropdownComponent;
  @ViewChild("dropdownOperacoes") dropdownOperacoes: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  usuarios = [];
  constructor(
    private principalsService: TurnoTntService,
    private fb: FormBuilder,
    private tenantService: TenantService,
    private genericLists: GenericListService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id) {
      this.title = 'Turno';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'Turno';
      this.editMode = false;
      this._get_newModel();
    }

    setTimeout(() => {
      this.LoadSelects();
    }, 200);

  }

  createForm() {
    if (!this.model) return;
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          plantaId: [this.model.plantaId],
          operacaoId: [this.model.operacaoId],
          descricao: [this.model.descricao, [Validators.required]],
          inicio: [this.model.inicio],
          final: [this.model.final],
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id: null,
      descricao: null,
      inicio: '00:00',
      final: '00:00',
    };
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      console.log(p);
      this.model = p;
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

  Save() {
    this.submitted = true;
    if (this.form.invalid) return;
    var vr = this.form.value;
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
    });
  }



  ChangeDropdown(tipo, evt) {
    if (tipo == 'plantas') {
      this.form.controls["plantaId"].setValue(evt.id);
    }
    if (tipo == 'operacao') {
      this.form.controls["operacaoId"].setValue(evt.id);
    }
  }

  getField(f) {
    return this.form.controls[f].value;
  }

  LoadSelects() {
    this.genericLists.ListPlantas().subscribe(px => {
      setTimeout(() => {
        let tmp = [];
        px.map(e => {
          tmp.push({ id: e.id, caption: e.descricao });
        });
        this.dropdownPlantas.SetItems(tmp);
        this.dropdownPlantas.SetValue(this.model.plantaId);
      }, 400);
    })

    this.genericLists.ListOperacoes().subscribe(px => {
      setTimeout(() => {
        let tmp = [];
        px.map(e => {
          tmp.push({ id: e.id, caption: e.descricao });
        });
        this.dropdownOperacoes.SetItems(tmp);
        this.dropdownOperacoes.SetValue(this.model.operacaoId);
      }, 400);
    })

    let tenantid=localStorage.getItem('tenant-selecionada');    
    this.principalsService.ListUsersAttached(tenantid, this.model.id).subscribe(px => {
      console.log(px);
      px.map(p => {

        // let _a = false;
        // if (p.aspNetUsers.normalizedUserName == 'SALINOIT3GMAIL.COM') {
        //   _a = true;
        // }
        this.usuarios.push({ id: p.userId, name: p.nome, ativo: p.status });
      });
    })
  }
  Check(d) {
    console.log(d);
    let tenantid=localStorage.getItem('tenant-selecionada');    
    this.principalsService.SetUserAttached(tenantid,this.model.id,d.id,d.ativo).subscribe(px=>{

    });
  }
}