/**
 * Contrato JSON do endpoint comporCte — espelha Domain.Dto.modelCte / DocuemntosSelecionados.
 * Newtonsoft no back-end usa os nomes exatos das propriedades C# (mistura camelCase e PascalCase).
 */

export { CTE_COMPOR_DEFAULTS } from "./cte-compor-defaults";

export const EMPTY_GUID = "00000000-0000-0000-0000-000000000000";

/** DocuemntosSelecionados — id = linha tnt.Documento (Documento1), alinhado ao FK em DocumentoRelacionado. */
export interface DocumentoSelecionadoCompor {
  chave: string;
  id: string;
}

export interface DocumentoFreteCompor {
  Gris?: number | null;
  Frete?: number | null;
  FretePeso?: number | null;
  Outros?: number | null;
  FreteValor?: number | null;
  FreteExcedente?: number | null;
  Despacho?: number | null;
  Pedagio?: number | null;
  TaxaDeColeta?: number | null;
  TaxaDeEntrega?: number | null;
  Trt?: number | null;
  Aliquota?: number | null;
  BaseDeCalculo?: number | null;
  BaseDeCalculoOutraUf?: number | null;
  BaseDeCalculoStretido?: number | null;
  CreditoOutorgado?: number | null;
  IcmsIss?: number | null;
  ImpostoARecolher?: number | null;
  Tde?: number | null;
  Cst?: string | null;
}

export interface ModelCteCompor {
  id?: string | null;
  cteId?: string | null;
  tomadorServicoId: string;
  /** Mesmo nível que tomadorServicoId no JSON (não repetir por documento). */
  remetenteId: string;
  /** Nome alinhado ao typo do back-end (destintarioId). */
  destintarioId: string;
  /** Pessoa emitente (ex.: pessoa da filial nas preferências do usuário). */
  emitenteId: string;
  expedidorId?: string | null;
  recebedorId?: string | null;
  filialId?: number | null;
  filialOrigemId?: number | null;
  filiaDestinolId?: number | null;
  modoGeracao?: string | null;
  /** 0 = não globalizado; alinhado a CTE_COMPOR_DEFAULTS.globalizadoNao */
  globalizado?: number | null;
  modalId?: number | null;
  tipoCteId?: number | null;
  tipoServicoId?: number | null;
  /** FK tnt/dbo TipoEmissao — não confundir com tipoServicoId. */
  tipoEmissaoId?: number | null;
  servicoPestadoId?: number | null;
  cfopId?: number | null;
  classificacaoServicoId?: number | null;
  documentoSelecionados: DocumentoSelecionadoCompor[];
  /** Valores de frete apenas aqui (não duplicar na raiz do JSON). */
  documentoFrete?: DocumentoFreteCompor | null;
  municipioInicioTransporteId?: number | null;
  municipioFinalTransporteId?: number | null;
}

export interface RetornoGravarCte {
  sucesso?: boolean;
  Sucesso?: boolean;
  mensagem?: string;
  Mensagem?: string;
  /** Id tnt.Documento / DocumentoCTe após gravar — necessário para enviar SEFAZ. */
  tntDocumentoCTeId?: string;
  TntDocumentoCTeId?: string;
  [key: string]: unknown;
}

/** Item inválido na validação pré-envio do CT-e (formulário principal). */
export interface CteSaveValidationIssue {
  /** Identificador estável para i18n ou telemetria. */
  key: string;
  /** Mensagem exibida ao usuário. */
  message: string;
}

/** Resultado da validação antes de `comporCte` / `gravarCte`. */
export interface CteSaveValidationResult {
  isValid: boolean;
  issues: CteSaveValidationIssue[];
}

export function toGuidString(v: unknown): string {
  if (v == null || v === "") return EMPTY_GUID;
  return String(v);
}

export function toGuidOrNull(v: unknown): string | null {
  if (v == null || v === "") return null;
  return String(v);
}

export function toIntOrNull(v: unknown): number | null {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function toDecimalOrNull(v: unknown): number | null {
  if (v == null || v === "") return null;
  if (typeof v === "number") {
    return Number.isFinite(v) ? v : null;
  }
  if (typeof v === "string") {
    const raw = v.trim();
    if (!raw) return null;

    // Aceita entrada formatada em pt-BR (ex.: "R$ 1.234,56").
    const cleaned = raw.replace(/[^\d,.\-]/g, "");
    if (!cleaned) return null;

    const hasComma = cleaned.includes(",");
    const hasDot = cleaned.includes(".");
    let normalized = cleaned;

    if (hasComma && hasDot) {
      // 1.234,56 -> 1234.56
      normalized = cleaned.replace(/\./g, "").replace(",", ".");
    } else if (hasComma) {
      // 1234,56 -> 1234.56
      normalized = cleaned.replace(",", ".");
    }

    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  }

  const n = Number(v as any);
  return Number.isFinite(n) ? n : null;
}

/**
 * Monta um item de documentoSelecionados. O `id` deve ser o da tabela tnt.Documento (Documento1).
 * Prioriza colunas explícitas; `id` costuma ser o tnt nas listas de detalhe do back-end.
 */
export function mapToDocumentoSelecionadoCompor(row: any): DocumentoSelecionadoCompor {
  const id =
    row?.tntDocumentoId ??
    row?.TntDocumentoId ??
    row?.tntDocId ??
    row?.TntDocId ??
    row?.id ??
    row?.Id;
  if (id == null || id === "") {
    throw new Error("Documento selecionado sem id.");
  }
  return {
    chave: (row?.chave ?? row?.Chave ?? "").toString(),
    id: String(id),
  };
}
