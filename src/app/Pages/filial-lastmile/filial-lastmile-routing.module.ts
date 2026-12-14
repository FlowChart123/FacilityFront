import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FilialLastmileComponent } from './filial-lastmile.component';




const routes: Routes = [
  {
    path: '',
    component: FilialLastmileComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FilialLasmileRoutingModule { }
