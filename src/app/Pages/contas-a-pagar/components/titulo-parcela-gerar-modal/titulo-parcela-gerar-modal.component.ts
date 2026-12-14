import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { TituloParcelaService } from 'src/app/Business/DataServices/TituloParcelaService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

@Component({
  selector: 'app-titulo-parcela-gerar-modal',
  templateUrl: './titulo-parcela-gerar-modal.component.html',
  styleUrls: ['./titulo-parcela-gerar-modal.component.css']
})
export class TituloParcelaGerarModalComponent implements OnInit {
  @ViewChild('content', { static: true }) content: TemplateRef<any>;
  @Input() tituloId: string | null = null;
  @Input() valorTotal: number = 0;
  @Output() OnParcelasGeradas = new EventEmitter<any[]>();

  private modal: NgbModalRef;
  form: FormGroup;
  submitted = false;
  gerando = false;
  parcelas: Array<{ id?: string; ordem: number; vencimento: Date; valor: number; saldo?: number; liquidado?: Date | null; tituloStatusId?: number; valorOriginal?: number; vencimentoOriginal?: Date }> = [];
  parcelasExistentes: any[] = [];
  modoEdicao: boolean = false;
  Math = Math; // Expor Math para uso no template

  constructor(
    private modalService: NgbModal,
    private fb: FormBuilder,
    private tituloParcelaService: TituloParcelaService,
    private notifier: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    const hoje = new Date();
    const dataHojeString = this.formatarDataParaInput(hoje);
    
    this.form = this.fb.group({
      quantidadeParcelas: [1, [Validators.required, Validators.min(1), Validators.max(360)]],
      dataPrimeiroVencimento: [dataHojeString, [Validators.required]],
      tipoIntervalo: ['mesmoDia', [Validators.required]], // 'mesmoDia' ou 'intervaloDias'
      intervaloDias: [30, [Validators.min(1), Validators.max(365)]]
    });

    // Observar mudanças nos campos para regenerar preview
    this.form.get('quantidadeParcelas')?.valueChanges.subscribe(() => {
      if (!this.modoEdicao) {
        this.gerarParcelasPreview();
      }
    });
    this.form.get('dataPrimeiroVencimento')?.valueChanges.subscribe(() => {
      if (!this.modoEdicao) {
        this.gerarParcelasPreview();
      }
    });
    this.form.get('tipoIntervalo')?.valueChanges.subscribe(() => {
      if (!this.modoEdicao) {
        this.gerarParcelasPreview();
      }
    });
    this.form.get('intervaloDias')?.valueChanges.subscribe(() => {
      if (!this.modoEdicao) {
        this.gerarParcelasPreview();
      }
    });
  }

  get f() {
    return this.form.controls;
  }

  getDiaDoMes(): number {
    const dataPrimeira = this.form.get('dataPrimeiroVencimento')?.value;
    if (!dataPrimeira) return new Date().getDate();
    
    let data: Date;
    if (dataPrimeira instanceof Date) {
      data = new Date(dataPrimeira);
    } else if (typeof dataPrimeira === 'string') {
      data = new Date(dataPrimeira + 'T00:00:00');
    } else {
      data = new Date();
    }
    
    if (isNaN(data.getTime())) {
      return new Date().getDate();
    }
    
    return data.getDate();
  }

  formatarValorParaInput(valor: number): string {
    if (!valor && valor !== 0) return '';
    // Garantir que sempre tenha 2 decimais
    return (Math.round(valor * 100) / 100).toFixed(2);
  }

  podeEditarParcela(parcela: any): boolean {
    // Se o saldo for diferente do valor, não pode editar
    const saldo = parcela.saldo !== null && parcela.saldo !== undefined ? parcela.saldo : parcela.valor;
    const valor = parcela.valor || 0;
    return Math.abs(saldo - valor) < 0.01; // Tolerância de 1 centavo
  }

  open() {
    if (this.valorTotal <= 0) {
      this.notifier.openToast('O valor do título deve ser maior que zero.', 'Atenção!', 'warning');
      return;
    }

    this.submitted = false;
    this.parcelas = [];
    this.modoEdicao = false;
    
    // Preencher data do primeiro vencimento com a data atual (formato YYYY-MM-DD para input type="date")
    const hoje = new Date();
    const dataHojeString = this.formatarDataParaInput(hoje);
    this.form.patchValue({
      dataPrimeiroVencimento: dataHojeString,
      tipoIntervalo: 'mesmoDia'
    }, { emitEvent: false }); // emitEvent: false para não disparar observadores aqui
    
    // Carregar parcelas existentes (se tituloId existir) ou gerar preview (modo rascunho)
    this.carregarParcelasExistentes();
    
    this.modal = this.modalService.open(this.content, {
      size: 'xl',
      backdrop: 'static'
    });
  }

  carregarParcelasExistentes() {
    // Modo rascunho: não há tituloId, apenas gerar preview
    if (!this.tituloId || this.tituloId === '00000000-0000-0000-0000-000000000000') {
      this.parcelas = [];
      this.modoEdicao = false;
      // Garantir que a data inicial está preenchida (formato YYYY-MM-DD para input type="date")
      const hoje = new Date();
      const dataHojeString = this.formatarDataParaInput(hoje);
      if (!this.form.get('dataPrimeiroVencimento')?.value) {
        this.form.patchValue({
          dataPrimeiroVencimento: dataHojeString,
          tipoIntervalo: 'mesmoDia'
        }, { emitEvent: false });
      }
      this.gerarParcelasPreview();
      return;
    }

    // Modo edição: carregar parcelas existentes do backend
    this.tituloParcelaService.GetByTituloId(this.tituloId).subscribe({
      next: (parcelasExistentes) => {
        this.parcelasExistentes = parcelasExistentes || [];
        
        if (this.parcelasExistentes.length > 0) {
          // Se já existem parcelas, carregá-las no modo edição
          this.modoEdicao = true;
          this.parcelas = this.parcelasExistentes.map(p => {
            let vencimentoDate: Date;
            if (p.vencimento instanceof Date) {
              vencimentoDate = p.vencimento;
            } else if (typeof p.vencimento === 'string') {
              vencimentoDate = new Date(p.vencimento);
            } else {
              vencimentoDate = new Date();
            }
            
            const valorOriginal = p.valorParcela || 0;
            return {
              id: p.id,
              ordem: p.ordem,
              vencimento: vencimentoDate,
              valor: valorOriginal,
              saldo: p.saldo !== null && p.saldo !== undefined ? p.saldo : valorOriginal,
              liquidado: p.liquidado ? (p.liquidado instanceof Date ? p.liquidado : new Date(p.liquidado)) : null,
              tituloStatusId: p.tituloStatusId,
              valorOriginal: valorOriginal,
              vencimentoOriginal: new Date(vencimentoDate)
            };
          });
          
          // Ordenar por ordem
          this.parcelas.sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
          
          // Atualizar o form com os valores das parcelas existentes
          if (this.parcelas.length > 0) {
            const primeiraData = this.parcelas[0].vencimento instanceof Date 
              ? this.parcelas[0].vencimento 
              : new Date(this.parcelas[0].vencimento);
            
            const primeiraDataString = this.formatarDataParaInput(primeiraData);
            
            this.form.patchValue({
              quantidadeParcelas: this.parcelas.length,
              dataPrimeiroVencimento: primeiraDataString,
              intervaloDias: 30 // Calcular intervalo se necessário
            }, { emitEvent: false });
          }
        } else {
          // Se não existem parcelas, garantir que a data inicial está preenchida (formato YYYY-MM-DD para input type="date")
          this.modoEdicao = false;
          const hoje = new Date();
          const dataHojeString = this.formatarDataParaInput(hoje);
          if (!this.form.get('dataPrimeiroVencimento')?.value) {
            this.form.patchValue({
       tipoIntervalo: 'mesmoDia'
            }, { emitEvent: false });
          }
          this.gerarParcelasPreview();
        }
        
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao carregar parcelas existentes:', err);
        this.parcelas = [];
        this.modoEdicao = false;
        this.gerarParcelasPreview();
      }
    });
  }

  close() {
    if (this.modal) {
      this.modal.close();
    }
  }

  calcularValorParcela(): number {
    const quantidade = this.form.get('quantidadeParcelas')?.value || 1;
    if (quantidade <= 0 || this.valorTotal <= 0) {
      return 0;
    }
    // Arredondar para 2 casas decimais (para baixo) - parcelas normais
    return Math.floor((this.valorTotal / quantidade) * 100) / 100;
  }

  calcularUltimaParcela(): number {
    const quantidade = this.form.get('quantidadeParcelas')?.value || 1;
    if (quantidade <= 0 || this.valorTotal <= 0) {
      return 0;
    }
    const valorParcela = this.calcularValorParcela();
    const valorJaDistribuido = valorParcela * (quantidade - 1);
    // Última parcela recebe o restante para garantir que a soma seja exata
    return Math.round((this.valorTotal - valorJaDistribuido) * 100) / 100;
  }

  gerarParcelasPreview() {
    // Não gerar preview se estiver em modo edição
    if (this.modoEdicao) {
      return;
    }

    const quantidade = this.form.get('quantidadeParcelas')?.value || 1;
    const dataPrimeira = this.form.get('dataPrimeiroVencimento')?.value;
    const tipoIntervalo = this.form.get('tipoIntervalo')?.value || 'mesmoDia';
    const intervalo = this.form.get('intervaloDias')?.value || 30;

    if (!dataPrimeira || quantidade <= 0 || this.valorTotal <= 0) {
      this.parcelas = [];
      this.cdr.detectChanges();
      return;
    }

    this.parcelas = [];
    let dataAtual: Date;
    // dataPrimeira agora é sempre string (formato YYYY-MM-DD)
    if (typeof dataPrimeira === 'string' && dataPrimeira) {
      dataAtual = new Date(dataPrimeira + 'T00:00:00'); // Adicionar hora para evitar problemas de timezone
    } else if (dataPrimeira instanceof Date) {
      dataAtual = new Date(dataPrimeira);
    } else {
      dataAtual = new Date();
    }
    
    // Validar se a data é válida
    if (isNaN(dataAtual.getTime())) {
      this.parcelas = [];
      this.cdr.detectChanges();
      return;
    }
    
    const valorParcela = this.calcularValorParcela();
    
    // Obter o dia do mês da primeira data
    const diaDoMes = dataAtual.getDate();

    for (let i = 0; i < quantidade; i++) {
      const ordem = i + 1;
      let valor: number;
      
      if (i === quantidade - 1) {
        // Última parcela recebe o restante
        valor = this.calcularUltimaParcela();
      } else {
        valor = valorParcela;
      }

      const dataVencimento = new Date(dataAtual);
      this.parcelas.push({
        ordem: ordem,
        vencimento: dataVencimento,
        valor: valor,
        saldo: valor,
        liquidado: null,
        valorOriginal: valor,
        vencimentoOriginal: new Date(dataVencimento)
      });

      // Calcular próxima data
      if (tipoIntervalo === 'mesmoDia') {
        // Próximo mês, mesmo dia
        const proximoMes = dataAtual.getMonth() + 1;
        const proximoAno = dataAtual.getFullYear();
        // Ajustar para o último dia do mês se o dia não existir (ex: 31 de fevereiro)
        const ultimoDiaDoMes = new Date(proximoAno, proximoMes + 1, 0).getDate();
        const diaAjustado = Math.min(diaDoMes, ultimoDiaDoMes);
        dataAtual = new Date(proximoAno, proximoMes, diaAjustado);
      } else {
        // Usar intervalo em dias
        dataAtual = new Date(dataAtual.getTime() + intervalo * 24 * 60 * 60 * 1000);
      }
    }
    
    this.cdr.detectChanges();
  }

  onQuantidadeChange() {
    this.form.get('quantidadeParcelas')?.updateValueAndValidity();
    if (!this.modoEdicao) {
      this.gerarParcelasPreview();
    }
  }

  onDataChange() {
    if (!this.modoEdicao) {
      this.gerarParcelasPreview();
    }
  }

  onTipoIntervaloChange() {
    if (!this.modoEdicao) {
      this.gerarParcelasPreview();
    }
  }

  onIntervaloDiasChange() {
    if (!this.modoEdicao) {
      this.gerarParcelasPreview();
    }
  }

  onValorBlur(index: number, event: any) {
    console.log('onValorBlur chamado:', { index, value: event.target.value });
    const valor = parseFloat(event.target.value) || 0;
    this.atualizarValorParcela(index, valor);
  }

  onValorEnter(index: number, event: any) {
    console.log('onValorEnter chamado:', { index, value: event.target.value });
    event.preventDefault();
    const valor = parseFloat(event.target.value) || 0;
    this.atualizarValorParcela(index, valor);
    event.target.blur();
  }

  onValorTab(index: number, event: any) {
    console.log('onValorTab chamado:', { index, value: event.target.value });
    const valor = parseFloat(event.target.value) || 0;
    this.atualizarValorParcela(index, valor);
    // Não prevenir o comportamento padrão do Tab para permitir navegação
  }

  atualizarValorParcela(index: number, novoValor: number) {
    console.log('=== atualizarValorParcela INICIADO ===');
    console.log('Parâmetros:', { index, novoValor, parcelasLength: this.parcelas.length });
    console.log('Parcelas antes:', this.parcelas.map(p => ({ ordem: p.ordem, valor: p.valor })));
    
    if (!this.parcelas[index]) {
      console.error('Parcela não encontrada no índice:', index);
      return;
    }

    // Verificar se a parcela pode ser editada (não é readonly)
    if (!this.podeEditarParcela(this.parcelas[index])) {
      console.warn('Parcela readonly, restaurando valor original');
      // Restaurar valor original
      if (this.parcelas[index].valorOriginal !== undefined) {
        this.parcelas[index].valor = this.parcelas[index].valorOriginal;
      }
      this.cdr.detectChanges();
      return;
    }

    // Converter para número se necessário
    if (typeof novoValor === 'string') {
      novoValor = parseFloat(novoValor) || 0;
    }

    if (isNaN(novoValor) || novoValor < 0) {
      console.warn('Valor inválido:', novoValor);
      // Restaurar valor anterior
      this.cdr.detectChanges();
      return;
    }

    const valorAnterior = this.parcelas[index].valor;
    const diferenca = novoValor - valorAnterior;
    
    console.log('Valor anterior:', valorAnterior, 'Novo valor:', novoValor, 'Diferença:', diferenca);
    
    // Se não houve mudança significativa, não fazer nada
    if (Math.abs(diferenca) < 0.01) {
      console.log('Mudança muito pequena, ignorando');
      return;
    }

    // Atualizar o valor da parcela alterada
    this.parcelas[index].valor = Math.round(novoValor * 100) / 100;
    // Atualizar o saldo com o mesmo valor da parcela
    this.parcelas[index].saldo = this.parcelas[index].valor;
    console.log('Valor da parcela atualizado:', this.parcelas[index].valor);
    console.log('Saldo atualizado:', this.parcelas[index].saldo);

    // NOVA LÓGICA SIMPLIFICADA: 
    // 1. Calcular o valor total das parcelas readonly (fixas, não podem ser alteradas)
    // 2. Calcular o valor disponível = valorTotal - soma das parcelas readonly
    // 3. Recalcular TODAS as parcelas editáveis para distribuir o valor disponível
    
    // Calcular o valor total das parcelas readonly (em todas as posições)
    let valorTotalReadonly = 0;
    for (let i = 0; i < this.parcelas.length; i++) {
      if (!this.podeEditarParcela(this.parcelas[i])) {
        valorTotalReadonly += this.parcelas[i].valor;
      }
    }

    // Calcular o valor disponível para distribuir entre as parcelas editáveis
    const valorDisponivel = this.valorTotal - valorTotalReadonly;
    console.log('Valor total do título:', this.valorTotal);
    console.log('Valor total das parcelas readonly (fixas):', valorTotalReadonly);
    console.log('Valor disponível para distribuir:', valorDisponivel);

    // Se for a última parcela editável, apenas ajustar o total sem recalcular todas
    if (index === this.parcelas.length - 1 || this.ehUltimaParcelaEditavel(index)) {
      console.log('É a última parcela editável, ajustando total preservando valor editado');
      // Apenas ajustar o total, preservando o valor editado
      this.ajustarTotalParaPrecisao(index);
      return;
    }

    // Calcular o valor já distribuído nas parcelas editáveis até o índice alterado (incluindo o NOVO valor)
    let valorJaDistribuidoEditaveis = 0;
    for (let i = 0; i <= index; i++) {
      if (this.podeEditarParcela(this.parcelas[i])) {
        valorJaDistribuidoEditaveis += this.parcelas[i].valor;
      }
    }

    // Calcular o valor restante para distribuir nas parcelas editáveis abaixo
    const valorRestanteEditaveis = valorDisponivel - valorJaDistribuidoEditaveis;
    console.log('Valor já distribuído em parcelas editáveis até índice', index, ':', valorJaDistribuidoEditaveis);
    console.log('Valor restante para parcelas editáveis abaixo:', valorRestanteEditaveis);

    // Obter parcelas editáveis abaixo
    const parcelasEditaveisAbaixo: number[] = [];
    for (let i = index + 1; i < this.parcelas.length; i++) {
      if (this.podeEditarParcela(this.parcelas[i])) {
        parcelasEditaveisAbaixo.push(i);
      }
    }

    if (parcelasEditaveisAbaixo.length === 0) {
      console.log('Não há parcelas editáveis abaixo, ajustando total');
      // Se não há parcelas editáveis abaixo, ajustar apenas a última parcela editável (que pode ser a própria alterada)
      this.ajustarTotalParaPrecisao(index);
      return;
    }

    // Sempre redistribuir nas parcelas abaixo (não apenas na próxima)
    // Se o valor restante for negativo, significa que excedeu o disponível
    if (valorRestanteEditaveis < 0) {
      console.log('Valor excedeu o disponível, reduzindo proporcionalmente nas parcelas editáveis abaixo');
      // Reduzir proporcionalmente apenas nas parcelas editáveis abaixo
      this.reduzirProporcionalmenteAbaixo(index, Math.abs(valorRestanteEditaveis));
    } else {
      console.log('Redistribuindo valor restante nas parcelas editáveis abaixo');
      // Redistribuir o restante entre TODAS as parcelas editáveis abaixo
      this.redistribuirValorRestanteAbaixo(index, valorRestanteEditaveis);
    }
    
    // Garantir que o total está correto, mas preservando o valor da parcela editada
    this.ajustarTotalParaPrecisao(index);
    
    console.log('Parcelas após redistribuição:', this.parcelas.map(p => ({ ordem: p.ordem, valor: p.valor })));
    console.log('Total calculado:', this.getTotalParcelas(), 'Valor total esperado:', this.valorTotal);
    console.log('Total correto?', this.isTotalCorreto());
    console.log('=== atualizarValorParcela FINALIZADO ===');
    
    // Forçar atualização da view para garantir que o card verde/vermelho seja atualizado
    this.cdr.detectChanges();
    this.cdr.markForCheck();
    setTimeout(() => {
      this.cdr.detectChanges();
      this.cdr.markForCheck();
    }, 0);
  }

  reduzirProporcionalmenteAbaixo(parcelaAlteradaIndex: number, valorExcedente: number) {
    console.log('reduzirProporcionalmenteAbaixo:', { parcelaAlteradaIndex, valorExcedente });
    
    // Obter índices de TODAS as parcelas ABAIXO (incluindo a última) que PODEM ser editadas
    const indicesRedutiveis: number[] = [];
    for (let i = parcelaAlteradaIndex + 1; i < this.parcelas.length; i++) {
      // Apenas incluir parcelas que podem ser editadas (não são readonly)
      if (this.podeEditarParcela(this.parcelas[i])) {
        indicesRedutiveis.push(i);
      }
    }

    if (indicesRedutiveis.length === 0) {
      console.log('Não há parcelas editáveis abaixo para reduzir');
      // Se não há parcelas editáveis, precisamos ajustar a parcela alterada
      // Mas isso não deveria acontecer se a validação estiver correta
      return;
    }

    const totalRedutivel = indicesRedutiveis.reduce((sum, idx) => sum + this.parcelas[idx].valor, 0);
    console.log('Total redutível nas parcelas abaixo:', totalRedutivel);

    if (totalRedutivel <= valorExcedente) {
      // Se o valor excedente é maior que o total redutível, definir valor mínimo nas outras
      console.log('Valor excedente muito grande, definindo valor mínimo');
      indicesRedutiveis.forEach(idx => {
        this.parcelas[idx].valor = 0.01; // Valor mínimo
        // Atualizar o saldo com o mesmo valor
        this.parcelas[idx].saldo = this.parcelas[idx].valor;
      });
      // Após reduzir, recalcular a última parcela editável para ajustar o total
      this.recalcularUltimaParcelaEditavel();
      return;
    }

    // Reduzir proporcionalmente apenas nas parcelas editáveis abaixo
    indicesRedutiveis.forEach(idx => {
      const valorAnterior = this.parcelas[idx].valor;
      const proporcao = valorAnterior / totalRedutivel;
      const reducao = valorExcedente * proporcao;
      const novoValor = Math.max(0.01, valorAnterior - reducao); // Valor mínimo 0.01
      this.parcelas[idx].valor = Math.round(novoValor * 100) / 100;
      // Atualizar o saldo com o mesmo valor
      this.parcelas[idx].saldo = this.parcelas[idx].valor;
      console.log(`Parcela ${idx + 1} reduzida de ${valorAnterior} para ${novoValor}`);
    });
    
    // Após reduzir, recalcular a última parcela editável para garantir que o total seja exato
    this.recalcularUltimaParcelaEditavel();
    this.cdr.detectChanges();
  }

  ehUltimaParcelaEditavel(index: number): boolean {
    // Verificar se é a última parcela editável
    for (let i = index + 1; i < this.parcelas.length; i++) {
      if (this.podeEditarParcela(this.parcelas[i])) {
        return false;
      }
    }
    return true;
  }


  ajustarTotalParaPrecisao(parcelaEditadaIndex?: number) {
    if (this.parcelas.length === 0) {
      return;
    }

    // Calcular o valor total das parcelas readonly (fixas)
    let valorTotalReadonly = 0;
    for (let i = 0; i < this.parcelas.length; i++) {
      if (!this.podeEditarParcela(this.parcelas[i])) {
        valorTotalReadonly += this.parcelas[i].valor;
      }
    }

    // Calcular o valor disponível
    const valorDisponivel = this.valorTotal - valorTotalReadonly;

    // Calcular o valor já distribuído nas parcelas editáveis
    let valorJaDistribuidoEditaveis = 0;
    for (let i = 0; i < this.parcelas.length; i++) {
      if (this.podeEditarParcela(this.parcelas[i])) {
        valorJaDistribuidoEditaveis += this.parcelas[i].valor;
      }
    }

    // Calcular a diferença
    const diferenca = valorDisponivel - valorJaDistribuidoEditaveis;

    // Se houver diferença, ajustar na última parcela editável (mas NUNCA na que foi editada)
    if (Math.abs(diferenca) > 0.001) {
      // Encontrar a última parcela editável, mas NUNCA usar a que foi editada se fornecida
      let ultimaParcelaEditavelIndex = -1;
      for (let i = this.parcelas.length - 1; i >= 0; i--) {
        if (this.podeEditarParcela(this.parcelas[i])) {
          // Se foi fornecida uma parcela editada e esta é ela, pular SEMPRE
          if (parcelaEditadaIndex !== undefined && i === parcelaEditadaIndex) {
            continue;
          }
          ultimaParcelaEditavelIndex = i;
          break;
        }
      }

      // Se não encontrou outra parcela editável (além da editada), não ajustar nada
      // para preservar o valor editado
      if (ultimaParcelaEditavelIndex === -1) {
        console.log('Não há outra parcela editável para ajustar, preservando valor editado');
        return;
      }

      const valorAtualUltima = this.parcelas[ultimaParcelaEditavelIndex].valor;
      const novoValorUltima = valorAtualUltima + diferenca;
      this.parcelas[ultimaParcelaEditavelIndex].valor = Math.round(novoValorUltima * 100) / 100;
      // Atualizar o saldo com o mesmo valor
      this.parcelas[ultimaParcelaEditavelIndex].saldo = this.parcelas[ultimaParcelaEditavelIndex].valor;
      console.log(`Ajustando última parcela editável (índice ${ultimaParcelaEditavelIndex}): ${valorAtualUltima} -> ${this.parcelas[ultimaParcelaEditavelIndex].valor} (diferença: ${diferenca})`);
    }
  }

  recalcularUltimaParcelaEditavel() {
    // Método mantido para compatibilidade, mas agora usa ajustarTotalParaPrecisao
    this.ajustarTotalParaPrecisao();
  }

  redistribuirValorRestanteAbaixo(parcelaAlteradaIndex: number, valorRestante: number) {
    console.log('redistribuirValorRestanteAbaixo:', { parcelaAlteradaIndex, valorRestante });
    
    // Obter índices de TODAS as parcelas ABAIXO (incluindo a última) que PODEM ser editadas
    const indicesRedistribuiveis: number[] = [];
    for (let i = parcelaAlteradaIndex + 1; i < this.parcelas.length; i++) {
      // Apenas incluir parcelas que podem ser editadas (não são readonly)
      if (this.podeEditarParcela(this.parcelas[i])) {
        indicesRedistribuiveis.push(i);
      }
    }

    if (indicesRedistribuiveis.length === 0) {
      console.log('Não há parcelas editáveis abaixo para redistribuir');
      return;
    }

    console.log('Parcelas editáveis abaixo para redistribuir:', indicesRedistribuiveis);

    // Calcular o total atual das parcelas redistribuíveis (apenas as abaixo)
    const totalRedistribuivel = indicesRedistribuiveis.reduce((sum, idx) => sum + this.parcelas[idx].valor, 0);
    console.log('Total redistribuível nas parcelas abaixo:', totalRedistribuivel);

    // SEMPRE distribuir igualmente entre TODAS as parcelas abaixo (exceto a última que recebe o restante)
    // Isso garante que o valor seja distribuído em todas, não apenas na próxima
    console.log('Distribuindo igualmente entre TODAS as parcelas abaixo');
    const ultimaIndex = indicesRedistribuiveis[indicesRedistribuiveis.length - 1];
    const parcelasParaDistribuir = indicesRedistribuiveis.length - 1; // Excluir a última
    
    if (parcelasParaDistribuir > 0) {
      // Calcular valor por parcela (arredondando para baixo)
      const valorPorParcela = Math.floor((valorRestante / (parcelasParaDistribuir + 1)) * 100) / 100;
      let totalDistribuido = 0;
      
      indicesRedistribuiveis.forEach((idx) => {
        if (idx === ultimaIndex) {
          // A última parcela recebe o restante para garantir precisão
          const valorFinal = valorRestante - totalDistribuido;
          this.parcelas[idx].valor = Math.round(valorFinal * 100) / 100;
          this.parcelas[idx].saldo = this.parcelas[idx].valor;
          console.log(`Parcela ${idx + 1} (última) recebeu ${this.parcelas[idx].valor}`);
        } else {
          this.parcelas[idx].valor = valorPorParcela;
          this.parcelas[idx].saldo = valorPorParcela;
          totalDistribuido += valorPorParcela;
          console.log(`Parcela ${idx + 1} recebeu ${valorPorParcela}`);
        }
      });
    } else {
      // Se só há uma parcela, ela recebe tudo
      this.parcelas[indicesRedistribuiveis[0]].valor = Math.round(valorRestante * 100) / 100;
      this.parcelas[indicesRedistribuiveis[0]].saldo = this.parcelas[indicesRedistribuiveis[0]].valor;
      console.log(`Parcela ${indicesRedistribuiveis[0] + 1} (única) recebeu ${this.parcelas[indicesRedistribuiveis[0]].valor}`);
    }
    this.cdr.detectChanges();
    return;

    // Esta parte não deve ser executada porque já retornamos acima
    // Mas mantemos como fallback caso a lógica mude
    console.warn('Código de redistribuição proporcional não deveria ser executado');
    
    console.log('Total após redistribuição:', this.getTotalParcelas());
    this.cdr.detectChanges();
  }

  recalcularUltimaParcela() {
    if (this.parcelas.length === 0) {
      return;
    }

    const ultimaIndex = this.parcelas.length - 1;
    
    // Se a última parcela for readonly, usar o método de ajuste geral
    if (!this.podeEditarParcela(this.parcelas[ultimaIndex])) {
      console.log('Última parcela é readonly, ajustando outras parcelas editáveis');
      this.ajustarTotalParaPrecisao();
      return;
    }

    // Calcular valor já distribuído em TODAS as parcelas (incluindo readonly), exceto a última
    const valorJaDistribuido = this.parcelas.reduce((total, p, i) => {
      if (i === ultimaIndex) {
        return total;
      }
      return total + p.valor;
    }, 0);

    // A última parcela recebe o restante para garantir que o total seja exato
    const valorUltima = this.valorTotal - valorJaDistribuido;
    this.parcelas[ultimaIndex].valor = Math.round(valorUltima * 100) / 100;
    // Atualizar o saldo com o mesmo valor
    this.parcelas[ultimaIndex].saldo = this.parcelas[ultimaIndex].valor;
    console.log('Última parcela recalculada:', this.parcelas[ultimaIndex].valor);
    console.log('Total após recalcular última:', this.getTotalParcelas());
    this.cdr.detectChanges();
  }

  atualizarVencimentoParcela(index: number, novaData: string) {
    if (this.parcelas[index] && novaData) {
      // Verificar se a parcela pode ser editada (não é readonly)
      if (!this.podeEditarParcela(this.parcelas[index])) {
        console.warn('Parcela readonly, restaurando data original');
        // Restaurar data original
        if (this.parcelas[index].vencimentoOriginal) {
          this.parcelas[index].vencimento = new Date(this.parcelas[index].vencimentoOriginal);
        }
        this.cdr.detectChanges();
        return;
      }
      this.parcelas[index].vencimento = new Date(novaData);
      this.cdr.detectChanges();
    }
  }

  excluirParcela(index: number) {
    if (this.parcelas.length <= 1) {
      this.notifier.openToast('Não é possível excluir a última parcela.', 'Atenção!', 'warning');
      return;
    }

    const parcela = this.parcelas[index];
    if (parcela.tituloStatusId === 2) {
      this.notifier.openToast('Não é possível excluir uma parcela liquidada.', 'Atenção!', 'warning');
      return;
    }

    // Remover a parcela
    this.parcelas.splice(index, 1);
    
    // Reordenar as parcelas
    this.parcelas.forEach((p, i) => {
      p.ordem = i + 1;
    });

    // Redistribuir o valor da parcela excluída entre as parcelas restantes
    const valorExcluido = parcela.valor;
    const valorPorParcela = valorExcluido / this.parcelas.length;
    let totalDistribuido = 0;

    this.parcelas.forEach((p, i) => {
      if (i === this.parcelas.length - 1) {
        // Última parcela recebe o restante
        p.valor = Math.round((p.valor + valorExcluido - totalDistribuido) * 100) / 100;
      } else {
        const incremento = Math.round(valorPorParcela * 100) / 100;
        p.valor = Math.round((p.valor + incremento) * 100) / 100;
        totalDistribuido += incremento;
      }
      // Atualizar o saldo com o mesmo valor
      p.saldo = p.valor;
    });

    // Atualizar quantidade no form
    this.form.patchValue({
      quantidadeParcelas: this.parcelas.length
    }, { emitEvent: false });

    this.cdr.detectChanges();
  }

  getTotalParcelas(): number {
    const total = this.parcelas.reduce((total, parcela) => total + parcela.valor, 0);
    return Math.round(total * 100) / 100; // Arredondar para evitar problemas de precisão
  }

  getDiferencaTotal(): number {
    return Math.abs(this.getTotalParcelas() - this.valorTotal);
  }

  isTotalCorreto(): boolean {
    if (!this.parcelas || this.parcelas.length === 0) {
      return false;
    }
    const total = this.getTotalParcelas();
    const diferenca = Math.abs(total - this.valorTotal);
    const correto = diferenca <= 0.01;
    return correto;
  }

