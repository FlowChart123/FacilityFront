import { Component } from "@angular/core";
import { FilesProxyService } from "src/app/Business/DataServices/files-proxy.service";
import { NotificationService } from "src/app/Business/Services/NotificationService";

@Component({
  selector: "app-teste-envio-arquivos",
  templateUrl: "./teste-envio-arquivos.component.html",
  styleUrls: ["./teste-envio-arquivos.component.scss"],
})
export class TesteEnvioArquivosComponent {
  id = this.newGuid();
  tenantId = "";
  ano = new Date().getFullYear();
  selectedFile: File | null = null;
  busy = false;
  lastResponse: string | null = null;

  constructor(
    private files: FilesProxyService,
    private notify: NotificationService
  ) {
    const t = localStorage.getItem("tenant-selecionada");
    if (t) this.tenantId = t;
  }

  newGuid(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  onFile(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

  enviar(): void {
    this.lastResponse = null;
    if (!this.selectedFile) {
      this.notify.openToast("Selecione um ficheiro.", "Teste envio", "warning");
      return;
    }
    if (!this.tenantId) {
      this.notify.openToast(
        "Preencha TenantId (ou selecione tenant na aplicação).",
        "Teste envio",
        "warning"
      );
      return;
    }

    this.busy = true;
    this.files
      .uploadMultipart(this.id, this.tenantId, this.ano, this.selectedFile)
      .subscribe({
        next: (res) => {
          if (res == null) {
            this.notify.openToast(
              "Resposta vazia (possível falha de rede ou 401).",
              "Teste envio",
              "warning"
            );
            this.busy = false;
            return;
          }
          this.lastResponse = JSON.stringify(res, null, 2);
          this.notify.openToast("Envio concluído.", "Sucesso", "success");
          this.busy = false;
        },
        error: (err) => {
          const msg =
            err?.error && typeof err.error === "string"
              ? err.error
              : err?.message ?? "Erro no envio";
          this.lastResponse = JSON.stringify(err?.error ?? err, null, 2);
          this.notify.openToast(msg, "Erro", "error");
          this.busy = false;
        },
      });
  }
}
