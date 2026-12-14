import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { switchMap } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { NotificationService } from "../Services/NotificationService";
import { BaseService } from "../Services/BaseService";

/**
 * Envio direto para a API de ficheiros em produção: {@link environment.filesApi}/api/files/create-file.
 * Não usa o WebApi do Facility em debug (ex.: localhost:7068/api/files/upload).
 * O {@link LoaderInterceptor} envia o mesmo JWT do Facility (válido na Files se JWT:Key for igual).
 */
@Injectable({ providedIn: "root" })
export class FilesProxyService extends BaseService {
  constructor(
    private http: HttpClient,
    notificationService: NotificationService
  ) {
    super(notificationService);
  }

  private readonly createFileUrl = `${String(
    environment.filesApi ?? "https://back-end.files.sistecno.com.br"
  )
    .trim()
    .replace(/\/$/, "")}/api/files/create-file`;

  /**
   * Monta o corpo no formato CreateFileRequest e faz POST na URL de produção da API Files.
   */
  uploadMultipart(
    id: string,
    tenantId: string,
    ano: number,
    file: File
  ): Observable<unknown> {
    return this.buildCreateFileBody(id, tenantId, ano, file).pipe(
      switchMap((body) => this.http.post(this.createFileUrl, body))
    );
  }

  private buildCreateFileBody(
    id: string,
    tenantId: string,
    ano: number,
    file: File
  ): Observable<Record<string, unknown>> {
    return new Observable((subscriber) => {
      const ext = (file.name.split(".").pop() || "bin").toLowerCase();
      const isXml =
        ext === "xml" ||
        (!!file.type &&
          (file.type.includes("xml") || file.type === "text/xml"));

      if (isXml) {
        const fr = new FileReader();
        fr.onload = () => {
          const xmlText = this.normalizeXmlForSqlXmlColumn(String(fr.result ?? ""));
          subscriber.next({
            ano,
            id,
            tenantId,
            nomeArquivo: file.name,
            tipoArquivo: file.type || "application/xml",
            xml: xmlText,
            codificacao: "UTF-8",
            extensao: ext === "xml" ? "xml" : ext,
          });
          subscriber.complete();
        };
        fr.onerror = () => subscriber.error(new Error("Falha ao ler o ficheiro."));
        fr.readAsText(file, "UTF-8");
        return;
      }

      const fr = new FileReader();
      fr.onload = () => {
        const buf = new Uint8Array(fr.result as ArrayBuffer);
        let binary = "";
        for (let i = 0; i < buf.length; i++) {
          binary += String.fromCharCode(buf[i]);
        }
        subscriber.next({
          ano,
          id,
          tenantId,
          nomeArquivo: file.name,
          tipoArquivo: file.type || "application/octet-stream",
          conteudo: btoa(binary),
          codificacao: "Base64",
          extensao: ext,
        });
        subscriber.complete();
      };
      fr.onerror = () => subscriber.error(new Error("Falha ao ler o ficheiro."));
      fr.readAsArrayBuffer(file);
    });
  }

  /**
   * SQL Server XML em NVARCHAR falha quando há declaração XML com encoding.
   * Remove BOM e "<?xml ...?>" para evitar erro "unable to switch the encoding".
   */
  private normalizeXmlForSqlXmlColumn(xmlText: string): string {
    return xmlText
      .replace(/^\uFEFF/, "")
      .replace(/^\s*<\?xml[^>]*\?>\s*/i, "");
  }
}
