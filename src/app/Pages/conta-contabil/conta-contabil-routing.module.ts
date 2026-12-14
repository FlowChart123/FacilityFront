import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContaContabilComponent } from './conta-contabil.component';



const routes: Routes = [
  {
    path: '',
    component: ContaContabilComponent,
    data: {
      title: 'Conta Contábil'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContaContabilRoutingModule { }







