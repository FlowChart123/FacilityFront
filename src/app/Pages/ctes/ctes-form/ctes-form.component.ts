import {
  EventEmitter,
  Component,
  OnInit,
  Output,
  ViewChild,
  ChangeDetectorRef,
  TemplateRef,
  Input,
} from "@angular/core";
import { FormBuilder, FormGroup, NgForm, Validators } from "@angular/forms";
import { NgbCalendar, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { GenericListService } from "src/app/Business/DataServices/GenericListService";
import { NotificationService } from "src/app/Business/Services/NotificationService";
import { CtesService } from "src/app/Business/DataServices/CtesService";
import { Ctes } from "src/app/Business/Models/ctes";
import { TenantService } from "src/app/Business/DataServices/TenantService";
import { DocumentosService } from "src/app/Business/DataServices/DocumentosService";
import { PessoaService } from "src/app/Business/DataServices/PessoaService";
import { FilialService } from "src/app/Business/DataServices/FilialService";
import { Tenant } from "src/app/Business/Models/tenant";
import { Pessoa } from "src/app/Business/Models/pessoa";
import { Documento } from "src/app/Business/Models/documentos";
import {
  CTE_COMPOR_DEFAULTS,
  CteSaveValidationIssue,
  CteSaveValidationResult,
  EMPTY_GUID,
  ModelCteCompor,
  mapToDocumentoSelecionadoCompor,
  toDecimalOrNull,
  toGuidOrNull,
  toGuidString,
  toIntOrNull,
} from "src/app/Business/Models/model-cte-compor";
import {
  CteAtualizadoPosEnvioDto,
  parseCteAtualizadoPosEnvio,
} from "src/app/Business/Models/cte-envio-sefaz";
import { EnvolvidosComponent } from "../envolvidos/envolvidos.component";
import { ConsultaCepService } from "src/app/Business/Shared/ConsultaCepService";
import { Content } from "@angular/compiler/src/render3/r3_ast";
import { PessoaSearchModalPlusComponent } from "../../pessoa/components/pessoa-search-modal-plus/pessoa-search-modal-plus.component";
import { MotoristaSearchModalComponent } from "../../motorista/components/motorista-search-modal/motorista-search-modal.component";
import { TransportadorTntSearchModalPlusComponent } from "../../transportador-tnt/components/transportador-tnt-search-modal-plus/transportador-tnt-search-modal-plus.component";

const now = new Date();

@Component({
  selector: "app-ctes-form",
  templateUrl: "./ctes-form.component.html",
  styles: [
    `
      .card-header {
        font-size: 1rem;
      }
    `,
  ],
  providers: [
    CtesService,
    GenericListService,
    TenantService,
    PessoaService,
    FilialService,
  ],
})
export class CtesFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();

  @ViewChild("primaryFormElement") primaryFormElement: NgForm;
  @ViewChild("modalPesquisaDocumentos")
  modalPesquisaDocumentos: TemplateRef<any>;
  @ViewChild("pessoaSearch") pessoaSearch: PessoaSearchModalPlusComponent;
  @ViewChild("transportadorSearch") transportadorSearch: TransportadorTntSearchModalPlusComponent;
  @ViewChild("motoristaSearch") motoristaSearch: MotoristaSearchModalComponent;

  submitted = false;
  form: FormGroup;
  title = "";
  mode = "zero";
  editMode = false;
  _dadosRemetente: any;
  _dadosDestinatario: any;
  _dadosRecebedor: any;
  _dadosExpedidor: any;
  _dadosTomador: any;
  _enderTomador: string;
  _enderRemetente: string;
  _enderDestinatario: string;
  _enderRecebedor: string;
  _enderExpedidor: string;
  _contatoRecebedor: any;
  _contatoDestinatario: any;
  _contatoTomador: any;
  _contatoExpedidor: any;
  _contatoRemetente: any;
  _nfes: Documento[] = [];
  _tenant: Tenant;
  _pessoa: Pessoa;
  _contatoEmitente: string;
  _enderEmitente: string;
  _tipoDeSevicos: any[];
  _cfopCte: any[];
  _servicoPrestado: any[];
  _tipoCte;
  tipoCteId;
  Emissor = "EMISSOR";

  constructor(
    private principalsService: CtesService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private tenantService: TenantService,
    private genericLists: GenericListService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef,
    private documentoService: DocumentosService,
    private pessoaService: PessoaService,
    private filialService: FilialService,
    private modalService: NgbModal,
    private cepService: ConsultaCepService
  ) { }

  ngAfterViewInit(): void { }

  items;
  expandedIndex;
  @Input() model;

  ngOnInit(): void {
    this.LoadSelects();
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = "zero";
    const idParaCarregar = this.model?.tntDocId ?? this.model?.TntDocId ?? this.model?.id;
    const idCteParaUpdate = this.model?.documentoCTeId ?? this.model?.DocumentoCTeId;
    const ehEdicao = !!(idParaCarregar || idCteParaUpdate);
    if (this.model && ehEdicao) {
      this.title = "Editando CT-e";
      this.editMode = true;
      if (idCteParaUpdate != null && idCteParaUpdate !== "") this.idCte = idCteParaUpdate;
      this._get_record(idParaCarregar);
    } else {
      this.title = "";
      this.editMode = false;
      this._get_newModel();
    }
  }

  idCte;

  /** Último retorno de <c>cteAtualizadoPosEnvio</c> após envio SEFAZ (modal + patch do form). */
  sefazPosEnvioResumo: CteAtualizadoPosEnvioDto | null = null;

  /** Garante número para <select [ngValue]> (API usa int); evita mismatch string "0" vs number 0. */
  private normalizeTipoSelectId(
    v: unknown,
    fallback = CTE_COMPOR_DEFAULTS.tipoCteIdNaoSelecionado
  ): number {
    if (v == null || v === "") return fallback;
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  createForm() {
    let cte = null;
    if (this.model && Array.isArray(this.model) && this.model.length > 0) {
      cte = this.model[0];
    } else if (this.model && !Array.isArray(this.model) && (this.model.id || this.model.Id)) {
      cte = this.model;
    }

    if (cte) {
      this.tipoCteId = cte.TipoCTeId ?? cte.TipoCteId ?? cte.tipoCTeId ?? cte.tipoCteId;
      this.idCte = (cte as any).id ?? (cte as any).Id ?? (cte as any).documentoCTeId ?? (cte as any).DocumentoCTeId ?? this.idCte;
      this.form = this.fb.group({
        id: [cte.id],
        tenantId: [cte.TenantId, [Validators.required]],
        numero: [cte.NumeroCte, []],
        idModal: [cte.ModalId, []],
        serie: [cte.Serie, []],
        chave: [cte.ChaveCte, []],
        emissao: [cte.DataEmissao, []],
        modelo: ["57", []],
        tipoCteId: [
          this.normalizeTipoSelectId(
            (cte as any).TipoCTeId ??
              (cte as any).TipoCteId ??
              (cte as any).tipoCTeId ??
              (cte as any).tipoCteId
          ),
          [],
        ],
        tipoDeSevicoId: [
          this.normalizeTipoSelectId(
            (cte as any).TipoServicoId ?? (cte as any).tipoServicoId,
            CTE_COMPOR_DEFAULTS.tipoServicoIdNaoSelecionado
          ),
          [],
        ],
        globalizado: [cte.Globalizado || "0", []],
        cfopCteId: [cte.CfopCTeId, []],
        status: [
          (cte as any).StatusCTe ??
            (cte as any).statusCTe ??
            (cte as any).statusCte ??
            (cte as any).StatusCte ??
            "AGUARDANDO ENVIO SEFAZ",
          [],
        ],
        protocolo: [(cte as any).Protocolo ?? (cte as any).protocolo ?? "", []],
        tipoServicoPrestadoId: [cte.TipoServicoPrestadoId, []],
        tipoEmissaoId: [
          (cte as any).TipoEmissaoId ?? (cte as any).tipoEmissaoId ?? "1",
          [],
        ],

        idFilialOrigem: [localStorage.getItem("filial-selecionada"), []],
        idFilialDestino: [localStorage.getItem("filial-selecionada"), []],
        cepEnderecoServico: [cte.ESCep, []],
        tipo: [cte.ESTipo, []],
        logradouro: [cte.ESLogradouro, []],
        numeroEndereco: [cte.ESNumero, []],
        complemento: [cte.ESComplemento, []],
        idEstadoColeta: ["", []] /* */,
        idCidadeColeta: ["", []] /* */,
        idEstadoDestinoServico: ["", []] /* */,
        idCidadeDestinoServico: ["", []] /* */,
        idCidadeServico: ["", []] /* */,
        idEstadoServico: ["", []] /* */,
        tipoServico: [cte.TipoServicoId, []],
        modal: [cte.ModalId, []],
        classificacaoServico: ["", []] /* */,
        motivo: [(cte as any).Motivo ?? (cte as any).motivo ?? "", []],

        outros: [cte.Outros || 0, []],
        baseDeCalculo: [cte.BaseDeCalculo || 0, []],
        freteTotal: [cte.Frete || 0, []],
        txEntrega: [cte.TaxaDeEntrega || 0, []],
        pedagio: [cte.Pedagio || 0, []],

        tst: [0, []],
        icmsIss: [cte.IcmsIss || 0, []],
        trt: [cte.Trt || 0, []],
        impostoArecolher: [cte.ImpostoARecolher || 0, []],
        tde: [cte.Tde || 0, []],
        frete: [cte.Frete || 0, []],
        aliquota: [cte.Aliquota || 0, []],
        cst: [cte.Cst || "", []],
        gris: [cte.Gris || 0, []],
        fretePeso: [cte.FretePeso || 0, []],
        despacho: [cte.Despacho || 0, []],
        freteValor: [cte.FreteValor || 0, []],
        taxaDeColeta: [cte.TaxaDeColeta || 0, []],
        taxaDeEntrega: [cte.TaxaDeEntrega || 0, []],
        freteExcedente: [cte.FreteExcedente || 0, []],
        chavePesquisa: ["", []],
      });

      // Tomador: usar TomadorServicoId se existir (usuário trocou); senão padrão = remetente
      const tomadorId = (cte as any).TomadorServicoId ?? (cte as any).TomadorId ?? cte.RemetenteId;
      if (tomadorId) {
        this.carregarTomador(tomadorId);
      }

      if (cte.DestinatarioId) {
        this.carregarDestinatario(cte.DestinatarioId);
      }

      if (cte.RemetenteId) {
        this.carregarRemetente(cte.RemetenteId);
      }
      if (this.form.get("cepEnderecoServico").value.length == 8) {
        this.consultarCep();
      }

      this.preencherEnderecoServicoAoEditar(cte);
      this.preencherLocaisColetaEDestinoAoEditar(cte);

      this.model.map((e) => {
        this.documentoService.getByChave(e.Chave).subscribe(async (ret) => {
          if (ret) {
            const nf = {
              tipoDoc: ret.chave.substr(20, 2) == "55" ? "NFe" : "CTe",
              tipoDocumentoId: ret.tipoDocumentoId,
              dataEmissao: ret.dataEmissao,
              numero: ret.numero,
              serie: ret.serie,
              chave: ret.chave,
              volumes: ret.documentoTotal?.volumes || 1,
              pesoLiquido: ret.documentoTotal?.pesoLiquido || 0,
              metragemCubica: ret.documentoTotal?.metragemCubica || 0,
              pesoBruto: ret.documentoTotal?.pesoBruto || 0,
              pesoCubado: ret.documentoTotal?.pesoCubado || 0,
              valorDaNota: ret.documentoTotal?.valorNota || 0,
              id: this.resolveTntDocumentoIdParaCompor(ret),
              remetenteId: (ret as any).remetenteId ?? (ret as any).RemetenteId,
              destinatarioId:
                (ret as any).destinatarioId ?? (ret as any).DestinatarioId,
            };
            this._nfes.push(nf);
            this.calculateTotaisNfes();
          }
        });
      });
    } else {
      this.form = this.fb.group({
        id: [this.model?.id],
        globalizado: [
          String(CTE_COMPOR_DEFAULTS.globalizadoNao),
          [],
        ],
        tenantId: [
          this.model?.tenantId ?? localStorage.getItem("tenant-selecionada"),
          [Validators.required],
        ],
        numero: [this.model?.numero, []],
        serie: [this.model?.serie, []],
        chave: [this.model?.chave, []],
        emissao: [this.model?.dataEmissao, []],
        tipoCteId: [CTE_COMPOR_DEFAULTS.tipoCteIdNaoSelecionado, []],
        tipoDeSevicoId: [CTE_COMPOR_DEFAULTS.tipoServicoIdNaoSelecionado, []],
        cfopCteId: [String(CTE_COMPOR_DEFAULTS.cfopCteId), []],
        status: ["AGUARDANDO ENVIO SEFAZ", []],
        protocolo: ["", []],
        tipoServicoPrestadoId: ["1", []],
        tipoEmissaoId: [String(CTE_COMPOR_DEFAULTS.tipoEmissaoNormal), []],
        idModal: [CTE_COMPOR_DEFAULTS.modalId, []],
        idFilialOrigem: [localStorage.getItem("filial-selecionada"), []],
        idFilialDestino: [localStorage.getItem("filial-selecionada"), []],
        cepEnderecoServico: ["", []],
        tipo: ["", []],
        modelo: ["57", []],

        logradouro: ["", []],
        complemento: ["", []],
        idEstadoColeta: ["", []],
        numeroEndereco: ["", []],
        idCidadeColeta: ["", []],
        idEstadoDestinoServico: ["", []],
        idCidadeDestinoServico: ["", []],
        idCidadeServico: ["", []],
        idEstadoServico: ["", []],
        tipoServico: ["", []],
        modal: ["", []],
        classificacaoServico: ["", []],
        motivo: ["", []],
        outros: [0, []],
        baseDeCalculo: [0, []],
        freteTotal: [0, []],
        frete: [0, []],
        txEntrega: [0, []],
        pedagio: [0, []],
        tst: [0, []],
        icmsIss: [0, []],
        trt: [0, []],
        impostoArecolher: [0, []],
        tde: [0, []],
        aliquota: [0, []],
        cst: ["0", []],
        gris: [0, []],
        fretePeso: [0, []],
        despacho: [0, []],
        freteValor: [0, []],
        taxaDeColeta: [0, []],
        taxaDeEntrega: [0, []],
        freteExcedente: [0, []],
        chavePesquisa: ["", []],
      });
    }
  }

  get f() {
    return this, this.form.controls;
  }

  async carregarTomador(pessoaId) {
    const id = pessoaId != null ? String(pessoaId) : "";
    if (!id) return;
    this.pessoaService.PessoaCompleta(id).subscribe((r) => {
      const p = this.firstPessoa(r);
      if (!p) return;
      this._dadosTomador = p;
      const t = p.Tipo ?? p.tipo ?? "";
      const log = p.Logradouro ?? p.logradouro ?? "";
      const num = p.Numero ?? p.numero ?? "";
      const comp = p.Complemento ?? p.complemento ?? "";
      const bairro = p.Bairro ?? p.bairro ?? "";
      const mun = p.Municipio ?? p.municipio ?? "";
      const uf = p.Uf ?? p.uf ?? "";
      const cep = p.Cep ?? p.cep ?? "";
      this._enderTomador = `${t}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");
      const contatos = (r && (r as any).pessoaContatos) ?? (r as any)?.PessoaContatos;
      if (contatos?.length) {
        const c = contatos[0];
        this._contatoTomador = `${c.nome ?? c.Nome} - ${c.valor ?? c.Valor}`;
      }
    });
  }

  async carregarExpedidor(pessoaId) {
    const id = pessoaId != null ? String(pessoaId) : "";
    if (!id) return;
    this.pessoaService.PessoaCompleta(id).subscribe((r) => {
      const p = this.firstPessoa(r);
      if (!p) return;
      this._dadosExpedidor = p;
      const t = p.Tipo ?? p.tipo ?? "";
      const log = p.Logradouro ?? p.logradouro ?? "";
      const num = p.Numero ?? p.numero ?? "";
      const comp = p.Complemento ?? p.complemento ?? "";
      const bairro = p.Bairro ?? p.bairro ?? "";
      const mun = p.Municipio ?? p.municipio ?? "";
      const uf = p.Uf ?? p.uf ?? "";
      const cep = p.Cep ?? p.cep ?? "";
      this._enderExpedidor = `${t}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");
      const contatos = (r && (r as any).pessoaContatos) ?? (r as any)?.PessoaContatos;
      if (contatos?.length) {
        const c = contatos[0];
        this._contatoExpedidor = `${c.nome ?? c.Nome} - ${c.valor ?? c.Valor}`;
      }
    });
  }

  async carregarRemetente(pessoaId) {
    const id = pessoaId != null ? String(pessoaId) : "";
    if (!id) return;
    this.pessoaService.PessoaCompleta(id).subscribe((r) => {
      const p = this.firstPessoa(r);
      if (!p) return;
      this._dadosRemetente = p;
      const t = p.Tipo ?? p.tipo ?? "";
      const log = p.Logradouro ?? p.logradouro ?? "";
      const num = p.Numero ?? p.numero ?? "";
      const comp = p.Complemento ?? p.complemento ?? "";
      const bairro = p.Bairro ?? p.bairro ?? "";
      const mun = p.Municipio ?? p.municipio ?? "";
      const uf = p.Uf ?? p.uf ?? "";
      const cep = p.Cep ?? p.cep ?? "";
      this._enderRemetente = `${t}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");
      const contatos = (r && (r as any).pessoaContatos) ?? (r as any)?.PessoaContatos;
      if (contatos?.length) {
        const c = contatos[0];
        this._contatoRemetente = `${c.nome ?? c.Nome} - ${c.valor ?? c.Valor}`;
      }
      if (!this._dadosTomador?.id && !this._dadosTomador?.Id) {
        this._dadosTomador = p;
        this._enderTomador = this._enderRemetente;
        this._contatoTomador = this._contatoRemetente;
      }
    });
  }

  async carregarRecebedor(pessoaId) {
    const id = pessoaId != null ? String(pessoaId) : "";
    if (!id) return;
    this.pessoaService.PessoaCompleta(id).subscribe((r) => {
      const p = this.firstPessoa(r);
      if (!p) return;
      this._dadosRecebedor = p;
      const t = p.Tipo ?? p.tipo ?? "";
      const log = p.Logradouro ?? p.logradouro ?? "";
      const num = p.Numero ?? p.numero ?? "";
      const comp = p.Complemento ?? p.complemento ?? "";
      const bairro = p.Bairro ?? p.bairro ?? "";
      const mun = p.Municipio ?? p.municipio ?? "";
      const uf = p.Uf ?? p.uf ?? "";
      const cep = p.Cep ?? p.cep ?? "";
      this._enderRecebedor = `${t}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");
      const contatos = (r && (r as any).pessoaContatos) ?? (r as any)?.PessoaContatos;
      if (contatos?.length) {
        const c = contatos[0];
        this._contatoRecebedor = `${c.nome ?? c.Nome} - ${c.valor ?? c.Valor}`;
      }
    });
  }

  async carregarDestinatario(pessoaId) {
    const id = pessoaId != null ? String(pessoaId) : "";
    if (!id) return;
    this.pessoaService.PessoaCompleta(id).subscribe((r) => {
      const p = this.firstPessoa(r);
      if (!p) return;
      this._dadosDestinatario = p;
      const t = p.Tipo ?? p.tipo ?? "";
      const log = p.Logradouro ?? p.logradouro ?? "";
      const num = p.Numero ?? p.numero ?? "";
      const comp = p.Complemento ?? p.complemento ?? "";
      const bairro = p.Bairro ?? p.bairro ?? "";
      const mun = p.Municipio ?? p.municipio ?? "";
      const uf = p.Uf ?? p.uf ?? "";
      const cep = p.Cep ?? p.cep ?? "";
      this._enderDestinatario = `${t}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");
      const contatos = (r && (r as any).pessoaContatos) ?? (r as any)?.PessoaContatos;
      if (contatos?.length) {
        const c = contatos[0];
        this._contatoDestinatario = `${c.nome ?? c.Nome} - ${c.valor ?? c.Valor}`;
      }
    });
  }
  _get_newModel() {
    const tnt = localStorage.getItem("tenant-selecionada");
    var ln = {
      tenantId: tnt,
      descricao: "",
    } as Ctes;
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.sefazPosEnvioResumo = null;
    this.principalsService.LoadCte(id).subscribe((p) => {
      const rows = Array.isArray(p)
        ? p
        : (p?.itens ?? p?.Itens ?? []);
      this.model = rows;
      const posRaw = p?.cteAtualizadoPosEnvio ?? p?.CteAtualizadoPosEnvio;
      this.sefazPosEnvioResumo = parseCteAtualizadoPosEnvio(posRaw);
      this.createForm();
    });
  }

  ResetForm() {
    this.model = null;
    this.mode = "zero";
  }

  Back() {
    this.ResetForm();
    this.form = null;
    var res = {
      mode: "back",
      result: "---",
    };
    this.OnCallBack.emit(res);
  }

  /**
   * Valida todos os requisitos antes de enviar o CT-e ao back-end.
   * O POST só deve ser feito quando `isValid === true`.
   */
  validateComporCteBeforeSave(): CteSaveValidationResult {
    const issues: CteSaveValidationIssue[] = [];

    const tntRaw = localStorage.getItem("tenant-selecionada");
    if (!tntRaw?.trim()) {
      issues.push({
        key: "TENANT",
        message: "Selecione o tenant (empresa).",
      });
    }

    const filialRaw = localStorage.getItem("filial-selecionada");
    if (!filialRaw?.trim()) {
      issues.push({
        key: "FILIAL",
        message: "Selecione a filial.",
      });
    }

    if (!this.form) {
      issues.push({
        key: "FORM",
        message: "Formulário não inicializado.",
      });
      return { isValid: false, issues };
    }

    const tenantCtrl = this.form.controls["tenantId"];
    if (tenantCtrl && tenantCtrl.invalid) {
      issues.push({
        key: "TENANT_FORM",
        message: "Tenant no formulário é obrigatório.",
      });
    }

    if (!this._nfes?.length) {
      issues.push({
        key: "NFES",
        message: "Inclua ao menos um documento (NF-e) ao CT-e.",
      });
    }

    const tomadorRaw =
      this._dadosTomador?.Id ?? (this._dadosTomador as any)?.id;
    if (tomadorRaw == null || tomadorRaw === "") {
      issues.push({
        key: "TOMADOR",
        message: "Defina o tomador do serviço.",
      });
    }

    const fallbackRem =
      this._dadosRemetente?.Id ?? (this._dadosRemetente as any)?.id;
    const fallbackDest =
      this._dadosDestinatario?.Id ?? (this._dadosDestinatario as any)?.id;
    const emitenteRaw =
      this._pessoa?.id ?? this._tenant?.pessoa?.id;

    if (toGuidString(fallbackRem) === EMPTY_GUID) {
      issues.push({
        key: "REMETENTE",
        message: "Defina o remetente do CT-e.",
      });
    }
    if (toGuidString(fallbackDest) === EMPTY_GUID) {
      issues.push({
        key: "DESTINATARIO",
        message: "Defina o destinatário do CT-e.",
      });
    }
    if (toGuidString(emitenteRaw) === EMPTY_GUID) {
      issues.push({
        key: "EMITENTE",
        message:
          "Emitente não disponível. Aguarde o carregamento da filial selecionada ou verifique as preferências (filial).",
      });
    }

    if (this._nfes?.length) {
      this._nfes.forEach((row: any, idx: number) => {
        const ref =
          row?.chave ??
          row?.Chave ??
          row?.numero ??
          row?.Numero ??
          `documento ${idx + 1}`;
        try {
          const d = mapToDocumentoSelecionadoCompor(row);
          if (!(d.chave ?? "").toString().trim()) {
            issues.push({
              key: "CHAVE_DOC",
              message: `Chave da NF ausente para o documento (${ref}).`,
            });
          }
        } catch (e: any) {
          issues.push({
            key: "DOCUMENTO_MAP",
            message:
              e?.message ??
              `Erro ao validar documento (${ref}).`,
          });
        }
      });
    }

    const modalId = toIntOrNull(this.form.controls["idModal"].value);
    if (modalId == null || modalId === 0) {
      issues.push({
        key: "MODAL",
        message:
          "Selecione o modal do CT-e (Id deve existir na tabela Modal / FK em DocumentoCTe).",
      });
    }

    const tipoCteId = toIntOrNull(this.form.controls["tipoCteId"].value);
    // 0 = CTe Normal (registro válido em TipoCTe; não tratar como "não selecionado").
    if (tipoCteId == null) {
      issues.push({
        key: "TIPO_CTE",
        message:
          "Informe o tipo de CT-e (Id deve existir na tabela TipoCTe / vínculo DocumentoCTe).",
      });
    }

    const tipoServicoId = toIntOrNull(
      this.form.controls["tipoDeSevicoId"].value
    );
    // 0 = registro válido em TipoServico (padrão da tabela; no XML cai em tpServ normal).
    if (tipoServicoId == null) {
      issues.push({
        key: "TIPO_SERVICO",
        message:
          "Informe o tipo de serviço (Id deve existir na tabela TipoServico).",
      });
    }

    const tipoServicoPrestado = toIntOrNull(
      this.form.controls["tipoServicoPrestadoId"].value
    );
    if (tipoServicoPrestado == null || tipoServicoPrestado === 0) {
      issues.push({
        key: "SERVICO_PRESTADO",
        message:
          "Selecione o serviço prestado (deve existir na tabela TipoServicoPrestado no banco).",
      });
    }

    const tipoEmissaoVal = toIntOrNull(
      this.form.controls["tipoEmissaoId"]?.value
    );
    if (
      tipoEmissaoVal === 0 ||
      (tipoEmissaoVal != null && tipoEmissaoVal < 1)
    ) {
      issues.push({
        key: "TIPO_EMISSAO",
        message:
          "O tipo de emissão do CT-e deve ser um Id válido na tabela TipoEmissão (não use 0). Emissão normal costuma ser 1.",
      });
    }

    const cfopId = toIntOrNull(this.form.controls["cfopCteId"].value);
    if (cfopId == null || cfopId === 0) {
      issues.push({
        key: "CFOP",
        message:
          "Selecione o CFOP do CT-e (Id deve existir na tabela CfopCte / FK em DocumentoCTe).",
      });
    }

    const munIni = toIntOrNull(this.form.controls["idCidadeColeta"].value);
    if (munIni == null || munIni === 0) {
      issues.push({
        key: "MUNICIPIO_COLETA",
        message:
          "Informe o município de início do transporte (Id deve existir em Município / FK MunicipioInicioTransporteId).",
      });
    }

    const munFim = toIntOrNull(
      this.form.controls["idCidadeDestinoServico"].value
    );
    if (munFim == null || munFim === 0) {
      issues.push({
        key: "MUNICIPIO_DESTINO",
        message:
          "Informe o município de término do transporte (Id deve existir em Município / FK MunicipioFinalTransporteId).",
      });
    }

    return { isValid: issues.length === 0, issues };
  }

  private apresentarProblemasValidacaoCte(result: CteSaveValidationResult): void {
    this.notifier.openValidationListModal(result.issues);
  }

  async SaveEnd() {
    try {
      const validation = this.validateComporCteBeforeSave();
      if (!validation.isValid) {
        this.apresentarProblemasValidacaoCte(validation);
        return;
      }

      const tnt = localStorage.getItem("tenant-selecionada").toString();
      const filial = localStorage.getItem("filial-selecionada");

      const tomadorRaw =
        this._dadosTomador?.Id ?? (this._dadosTomador as any)?.id;

      const fallbackRem =
        this._dadosRemetente?.Id ?? (this._dadosRemetente as any)?.id;
      const fallbackDest =
        this._dadosDestinatario?.Id ?? (this._dadosDestinatario as any)?.id;
      const emitenteRaw =
        this._pessoa?.id ?? this._tenant?.pessoa?.id;

      const documentoSelecionados = this._nfes.map((row: any) =>
        mapToDocumentoSelecionadoCompor(row)
      );

      const editId =
        this.editMode && this.idCte != null && this.idCte !== ""
          ? String(this.idCte)
          : null;

      const tipoServicoPrestado = toIntOrNull(
        this.form.controls["tipoServicoPrestadoId"].value
      );

      const sendObject: ModelCteCompor = {
        id: editId,
        cteId: editId,
        tomadorServicoId: String(tomadorRaw),
        remetenteId: toGuidString(fallbackRem),
        destintarioId: toGuidString(fallbackDest),
        emitenteId: toGuidString(emitenteRaw),
        expedidorId: toGuidOrNull(
          this._dadosExpedidor?.Id ?? (this._dadosExpedidor as any)?.id
        ),
        recebedorId: toGuidOrNull(
          this._dadosRecebedor?.Id ?? (this._dadosRecebedor as any)?.id
        ),
        filialId: toIntOrNull(filial),
        filialOrigemId: toIntOrNull(this.form.controls["idFilialOrigem"].value),
        filiaDestinolId: toIntOrNull(
          this.form.controls["idFilialDestino"].value
        ),
        modoGeracao: CTE_COMPOR_DEFAULTS.modoGeracaoUmCtePorNfe,
        globalizado:
          toIntOrNull(this.form.controls["globalizado"].value) ??
          CTE_COMPOR_DEFAULTS.globalizadoNao,
        modalId: toIntOrNull(this.form.controls["idModal"].value),
        tipoCteId: toIntOrNull(this.form.controls["tipoCteId"].value),
        tipoServicoId: toIntOrNull(this.form.controls["tipoDeSevicoId"].value),
        tipoEmissaoId:
          toIntOrNull(this.form.controls["tipoEmissaoId"]?.value) ??
          CTE_COMPOR_DEFAULTS.tipoEmissaoNormal,
        servicoPestadoId: tipoServicoPrestado,
        cfopId: toIntOrNull(this.form.controls["cfopCteId"].value),
        classificacaoServicoId: tipoServicoPrestado,
        documentoSelecionados,
        municipioInicioTransporteId: toIntOrNull(
          this.form.controls["idCidadeColeta"].value
        ),
        municipioFinalTransporteId: toIntOrNull(
          this.form.controls["idCidadeDestinoServico"].value
        ),
        documentoFrete: {
          Gris: toDecimalOrNull(this.form.controls["gris"].value) ?? 0,
          Frete: toDecimalOrNull(this.form.controls["freteTotal"].value) ?? 0,
          FretePeso: toDecimalOrNull(this.form.controls["fretePeso"].value) ?? 0,
          Outros: toDecimalOrNull(this.form.controls["outros"].value) ?? 0,
          FreteValor: toDecimalOrNull(this.form.controls["freteValor"].value) ?? 0,
          FreteExcedente:
            toDecimalOrNull(this.form.controls["freteExcedente"].value) ?? 0,
          Despacho: toDecimalOrNull(this.form.controls["despacho"].value) ?? 0,
          Pedagio: toDecimalOrNull(this.form.controls["pedagio"].value) ?? 0,
          TaxaDeColeta:
            toDecimalOrNull(this.form.controls["taxaDeColeta"].value) ?? 0,
          TaxaDeEntrega:
            toDecimalOrNull(this.form.controls["taxaDeEntrega"].value) ?? 0,
          Trt: toDecimalOrNull(this.form.controls["trt"].value) ?? 0,
          Aliquota: toDecimalOrNull(this.form.controls["aliquota"].value) ?? 0,
          BaseDeCalculo:
            toDecimalOrNull(this.form.controls["baseDeCalculo"].value) ?? 0,
          Tde: toDecimalOrNull(this.form.controls["tde"].value) ?? 0,
          IcmsIss: toDecimalOrNull(this.form.controls["icmsIss"].value) ?? 0,
          ImpostoARecolher: toDecimalOrNull(
            this.form.controls["impostoArecolher"].value
          ) ?? 0,
          Cst: (this.form.controls["cst"].value ?? "").toString(),
        },
      };

      this.submitted = true;
      this.documentoService
        .gravarCte(sendObject, tnt)
        .subscribe((cte) => {
          const ok = cte?.sucesso === true || cte?.Sucesso === true;
          if (!ok) {
            this.notifier.openToast(
              cte?.mensagem ?? cte?.Mensagem ?? "Erro ao salvar.",
              "Salvar CT-e",
              "error"
            );
            return;
          }
          this.notifier.openToast(
            cte?.mensagem ?? cte?.Mensagem ?? "CT-e salvo.",
            "Salvar CT-e",
            "success"
          );
          const tid =
            cte?.tntDocumentoCTeId ??
            cte?.TntDocumentoCTeId ??
            (cte as any)?.tntDocumentoCteId;
          if (tid != null && String(tid).trim() !== "") {
            this.idCte = String(tid);
            this.editMode = true;
          }
          this.OnCallBack.emit({ mode: "saved", result: cte });
        });
    } catch (erro) {
      console.log(erro);
    }
  }

  _ufs: any[];
  _filiais: any[];
  _modalCte: any[];
  LoadSelects() {
    this.documentoService.getModalCte().subscribe((serv) => {
      this._modalCte = serv;
    });

    this.documentoService.getEstados().subscribe((e) => {
      this._ufs = e;
    });

    this.filialService
      .LoadByEmpresaId(localStorage.getItem("tenant-selecionada"))
      .subscribe((f) => {
        this._filiais = f;
      });

    this.documentoService.getTipoServico().subscribe((serv) => {
      this._tipoDeSevicos = serv;
    });

    this.documentoService.getTipoCte().subscribe((serv) => {
      this._tipoCte = serv;
    });

    this.documentoService.getCfopCte().subscribe((serv) => {
      this._cfopCte = serv;
    });

    this.documentoService.GetServicoPrestado().subscribe((serv) => {
      this._servicoPrestado = serv;
    });

    //emitente
    const emitente = this.filialService
      .Load(Number(localStorage.getItem("filial-selecionada")))
      .subscribe((ret) => {
        if (ret) {
          this._tenant = ret;

          this.pessoaService.Load(ret.pessoa.id).subscribe((p) => {
            this._pessoa = p;

            if (p && p.pessoaEnderecos.length) {
              const end = p.pessoaEnderecos[0].endereco;
              this._enderEmitente = `${end.tipo} ${end.logradouro} ${end.numero} - ${end.nomeBairro} - ${end.nomeMunicipio} - ${end.cep}`;

              const eder = this.principalsService
                .retornarEndereco(end.cep)
                .subscribe((r) => {
                  let c = r;
                  if (this.form) {
                    this.form.controls["idEstadoColeta"].setValue(c.idEstado);

                    this.documentoService
                      .getMunicipiosByEstado(
                        this.form.controls["idEstadoColeta"].value
                      )
                      .subscribe((es) => {
                        this._cidadesCLUf = es;
                        this.form.controls["idCidadeColeta"].setValue(
                          end.municipioId
                        );
                      });
                  }
                });
            }

            if (p && p.pessoaContatos.length) {
              this._contatoEmitente = `${p.pessoaContatos[0].nome} - ${p.pessoaContatos[0].valor}`;
            }
          });
        }
      });
  }

  tot_nfesMetragemCubica = 0.0;
  tot_volumes;
  tot_pesoLiquido = 0.0;
  tot_pesoBruto = 0.0;

  tot_pesoCubado = 0.0;
  tot_valorDaNota = 0.0;

  async calculateTotaisNfes() {
    this.tot_pesoLiquido = this._nfes.reduce((accumulator, item) => {
      this.tot_nfesMetragemCubica = this._nfes.reduce((accumulator, item) => {
        return (accumulator += item.metragemCubica);
      }, 0);
      this.tot_volumes = this._nfes.reduce((accumulator, item) => {
        return (accumulator += item.volumes);
      }, 0);

      return (accumulator += item.pesoLiquido);
    }, 0);

    this.tot_pesoBruto = this._nfes.reduce((accumulator, item) => {
      return (accumulator += item.pesoBruto);
    }, 0);

    this.tot_pesoCubado = this._nfes.reduce((accumulator, item) => {
      return (accumulator += item.pesoCubado);
    }, 0);

    this.tot_valorDaNota = this._nfes.reduce((accumulator, item) => {
      return (accumulator += item.valorDaNota);
    }, 0);
  }

  deleteNfe(obj) {
    if (confirm("Tem certeza que deseja apagar a NFe " + obj.numero + "?")) {
      this._nfes = this._nfes.filter((e) => {
        return e.id != obj.id;
      });
    }
    this.calculateTotaisNfes();
  }

  /** Retorna o primeiro item se for array, ou o próprio valor (resposta API pode ser objeto ou array). */
  private firstPessoa(r: any): any {
    if (r == null) return null;
    return Array.isArray(r) ? r[0] : r;
  }

  /**
   * Após localizar NF-e por chave (44 posições): preenche tenant do formulário.
   * Tipo de CT-e e tipo de serviço permanecem no default (0) até o usuário escolher.
   */
  private preencherCamposComporAposCarregarDocumento(ret: any): void {
    if (!this.form) {
      return;
    }

    const doc1 = ret?.documento1s?.[0] ?? ret?.Documento1s?.[0];
    const tenantDoc = doc1?.tenantId ?? doc1?.TenantId;
    const tntLs = localStorage.getItem("tenant-selecionada");
    if (
      tenantDoc != null &&
      String(tenantDoc).trim() &&
      String(tenantDoc) !== "00000000-0000-0000-0000-000000000000"
    ) {
      this.form.controls["tenantId"].setValue(String(tenantDoc));
    } else if (tntLs?.trim()) {
      this.form.controls["tenantId"].setValue(tntLs);
    }

    this.changer.detectChanges();
  }

  /** Id de tnt.Documento para o tenant atual; prioriza campo explícito da API GetByChave. */
  private resolveTntDocumentoIdParaCompor(ret: any): string {
    const fromApi =
      ret?.tntDocumentoId ?? ret?.TntDocumentoId;
    if (fromApi != null && fromApi !== "") {
      return String(fromApi);
    }
    const tenantId = (localStorage.getItem("tenant-selecionada") || "").toString();
    const d1s = ret?.documento1s ?? ret?.Documento1s ?? [];
    if (Array.isArray(d1s)) {
      const match = d1s.find(
        (x: any) =>
          String(x.tenantId ?? x.TenantId ?? "") === tenantId
      );
      const tntId = match?.id ?? match?.Id;
      if (tntId != null && tntId !== "") {
        return String(tntId);
      }
    }
    return String(ret?.id ?? ret?.Id ?? "");
  }

  async pesquisarNfe(searched) {
    const chavePesquisa = (this.form.get("chavePesquisa").value || "").toString().trim();

    if (!chavePesquisa) {
      alert("Informe a Chave ou Número de um documento");
      return;
    }

    if (chavePesquisa.length === 44) {
      this.documentoService.getByChave(chavePesquisa).subscribe(async (ret) => {
        if (!ret) {
          this.notifier?.openToast?.("Documento não encontrado para a chave informada.", "Aviso", "warning")
            ?? alert("Documento não encontrado para a chave informada.");
          return;
        }

        this.preencherCamposComporAposCarregarDocumento(ret);

        const nf = {
          tipoDoc: (ret.chave || "").substring(20, 22) == "55" ? "NF-e" : "CT-e",
          tipoDocumentoId: ret.tipoDocumentoId,
          dataEmissao: ret.dataEmissao,
          numero: ret.numero,
          serie: ret.serie,
          chave: ret.chave,
          volumes: ret.documentoTotal?.volumes || 1,
          pesoLiquido: ret.documentoTotal?.pesoLiquido || 0,
          metragemCubica: ret.documentoTotal?.metragemCubica || 0,
          pesoBruto: ret.documentoTotal?.pesoBruto || 0,
          pesoCubado: ret.documentoTotal?.pesoCubado || 0,
          valorDaNota: ret.documentoTotal?.valorNota || 0,
          id: this.resolveTntDocumentoIdParaCompor(ret),
          remetenteId: (ret as any).remetenteId ?? (ret as any).RemetenteId,
          destinatarioId:
            (ret as any).destinatarioId ?? (ret as any).DestinatarioId,
        };
        this._nfes.push(nf);
        this.calculateTotaisNfes();
        this.form.controls["chavePesquisa"].setValue("");

        const remetenteId = (ret as any).remetenteId ?? (ret as any).RemetenteId;
        const destinatarioId = (ret as any).destinatarioId ?? (ret as any).DestinatarioId;

        if (this._nfes.length === 1 && (remetenteId || destinatarioId)) {
          if (remetenteId) {
            const idRem = typeof remetenteId === "string" ? remetenteId : (remetenteId?.toString?.() ?? "");
            this.pessoaService.PessoaCompleta(idRem).subscribe((r) => {
              const p = this.firstPessoa(r);
              if (p) {
                this._dadosRemetente = p;
                this._dadosTomador = p;
                const tipo = p.Tipo ?? p.tipo ?? "";
                const log = p.Logradouro ?? p.logradouro ?? "";
                const num = p.Numero ?? p.numero ?? "";
                const comp = p.Complemento ?? p.complemento ?? "";
                const bairro = p.Bairro ?? p.bairro ?? "";
                const mun = p.Municipio ?? p.municipio ?? "";
                const uf = p.Uf ?? p.uf ?? "";
                const cep = p.Cep ?? p.cep ?? "";
                const ender = `${tipo}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");
                this._enderRemetente = ender;
                this._enderTomador = ender;
              }
            });
          }

          if (destinatarioId) {
            const idDest = typeof destinatarioId === "string" ? destinatarioId : (destinatarioId?.toString?.() ?? "");
            this.pessoaService.PessoaCompleta(idDest).subscribe((d) => {
              const dest = this.firstPessoa(d);
              if (!dest) return;

              this._dadosDestinatario = dest;
              const tipo = dest.Tipo ?? dest.tipo ?? "";
              const log = dest.Logradouro ?? dest.logradouro ?? "";
              const num = dest.Numero ?? dest.numero ?? "";
              const comp = dest.Complemento ?? dest.complemento ?? "";
              const bairro = dest.Bairro ?? dest.bairro ?? "";
              const mun = dest.Municipio ?? dest.municipio ?? "";
              const uf = dest.Uf ?? dest.uf ?? "";
              const cep = dest.Cep ?? dest.cep ?? "";
              this._enderDestinatario = `${tipo}  ${log}, ${num}  - ${comp || ""} - ${bairro} - ${mun}  ${uf}  -${cep}`.replace("- - ", "-");

              this.form.controls["cepEnderecoServico"].setValue(cep);
              this.form.controls["tipo"].setValue(tipo);
              this.form.controls["logradouro"].setValue(log);
              this.form.controls["numero"].setValue(num);
              this.form.controls["complemento"].setValue(comp);

              const nomeUf = dest.Uf ?? dest.uf ?? "";
              const aplicarEnderecoServico = (estados: any[]) => {
                const findUf = estados.find((e) => (e.uf || e.Uf || "") === nomeUf);
                if (!findUf || !this.form) return;
                const idEstado = findUf.id ?? findUf.Id;
                this.form.controls["idEstadoServico"].setValue(idEstado);
                this.documentoService.getMunicipiosByEstado(idEstado).subscribe((f) => {
                  this._cidadesEstadosServicos = f ?? [];
                  this._cidadesDestinoServicoUf = this._cidadesEstadosServicos;
                  const idMun = dest.MunicipioId ?? dest.municipioId;
                  if (idMun != null) {
                    this.form.controls["idCidadeServico"].setValue(idMun);
                    this.form.controls["idEstadoDestinoServico"].setValue(idEstado);
                    this.form.controls["idCidadeDestinoServico"].setValue(idMun);
                  }
                });
              };

              if (this._ufs?.length) {
                aplicarEnderecoServico(this._ufs);
              } else {
                this.documentoService.getEstados().subscribe((estados) => {
                  this._ufs = estados ?? [];
                  aplicarEnderecoServico(this._ufs);
                });
              }
              this.calculateTotaisNfes();
            });
          }
        }
      });
    } else {
      if (searched) this.openModalDocs(this.modalPesquisaDocumentos);
    }
    if (this._nfes.length) {
      await this.calculateTotaisNfes();
    }
  }

  public importarFornecedorXML() {
    let chavePesquisa = this.form.get("chavePesquisa").value;

    if (chavePesquisa.length === 44) {
      const q = this._nfes.find((e) => {
        return e.chave === chavePesquisa;
      });
    }

    try {
      this.documentoService
        .importarFornecedorXML(
          chavePesquisa,
          localStorage.getItem("tenant-selecionada")
        )
        .subscribe((e) => {
          if (e) {
            this.form.controls["chavePesquisa"].setValue(chavePesquisa);
            this.pesquisarNfe(false);
            alert("NFe Importada com sucesso.");
          }
        });
    } catch (err) { }
  }

  /** Preenche UF e Município do painel Endereço do serviço ao editar CT-e (backend envia ESUf e ESMunicipioId). */
  private preencherEnderecoServicoAoEditar(cte: any): void {
    const uf = cte?.ESUf ?? cte?.esUf ?? "";
    const municipioId = cte?.ESMunicipioId ?? cte?.esMunicipioId ?? null;
    if (!uf && municipioId == null) return;

    const aplicarUfEMunicipio = (estados: any[]) => {
      if (!estados?.length) return;
      const findUf = estados.find((e) => (e.uf || e.Uf || e.nome || "") === uf);
      if (!findUf) return;
      const idEstado = findUf.id ?? findUf.Id;
      this.form.controls["idEstadoServico"].setValue(idEstado);
      this.documentoService.getMunicipiosByEstado(idEstado).subscribe((muns) => {
        this._cidadesEstadosServicos = muns ?? [];
        if (municipioId != null) {
          this.form.controls["idCidadeServico"].setValue(municipioId);
        }
      });
    };

    if (this._ufs?.length) {
      aplicarUfEMunicipio(this._ufs);
    } else {
      this.documentoService.getEstados().subscribe((estados) => {
        this._ufs = estados ?? [];
        aplicarUfEMunicipio(this._ufs);
      });
    }
  }

  /** Preenche UF e Município dos painéis Local de Coleta e Destino do serviço ao editar CT-e. */
  private preencherLocaisColetaEDestinoAoEditar(cte: any): void {
    const ufColeta = cte?.UfInicioId ?? cte?.ufInicioId ?? "";
    const municipioColetaId = cte?.MunicipioInicioTransporteId ?? cte?.MunicipioInicioId ?? cte?.municipioInicioTransporteId ?? cte?.municipioInicioId ?? null;
    const ufDestino = cte?.UfFinalId ?? cte?.ufFinalId ?? "";
    const municipioDestinoId = cte?.MunicipioFinalTransporteId ?? cte?.MunicipioFinalId ?? cte?.municipioFinalTransporteId ?? cte?.municipioFinalId ?? null;

    const preencherUmLocal = (
      estados: any[],
      uf: string,
      municipioId: number | string | null,
      idEstadoControl: string,
      idCidadeControl: string,
      cidadesRef: string
    ) => {
      if (!uf && municipioId == null) return;
      const findUf = estados.find((e) => (e.uf || e.Uf || e.nome || "") === uf);
      if (!findUf) return;
      const idEstado = findUf.id ?? findUf.Id;
      this.form.controls[idEstadoControl].setValue(idEstado);
      this.documentoService.getMunicipiosByEstado(idEstado).subscribe((muns) => {
        (this as any)[cidadesRef] = muns ?? [];
        if (municipioId != null) {
          this.form.controls[idCidadeControl].setValue(municipioId);
        }
      });
    };

    const aplicarComEstados = (estados: any[]) => {
      if (ufColeta || municipioColetaId != null) {
        preencherUmLocal(estados, ufColeta, municipioColetaId, "idEstadoColeta", "idCidadeColeta", "_cidadesCLUf");
      }
      if (ufDestino || municipioDestinoId != null) {
        preencherUmLocal(estados, ufDestino, municipioDestinoId, "idEstadoDestinoServico", "idCidadeDestinoServico", "_cidadesDestinoServicoUf");
      }
    };

    if (this._ufs?.length) {
      aplicarComEstados(this._ufs);
    } else {
      this.documentoService.getEstados().subscribe((estados) => {
        this._ufs = estados ?? [];
        aplicarComEstados(this._ufs);
      });
    }
  }

  _cidadesCLUf: any[];
  public onChangeLocalColetaUf(event: Event) {
    this.form.controls["idEstadoColeta"].setValue(
      (event.target as HTMLSelectElement).value
    );

    this.documentoService
      .getMunicipiosByEstado(this.form.controls["idEstadoColeta"].value)
      .subscribe((e) => {
        this._cidadesCLUf = e;
      });
  }

  _cidadesDestinoServicoUf: any[];
  public onChangeLocalDestinoServicoUf(event: Event) {
    this.form.controls["idEstadoDestinoServico"].setValue(
      (event.target as HTMLSelectElement).value
    );

    this.documentoService
      .getMunicipiosByEstado(this.form.controls["idEstadoDestinoServico"].value)
      .subscribe((e) => {
        this._cidadesDestinoServicoUf = e;
      });
  }
  _cidadesEstadosServicos: any[];
  public onChangeServicoUf(event: Event) {
    this.form.controls["idEstadoServico"].setValue(
      (event.target as HTMLSelectElement).value
    );

    this.documentoService
      .getMunicipiosByEstado(this.form.controls["idEstadoServico"].value)
      .subscribe((e) => {
        this._cidadesEstadosServicos = e;
      });
  }

  public normalizeMoneyField(controlName: string): void {
    const ctrl = this.form?.controls?.[controlName];
    if (!ctrl) return;

    const parsed = toDecimalOrNull(ctrl.value);
    if (parsed == null) {
      ctrl.setValue("", { emitEvent: false });
      return;
    }

    // Normaliza para exatamente 2 casas decimais no input mascarado.
    ctrl.setValue(Number(parsed.toFixed(2)), { emitEvent: false });
  }

  public preventDotOnMoney(event: KeyboardEvent): void {
    if (event.key === ".") {
      event.preventDefault();
    }
  }

  public calcularFrete() {
    const sendObject = {
      tabelaFreteRotaModalId: 1,
      valorNota: 1,
      pesoBruto: 1,
      metragemCubica: 1,
    };

    const retFrete = this.principalsService
      .calcularFrete(sendObject)
      .subscribe((rt) => {
        return rt;
      });
  }

  itensGridRotas = [];
  localizarRotaFrete() {
    const sendObject = {
      tabelaFreteRotaModalId: 0,
      tomadorServicoId: this._dadosTomador?.Id,
      modalId: 0,
      remetenteId: this.model.remetenteId,
      regiaoOrigemId: 0,
      filialOrigemId: 0,
      municipioInicioTransporteId: 0,
      destinatarioId: this.model.destinatarioId,
      regiaoDestinoId: 0,
      filialDestinoId: 0,
      municipioFinalTransporteId: 0,
    };
    const possibles = this.principalsService
      .buscarRotas(sendObject)
      .subscribe((rt) => {
        console.log(rt);
        this.itensGridRotas = rt;
      });
  }

  itensGridDocumentos = [];
  localizardocumentos() {
    const possibles = this.documentoService
      .getByAny(this.form.controls["chavePesquisa"].value)
      .subscribe((rt) => {
        console.log(rt);
        this.itensGridDocumentos = rt;
      });
  }

  cancelarCte() {
    const cteCancel = this.principalsService
      .cancelarCte({
        tenantId: localStorage.getItem("tenant-selecionada"),
        filialId: localStorage.getItem("filial-selecionada"),
        tntDocumentoCTeId: this.idCte,
        justificativa: "Cancelamento do cte",
      })
      .subscribe((e) => {
        console.log(e);
      });
  }

  private exibirErroEnvioSefaz(payload: any) {
    const msg = payload?.mensagem ?? payload?.Mensagem ?? "Falha ao enviar CT-e para SEFAZ.";
    const erros = payload?.erros ?? payload?.Erros ?? [];

    if (Array.isArray(erros) && erros.length > 0) {
      const issues = erros.map((x: any, idx: number) => {
        const tag = x?.tag ?? x?.Tag;
        const campo = x?.campo ?? x?.Campo;
        const fase = x?.fase ?? x?.Fase;
        const detalhe = x?.mensagem ?? x?.Mensagem ?? msg;
        const prefixo = [fase, campo, tag].filter(Boolean).join(" | ");
        return {
          key: `SEFAZ_${idx + 1}`,
          message: prefixo ? `${prefixo}: ${detalhe}` : detalhe,
        };
      });
      this.notifier.openValidationListModal(issues);
      return;
    }

    this.notifier.openToast(msg, "Enviar SEFAZ", "error");
  }

  abrirModalPosEnvioSefaz(content: TemplateRef<any>): void {
    if (!this.sefazPosEnvioResumo) {
      this.notifier.openToast(
        "Envie o CT-e para SEFAZ para carregar os detalhes.",
        "Detalhes SEFAZ",
        "warning"
      );
      return;
    }
    this.modalService.open(content, { size: "lg", scrollable: true });
  }

  /** Atualiza número, chave, emissão, status, protocolo, motivo e guarda dados para o modal. */
  private aplicarRetornoPosEnvioSefaz(payload: any): void {
    const raw =
      payload?.cteAtualizadoPosEnvio ?? payload?.CteAtualizadoPosEnvio;
    const pos = parseCteAtualizadoPosEnvio(raw);
    this.sefazPosEnvioResumo = pos;
    if (!pos || !this.form) {
      return;
    }
    const patch: Record<string, unknown> = {};
    if (pos.numeroCte != null && String(pos.numeroCte).trim() !== "") {
      patch.numero = String(pos.numeroCte);
    }
    if (pos.chaveCte?.trim()) {
      patch.chave = pos.chaveCte.trim();
    }
    if (pos.protocolo?.trim()) {
      patch.protocolo = pos.protocolo.trim();
    }
    if (pos.motivo != null) {
      patch.motivo = pos.motivo;
    }
    if (pos.dataEmissao) {
      const d = new Date(pos.dataEmissao as string);
      if (!Number.isNaN(d.getTime())) {
        patch.emissao = d;
      }
    }
    const cstat = (pos.cTeStatusSefazId ?? "").toString().trim();
    const motivo = (pos.motivo ?? "").toString().trim();
    if (cstat) {
      patch.status = motivo ? `cStat ${cstat} — ${motivo}` : `cStat ${cstat}`;
    } else if (motivo) {
      patch.status = motivo;
    }
    this.form.patchValue(patch);
    this.changer.detectChanges();
  }

  private abrirDactePdf(payload: any): void {
    const base64 = payload?.dactePdfBase64 ?? payload?.DactePdfBase64;
    if (!base64) return;

    try {
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      window.open(url, "_blank");
      setTimeout(() => window.URL.revokeObjectURL(url), 60000);
    } catch (err) {
      console.error("Falha ao abrir DACTe PDF", err);
      this.notifier.openToast(
        "CT-e autorizado, mas não foi possível abrir o DACTe PDF.",
        "DACTe",
        "warning"
      );
    }
  }

  enviarSefaz() {
    const envioSefaz = this.principalsService
      .enviarSefaz({
        tenantId: localStorage.getItem("tenant-selecionada"),
        filialId: localStorage.getItem("filial-selecionada"),
        tntDocumentoCTeId: this.idCte,
        justificativa: "",
        ShowDacte: true,
      })
      .subscribe({
        next: (e) => {
          if (e?.sucesso === false || e?.Sucesso === false) {
            this.exibirErroEnvioSefaz(e);
            return;
          }
          this.aplicarRetornoPosEnvioSefaz(e);
          this.abrirDactePdf(e);
          this.notifier.openToast(
            e?.mensagem ?? e?.Mensagem ?? "CT-e enviado para SEFAZ com sucesso.",
            "Enviar SEFAZ",
            "success"
          );
        },
        error: (err) => {
          this.exibirErroEnvioSefaz(err?.error ?? err);
        },
      });
  }

  openModalRotas(content) {
    this.modalService.open(content, {
      size: "lg",
    });
    this.localizarRotaFrete();
  }

  openModalDocs(content) {
    this.modalService.open(content, {
      size: "lg",
    });
    if (this.form.controls["chavePesquisa"].value !== "")
      this.localizardocumentos();
  }

  openModalDocsSel(content) {
    if (this.form.controls["chavePesquisa"].value === "") {
      alert("Informe uma Chave ou Número do Documento");
      return;
    }

    this.modalService.open(content, {
      size: "lg",
    });
    this.localizardocumentos();
  }

  selectRoute(obj) {
    alert(
      "rota selecionada: " +
      obj.tabelaFreteRotaModalId +
      " Modal:" +
      obj.nomeModal
    );
  }

  populaDadosForm(e) {
    try {
      this.form.controls["tipo"].setValue(e.street.split(" ")[0]);
    }
    catch (e) { }
    this.form.controls["idEstadoServico"].setValue(e.idEstado);
    this.form.controls["idEstadoDestinoServico"].setValue(e.idEstado);

    this.documentoService
      .getMunicipiosByEstado(this.form.controls["idEstadoServico"].value)
      .subscribe((es) => {
        this._cidadesEstadosServicos = es;
        this.form.controls["idCidadeServico"].setValue(e.idMunicipio);
      });

    this.documentoService
      .getMunicipiosByEstado(this.form.controls["idEstadoServico"].value)
      .subscribe((es) => {
        this._cidadesDestinoServicoUf = es;
        this.form.controls["idCidadeDestinoServico"].setValue(e.idMunicipio);
      });

    try {
      this.form.controls["logradouro"].setValue(
        e.street.replace(e.street.split(" ")[0], "")
      );
    }
    catch (e) { }
  }
  consultarCep() {
    const cep = this.form.get("cepEnderecoServico").value;
    if (cep.length >= 8) {
      this.principalsService.retornarEndereco(cep).subscribe((dados) => {
        this.populaDadosForm(dados);
        this.form.controls["idCidadeDestinoServico"].setValue(
          dados.idMunicipio
        );
        this.form.controls["idCidadeServico"].setValue(dados.idMunicipio);
      });
    }
  }

  usarDadosRemetente() {
    if (this._dadosRemetente) {
      const idUf = this._ufs.find((x) => x.uf === this._dadosRemetente.Uf);

      if (idUf) {
        this.form.controls["idEstadoColeta"].setValue(idUf.id);
        this.documentoService.getMunicipiosByEstado(idUf.id).subscribe((es) => {
          this._cidadesCLUf = es;
          this.form.controls["idCidadeColeta"].setValue(
            this._dadosRemetente.MunicipioId
          );
        });
      }
    }
  }

  usarDadosFilial() {
    if (this._pessoa) {
      const idUf = this._ufs.find(
        (x) => x.uf === this._pessoa.pessoaEnderecos[0].endereco.uf
      );

      if (idUf) {
        this.form.controls["idEstadoColeta"].setValue(idUf.id);
        this.documentoService.getMunicipiosByEstado(idUf.id).subscribe((es) => {
          this._cidadesCLUf = es;
          this.form.controls["idCidadeColeta"].setValue(
            this._pessoa.pessoaEnderecos[0].endereco.municipioId
          );
        });
      }
    }
  }
  usarDadosExpedidor() {
    if (this._dadosRemetente) {
      const idUf = this._ufs.find((x) => x.uf === this._dadosRemetente.Uf);

      if (idUf) {
        this.form.controls["idEstadoColeta"].setValue(idUf.id);
        this.documentoService.getMunicipiosByEstado(idUf.id).subscribe((es) => {
          this._cidadesCLUf = es;
          this.form.controls["idCidadeColeta"].setValue(
            this._dadosRemetente.MunicipioId
          );
        });
      }
    }
  }

  filesList = [];
  fileName;
  addFiles(event) {
    const fileList: FileList = event.target.files;

    if (fileList.length > 1) {
      for (var i = 1; i <= fileList.length; i++) {
        this.convertFileToBase64(fileList[i], false);
      }
    } else {
      this.convertFileToBase64(fileList, true);
    }
  }

  async convertFileToBase64(file: any, unique: boolean) {
    try {
      const reader = new FileReader();

      if (unique) reader.readAsDataURL(file[0]);
      else reader.readAsDataURL(file);

      reader.onloadend = () => {
        if (reader.result) {
          const base64String = reader.result as string;
          this.filesList.push({
            file64: base64String,
            nomeArquivo: unique ? file[0].name : file.name,
            tenantId: localStorage.getItem("tenant-selecionada").toString(),
          });
        } else {
          console.error("Error reading file");
        }
      };
    } catch (err) { }
  }

  importarArquivos() {
    if (!this.filesList.length) {
      alert("Selecione um arquivo.");
      return;
    }

    this.documentoService.postFiles(this.filesList).subscribe((f) => {
      if (f && f.length > 0) {
        for (var i = 1; i <= f.length; i++) {
          this.form.controls["chavePesquisa"].setValue(f[i]);
          this.pesquisarNfe(false);
        }
      }
    });
  }

  selectDocumento(item) {
    this.form.controls["chavePesquisa"].setValue(item.chave);
    this.pesquisarNfe(false);
  }


  lastPessoaSearchMode = '';
  modoPessoaOpen = '';

  OpenSearch(tp) {
    this.lastPessoaSearchMode = tp;
    this.modoPessoaOpen = tp;

    if (tp == 'emissor') {
      this.pessoaSearch.pessoaId = this._pessoa?.id;
    } else if (tp == 'destinatario') {
      this.pessoaSearch.pessoaId = this._dadosDestinatario?.id;
    }
    else {

      switch (tp) {
        case 'emissor':
          this.pessoaSearch.pessoaId = this._pessoa?.id;
          break;

        case 'destinatario':
          this.pessoaSearch.pessoaId = this._dadosDestinatario?.id;
          break;

        case 'tomador':
          this.pessoaSearch.pessoaId = this._dadosTomador?.id;
          break;

        case 'recebedor':
          this.pessoaSearch.pessoaId = this._dadosRecebedor?.id;
          break;

        case 'expedidor':
          this.pessoaSearch.pessoaId = this._dadosExpedidor?.id;
          break;

        case 'remetente':
          this.pessoaSearch.pessoaId = this._dadosRemetente?.id;
          break;
        default:
          this.pessoaSearch.pessoaId = this._pessoa?.id;

          break;
      }
    }
    this.pessoaSearch.open();
  }

  GetProperty(f) {
    switch (f) {
      case 'emissor':
        return `${this._pessoa?.nome || ''}`;
        break;

      case 'tomador':
        return `${this._dadosTomador?.Fantasia || ''}`;
        break;

      case 'recebedor':
        return `${this._dadosRecebedor?.Fantasia || ''}`;
        break;

      case 'expedidor':
        return `${this._dadosExpedidor?.Fantasia || ''}`;
        break;

      case 'destinatario':
        return `${this._dadosDestinatario?.Fantasia || ''}`;
        break;

      case 'remetente':
        return `${this._dadosRemetente?.Fantasia || ''}`;
        break;
      default:
        '';
        break;
    }
  }


  NewRecord(modo) {
    if (modo == 'emissor') {
      this.pessoaSearch.close();
    }

  }

  ModalSelected(obj, modo) {
    if (!obj) return;

    if (!this._dadosTomador)
      this._dadosTomador = {};

    if (!this._dadosRecebedor)
      this._dadosRecebedor = {};

    if (!this._dadosExpedidor)
      this._dadosExpedidor = {};

    if (!this._dadosDestinatario)
      this._dadosDestinatario = {};

    if (!this._dadosRemetente)
      this._dadosRemetente = {};



    switch (this.lastPessoaSearchMode) {
      case 'emissor':
        this._pessoa.id = obj.id;
        this._pessoa.nome = `${obj.doc} - ${obj.nome}`;
        break;

      case 'tomador':
        this._dadosTomador.id = obj.id;
        this._dadosTomador.Fantasia = `${obj.doc} - ${obj.nome}`;
        break;

      case 'recebedor':
        this._dadosRecebedor.id = obj.id;
        this._dadosRecebedor.Fantasia = `${obj.doc} - ${obj.nome}`;
        break;

      case 'expedidor':
        this._dadosExpedidor.id = obj.id;
        this._dadosExpedidor.Fantasia = `${obj.doc} - ${obj.nome}`;
        break;

      case 'destinatario':
        this._dadosDestinatario.id = obj.id;
        this._dadosDestinatario.Fantasia = `${obj.doc} - ${obj.nome}`;
        break;

      case 'remetente':
        this._dadosRemetente.id = obj.id;
        this._dadosRemetente.Fantasia = `${obj.doc} - ${obj.nome}`;
        // Por padrão tomador do serviço = remetente; usuário pode trocar depois
        this._dadosTomador.id = obj.id;
        this._dadosTomador.Fantasia = `${obj.doc} - ${obj.nome}`;
        break;
      default:
        '';
        break;
    }
  }
}
