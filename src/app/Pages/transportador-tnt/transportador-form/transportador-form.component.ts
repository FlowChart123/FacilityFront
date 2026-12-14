import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaFormComponent } from '../../pessoa/pessoa-form/pessoa-form.component';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';


const now = new Date();

@Component({
  selector: 'app-transportador-form',
  templateUrl: './transportador-form.component.html',  
  providers: [TransportadorTntService],

})
export class TransportadorFormComponent implements OnInit {
  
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
    private principalsService: TransportadorTntService,
    private fb: FormBuilder,    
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
    let idpessoa= this.model.transportador && this.model.transportador && this.model.transportador.idNavigation ? this.model.transportador.idNavigation.id : null;
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          transportadorId:[idpessoa],
        }
      )
             
      setTimeout(() => {
        let idpessoa= this.model.transportador && this.model.transportador && this.model.transportador.idNavigation ? this.model.transportador.idNavigation.id : null;
        this.dataForm.Initialize(idpessoa);
      }, 200);
      
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    
    let dt = new Date();
    var ln = {
      id: null,    
      transportadorId:null,
      //tem outros campos para adicionar!      
    } 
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

    this.principalsService.Update(vr).subscribe(p=>{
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
      let transpId=obj.pessoaId;
      let filialId=window.localStorage.getItem('filial-selecionada');;
      let tenandId=window.localStorage.getItem('tenant-selecionada');
      this.form.controls["transportadorId"].setValue(transpId);
      // this.form.controls["tenantId"].setValue(tenandId.toString());
      // this.form.controls["filialId"].setValue(filialId);      
      // this.SaveEnd();
      this.Back();
    }
    else{    
      this.Back();
    }
    
  }

}


