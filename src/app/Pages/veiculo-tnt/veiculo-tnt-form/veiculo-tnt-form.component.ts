import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { VeiculoTntService } from 'src/app/Business/DataServices/VeiculoTntService';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { TransportadorTntSearchModalPlusComponent } from '../../transportador-tnt/components/transportador-tnt-search-modal-plus/transportador-tnt-search-modal-plus.component';
import { MotoristaSearchModalPlusComponent } from '../../motorista/components/motorista-search-modal-plus/motorista-search-modal-plus.component';
import { VeiculoSearchModalPlusComponent } from '../../veiculo/veiculo-search-modal-plus/veiculo-search-modal-plus.component';

const now = new Date();

@Component({
  selector: 'app-veiculo-tnt-form',
  templateUrl: './veiculo-tnt-form.component.html',
  providers: [VeiculoService, GenericListService, TenantService, MotoristaService],

})
export class VeiculoTntFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownTenant") dropdownTenant: SeletorDropdownComponent;
  @ViewChild("dropdownTransp") dropdownTransp: SeletorDropdownComponent;
  @ViewChild("dropddownMotorista") dropddownMotorista: SeletorDropdownComponent;
  @ViewChild("transportadorSearch") transportadorSearch: TransportadorTntSearchModalPlusComponent;
  @ViewChild("motoristaSearch") motoristaSearch: MotoristaSearchModalPlusComponent;
  @ViewChild("veiculoSearch") veiculoSearch: VeiculoSearchModalPlusComponent;

  // @ViewChild("dropdownTipoCarroceria") dropdownTipoCarroceria: SeletorDropdownComponent;
  // @ViewChild("dropdownTipoRodado") dropdownTipoRodado: SeletorDropdownComponent;

  @Input() IsPopPup = false;
  @Output() init = new EventEmitter<any>();

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  _veiculoNome = '';
  inserting = false;


  constructor(
    private principalsService: VeiculoTntService,
    private motoristaService: MotoristaService,
    private transpSerice: TransportadorTntService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private tenantService: TenantService,
    private genericLists: GenericListService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {
    this.init.emit(this);
  }

  Initialize(id) {
    this.submitted = false;
    this.mode = 'zero';
    if (id) {
      this.title = 'Veiculo / Tenant';
      this.editMode = true;
      this.inserting = false;
      this._get_record(id)
    }
    else {
      this.title = 'Veiculo / Tenant';
      this.editMode = false;
      this.inserting = true;
      this._get_newModel();
    }

    setTimeout(() => {
      this.LoadSelects();
    }, 200);

  }

  createForm() {
    if (!this.model) return;
    let transId = null;
    if (this.model.transportador) {
      this._transportadorNome = this.model.transportador.transportador.idNavigation.nome;
      transId = this.model.transportador.id;
    }
    let motoId = null;
    if (this.model.motorista) {
      this._motoristaNome = this.model.motorista.pessoa.nome;
      motoId = this.model.motorista.id;
    }
    let veId = null;
    if (this.model.veiculo) {
      this._veiculoNome = this.model.veiculo.placa + ' - ' + this.model.veiculo.marcaModelo;
      veId = this.model.veiculo.id;
    }
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          veiculoId: [veId],
          tenantId: [this.model.tenantId],
          transportadorId: [transId, [Validators.required]],
          motoristaId: [motoId, [Validators.required]],
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id: null,
      tenantId: null,
      transportadorId: null,
      motoristaId: null,
      dataCadastro: Date()
    };
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;
      this.inserting = false;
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

    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
      this._get_record(p.id);
    });
  }




  getField(f) {
    return this.form.controls[f].value;
  }


  loadingMotoristas = false;
  loadingTransportador = false;
  modoPessoaOpen = '';


  SaveDisable() {
    if (this.loadingMotoristas == true || this.loadingTransportador == true) return true;
    if (this.form.controls["transportadorId"].value == null || this.form.controls["motoristaId"].value == null) return true;
    return false;
  }
  LoadSelects() {


  }

  _transportadorNome = '';
  _motoristaNome = '';

  ModalSelected(obj, modo) {
    if (modo == 'transportador') {
      this.form.controls['transportadorId'].setValue(obj.id);
      this._transportadorNome = obj.nome;
    }
    else if (modo == 'veiculo') {
      this._veiculoNome = obj.placa + ' - ' + obj.marcaModelo;
      this.form.controls['veiculoId'].setValue(obj.id);
    }
    else if (modo == 'motorista') {
      if (obj.findId == true) {
        this.principalsService.LoadByPessoaId(obj.id).subscribe(px => {
          this.form.controls['motoristaId'].setValue(px.motorista.id);
          this._motoristaNome = obj.nome;
        }
        )
      }
      else {
        this.form.controls['motoristaId'].setValue(obj.id);
        this._motoristaNome = obj.nome;
        try {
          this.form.controls['motoristaId'].setValue(obj.id);
        }
        catch (e) { }
      }
    }
  }

  OpenSearchTransportador() {
    this.modoPessoaOpen = 'transportador';
    this.transportadorSearch.pessoaId = this.form.controls['transportadorId'].value;
    this.transportadorSearch.open();
  }
  OpenSearchMotorista() {
    this.modoPessoaOpen = 'motorista';
    this.motoristaSearch.pessoaId = this.form.controls['motoristaId'].value;
    this.motoristaSearch.open();
  }
  OpenSearchVeiculo() {
    this.veiculoSearch.veiculoId = this.form.controls['veiculoId'].value;
    this.veiculoSearch.open();
  }
  SelectRecord() {
    this.OnCallBack.emit(this.model);
  }
}