import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KpiCtesEmitidosPageComponent } from './kpi-ctes-emitidos-page.component';

const routes: Routes = [
  {
    path: '',
    component: KpiCtesEmitidosPageComponent,
    data: { title: 'KPI CT-e Emitidos' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class KpiCtesEmitidosRoutingModule {}
