import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { FaturamentoService } from 'src/app/Business/DataServices/FaturamentoService';
import { FaturamentoParcelaasComponent } from './components/faturamento-parcelaas/faturamento-parcelaas.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-faturamento',
  templateUrl: './faturamento.component.html',
  providers: [FaturamentoService]

})
export class FaturamentoComponent implements OnInit {
  @ViewChild('parcelas') parcelas: FaturamentoParcelaasComponent;

  constructor(private principal: FaturamentoService,
    private notifier: NotificationService,
    private sanitizer: DomSanitizer
  ) {

  }

  tabindex = 0;

  data1 = [];
  data2 = [];

  modoResumo = 0; //0 inserção, 1 manutenção

  ngOnInit(): void {
    this.Initialize();

    
  }

  Initialize() {
    this.principal.Select01().subscribe(px => {
      px.map(p => {
        p._selected = false;
      })
      this.data1 = px;
    });
    this.GetHistorico();
  }

  listData2(item) {
    this.data2 = [];
    this.data1.map(p => {
      if (p.id == item.id) {
        p._selected = true;
      }
      else p._selected = false;
    })

    let tmp = {
      clientesIds: item.clienteId,
      modalIds: item.modalId.toString(),
      tipoServicoPrestadoIds: item.tipoServicoPrestadoId.toString()
    };


    this.principal.Select02(tmp).subscribe(px => {
      px.map(p => {
        p._selected = true;
      });

      this.data2 = px;
      this.modoResumo = 0;
      this.tabindex = 1;

      this.setarTotalDocumentos();
      setTimeout(() => {
        this.parcelas.loadParcelas(null);
      }, 400);

    });


  }

  getTotalListagem() {
    let vr = 0;
    this.data2.map(p => {
      vr += p.valorServico;
    });
    return vr.toFixed(2);
  }

  getTotalSelecao() {
    let filtered = this.data2.filter(p => {
      return p._selected == true;
    });

    let vr = 0;
    filtered.map(p => {
      vr += p.valorServico;
    });
    return vr.toFixed(2);
  }

  getSels() {
    let filtered = this.data2.filter(p => {
      return p._selected == true;
    });
    return filtered;
  }

  setarTotalDocumentos() {
    if (this.modoResumo == 0) {
      this.parcelas.total_documentos = Number.parseFloat(this.getTotalSelecao());
    }
    else {
      this.parcelas.total_documentos = Number.parseFloat(this.getTotalListagem());
    }
  }


  Recalc() {
    this.setarTotalDocumentos();
  }

  ConfirmarFaturamento() {

    let parc = 0;
    this.parcelas.parcelas.map(px => {
      parc += px.getForm().valorPArcela
    });

    // if (this.modoResumo == 0) {
    //   if (parc != Number.parseFloat(this.getTotalSelecao())) {
    //     alert('ERRO: Valor das parcelas não confere com o total selecionado.');
    //     return;
    //   }
    // }
    // else{
    //   if (parc != Number.parseFloat(this.getTotalListagem())) {
    //     alert('ERRO: Valor das parcelas não confere com o total dos items.');
    //     return;
    //   }
    // }

    let par = this.ValidarParcelamento();
    if (par.status == false) {
      return;
    }
    let t = {
      items: this.getSels(),
      parcelamento: par.items
    }


    this.principal.SalvarTituloDocumentos(t).subscribe(px => {
      this.data2 = [];
      this.Initialize();
    })

  }

  historico = [];
  GetHistorico() {
    this.principal.Historico().subscribe(px => {
      this.historico = px;
    });
  }

  getHistoricoSel() {
    return this.data2.filter(pp => {
      return pp._selected == true;
    });
  }

  ExcluirDoHistorico() {
    let sel = this.getHistoricoSel();

    let its = [];
    sel.map(pxx => {
      its.push(pxx.docId);
    });

    let t = {
      items: its
    };
    this.principal.HistoricoRemove(t).subscribe(px => {
      this.VerDocumentos(this.lastTituloId);
      this.Initialize();
    });
  }

  lastTituloId = null;
  VerDocumentos(item) {
    this.data1.map(px => {
      px._selected = false;
    });

    this.lastTituloId = { tituloId: item.tituloId };
    this.data2 = [];
    this.principal.HistoricoDocumentos(item.tituloId).subscribe(px => {
      this.data2 = px;
      this.modoResumo = 1;
      this.tabindex = 1;

      this.setarTotalDocumentos();
      this.carregarPDF(item.tituloId);
    })

    this.parcelas.loadParcelas(this.lastTituloId.tituloId);
  }

  onTabSelected(evt) {
    this.tabindex = evt;
  }

  ValidarParcelamento() {
    let res = {
      status: false,
      items: []
    };

    let tmp = [];
    this.parcelas.parcelas.map(px => {
      if (px.form.invalid) {
        this.notifier.openToast('Parcelamento contém erros!', "Validação!", "error");
        res.status = false;
        return res;
      }
      tmp.push(px.getForm());
    })
    res.status = true;
    res.items = tmp;
    return res;
  }
  SalvarParcelamento() {
    let t = this.ValidarParcelamento();
    if (t.status == false) {
      return;
    }
    let tmp = {
      tituloId: this.lastTituloId.tituloId,
      items: t.items
    }
    this.principal.SalvarParcelamento(tmp).subscribe(px => {
      this.notifier.openToast('Parcelamento salvo com sucesso!', "Sucesso!", "success");
    })
  }

  pdfUrl: SafeResourceUrl | null = null;
  carregarPDF(TituloId) {
    this//.isLoading = true;
    this.principal.gerarPdf(TituloId).subscribe({
      next: (response: ArrayBuffer) => {
        // 1. Cria um Blob a partir do ArrayBuffer
        const blob = new Blob([response], { type: 'application/pdf' });
        
        // 2. Cria uma URL temporária (Object URL) a partir do Blob
        const url = URL.createObjectURL(blob);
        
        // 3. Torna a URL segura para ser usada no DOM (iframe, embed, etc.)
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
        
        //this.isLoading = false;
        
        // Opcional: Para abrir em uma nova aba
        // window.open(url, '_blank');
      },
      error: (err) => {
        console.error('Erro ao gerar PDF', err);
        //this.isLoading = false;
        // Lógica de tratamento de erro para o usuário
      }
    });
  }
}
