import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { CodigoBarraService } from 'src/app/Business/DataServices/CodigoBarraService';

import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { CodigoBarra } from 'src/app/Business/Models/codigobarras';

const now = new Date();

@Component({
  selector: 'app-codigobarra-form',
  templateUrl: './codigobarra-form.component.html',  
  providers: [CodigoBarraService, TenantService, GenericListService],

})
export class CodigoBarraFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  
  
  constructor(
    private principalsService: CodigoBarraService,
    private tenantService: TenantService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,    
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,    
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
          codigoBarras: [this.model.codigoBarras, [Validators.required]],
          altura: [this.model.altura, [Validators.required]],
          largura: [this.model.largura, [Validators.required]],
          comprimento: [this.model.comprimento, [Validators.required]],
          peso: [this.model.peso, [Validators.required]],
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    
    let dt = new Date();
    var ln = {
      codigoBarras:null,
      altura:null,
      largura:null,
      comprimento:null,
      peso:null
    } as CodigoBarra;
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
    this.submitted=true;

    //this.dropdownTenants.AvoidValue(null,'Campo obrigatório');
    if (this.form.invalid) return;    
    var vr = this.form.value;
    vr.tenantId=this.model.tenantId;
    //vr.tenantId=this.dropdownTenants.GetValue().id;

    this.principalsService.InsertOrUpdate(vr).subscribe(p=>{
      this.notifier.openToast('Informações salvas com sucesso!',"Confirmado!","success");
      if (!this.model.id)
      {
       this.Back();
      }     
    });
    
  }

  LoadSelects()
  {            
  
  }

  ChangeDropdown(tipo,evt)
  {

  }
}


