import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ImportarXMLComponent } from "./importar-xml.component";

const routes: Routes = [
  {
    path: "",
    component: ImportarXMLComponent,
    data: {
      title: "Laila Component",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ImportarXMLRoutingModule {}
