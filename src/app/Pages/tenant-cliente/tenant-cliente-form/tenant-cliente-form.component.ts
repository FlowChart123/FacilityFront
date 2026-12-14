import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { FilialLastmileService } from 'src/app/Business/DataServices/FilialLastmileService';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { GenericValidator } from 'src/app/Business/Validators/CpfValidator';
import { DocumentosService } from 'src/app/Business/DataServices/DocumentosService';
import { TenantClienteService } from 'src/app/Business/DataServices/TenantClienteService';
import { EnderecoSelectorTenantClienteComponent } from '../components/endereco-selector-tenant-cliente/endereco-selector-tenant-cliente.component';


const now = new Date();

@Component({
  selector: 'app-tenant-cliente-form',
  templateUrl: './tenant-cliente-form.component.html',
  providers: [FilialLastmileService, GenericListService, TenantService,],

})
export class TenantClienteFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild("dropdownRntc") dropdownRntc: SeletorDropdownComponent;
  @ViewChild("pessoaSearch") pessoaSearch: PessoaSearchModalComponent;
  @ViewChild("endereco") endereco: EnderecoSelectorTenantClienteComponent

  _pessoaNome = '';

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  loading = false;
  tiposRntc = [];



  constructor(
    private principalsService: FilialLastmileService,
    private genericService: GenericListService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private docService: DocumentosService,
    private tenantClienteService: TenantClienteService,
  ) { }

  ngAfterViewInit(): void {

  }

  @Input() model;

  ngOnInit(): void {

  }

  Initialize() {
    this.submitted = false;
    this.mode = 'zero';
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = 'TENANT - CLIENTE';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'TENANT - CLIENTE';
      this.editMode = false;
      this._get_newModel();
    }



  }


  Edit(m){
  let editModel = {
      id: m.pessoaId,
      tipoRntc: m.tipoRntrcId,
      doc: m.cnpj,
      rntc: m.rntrc,
      email: m.email,
      empresa: m.nomeEmpresa,
      nome: '',
      endereco: '',
      municipio: '',
      numero: '',
    }    
    this.model=editModel;
    this.Initialize();  
  }

  createForm() {


    let fi = localStorage.getItem('filial-selecionada');
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          tipoRntc: [this.model.tipoRntc],
          doc: [this.model.doc, [Validators.required]],
          rntc: [this.model.rntc, [Validators.required]],
          email: [this.model.email, [Validators.required]],
          empresa: [this.model.empresa, [Validators.required]],
          nome: [''],
          endereco: [this.model.endereco],
          municipio: [this.model.municipio],
          numero: [this.model.numero],
        }
      )
    this.LoadSelects();

  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id: null,
      doc: null,
      tipoRntc: null,
      rntc: null,
      email: null,
      empresa: null,
      nome: null,
      endereco: null,
      municipio: null,
      numero: null,
    };

    this.model = ln;
    this.createForm();
  }


  escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
  }
  replaceAll(str, find, replace) {
    return str.replace(new RegExp(this.escapeRegExp(find), 'g'), replace);
  }

  OnDocChange() {

    let t = this.form.controls['doc'].value;

    var tx = this.replaceAll(t, '.', '');
    var tx2 = this.replaceAll(tx, '/', '');
    var tx3 = this.replaceAll(tx2, '-', '');
    var tx4 = this.replaceAll(tx3, ' ', '');


    let vr = tx4;

    // vr='07526557011659';
    //console.log('CPF VALIDO:',GenericValidator.cpfValido2(vr));
    if (GenericValidator.validCNPJ(vr) == true) {
      this.tenantClienteService.ConsultarCnpj(vr).subscribe(px => {
        console.log('DADOS DO CNPJ: ', px);
      })
      this.tenantClienteService.ConsultarDadosEmpresa(vr).subscribe(px => {
        console.log('DADOS DA EMPRESA: ', px);
        this.form.controls['empresa'].setValue(px.company.name);
        this.form.controls['nome'].setValue(px.company.members[0].person.name);
        this.form.controls['endereco'].setValue(px.address.street);
        this.form.controls['municipio'].setValue(px.address.city);
        this.form.controls['numero'].setValue(px.address.number);
        this.form.controls['email'].setValue(px.emails[0].address);
      })
    }
    else {
      this.notifier.openToast('Apenas CNPJ são válidos!', "ATENÇÃO!", "warning");
    }
  }

  _get_record(id) {
    // this.editMode = true;
    // this.principalsService.Load(id).subscribe(p => {
    //   this.model = p;
    //   this.createForm();
    // })    
    this.createForm();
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

    var vr = this.form.value;
    vr.municipioId = null;
    vr.estadoId = null;
    vr.bairroId = null;

    if (this.dropdownRntc.GetValue() == null) {
      this.dropdownRntc.AvoidValue(null, "Selecione o tipo de rntc");
      //this.notifier.openToast('Selecione o tipo de rntc!', "ATENÇÃO!", "warning");
      return;
    }
    if (this.form.invalid) return;

    var updater = new Promise((resolve, reject) => {
      if (this.model.id){
        //edicao
      }

      var ende=this.endereco.GetValues();
      vr.endereco=ende;

      this.tenantClienteService.InsertOrUpdate(vr).subscribe(p => {
        resolve(true);
      });

    });

    updater.then(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      this.Back();
    })
  }


  GetEndereco() {
    if (this.model.id != null) {
      //o id retornado na model é da pessoaId
      this.tenantClienteService.ConsultarEnderecos(this.model.id).subscribe(px => {        
        console.log("ENDEREÇOS:", px);        
        let ende=px[0].endereco;

        let tmp = {
          id:ende.id,
          cep: ende.cep,
          tipo: ende.tipo,
          logradouro: ende.logradouro,
          numero: ende.numero,
          enderecoTipoId: null,
          uf: ende.uf,
          municipioId: ende.municipioId,
          bairroId: ende.bairroId,
          complemento: ende.complemento,
        }
        setTimeout(() => {
          this.endereco.dados = tmp;
          this.endereco.Initialize();
        }, 500);

      })
    }
    else {
      let tmp = {
        cep: null,
        tipo: null,
        id:null,
        logradouro: '',
        numero: null,
        enderecoTipoId: null,
        uf: null,
        municipioId: null,
        bairroId: null,
        complemento: '',
      }
      setTimeout(() => {
        this.endereco.dados = tmp;
        this.endereco.Initialize();
      }, 500);
    }
  }
  LoadSelects() {
    this.genericService.TiposRntrc().subscribe(px => {
      this.tiposRntc = px;
      let tmp = [];
      px.map(e => {
        tmp.push({ id: e.id, caption: e.descricao });
      });
      this.dropdownRntc.SetItems(tmp);

      if (this.model.tipoRntc != null) {
        this.dropdownRntc.SetValue(this.model.tipoRntc);
      }
    })
    this.GetEndereco();
  }


  ChangeDropdown(tipo, evt) {
    if (tipo == 'tipoRntc') {
      this.form.controls['tipoRntc'].setValue(evt.id);
    }
  }

  OpenSearchPessoa() {
    this.pessoaSearch.open();
  }

  GetProperty(d) {
    return this._pessoaNome;
  }

  ModalSelected(evt) {
    this._pessoaNome = evt.nome;
    this.form.controls["pessoaId"].setValue(evt.id);
  }


}


