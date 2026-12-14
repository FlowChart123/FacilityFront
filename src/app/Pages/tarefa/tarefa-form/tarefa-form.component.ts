import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { PlantaService } from 'src/app/Business/DataServices/PlantaService';
import { Planta } from 'src/app/Business/Models/planta';
import { TarefaListComponent } from '../tarefa-list/tarefa-list.component';
import { TarefaService } from 'src/app/Business/DataServices/TarefaService';

const now = new Date();

@Component({
  selector: 'app-tarefa-form',
  templateUrl: './tarefa-form.component.html',  
  providers: [GenericListService, TarefaService],

})
export class TarefaFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  
  constructor(
    private principalsService: TarefaService,
    private fb: FormBuilder,
    private notifier: NotificationService,
  ) { }

  @Input() model;

  ngOnInit(): void {
    this.LoadSelects();
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';

    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'TAREFA - DBO';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'TAREFA - DBO';
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          descricao: [this.model.descricao,[Validators.required]],
          chave: [this.model.chave,[Validators.required]],
          observacao: [this.model.observacao],
          ativo: [this.model.ativo],
        }
      )
  }

  

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    let dt = new Date();
    var ln = {
      id: null,
      descricao: '',
      chave: '',
      observacao: '',
      ativo:true
    };
    this.model = ln;
    this.createForm();    
  }

  _get_record(id) {    
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {      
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

  SaveEnd() {
    this.submitted = true;
    if (this.form.invalid) return;
    var vr = this.form.value;
    vr.tenantId = this.model.tenantId;   
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
    });
  }

  LoadSelects() {

  }

  ChangeDropdown(tipo, evt) {

  }
}


