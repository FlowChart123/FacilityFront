import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { TurnoTntService } from 'src/app/Business/DataServices/TurnoTntService.';
import { formatDate } from '@angular/common';
import { TarefaHistoricoService } from 'src/app/Business/DataServices/TarefaHistoricoService';
import { TarefaTntService } from 'src/app/Business/DataServices/TarefaTntService';


const now = new Date();

@Component({
  selector: 'app-tarefa-historico-form',
  templateUrl: './tarefa-historico-form.component.html',
  providers: [GenericListService, TarefaHistoricoService, TarefaTntService],

})
export class TarefaHistoricoFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("usuarioDropdown") usuarioDropdown: SeletorDropdownComponent;
  @Input() ParentId;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;  
  constructor(
    private principalsService: TarefaHistoricoService,
    private fb: FormBuilder,
    private tenantService: TenantService,
    private genericLists: GenericListService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
    private tarefaTntService: TarefaTntService
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    
  }

  Initialize() {
    
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id) {
      this.title = 'HISTÓRICO';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'HISTÓRICO';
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
          tarrefaId: [this.ParentId],
          dataCadastro: [this.model.dataCadastro],
          usuario: [this.model.usuario,[Validators.required]],
          historico: [this.model.historico,[Validators.required]],
        }
      )      
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id: null,
      usuario: null,
      historico: null,
      dataCadastro:new Date()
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
    this.usuarioDropdown.AvoidValue(null,"Campo obrigatório");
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
    if (tipo == 'usuario') {
      this.form.controls["usuario"].setValue(evt.id);
    }
  }

  getField(f) {
    return this.form.controls[f].value;
  }

  LoadSelects() {      
    let tenantid=localStorage.getItem('tenant-selecionada');    
    this.tarefaTntService.ListUsersAttached(tenantid, this.ParentId).subscribe(px => { 
      let tmp=[];    
      px.map(p => {
        tmp.push({ id: p.userId, caption: p.nome });
      });
      this.usuarioDropdown.SetItems(tmp);
      if (this.model.usuario){
        this.usuarioDropdown.SetValue(this.model.usuario);
      }
    })
    
  }
 
}