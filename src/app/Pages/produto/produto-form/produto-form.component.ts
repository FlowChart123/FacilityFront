import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { ProdutoService } from 'src/app/Business/DataServices/ProdutoService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { Produto } from 'src/app/Business/Models/produto';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { CodigoBarraService } from 'src/app/Business/DataServices/CodigoBarraService';

const now = new Date();
@Component({
  selector: 'app-produto-form',
  templateUrl: './produto-form.component.html',
  providers: [ProdutoService, TenantService, GenericListService, CodigoBarraService],
})
export class ProdutoFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('pessoaSearch') pessoaSearch: PessoaSearchModalComponent;
  @Output() init = new EventEmitter<any>();
  inserting=false;


  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  @Input() IsPopPup = false;
  constructor(
    private principalsService: ProdutoService,
    private tenantService: TenantService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
    private codigoBarraService: CodigoBarraService,
  ) { }

  @Input() model;

  _pessoaNome = '';
  
  ngOnInit(): void {
    //this.LoadSelects();
    //this.Initialize();
    this.init.emit(this);
  }

  Initialize(id) {
    this.submitted = false;
    this.mode = 'zero';

    if (id) {
      this.title = 'TENANT';
      this.editMode = true;
      this.inserting=false;
      this._get_record(id)
    }
    else {
      this.title = 'TENANT';
      this.editMode = false;
      this.inserting=true;
      this._get_newModel();
    }
  }

  createForm() {

    if (this.model.pessoa) {
      this._pessoaNome = this.model.pessoa.nome;
    }
    else {
      this._pessoaNome = '';
    }

    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          pessoaId: [this.model.pessoaId, [Validators.required]],
          nome: [this.model.nome],
          codigo: [this.model.codigo, [Validators.required]],
          ncm: [this.model.ncm, [Validators.required]],          
          valorUnitario: [this.model.valorUnitario, [Validators.required]],
          dataCadastro: [this.model.dataCadastro],
          ativo: [this.model.ativo],
          descricao: [this.model.descricao, [Validators.required]],         
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }


  ModalSelected(evt) {

    this.form.controls['pessoaId'].setValue(evt.id);      
    this._pessoaNome = evt.nome;
  }

  OpenSearchPessoa() {
    this.pessoaSearch.open();
  }


  VerificarCodigo() {
    var codigo = this.form.controls['codigo'].value;
    this.principalsService.LoadCodigo(codigo).subscribe(p => {
      if (p != null) {
        this._get_record(p.id);
      }
      else {
        this._get_newModel(codigo);
      }
    });
    //OWY-2H82
  }


  SetupDropdowns() {

  }
  _get_newModel(initCodigo = '') {

    let dt = new Date();
    var ln = {
      codigo: initCodigo,
      id: null,
      pessoaId: null,
      nome: '',
      descricao: '',
      produtoTnt: {
        descricao: '',
        saldo: '',
        ncm: '',
        valorUnitario: '',
        shelfLife: '',
        solicitarValidade: '',
        solicitarLote: '',
        metodoMovimentacao: '',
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
      console.log(p);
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
    console.log(this.form);
    if (this.form.invalid) return;
    var vr = this.form.value;
    vr.tenantId = this.model.tenantId;
    
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
    },o=>{});

  }

  LoadSelects() {

  }

  ChangeDropdown(tipo, evt) {

  }

  VerificarCodigoBarras() {
    var vr = this.form.controls['codigoBarras'].value;
    this.codigoBarraService.LoadByValue(vr).subscribe(px => {
      if (px == null) {
        alert('Codigo de barras não localizado!');
        this.form.controls['codigoBarras'].setValue(null);
        this.form.controls['codigoBarraId'].setValue(null);
      }
      else {
        let o = px as any;        
        this.form.controls['codigoBarras'].setValue(vr);
        this.form.controls['codigoBarraId'].setValue(o.id);
      }
    })
  }

  SelectRecord(){
    this.OnCallBack.emit(this.model);
  }

}


