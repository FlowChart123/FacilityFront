import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RomaneioComponent } from "./romaneio.component";

const routes: Routes = [
  {
    path: "",
    component: RomaneioComponent,
    data: {
      title: "Romaneio",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RomaneioRoutingModule {}