  formatarDataParaInput(date: Date | string | null | undefined): string {
    if (!date) return '';
    const d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return '';
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  gerarParcelas() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    if (this.parcelas.length === 0) {
      this.notifier.openToast('Nenhuma parcela para gerar.', 'Atenção!', 'warning');
      return;
    }

    // Validar se o total das parcelas está correto (com margem de erro de 0.01)
    const totalCalculado = this.getTotalParcelas();
    const diferenca = Math.abs(totalCalculado - this.valorTotal);
    if (diferenca > 0.01) {
      this.notifier.openToast(
        `A soma das parcelas (${totalCalculado.toFixed(2)}) não confere com o valor total (${this.valorTotal.toFixed(2)}). Diferença: ${diferenca.toFixed(2)}`,
        'Atenção!',
        'warning'
      );
      return;
    }

    // Modo rascunho: apenas emitir evento com as parcelas (não salvar no backend)
    if (!this.tituloId || this.tituloId === '00000000-0000-0000-0000-000000000000') {
      this.OnParcelasGeradas.emit(this.parcelas);
      this.close();
      return;
    }

    // Modo edição: salvar no backend
    this.gerando = true;

    // Primeiro, deletar todas as parcelas existentes para recriar com os novos valores
    this.tituloParcelaService.GetByTituloId(this.tituloId).subscribe({
      next: (parcelasExistentes) => {
        if (parcelasExistentes && parcelasExistentes.length > 0) {
          const idsParaDeletar = parcelasExistentes.map((p: any) => p.id);
          this.tituloParcelaService.Delete(idsParaDeletar).subscribe({
            next: () => {
              this.inserirParcelas();
            },
            error: (err) => {
              console.error('Erro ao deletar parcelas existentes:', err);
              this.notifier.openToast('Erro ao deletar parcelas existentes.', 'Erro!', 'error');
              this.gerando = false;
            }
          });
        } else {
          this.inserirParcelas();
        }
      },
      error: (err) => {
        // Se não houver parcelas existentes, continuar
        this.inserirParcelas();
      }
    });
  }

  inserirParcelas() {
    const parcelasGeradas: any[] = [];
    let inseridas = 0;
    const totalParcelas = this.parcelas.length;

    this.parcelas.forEach((parcela, index) => {
      // Se a parcela é readonly e já existe (tem ID), NÃO fazer update - pular completamente
      if (parcela.id && !this.podeEditarParcela(parcela)) {
        console.log(`Parcela ${parcela.ordem} é readonly e já existe - NÃO fazendo update, mantendo valores originais no banco`);
        inseridas++;
        if (inseridas === totalParcelas) {
          this.notifier.openToast(`${parcelasGeradas.length} parcela(s) processada(s) com sucesso!`, 'Sucesso!', 'success');
          this.OnParcelasGeradas.emit(parcelasGeradas);
          this.close();
          this.gerando = false;
        }
        return; // Pular esta parcela readonly - NÃO fazer update
      }

      let dataVencimento: string;
      // parcela.vencimento é sempre Date, converter para string no formato YYYY-MM-DD
      if (parcela.vencimento instanceof Date) {
        dataVencimento = parcela.vencimento.toISOString().split('T')[0];
      } else {
        // Fallback: converter para Date e depois para string
        const date = new Date(parcela.vencimento);
        dataVencimento = date.toISOString().split('T')[0];
      }

      // Gravar EXATAMENTE o que está no grid - sem nenhuma lógica especial
      const valorParaSalvar = parcela.valor;
      const saldoParaSalvar = parcela.saldo !== null && parcela.saldo !== undefined ? parcela.saldo : parcela.valor;
      
      // Preservar a data de liquidação se existir (não alterar)
      let dataLiquidado: string | null = null;
      if (parcela.liquidado) {
        if (parcela.liquidado instanceof Date) {
          dataLiquidado = parcela.liquidado.toISOString().split('T')[0];
        } else {
          const liquidadoStr = String(parcela.liquidado);
          if (liquidadoStr.includes('T')) {
            dataLiquidado = liquidadoStr.split('T')[0];
          } else {
            dataLiquidado = liquidadoStr;
          }
        }
      }

      const parcelaModel: any = {
        tituloId: this.tituloId,
        tituloStatusId: parcela.tituloStatusId || 1, // Manter status existente ou usar padrão
        ordem: parcela.ordem,
        vencimento: dataVencimento,
        valorParcela: valorParaSalvar,
        saldo: saldoParaSalvar
      };
      
      // Incluir data de liquidação apenas se existir (preservar, não alterar)
      if (dataLiquidado) {
        parcelaModel.liquidado = dataLiquidado;
      }
      
      // Se a parcela já existe (tem ID), incluir o ID para atualização
      if (parcela.id) {
        parcelaModel.id = parcela.id;
      }

      this.tituloParcelaService.InsertOrUpdate(parcelaModel).subscribe({
        next: (parcelaInserida) => {
          parcelasGeradas.push(parcelaInserida);
          inseridas++;

          if (inseridas === totalParcelas) {
            console.log('Todas as parcelas geradas:', parcelasGeradas);
            this.notifier.openToast(`${parcelasGeradas.length} parcela(s) gerada(s) com sucesso!`, 'Sucesso!', 'success');
            this.OnParcelasGeradas.emit(parcelasGeradas);
            this.close();
            this.gerando = false;
          }
        },
        error: (err) => {
          console.error('Erro ao inserir parcela:', err);
          let errorMessage = 'Erro ao gerar parcelas.';
          if (err.error) {
            if (typeof err.error === 'string') {
              errorMessage = err.error;
            } else if (err.error.message) {
              errorMessage = err.error.message;
            }
          }
          this.notifier.openToast(errorMessage, 'Erro!', 'error');
          this.gerando = false;
        }
      });
    });
  }
}

