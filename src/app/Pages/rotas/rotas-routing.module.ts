import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Rotasomponent } from './rotas.component';



const routes: Routes = [
  {
    path: '',
    component: Rotasomponent,
    data: {
      title: 'Cep Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RotasRoutingModule { }
