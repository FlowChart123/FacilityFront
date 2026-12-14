import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MapsRoteirizacaoComponent } from './maps-roteirizacao.component';

const routes: Routes = [
  {
    path: '',
    component: MapsRoteirizacaoComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MapsRoutingModule { }
