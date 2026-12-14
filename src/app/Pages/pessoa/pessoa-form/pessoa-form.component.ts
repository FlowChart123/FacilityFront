import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { formatDate } from '@angular/common';

import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { GenericValidator } from 'src/app/Business/Validators/CpfValidator';
import { PessoaEnderecosComponent } from '../components/pessoa-enderecos/pessoa-enderecos.component';
import { PessoaJuridicaComplementosComponent } from '../components/pessoa-juridica-complementos/pessoa-juridica-complementos.component';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { PessoaContatosComponent } from '../components/pessoa-contatos/pessoa-contatos.component';
import { TransportadorTntService } from 'src/app/Business/DataServices/TrnasportadorTntService';
import { TransportadorFormDadosComponent } from '../../transportador-tnt/components/transportador-form-dados/transportador-form-dados.component';
import { ClienteFormDadosComponent } from '../../cliente/components/cliente-form-dados/clinte-form-dados.component';
import { FormBaseComponent } from 'src/app/Components/form-base/form-base.component';
import { PessoaFisicaComplementosComponent } from '../components/pessoa-fisica-complementos/pessoa-fisica-complementos.component';
import { ClienteSheetOcorrenciasComponent } from '../../cliente/components/cliente-sheet-ocorrencias/cliente-sheet-ocorrencias.component';
import { ClienteTntService } from 'src/app/Business/DataServices/ClienteTntService';
import { TransportadorContaCorrenteComponent } from '../../transportador-tnt/components/transportador-conta-corrente/transportador-conta-corrente.component';
import { TransportadorContaService } from 'src/app/Business/DataServices/TrnasportadorContaService';


const now = new Date();

@Component({
  selector: 'app-pessoa-form',
  templateUrl: './pessoa-form.component.html',
  styleUrls: ['./pessoa-form.component.css'],
  providers: [PessoaService, GenericListService, FilialService, TransportadorTntService, ClienteTntService, TransportadorContaService],

})
export class PessoaFormComponent extends FormBaseComponent implements OnInit {

  @Input() ModoCadastro: string = 'pessoa';
  @Input() IsPopPup: boolean = false;

  @Output() init = new EventEmitter<any>();
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('formJuridica') formJuridica: PessoaJuridicaComplementosComponent;
  @ViewChild('listEnderecos') listEnderecos: PessoaEnderecosComponent;
  @ViewChild('pessoaContatos') pessoaContatos: PessoaContatosComponent;
  @ViewChild("dropdownFiliais") dropdownFiliais: SeletorDropdownComponent;
  @ViewChild("formTransportador") formTransportador: TransportadorFormDadosComponent;
  @ViewChild("transportadorContaCorrente") transportadorContaCorrente: TransportadorContaCorrenteComponent;

  @ViewChild("formCliente") formCliente: ClienteFormDadosComponent;
  @ViewChild("ocorrencias") ocorrencias: ClienteSheetOcorrenciasComponent;
  @ViewChild("dropdownPapelTomadorServico") dropdownPapelTomadorServico: SeletorDropdownComponent;
  @ViewChild("pessoaFisicaComplementosForm") pessoaFisicaComplementosForm: PessoaFisicaComplementosComponent;




  submitted = false;
  form: FormGroup;
  title = '';
  mode = 0;
  editMode = false;
  modelTransportador = null;
  inserting = false;
  clienteCodigoId = null;


  escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
  }
  replaceAll(str, find, replace) {
    return str.replace(new RegExp(this.escapeRegExp(find), 'g'), replace);
  }

  //sempre vai estar adicionando, pois só é chamado no insert!
  SetDocMode() {
    let t = '';
    try {
      t = this.form.controls['doc'].value; //este é o campo de pesquisa
    }
    catch (e) { }

    var tx = this.replaceAll(t, '.', '');
    var tx2 = this.replaceAll(tx, '/', '');
    var tx3 = this.replaceAll(tx2, '-', '');
    var tx4 = this.replaceAll(tx3, ' ', '');

    this.form.controls['doc'].setValue(tx4);
    t = tx4;

    if (t.length == 11) {      
      let vr = this.form.controls['doc'].value;

      if (!GenericValidator.cpfValido(vr)){        
          //this.ResetForm();
          this.form.controls['doc'].setErrors({'cpf':'CPF Inválido'});
          return;
      }
      
      this.principalsService.LoadByCpf(t).subscribe(px => {
        if (px == null) {
          this._get_newModel(1, t);
        }
        else {
          this._get_record(px.id);
        }
      }, err => {
        this._get_newModel(1, t);
      });
    }

    else if (t.length == 14) {

      if (this.ModoCadastro != 'pessoa' && this.ModoCadastro != 'cliente') {
        alert("Para adicionar um motorista, é necessário utilizar apenas CPF!")
        this.ResetForm();
        return;
      }

      let vr = this.form.controls['doc'].value;
      if (!GenericValidator.validCNPJ(vr)){                  
          this.form.controls['doc'].setErrors({'cnpj':'CNPJ Inválido'});
          return;
      }

      this.principalsService.LoadByCnpj(t).subscribe(px => {
        if (px == null) {
          this._get_newModel(2, t);
        }
        else {
          this._get_record(px.id);
        }
      }, err => {
        this._get_newModel(2, t);
      });

    }
    else {
      if (this.ModoCadastro != 'pessoa' && this.ModoCadastro != 'cliente') {
        alert("Para adicionar um motoridta, é necessário utilizar apenas CPF!")
        this.ResetForm();
        return;
      }
      this._get_newModel(3, t);
    }
  }

  ConfigureFormMode(tipoCadastro) {
    if (tipoCadastro == 1) {
      this.form.controls['pessoaJuridica'].disable();
      this.form.controls['pessoaFisica'].enable();
    }
    else if (tipoCadastro == 2) {
      this.form.controls['pessoaFisica'].disable();
      this.form.controls['pessoaJuridica'].enable();
    }
    else {
      this.form.controls['pessoaFisica'].disable();
      this.form.controls['pessoaJuridica'].disable();
    }
  }

  constructor(
    private principalsService: PessoaService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private genericLists: GenericListService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
    private filialService: FilialService,
    private tservice: TransportadorTntService,
    private clienteTntService: ClienteTntService,
    private tcService: TransportadorContaService

  ) {
    super();
  }

  ngAfterViewInit(): void {

  }

  model: any;
  elementId: any;

  ngOnInit(): void {
    this.init.emit(this);
  }

  InitializeCliente(obj: any) {
    if (obj != null) {
      let pessoaId = obj.pessoaId;
      let tenantId = obj.tenantId;
      this.Initialize(pessoaId);
    }
    else {
      this.Initialize(null);
    }
  }

  lastId = null;
  Initialize(id: any) {    
    this.lastId = id;
    this.submitted = false;
    this.mode = 0;

    if (this.ModoCadastro == 'motorista') {      
      if (id && id != 0 && id != '') {
        this.elementId = id;
        this.title = 'EDITAR PESSOA MOTORISTA';
        this.editMode = true;
        this._get_record(id)
      }
      else {
        this.title = 'ADICIONAR PESSOA MOTORISTA';
        this.editMode = false;
        this._get_newModel(1, '');
      }
    }
    let tenantId = localStorage.getItem('tenant-selecionada');
    if (this.ModoCadastro == 'cliente') {
      if (id && id != 0 && id != '') {
        this.elementId = id;
        this.title = 'EDITAR PESSOA CLIENTE';
        this.editMode = true;
        this._get_record(id);


        this.changer.detectChanges();
        this.clienteCodigoId = null;
        this.formCliente.Load(id, tenantId);


      }
      else {
        this.title = 'ADICIONAR PESSOA CLIENTE';
        this.editMode = false;
        this._get_newModel(1, '');
        this.formCliente.Insert(tenantId);
      }
    }

    else if (this.ModoCadastro == 'transportador') {
      if (id && id != 0 && id != '') {        
        this.elementId = id;
        this.title = 'EDITAR PESSOA TRANSPORTADOR';
        this.editMode = true;
        this._get_record(id)

        this.tservice.LoadByPessoaId(id).subscribe(px => {
          
          this.modelTransportador = px;
          setTimeout(() => {
            this.formTransportador.model = px;
            this.transportadorContaCorrente.SetModel(px);
          }, 500);
        })

      }
      else {
        this.title = 'ADICIONAR PESSOA TRANSPORTADOR';
        this.editMode = false;
        this._get_newModel(1, '');
      }
    }

    else if (this.ModoCadastro == 'proprietario') {
      if (id && id != 0 && id != '') {
        this.elementId = id;
        this.title = 'EDITAR PESSOA PROPRIETÁRIO';
        this.editMode = true;
        this._get_record(id)
      }
      else {
        this.title = 'ADICIONAR PESSOA PROPRIETÁRIO';
        this.editMode = false;
        this._get_newModel(1, '');
      }
    }

    else {
      if (id && id != 0 && id != '') {
        this.elementId = id;
        this.title = 'EDITAR PESSOA';
        this.editMode = true;
        this._get_record(id)
      }
      else {
        this.title = 'ADICIONAR PESSOA';
        this.editMode = false;
        this._get_newModel(0, '');
      }
    }
  }

  createForm() {
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          tipoPessoa: [this.model.tipoPessoa],
          doc: [this.model.doc ? this.model.doc : ''],
          nome: [this.model.nome, [Validators.required]],
          pessoaPapelTomadorPrestacaoServicoId: [this.model.pessoaPapelTomadorPrestacaoServicoId],
          pessoaDoc: [this.model.doc, [Validators.required]],
          pessoaFisica: this.fb.group({
            id: [this.model.pessoaFisica.id],
            cpf: [this.model.pessoaFisica.cpf, [Validators.required]],
            pessoaFisicaComplemento: this.fb.group(
              {
                id: [this.model.pessoaFisica.pessoaFisicaComplemento.id],
                rg: [this.model.pessoaFisica.pessoaFisicaComplemento.rg, []],
                rgEmissaoData: [formatDate(this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoData, 'yyyy-MM-dd', 'en')],
                rgEmissaoUf: [this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoUf],
                rgEmissaoMunicipio: [this.model.pessoaFisica.pessoaFisicaComplemento.rgEmissaoMunicipio],
                nascimentoData: [formatDate(this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoData, 'yyyy-MM-dd', 'en')],
                nascimentoUf: [this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoUf],
                nascimentoMunicipio: [this.model.pessoaFisica.pessoaFisicaComplemento.nascimentoMunicipio],
                nomePai: [this.model.pessoaFisica.pessoaFisicaComplemento.nomePai],
                nomeMae: [this.model.pessoaFisica.pessoaFisicaComplemento.nomeMae],
                cnh: [this.model.pessoaFisica.pessoaFisicaComplemento.cnh],
                cnhEmissao: [formatDate(this.model.pessoaFisica.pessoaFisicaComplemento.cnhEmissao, 'yyyy-MM-dd', 'en')],
                cnhValidade: [formatDate(this.model.pessoaFisica.pessoaFisicaComplemento.cnhValidade, 'yyyy-MM-dd', 'en')],
                cnhCategoria: [this.model.pessoaFisica.pessoaFisicaComplemento.cnhCategoria],
                cnhPrimeiraHabilitacao: [formatDate(this.model.pessoaFisica.pessoaFisicaComplemento.cnhPrimeiraHabilitacao, 'yyyy-MM-dd', 'en')],
                nacionalidade: [this.model.pessoaFisica.pessoaFisicaComplemento.nacionalidade]
              })
          }),
          pessoaJuridica: this.fb.group({
            id: [this.model.pessoaJuridica.id],
            cnpj: [this.model.pessoaJuridica.cnpj, [Validators.required]],
            inscricaoEstadual: [this.model.pessoaJuridica.inscricaoEstadual, [Validators.required]],
            inscricaoMunicipal: [this.model.pessoaJuridica.inscricaoMunicipal],
            fantasia: [this.model.pessoaJuridica.fantasia]
          })
        },
      )

    this.loadSelects();
    this.mode = this.model.tipoPessoa;
    this.ConfigureFormMode(this.model.tipoPessoa);
  }


  get f() {
    return this, this.form.controls;
  }

   getField(field) {
    return this.form.controls[field].value;
  }

  _get_newModel(_tipoPessoa, _doc) {
    this.inserting = true;
    this.model = {
      id: this.Guid.NewGuid(),
      nome: '',
      doc: _doc, //este é do campo de pesquisa quando aparece
      pessoaDoc: _doc, //esse monte de campo doc é devido à cadastro legado no sistema. PessoaDoc é o model certo
      tipoPessoa: _tipoPessoa,
      pessoaPapelTomadorPrestacaoServicoId: 1,
      pessoaFisica: {
        id: this.Guid.NewGuid(),
        cpf: _doc,
        pessoaFisicaComplemento:
        {
          id: this.Guid.NewGuid(),
          rg: '',
          rgEmissaoData: new Date(),
          rgEmissaoUf: '',
          rgEmissaoMunicipio: '',
          nascimentoData: new Date(),
          nascimentoUf: '',
          nascimentoMunicipio: '',
          nomePai: '',
          nomeMae: '',
          cnh: '',
          cnhEmissao: new Date(),
          cnhValidade: new Date(),
          cnhCategoria: '',
          cnhPrimeiraHabilitacao: new Date(),
          nacionalidade: ''
        }
      },
      pessoaJuridica: {
        id: this.Guid.NewGuid(),
        cnpj: _doc,
        inscricaoEstadual: '',
        inscricaoMunicipal: '',
        fantasia: ''
      }
    },
      this.mode = _tipoPessoa;
    this.createForm();
    this.editMode = false;
    setTimeout(() => {
      this.form.controls['doc'].setValue(_doc);
      this.form.controls['pessoaDoc'].setValue(_doc);
    }, 1000);
  }

  _get_record(id) {
    this.inserting = false;
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {      
      this.model = p;
      this.createForm();
    })
  }



  ResetForm() {
    this.mode = 0;
    this.form.reset();
  }


  SelectRecord(){    
    this.OnCallBack.emit(this.form.value);
  }
  Back() {
    if (this.ModoCadastro != 'pessoa') {
      this.OnCallBack.emit(null);
      return;
    }
    else {
      this.form = null;
      var res = {
        mode: 'back',
        result: '---'
      }
      this.OnCallBack.emit(res);
    }
  }

  ResolveCustomErrors() {
    //this.form.get('pessoaFisica').get('pessoaFisicaComplemento').get('rgEmissaoData')    
    return true;
  }

  objSave = null;
  TransportadorSaved(obj) {
    this.SaveEnd(this.objSave);
  }

  SaveEnd(vr) {
    try {
      let vc = this.transportadorContaCorrente.GetValues();
      this.tcService.InsertOrUpdate(vc).subscribe(v => {
        this.transportadorContaCorrente.SetId(v.id);
      });
    }
    catch (e) {

    }
if (this.form.invalid) return;


    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (this.inserting == true) {
        this._get_record(p.id);
        var res = {
          mode: 'save',
          result: 'success',
          pessoaId: p.id,
          pessoa: p
        }
        this.inserting = false;
      }



    }, err => {
      this.notifier.openToast(err.message, "Erro!", "error");
    });
  }

  OnSubmit() {
    //TODO 01 
    //ALIDAR COMPLEMENTO DEPOIS PESSOA FISICA DE FORMA QUE SE ER ERRO AVISE QUAL O ERRO
    this.submitted = true;
    let vr = this.form.value;
    if (this.ResolveCustomErrors() == false) return;



    //ENDEREÇAMENTO
    if (this.inserting == false) {
      try {
        let status_enderecos = this.listEnderecos.GetEnderecosStatus();
        let enderecos = status_enderecos.enderecos;
        if (status_enderecos.status == false) {
          this.notifier.openToast("Endereços contém erros!", "Atenção", "warning");
          return;
        }

        let ends = [];
        enderecos.forEach(p => {
          ends.push({
            enderecoTipoId: p.enderecoTipoId,
            endereco: p
          })
        });
        vr.pessoaEnderecos = ends;
      }
      catch (e) {
        this.notifier.openToast("Endereços contém erros!", "Atenção", "warning");
        return;
      }
    }

    //END ENDEREÇAMENTO


    // CONTATOS        
    let itemsContato = [];
    if (this.inserting == false) {
      if (this.pessoaContatos.form.invalid) {
        this.notifier.openToast("Contatos contém erros!", "Atenção", "warning");
        return;
      }
      else {
        itemsContato = this.pessoaContatos.form.value.items;
        let cont = 0;
        this.pessoaContatos.children.forEach(xp => {
          itemsContato[cont].pessoaTipoContatoId = xp.GetValue().id;
          cont++;
        });
      }
      vr.pessoaContatos = itemsContato;
    }
    // END CONTATOS




    if (this.ModoCadastro == "cliente") {
      vr.cliente = this.formCliente.GetFormValue();
      vr.cliente.id = this.Guid.NewGuid();
      vr.cliente.tenantId = localStorage.getItem('tenant-selecionada');
      vr.cliente.pessoaId = this.Guid.NewGuid();

      var tmpOcorrencias = {
        ocorrencias: (this.ocorrencias && this.ocorrencias.data) ? this.ocorrencias.data : []
      }
      this.clienteTntService.UpdateOcorrencias(tmpOcorrencias, this.clienteCodigoId).subscribe(px => {

      })
    }
    else {
      vr.cliente = null;
    }


    this.objSave = vr;
    if (this.ModoCadastro == 'transportador') {
      this.formTransportador.RaiseForm();
    }
    else {
      this.SaveEnd(vr);
    }

  }


  ChangeDropdown(a, b) {
    if (a == 'TomadorServicoId') {
      this.form['controls'].pessoaPapelTomadorPrestacaoServicoId.patchValue(b.id.toString());
    }
  }


  loadSelects() {

    let tmp = [];
    this.principalsService.ListTiposTomador().subscribe(p => {
      p.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });
      this.dropdownPapelTomadorServico.SetItems(tmp);
      this.dropdownPapelTomadorServico.SetValue(this.model.pessoaPapelTomadorPrestacaoServicoId);
    });


    if (this.ModoCadastro != 'pessoa') {
      setTimeout(() => {
        let tmp = [];

        this.filialService.ByCurrentUser().subscribe(p => {          
          console.log(p);
          p.forEach(px => {
            tmp.push({ id: px.filialId, caption: px.nomeFilial });
          })

          try {
          this.dropdownFiliais.SetItems(tmp);
          this.dropdownFiliais.SetValue(tmp[0].filialId);
          }
          catch(ex){}
        })


      }, 500);
    }
  }

  changeTab(ev) {
    if (ev == 1) {
      this.pessoaFisicaComplementosForm.LoadSelects();
    }
  }


  OnFormDataLoad(obj) {
    this.clienteCodigoId = obj.clienteCodigoId;
    setTimeout(() => {
      this.changer.detectChanges();
      if (this.clienteCodigoId != null && obj.id != null) {
        this.ocorrencias.Load(this.clienteCodigoId);
      }
    }, 500);

  }



  BackToList() {
    this.OnCallBack.emit(null);
  }


  Save() {
    this.OnSubmit();
  }

}


