import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PixLandingComponent } from './pix-landing.component';







const routes: Routes = [
  {
    path: '',
    component: PixLandingComponent,
    data: {
      title: 'Laila Component'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PixLandingRoutingModule { }
