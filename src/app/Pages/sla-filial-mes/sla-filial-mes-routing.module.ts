import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SlaFilialMesPageComponent } from './sla-filial-mes-page.component';






const routes: Routes = [
  {
    path: '',
    component: SlaFilialMesPageComponent,
    data: {
      title: 'MP Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SlaFilialMesRoutingModule { }
