import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CentroCustoComponent } from './centro-custo.component';



const routes: Routes = [
  {
    path: '',
    component: CentroCustoComponent,
    data: {
      title: 'Centro de Custo'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CentroCustoRoutingModule { }







