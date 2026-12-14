import {
  EventEmitter,
  Component,
  OnInit,
  Output,
  ViewChild,
  ChangeDetectorRef,
  TemplateRef,
  Input,
} from "@angular/core";
import { FormBuilder, FormGroup, NgForm, Validators } from "@angular/forms";
import { NgbCalendar, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { formatDate } from "@angular/common";
import { GenericListService } from "src/app/Business/DataServices/GenericListService";
import { NotificationService } from "src/app/Business/Services/NotificationService";
import { RomaneioService } from "src/app/Business/DataServices/RomaneioService";
import { Romaneio } from "src/app/Business/Models/romaneio";
import { TenantService } from "src/app/Business/DataServices/TenantService";
import { DocumentosService } from "src/app/Business/DataServices/DocumentosService";
const now = new Date();
@Component({
  selector: "app-romaneio-form",
  templateUrl: "./romaneio-form.component.html",
  providers: [RomaneioService, GenericListService, TenantService],
})
export class RomaneioFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild("primaryFormElement") primaryFormElement: NgForm;
  @ViewChild("modalPesquisaDocumentos")
  modalPesquisaDocumentos: TemplateRef<any>;

  submitted = false;
  form: FormGroup;
  title = "";
  mode = "zero";
  editMode = false;
  numeroRomaneio: string = "";
  listNfe: any[] = [];
  tot_nfesMetragemCubica = 0.0;
  tot_volumes;
  tot_pesoLiquido = 0.0;
  tot_pesoBruto = 0.0;
  tot_pesoCubado = 0.0;
  tot_valorDaNota = 0.0;

  constructor(
    private principalsService: RomaneioService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private notifier: NotificationService,
    private documentoService: DocumentosService,
    private modalService: NgbModal
  ) {}

  @Input() model;

  ngOnInit(): void {
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = "zero";
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = "Romaneio - ";
      this.editMode = true;
      this._get_record(this.model.id);
    } else {
      this.title = "Romaneio - Novo";
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    var date = new Date();
    console.log(date.toLocaleDateString("pt-BR"));

    this.form = this.fb.group({
      id: [this.model.id],
      tenantId: [this.model.tenantId, [Validators.required]],
      dataEmissao: [
        [formatDate(date, "yyyy-MM-dd", "en")],
        [Validators.required],
      ],
      chavePesquisa: ["", []],
      documentoId: ["", []],
      romaneioTipoId: [this.model.romaneioTipoId, []],
      romaneioStatusId: [this.model.romaneioStatusId, []],
      kanabanId: ["1", []],
      observacao: [this.model.observacao],
      nfes: ["", []],
    });
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      tenantId: null,
      id: "",
    } as Romaneio;
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.createForm();
    this.principalsService.Load(id).subscribe((p) => {
      this.model = p;
      if (p.id) {
        this.form.controls["id"].setValue(p.id);
        this.numeroRomaneio = "ROMANEIO - Nº.: " + p.numero + "(" + p.id + ")";
        this.form.controls["romaneioTipoId"].setValue(p.romaneioTipoId);
        this.form.controls["romaneioStatusId"].setValue(p.romaneioStatusId);
        this.form.controls["dataEmissao"].setValue(
          formatDate(p.dataEmissao, "yyyy-MM-dd", "en")
        );
        this.form.controls["observacao"].setValue(p.observacao);

        if (p.romaneioDocumentos && p.romaneioDocumentos.length) {
          p.romaneioDocumentos.forEach((element) => {
            this.form.controls["chavePesquisa"].setValue(
              p.romaneioDocumentos[0].documento.documento.chave
            );
            this.addNfe();
          });
        }
      }
    });
  }

  ResetForm() {
    this.model = null;
    this.mode = "zero";
  }

  Back() {
    this.ResetForm();
    this.form = null;
    var res = {
      mode: "back",
      result: "---",
    };
    this.OnCallBack.emit(res);
  }

  SaveEnd() {
    this.submitted = true;
    const sendObject = {
      tenantId: localStorage.getItem("tenant-selecionada").toString(),
      documentos: this.listNfe,
      romaneioStatusId: Number(this.form.controls["romaneioStatusId"].value),
      kanabanId: 1,
      romaneioTipoId: Number(this.form.controls["romaneioTipoId"].value),
      filialId: Number(localStorage.getItem("filial-selecionada").toString()),
      observacao: this.form.controls["observacao"].value,
    };

    if (this.form.controls["id"].value === "") {
      this.principalsService.InsertRomaneio(sendObject).subscribe((p) => {
        const c = p;
        this.notifier.openToast(
          "Informações salvas com sucesso!",
          "Confirmado!",
          "success"
        );
        if (!this.model.id) {
          this.Back();
        }
      });
    } else {
      this.principalsService
        .EditRomaneio({ ...sendObject, id: this.form.controls["id"].value })
        .subscribe((p) => {
          const c = p;
          this.notifier.openToast(
            "Informações salvas com sucesso!",
            "Confirmado!",
            "success"
          );
          if (!this.model.id) {
            this.Back();
          }
        });
    }
  }
 
  addNfe() {
    if (this.form.get("chavePesquisa").value.length === 44) {
      const existe = this.listNfe.find(
        (e) => e.chave === this.form.get("chavePesquisa").value
      );

      if (existe) {
        alert("NFe já adicionada");
        return;
      }

      this.documentoService
        .getByChave(this.form.get("chavePesquisa").value)
        .subscribe(async (ret) => {
          if (ret) {
            const nf = {
              tipoDoc: ret.chave.substr(20, 2) == "55" ? "NFe" : "CTe",
              tipoDocumentoId: ret.tipoDocumentoId,
              dataEmissao: ret.dataEmissao,
              numero: ret.numero,
              serie: ret.serie,
              chave: ret.chave,
              volumes: ret.documentoTotal?.volumes || 1,
              pesoLiquido: ret.documentoTotal?.pesoLiquido || 0,
              metragemCubica: ret.documentoTotal?.metragemCubica || 0,
              pesoBruto: ret.documentoTotal?.pesoBruto || 0,
              pesoCubado: ret.documentoTotal?.pesoCubado || 0,
              valorDaNota: ret.documentoTotal?.valorNota || 0,
              id: ret.id,
            };
            this.listNfe.push(nf);
            this.calculateTotaisNfes();
            this.form.controls["chavePesquisa"].setValue("");
          }
        });
    } else {
      this.openModalDocs(this.modalPesquisaDocumentos);
    }
  }

  async calculateTotaisNfes() {
    this.tot_pesoLiquido = this.listNfe.reduce((accumulator, item) => {
      this.tot_nfesMetragemCubica = this.listNfe.reduce((accumulator, item) => {
        return (accumulator += item.metragemCubica);
      }, 0);
      this.tot_volumes = this.listNfe.reduce((accumulator, item) => {
        return (accumulator += item.volumes);
      }, 0);

      return (accumulator += item.pesoLiquido);
    }, 0);

    this.tot_pesoBruto = this.listNfe.reduce((accumulator, item) => {
      return (accumulator += item.pesoBruto);
    }, 0);

    this.tot_pesoCubado = this.listNfe.reduce((accumulator, item) => {
      return (accumulator += item.pesoCubado);
    }, 0);
 
    this.tot_valorDaNota = this.listNfe.reduce((accumulator, item) => {
      return (accumulator += item.valorDaNota);
    }, 0);
  }

  deleteNfe(obj) {
    if (confirm("Tem certeza que deseja apagar a NFe " + obj.numero + "?")) {
      this.listNfe = this.listNfe.filter((e) => {
        return e.id != obj.id;
      });
    }
    this.calculateTotaisNfes();
  }

  openModalDocs(content) {
    this.modalService.open(content, {
      size: "lg",
    });
    if (this.form.controls["chavePesquisa"].value !== "")
      this.localizardocumentos();
  }

  openModalDocsSel(content) {
    if (this.form.controls["chavePesquisa"].value === "") {
      alert("Informe uma Chave ou Número do Documento");
      return;
    }

    this.modalService.open(content, {
      size: "lg",
    });
    this.localizardocumentos();
  }

  itensGridDocumentos = [];
  localizardocumentos() {
    const possibles = this.documentoService
      .getByAny(this.form.controls["chavePesquisa"].value)
      .subscribe((rt) => {
        console.log(rt);
        this.itensGridDocumentos = rt;
      });
  }

  selectDocumento(item) {
    this.form.controls["chavePesquisa"].setValue(item.chave);
    this.pesquisarNfe(false);
    this.addNfe();
  }

  async pesquisarNfe(searched) {
    let chavePesquisa = this.form.get("chavePesquisa").value;

    if (chavePesquisa == "") {
      alert("Informe a Chave ou Número de um documento");
      return;
    }
  }
}
