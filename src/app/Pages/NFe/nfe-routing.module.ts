import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NFeComponent } from './nfe.component';

const routes: Routes = [
  {
    path: '',
    component: NFeComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NFeRoutingModule { }
