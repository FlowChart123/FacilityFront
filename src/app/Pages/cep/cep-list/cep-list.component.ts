import { Component, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { CepService } from 'src/app/Business/DataServices/CepService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';

@Component({
  selector: 'app-cep-list',
  templateUrl: './cep-list.component.html',
  providers: [CepService]

})
export class CepListComponent extends DatagridComponent {


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;
  @ViewChild('dropdownTipoPesquisa') dropdownTipoPesquisa: SeletorDropdownComponent;

  TipoPesquisa = "0";


  filter = {
    uf: null,
    municipio: null,
    bairro: null,
    cep: null
  }
  constructor(
    private _supService: CepService
  ) {
    super();
    super.records$.subscribe(p => {
      this.data = p;
    })
    this.defaultSortField = "Cep";
  }
  dado: string = '';


  _search(): Observable<any> {

    var tmp = [
      { id: '0', caption: 'Cep' },
      { id: '1', caption: 'Nome de Rua' }
    ];
    this.dropdownTipoPesquisa.SetItems(tmp);
    this.dropdownTipoPesquisa.SetValue(this.TipoPesquisa);

    return this._supService.Page(this._getSearchModel(), this.filter, this.TipoPesquisa);
    this._search$.next();
  }

  _edit(l) {
    this.OnEdit.emit(l);
  }

  _remove(obj) {
    this.deleteModal.open();
  }

  _pesquisar(): Observable<any> {

    //this.searchTerm;
    return this._supService.Page(this._getSearchModel(), this.filter, this.TipoPesquisa);
    this._search$.next();
  }
  FiltroChange(ev) {
    this.filter = ev;
    this._search$;

  }
  ChangeDropdown(a, b) {
    if (a == 'tipoPesquisa') {
      this.TipoPesquisa = b.id;
      this._search$.next();
    };

  }
}


