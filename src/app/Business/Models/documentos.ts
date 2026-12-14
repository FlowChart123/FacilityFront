export interface Documento {
	id?: string;
	/** Id de tnt.Documento (preenchido em GetByChave quando há tenantId na query). */
	tntDocumentoId?: string;
	tipoDocumentoId?:number;
	chave?:string;
	remetenteId?:string;
	destinatarioId?:string;
	numero?: number;
	serie?: string;
	NumeroCliente?:string;
	xPed?: string;
	dataEmissao?: Date;
	dataCadastro?: Date;
	IdOld?: number;
	RemetenteId?:string;
	DestinatarioId?:string;
	volumes?: number;
	metragemCubica?: number;
	pesoLiquido?: number;
	pesoBruto?: number;
	valorDaNota?: number;
	pesoCubado?: number;
	documentoVolume?: any[]
	DocumentoValors?: any;
	documentoTotal?:any;

  }