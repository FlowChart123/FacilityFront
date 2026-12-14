import { Component, OnInit, ViewChild } from "@angular/core";
import { Observable, of } from "rxjs";
import { DatagridComponent } from "src/app/Components/datagrid/datagrid.component";
import { ConfirmDeleteModalComponent } from "src/app/Components/confirm-delete-modal/confirm-delete-modal.component";
import { EtiquetaAnyMarketingService } from "src/app/Business/DataServices/EtiquetaAnyMarketingService";

@Component({
  selector: "app-etiqueta-anymarketing-list",
  templateUrl: "./etiqueta-anymarketing-list.component.html",
  providers: [EtiquetaAnyMarketingService],
})
export class EtiquetaAnyMarketingListComponent extends DatagridComponent {
  _search(): Observable<any> {
    throw new Error("Method not implemented.");
  }
  @ViewChild("deleteModal") deleteModal: ConfirmDeleteModalComponent;

  items: any[] = [];
  constructor(private _supService: EtiquetaAnyMarketingService) {
    super();
    this._supService.Load().subscribe((ret) => {
      this.data = ret;
    });
  }
  _edit(l) {
    this.OnEdit.emit(l);
  }

  _remove(obj) {
    this.deleteModal.open();
  }

  ConfirmDelete() {}
}
