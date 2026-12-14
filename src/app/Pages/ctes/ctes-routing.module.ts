import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CtesComponent } from "./ctes.component";

const routes: Routes = [
  {
    path: "",
    component: CtesComponent,
    data: {
      title: "Laila Component",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CtesRoutingModule {}
