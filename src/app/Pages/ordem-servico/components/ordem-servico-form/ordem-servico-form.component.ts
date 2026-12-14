import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { PlantaService } from 'src/app/Business/DataServices/PlantaService';
import { PessoaSearchModalComponent } from 'src/app/Pages/pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { ClienteSearchModalComponent } from 'src/app/Pages/cliente/components/cliente-search-modal/cliente-search-modal.component';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { TransportadorTntSearchModalComponent } from 'src/app/Pages/transportador-tnt/components/transportador-tnt-search-modal/transportador-tnt-search-modal.component';
import { formatDate } from '@angular/common';
import { EnderecoSelectorOrdemServicoComponent } from '../endereco-selector-ordem-servico/endereco-selector-ordem-servico.component';
import { OrdemServicoService } from 'src/app/Business/DataServices/OrdemServicoService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { PessoaSearchModalPlusComponent } from 'src/app/Pages/pessoa/components/pessoa-search-modal-plus/pessoa-search-modal-plus.component';
import { TransportadorTntSearchModalPlusComponent } from 'src/app/Pages/transportador-tnt/components/transportador-tnt-search-modal-plus/transportador-tnt-search-modal-plus.component';
import { EnderecoSelectorPedidosComponent } from 'src/app/Pages/pedido/components/endereco-selector-pedidos/endereco-selector-pedidos.component';
import { ListItemsPedidoComponent } from 'src/app/Pages/pedido/components/list-items-pedido/list-items-pedido.component';

const now = new Date();


