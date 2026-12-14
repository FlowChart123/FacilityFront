export interface RomaneioCargaResultDto {
  id: string;
  romaneioNumero: number;
  dataEmissao: string;
  placa?: string;
  veiculoTipo?: string;
  capacidadeKG?: number;
  paradas?: number;
  distanciaKm?: number;
  freteRota?: number;
  pesoBruto?: number;
  tempoRota?: number;
  tempoEntrega?: number;
  roteirizacaoJson?: string;
  transportador?: string;
  motorista?: string;
  tipo?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  latitude?: number;
  longitude?: number;
  cep?: string;
  nomeBairro?: string;
  nomeMunicipio?: string;
  uf?: string;
  observacao?: string;
}

export interface RomaneioCargaDocumentoResultDto {
  romaneioId: string;
  documentoId: string;
  numero?: number;
  volumes?: number;
  valorNota?: number;
  pesoBruto?: number;
  dataEntrada?: string;
  dataPrevisaoEntrega?: string;
  agendamentoData?: string;
  remetente?: string;
  destinatario?: string;
  tipo?: string;
  logradouro?: string;
  numeroEndereco?: string;
  complemento?: string;
  latitude?: number;
  longitude?: number;
  cep?: string;
  nomeBairro?: string;
  nomeMunicipio?: string;
  uf?: string;
}

/** Paradas do romaneio (get-romaneio-carga-parada). API retorna camelCase. */
export interface RomaneioCargaParadaResultDto {
  paradaOrdem: number;
  cnpjCpf?: string;
  destinatario?: string;
  enderecoServicoId?: string;
  tipo?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  municipio?: string;
  uf?: string;
  bairro?: string;
  cep?: string;
  latitude?: number;
  longitude?: number;
  totalDocs?: number;
  servico?: number;
  servicosFinalizados?: number;
  valorNota?: number;
  pesoBruto?: number;
  volumes?: number;
}
