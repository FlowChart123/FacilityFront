import { Component, OnInit, ViewChild } from "@angular/core";
import { EtiquetaAnyMarketingService } from "src/app/Business/DataServices/EtiquetaAnyMarketingService";
import { NotificationService } from "src/app/Business/Services/NotificationService";
import { BasePageComponent } from "src/app/Components/base-page/base-page.component";
import { EtiquetaAnyMarketingListComponent } from "./etiqueta-anymarketing-list/etiqueta-anymarketing-list.component";

@Component({
  selector: "app-etiqueta-anymarketing",
  templateUrl: "./etiqueta-anymarketing.component.html",
  providers: [EtiquetaAnyMarketingService],
})
export class EtiquetaAnyMarketingComponent
  extends BasePageComponent
  implements OnInit
{
  @ViewChild("dataList") dataList: EtiquetaAnyMarketingListComponent;

  constructor(
    private principalService: EtiquetaAnyMarketingService,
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
