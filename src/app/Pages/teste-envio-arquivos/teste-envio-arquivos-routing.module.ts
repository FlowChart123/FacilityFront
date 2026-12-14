import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TesteEnvioArquivosComponent } from "./teste-envio-arquivos.component";

const routes: Routes = [
  {
    path: "",
    component: TesteEnvioArquivosComponent,
    data: { title: "Teste envio ficheiros" },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TesteEnvioArquivosRoutingModule {}
