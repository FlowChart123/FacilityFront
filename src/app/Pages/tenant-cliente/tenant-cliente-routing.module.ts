import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TenantClienteComponent } from './tenant-cliente.component';





const routes: Routes = [
  {
    path: '',
    component: TenantClienteComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TenantClienteRoutingModule { }
