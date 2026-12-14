import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegiaoBaseComponent } from './regiao-base.component';

const routes: Routes = [
  {
    path: '',
    component: RegiaoBaseComponent,
    data: { title: 'Regiões Base' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegiaoBaseRoutingModule {}
