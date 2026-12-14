import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoteirizacaoComponent } from './roteirizacao/roteirizacao.component';

const routes: Routes = [
  {
    path: '',
    component: RoteirizacaoComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoteirizacaoRoutingModule { }
