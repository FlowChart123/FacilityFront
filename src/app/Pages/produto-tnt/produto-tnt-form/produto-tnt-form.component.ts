import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { ClienteSearchModalComponent } from '../../cliente/components/cliente-search-modal/cliente-search-modal.component';
import { CodigoBarraService } from 'src/app/Business/DataServices/CodigoBarraService';
import { ProdutoTntService } from 'src/app/Business/DataServices/ProdutoTntService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';

const now = new Date();
@Component({
  selector: 'app-produto-tnt-form',
  templateUrl: './produto-tnt-form.component.html',
  providers: [ProdutoTntService, TenantService, GenericListService, CodigoBarraService],
})
export class ProdutoTntFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('pessoaSearch') pessoaSearch: PessoaSearchModalComponent;
  @ViewChild('clienteSearch') clienteSearch: ClienteSearchModalComponent;
  @ViewChild('dropownMetodo') dropownMetodo: SeletorDropdownComponent;


  @Input() IsPopPup = false;
  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  @Output() init = new EventEmitter<any>();
  inserting=false;

  constructor(
    private principalsService: ProdutoTntService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private codigoBarraService: CodigoBarraService,
  ) { }

  @Input() model;

  _pessoaNome = '';
  _clienteNome = '';
  _clienteId = null;

  ngOnInit(): void {
    this.init.emit(this);
  }

  public Initialize(id) {
    this.submitted = false;
    this.mode = 'zero';    

    
    
      if (id) {              
        this.editMode = true;
        this.inserting=false;
        this._get_record(id)
      }
      else {
        this.editMode = false;
        this.inserting=true;
        this._get_zeroModel();
      }
    
  }

  createForm() {


    //PRODUTO (DBO):
    if (this.model && this.model.produto && this.model.produto.pessoa) this._pessoaNome = this.model.produto.pessoa.nome;

    //PRODUTO TNT
    if (this.model && this.model.clienteWms) {
      let cli = this.model.clienteWms;
      this._clienteId = cli.id;
      if (cli.idNavigation && cli.idNavigation.pessoa) this._clienteNome = cli.idNavigation.pessoa.nome;
    }
    this.form = this.fb.group
      (
        {
          //PRODUTO DBO:
          id: [this.model.produto ? this.model.produto.id : null],
          pessoaId: [this.model.produto ? this.model.produto.pessoaId : null, []],//Validators.required
          descricao: [this.model.produto ? this.model.produto.descricao : ''],
          codigo: [this.model.produto ? this.model.produto.codigo : '', [Validators.required]],
          //PRODUTO TNT:
          produtoTnt: this.fb.group({
            id: [this.model.id],
            descricao: [this.model.descricao ? this.model.descricao : null],
            saldo: [this.model.saldo, []],
            clienteId: [this._clienteId, [Validators.required]],
            ncm: [this.model.ncm, []],
            valorUnitario: [this.model.valorUnitario, []],
            shelfLife: [this.model.shelfLife, []],
            solicitarValidade: [this.model.solicitarValidade, []],
            solicitarLote: [this.model.solicitarLote, []],
            metodoMovimentacao: [this.model.metodoMovimentacao, []],
          })
        }
      )
    this.LoadSelects();

  }

  get f() {
    return this, this.form.controls;
  }


  ModalPessoaSelected(evt) {
    this.form.controls['pessoaId'].setValue(evt.id);
    this._pessoaNome = evt.nome;
  }

  ModalClienteSelected(evt) {
    this._clienteId = evt.clienteWm.id;
    this._clienteNome = evt.pessoa.nome;
    this.form.controls['produtoTnt'].get('clienteId').setValue(evt.clienteWm.id);
  }



  OpenSearchPessoa() {
    this.pessoaSearch.open();
  }
  OpenSearchCliente() {
    this.clienteSearch.open();
  }


  VerificarCodigo() {
    var codigo = this.form.controls['codigo'].value;
    this.principalsService.LoadCodigo(codigo).subscribe(p => {
      let tx = p as any;
      if (tx.id != '00000000-0000-0000-0000-000000000000') {
        this._get_record(p.id);
      }
      else {
        this._get_newModel(tx.produto);
        // alert('Código não localizado!');
        // this.form.controls["codigo"].setValue(null);        
      }
    });
  }

  SelectRecord(){
    this.OnCallBack.emit(this.model);
  }
  SetupDropdowns() {

  }

  //  //PRODUTO DBO:
  //         id: [this.model.produto.id],
  //         pessoaId: [this.model.produto.pessoaId, [Validators.required]],
  //         descricao: [this.model.produto.descricao],
  //         codigo: [this.model.produto.codigo, [Validators.required]],
  //         //PRODUTO TNT:
  //         produtoTnt: this.fb.group({
  //           id:[this.model.id],
  //           descricao: [this.model.descricao ? this.model.descricao:null , [Validators.required]],
  //           saldo: [this.model.saldo, []],
  //           clienteId: [this._clienteId],
  //           ncm: [this.model.ncm, []],
  //           valorUnitario: [this.model.valorUnitario, []],
  //           shelfLife: [this.model.shelfLife, []],
  //           solicitarValidade: [this.model.solicitarValidade, []],
  //           solicitarLote: [this.model.solicitarLote, []],
  //           metodoMovimentacao: [this.model.metodoMovimentacao, []],
  //         })

  _get_zeroModel() {
    var ln = {
      id: null,
      descricao: '',
      clienteId: null,
      saldo: '',
      ncm: '',
      valorUnitario: '',
      shelfLife: '',
      solicitarValidade: '',
      solicitarLote: '',
      metodoMovimentacao: '',
      produto: {
        codigo: null,
        id: null,
        pessoaId: null,
        descricao: null,
      }
    };
    this.model = ln;
    this.createForm();
  }
  _get_newModel(prod) {

    this._clienteId = null;
    this._clienteNome = null;
    this._pessoaNome = null;

    if (prod && prod.pessoa) {
      this._pessoaNome = prod.pessoa.nome;
      this.form.controls['pessoaId'].setValue(prod.pessoa.id)
    }



    let dt = new Date();
    var ln = {
      id: '00000000-0000-0000-0000-000000000000',
      descricao: '',
      clienteId: null,
      saldo: '',
      ncm: '',
      valorUnitario: '',
      shelfLife: '',
      solicitarValidade: false,
      solicitarLote: false,
      metodoMovimentacao: '',
      produto: {
        codigo: this.form.controls['codigo'].value,
        id: prod ? prod.id : '00000000-0000-0000-0000-000000000000',
        pessoaId: prod ? prod.pessoaId : null,
        descricao: prod ? prod.descricao : '',
      }
    };
    this.model = ln;
    try {
      this.SetupDropdowns();
    }
    catch (e) { }
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe(p => {            
      this.model = p;
      this.createForm();
      this.SetupDropdowns();
    })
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
    var vr = this.form.value;


    let dbo = vr;
    let tnt = vr.produtoTnt;
    delete vr.produtoTnt;
    tnt.descricao = dbo.descricao;
    if (this.form.invalid) return;
    if (this._clienteId == null) return;

    var tmp = {
      produtoDbo: dbo,
      produtoTnt: tnt,
      id: this.model.id
    };
    tmp.produtoTnt.metodoMovimentacao = this.dropownMetodo.GetValue().id;


    this.principalsService.InsertOrUpdate(tmp).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.model = p;
      this.createForm();
      this.OnCallBack.emit(p);
    }, o => { });


    //Enviar o form de produto (dbo) com o form do (tnt)
    //atuaizar ambos no backend, e caso for registro novo, criar as tabelas em cascata
    // Vai tb atualizar a descrição do tnt igual ao que foi informado no dbo.


    // vr.tenantId = this.model.tenantId;
    // vr.clienteId=this._clienteId;
    // vr.produtoTnt.clienteId = this._clienteId;



  }

  LoadSelects() {
    setTimeout(() => {
      var tmp = [
        { id: 'FIFO', caption: 'FIFO' },
        { id: 'FEPO', caption: 'FEPO' },
        { id: 'LOTE', caption: 'LOTE' },
      ]
      try {
      this.dropownMetodo.SetItems(tmp);
      if (this.model && this.model.metodoMovimentacao) {
        this.dropownMetodo.SetValue(this.model.metodoMovimentacao);
      }
      else {
        this.dropownMetodo.SetValue('FIFO');
      }
    }
    catch(e){}

    }, 1000);
  }
  
  changeMetodo(ev) {
    this.model.produtoTnt.metodoMovimentacao = ev.id;

  }
  ChangeDropdown(tipo, evt) {

  }

}


