export interface RegiaoEntrega {
  id: string;
  tenantId: string;
  filialId?: number;
  nome: string;
  descricao?: string;
  ativo: boolean;
  ordem?: number;
  dataCadastro?: string;
  userId?: string;
}
