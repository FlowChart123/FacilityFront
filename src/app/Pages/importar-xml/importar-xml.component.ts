import { Component, OnInit, ViewChild } from "@angular/core";

import { NotificationService } from "src/app/Business/Services/NotificationService";
import { BasePageComponent } from "src/app/Components/base-page/base-page.component";
import { CanalService } from "src/app/Business/DataServices/CanalService";
import { ImportarXMLFormComponent } from "./importar-xml-form/importar-xml-form.component";
import { ImportarXMLListComponent } from "./importar-xml-list/importar-xml-list.component";

@Component({
  selector: "app-importar-xml",
  templateUrl: "./importar-xml.component.html",
  providers: [CanalService],
})
export class ImportarXMLComponent extends BasePageComponent implements OnInit {
  @ViewChild("dataForm") dataForm: ImportarXMLFormComponent;
  @ViewChild("dataList") dataList: ImportarXMLListComponent;

  constructor(
    private principalService: CanalService,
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
    this.dataList._RefreshData();
    this.editMode = false;
  }
}
