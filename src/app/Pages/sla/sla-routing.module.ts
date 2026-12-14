import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SlaPageComponent } from './sla-page.component';





const routes: Routes = [
  {
    path: '',
    component: SlaPageComponent,
    data: {
      title: 'MP Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SlaRoutingModule { }
