import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, TemplateRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { ContaContabilService } from 'src/app/Business/DataServices/ContaContabilService';
import { ContaContabil } from 'src/app/Business/Models/conta-contabil';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


const now = new Date();

@Component({
  selector: 'app-conta-contabil-form',
  templateUrl: './conta-contabil-form.component.html',  
  providers: [ContaContabilService, GenericListService, TenantService],

})
export class ContaContabilFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  

  @ViewChild('primaryFormElement') primaryFormElement: NgForm;  
  @ViewChild('dropdownContaPai') dropdownContaPai: SeletorDropdownComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  listaContasContabeis: ContaContabil[] = [];

  constructor(
    private principalsService: ContaContabilService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private authService: AuthService,
  ) { }

  ngAfterViewInit(): void {
    // Garantir que o dropdown seja configurado após a view estar inicializada
    setTimeout(() => {
      this.LoadSelects();
    }, 0);
  }

  @Input() model;
  
  ngOnInit(): void {    
    this.Initialize();
  }
  
  Initialize() {
    this.submitted = false;
    this.mode = 'zero';    
    if (this.model && this.model.id && this.model.id != 0) {      
      this.title = 'CONTA CONTÁBIL';
      this.editMode = true;      
      this._get_record(this.model.id)
    }
    else {
      this.title = 'CONTA CONTÁBIL';
      this.editMode = false;
      this._get_newModel();
    }    
  }

  createForm() {    
    this.form = this.fb.group
      (
        {
          id: [this.model.id],
          tenantId: [this.model.tenantId],          
          contaContabilParentId: [this.model.contaContabilParentId],
          codigo: [this.model.codigo, [Validators.required]],
          descricao: [this.model.descricao, [Validators.required]],
          contaLancamento: [this.model.contaLancamento],
          ativo: [this.model.ativo],
        }
      )
  }

  get f() {
    return this.form.controls;
  }

  _get_newModel() {        
    var tenantId = this.authService.getTenantSelecionada();
    var ln = {
      tenantId: tenantId,
      contaContabilParentId: null,
      codigo: '',
      descricao: '',
      contaLancamento: false,
      ativo: true,
    } as ContaContabil;
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode=true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;               
      this.createForm();
      // Recarregar os selects para atualizar a lista (excluindo o próprio registro)
      this.LoadSelects();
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
    if (!vr.tenantId) {
      vr.tenantId = this.authService.getTenantSelecionada();
    }
    // Obter o valor do dropdown de conta pai
    if (this.dropdownContaPai) {
      var contaPai = this.dropdownContaPai.GetValue();
      vr.contaContabilParentId = contaPai ? contaPai.id : null;
    }
    this.principalsService.InsertOrUpdate(vr).subscribe({
      next: (p) => {
        this.notifier.openToast('Informações salvas com sucesso!',"Confirmado!","success");
        if (!this.model.id)
        {
          this.Back();
        }
      },
      error: (err) => {
        let errorMessage = 'Erro ao salvar registro.';
        // O backend retorna a mensagem como string no body quando há erro (BadRequest)
        if (err.error) {
          if (typeof err.error === 'string') {
            errorMessage = err.error;
          } else if (err.error.message) {
            errorMessage = err.error.message;
          } else if (err.error.error && typeof err.error.error === 'string') {
            errorMessage = err.error.error;
          }
        } else if (err.message) {
          errorMessage = err.message;
        }
        this.notifier.openToast(errorMessage, "Erro!", "error");
      }
    });
  } 

  LoadSelects()
  {          
    // Carregar lista de contas contábeis para o dropdown de conta pai
    this.principalsService.List().subscribe(lista => {
      // Filtrar para não incluir o próprio registro quando estiver editando
      if (this.model && this.model.id) {
        this.listaContasContabeis = lista.filter(c => c.id !== this.model.id);
      } else {
        this.listaContasContabeis = lista;
      }
      
      // Configurar o dropdown
      if (this.dropdownContaPai) {
        this.dropdownContaPai.SetItems(this.listaContasContabeis.map(c => ({
          id: c.id,
          caption: `${c.codigo} - ${c.descricao}`
        })));
        
        // Se estiver editando e tiver conta pai, definir o valor
        if (this.model && this.model.contaContabilParentId) {
          this.dropdownContaPai.SetValue(this.model.contaContabilParentId);
        }
      }
    });
  }
  
  ChangeDropdown(tipo,evt)
  {
    if (tipo === 'ContaPai') {
      // Atualizar a lista quando a conta pai mudar (para evitar referências circulares)
      // Por enquanto não precisamos fazer nada especial
    }
  }
}

