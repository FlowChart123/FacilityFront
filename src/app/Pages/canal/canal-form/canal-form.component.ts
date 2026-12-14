import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { CanalService } from 'src/app/Business/DataServices/CanalService';
import { Canal } from 'src/app/Business/Models/canal';
import { TenantService } from 'src/app/Business/DataServices/TenantService';


const now = new Date();

@Component({
  selector: 'app-canal-form',
  templateUrl: './canal-form.component.html',  
  providers: [CanalService, GenericListService, TenantService],

})
export class CanalFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  

  @ViewChild('primaryFormElement') primaryFormElement: NgForm;  

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;

  constructor(
    private principalsService: CanalService,
    private fb: FormBuilder,
    private notifier: NotificationService,
  ) { }

  ngAfterViewInit(): void {
    
  }

  @Input() model;
  
  ngOnInit(): void {    
    this.LoadSelects();
    this.Initialize();
  }
  
  Initialize() {
    this.submitted = false;
    this.mode = 'zero';    
    if (this.model && this.model.id && this.model.id != 0) {      
      this.title = 'CANAL';
      this.editMode = true;      
      this._get_record(this.model.id)
    }
    else {
      this.title = 'CANAL';
      this.editMode = false;
      this._get_newModel();
    }    
  }

  createForm() {    
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          tenantId: [this.model.tenantId, [Validators.required]],          
          descricao: [this.model.descricao, [Validators.required]],                          
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {        
    var ln = {
      tenantId:null,
      descricao: '', 
    } as Canal;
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
    this.submitted = true;    
    // this.dropdownTenants.AvoidValue(null,'Campo obrigatório');
    if (this.form.invalid) return;
    var vr = this.form.value;
    // vr.tenantId=this.dropdownTenants.GetValue().id;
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