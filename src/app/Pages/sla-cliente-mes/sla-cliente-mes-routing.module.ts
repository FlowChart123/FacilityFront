import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SlaClienteMesPageComponent } from './sla-cliente-mes-page.component';





const routes: Routes = [
  {
    path: '',
    component: SlaClienteMesPageComponent,
    data: {
      title: 'MP Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SlaClienteMesRoutingModule { }
