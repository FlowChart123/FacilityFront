import { EventEmitter, Component, OnInit, Output, ViewChild, ChangeDetectorRef, Input, } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GenericListService } from 'src/app/Business/DataServices/GenericListService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { TituloTntService } from 'src/app/Business/DataServices/TituloTntService';
import { TituloTnt } from 'src/app/Business/Models/titulo-tnt';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
import { PessoaSearchModalPlusComponent } from 'src/app/Pages/pessoa/components/pessoa-search-modal-plus/pessoa-search-modal-plus.component';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { TituloRateioModalComponent } from '../components/titulo-rateio-modal/titulo-rateio-modal.component';
import { TituloParcelaGerarModalComponent } from '../components/titulo-parcela-gerar-modal/titulo-parcela-gerar-modal.component';
import { TituloContaContabilService } from 'src/app/Business/DataServices/TituloContaContabilService';
import { TituloRateioService } from 'src/app/Business/DataServices/TituloRateioService';
import { TituloParcelaService } from 'src/app/Business/DataServices/TituloParcelaService';

const now = new Date();

@Component({
  selector: 'app-contas-a-pagar-form',
  templateUrl: './contas-a-pagar-form.component.html',  
  providers: [TituloTntService, GenericListService, PessoaService],

})
export class ContasAPagarFormComponent implements OnInit {
  
  @Output() OnCallBack = new EventEmitter<any>();
  

  @ViewChild('primaryFormElement') primaryFormElement: NgForm;  
  @ViewChild('dropdownTituloTipo') dropdownTituloTipo: SeletorDropdownComponent;
  @ViewChild('dropdownTipoDocumento') dropdownTipoDocumento: SeletorDropdownComponent;
  @ViewChild('dropdownBanco') dropdownBanco: SeletorDropdownComponent;
  @ViewChild('pessoaSearchModal') pessoaSearchModal: PessoaSearchModalPlusComponent;
  @ViewChild('tituloRateioModal') tituloRateioModal: TituloRateioModalComponent;
  @ViewChild('tituloParcelaGerarModal') tituloParcelaGerarModal: TituloParcelaGerarModalComponent;

  submitted = false;
  form: FormGroup;
  title = '';
  mode = 'zero';
  editMode = false;
  listaTituloTipos: any[] = [];
  listaTipoDocumentos: any[] = [];
  listaBancos: any[] = [];
  fornecedorSelecionado: any = null;
  fornecedorNome: string = '';
  contasContabeis: any[] = [];
  tituloRateios: any[] = [];
  tituloParcelas: any[] = [];

  private baseUrl = environment["endPoint"];
  
  constructor(
    private principalsService: TituloTntService,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private authService: AuthService,
    private genericListService: GenericListService,
    private pessoaService: PessoaService,
    private httpClient: HttpClient,
    private cdr: ChangeDetectorRef,
    private tituloContaContabilService: TituloContaContabilService,
    private tituloRateioService: TituloRateioService,
    private tituloParcelaService: TituloParcelaService,
  ) { }

  ngAfterViewInit(): void {
    // Garantir que os dropdowns sejam configurados após a view estar inicializada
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
    this.tituloRateios = [];
    this.tituloParcelas = [];
    if (this.model && this.model.id && this.model.id != '' && this.model.id != '00000000-0000-0000-0000-000000000000') {      
      this.title = 'CONTAS A PAGAR';
      this.editMode = true;      
      this._get_record(this.model.id)
    }
    else {
      this.title = 'CONTAS A PAGAR';
      this.editMode = false;
      this._get_newModel();
    }    
  }

  createForm() {    
    // Garantir que id seja null/undefined se não existir ou for inválido
    const modelId = (this.model && this.model.id && 
                     this.model.id !== '00000000-0000-0000-0000-000000000000' && 
                     this.model.id !== '' && 
                     this.model.id !== null && 
                     this.model.id !== undefined) 
                     ? this.model.id 
                     : null;
    
    this.form = this.fb.group
      (
        {
          id: [modelId], // Usar modelId que já foi validado
          filialId: [this.model.filialId],          
          tituloTipoId: [this.model.tituloTipoId, [Validators.required]],
          tipoDocumentoId: [this.model.tipoDocumentoId, [Validators.required]],
          bancoId: [this.model.bancoId],
          numero: [this.model.numero],
          numeroOriginal: [this.model.numeroOriginal],
          serie: [this.model.serie],
          clienteId: [this.model.clienteId],
          fornecedorId: [this.model.fornecedorId, [Validators.required]],
          emissao: [this.model.emissao ? new Date(this.model.emissao) : new Date(), [Validators.required]],
          competencia: [this.model.competencia ? new Date(this.model.competencia) : new Date(), [Validators.required]],
          valor: [this.model.valor, [Validators.required, Validators.min(0.01)]],
          taxaJurosMensal: [this.model.taxaJurosMensal],
          ativo: [this.model.ativo],
          quantidadeRepeticoes: [this.model.quantidadeRepeticoes || null],
          intervaloRepeticaoMeses: [this.model.intervaloRepeticaoMeses || 1],
        }
      )
  }

  get f() {
    return this.form.controls;
  }

  _get_newModel() {        
    var filialId = this.authService.getFilialSelecionada();
    var ln = {
      id: null, // Será gerado no SaveEnd quando necessário
      filialId: parseInt(filialId) || 0,
      tituloTipoId: null,
      tipoDocumentoId: null,
      bancoId: null,
      numero: null,
      numeroOriginal: '',
      serie: '',
      clienteId: null,
      fornecedorId: null,
      emissao: new Date(),
      competencia: new Date(),
      vencimento: null,
      valor: 0,
      taxaJurosMensal: null,
      ativo: true,
      quantidadeRepeticoes: null,
      intervaloRepeticaoMeses: 1,
    } as TituloTnt;
    
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode=true;
    this.principalsService.Load(id).subscribe(p => {
      this.model = p;               
      this.createForm();
      // Carregar nome do fornecedor se existir
      if (p.fornecedorPessoa) {
        this.fornecedorNome = p.fornecedorPessoa.nome;
        this.fornecedorSelecionado = p.fornecedorPessoa;
      } else if (p.fornecedor && p.fornecedor.pessoa) {
        this.fornecedorNome = p.fornecedor.pessoa.nome;
        this.fornecedorSelecionado = p.fornecedor.pessoa;
      }
      // Recarregar os selects para atualizar as listas
      this.LoadSelects();
      // Carregar rateios e contas contábeis
      this.LoadTituloRateios();
      this.LoadTituloParcelas();
      this.LoadContasContabeis();
    })
    
  }

