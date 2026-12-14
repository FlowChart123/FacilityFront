import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VeiculoComponent } from './veiculo.component';



const routes: Routes = [
  {
    path: '',
    component: VeiculoComponent,
    data: {
      title: 'Veiculo Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VeiculoRoutingModule { }
