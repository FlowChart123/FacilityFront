import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { formatDate } from '@angular/common';

import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { GenericValidator } from 'src/app/Business/Validators/CpfValidator';
import { ThemeService } from 'ng2-charts';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { Tenant } from 'src/app/Business/Models/tenant';

const now = new Date();

@Component({
  selector: 'app-tenant-form',
  templateUrl: './tenant-form.component.html',  
  providers: [TenantService, GenericListService],

})
export class TenantFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;

  constructor(
    private principalsService: TenantService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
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
    if (this.model && this.model.id && this.model.id != 0) {      
      this.title = 'TENANT';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'TENANT';
      this.editMode = false;
      this._get_newModel();
    }    
  }

  createForm() {    
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          nome: [this.model.nome, [Validators.required]],
          decricao: [this.model.decricao, [Validators.required]],          
          dominio: [this.model.dominio, [Validators.required]],  
          ativo: [this.model.ativo, []],          
          dataCadastro: [this.model.dataCadastro, []],          
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    
    let dt = new Date();
    var ln = {
      nome: '',
      decricao: '',
      dominio: '',
      ativo: true,
      dataCadastro: new Date()
    } as Tenant;
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode=true;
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
    var vr = this.form.value;
    this.submitted = true;
    if (this.form.invalid) return;
    this.principalsService.InsertOrUpdate(vr).subscribe(p=>{
      this.notifier.openToast('Informações salvas com sucesso!',"Confirmado!","success");
      if (!this.model.id)
      {
        this.Back();
      }
    });
  }

 
}