  ResetForm() {
    this.model = null;
    this.mode = 'zero';
    this.fornecedorSelecionado = null;
    this.fornecedorNome = '';
    this.tituloRateios = [];
    this.tituloParcelas = [];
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
    console.log('=== SaveEnd CHAMADO ===');
    this.submitted = true;
    
    // Atualizar valores dos dropdowns no formulário antes de validar
    console.log('=== VALORES DOS DROPDOWNS ===');
    if (this.dropdownTituloTipo) {
      var tituloTipo = this.dropdownTituloTipo.GetValue();
      console.log('TituloTipo do dropdown:', tituloTipo);
      this.form.patchValue({
        tituloTipoId: tituloTipo && tituloTipo.id ? tituloTipo.id : null
      });
    }
    
    if (this.dropdownTipoDocumento) {
      var tipoDocumento = this.dropdownTipoDocumento.GetValue();
      console.log('TipoDocumento do dropdown:', tipoDocumento);
      this.form.patchValue({
        tipoDocumentoId: tipoDocumento && tipoDocumento.id ? tipoDocumento.id : null
      });
    }
    
    if (this.dropdownBanco) {
      var banco = this.dropdownBanco.GetValue();
      console.log('Banco do dropdown:', banco);
      this.form.patchValue({
        bancoId: banco && banco.id ? banco.id : null
      });
    }
    console.log('=== FIM DOS DROPDOWNS ===');
    
    if (this.form.invalid) {
      console.log('=== FORMULÁRIO INVÁLIDO ===');
      console.log('Erros do formulário:', this.form.errors);
      console.log('Status do formulário:', {
        valid: this.form.valid,
        invalid: this.form.invalid,
        pending: this.form.pending,
        disabled: this.form.disabled
      });
      
      // Mostrar erros de cada campo
      console.log('=== ERROS POR CAMPO ===');
      Object.keys(this.form.controls).forEach(key => {
        const control = this.form.get(key);
        if (control && control.errors) {
          console.log(`Campo "${key}":`, {
            errors: control.errors,
            value: control.value,
            valid: control.valid,
            invalid: control.invalid
          });
        }
      });
      console.log('=== FIM DOS ERROS ===');
      return;
    }
    var vr = this.form.value;
    console.log('Valores do formulário (antes de processar):', vr);
    
    // VERIFICAÇÃO CRÍTICA: Determinar se é novo título ANTES de processar
    const isNovoTituloForm = !vr.id || vr.id === '00000000-0000-0000-0000-000000000000' || vr.id === '' || vr.id === null || vr.id === undefined;
    console.log('=== VERIFICAÇÃO INICIAL DE NOVO TÍTULO ===');
    console.log('vr.id do formulário:', vr.id);
    console.log('isNovoTituloForm:', isNovoTituloForm);
    
    // Se for novo título, GERAR um novo GUID (não remover, mas criar um novo)
    if (isNovoTituloForm) {
      console.log('Gerando novo GUID para título novo');
      const novoGuid = this.gerarGuid();
      vr.id = novoGuid;
      // Também atualizar no modelo
      if (this.model) {
        this.model.id = novoGuid;
      }
      console.log('Novo GUID gerado para título:', novoGuid);
    }
    
    if (!vr.filialId) {
      vr.filialId = this.authService.getFilialSelecionada();
    }
    
    // Obter valores dos dropdowns
    if (this.dropdownTituloTipo) {
      var tituloTipo = this.dropdownTituloTipo.GetValue();
      vr.tituloTipoId = tituloTipo && tituloTipo.id ? tituloTipo.id : null;
    }
    
    if (this.dropdownTipoDocumento) {
      var tipoDocumento = this.dropdownTipoDocumento.GetValue();
      vr.tipoDocumentoId = tipoDocumento && tipoDocumento.id ? tipoDocumento.id : null;
    }
    
    if (this.dropdownBanco) {
      var banco = this.dropdownBanco.GetValue();
      vr.bancoId = banco && banco.id ? banco.id : null;
    }
    
    // Converter data para formato correto
    if (vr.emissao instanceof Date) {
      vr.emissao = vr.emissao.toISOString();
    }
    
    // Converter competencia para DateOnly (formato YYYY-MM-DD)
    if (vr.competencia instanceof Date) {
      const competenciaDate = vr.competencia;
      const year = competenciaDate.getFullYear();
      const month = String(competenciaDate.getMonth() + 1).padStart(2, '0');
      const day = String(competenciaDate.getDate()).padStart(2, '0');
      vr.competencia = `${year}-${month}-${day}` as any;
    } else if (vr.competencia) {
      // Se já for string, garantir formato correto
      vr.competencia = vr.competencia as any;
    }
    
    // Tratar campo numero - converter para null se vazio, 0 ou string vazia
    if (vr.numero === '' || vr.numero === 0 || vr.numero === null || vr.numero === undefined || isNaN(vr.numero)) {
      vr.numero = null;
    } else {
      const numeroParsed = parseInt(vr.numero);
      vr.numero = isNaN(numeroParsed) ? null : numeroParsed;
    }
    
    console.log('Campo numero antes de enviar:', vr.numero);
    console.log('Tipo do numero:', typeof vr.numero);
    
    // Remover vencimento do objeto do título (ele pertence à parcela)
    const vencimento = vr.vencimento;
    delete vr.vencimento;
    
    // Log completo do payload antes de enviar
    console.log('=== PAYLOAD COMPLETO ANTES DE ENVIAR ===');
    console.log('Payload objeto:', vr);
    console.log('Payload JSON:', JSON.stringify(vr, null, 2));
    console.log('Campo competencia:', vr.competencia);
    console.log('Campo numero:', vr.numero);
    console.log('Campo fornecedorId:', vr.fornecedorId);
    console.log('Tipo competencia:', typeof vr.competencia);
    console.log('Tipo fornecedorId:', typeof vr.fornecedorId);
    console.log('=== FIM DO PAYLOAD ===');
    
    // VALIDAÇÃO CRÍTICA: Garantir que fornecedorId não seja o mesmo que pessoaId
    if (vr.fornecedorId && this.fornecedorSelecionado) {
      if (vr.fornecedorId === this.fornecedorSelecionado.id) {
        console.error('ERRO: fornecedorId é igual a pessoaId! Isso causará erro de FK.');
        console.error('fornecedorId:', vr.fornecedorId);
        console.error('pessoaId:', this.fornecedorSelecionado.id);
        this.notifier.openToast('Erro: FornecedorId inválido. Por favor, selecione o fornecedor novamente.', 'Erro!', 'error');
        return;
      }
    }
    
    // Usar a verificação já feita anteriormente
    const isNovoTitulo = isNovoTituloForm;
    
    console.log('=== VERIFICAÇÃO DE NOVO TÍTULO (APÓS LIMPEZA) ===');
    console.log('vr.id (após limpeza):', vr.id);
    console.log('isNovoTitulo:', isNovoTitulo);
    
    // Preparar objeto título
    const tituloParaEnviar: any = { ...vr };
    
    // Remover campos de repetição do objeto título
    delete tituloParaEnviar.quantidadeRepeticoes;
    delete tituloParaEnviar.intervaloRepeticaoMeses;
    
    // Se for novo título, o GUID já foi gerado acima, então manter
    if (isNovoTitulo) {
      console.log('GUID do título novo mantido:', tituloParaEnviar.id);
    } else {
      console.log('Mantendo ID do título (edição):', tituloParaEnviar.id);
    }
    
    // Preparar TituloCompletoCommand
    // Se for novo título, usar o GUID gerado; se for edição, usar o ID existente
    const tituloIdFinal = isNovoTitulo ? vr.id : vr.id;
    
    const tituloCompleto: any = {
      titulo: tituloParaEnviar,
      tituloId: tituloIdFinal, // Sempre enviar GUID (novo ou existente)
      parcelas: [],
      rateios: [],
      quantidadeRepeticoes: vr.quantidadeRepeticoes || 1,
      intervaloRepeticaoMeses: vr.intervaloRepeticaoMeses || 1
    };
    
    // Garantir que o título tenha o ID
    tituloCompleto.titulo.id = tituloIdFinal;
    
    console.log('tituloCompleto.titulo.id:', tituloCompleto.titulo.id);
    console.log('tituloCompleto.tituloId:', tituloCompleto.tituloId);

    // Preparar parcelas
    if (this.tituloParcelas && this.tituloParcelas.length > 0) {
      tituloCompleto.parcelas = this.tituloParcelas.map(p => {
        const parcela: any = {
          // Não incluir tituloId nas parcelas - será definido no backend
          tituloStatusId: p.tituloStatusId || 1,
          ordem: p.ordem,
          valorParcela: p.valorParcela || p.valor || 0,
          saldo: p.saldo !== null && p.saldo !== undefined ? p.saldo : (p.valorParcela || p.valor || 0),
          atrasoMulta: p.atrasoMulta || null,
          atrasoDiario: p.atrasoDiario || null,
          desconto: p.desconto || null,
          acrescimo: p.acrescimo || null
        };

        // Converter vencimento para DateOnly (YYYY-MM-DD)
        if (p.vencimento) {
          let vencimentoDate: Date;
          if (p.vencimento instanceof Date) {
            vencimentoDate = p.vencimento;
          } else if (typeof p.vencimento === 'string') {
            vencimentoDate = new Date(p.vencimento);
          } else {
            vencimentoDate = new Date(p.vencimento);
          }
          const year = vencimentoDate.getFullYear();
          const month = String(vencimentoDate.getMonth() + 1).padStart(2, '0');
          const day = String(vencimentoDate.getDate()).padStart(2, '0');
          parcela.vencimento = `${year}-${month}-${day}`;
        }

        // Converter liquidado para DateOnly se existir
        if (p.liquidado) {
          let liquidadoDate: Date;
          if (p.liquidado instanceof Date) {
            liquidadoDate = p.liquidado;
          } else if (typeof p.liquidado === 'string') {
            liquidadoDate = new Date(p.liquidado);
          } else {
            liquidadoDate = new Date(p.liquidado);
          }
          const year = liquidadoDate.getFullYear();
          const month = String(liquidadoDate.getMonth() + 1).padStart(2, '0');
          const day = String(liquidadoDate.getDate()).padStart(2, '0');
          parcela.liquidado = `${year}-${month}-${day}`;
        }

        // Se for novo título, GERAR um novo GUID para a parcela
        if (isNovoTitulo) {
          // Se a parcela já tem um ID válido (não temp_), usar ele, senão gerar novo
          if (p.id && p.id !== '00000000-0000-0000-0000-000000000000' && !String(p.id).startsWith('temp_')) {
            parcela.id = p.id;
          } else {
            parcela.id = this.gerarGuid();
            console.log('Novo GUID gerado para parcela:', parcela.id);
          }
        } else {
          // Se for edição, usar o ID existente se válido
          if (p.id && p.id !== '00000000-0000-0000-0000-000000000000' && !String(p.id).startsWith('temp_')) {
            parcela.id = p.id;
          } else {
            // Se não tiver ID válido, gerar um novo (pode ser uma parcela nova sendo adicionada)
            parcela.id = this.gerarGuid();
          }
        }

        return parcela;
      });
    }

    // Preparar rateios
    if (this.tituloRateios && this.tituloRateios.length > 0) {
      tituloCompleto.rateios = this.tituloRateios.map(r => {
        const rateio: any = {
          // Não incluir tituloId nos rateios - será definido no backend
          contaContabilId: r.contaContabilId,
          centroCustoId: r.centroCustoId,
          filialId: r.filialId || vr.filialId,
          valor: r.valor,
          historico: r.historico || null
        };

        // Se for novo título, GERAR um novo GUID para o rateio
        if (isNovoTitulo) {
          // Se o rateio já tem um ID válido (não temp_), usar ele, senão gerar novo
          if (r.id && r.id !== '00000000-0000-0000-0000-000000000000' && !String(r.id).startsWith('temp_')) {
            rateio.id = r.id;
          } else {
            rateio.id = this.gerarGuid();
            console.log('Novo GUID gerado para rateio:', rateio.id);
          }
        } else {
          // Se for edição, usar o ID existente se válido
          if (r.id && r.id !== '00000000-0000-0000-0000-000000000000' && !String(r.id).startsWith('temp_')) {
            rateio.id = r.id;
          } else {
            // Se não tiver ID válido, gerar um novo (pode ser um rateio novo sendo adicionado)
            rateio.id = this.gerarGuid();
          }
        }

        return rateio;
      });
    }

    // Sempre usar InsertOrUpdateTituloCompleto (ele trata insert e update)
    // Não precisa salvar título separadamente - o backend gera os IDs automaticamente
    
    // Log detalhado antes de enviar
    console.log('=== PAYLOAD FINAL ANTES DE ENVIAR ===');
    console.log('tituloCompleto.tituloId:', tituloCompleto.tituloId);
    console.log('tituloCompleto.titulo.id:', tituloCompleto.titulo.id);
    console.log('isNovoTitulo:', isNovoTitulo);
    console.log('quantidadeParcelas:', tituloCompleto.parcelas?.length || 0);
    console.log('quantidadeRateios:', tituloCompleto.rateios?.length || 0);
    console.log('quantidadeRepeticoes:', tituloCompleto.quantidadeRepeticoes);
    
    // Verificar IDs das parcelas
    if (tituloCompleto.parcelas && tituloCompleto.parcelas.length > 0) {
      console.log('IDs das parcelas:', tituloCompleto.parcelas.map((p: any) => p.id));
    }
    
    // Verificar IDs dos rateios
    if (tituloCompleto.rateios && tituloCompleto.rateios.length > 0) {
      console.log('IDs dos rateios:', tituloCompleto.rateios.map((r: any) => r.id));
    }
    
    console.log('=== FIM DO PAYLOAD ===');
    
    // VERIFICAÇÃO FINAL: Garantir que todos têm GUIDs válidos quando for novo título
    if (isNovoTitulo) {
      // Garantir que título tem GUID
      if (!tituloCompleto.tituloId || tituloCompleto.tituloId === '00000000-0000-0000-0000-000000000000') {
        tituloCompleto.tituloId = this.gerarGuid();
        tituloCompleto.titulo.id = tituloCompleto.tituloId;
        console.log('GUID gerado para título na verificação final:', tituloCompleto.tituloId);
      }
      
      // Garantir que todas as parcelas têm GUIDs
      if (tituloCompleto.parcelas) {
        tituloCompleto.parcelas.forEach((p: any) => {
          if (!p.id || p.id === '00000000-0000-0000-0000-000000000000' || String(p.id).startsWith('temp_')) {
            p.id = this.gerarGuid();
            console.log('GUID gerado para parcela na verificação final:', p.id);
          }
        });
      }
      
      // Garantir que todos os rateios têm GUIDs
      if (tituloCompleto.rateios) {
        tituloCompleto.rateios.forEach((r: any) => {
          if (!r.id || r.id === '00000000-0000-0000-0000-000000000000' || String(r.id).startsWith('temp_')) {
            r.id = this.gerarGuid();
            console.log('GUID gerado para rateio na verificação final:', r.id);
          }
        });
      }
      
      console.log('=== VERIFICAÇÃO FINAL - GUIDS GERADOS ===');
      console.log('tituloCompleto.tituloId:', tituloCompleto.tituloId);
      console.log('tituloCompleto.titulo.id:', tituloCompleto.titulo.id);
    }
    
    this.SalvarTituloCompleto(tituloCompleto);
  } 

