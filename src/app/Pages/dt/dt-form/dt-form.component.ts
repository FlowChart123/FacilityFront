import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { Produto } from 'src/app/Business/Models/produto';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { Dt } from 'src/app/Business/Models/dt';
import { DtService } from 'src/app/Business/DataServices/DtService';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { formatDate } from '@angular/common';
import { MotoristaSearchModalPlusComponent } from '../../motorista/components/motorista-search-modal-plus/motorista-search-modal-plus.component';
import { VeiculoService } from 'src/app/Business/DataServices/VeiculoService';
import { MotoristaService } from 'src/app/Business/DataServices/MotoristaService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { VeiculoTntService } from 'src/app/Business/DataServices/VeiculoTntService';
import { TransportadorTntSearchModalPlusComponent } from '../../transportador-tnt/components/transportador-tnt-search-modal-plus/transportador-tnt-search-modal-plus.component';
import { ThemeService } from 'ng2-charts';
import { VeiculoTntSearchModalPlusComponent } from '../../veiculo-tnt/components/veiculo-tnt-search-modal-plus/veiculo-tnt-search-modal-plus.component';
import { DtDocumentosModalComponent } from '../components/dt-documentos-modal/dt-documentos-modal.component';
import { DtDocumentosListComponent } from '../components/dt-documentos-list/dt-documentos-list.component';
import { MDfeListComponent } from '../components/MDFe/mdfe-ist/mdfe-list.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { DTContaListComponent } from '../components/ContaCorrente/dt-conta-list/dt-conta-list.component';

const now = new Date();

