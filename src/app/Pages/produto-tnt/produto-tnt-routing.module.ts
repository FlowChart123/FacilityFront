import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProdutoTntComponent } from './produto-tnt.component';

const routes: Routes = [
  {
    path: '',
    component: ProdutoTntComponent,
    data: {
      title: 'Produto'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdutoTntRoutingModule { }
