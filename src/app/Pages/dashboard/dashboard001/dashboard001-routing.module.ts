import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard001Component } from './dashboard001.component';


const routes: Routes = [
  {
    path: '',
    component: Dashboard001Component,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Dashboard001RoutingModule { }
