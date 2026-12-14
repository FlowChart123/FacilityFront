import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TurnoTntComponent } from './turno-tnt.component';





const routes: Routes = [
  {
    path: '',
    component: TurnoTntComponent,
    data: {
      title: 'Veiculo Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TurnoTntRoutingModule { }