  LoadSelects()
  {          
    // Carregar tipo de título (Contas a Pagar - Id = 2)
    this.principalsService.GetTipoTituloContasAPagar().subscribe(tipoTitulo => {
      if (tipoTitulo) {
        this.listaTituloTipos = [tipoTitulo];
        if (this.dropdownTituloTipo) {
          this.dropdownTituloTipo.SetItems([{
            id: tipoTitulo.id,
            caption: tipoTitulo.descricao || tipoTitulo.nome
          }]);
          
          if (this.model && this.model.tituloTipoId) {
            this.dropdownTituloTipo.SetValue(this.model.tituloTipoId);
          } else {
            // Se não tiver valor, definir automaticamente como Id = 2
            this.dropdownTituloTipo.SetValue(tipoTitulo.id);
            if (this.form) {
              this.form.patchValue({ tituloTipoId: tipoTitulo.id });
            }
          }
        }
      }
    }, error => {
      console.error('Erro ao carregar tipo de título:', error);
      this.notifier.openToast('Erro ao carregar tipo de título', 'Erro!', 'error');
    });
    
    // Carregar lista de tipos de documento onde ContasAPagar = 1
    this.principalsService.GetTipoDocumentoContasAPagar().subscribe(lista => {
      this.listaTipoDocumentos = lista || [];
      if (this.dropdownTipoDocumento) {
        this.dropdownTipoDocumento.SetItems(this.listaTipoDocumentos.map(c => ({
          id: c.id,
          caption: c.nome
        })));
        
        if (this.model && this.model.tipoDocumentoId) {
          this.dropdownTipoDocumento.SetValue(this.model.tipoDocumentoId);
        }
      }
    }, error => {
      console.error('Erro ao carregar tipos de documento:', error);
      this.notifier.openToast('Erro ao carregar tipos de documento', 'Erro!', 'error');
    });
    
    // Carregar lista de bancos
    this.genericListService.GetListBancos().subscribe(lista => {
      this.listaBancos = lista || [];
      if (this.dropdownBanco) {
        this.dropdownBanco.SetItems(this.listaBancos.map(c => ({
          id: c.id,
          caption: c.descricao || c.nome || ''
        })));
        
        if (this.model && this.model.bancoId) {
          this.dropdownBanco.SetValue(this.model.bancoId);
        }
      }
    }, error => {
      console.error('Erro ao carregar bancos:', error);
      this.notifier.openToast('Erro ao carregar lista de bancos', 'Erro!', 'error');
    });
  }
  
  ChangeDropdown(tipo,evt)
  {
    // Atualizar valores quando dropdowns mudarem
  }
  
  OpenFornecedorSearch() {
    if (this.pessoaSearchModal) {
      this.pessoaSearchModal.open();
    }
  }
  
  OnFornecedorSelected(pessoa: any) {
    if (pessoa) {
      this.fornecedorSelecionado = pessoa;
      this.fornecedorNome = pessoa.nome;
      
      console.log('=== PESSOA SELECIONADA ===');
      console.log('Pessoa completa:', pessoa);
      console.log('Pessoa.id:', pessoa.id);
      console.log('Pessoa.fornecedorId (direto):', pessoa.fornecedorId || pessoa.FornecedorId);
      console.log('Fornecedors (minúsculo):', pessoa.fornecedors);
      console.log('Fornecedors (maiúsculo):', pessoa.Fornecedors);
      
      // Buscar o FornecedorId baseado na PessoaId
      // IMPORTANTE: Devemos usar o ID do Fornecedor (tnt.Fornecedor.Id), não o ID da Pessoa
      // Prioridade: 1) fornecedorId direto, 2) array fornecedors, 3) API
      let fornecedorId = pessoa.fornecedorId || pessoa.FornecedorId;
      
      if (!fornecedorId) {
        // Verificar ambos os casos (minúsculo e maiúsculo) devido à serialização JSON
        const fornecedorsArray = pessoa.fornecedors || pessoa.Fornecedors || [];
        
        if (fornecedorsArray && fornecedorsArray.length > 0) {
          // Usar o primeiro fornecedor encontrado
          fornecedorId = fornecedorsArray[0].id || fornecedorsArray[0].Id;
          console.log('FornecedorId encontrado no array:', fornecedorId);
        }
      } else {
        console.log('FornecedorId encontrado diretamente na pessoa:', fornecedorId);
      }
      
      if (fornecedorId) {
        this.form.patchValue({
          fornecedorId: fornecedorId
        });
        console.log('FornecedorId definido no formulário:', fornecedorId);
      } else {
        // Se não houver fornecedor no objeto, buscar via API
        console.log('Fornecedors não encontrado no objeto. Buscando via API para PessoaId:', pessoa.id);
        this.httpClient.get<any>(`${this.baseUrl}/GenericList/GetFornecedorByPessoaId/${pessoa.id}`, 
          { headers: this.principalsService['getAuthHeaders']() })
          .subscribe(fornecedor => {
            console.log('Fornecedor retornado da API:', fornecedor);
            if (fornecedor && (fornecedor.id || fornecedor.Id)) {
              const fornecedorId = fornecedor.id || fornecedor.Id;
              this.form.patchValue({
                fornecedorId: fornecedorId
              });
              console.log('FornecedorId definido via API:', fornecedorId);
            } else {
              console.error('Fornecedor não encontrado para PessoaId:', pessoa.id);
              this.notifier.openToast('Fornecedor não encontrado para esta pessoa. Verifique se a pessoa está cadastrada como fornecedor.', 'Atenção!', 'warning');
            }
            this.cdr.detectChanges();
          }, error => {
            console.error('Erro ao buscar FornecedorId:', error);
            this.notifier.openToast('Erro ao buscar fornecedor. Verifique se a pessoa está cadastrada como fornecedor.', 'Erro!', 'error');
            this.cdr.detectChanges();
          });
      }
      
      this.cdr.detectChanges();
    }
  }

  OpenTituloRateioModal() {
    if (this.tituloRateioModal) {
      // Passar tituloId se existir, senão null (modo rascunho)
      this.tituloRateioModal.tituloId = (this.model && this.model.id && this.model.id !== '00000000-0000-0000-0000-000000000000') 
        ? this.model.id 
        : null;
      this.tituloRateioModal.valorTotal = this.model?.valor || this.form.get('valor')?.value || 0;
      // Passar items iniciais (temporários ou do backend)
      // Garantir que estamos passando uma cópia do array para evitar problemas de referência
      this.tituloRateioModal.itemsIniciais = Array.isArray(this.tituloRateios) ? [...this.tituloRateios] : [];
      console.log('Abrindo modal de rateio. Items iniciais passados:', this.tituloRateioModal.itemsIniciais.length);
      this.tituloRateioModal.open();
    }
  }

  OpenTituloParcelaGerarModal() {
    if (this.tituloParcelaGerarModal) {
      // Passar tituloId se existir, senão null (modo rascunho)
      this.tituloParcelaGerarModal.tituloId = (this.model && this.model.id && this.model.id !== '00000000-0000-0000-0000-000000000000') 
        ? this.model.id 
        : null;
      this.tituloParcelaGerarModal.valorTotal = this.model?.valor || this.form.get('valor')?.value || 0;
      this.tituloParcelaGerarModal.open();
    }
  }

  OnParcelasGeradas(parcelas: any[]) {
    console.log('Parcelas geradas:', parcelas);
    // Atualizar array temporário com as parcelas geradas/editadas
    this.tituloParcelas = parcelas || [];
    // Forçar detecção de mudanças para atualizar o grid
    setTimeout(() => {
      this.cdr.detectChanges();
    }, 0);
    // Se o título já estiver salvo, recarregar do backend
    if (this.model && this.model.id && this.model.id !== '00000000-0000-0000-0000-000000000000') {
      this.LoadTituloParcelas();
    } else {
      // Modo rascunho: apenas atualizar array temporário
      this.notifier.openToast(`${parcelas.length} parcela(s) configurada(s)!`, 'Sucesso!', 'success');
    }
  }

  LoadTituloParcelas() {
    if (!this.model || !this.model.id) {
      this.tituloParcelas = [];
      return;
    }

    const tituloId = this.model.id.toString();
    if (tituloId === '00000000-0000-0000-0000-000000000000' || tituloId === 'null' || tituloId === 'undefined') {
      this.tituloParcelas = [];
      return;
    }

    this.tituloParcelaService.GetByTituloId(tituloId).subscribe({
      next: (lista) => {
        this.tituloParcelas = lista || [];
        // Ordenar por ordem
        this.tituloParcelas.sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
        // Converter datas de string para Date se necessário
        this.tituloParcelas.forEach(p => {
          if (p.vencimento && typeof p.vencimento === 'string') {
            p.vencimento = new Date(p.vencimento);
          }
        });
        setTimeout(() => {
          this.cdr.detectChanges();
        }, 0);
      },
      error: (error) => {
        console.error('Erro ao carregar parcelas:', error);
        this.tituloParcelas = [];
      }
    });
  }

  getTotalParcelas(): number {
    return this.tituloParcelas.reduce((sum, p) => sum + (p.valorParcela || 0), 0);
  }

  getDiferencaTotal(): number {
    const valorTitulo = this.model?.valor || this.form.get('valor')?.value || 0;
    return valorTitulo - this.getTotalParcelas();
  }

  isTotalValido(): boolean {
    return Math.abs(this.getDiferencaTotal()) < 0.01; // Tolerância de 1 centavo
  }


  trackByParcela(index: number, item: any): any {
    return item.id || index;
  }

  OnTituloRateioItemsChange(items: any[]) {
    // Callback quando os itens de rateio mudarem
    console.log('Rateios atualizados:', items);
    // Atualizar array temporário com os items do modal
    // Criar uma cópia profunda para evitar problemas de referência
    this.tituloRateios = Array.isArray(items) ? items.map(item => ({ ...item })) : [];
    console.log('TituloRateios atualizado no componente principal:', this.tituloRateios.length);
    // Forçar detecção de mudanças para atualizar o grid
    setTimeout(() => {
      this.cdr.detectChanges();
    }, 0);
    // Se o título já estiver salvo, recarregar do backend
    if (this.model && this.model.id && this.model.id !== '00000000-0000-0000-0000-000000000000') {
      this.LoadTituloRateios();
      this.LoadContasContabeis();
    }
  }

