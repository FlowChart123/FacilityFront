import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { EtiquetaAnyMarketingComponent } from "./etiqueta-anymarketing.component";

const routes: Routes = [
  {
    path: "",
    component: EtiquetaAnyMarketingComponent,
    data: {
      title: "Laila Component",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EtiquetaAnyMarketingRoutingModule {}
