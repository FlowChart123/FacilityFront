import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CanalComponent } from './canal.component';



const routes: Routes = [
  {
    path: '',
    component: CanalComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CanalRoutingModule { }
