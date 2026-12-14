import { Component, Input, OnInit, EventEmitter, Output, AfterViewInit } from '@angular/core';


@Component({
  selector: 'app-menuitem-iconset',
  templateUrl: './menuitem-iconset.component.html',
  styleUrls: ['./menuitem-iconset.component.sass']
})
export class MenuitemIconsetComponent implements OnInit, AfterViewInit {

  @Output() OnChangeIcon = new EventEmitter<any>();
  _sel='';

  @Input()  
  set selectIcon(vr:string){
    this._sel=vr;
      if (this.icons1.filter(p=>p==vr).length>0) {
      this.tabindex=0;
    }
    if (this.icons2.filter(p=>p==vr).length>0){
      this.tabindex=1;
    }
    if (this.icons3.filter(p=>p==vr).length>0){
      this.tabindex=2;
    }
    if (this.icons4.filter(p=>p==vr).length>0){
      this.tabindex=3;
    }
    if (this.icons.filter(p=>p==vr).length>0){
      this.tabindex=4;
    }
  }
  get selectIcon():string{
    return this._sel;
  }

  constructor() { }
  tabindex=0;

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    //this.SelectIcon('pe-7s-album');
  }

  getIcon(x) {
    let tx = '';
    if (x == this.selectIcon) {
      tx = ' icon-selected ';      
    }
    return  x + tx;    
  }

  
  
  
  icons = [
    // ---------------------------------------------
    // 1. Essenciais (Dashboard, Home, Performance)
    // ---------------------------------------------
    "fa-solid fa-gauge-high",           // Painel principal / Medidor
    "fa-solid fa-home",                 // Início / Home
    "fa-solid fa-fire",                 // Atividade / Hot
    "fa-solid fa-star",                 // Favoritos / Destaques
    "fa-solid fa-flag",                 // Metas / Status
    "fa-solid fa-percent",              // Porcentagem / Taxas
    "fa-solid fa-hand-point-right",     // Call to Action / Clique
    "fa-solid fa-eye",                  // Visualizações / Visibilidade
    "fa-solid fa-share-alt",            // Compartilhar
    "fa-solid fa-thumbs-up",            // Gostei / Sucesso
    "fa-solid fa-thumbs-down",          // Não Gostei / Falha

    // ---------------------------------------------
    // 2. Dados e Gráficos (Analytics, Estatísticas)
    // ---------------------------------------------
    "fa-solid fa-chart-line",           // Gráfico de Linha / Tendências
    "fa-solid fa-chart-bar",            // Gráfico de Barras / Comparação
    "fa-solid fa-chart-area",           // Gráfico de Área
    "fa-solid fa-chart-pie",            // Gráfico de Pizza / Distribuição
    "fa-solid fa-table",                // Tabela / Dados Brutos
    "fa-solid fa-calculator",           // Cálculos / Finanças
    "fa-solid fa-arrow-trend-up",       // Crescimento
    "fa-solid fa-arrow-trend-down",     // Queda
    "fa-solid fa-filter",               // Filtros
    "fa-solid fa-sliders-h",            // Controles / Ajustes
    "fa-solid fa-sync",                 // Sincronizar / Atualizar
    "fa-solid fa-calendar",             // Calendário / Datas
    "fa-solid fa-clock",                // Tempo / Duração
    "fa-solid fa-history",              // Histórico / Logs

    // ---------------------------------------------
    // 3. Usuários e Acesso (Admin, Perfis, Segurança)
    // ---------------------------------------------
    "fa-solid fa-user",                 // Usuário
    "fa-solid fa-users",                // Múltiplos Usuários
    "fa-solid fa-user-plus",            // Adicionar Usuário
    "fa-solid fa-user-edit",            // Editar Perfil
    "fa-solid fa-user-tie",             // Profissional / Cargo
    "fa-solid fa-user-shield",          // Admin / Segurança
    "fa-solid fa-lock",                 // Bloqueado / Segurança
    "fa-solid fa-unlock",               // Desbloqueado / Acesso
    "fa-solid fa-key",                  // Chave / Permissões
    "fa-solid fa-id-card",              // Detalhes / Documentação
    "fa-solid fa-handshake",            // Parceria / Contratos

    // ---------------------------------------------
    // 4. Ações e Controle (Botões, CRUD)
    // ---------------------------------------------
    "fa-solid fa-plus",                 // Adicionar
    "fa-solid fa-minus",                // Remover
    "fa-solid fa-edit",                 // Editar
    "fa-solid fa-trash",                // Deletar
    "fa-solid fa-search",               // Pesquisar / Buscar
    "fa-solid fa-download",             // Baixar / Exportar
    "fa-solid fa-upload",               // Enviar / Importar
    "fa-solid fa-print",
    "fa-solid fa-dollar-sign",       // Cifrão Genérico (Moeda)
    "fa-solid fa-euro-sign",         // Euro
    "fa-solid fa-pound-sign",        // Libra Esterlina
    "fa-solid fa-yen-sign",          // Yen / Yuan
    "fa-solid fa-money-bill-alt",    // Notas de Dinheiro
    "fa-solid fa-money-check-alt",   // Cheque / Pagamento
    "fa-solid fa-wallet",            // Carteira / Saldo
    "fa-solid fa-credit-card",       // Cartão de Crédito/Débito

    // ---------------------------------------------
    // 2. Transações e Movimentação
    // ---------------------------------------------
    "fa-solid fa-exchange-alt",      // Transação / Câmbio
    "fa-solid fa-funnel-dollar",     // Funil de Vendas / Receitas
    "fa-solid fa-hand-holding-usd",  // Recebimento / Investimento (em USD)
    "fa-solid fa-file-invoice-dollar",// Fatura / Contas a Pagar
    "fa-solid fa-receipt",           // Recibo / Comprovante
    "fa-solid fa-piggy-bank",        // Poupança / Reserva
    "fa-solid fa-stream",            // Fluxo de Caixa
    "fa-solid fa-donate",            // Doação / Contribuição

    // ---------------------------------------------
    // 3. Relatórios e Auditoria
    // ---------------------------------------------
    "fa-solid fa-chart-line",        // Tendências Financeiras
    "fa-solid fa-chart-bar",         // Comparativo de Despesas
    "fa-solid fa-file-invoice",      // Documento Fiscal / Fatura
    "fa-solid fa-balance-scale",     // Balanço / Auditoria
    "fa-solid fa-stamp",             // Selo / Aprovado (Carimbo)
    "fa-solid fa-search-dollar",     // Auditoria / Investigação Financeira
    "fa-solid fa-calculator",        // Cálculos / Contabilidade
    "fa-solid fa-book",              // Livro Caixa / Registros

    // ---------------------------------------------
    // 4. Status e Alertas Financeiros
    // ---------------------------------------------
    "fa-solid fa-percent",           // Juros / Descontos / Taxas
    "fa-solid fa-exclamation-triangle",// Dívida / Risco / Alerta Financeiro
    "fa-solid fa-caret-up",          // Subida (Ganho)
    "fa-solid fa-caret-down",        // Descida (Prejuízo)
    "fa-solid fa-ellipsis-h",        // Pagamentos Pendentes / Processando
    "fa-solid fa-clock",             // Prazos / Vencimentos
    "fa-solid fa-calendar-alt",      // Agendamento de Pagamento
    "fa-solid fa-shield-alt",        // Transação Segura

    // ---------------------------------------------
    // 5. Pagamentos e Canais
    // ---------------------------------------------
    "fa-solid fa-landmark",          // Banco / Instituição Financeira
    "fa-solid fa-university",        // Universidade / Filial Bancária (antigo)
    "fa-solid fa-mobile-alt",        // Pagamento Mobile
    "fa-solid fa-wifi",              // Transação Online
    "fa-solid fa-terminal",          // Ponto de Venda (POS)
    "fa-solid fa-store",

    "fa-solid fa-plus-circle",      // Adicionar Novo (principal)
    "fa-solid fa-circle-plus",      // Adicionar (alternativo)
    "fa-solid fa-file-circle-plus", // Adicionar Arquivo/Registro
    "fa-solid fa-user-plus",        // Cadastrar Usuário
    "fa-solid fa-cart-plus",        // Adicionar ao Carrinho/Pedido
    "fa-solid fa-box-open",         // Novo Item/Produto
    "fa-solid fa-inbox",            // Nova Entrada (Recebimento)
    "fa-solid fa-paste",            // Colar / Inserir Dados

    // ---------------------------------------------
    // 2. Leitura e Listagem (Read)
    // ---------------------------------------------
    "fa-solid fa-list-alt",         // Lista Completa / Registros
    "fa-solid fa-list-ul",          // Lista de Tópicos / Navegação
    "fa-solid fa-list-ol",          // Lista Ordenada / Prioridades
    "fa-solid fa-th-list",          // Lista Compacta
    "fa-solid fa-eye",              // Visualizar Detalhes
    "fa-solid fa-search",           // Pesquisar / Encontrar Cadastro
    "fa-solid fa-binoculars",       // Pesquisa Avançada
    "fa-solid fa-table",            // Visualização em Tabela

    // ---------------------------------------------
    // 3. Edição e Atualização (Update)
    // ---------------------------------------------
    "fa-solid fa-edit",             // Editar / Modificar
    "fa-solid fa-pen-to-square",     // Editar (Alternativo)
    "fa-solid fa-save",             // Salvar Alterações
    "fa-solid fa-arrows-rotate",    // Atualizar / Refresh
    "fa-solid fa-sync-alt",         // Sincronizar Dados
    "fa-solid fa-exchange-alt",     // Mover / Mudar Status
    "fa-solid fa-map-pin",          // Mudar Localização/Endereço
    "fa-solid fa-wrench",           // Manutenção / Reparo de Dados

    // ---------------------------------------------
    // 4. Deleção e Arquivamento (Delete)
    // ---------------------------------------------
    "fa-solid fa-trash-alt",        // Deletar / Lixeira
    "fa-solid fa-minus-circle",     // Remover / Excluir
    "fa-solid fa-ban",              // Suspender / Banir
    "fa-solid fa-archive",          // Arquivar (Mover para Arquivo Morto)
    "fa-solid fa-box-archive",      // Arquivo de Caixas
    "fa-solid fa-sign-out-alt",     // Sair / Fechar Registro
    "fa-solid fa-minus-square",     // Remover Item da Lista
    "fa-solid fa-times-circle",     // Cancelar Ação / Fechar

    // ---------------------------------------------
    // 5. Organização e Validação
    // ---------------------------------------------
    "fa-solid fa-filter",           // Filtrar Cadastros
    "fa-solid fa-sort-alpha-down",  // Ordenar A-Z
    "fa-solid fa-sort-numeric-down",// Ordenar 1-9
    "fa-solid fa-check-double",     // Dupla Checagem / Validação
    "fa-solid fa-clone",            // Duplicar Cadastro
    "fa-solid fa-link",             // Vincular Cadastros
    "fa-solid fa-tag",
]


  icons1=[
    'fa-solid fa-truck',
    'fa-solid fa-box',
    'fa-solid fa-boxes-stacked',
    'fa-solid fa-warehouse',
    'fa-solid fa-pallet',
    'fa-solid fa-shipping-fast'
  ];
  icons2=[
    'fa-solid fa-map-location-dot',
    'fa-solid fa-route',
    'fa-solid fa-location-dot',
    'fa-solid fa-compass',
    'fa-solid fa-plane',
    'fa-solid fa-solid fa-train-subway',
    
  ]
  icons3=[
    'fa-solid fa-chart-line',
    'fa-solid fa-gauge-high',
    'fa-solid fa-percent',
    'fa-solid fa-clock-rotate-left',
    'fa-solid fa-triangle-exclamation',
    'fa-solid fa-money-bill-transfer',
    // ---------------------------------------------
    // 1. Operações Básicas e Fluxo
    // ---------------------------------------------
    "fa-solid fa-play",             // Iniciar / Rodar Operação
    "fa-solid fa-pause",            // Pausar Operação
    "fa-solid fa-stop",             // Parar / Encerrar
    "fa-solid fa-redo",             // Refazer / Reiniciar
    "fa-solid fa-undo",             // Desfazer / Reverter
    "fa-solid fa-refresh",          // Ciclo / Recarregar
    "fa-solid fa-exchange-alt",     // Trocar / Transferir
    "fa-solid fa-random",           // Aleatório / Shuffle / Distribuição

    // ---------------------------------------------
    // 2. Status e Confirmação
    // ---------------------------------------------
    "fa-solid fa-check-circle",     // Sucesso / Completo
    "fa-solid fa-times-circle",     // Falha / Cancelado
    "fa-solid fa-exclamation-circle",// Aviso / Atenção
    "fa-solid fa-question-circle",  // Pendente / Ajuda
    "fa-solid fa-circle-notch",     // Carregando / Processando
    "fa-solid fa-thumbs-up",        // Aprovado
    "fa-solid fa-thumbs-down",      // Reprovado
    "fa-solid fa-ban",              // Bloqueado / Proibido

    // ---------------------------------------------
    // 3. Automação e Processamento
    // ---------------------------------------------
    "fa-solid fa-robot",            // Automação / Bot
    "fa-solid fa-microchip",        // Chip / Processamento Lógico
    "fa-solid fa-gears",            // Múltiplas Configurações / Processo
    "fa-solid fa-plug",             // Conexão / Integração
    "fa-solid fa-power-off",        // Ligar/Desligar (Switch)
    "fa-solid fa-stream",           // Fluxo / Stream
    "fa-solid fa-code-branch",      // Branch / Bifurcação de Processo
    "fa-solid fa-bolt",             // Rápido / Execução Imediata

    // ---------------------------------------------
    // 4. Medição e Logs
    // ---------------------------------------------
    "fa-solid fa-tachometer-alt",   // Medidor / Performance (antigo)
    "fa-solid fa-stopwatch",        // Tempo de Execução / Cronômetro
    "fa-solid fa-clipboard-list",   // Log / Checklist
    "fa-solid fa-terminal",         // Console / Logs de Sistema
    "fa-solid fa-scroll",           // Relatório / Documento Antigo
    "fa-solid fa-magnifying-glass-plus", // Zoom In / Detalhes
    "fa-solid fa-magnifying-glass-minus",// Zoom Out / Visão Geral
    "fa-solid fa-satellite",        // Monitoramento Remoto

    // ---------------------------------------------
    // 5. Organização e Infraestrutura
    // ---------------------------------------------
    "fa-solid fa-sitemap",          // Fluxograma / Estrutura
    "fa-solid fa-server",           // Servidor / Hospedagem
    "fa-solid fa-network-wired",    // Rede / Conexões
    "fa-solid fa-cloud",            // Cloud / Serviços Externos
    "fa-solid fa-database",         // Dados / Armazenamento
    "fa-solid fa-lock-open",        // Acesso Liberado
    "fa-solid fa-shield-alt",       // Proteção / Segurança
  ];
  icons4=[
    'fa-solid fa-users',
    'fa-solid fa-cogs',
    'fa-solid fa-file-invoice-dollar',
    'fa-solid fa-calendar-alt',
    'fa-solid fa-handshake'
  ]

  SelectIcon(x) {
    
    this.selectIcon = x;
    this.OnChangeIcon.emit(x);
  }

  onTabSelected(ev){
    this.tabindex=ev;
  }
  
}
