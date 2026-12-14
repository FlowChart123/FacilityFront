import { Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { TituloRateioService } from 'src/app/Business/DataServices/TituloRateioService';
import { ContaContabilService } from 'src/app/Business/DataServices/ContaContabilService';
import { CentroCustoService } from 'src/app/Business/DataServices/CentroCustoService';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { AuthService } from 'src/app/Business/Services/AuthService';

@Component({
  selector: 'app-titulo-rateio-modal',
  templateUrl: './titulo-rateio-modal.component.html',
  styleUrls: ['./titulo-rateio-modal.component.css']
})
export class TituloRateioModalComponent implements OnInit {
  @ViewChild('content', { static: true }) content: TemplateRef<any>;
  @Input() tituloId: string | null = null;
  @Input() valorTotal: number = 0;
  @Input() tituloParcelas: any[] = [];
  @Input() itemsIniciais: any[] = []; // Para receber items temporários do componente principal
  @Output() OnItemsChange = new EventEmitter<any[]>();

  private modal: NgbModalRef;
  form: FormGroup;
  items: any[] = [];
  contasContabeis: any[] = [];
  centrosCusto: any[] = [];
  filiais: any[] = [];
  editMode = false;
  editingItem: any = null;
  submitted = false;

  constructor(
    private modalService: NgbModal,
    private fb: FormBuilder,
    private tituloRateioService: TituloRateioService,
    private contaContabilService: ContaContabilService,
    private centroCustoService: CentroCustoService,
    private filialService: FilialService,
    private authService: AuthService,
    private notifier: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.loadContasContabeis();
    this.loadCentrosCusto();
    this.loadFiliais();
  }

  createForm() {
    this.form = this.fb.group({
      id: [null],
      contaContabilId: [null, [Validators.required]],
      centroCustoId: [null, [Validators.required]],
      filialId: [null, [Validators.required]],
      valor: [null, [Validators.required, this.valorMinimoValidator]]
    });

    // Validar valor em tempo real
    this.form.get('valor')?.valueChanges.subscribe(() => {
      const valorControl = this.form.get('valor');
      if (valorControl && valorControl.value !== null && valorControl.value !== undefined) {
        if (this.isValorExcedente()) {
          valorControl.setErrors({ max: true });
        } else if (valorControl.hasError('max')) {
          // Remover erro de max se não exceder mais
          const errors = valorControl.errors;
          if (errors) {
            delete errors['max'];
            if (Object.keys(errors).length === 0) {
              valorControl.setErrors(null);
            } else {
              valorControl.setErrors(errors);
            }
          }
        }
      }
      // Forçar detecção de mudanças para atualizar estado do botão
      this.cdr.detectChanges();
    });
    
    // Observar mudanças em todos os campos para atualizar estado do botão
    this.form.valueChanges.subscribe(() => {
      this.cdr.detectChanges();
    });
    
    // Observar mudanças no status do formulário
    this.form.statusChanges.subscribe(() => {
      this.cdr.detectChanges();
    });
    
    // Forçar detecção de mudanças após um pequeno delay para garantir que o formulário está pronto
    setTimeout(() => {
      this.cdr.detectChanges();
    }, 0);
  }

  open() {
    if (this.valorTotal <= 0) {
      this.notifier.openToast('O título deve ter um valor maior que zero para fazer o rateio', 'Atenção!', 'warning');
      return;
    }
    
    // Se não houver tituloId (modo rascunho), usar items iniciais
    if (!this.tituloId || this.tituloId === '00000000-0000-0000-0000-000000000000') {
      // Sempre usar items iniciais quando fornecidos (modo rascunho)
      // Isso garante que os dados sejam preservados quando o modal é reaberto
      if (this.itemsIniciais && Array.isArray(this.itemsIniciais)) {
        this.items = this.itemsIniciais.map(item => ({ ...item })); // Deep copy
        console.log('Modal aberto em modo rascunho. Items iniciais recebidos:', this.itemsIniciais.length);
      } else {
        this.items = [];
        console.log('Modal aberto em modo rascunho. Nenhum item inicial fornecido.');
      }
      
      // Preencher campos de nome para items que não os têm
      this.items.forEach(item => {
        if (!item.filialNome && item.filialId) {
          item.filialNome = this.getFilialNome(item.filialId);
        }
        if (!item.contaContabilNome && item.contaContabilId) {
          item.contaContabilNome = this.getContaContabilNome(item.contaContabilId);
        }
        if (!item.centroCustoNome && item.centroCustoId) {
          item.centroCustoNome = this.getCentroCustoNome(item.centroCustoId);
        }
      });
      console.log('Modal aberto em modo rascunho. Items carregados:', this.items.length);
    } else {
      // Modo edição: carregar do backend
      this.loadItems();
    }
    
    // Resetar formulário e modo de edição
    this.resetForm();
    this.editMode = false;
    this.editingItem = null;
    this.submitted = false;
    
    // Definir filial padrão do usuário logado
    const filialId = this.authService.getFilialSelecionada();
    if (filialId) {
      this.form.patchValue({ filialId: parseInt(filialId) });
    }
    
    // Forçar detecção de mudanças para garantir que o estado do formulário seja atualizado
    setTimeout(() => {
      this.cdr.detectChanges();
    }, 0);
    
    this.modal = this.modalService.open(this.content, { 
      size: 'xl',
      backdrop: 'static', // Impede fechar clicando fora
      keyboard: false // Impede fechar com ESC
    });
  }

  close() {
    // Sempre emitir items atualizados antes de fechar (mesmo se parcial)
    console.log('Modal de rateio fechando. Items atuais:', this.items);
    this.emitItemsChange();
    
    // Preservar items antes de fechar (não resetar this.items)
    // Os items serão carregados novamente quando o modal for reaberto via itemsIniciais
    
    if (this.modal) {
      this.modal.close();
    }
    
    // Resetar apenas o formulário após fechar, mas manter os items
    setTimeout(() => {
      this.resetForm();
    }, 100);
  }

  forceClose() {
    // Método para forçar fechamento (caso necessário)
    // Sempre emitir items atualizados antes de fechar
    this.emitItemsChange();
    
    if (this.modal) {
      this.modal.close();
    }
    this.resetForm();
  }

  isRateioCompleto(): boolean {
    const total = this.getTotal();
    // Usando toFixed para evitar problemas de ponto flutuante
    const totalFixed = parseFloat(total.toFixed(2));
    const valorTotalFixed = parseFloat(this.valorTotal.toFixed(2));
    const diferenca = Math.abs(totalFixed - valorTotalFixed);
    // Considerar completo se a diferença for menor ou igual a 0.01 (tolerância para arredondamento)
    return diferenca <= 0.01;
  }

  getPercentualRateado(): number {
    if (this.valorTotal === 0) return 0;
    const percentual = (this.getTotal() / this.valorTotal) * 100;
    return parseFloat(percentual.toFixed(2));
  }

  getValorFaltante(): number {
    const total = this.getTotal();
    const valorTotalFixed = parseFloat(this.valorTotal.toFixed(2));
    const faltante = valorTotalFixed - total;
    return Math.max(0, parseFloat(faltante.toFixed(2)));
  }

  getPercentualFaltante(): number {
    if (this.valorTotal === 0) return 100;
    const percentual = (this.getValorFaltante() / this.valorTotal) * 100;
    return parseFloat(percentual.toFixed(2));
  }

  getValorMaximoPermitido(): number {
    const totalAtual = this.getTotal();
    const valorTotalFixed = parseFloat(this.valorTotal.toFixed(2));
    
    // Se estiver editando, considerar o valor antigo
    if (this.editingItem && this.editingItem.id) {
      const valorAntigo = parseFloat(this.editingItem.valor) || 0;
      const totalSemItemAtual = totalAtual - valorAntigo;
      const saldoDisponivel = valorTotalFixed - totalSemItemAtual;
      // Retornar 0 se não houver saldo, ou o saldo disponível
      return Math.max(0, parseFloat(saldoDisponivel.toFixed(2)));
    }
    
    const saldoDisponivel = valorTotalFixed - totalAtual;
    // Retornar 0 se não houver saldo, ou o saldo disponível
    return Math.max(0, parseFloat(saldoDisponivel.toFixed(2)));
  }

  isValorExcedente(): boolean {
    if (!this.form || !this.form.get('valor')?.value) return false;
    const valorDigitado = parseFloat(this.form.get('valor')?.value);
    if (isNaN(valorDigitado) || valorDigitado <= 0) return false;
    const valorMaximo = this.getValorMaximoPermitido();
    // Só considera excedente se o valor digitado for maior que o máximo permitido
    // Valores menores ou iguais ao máximo são permitidos
    return valorDigitado > valorMaximo;
  }

  loadContasContabeis() {
    this.contaContabilService.List().subscribe(
      (lista) => {
        this.contasContabeis = lista || [];
      },
      (error) => {
        console.error('Erro ao carregar contas contábeis:', error);
        this.notifier.openToast('Erro ao carregar contas contábeis', 'Erro!', 'error');
      }
    );
  }

  loadItems() {
    if (!this.tituloId) {
      console.log('loadItems: tituloId não informado');
      return;
    }
    
    const tituloIdStr = String(this.tituloId);
    console.log('loadItems: Carregando itens para tituloId:', tituloIdStr);
    
    this.tituloRateioService.GetByTituloId(tituloIdStr).subscribe({
      next: (lista) => {
        console.log('loadItems: Itens recebidos do backend:', lista);
        this.items = lista || [];
        console.log('loadItems: Total de itens carregados:', this.items.length);
      },
      error: (error) => {
        console.error('Erro ao carregar itens:', error);
        console.error('Status:', error.status);
        console.error('Error body:', error.error);
        this.notifier.openToast('Erro ao carregar lançamentos', 'Erro!', 'error');
      }
    });
  }

  loadCentrosCusto() {
    this.centroCustoService.List().subscribe(
      (lista) => {
        this.centrosCusto = lista || [];
      },
      (error) => {
        console.error('Erro ao carregar centros de custo:', error);
        this.notifier.openToast('Erro ao carregar centros de custo', 'Erro!', 'error');
      }
    );
  }

  loadFiliais() {
    this.filialService.GetListByTenantId().subscribe(
      (lista) => {
        this.filiais = lista || [];
      },
      (error) => {
        console.error('Erro ao carregar filiais:', error);
        this.notifier.openToast('Erro ao carregar filiais', 'Erro!', 'error');
      }
    );
  }

  addItem() {
    this.submitted = true;
    
    // Validar se o valor excede antes de validar o formulário
    if (this.isValorExcedente()) {
      this.notifier.openToast(
        `O valor excede o saldo disponível. Valor máximo permitido: ${this.getValorMaximoPermitido().toFixed(2)}`, 
        'Atenção!', 
        'warning'
      );
      return;
    }
    
    if (this.form.invalid) {
      console.log('Formulário inválido:', this.form.errors);
      console.log('Erros do formulário:', {
        contaContabilId: this.form.get('contaContabilId')?.errors,
        centroCustoId: this.form.get('centroCustoId')?.errors,
        filialId: this.form.get('filialId')?.errors,
        valor: this.form.get('valor')?.errors
      });
      return;
    }

    const formValue = this.form.value;
    const novoValor = parseFloat(formValue.valor);
    if (isNaN(novoValor) || novoValor <= 0) {
      this.notifier.openToast('Valor inválido', 'Atenção!', 'warning');
      return;
    }
    
    const totalAtual = this.getTotal();
    
    // Se estiver editando, subtrair o valor antigo
    let totalFinal = totalAtual + novoValor;
    if (this.editingItem && this.editingItem.id) {
      const valorAntigo = parseFloat(this.editingItem.valor) || 0;
      totalFinal = totalAtual - valorAntigo + novoValor;
    }
    
    // Validar se não ultrapassa o valor total
    const valorTotalFixed = parseFloat(this.valorTotal.toFixed(2));
    if (totalFinal > valorTotalFixed) {
      const valorPermitido = valorTotalFixed - (totalAtual - (this.editingItem?.valor || 0));
      this.notifier.openToast(
        `O valor excede o total do título. Valor máximo permitido: ${valorPermitido.toFixed(2)}`, 
        'Atenção!', 
        'warning'
      );
      return;
    }

    // Validar campos antes de enviar
    if (!formValue.contaContabilId || formValue.contaContabilId <= 0) {
      this.notifier.openToast('Conta contábil é obrigatória', 'Atenção!', 'warning');
      return;
    }
    if (!formValue.centroCustoId || formValue.centroCustoId <= 0) {
      this.notifier.openToast('Centro de custo é obrigatório', 'Atenção!', 'warning');
      return;
    }
    if (!formValue.filialId || formValue.filialId <= 0) {
      this.notifier.openToast('Filial é obrigatória', 'Atenção!', 'warning');
      return;
    }
    const item: any = {
      contaContabilId: parseInt(formValue.contaContabilId),
      centroCustoId: parseInt(formValue.centroCustoId),
      filialId: parseInt(formValue.filialId),
      valor: parseFloat(novoValor.toFixed(2))
    };

    // Adicionar ID apenas se estiver editando e for válido
    if (formValue.id && formValue.id !== '00000000-0000-0000-0000-000000000000' && formValue.id !== '' && formValue.id !== null) {
      item.id = String(formValue.id);
    }

    // Modo rascunho: apenas atualizar array local (não salvar no backend)
    if (!this.tituloId || this.tituloId === '00000000-0000-0000-0000-000000000000') {
      // Preencher campos de nome para exibição no grid
      item.filialNome = this.getFilialNome(item.filialId);
      item.contaContabilNome = this.getContaContabilNome(item.contaContabilId);
      item.centroCustoNome = this.getCentroCustoNome(item.centroCustoId);
      
      if (this.editingItem && this.editingItem.id) {
        // Editar item existente no array
        const index = this.items.findIndex(i => i.id === item.id);
        if (index >= 0) {
          this.items[index] = { ...this.items[index], ...item };
        }
      } else {
        // Adicionar novo item ao array
        // Gerar ID temporário se não existir
        if (!item.id) {
          item.id = 'temp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }
        this.items.push(item);
      }
      this.notifier.openToast('Lançamento adicionado!', 'Sucesso!', 'success');
      this.resetForm();
      this.emitItemsChange();
      return;
    }

    // Modo edição: salvar no backend
    // Garantir que tituloId seja uma string válida (Guid)
    const tituloIdStr = String(this.tituloId);
    item.tituloId = tituloIdStr;

    console.log('Item a ser enviado:', item);
    console.log('TituloId:', tituloIdStr);
    console.log('Tipo do TituloId:', typeof tituloIdStr);

    console.log('Enviando item para o backend:', JSON.stringify(item, null, 2));
    
    this.tituloRateioService.InsertOrUpdate(item).subscribe({
      next: (result) => {
        console.log('Resultado do salvamento:', result);
        this.notifier.openToast('Lançamento salvo com sucesso!', 'Sucesso!', 'success');
        // Aguardar um pouco antes de recarregar para garantir que o backend processou
        setTimeout(() => {
          this.loadItems();
        }, 300);
        this.resetForm();
        this.emitItemsChange();
      },
      error: (error) => {
        console.error('Erro completo ao salvar lançamento:', error);
        console.error('Status:', error.status);
        console.error('Mensagem:', error.message);
        console.error('Error body:', error.error);
        console.error('Error completo:', JSON.stringify(error, null, 2));
        let errorMessage = 'Erro ao salvar lançamento';
        if (error.error) {
          if (typeof error.error === 'string') {
            errorMessage = error.error;
          } else if (error.error.message) {
            errorMessage = error.error.message;
          } else if (error.error.error && typeof error.error.error === 'string') {
            errorMessage = error.error.error;
          } else if (error.error.Errors && Array.isArray(error.error.Errors)) {
            errorMessage = error.error.Errors.map((e: any) => e.message || e).join('; ');
          }
        }
        this.notifier.openToast(errorMessage, 'Erro!', 'error');
      }
    });
  }

  editItem(item: any) {
    this.editingItem = item;
    this.editMode = true;
    this.form.patchValue({
      id: item.id,
      contaContabilId: item.contaContabilId,
      centroCustoId: item.centroCustoId,
      filialId: item.filialId,
      valor: item.valor
    });
  }

  deleteItem(item: any) {
    if (confirm('Deseja realmente excluir este lançamento?')) {
      // Modo rascunho: apenas remover do array local
      if (!this.tituloId || this.tituloId === '00000000-0000-0000-0000-000000000000') {
        const index = this.items.findIndex(i => i.id === item.id);
        if (index >= 0) {
          this.items.splice(index, 1);
          this.notifier.openToast('Lançamento removido!', 'Sucesso!', 'success');
          this.emitItemsChange();
        }
        return;
      }

      // Modo edição: deletar no backend
      this.tituloRateioService.Delete([item.id]).subscribe(
        () => {
          this.notifier.openToast('Lançamento excluído com sucesso!', 'Sucesso!', 'success');
          this.loadItems();
          this.emitItemsChange();
        },
        (error) => {
          console.error('Erro ao excluir lançamento:', error);
          this.notifier.openToast('Erro ao excluir lançamento', 'Erro!', 'error');
        }
      );
    }
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.form.reset({
      id: null,
      contaContabilId: null,
      centroCustoId: null,
      filialId: null,
      valor: null
    });
    this.editMode = false;
    this.editingItem = null;
    this.submitted = false;
    // Forçar detecção de mudanças após reset
    this.cdr.detectChanges();
  }

  getContaContabilNome(id: number): string {
    const conta = this.contasContabeis.find(c => c.id === id);
    if (conta) {
      const codigo = conta.codigo || '';
      const descricao = conta.descricao || '';
      return codigo && descricao ? `${codigo} - ${descricao}` : (descricao || codigo || '');
    }
    return '';
  }

  getCentroCustoNome(id: number): string {
    const centro = this.centrosCusto.find(c => c.id === id);
    if (centro) {
      const codigo = centro.codigo || '';
      const descricao = centro.descricao || '';
      return codigo && descricao ? `${codigo} - ${descricao}` : (descricao || codigo || '');
    }
    return '';
  }

  getFilialNome(id: number): string {
    const filial = this.filiais.find(f => f.id === id);
    if (filial) {
      return filial.filialNome || '';
    }
    return '';
  }

  getTotal(): number {
    const total = this.items.reduce((sum, item) => sum + (parseFloat(item.valor) || 0), 0);
    return parseFloat(total.toFixed(2));
  }

  emitItemsChange() {
    // Garantir que todos os items tenham os campos de nome preenchidos antes de emitir
    const itemsComNomes = this.items.map(item => {
      const itemCompleto = { ...item };
      if (!itemCompleto.filialNome && itemCompleto.filialId) {
        itemCompleto.filialNome = this.getFilialNome(itemCompleto.filialId);
      }
      if (!itemCompleto.contaContabilNome && itemCompleto.contaContabilId) {
        itemCompleto.contaContabilNome = this.getContaContabilNome(itemCompleto.contaContabilId);
      }
      if (!itemCompleto.centroCustoNome && itemCompleto.centroCustoId) {
        itemCompleto.centroCustoNome = this.getCentroCustoNome(itemCompleto.centroCustoId);
      }
      return itemCompleto;
    });
    
    console.log('Emitindo items change:', itemsComNomes);
    console.log('Total de items:', itemsComNomes.length);
    this.OnItemsChange.emit(itemsComNomes);
  }

  get f() {
    return this.form.controls;
  }

  podeEditarRateio(): boolean {
    // Se alguma parcela tiver saldo diferente do valor, não pode editar o rateio
    if (!this.tituloParcelas || this.tituloParcelas.length === 0) {
      return true; // Se não houver parcelas, permite editar
    }
    
    for (let parcela of this.tituloParcelas) {
      const saldo = parcela.saldo !== null && parcela.saldo !== undefined ? parcela.saldo : parcela.valorParcela;
      const valor = parcela.valorParcela || parcela.valor || 0;
      // Se o saldo for diferente do valor (com tolerância de 1 centavo), não pode editar
      if (Math.abs(saldo - valor) >= 0.01) {
        return false;
      }
    }
    
    return true;
  }

  podeAdicionarItem(): boolean {
    const podeEditar = this.podeEditarRateio();
    const rateioCompleto = this.isRateioCompleto();
    const formValido = this.form.valid;
    
    return podeEditar && !rateioCompleto && formValido;
  }

  valorMinimoValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value === null || control.value === undefined || control.value === '') {
      return null; // Deixa o Validators.required fazer o trabalho
    }
    const valor = parseFloat(control.value);
    if (isNaN(valor) || valor < 0.01) {
      return { min: { min: 0.01, actual: valor } };
    }
    return null;
  }
}

