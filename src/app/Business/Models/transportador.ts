import { Pessoa } from "./pessoa";

import { TipoRntrc } from "./tipoRntrc";
import { Transportador1 } from "./transportador1";
import { TransportadorTipo } from "./transportadorTipo";
import { Veiculo } from "./veiculo";

export interface Transportador  {
     id: string;
     tipoRntrcId: number;
     transportadorTipoId?: number;
     rntrc?: string | null;
     rntrcValidade?: Date | null;
     dataVerificacao?: Date | null;
     dataCadastro?: Date | null;
     idNavigation: Pessoa | null;
     tipoRntrc: TipoRntrc;
     transportador1s: Transportador1[];
     transportadorTipo?: TransportadorTipo;
     veiculos: Veiculo[];
}