import { Filial } from "./filial";
import { Tenant } from "./tenant";

export interface Empresa  {
    id: number;
    tenantId: string;
    nome: string;
    cteAmbiente: string;
    cteTipoImpressao: string;
    nfeAmbiente: string;
    nfeTipoImpressao: string;
    mdfeAmbiente: string;
    nfseAmbiente: string;
    ativo: boolean;
}