@Component({
  selector: 'app-ordem-servico-form',
  templateUrl: './ordem-servico-form.component.html',
  providers: [PlantaService, GenericListService],

})
export class OrdemServicoFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('pessoaSearch') pessoaSearch: PessoaSearchModalPlusComponent;
  @ViewChild('transportadorSearch') transportadorSearch: TransportadorTntSearchModalPlusComponent;
  @ViewChild('emitenteSearch') emitenteSearch: PessoaSearchModalPlusComponent;
  @ViewChild('destinatarioSearch') destinatarioSearch: PessoaSearchModalPlusComponent;
  @ViewChild('enderecoColetaControl') enderecoColetaControl: EnderecoSelectorOrdemServicoComponent
  @ViewChild('enderecoServicoControl') enderecoServicoControl: EnderecoSelectorOrdemServicoComponent;

  @ViewChild('dropdownRegiaoOrigem') dropdownRegiaoOrigem: SeletorDropdownComponent;
  @ViewChild('dropdownRegiaoDestino') dropdownRegiaoDestino: SeletorDropdownComponent;
  @ViewChild('items') items: ListItemsPedidoComponent;
  @ViewChild('dropdownCodificacao') dropdownCodificacao: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  editmode = false;
  _remetenteNome = '';
  _destinatarioId = '';
  _destinatarioNome = '';
  _numerador = 0;
  _emitenteNome = '';
  _transportadorNome = '';
  zeroId = '00000000-0000-0000-0000-000000000000';

  _enderecoEmpty = {
    id: null,
    cep: '',
    tipoLogradouro: '',
    logradouro: '',
    complemento: '',
    numero: '',
    latitude: '',
    longitude: '',
  };
  enderecoColeta = this._enderecoEmpty;
  enderecoServico = this._enderecoEmpty;

  constructor(
    private fb: FormBuilder,
    private genericLists: GenericListService,
    private pedidoService: OrdemServicoService,
    private notifier: NotificationService,
    private pessoaService: PessoaService,
    private changer: ChangeDetectorRef
  ) { }

  @Input() model;

  ngOnInit(): void {
    if (this.form == null)
      this._get_newModel();
  }

  Initialize() {

    this.submitted = false;
    this._destinatarioId = null;
    this._destinatarioNome = '';
    this._emitenteNome = '';
    this._remetenteNome = '';
    this._transportadorNome = '';

    if (this.model && this.model.id != this.zeroId) {
      this.editmode = true;
      this._get_record(this.model.id)
    }
    else {
      this.editmode = false;
      this._get_newModel();
    }
  }

  createForm() {
    if (this.model && this.model.remetente) {
      this._remetenteNome = this.model.remetente.nome;
    }
    if (this.model && this.model.destinatario) {
      this._destinatarioNome = this.model.destinatario.nome;
      this._destinatarioId = this.model.destinatario.id;
    }

    if (this.model && this.model.transportadorNome) {
      this._transportadorNome = this.model.transportadorNome;
    }

    if (this.model && this.model.emitente) {
      this._emitenteNome = this.model.emitente.nome;
    }

    //this.GetNumerador();

    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          numero: [this.model.numero, [Validators.required]],
          serie: [this.model.serie, [Validators.required]],
          chave: [this.model.chave],
          codificacaoItemnId: [this.model.codificacaoItemId],
          codItemId: [this.model.codificacaoItemId],
          regiaoOrigem: [null, [Validators.required]],
          regiaoDestino: [null, [Validators.required]],
          emitenteId: [this.model.emitente ? this.model.emitente.id : null, [Validators.required]],
          remetenteId: [this.model.remetente ? this.model.remetente.id : null, [Validators.required]],
          transportadorId: [this.model.transportadorId ? this.model.transportadorId : null, [Validators.required]],
          destinatarioId: [this._destinatarioId ? this._destinatarioId : null, [Validators.required]],
          dataEntrada: [this.model.dataEntrada ?
            formatDate(this.model.dataEntrada, 'yyyy-MM-dd', 'en') : null, [Validators.required]],
          dataEmissao: [this.model.dataEntrada ?
            formatDate(this.model.dataEmissao, 'yyyy-MM-dd', 'en') : null, [Validators.required]],
          descricaoServico: [this.model.descricaoServico, [Validators.required]]
        }
      )
      console.log(this.form.value);
    try {
      this.model.dataEntrada = formatDate(this.model.dataEntrada, 'yyyy-MM-dd', 'en');
      this.model.dataEmissao = formatDate(this.model.dataEmissao, 'yyyy-MM-dd', 'en');

    }
    catch (e) { }

    this.changer.detectChanges();
    setTimeout(() => {
      this.enderecoColetaControl.dados = this.enderecoColeta;
      this.enderecoServicoControl.dados = this.enderecoServico;

      this.enderecoColetaControl.Initialize();
      this.enderecoServicoControl.Initialize();

    }, 1000);
    this.editmode = true;
    this.LoadSelects();
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    let dt = new Date();
    var ln = {
      id: '00000000-0000-0000-0000-000000000000',
      serie: '',
      chave: '',
      descricaoServico: '',
      remetente:{
        id:null,
        nome:null
      },
      destinatario:{
        id:null,
        nome:null
      },   
      emitente:{
        id:null,
        nome:null,
      },
      numero: this._numerador,
      dataEntrada: new Date(),
      dataEmissao: new Date(),
    } as any;
    this.enderecoColeta = this._enderecoEmpty;
    this.enderecoServico = this._enderecoEmpty;

    //inicializar o remetente com a empresa associada na filial seleionada no megamenu    
    let rem = localStorage.getItem('empresa-selecionada');//fiou o field empresa, mas o que vem é o pessoaId
    if (rem != null) {
      this.pessoaService.Load(rem).subscribe(px => {
        ln.remetente.id = px.id;
        this._remetenteNome = px.nome;        
        this.model = ln;        
        this.createForm();
      })
    }
    else {
      this.model = ln;
      this.createForm();
    }

  }

  docId = 0;
  _get_record(id) {
    this.pedidoService.Load(id).subscribe(p => {
      this.model = p;

      this.docId = p['documento1s'][0].documento.id;
      this.items.parentId - this.docId;
      this.items.Initialize(this.docId);

      if (p['documento1s'] != null) {
        if (p['documento1s'][0].enderecoColeta != null) {
          this.enderecoColeta = p['documento1s'][0].enderecoColeta;
        }
        if (p['documento1s'][0].enderecoServico != null) {
          this.enderecoServico = p['documento1s'][0].enderecoServico;
        }
      }


      this.createForm();

    })
    //this.createForm();
  }

  ResetForm() {
    this.model = null;
  }

  Back() {
    this.ResetForm();
    this.form.reset();
    this.enderecoColeta = this._enderecoEmpty;
    this.enderecoServico = this._enderecoEmpty;

    var res = {
      mode: 'back',
      result: '---'
    }
    this.OnCallBack.emit(res);
  }

  SaveEnd() {    
    if (this.enderecoColetaControl.Validar() == false) {
      this.notifier.openToast('Preencha o endereço de coleta!', "Endereço de Coleta!", "warning");
      return
    };
    if (this.enderecoServicoControl.Validar() == false) {
      this.notifier.openToast('Preencha o endereço de serviço!', "Endereço de Serviço!", "warning");
      return
    };

    let tid = this.form.controls['transportadorId'].value;
    if (!tid || tid == '00000000-0000-0000-0000-000000000000') {
      this.notifier.openToast('Preencha o campo de transpotador!', "Transportador!", "warning");
      return
    }



    var endColeta = this.enderecoColetaControl.GetValues();
    var endServico = this.enderecoServicoControl.GetValues();
    this.submitted = true;
    if (this.form.invalid) return;


    var vr = this.form.value;
    vr.enderecoColeta = endColeta;
    vr.enderecoServico = endServico;


    this.pedidoService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      //if (!this.model.id) {
      //  this.Back();
      //}      
      this._get_record(p.id);
    });
  }

  LoadSelects() {

      this.genericLists.GetTiposCodificacao().subscribe(px=>{
      var tmp = [];
      px.map(k => {
        tmp.push({ id: k.id, caption: k.descricao });
      })
      this.dropdownCodificacao.SetItems(tmp);
      if (this.model.codificacaoItemId){
        this.form.controls['codItemId'].setValue(this.model.codificacaoItemnId);
        this.dropdownCodificacao.SetValue(this.model.codificacaoItemId);
      }

    });

    this.genericLists.GetFreteRegiao().subscribe(px => {
      var tmp = [];
      px.map(k => {
        tmp.push({ id: k.id, caption: k.nome + ' - ' + k.tabelaFrete.descricao });
      })
      this.dropdownRegiaoOrigem.SetItems(tmp);
      this.dropdownRegiaoDestino.SetItems(tmp);

      if (this.model.documento1s) {
        var ini1 = this.model.documento1s[0].regiaoOrigem ? this.model.documento1s[0].regiaoOrigem : tmp[0].id;
        this.dropdownRegiaoOrigem.SetValue(ini1);
        this.form.controls["regiaoOrigem"].setValue(ini1);

        var ini2 = this.model.documento1s[0].regiaoDestino ? this.model.documento1s[0].regiaoDestino : tmp[0].id;
        this.dropdownRegiaoDestino.SetValue(ini2);
        this.form.controls["regiaoDestino"].setValue(ini2);
      }
    });
  }

  OpenSearchPessoa() {
    this.pessoaSearch.modoPessoaOpen = 'pessoa';
    this.pessoaSearch.open();
    this.pessoaSearch.FindData(this._remetenteNome);
  }
  OpenSearchTransportador() {
    this.transportadorSearch.pessoaId = this.form.controls['transportadorId'].value;
    this.transportadorSearch.modoPessoaOpen = 'transportador';
    this.transportadorSearch.open();
    this.transportadorSearch.FindData(this._transportadorNome);
  }
  OpenSearchEmitente() {
    this.emitenteSearch.pessoaId = this.form.controls['emitenteId'].value;
    this.emitenteSearch.open();
    this.emitenteSearch.FindData(this._emitenteNome);
  }

  OpenSearchCliente() {
    this.destinatarioSearch.pessoaId = this.form.controls['destinatarioId'].value;
    this.destinatarioSearch.modoPessoaOpen = 'pessoa';
    this.destinatarioSearch.open();
    this.destinatarioSearch.FindData(this._destinatarioNome);
  }

  ModalPessoaSelected(evt) {
    this.form.controls['remetenteId'].setValue(evt.id);
    this._remetenteNome = evt.nome;
  }
  ModalEmitenteSelected(evt) {
    this.form.controls['emitenteId'].setValue(evt.id);
    this._emitenteNome = evt.nome;
  }

  ModalTransportadorSelected(evt) {
    this.form.controls['transportadorId'].setValue(evt.id);
    this._transportadorNome = evt.nome;
  }

  ModalDestinatarioSelected(evt) {
    // this._destinatarioNome = evt.pessoa.nome;
    // //this.form.controls['destinatarioId'].setValue(evt.clienteWm.id);
    // console.log(evt);
    // this.form.controls['destinatarioId'].setValue(evt.pessoaId);

    this._destinatarioNome = evt.nome;
    //this.form.controls['destinatarioId'].setValue(evt.clienteWm.id);    
    this.form.controls['destinatarioId'].setValue(evt.id);
  }

  GetNumerador() {
    try {
      var fid = window.localStorage.getItem('filial-selecionada');
      this.genericLists.GetNumerador(fid, 5, this.model.serie).subscribe(px => {
        this._numerador = px;
        this.form.controls['numero'].setValue(this._numerador);
      })
    }
    catch (ex) {

    }
  }
  SetNumerador() {
    this.model.serie = this.form.controls['serie'].value;
    this.GetNumerador();
  }

  ChangeDropdown(evt, tipo) {
    if (tipo == 'regiaoOrigem') {
        this.form.controls['regiaoOrigem'].setValue(evt.id);
    }
    if (tipo == 'regiaoDestino') {
        this.form.controls['regiaoDestino'].setValue(evt.id);
    }
    if (tipo == 'codificacao') {
      this.form.controls['codItemId'].setValue(evt.id);
      this.model.codificacaoItemId=evt.id;

       if (this.model.id!='00000000-0000-0000-0000-000000000000'){        
        this.SaveEnd();
      }
    }
  }
}


