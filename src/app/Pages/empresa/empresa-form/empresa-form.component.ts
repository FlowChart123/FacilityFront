import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { EmpresaService } from 'src/app/Business/DataServices/EmpresaService';
import { Empresa } from 'src/app/Business/Models/empresa';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';

const now = new Date();

@Component({
  selector: 'app-empresa-form',
  templateUrl: './empresa-form.component.html',  
  providers: [EmpresaService, TenantService, GenericListService],

})
export class EmpresaFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('dropdownCrt') dropdownCrt: SeletorDropdownComponent;
  

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  
  
  constructor(
    private principalsService: EmpresaService,
    private genericLists: GenericListService,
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
          nome: [this.model.nome, [Validators.required]],
          cteAmbiente: [this.model.cteAmbiente, []],
          cteTipoImpressao: [this.model.cteTipoImpressao, []],
          nfeAmbiente: [this.model.nfeAmbiente, []],
          nfeTipoImpressao: [this.model.nfeTipoImpressao, []],
          mdfeAmbiente: [this.model.mdfeAmbiente, []],
          nfseAmbiente: [this.model.nfseAmbiente, []],
          ativo: [this.model.ativo, []],     
          crtId:[this.model.crtId, []],     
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
      ativo: true,
      cteAmbiente:'',
      cteTipoImpressao:'',
      nfeAmbiente:'', 
      nfeTipoImpressao:'',
      mdfeAmbiente:'',
      nfseAmbiente: '',
      tenantId: localStorage.getItem('tenant-selecionada')
    } as Empresa;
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
    vr.cteAmbiente=this.model.cteAmbiente,
    vr.nfeAmbiente=this.model.nfeAmbiente,     
    vr.mdfeAmbiente=this.model.mdfeAmbiente,
    vr.nfseAmbiente=this.model.nfseAmbiente,

    vr.nfeTipoImpressao=this.model.nfeTipoImpressao;
    vr.cteTipoImpressao=this.model.cteTipoImpressao;
    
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
    setTimeout(() => {
      this.genericLists.ListCrt().subscribe(px=>{
        let tmp = [];
        px.map(e => {
          tmp.push({ id: e.id, caption: e.descricao });
        });
        this.dropdownCrt.SetItems(tmp);
        if (this.model.crtId) {
          this.dropdownCrt.SetValue(this.model.crtId);
        }
      });
    }, 500);
    
  }

  ChangeDropdown(tipo,evt)
  {
    if (tipo=='crt')
    {
      this.form.controls['crtId'].setValue(evt.id);
    }
  }
}


