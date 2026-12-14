export interface RegiaoEntregaItem {
  id: string;
  regiaoEntregaId: string;
  tenantId: string;
  filialId?: number;
  nome: string;
  descricao?: string;
  bordasWkt: string;
  ativo: boolean;
  ordem?: number;
  dataCadastro?: string;
  userId?: string;
}
