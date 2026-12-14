import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDatepickerModule, NgbModule, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { TableRoutingModule } from 'src/app/DemoPages/Material/Datatable/table/table-routing.module';
import { RegularModule } from 'src/app/DemoPages/Tables/regular/regular.module';
import { PageTitleModule } from 'src/app/Layout/Components/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/Business/Shared/shared-module/shared.module';
import { TabsModule } from 'ngx-tabset';

import { RegiaoBaseComponent } from './regiao-base.component';
import { RegiaoBaseListComponent } from './regiao-base-list/regiao-base-list.component';
import { RegiaoBaseFormComponent } from './regiao-base-form/regiao-base-form.component';
import { RegiaoBaseRoutingModule } from './regiao-base-routing.module';

@NgModule({
  declarations: [
    RegiaoBaseComponent,
    RegiaoBaseListComponent,
    RegiaoBaseFormComponent
  ],
  imports: [
    NgbDatepickerModule,
    NgbModule,
    SharedModule,
    CommonModule,
    NgbPaginationModule,
    RegiaoBaseRoutingModule,
    TableRoutingModule,
    PageTitleModule,
    FormsModule,
    ReactiveFormsModule,
    RegularModule,
    TabsModule.forRoot()
  ],
  exports: [NgbPaginationModule, SharedModule, NgbDatepickerModule]
})
export class RegiaoBaseModule {}
