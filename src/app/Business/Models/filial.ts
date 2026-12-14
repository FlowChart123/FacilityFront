import { Empresa } from "./empresa";

export interface Filial  {
    id: number;
    empresaId: number;
    pessoaId: string;
    filialPaiId: number | null;
    dataCadastro: string;
    ativo: boolean | null;    
}