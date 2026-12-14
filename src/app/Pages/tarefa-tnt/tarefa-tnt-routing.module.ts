import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TarefaTntComponent } from './tarefa-tnt.component';





const routes: Routes = [
  {
    path: '',
    component: TarefaTntComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TarefaTntRoutingModule { }
