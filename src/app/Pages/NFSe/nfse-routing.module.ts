import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NFSeComponent } from './nfse.component';


const routes: Routes = [
  {
    path: '',
    component: NFSeComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NFSeRoutingModule { }
