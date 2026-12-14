import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuariosOperacaoComponent } from './usuarios-operacao.component';




const routes: Routes = [
  {
    path: '',
    component: UsuariosOperacaoComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosOperacaoRoutingModule { }
