import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { Planta } from 'src/app/Business/Models/planta';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaSearchModalComponent } from 'src/app/Pages/pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { PlantaDepositoService } from 'src/app/Business/DataServices/PlantaDepositoService';
import { DepositoPadraoListComponent } from '../depositopadrao-list/depositopadrao-list.component';
import { DepositoPadraoEnderecosModalComponent } from '../depositopadrao-enderecos-modal/depositopadrao-enderecos-modal.component';
import { PlantaDepositoPadraoService } from 'src/app/Business/DataServices/PlantaDepositoPadraoService.';
import { InsercaoManualFormComponent } from '../insercaomanual-form/insercaomanual-form.component';

const now = new Date();
declare var ShowOverlay: any;
declare var HideOverlay: any;
@Component({
  selector: 'app-plantadeposito-form',
  templateUrl: './plantadeposito-form.component.html',
  providers: [PlantaDepositoService, GenericListService],

})
export class PlantaDepositoFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('pessoaSearch') pessoaSearch: PessoaSearchModalComponent;
  @ViewChild('dropdownTipoEndereco') dropdownTipoEndereco: SeletorDropdownComponent;
  @ViewChild('depositoPadrao') depositoPadrao: DepositoPadraoListComponent;
  @ViewChild('posicoesViewer') posicoesViewer: DepositoPadraoEnderecosModalComponent;
  @ViewChild('insercaoManualForm') insercaoManualForm: InsercaoManualFormComponent;
  
  
  @Input() ParentId: any;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  constructor(
    private principalsService: PlantaDepositoService,
    private tenantService: TenantService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
    private genericLists: GenericListService,
    private _supService: PlantaDepositoPadraoService
  ) { }

  @Input() model;

  ngOnInit(): void {


  }


  getModelId()
  {
    if (this.model)
    {
      return this.model.id;
    }
    else{
      return 0;
    }
  }

  Initialize() {    
    this.submitted = false;
    this.mode = 'zero';

    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'PLANTA DEPÓSITO';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'PLANTA DEPÓSITO';
      this.editMode = false;
      this._get_newModel();
    }

    setTimeout(() => {
      this.LoadSelects();
    }, 300);

  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          plantaId: [this.ParentId],
          plantaDepositoPadraoId: [this.model.plantaDepositoPadraoId],
          plantaDepositoTipoEnderecoId: [this.model.plantaDepositoTipoEnderecoId],
          descricao: [this.model.descricao, [Validators.required]],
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
      plantaId: [this.ParentId],
      plantaDepositoPadraoId: 1,
      plantaDepositoTipoEnderecoId: 10,
      descricao: '',
    };
    this.model = ln;

    this.createForm();
  }

  _get_record(id) {      
    ShowOverlay();
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;      
      this.createForm();   
      HideOverlay();
    })
    setTimeout(() => {
      this.depositoPadrao.Initialize();  
      this.changer.detectChanges();
    }, 300);
    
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

  RefreshForm()
  {
    this.Initialize();
  }

  SaveEnd() {
    this.submitted = true;

    //this.dropdownTenants.AvoidValue(null, 'Campo obrigatório');
    if (this.form.invalid) return;
    var vr = this.form.value;
    // vr.tenantId = this.model.tenantId;
    //vr.tenantId = this.dropdownTenants.GetValue().id;
    // this.dropdownTenants.AvoidValue(null, 'Campo obrigatório');
    // if (this.form.invalid) return;
    // var vr = this.form.value;
    // vr.tenantId = this.model.tenantId;
    // vr.tenantId = this.dropdownTenants.GetValue().id;

    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
    });

    }

  CadastrarEndereco()
  {

  }

  ExcluirPosicoes()
  {
    ShowOverlay();
    this._supService.ExcluirPosicoes(this.ParentId).subscribe(px=>{
      this.RefreshForm();
    });
  }
  
  LoadSelects() {
    this.genericLists.PlantaDepositoTipoEnderecos().subscribe(p => {
      var tmp = [];
      p.map(px => {
        tmp.push({ id: px.id, caption: px.descricao });
      })
      this.dropdownTipoEndereco.SetItems(tmp);
      if (this.model.plantaDepositoTipoEnderecoId) {
        this.dropdownTipoEndereco.SetValue(this.model.plantaDepositoTipoEnderecoId);
      }
    })
  }

  ChangeDropdown(tipo, evt) {
    if (tipo == 'tipoendereco') {
        this.form.controls['plantaDepositoTipoEnderecoId'].setValue(evt.id);
    }
  }


  IncluirManualmente()
  {
    this.insercaoManualForm.open();
  }

  VerPosicoes()
  {    
    let data=this.model.plantaDepositoEnderecos;
    this.posicoesViewer.open(data);
  }

}


