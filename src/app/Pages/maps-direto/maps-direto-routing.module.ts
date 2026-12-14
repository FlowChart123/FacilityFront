import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MapsDiretoComponent } from './maps-direto.component';


const routes: Routes = [
  {
    path: '',
    component: MapsDiretoComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MapsDiretoRoutingModule { }
