import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MatrixPendenciaPageComponent } from './matrix-pendencia-page.component';




const routes: Routes = [
  {
    path: '',
    component: MatrixPendenciaPageComponent,
    data: {
      title: 'MP Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MatrizPendenciasRoutingModule { }
