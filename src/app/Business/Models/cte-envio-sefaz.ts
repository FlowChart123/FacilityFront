/** Alinhado ao retorno de <c>enviar-cte-sefaz</c> (CteAtualizadoPosEnvioDto + evento). */

export interface CteDocumentoEletronicoEventoDto {
  id: string;
  documentoId: string;
  codigoSefaz?: number | null;
  descricao?: string | null;
  protocolo?: string | null;
  dataEvento: string;
  arquivoId: string;
  ano: number;
}

export interface CteAtualizadoPosEnvioDto {
  tntDocumentoCteId?: string;
  numeroCte?: number | null;
  dataEmissao?: string | null;
  chaveCte?: string | null;
  cTeStatusSefazId?: string | null;
  motivo?: string | null;
  protocolo?: string | null;
  cTeStatusId?: number;
  inseridoNaFilaFaturar?: boolean;
  freteDocumento?: string | null;
  documentoEletronicoEvento?: CteDocumentoEletronicoEventoDto | null;
}

/** Normaliza chaves PascalCase / camelCase da API. */
export function parseCteAtualizadoPosEnvio(raw: any): CteAtualizadoPosEnvioDto | null {
  if (raw == null || typeof raw !== "object") {
    return null;
  }
  const evRaw = raw.documentoEletronicoEvento ?? raw.DocumentoEletronicoEvento;
  let documentoEletronicoEvento: CteDocumentoEletronicoEventoDto | null = null;
  if (evRaw && typeof evRaw === "object") {
    const id = evRaw.id ?? evRaw.Id;
    const documentoId = evRaw.documentoId ?? evRaw.DocumentoId;
    const dataEvento = evRaw.dataEvento ?? evRaw.DataEvento;
    const arquivoId = evRaw.arquivoId ?? evRaw.ArquivoId;
    const ano = evRaw.ano ?? evRaw.Ano;
    if (id && documentoId && dataEvento != null && arquivoId && ano != null) {
      documentoEletronicoEvento = {
        id: String(id),
        documentoId: String(documentoId),
        codigoSefaz: evRaw.codigoSefaz ?? evRaw.CodigoSefaz ?? null,
        descricao: evRaw.descricao ?? evRaw.Descricao ?? null,
        protocolo: evRaw.protocolo ?? evRaw.Protocolo ?? null,
        dataEvento:
          typeof dataEvento === "string"
            ? dataEvento
            : dataEvento instanceof Date
              ? dataEvento.toISOString()
              : String(dataEvento),
        arquivoId: String(arquivoId),
        ano: Number(ano),
      };
    }
  }

  return {
    tntDocumentoCteId: raw.tntDocumentoCteId ?? raw.TntDocumentoCteId,
    numeroCte: raw.numeroCte ?? raw.NumeroCte ?? null,
    dataEmissao: raw.dataEmissao ?? raw.DataEmissao ?? null,
    chaveCte: raw.chaveCte ?? raw.ChaveCte ?? null,
    cTeStatusSefazId: raw.cTeStatusSefazId ?? raw.CTeStatusSefazId ?? null,
    motivo: raw.motivo ?? raw.Motivo ?? null,
    protocolo: raw.protocolo ?? raw.Protocolo ?? null,
    cTeStatusId: raw.cTeStatusId ?? raw.CTeStatusId,
    inseridoNaFilaFaturar: raw.inseridoNaFilaFaturar ?? raw.InseridoNaFilaFaturar,
    freteDocumento: raw.freteDocumento ?? raw.FreteDocumento ?? null,
    documentoEletronicoEvento,
  };
}
