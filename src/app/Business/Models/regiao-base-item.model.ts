export interface RegiaoBaseItem {
  id?: string;
  regiaoBaseId: string;
  nome: string;
  descricao?: string;
  bordasWkt: string;
  ordem?: number;
  ativo: boolean;
  dataCadastro?: string;
}
