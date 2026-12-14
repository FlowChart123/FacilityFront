import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegiaoEntregaComponent } from './regiao-entrega.component';

const routes: Routes = [
  {
    path: '',
    component: RegiaoEntregaComponent,
    data: {
      title: 'Região de Entrega',
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegiaoEntregaRoutingModule {}
