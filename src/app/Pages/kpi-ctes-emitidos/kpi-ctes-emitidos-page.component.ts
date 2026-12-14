import { Component, OnInit } from '@angular/core';
import { EventEmitterService } from 'src/app/Business/Services/EventEmitterService';
import { KpiCteEmitidosService } from 'src/app/Business/DataServices/KpiCteEmitidosService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';

@Component({
  selector: 'app-kpi-ctes-emitidos-page',
  templateUrl: './kpi-ctes-emitidos-page.component.html',
  styleUrls: ['./kpi-ctes-emitidos-page.component.css']
})
export class KpiCtesEmitidosPageComponent extends BasePageComponent implements OnInit {

  data: any[] = [];
  tenantSelecionado = '';
  anoMesInicial = '';
  anoMesFinal = '';
  loading = false;

  constructor(private kpiService: KpiCteEmitidosService) {
    super();
  }

  ngOnInit(): void {
    this.tenantSelecionado = localStorage.getItem('tenant-selecionada') || '';
    const hoje = new Date();
    const y = hoje.getFullYear();
    const m = String(hoje.getMonth() + 1).padStart(2, '0');
    this.anoMesFinal = `${y}-${m}`;
    const ini = new Date(hoje);
    ini.setMonth(ini.getMonth() - 2);
    this.anoMesInicial = `${ini.getFullYear()}-${String(ini.getMonth() + 1).padStart(2, '0')}`;
    const statementEmitter = EventEmitterService.get('statement');
    if (statementEmitter && statementEmitter.subscribe) {
      statementEmitter.subscribe((px: any) => {
        if (px && px.tenantId) {
          this.tenantSelecionado = px.tenantId;
          this.buscar();
        }
      });
    }
    // Chamar a API ao carregar a página quando já houver tenant (para a controller ser atingida)
    if (this.tenantSelecionado && this.anoMesInicial && this.anoMesFinal) {
      this.buscar();
    }
  }

  buscar(): void {
    if (!this.tenantSelecionado) {
      return;
    }
    if (!this.anoMesInicial || !this.anoMesFinal) {
      return;
    }
    this.loading = true;
    this.kpiService.listar(this.tenantSelecionado, this.anoMesInicial, this.anoMesFinal).subscribe({
      next: (result) => {
        this.data = Array.isArray(result) ? result : [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  Edit(_l: any): void {}

  /** Chamada ao clicar em Adicionar – dispara a API para testar se a controller é alcançada. */
  Adding(): void {
    this.buscar();
  }

  PrintContent(): void {}
}
