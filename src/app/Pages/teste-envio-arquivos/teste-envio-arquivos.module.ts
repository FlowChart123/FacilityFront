import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TesteEnvioArquivosComponent } from "./teste-envio-arquivos.component";
import { TesteEnvioArquivosRoutingModule } from "./teste-envio-arquivos-routing.module";

@NgModule({
  declarations: [TesteEnvioArquivosComponent],
  imports: [CommonModule, FormsModule, TesteEnvioArquivosRoutingModule],
})
export class TesteEnvioArquivosModule {}
