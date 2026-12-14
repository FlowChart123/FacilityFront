export interface TituloTnt {
    id?: string;
    filialId: number;
    tituloTipoId: number;
    tipoDocumentoId: number;
    bancoId?: number;
    numero?: number;
    numeroOriginal?: string;
    serie?: string;
    clienteId?: string;
    fornecedorId?: string;
    emissao: Date;
    competencia: Date;
    valor: number;
    taxaJurosMensal?: number;
    ativo: boolean;
    
    // Relacionamentos
    filial?: any;
    tituloTipo?: any;
    tipoDocumento?: any;
    banco?: any;
    cliente?: any;
    fornecedor?: any;
    fornecedorPessoa?: any;
}

