import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SlaFilial2MesPageComponent } from './sla-filial-2-mes-page.component';


const routes: Routes = [
  {
    path: '',
    component: SlaFilial2MesPageComponent,
    data: {
      title: 'MP Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SlaFilial2MesRoutingModule { }
