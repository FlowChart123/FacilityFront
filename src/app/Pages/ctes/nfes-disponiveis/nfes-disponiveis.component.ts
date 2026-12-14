import { Component, OnInit, ViewChild } from "@angular/core";
import { CtesService } from "src/app/Business/DataServices/CtesService";
import { DocumentosService } from "src/app/Business/DataServices/DocumentosService";
import { FilialService } from "src/app/Business/DataServices/FilialService";
import { PessoaService } from "src/app/Business/DataServices/PessoaService";
import {
  CTE_COMPOR_DEFAULTS,
  EMPTY_GUID,
  ModelCteCompor,
  mapToDocumentoSelecionadoCompor,
  toGuidString,
  toIntOrNull,
} from "src/app/Business/Models/model-cte-compor";
import { PessoaSearchModalPlusComponent } from "src/app/Pages/pessoa/components/pessoa-search-modal-plus/pessoa-search-modal-plus.component";

@Component({
  selector: "nfes-disponiveis-list",
  templateUrl: "./nfes-disponiveis.component.html",
  styleUrls: ["./nfes-disponiveis.component.css"],
  providers: [CtesService, DocumentosService, FilialService],
})
export class NfesDisponiveisComponent implements OnInit {
  @ViewChild("tomadorSearch") tomadorSearch: PessoaSearchModalPlusComponent;

  constructor(
    private _supService: CtesService,
    private _documentoService: DocumentosService,
    private _pessoaService: PessoaService,
    private _filialService: FilialService
  ) {}

  itensGrid: any[] = [];
  chkClienteSel = false;
  chkRemetenteSel = false;
  chkDestinatarioSel = false;
  tipoCte = CTE_COMPOR_DEFAULTS.modoGeracaoUmCtePorNfe;
  _modalCte;
  _tipoCte;
  _servicoPrestado;
  _tipoDeSevicos;
  _cfopCte;
  idModal = String(CTE_COMPOR_DEFAULTS.modalId);
  idTipoCte = String(CTE_COMPOR_DEFAULTS.tipoCteIdNaoSelecionado);
  idTipoServico = String(CTE_COMPOR_DEFAULTS.tipoServicoIdNaoSelecionado);
  idClassificacaoServico = "1";
  idCfop = String(CTE_COMPOR_DEFAULTS.cfopCteId);
  /** Tomador do serviço: por padrão = remetente do 1º documento; usuário pode trocar. */
  tomadorServicoId: string | null = null;
  tomadorDisplay = "";

  ngOnInit(): void {
    this._documentoService
      .getListaDocumentoByCliente(localStorage.getItem("tenant-selecionada"))
      .subscribe((ret) => {
        if (ret)
          this.itensGrid = ret.map((linha) => ({
            ...linha, sel: false,
          }));
      });
    this.chkClienteSel = true;

    this._documentoService.getModalCte().subscribe((serv) => {
      this._modalCte = serv;
    });

    this._documentoService.getTipoCte().subscribe((serv) => {
      this._tipoCte = serv;
    });

    this._documentoService.getCfopCte().subscribe((serv) => {
      this._cfopCte = serv;
    });

    this._documentoService.GetServicoPrestado().subscribe((serv) => {
      this._servicoPrestado = serv;
    });

    this._documentoService.getTipoServico().subscribe((serv) => {
      this._tipoDeSevicos = serv;
    });
  }

  public selecionaCliente() {
    this.chkDestinatarioSel = false;
    this.chkClienteSel = true;
    this.chkRemetenteSel = false;
    this.itensGridDetalhe = [];

    this._documentoService
      .getListaDocumentoByCliente(localStorage.getItem("tenant-selecionada"))
      .subscribe((ret) => {
        this.itensGrid = ret.map((linha) => ({
          ...linha,
          sel: false,
        }));
        this.selectAll = false;
      });
  }

  public selecionaDestinatario() {
    this.chkDestinatarioSel = true;
    this.chkClienteSel = false;
    this.itensGridDetalhe = [];
    this.chkRemetenteSel = false;
    this._documentoService
      .getListaDocumentoByDestinatario(
        localStorage.getItem("tenant-selecionada")
      )
      .subscribe((ret) => {
        this.itensGrid = ret.map((linha) => ({
          ...linha,
          sel: false,
        }));
        this.selectAll = false;
      });
  }

  public selecionaRemetente() {
    this.chkDestinatarioSel = false;
    this.chkClienteSel = false;
    this.itensGridDetalhe = [];
    this.chkRemetenteSel = true;
    this._documentoService
      .getListaDocumentoByRemetente(localStorage.getItem("tenant-selecionada"))
      .subscribe((ret) => {
        this.itensGrid = ret.map((linha) => ({
          ...linha,
          sel: false,
        }));
        this.selectAll = false;
      });
  }

  selectAll: boolean = false;
  selection: string[] = [];
  public selecionarAllNfes() {
    this.itensGrid = this.itensGrid.map((i) => ({
      ...i,
      sel: !this.selectAll,
    }));
    this.selectAll = !this.selectAll;
  }

  nfeSelecteds: any[] = [];
  public gerarCte() {
    this.nfeSelecteds = [];
    this.nfeSelecteds = this.itensGridDetalhe.filter((sels) => sels.sel);

    if (!this.nfeSelecteds.length) {
      return;
    }

    // Tomador: seleção do usuário ou padrão = remetente do 1º documento
    let tomadorId = this.tomadorServicoId;
    if (!tomadorId && this.nfeSelecteds.length > 0) {
      const primeiro = this.nfeSelecteds[0];
      tomadorId = (primeiro as any).remetenteId ?? (primeiro as any).RemetenteId ?? null;
    }
    if (!tomadorId) {
      alert("Selecione o tomador do serviço ou escolha documentos que tenham remetente.");
      return;
    }

    const filialStr = localStorage.getItem("filial-selecionada");
    const filialNum = toIntOrNull(filialStr);
    if (filialNum == null || filialNum === 0) {
      alert("Selecione uma filial nas preferências antes de compor o CT-e.");
      return;
    }
    const classificacao = toIntOrNull(this.idClassificacaoServico);

    const primeiro = this.nfeSelecteds[0] as any;
    const remRoot = toGuidString(
      primeiro?.remetenteId ?? primeiro?.RemetenteId
    );
    const destRoot = toGuidString(
      primeiro?.destinatarioId ??
        primeiro?.DestinatarioId ??
        primeiro?.destintarioId
    );
    if (remRoot === EMPTY_GUID || destRoot === EMPTY_GUID) {
      alert(
        "Não foi possível obter remetente e destinatário a partir dos documentos selecionados."
      );
      return;
    }

    let documentoSelecionados;
    try {
      documentoSelecionados = this.nfeSelecteds.map((row) =>
        mapToDocumentoSelecionadoCompor(row)
      );
    } catch (e: any) {
      alert(e?.message ?? "Documento selecionado inválido.");
      return;
    }

    this._filialService.Load(filialNum).subscribe({
      next: (filial) => {
        const emitRoot = toGuidString(
          filial?.pessoa?.id ?? (filial as any)?.pessoa?.Id
        );
        if (emitRoot === EMPTY_GUID) {
          alert(
            "Não foi possível obter a pessoa emitente da filial selecionada."
          );
          return;
        }

        const sendObject: ModelCteCompor = {
          id: null,
          cteId: null,
          tomadorServicoId: String(tomadorId),
          remetenteId: remRoot,
          destintarioId: destRoot,
          emitenteId: emitRoot,
          documentoSelecionados,
          modalId: toIntOrNull(this.idModal),
          modoGeracao: this.tipoCte,
          globalizado: CTE_COMPOR_DEFAULTS.globalizadoNao,
          tipoServicoId: toIntOrNull(this.idTipoServico),
          servicoPestadoId: classificacao,
          classificacaoServicoId: classificacao,
          cfopId: toIntOrNull(this.idCfop),
          filialId: filialNum,
          filialOrigemId: filialNum,
          filiaDestinolId: filialNum,
          tipoCteId: toIntOrNull(this.idTipoCte),
          tipoEmissaoId: CTE_COMPOR_DEFAULTS.tipoEmissaoNormal,
        };

        this._documentoService
          .comporCte(localStorage.getItem("tenant-selecionada"), sendObject)
          .subscribe((record) => {
            alert("CT-e criado com sucesso ");
            this.selecionaCliente();
            this.showButton = false;
          });
      },
      error: () => {
        alert("Erro ao carregar a filial selecionada.");
      },
    });
  }

  public adicionarSelecionados(linha, e) {
    this.itensGrid.forEach((s) => {
      if (s.IDLinha === linha) {
        s.sel = e.currentTarget.checked;
      }
    });
    this.carregarPainelDetalhe();
  }

  itensGridDetalhe: any[] = [];
  public carregarPainelDetalhe() {
    const linesSelecteds = this.itensGrid.filter((e) => e.sel);
    this.itensGridDetalhe = [];

    if (linesSelecteds.length) {
      if (this.chkRemetenteSel) {
        const sendBody = linesSelecteds.map((e) => ({
          empresas: e.IDEmpresa,
          remetentes: e.ID,
        }));

        this._documentoService
          .getListaDocumentoByRemetenteDetalhe(
            localStorage.getItem("tenant-selecionada"),
            sendBody
          )
          .subscribe((send) => {
            this.itensGridDetalhe = send.map((linha) => ({
              ...linha,
              sel: false,
            }));
            this.definirTomadorPadraoDoDetalhe();
          });
      }

      if (this.chkDestinatarioSel) {
        const sendBody = linesSelecteds.map((e) => ({
          destinatarios: e.ID,
        }));

        this._documentoService
          .getListaDocumentoByDestinatarioDetalhe(
            localStorage.getItem("tenant-selecionada"),
            sendBody
          )
          .subscribe((send) => {
            this.itensGridDetalhe = send.map((linha) => ({
              ...linha,
              sel: false,
            }));
            this.definirTomadorPadraoDoDetalhe();
          });
      }
      if (this.chkClienteSel) {
        const sendBody = linesSelecteds.map((e) => ({
          clientes: e.ID,
        }));

        this._documentoService
          .getListaDocumentoByClientesoDetalhe(
            localStorage.getItem("tenant-selecionada"),
            sendBody
          )
          .subscribe((send) => {
            this.itensGridDetalhe = send.map((linha) => ({
              ...linha,
              sel: false,
            }));
            this.definirTomadorPadraoDoDetalhe();
          });
      }
    } else {
      this.itensGridDetalhe = [];
      this.tomadorServicoId = null;
      this.tomadorDisplay = "";
    }
  }

  /** Por padrão tomador = remetente do primeiro item do detalhe (podendo o usuário trocar). */
  private definirTomadorPadraoDoDetalhe(): void {
    const primeiro = this.itensGridDetalhe?.[0];
    if (!primeiro) return;
    const remetenteId = (primeiro as any).remetenteId ?? (primeiro as any).RemetenteId;
    const nomeRemetente = (primeiro as any).Remetente ?? (primeiro as any).remetente ?? "";
    if (remetenteId) {
      this.tomadorServicoId = remetenteId;
      if (nomeRemetente) {
        this.tomadorDisplay = nomeRemetente;
      } else {
        this._pessoaService.PessoaCompleta(remetenteId).subscribe((r) => {
          if (r?.[0]) this.tomadorDisplay = (r[0] as any).Nome ?? (r[0] as any).nome ?? "";
        });
      }
    }
  }

  abrirSelecaoTomador(): void {
    if (this.tomadorSearch) {
      this.tomadorSearch.pessoaId = this.tomadorServicoId;
      this.tomadorSearch.open();
    }
  }

  onTomadorSelecionado(item: any): void {
    if (item?.id) {
      this.tomadorServicoId = item.id;
      const doc = item.docNum ?? item.doc ?? "";
      this.tomadorDisplay = item.nome ? `${doc} - ${item.nome}`.trim() : (item.nome || doc || "");
    }
  }

  selectAllDetalhe: boolean = false;
  public selecionarAllNfesDetalhe() {
    this.itensGridDetalhe = this.itensGridDetalhe.map((i) => ({
      ...i,
      sel: !this.selectAllDetalhe,
    }));
    this.selectAllDetalhe = !this.selectAllDetalhe;

    this.showButton = false;
    const someSelect = this.itensGridDetalhe.some((e) => e.sel);
    this.showButton = someSelect;
  }
  showButton: boolean = false;
  public adicionarSelecionadosDetalhe(id, e) {
    this.itensGridDetalhe.forEach((s) => {
      if (s.id === id) {
        s.sel = e.currentTarget.checked;
      }
    });

    this.showButton = false;
    const someSelect = this.itensGridDetalhe.some((e) => e.sel);
    this.showButton = someSelect;
  }
}
