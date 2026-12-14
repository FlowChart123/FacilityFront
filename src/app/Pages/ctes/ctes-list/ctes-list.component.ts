import { Component, OnInit, ViewChild } from "@angular/core";
import { Observable, of } from "rxjs";
import { DatagridComponent } from "src/app/Components/datagrid/datagrid.component";
import { ConfirmDeleteModalComponent } from "src/app/Components/confirm-delete-modal/confirm-delete-modal.component";
import { CtesService } from "src/app/Business/DataServices/CtesService";

@Component({
  selector: "app-ctes-list",
  templateUrl: "./ctes-list.component.html",
  providers: [CtesService],
})
export class CtesListComponent extends DatagridComponent {
  @ViewChild("deleteModal") deleteModal: ConfirmDeleteModalComponent;
  statusId;
  modiferObj = [];

  /** Mesmo filtro do select Status (padrão 1 = Inserido). */
  cteStatusIdFiltro = 1;

  constructor(private _supService: CtesService) {
    super();
    this.loadGridCteData();
  }

  /** Fonte única da grid: enviar-grid-cte (getGridCte). O Datagrid base usa Page() em _search$, que alimenta records$ — a template usa `data`, por isso após salvar era preciso recarregar aqui. */
  loadGridCteData(): void {
    const tenant = localStorage.getItem("tenant-selecionada");
    if (!tenant) {
      return;
    }
    this._supService
      .getGridCte({
        tenantId: tenant.toString(),
        cteStatusId: this.cteStatusIdFiltro,
        numero: this.searchTerm != null && this.searchTerm !== "" ? this.searchTerm : "",
      })
      .subscribe((d) => {
        this.modiferObj = d ?? [];
        this.data = this.modiferObj.map((e) => ({
          ...e,
          id: e.TntDocId ?? e.tntDocId,
          documentoCTeId: e.DocumentoCTeId ?? e.documentoCTeId,
          tntDocId: e.TntDocId ?? e.tntDocId,
        }));
        this._total$.next(this.data.length);
      });
  }

  /** Chamado pelo pai após salvar CT-e — recarrega a lista visível (`data`). */
  _RefreshData(): void {
    this.loadGridCteData();
  }

  procurarPorStatus(event) {
    const raw = (event.target as HTMLSelectElement).value;
    this.cteStatusIdFiltro = Number(raw) || 1;
    this.data = [];
    this.loadGridCteData();
  }
  pesquisarNumero(event) {
    if (this.searchTerm != null && this.searchTerm.length > 0) {
      this.data = [];
      this.loadGridCteData();
    } else {
      this.loadGridCteData();
    }
  }
  _search(): Observable<any> {
    return this._supService.Page(this._getSearchModel());
    this._search$.next();
  }
  _edit(l) {
    this.OnEdit.emit(l);
  }

  _remove(obj) {
    this.deleteModal.open();
  }

  ConfirmDelete() {
    let selecionados = this.data.filter((p) => {
      return p._selected == true;
    });

    let ids = [];
    selecionados.forEach((p) => {
      ids.push(p.id);
    });
    this._supService.Delete(ids).subscribe((p) => {
      this.refresh();
    });
  }
}