@Component({
  selector: 'app-dt-form',
  templateUrl: './dt-form.component.html',
  styleUrls: ['dt-form.css'],
  providers: [DtService, GenericListService],
})
export class DtFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('pessoaSearch') pessoaSearch: PessoaSearchModalComponent;
  @ViewChild('motoristaSearch') motoristaSearch: MotoristaSearchModalPlusComponent;
  @ViewChild('transportadorSearch') transportadorSearch: TransportadorTntSearchModalPlusComponent;
  @ViewChild('veiculoTntSearch') veiculoTntSearch: VeiculoTntSearchModalPlusComponent;
  // @ViewChild('modalDocumentos') modalDocumentos: DtDocumentosModalComponent;
  @ViewChild('ListDocumentos') ListDocumentos: DtDocumentosListComponent;
  @ViewChild('ListMDfe') ListMDfe: MDfeListComponent;
  @ViewChild('ListContas') ListContas: DTContaListComponent;
  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  _motoristaNome = '';
  _transportadorNome = '';
  _filiais: any[];
  _filiaisDestino: any[];
  _seguradoras: any[];
  _dtStatus: any[] = [
  ];

  _romaneioTipos = [];


  _dtTipoContrato: any[] = [
  ];

  _dtTipo: any[] = [
  ];

  constructor(
    private principalsService: DtService,
    private tenantService: TenantService,
    private genericList: GenericListService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
    private filialService: FilialService,
    private veiculoTntService: VeiculoTntService,
    private motoristaService: MotoristaService,
    private pessoaServie: PessoaService,
  ) { }

  @Input() model;

  ngOnInit(): void {
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';

    if (this.model && this.model.id && this.model.id != '00000000-0000-0000-0000-000000000000') {
      this.title = 'DT';
      this.editMode = true;
      this._get_record(this.model.id);
    } else {
      this.title = 'DT';
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {

    let dt = formatDate(this.model && this.model.dataEmissao, 'yyyy-MM-dd', 'en');
    let dtInicio = formatDate(this.model && this.model.dataInicioViagem, 'yyyy-MM-dd', 'en');
    let dtFinal = formatDate(this.model && this.model.dataFinalViagem, 'yyyy-MM-dd', 'en');
    let dtAverbacao = formatDate(this.model && this.model.averbacaoData, 'yyyy-MM-dd', 'en');

    this.form = this.fb.group({
      id: [this.model.id],
      numero: [this.model.numero || '0000', Validators.required],
      veiculoTracaoId: [this.model.veiculoTracaoId],
      veiculoReboqueId: [this.model.veiculoReboqueId],
      veiculoDollyId: [this.model.veiculoReboqueId],
      veiculoReboqueSemiId: [this.model.veiculoReboqueSemiId],
      placaTracao: [this.model.placaTracao, Validators.required],
      placaDolly: [this.model.placaDolly, Validators.required],
      placaReboque: [this.model.placaReboque],
      placaReboqueSemi: [this.model.placaReboqueSemi],
      dtStatusId: [this.model.dtStatusId, Validators.required],
      dtTipoContratoId: [this.model.dtTipoContratoId, Validators.required],
      dtTipoId: [this.model.dtTipoId, Validators.required],
      motoristaId: [this.model.motoristaId, Validators.required],
      transportadorId: [this.model.transportadorId, Validators.required],
      dataEmissao: [dt, Validators.required],
      dataInicioViagem: [dtInicio],
      dataFinalViagem: [dtFinal],
      averbacaoData: [dtAverbacao],
      averbacao: [this.model.averbacao],
      tenantId: ['00000000-0000-0000-0000-000000000000'],
      seguradoraId: [this.model.seguradoraId],
      dataCadastro: [this.model.dataCadastro],
      ativo: [this.model.ativo],
      idOld: [this.model.idOld],
      romaneioTipoId: [this.model.romaneioTipoId],
      observacao: [this.model.observacao],
      filialDestinoId: [this.model.filialDestinoId],
      lacres: [this.model.lacres],
    });

    if (this.model.id == '00000000-0000-0000-0000-000000000000') {
      let f = window.localStorage.getItem('filial-selecionada');
      this.genericList.GetNumerador(f, 8, 1).subscribe(px => {
        this.form.controls['numero'].setValue(px);
      })
    }



    this._motoristaNome = this.model.nomeMotorista;
    this._transportadorNome = this.model.nomeTransportador;
    this.LoadSelects();
    this.ListDocumentos.clear();
  }

  get f() {
    return this.form.controls;
  }

  _get_newModel() {
    let dt = new Date();
    var ln = {
      id: '00000000-0000-0000-0000-000000000000',
      tenantId: '00000000-0000-0000-0000-000000000000',
      DtStatusId: 0,
      dtTipoContratoId: 0,
      dtTipoId: 0,
      seguradoraId: '00000000-0000-0000-0000-000000000000',
      dataCadastro: new Date(),
      ativo: true,
      idOld: 0,

      filialId: 0,
      descricao: '',
      placaTracao: '',
      placaReboque: '',
      placaReboqueSemi: '',
      motoristaId: null,
      transportadorId: null,
      dataEmissao: new Date(),
      dataInicioViagem: new Date(),
      dataFinalViagem: new Date(),
      averbacaoData: new Date(),
      veiculoTracaoId: null,
      veiculoReboqueId: null,
      veiculoReboqueSemiId: null,
    } as any;
    this.model = ln;


    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;
      this.createForm();
    });


    this.ListMDfe.open(id, this.model);
    //'A92C91F1-13D3-478E-8593-4A8AD15D7C89'
    this.ListContas.open(id, this.model);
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
    };
    this.OnCallBack.emit(res);
  }

  SaveEnd() {
    this.submitted = true;

    if (this.form.invalid) return;
    var vr = this.form.value;


    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (this.model.id == '00000000-0000-0000-0000-000000000000') {
        this.model = p;
        this.Initialize();
      }
    });
  }

  LoadSelects() {
    this.filialService
      .LoadByEmpresaId(localStorage.getItem("tenant-selecionada"))
      .subscribe((f) => {
        this._filiais = f;
      });


    this.genericList.GetSeguradoras().subscribe(p => {
      this._seguradoras = p;
      if (this.model.seguradoraId) {
        setTimeout(() => {
          this.form.controls['seguradoraId'].setValue(this.model.seguradoraId);
        }, 200);
      }
      else {
        if (p && p.length > 0) {
          this.form.controls['seguradoraId'].setValue(p[0].id);
        }
      }
    });

    let t = localStorage.getItem('tenant-selecionada');
    this.filialService.GetByTenantId(t).subscribe(p => {
      this._filiaisDestino = p;
      if (this.model.filialDestinoId) {
        setTimeout(() => {
          this.form.controls['filialDestinoId'].setValue(this.model.filialDestinoId);
        }, 200);
      }
      else {
        if (p && p.length > 0) {
          this.form.controls['filialDestinoId'].setValue(p[0].id);
        }
      }
    });

    this.genericList.GetTipoContratos().subscribe(p => {
      var tmp = [];
      p.map(px => {
        tmp.push({ id: px.id, caption: px.descricao })
      });
      this._dtTipoContrato = p;
      if (this.model.dtTipoContratoId) {
        setTimeout(() => {
          this.form.controls['dtTipoContratoId'].setValue(this.model.dtTipoContratoId);
        }, 200);
      }
      else {
        if (p && p.length > 0) {
          this.form.controls['dtTipoContratoId'].setValue(p[0].id);
        }
      }
    })



    this.genericList.GetDtStatus().subscribe(p => {
      var tmp = [];
      p.map(px => {
        tmp.push({ id: px.id, caption: px.descricao })
      });
      this._dtStatus = p;
      if (this.model.dtStatusId) {
        setTimeout(() => {
          this.form.controls['dtStatusId'].setValue(this.model.dtStatusId);
        }, 200);
      }
      else {
        if (p && p.length > 0) {
          this.form.controls['dtStatusId'].setValue(p[0].id);
        }
      }
    })

    this.genericList.GetDtTipos().subscribe(p => {
      var tmp = [];
      p.map(px => {
        tmp.push({ id: px.id, caption: px.descricao })
      });
      this._dtTipo = p;
      if (this.model.dtTipoId) {
        if (p && p.length > 0) {
          setTimeout(() => {
            this.form.controls['dtTipoId'].setValue(this.model.dtTipoId);
          }, 200);
        }
      }
      else {
        this.form.controls['dtTipoId'].setValue(p[0].id);
      }
    })

    this.genericList.GetRomaneioTipos().subscribe(p => {
      var tmp = [];
      p.map(px => {
        tmp.push({ id: px.id, caption: px.descricao })
      });

      this._romaneioTipos = p;
      if (this.model.romaneioTipoId) {
        if (p && p.length > 0) {
          setTimeout(() => {
            this.form.controls['romaneioTipoId'].setValue(this.model.romaneioTipoId);
          }, 200);
        }
      }
      else {
        this.form.controls['romaneioTipoId'].setValue(p[0].id);
      }
    })


  }

  ModalSelected(evt, qual) {
    if (qual == 'motorista') {
      this.form.controls['motoristaId'].setValue(evt.id);
      this._motoristaNome = evt.nome;
    }
    if (qual == 'transportador') {
      this.form.controls['transportadorId'].setValue(evt.id);
      this._transportadorNome = evt.nome;
    }
    if (qual == 'veiculo-tnt') {
      if (this.lastMode == 'tracao') {
        this.form.controls['motoristaId'].setValue(evt.motoristaId);
        this._motoristaNome = evt.motorista.pessoa.nome;

        this.form.controls['transportadorId'].setValue(evt.transportadorId);
        this._transportadorNome = evt.transportador.transportador.idNavigation.nome;
        this.form.controls['placaTracao'].setValue(evt.veiculo.placa);

        this.form.controls['veiculoTracaoId'].setValue(evt.id);
      }
      else if (this.lastMode == 'reboque') {
        this.form.controls['placaReboque'].setValue(evt.veiculo.placa);
        this.form.controls['veiculoReboqueId'].setValue(evt.id);
      }
      else if (this.lastMode == 'reboquesemi') {
        this.form.controls['placaReboqueSemi'].setValue(evt.veiculo.placa);
        this.form.controls['veiculoReboqueSemiId'].setValue(evt.id);
      }
      else if (this.lastMode == 'dolly') {
        this.form.controls['placaDolly'].setValue(evt.veiculo.placa);
        this.form.controls['veiculoDollyId'].setValue(evt.id);
      }

    }
  }

  SearchPlacaTracao() {
    let placat = this.form.controls['placaTracao'].value;
    this.veiculoTntService.LoadPlaca(placat).subscribe(px => {
      if (px != null && px.motorista != null) {
        try {
          this._motoristaNome = px.motorista.pessoa.nome;
          this.form.controls['motoristaId'].setValue(px.motoristaId);
        }
        catch (e) {

        }

        try {
          this._transportadorNome = px.transportador.transportador.idNavigation.nome;
          this.form.controls['transportadorId'].setValue(px.transportador.id);
        }
        catch (e) {

        }
      }
      else {
        this.veiculoTntSearch.open();
      }
    })
  }

  SearchPlacaReboqueSemi() {
    this.lastMode = 'reboquesemi';
    this.veiculoTntSearch.open();
  }
  SearchPlacaReboque() {
    this.lastMode = 'reboque';
    this.veiculoTntSearch.open();
  }
  SearchPlacaDolly() {
    this.lastMode = 'dolly';
    this.veiculoTntSearch.open();
  }

  OpenSearchMotorista() {
    this.motoristaSearch.pessoaId = this.form.controls['motoristaId'].value;
    this.motoristaSearch.open();
  }


  OpenSearchTransportador() {
    this.transportadorSearch.pessoaId = this.form.controls['transportadorId'].value;
    this.transportadorSearch.open();
  }

  ChangeDropdown(tipo, evt) {

  }

  lastMode = '';
  OpenVeiculoModal(mode) {
    this.lastMode = mode;

    this.veiculoTntSearch.open();
    let placaTracao = this.form.controls['placaTracao'].value;
    if (placaTracao) {
      this.veiculoTntSearch.FindPlaca(placaTracao);
    }

  }

  deleteId = null;
  _delete(item) {
    this.deleteId = item.id;
    this.deleteModal.open();
  }

  ConfirmDelete() {
    this.principalsService.DeleteBucket(this.deleteId).subscribe(px => {
      this.Initialize();
    });
  }

  OnChangeFilialDestino(r, id) {
    r.filialDestinoId = id.target.value;
    this.OnChangeRomaneio();
  }
  OnChangeRomaneio() {
    this.model.buckets.map(p => {
      p.saveMode = 2;
    });
    var tmp = {
      entity: this.form.value,
      romaneios: this.model.buckets
    };
    this.principalsService.SaveBucket(tmp).subscribe(px => {
      this.Initialize();
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
    });

  }

  OnChangeTipo(r, id) {
    r.romaneioTipoId = id.target.value;
    this.OnChangeRomaneio();
  }
  AddRomaneio() {

    this.model.buckets.map(p => {
      p.saveMode = 2;
    });

    this.model.buckets.push({
      romaneioTipoId: this._romaneioTipos[0].id,
      observacao: '',
      saveMode: 1,
      Id: '00000000-0000-0000-0000-000000000000'
    })

    var tmp = {
      entity: this.form.value,
      romaneios: this.model.buckets
    };


    this.principalsService.SaveBucket(tmp).subscribe(px => {
      this.Initialize();
    });

  }

  getSel(a, b) {
    if (a.romaneioTipoId == b) return true;
    else return false;
  }
  getSelFD(a, b) {
    if (a.filialDestinoId == b) return true;
    else return false;
  }

  OpenModalDocumentos(romaneio) {
    this.ListDocumentos.open(this.model.id, romaneio);
  }

  UpdateList() {
    this.Initialize();
  }
} 