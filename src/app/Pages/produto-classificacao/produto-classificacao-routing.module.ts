import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProdutoClassificacaoComponent } from './produto-classificacao.component';





const routes: Routes = [
  {
    path: '',
    component: ProdutoClassificacaoComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdutoClassificacaoRoutingModule { }
