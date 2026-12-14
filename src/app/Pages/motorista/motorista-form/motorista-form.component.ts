import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { Motorista } from 'src/app/Business/Models/motorista';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaFormComponent } from '../../pessoa/pessoa-form/pessoa-form.component';


const now = new Date();

@Component({
  selector: 'app-motorista-form',
  templateUrl: './motorista-form.component.html',  
  providers: [MotoristaService, TenantService, GenericListService],

})
export class MotoristaFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownTenants") dropdownTenants: SeletorDropdownComponent;
  @ViewChild('dataForm') dataForm: PessoaFormComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  teste=2;
  
  constructor(
    private principalsService: MotoristaService,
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
          tenantId: [this.model.tenantId, [Validators.required]],
          pessoaId: [this.model.pessoaId, [Validators.required]],
          filialId: [this.model.filialId, []],
        }
      )
              
      setTimeout(() => {
        this.dataForm.Initialize(this.model.pessoaId);
      }, 200);
      
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    
    let dt = new Date();
    var ln = {
      tenantId:'',
      pessoaId:'',
      filialId:''
    } as Motorista;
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

    // this.dropdownTenants.AvoidValue(null,'Campo obrigatório');
    // if (this.form.invalid) return;

    var vr = this.form.value;
    // vr.tenantId=this.dropdownTenants.GetValue().id;

    this.principalsService.InsertOrUpdate(vr).subscribe(p=>{
      //this.notifier.openToast('Informações salvas com sucesso!',"Confirmado!","success");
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

  
  FormCallBack(obj)
  {      
  
    if (obj!=null)
    {
      let motoId=obj.pessoaId;
      let filialId=window.localStorage.getItem('filial-selecionada');;
      let tenandId=window.localStorage.getItem('tenant-selecionada');
      this.form.controls["pessoaId"].setValue(motoId);
      this.form.controls["tenantId"].setValue(tenandId.toString());
      this.form.controls["filialId"].setValue(filialId);      
      this.SaveEnd();
    }
    else{    
      this.Back();
    }
    
  }

}


