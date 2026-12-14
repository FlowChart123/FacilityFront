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

import { TabelaFreteService } from "src/app/Business/DataServices/TabelaFreteService";
import { TabelaFrete } from "src/app/Business/Models/tabela-frete";
import { TenantService } from "src/app/Business/DataServices/TenantService";

const now = new Date();

@Component({
  selector: "app-tabela-frete-form",
  templateUrl: "./tabela-frete-form.component.html",
  providers: [TabelaFreteService, GenericListService, TenantService],
})
export class TabelaFreteFormComponent implements OnInit {
  @Output() OnCallBack = new EventEmitter<any>();
  @ViewChild("primaryFormElement") primaryFormElement: NgForm;

  submitted = false;
  form: FormGroup;
  title = "";
  mode = "zero";
  editMode = false;

  constructor(
    private principalsService: TabelaFreteService,
    private calendar: NgbCalendar,
    private fb: FormBuilder,
    private tenantService: TenantService,
    private genericLists: GenericListService,
    private notifier: NotificationService,
    private changer: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {}

  @Input() model;

  ngOnInit(): void {
    this.LoadSelects();
    this.Initialize();
  }

  Initialize() {
    this.submitted = false;
    this.mode = "zero";
    if (this.model && this.model.id && this.model.id != 0) {
      this.title = "Tabela de Frete";
      this.editMode = true;
      this._get_record(this.model.id);
    } else {
      this.title = "Tabela de Frete";
      this.editMode = false;
      this._get_newModel();
    }
  }

  createForm() {
    this.form = this.fb.group({
      id: [this.model.id],
      tenantId: [
        localStorage.getItem("tenant-selecionada").toString(),
        [Validators.required],
      ],
      descricao: [this.model.descricao, [Validators.required]],
    });
  }

  get f() {
    return this, this.form.controls;
  }

  _get_newModel() {
    var ln = {
      tenantId: null,
      descricao: "",
    } as TabelaFrete;
    this.model = ln;
    this.createForm();
  }

  _get_record(id) {
    this.editMode = true;
    this.principalsService.Load(id).subscribe((p) => {
      this.model = p;
      this.createForm();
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
    if (this.form.controls["descricao"].value == "") {
      return;
    }
    var vr = this.form.value;
    this.principalsService.InsertOrUpdate(vr).subscribe((p) => {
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

  LoadSelects() {}

  ChangeDropdown(tipo, evt) {}
}
