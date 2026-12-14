import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TabelaFreteComponent } from "./tabela-frete.component";

const routes: Routes = [
  {
    path: "",
    component: TabelaFreteComponent,
    data: {
      title: "Laila Component",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabelaFreteRoutingModule {}
