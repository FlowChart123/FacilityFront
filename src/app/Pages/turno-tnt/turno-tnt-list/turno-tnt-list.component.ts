import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DatagridComponent } from 'src/app/Components/datagrid/datagrid.component';
import { ConfirmDeleteModalComponent } from 'src/app/Components/confirm-delete-modal/confirm-delete-modal.component';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from '../../shared/components/seletor-dropdown/seletor-dropdown.component';
import { TurnoTntService } from 'src/app/Business/DataServices/TurnoTntService.';




@Component({
  selector: 'app-turno-tnt-list',
  templateUrl: './turno-tnt-list.component.html',
  styleUrls: ['./turno-tnt-list.component.sass'],
  providers: [TurnoTntService]

})
export class TurnoTntListComponent extends DatagridComponent implements OnInit {


  @ViewChild('deleteModal') deleteModal: ConfirmDeleteModalComponent;
  @ViewChild("dropdownTenantsFilter") dropdownTenantsFilter: SeletorDropdownComponent;
  tenantFilter='';

  constructor(
    private _supService: TurnoTntService,
    private tenantService: TenantService
  ) {
    super();
    super.records$.subscribe(p => {
      this.data = p;
      
    })
    this.defaultSortField = "Id";
  }


  _search(): Observable<any> {
    return this._supService.Page(this._getSearchModel(),this.tenantFilter);
    this._search$.next();
  }

  _edit(l) {
    this.OnEdit.emit(l);
  }

  _remove(obj) {
    this.deleteModal.open();
  }

  ChangeDropdown(a, b) {
    this.tenantFilter=b.id;    
    this._search$.next();
  }

  ngOnInit(): void {
    this.LoadSelects();
  }
  ConfirmDelete() {
    let selecionados = this.data.filter(p => {
      return p._selected == true;
    });

    let ids = [];
    selecionados.forEach(p => {
      ids.push(p.id);
    });
    this._supService.Delete(ids).subscribe(p => {
      this.refresh();
    })
  }

  LoadSelects() {
    // let tenants = [];
    // tenants.push({ id: '', caption: 'Todos os tenants' });
    // this.tenantService.ByCurrentUser().subscribe(p => {
      
    //   p.forEach(px => {
    //     tenants.push({ id: px.id, caption: px.tenant });
    //   })

    //   this.dropdownTenantsFilter.SetItems(tenants);
    //   this.dropdownTenantsFilter.SetValue(0);
    // });
  }
}
