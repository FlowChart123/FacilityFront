import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FilialLasmileGrupoComponent } from './filial-lastmile-grupo.component';





const routes: Routes = [
  {
    path: '',
    component: FilialLasmileGrupoComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FilialLasmileGrupoRoutingModule { }
