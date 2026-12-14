import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotaFiscalPageComponent } from './nota-fiscal.component';

const routes: Routes = [
  {
    path: '',
    component: NotaFiscalPageComponent,
    data: {
      title: 'MP Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotaFiscalRoutingModule { }
