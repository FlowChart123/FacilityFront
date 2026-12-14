import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Menuitem2Component } from './menuitem.component';
import { MenuitemPlusComponent } from './menuitem-plus/menuitem-plus.component';







const routes: Routes = [
  {
    path: '',
    component: Menuitem2Component,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Menuitem2RoutingModule { }
