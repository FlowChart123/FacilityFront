import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { EmpresaService } from 'src/app/Business/DataServices/EmpresaService';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { Filial } from 'src/app/Business/Models/filial';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaSearchModalComponent } from '../../pessoa/components/pessoa-search-modal/pessoa-search-modal.component';
import { ProdutoClassificacaoService } from 'src/app/Business/DataServices/ProdutoClassificacaoService';


const now = new Date();

@Component({
  selector: 'app-produto-classificacao-form',
  templateUrl: './produto-classificacao-form.component.html',
  providers: [EmpresaService, ProdutoClassificacaoService, GenericListService],

})
export class ProdutoClassificacaoFormComponent implements OnInit {

  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild('primaryFormElement') primaryFormElement: NgForm;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;

  constructor(
    private principalsService: ProdutoClassificacaoService,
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
      this.title = 'CLASSIFICAÇÃO DE PRODUTO';
      this.editMode = true;
      this._get_record(this.model.id)
    }
    else {
      this.title = 'CLASSIFICAÇÃO DE PRODUTO';
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {    
    
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          descricao: [this.model.descricao, [Validators.required]],      
        }
      )
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      id:null,
      descricao: null,
    };
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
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
    this.submitted = true;
    if (this.form.invalid) return;
    var vr = this.form.value;
    
    this.principalsService.InsertOrUpdate(vr).subscribe(p => {
      this.notifier.openToast('Informações salvas com sucesso!', "Confirmado!", "success");
      if (!this.model.id) {
        this.Back();
      }
    });

  }

  LoadSelects() {

  }

  ChangeDropdown(tipo, evt) {

  }
  

  NotNull(p)
  {
    if (p==null) return "";
    return p;
  }
}