  LoadContasContabeis() {
    console.log('LoadContasContabeis chamado. Model:', this.model);
    if (!this.model || !this.model.id) {
      console.log('Model inválido ou sem ID. Limpando lista.');
      this.contasContabeis = [];
      return;
    }
    
    const tituloId = this.model.id.toString();
    if (tituloId === '00000000-0000-0000-0000-000000000000' || tituloId === 'null' || tituloId === 'undefined') {
      console.log('TituloId inválido:', tituloId);
      this.contasContabeis = [];
      return;
    }
    
    console.log('Buscando contas contábeis para TituloId:', tituloId);
    this.tituloContaContabilService.GetByTituloId(tituloId).subscribe(
      (lista) => {
        console.log('Contas contábeis recebidas do backend:', lista);
        console.log('Tipo da resposta:', typeof lista);
        console.log('É array?', Array.isArray(lista));
        
        // Normalizar os dados para garantir binding correto
        if (lista && Array.isArray(lista)) {
          this.contasContabeis = lista.map((item: any) => ({
            id: item.id || item.Id,
            contaContabilId: item.contaContabilId || item.ContaContabilId,
            contaContabilNome: item.contaContabilNome || item.ContaContabilNome || item.contaContabilnome || '',
            valor: item.valor || item.Valor || 0
          }));
        } else {
          this.contasContabeis = [];
        }
        
        console.log('Contas contábeis após processamento:', this.contasContabeis);
        console.log('Quantidade de itens:', this.contasContabeis.length);
        
        // Forçar detecção de mudanças
        setTimeout(() => {
          this.cdr.detectChanges();
        }, 0);
      },
      (error) => {
        console.error('Erro completo ao carregar contas contábeis:', error);
        console.error('Status:', error.status);
        console.error('Mensagem:', error.message);
        console.error('Error body:', JSON.stringify(error.error));
        this.contasContabeis = [];
      }
    );
  }

  LoadTituloRateios() {
    if (!this.model || !this.model.id) {
      this.tituloRateios = [];
      return;
    }

    const tituloId = this.model.id.toString();
    if (tituloId === '00000000-0000-0000-0000-000000000000' || tituloId === 'null' || tituloId === 'undefined') {
      this.tituloRateios = [];
      return;
    }

    this.tituloRateioService.GetByTituloId(tituloId).subscribe({
      next: (lista) => {
        this.tituloRateios = lista || [];
        setTimeout(() => {
          this.cdr.detectChanges();
        }, 0);
      },
      error: (error) => {
        console.error('Erro ao carregar rateios:', error);
        this.tituloRateios = [];
      }
    });
  }

  trackByContaContabil(index: number, item: any): any {
    return item ? item.id : index;
  }

  SalvarTituloCompleto(tituloCompleto: any) {
    console.log('Salvando título completo:', tituloCompleto);
    
    this.principalsService.InsertOrUpdateTituloCompleto(tituloCompleto).subscribe({
      next: (result) => {
        console.log('Título completo salvo:', result);
        
        // Atualizar o model com o primeiro título retornado
        if (result && result.titulos && result.titulos.length > 0) {
          const primeiroTitulo = result.titulos[0];
          this.model.id = primeiroTitulo.id;
          this.form.patchValue({ id: primeiroTitulo.id });
          
          // Recarregar os dados
          this.LoadContasContabeis();
          this.LoadTituloRateios();
          this.LoadTituloParcelas();
        }
        
        const mensagem = result.quantidadeCriada > 1 
          ? `${result.quantidadeCriada} títulos criados com sucesso!`
          : 'Informações salvas com sucesso!';
        
        this.notifier.openToast(mensagem, "Confirmado!", "success");
        
        // Se for um novo título e não tiver repetições, voltar para a lista
        if (!tituloCompleto.tituloId && (!tituloCompleto.quantidadeRepeticoes || tituloCompleto.quantidadeRepeticoes === 0)) {
          this.Back();
        }
      },
      error: (err) => {
        console.error('Erro ao salvar título completo:', err);
        let errorMessage = 'Erro ao salvar registro.';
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

  trackByTituloRateio(index: number, item: any): any {
    return item ? item.id : index;
  }

  CriarParcelaInicial(tituloId: string) {
    const vencimento = this.form.get('vencimento')?.value;
    const valor = this.form.get('valor')?.value;

    if (!vencimento || !valor) {
      console.warn('Não foi possível criar a parcela inicial: vencimento ou valor não informados');
      return;
    }

    // Converter data para formato DateOnly (YYYY-MM-DD)
    const vencimentoDate = vencimento instanceof Date ? vencimento : new Date(vencimento);
    const vencimentoStr = vencimentoDate.toISOString().split('T')[0];

    const parcela = {
      tituloId: tituloId,
      tituloStatusId: 1, // Status padrão (assumindo 1 = Aberto/Pendente - pode precisar ajustar)
      ordem: 1,
      vencimento: vencimentoStr,
      valorParcela: parseFloat(valor.toFixed(2))
    };

    this.tituloParcelaService.InsertOrUpdate(parcela).subscribe({
      next: (result) => {
        console.log('Parcela inicial criada com sucesso:', result);
      },
      error: (error) => {
        console.error('Erro ao criar parcela inicial:', error);
        // Não mostrar erro ao usuário para não interromper o fluxo
      }
    });
  }

  // Função para gerar GUID (UUID v4)
  gerarGuid(): string {
    // Usar crypto.randomUUID() se disponível (navegadores modernos)
    if (typeof crypto !== 'undefined' && (crypto as any).randomUUID) {
      return (crypto as any).randomUUID();
    }
    
    // Fallback para gerar GUID manualmente
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}

