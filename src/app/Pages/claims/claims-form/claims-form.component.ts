import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { ClaimService } from 'src/app/Business/DataServices/ClaimsService';
import { Claim } from 'src/app/Business/Models/claim';

const now = new Date();

@Component({
  selector: 'app-claims-form',
  templateUrl: './claims-form.component.html',  
  providers: [ClaimService],

})
export class ClaimsFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  // @ViewChild("dropdownTenants") dropdownTenants: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;

  constructor(
    private principalsService: ClaimService,
    private fb: FormBuilder,
    private notifier: NotificationService,      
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
      this.title = 'CLAIM';
      this.editMode = true;      
      this._get_record(this.model.id)
    }
    else {
      this.title = 'CLAIM';
      this.editMode = false;
      this._get_newModel();
    }    
  }

  createForm() {    
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          claimType: [this.model.claimType, [Validators.required]],          
          claimValue: [this.model.claimValue, [Validators.required]],                          
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {        
    var ln = {
      id:null,
      claimType: '', 
      claimValue: ''
    } as Claim;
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
    this.principalsService.InsertOrUpdate(vr).subscribe(p=>{
      this.notifier.openToast('Informações salvas com sucesso!',"Confirmado!","success");
      if (!this.model.id)
      {
        this.Back();
      }
    });
  } 

  
  ChangeDropdown(tipo,evt)
  {
   
  }

}


