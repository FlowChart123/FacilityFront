import { Component, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "src/app/Business/Services/NotificationService";
import { BasePageComponent } from "src/app/Components/base-page/base-page.component";
import { TabelaFreteListComponent } from "./tabela-frete-list/tabela-frete-list.component";
import { TabelaFreteFormComponent } from "./tabela-frete-form/tabela-frete-form.component";

import { TabelaFreteService } from "src/app/Business/DataServices/TabelaFreteService";

@Component({
  selector: "app-tabela-frete",
  templateUrl: "./tabela-frete.component.html",
  providers: [TabelaFreteService],
})
export class TabelaFreteComponent extends BasePageComponent implements OnInit {
  @ViewChild("dataForm") dataForm: TabelaFreteFormComponent;
  @ViewChild("dataList") dataList: TabelaFreteListComponent;

  constructor(
    private principalService: TabelaFreteService,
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
