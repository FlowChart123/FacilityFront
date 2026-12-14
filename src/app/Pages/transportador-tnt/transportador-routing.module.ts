import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TransportadorComponent } from './transportador.component';






const routes: Routes = [
  {
    path: '',
    component: TransportadorComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransportadorRoutingModule { }
