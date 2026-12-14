import { Component, OnInit, ViewChild } from "@angular/core";
import { RomaneioListComponent } from "./romaneio-list/romaneio-list.component";
import { NotificationService } from "src/app/Business/Services/NotificationService";
import { BasePageComponent } from "src/app/Components/base-page/base-page.component";
import { RomaneioFormComponent } from "./romaneio-form/romaneio-form.component";
import { RomaneioService } from "src/app/Business/DataServices/RomaneioService";

@Component({
  selector: "app-romaneio",
  templateUrl: "./romaneio.component.html",
  providers: [RomaneioService],
})
export class RomaneioComponent extends BasePageComponent implements OnInit {
  @ViewChild("dataForm") dataForm: RomaneioFormComponent;
  @ViewChild("dataList") dataList: RomaneioListComponent;

  constructor(
    private principalService: RomaneioService,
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
