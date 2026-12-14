import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VeiculoTntComponent } from './veiculo-tnt.component';




const routes: Routes = [
  {
    path: '',
    component: VeiculoTntComponent,
    data: {
      title: 'Veiculo Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VeiculoTntRoutingModule { }
