import { Component, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { RegiaoEntregaService } from 'src/app/Business/DataServices/RegiaoEntregaService';

@Component({
  selector: 'app-regiao-entrega-list',
  templateUrl: './regiao-entrega-list.component.html',
  providers: [RegiaoEntregaService],
})
export class RegiaoEntregaListComponent extends DatagridComponent {
  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;

  constructor(private _supService: RegiaoEntregaService) {
    super();
    super.records$.subscribe((p) => {
      this.data = p;
    });
    this.defaultSortField = 'nome';
  }

  _search(): Observable<any> {
    return this._supService.Page(this._getSearchModel());
  }

  _edit(l: any): void {
    this.OnEdit.emit(l);
  }

  _remove(_obj: any): void {
    this.deleteModal.open();
  }

  ConfirmDelete(): void {
    const selecionados = this.data.filter((p: any) => p._selected === true);
    const ids: string[] = selecionados.map((p: any) => p.id);
    this._supService.Delete(ids).subscribe(() => {
      this.refresh();
    });
  }
}
