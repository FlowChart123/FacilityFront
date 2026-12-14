import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { VeiculoTipoService } from 'src/app/Business/DataServices/VeiculoTipoService';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';
import { Veiculo } from 'src/app/Business/Models/veiculo';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { MotoristaSearchModalComponent } from '../../motorista/components/motorista-search-modal/motorista-search-modal.component';
import { PessoaFormComponent } from '../../pessoa/pessoa-form/pessoa-form.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { PessoaSearchModalPlusComponent } from '../../pessoa/components/pessoa-search-modal-plus/pessoa-search-modal-plus.component';
import { TransportadorTntSearchModalPlusComponent } from '../../transportador-tnt/components/transportador-tnt-search-modal-plus/transportador-tnt-search-modal-plus.component';


const now = new Date();

@Component({
  selector: 'app-veiculo-form',
  templateUrl: './veiculo-form.component.html',
  providers: [VeiculoService, VeiculoTipoService, GenericListService, TenantService, MotoristaService],

})
export class VeiculoFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownTipoVeiculo") dropdownTipoVeiculo: SeletorDropdownComponent;
  @ViewChild("dropdownTipoCarroceria") dropdownTipoCarroceria: SeletorDropdownComponent;
  @ViewChild("dropdownTipoRodado") dropdownTipoRodado: SeletorDropdownComponent;
  @ViewChild("pessoaSearch") pessoaSearch: PessoaSearchModalPlusComponent;
  @ViewChild("transportadorSearch") transportadorSearch: TransportadorTntSearchModalPlusComponent;
  //

  @ViewChild("motoristaSearch") motoristaSearch: MotoristaSearchModalComponent;


  @ViewChild('dataForm') public dataForm: PessoaFormComponent;
  private modal: NgbModalRef;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  inserting = false;
  @Input() IsPopPup = false;
  @ViewChild('contentPessoa', { static: true }) contentPessoa: TemplateRef<NgbModal>;
  @Output() init = new EventEmitter<any>();

  _proprietarioNome = '';
  _transportadorNome = '';
  _motoristaNome = '';
  _motoristaPessoaId = null;

  constructor(
    private principalsService: VeiculoService,
    private veiculoTipoService: VeiculoTipoService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private modalService: NgbModal,
    private motoristaService: MotoristaService,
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
        this.title = 'Veiculo';
        this.editMode = true;
        this.inserting = false;
        this._get_record(id)
      }
      else {
        this.title = 'Veiculo';
        this.editMode = false;
        this.inserting = true;
        this._get_newModel();
      }
    
  }

  createForm() {


    console.log(this.model);
    if (this.model.transportador) {
      this._transportadorNome = this.model.transportador.idNavigation.nome;
    }
    if (this.model.proprietario) {
      this._proprietarioNome = this.model.proprietario.nome;
    }
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          placa: [this.model.placa, [Validators.required]],
          renavan: [this.model.renavan, [Validators.required]],
          ano: [this.model.ano, [Validators.required]],
          cor: [this.model.cor, []],
          numeroCrv: [this.model.numeroCrv, [Validators.required]],
          chassi: [this.model.chassi, [Validators.required]],
          marcaModelo: [this.model.marcaModelo, [Validators.required]],
          capacidadePeso: [this.model.capacidadePeso ? this.model.capacidadePeso : null, [Validators.required]],
          capacidadeM3: [this.model.capacidadeM3 ? this.model.capacidadeM3 : null, [Validators.required]],
          proprietarioId: [this.model.proprietarioId, [Validators.required]],
          transportadorId: [this.model.transportadorId, [Validators.required]],
          veiculoTipoId: [this.model.veiculoTipoId, [Validators.required]],
          veiculoTipoCarroceriaId: [this.model.veiculoTipoCarroceriaId, [Validators.required]],
          veiculoTipoRodadoId: [this.model.veiculoTipoRodadoId, [Validators.required]],
          combustivel: [this.model.combustivel, [Validators.required]],
          tara: [this.model.tara, [Validators.required]],
          eixos: [this.model.eixos, [Validators.required]],
          chaveVeiculo: [this.model.chaveVeiculo, []],
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  Field(f) {
    return this, this.form.controls[f].value;
  }

  VerificarPlaca() {
    var placa = this.form.controls['placa'].value;
    this.principalsService.LoadPlaca(placa).subscribe(p => {
      if (p != null) {
        this._get_record(p.id);
      }
      else {
        this._get_newModel(placa);
      }
    });
    //OWY-2H82
  }

  NewRecord(modo) {
    if (modo == 'proprietario') {
      this.pessoaSearch.close();
    }
    if (modo == 'motorista') {
      //this.motoristaSearch.close();
    }
    if (modo == 'transportador') {
      //this.transportadorSearch.close();
    }

    setTimeout(() => {
      this.openPessoa(modo);
    }, 300);

  }

  _get_newModel(initPlaca = '') {
    var ln = {
      id: null,
      placa: initPlaca,
      renavan: '',
      ano: '',
      cor: '',
      numeroCrv: '',
      chassi: '',
      marcaModelo: '',
      capacidadePeso: '',
      capacidadeM3: '',
      proprietarioId: '',
      motoristaId: '',
      transportadorId: '',
      veiculoTipoId: null,
      veiculoTipoCarroceriaId: null,
      veiculoTipoRodadoId: null,
      combustivel: '',
      tara: '',
      eixos: '',
      chaveVeiculo: '',
      dataCadastro: Date()
    } as unknown as Veiculo;
    try {

      setTimeout(() => {
        this.LoadSelects();
      }, 500);

    }
    catch (e) { }
    this._transportadorNome='';
    this._motoristaNome='';
    this._proprietarioNome='';
    this.model = ln;
    this.createForm();
  }

  SelectRecord() {
    this.OnCallBack.emit(this.form.value);
  }
  _get_record(id) {    
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;
      this.inserting=false;
      this.createForm();
      setTimeout(() => {
        this.LoadSelects();
      }, 500);

    })

  }

  GetProperty(f) {

    if (f == 'proprietario') {
      if (this._proprietarioNome) {
        return this._proprietarioNome;
      }
      else {
        return "";
      }
    }
    else if (f == 'transportador') {
      if (this._transportadorNome) {
        return this._transportadorNome;
      }
      else {
        return "";
      }
    }
    else if (f == 'motorista') {
      if (this._motoristaNome) {
        return this._motoristaNome;
      }
      else {
        return "";
      }
    }
  }

  ResetForm() {
    this.model = null;
    this.mode = 'zero';
  }

  Back() {
    this.ResetForm();
    this.form = null;    
    this.OnCallBack.emit(null);
  }

  SaveEnd() {
    this.submitted = true;
    if (this.form.invalid) return;
    var vr = this.form.value;
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");     
      this._get_record(p.id);
    });
  }


  ChangeDropdown(tipo, evt) {

    if (tipo == 'tipoVeiculo') {
      this.form.controls['veiculoTipoId'].setValue(evt.id);
    }
    if (tipo == 'tipoCarroceria') {
      this.form.controls['veiculoTipoCarroceriaId'].setValue(evt.id);
    }
    if (tipo == 'tipoRodado') {
      this.form.controls['veiculoTipoRodadoId'].setValue(evt.id);
    }
  }

  getField(f) {
    return this.form.controls[f].value;
  }


  SetupDropdowns() {
    if (this.model.veiculoTipoId != null) {
      this.dropdownTipoVeiculo.SetValue(this.model.veiculoTipoId);
    }
    else {
      this.dropdownTipoVeiculo.SetValue(null);
    }

    if (this.model.veiculoTipoCarroceriaId != null) {
      this.dropdownTipoCarroceria.SetValue(this.model.veiculoTipoCarroceriaId);
    }
    else {
      this.dropdownTipoCarroceria.SetValue(null);
    }

    if (this.model.veiculoTipoRodadoId != null) {
      this.dropdownTipoRodado.SetValue(this.model.veiculoTipoRodadoId);
    }
    else {
      this.dropdownTipoRodado.SetValue(null);
    }

  }

  _loadTiposVeiculo() {
    const pri = this.veiculoTipoService;
    const drop = this.dropdownTipoVeiculo;
    return new Promise(function (resolve, reject) {
      let tiposVeiculo = [];
      pri.List().subscribe(p => {
        p.forEach(px => {
          tiposVeiculo.push({ id: px.id, caption: px.nome });
        })
        drop.SetItems(tiposVeiculo);
        resolve(true);
      })
    });
  }

  _loadTiposCarroceria() {
    const pri = this.principalsService;
    const drop = this.dropdownTipoCarroceria;

    return new Promise(function (resolve, reject) {
      let tiposCarroceria = [];
      pri.ListCarroceriasTipo().subscribe(p => {
        p.forEach(px => {
          tiposCarroceria.push({ id: px.id, caption: px.nome });
        })
        drop.SetItems(tiposCarroceria);
        resolve(true);
      });
    });
  }

  _loadTiposRodado() {
    const pri = this.principalsService;
    const drop = this.dropdownTipoRodado;
    return new Promise(function (resolve, reject) {
      let tiposRodado = [];
      pri.ListTipoRodado().subscribe(p => {
        p.forEach(px => {
          tiposRodado.push({ id: px.id, caption: px.nome });
        })
        drop.SetItems(tiposRodado);
        resolve(true);
      });
    });
  }

  LoadSelects() {
    this._loadTiposCarroceria().then(a => {
      this._loadTiposRodado().then(b => {
        this._loadTiposVeiculo().then(c => {
          this.SetupDropdowns();
        })
      })
    }
    )
  }

  lastPessoaSearchMode = '';
  OpenSearchProprietario() {
    this.lastPessoaSearchMode = 'proprietario';
    this.modoPessoaOpen = 'proprietario';
    this.pessoaSearch.pessoaId = this.form.controls['proprietarioId'].value;
    this.pessoaSearch.open();
  }

  OpenSearchTransportador() {
    this.lastPessoaSearchMode = "transportador";
    this.modoPessoaOpen = 'transportador';
    this.transportadorSearch.pessoaId = this.form.controls['transportadorId'].value;
    this.transportadorSearch.open();
  }



  OpenPessoaDirect(modo) {
    this.modoPessoaOpen = modo;
    this.openPessoa(modo);
  }


  EditPessoaDirect(modo, id) {
    this.modoPessoaOpen = modo;
    this.openPessoa(modo, id);
  }


  pessoaId = null;
  modoPessoaOpen = '';
  openPessoa(modo, id = null) {

    if (modo != "motorista") {
      this.pessoaId = id;
    }
    this.modoPessoaOpen = modo;
    this.modal = this.modalService.open(this.contentPessoa, {
      //size: 'lg',
      windowClass: 'modal-primary modal-large'
    });
    setTimeout(() => {
      // this.changer.detectChanges();
      // console.log(this.dataForm);

    }, 1000);

  }

  FormCallBack(evt) {
    let fid = localStorage.getItem('filial-selecionada');

    if (this.modoPessoaOpen == 'proprietario') {
      this.form.controls['proprietarioId'].setValue(evt.pessoaId);
      this._proprietarioNome = evt.pessoa.nome;
    }
    // else if (this.modoPessoaOpen == 'transportador') {      
    //   this.transportadorTntService.VerificarTransportadorTnt(evt.pessoaId).subscribe(x=>{        
    //     this._transportadorNome = evt.pessoa.nome;
    //     this.form.controls['transportadorId'].setValue(x.transportadorId);
    //     this.tntTransportadorId = x.transportadorTntId;          
    //   })      
    // }
    // else if (this.modoPessoaOpen == 'motorista') {     
    //   this._motoristaPessoaId=evt.pessoaId;
    //   this.motoristaService.VerificarMotoristaTnt(evt.pessoaId, fid).subscribe(x=>{        
    //     this._motoristaNome = evt.pessoa.nome;
    //     this.form.controls['motoristaId'].setValue(x);
    //   })      
    // }

    this.modal.close();
  }



  ModalSelected(obj, modo) {
    if (this.lastPessoaSearchMode == 'proprietario') {
      this.form.controls['proprietarioId'].setValue(obj.id);

      this._proprietarioNome = obj.nome;
    }
    else if (this.lastPessoaSearchMode == 'transportador') {
      this.form.controls['transportadorId'].setValue(obj.id);
      this._transportadorNome = obj.nome;
    }
    else if (this.lastPessoaSearchMode == 'motorista') {
      this._motoristaPessoaId = obj.pessoa.id;
      this._motoristaNome = obj.pessoa.nome;
      try {
        this.form.controls['motoristaId'].setValue(obj.id);
      }
      catch (e) { }
    }


  }


  InitFormData(Ev) {

    if (this.modoPessoaOpen != "motorista") {
      if (this.pessoaId != null)
        Ev.Initialize(this.pessoaId);
      else
        Ev.Initialize(null);
    }
    else {
      console.log(this._motoristaPessoaId);
      Ev.Initialize(this._motoristaPessoaId);
    }
  }
}