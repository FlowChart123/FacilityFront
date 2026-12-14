import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RomaneioCargaComponent } from './romaneio-carga.component';

const routes: Routes = [
  {
    path: '',
    component: RomaneioCargaComponent,
    data: {
      title: 'Romaneio Carga'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RomaneioCargaRoutingModule { }
