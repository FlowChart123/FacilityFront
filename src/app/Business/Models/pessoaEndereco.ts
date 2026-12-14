import { Endereco } from "./endereco";
import { Pessoa } from "./pessoa";

export interface PessoaEndereco  {
    id: string;
    pessoaId: string;
    enderecoId: string;
    enderecoTipoId: number;
    endereco: Endereco;
    pessoa: Pessoa;

    //view
    cep:string;     
}