import { HttpClient, HttpEventType } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { DocumentosService } from "src/app/Business/DataServices/DocumentosService";

@Component({
  selector: "app-upload-files",
  templateUrl: "./upload-files.component.html",
  styleUrls: ["./upload-files.component.sass"],
})
export class UploadFilesComponent implements OnInit {
  selectedFiles: File[] = [];
  progress: number = 0;

  constructor(
    private http: HttpClient,
    private documentoService: DocumentosService
  ) {}

  onFileSelected(event: any) {
    this.selectedFiles = event.target.files;
  }

  uploadFiles() {
    this.progress = 0;

    const formData = new FormData();
    for (let file of this.selectedFiles) {
      this.progress++;
      formData.append("files", file, file.name);
    }

    this.documentoService
      .postFilesNew(
        formData,
        localStorage.getItem("tenant-selecionada").toString()
      )
      .subscribe((f) => {
        if (f) {
          this.progress = 100;
          this.selectedFiles = [];

          alert("Arquivos importados com sucesso");
        }
      });
  }

  ngOnInit(): void {}
}
