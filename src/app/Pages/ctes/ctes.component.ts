import { Component, OnInit, ViewChild } from "@angular/core";
import { CtesListComponent } from "./ctes-list/ctes-list.component";
import { NotificationService } from "src/app/Business/Services/NotificationService";
import { BasePageComponent } from "src/app/Components/base-page/base-page.component";
import { CtesFormComponent } from "./ctes-form/ctes-form.component";
import { CtesService } from "src/app/Business/DataServices/CtesService";

@Component({
  selector: "app-ctes",
  templateUrl: "./ctes.component.html",
  providers: [CtesService],
})
export class CtesComponent extends BasePageComponent implements OnInit {
  @ViewChild("dataForm") dataForm: CtesFormComponent;
  @ViewChild("dataList") dataList: CtesListComponent;

  constructor(
    private principalService: CtesService,
    private notifier: NotificationService
  ) {
    super();
  }

  ngOnInit(): void {}

  editMode = false;
  model = null;

  Adding() {
    this.editMode = true;
    this.model = null;
  }

  Edit(p) {
    this.editMode = true;
    this.model = p;
  }

  PrintContent() {
    super.onPrintByClass("printer");
  }

  FormCallBack(obj) {
    if (obj?.mode === "saved") {
      this.dataList._RefreshData();
      return;
    }
    if (obj?.mode === "back") {
      this.dataList._RefreshData();
      this.editMode = false;
    }
  }
}
