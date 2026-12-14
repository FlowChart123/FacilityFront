import { Veiculo } from "./veiculo";

export interface VeiculoTipoCarroceria  {
    id: number;
    nome: string;
    veiculos: Veiculo[];
}
