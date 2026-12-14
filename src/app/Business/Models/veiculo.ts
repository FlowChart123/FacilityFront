import { Pessoa } from "./pessoa";
import { Veiculo1 } from "./veiculo1";
import { VeiculoTipo } from "./veiculoTipo";
import { VeiculoTipoRodado } from "./veiculoTipoRodado";
import { VeiculoTipoCarroceria } from "./veiculoTipoCarroceria";
import { Transportador } from "./transportador";


export interface Veiculo  {
    id: string;
    placa: string;
    proprietarioId: string | null;
    transportadorId: string | null;
    vieculoTipoId: number | null;
    VeiculoTipoCarroceriaId: number | null;
    VeiculoTipoRodadoId: number | null;
    MunicipioEmplacamentoId: number | null;
    Codigo: number | null;
    renavan: string | null;
    ano: number | null;
    cor: string | null;
    numeroCrv: string | null;
    chassi: string | null;
    combustivel: string | null;
    marcaModelo: string | null;
    capacidadePeso: number | null;
    capacidadeM3: number | null;
    tara: number | null;
    eixos: number | null;
    dataCadastro: string;
    ChaveVeiculo: string | null;
    veiculo1s: Veiculo[];
    //proprietario: Proprietario;
    transportador: Transportador;
    veiculoTipo: VeiculoTipo;
    veiculoTipoCarroceria: VeiculoTipoCarroceria;
    veiculoTipoRodado: VeiculoTipoRodado[];
    municipioEmplacamento: any;


}