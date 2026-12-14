import { Documento1 } from "./documento1";
import { Empresa } from "./empresa";
import { Pessoa } from "./pessoa";
import { Romaneio } from "./romaneio";
import { Transportador1 } from "./transportador1";
import { Veiculo1 } from "./veiculo1";

export interface Tenant  {
    id: string;
    nome: string;
    dominio: string;
    decricao: string;
    dataCadastro: Date;
    ativo: boolean | null;
    pessoa: Pessoa;
}