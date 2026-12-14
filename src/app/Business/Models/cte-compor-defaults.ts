/**
 * Única fonte de padrões para novo CT-e na UI.
 * Manter alinhado com back-end: Domain/Eletronicos/CTe/CteComporDefaults.cs
 */
export const CTE_COMPOR_DEFAULTS = {
  /** TipoCTe.Id: 0 = CTe Normal (padrão da tabela). */
  tipoCteIdNaoSelecionado: 0,
  /** TipoServico.Id padrão: 0 = registro válido na tabela (alinhado ao cadastro). */
  tipoServicoIdNaoSelecionado: 0,
  modalId: 1,
  cfopCteId: 353,
  /** Select globalizado: valor "0" = NAO */
  globalizadoNao: 0,
  tipoEmissaoNormal: 1,
  modoGeracaoUmCtePorNfe: "1 CTe por NFe",
} as const;
