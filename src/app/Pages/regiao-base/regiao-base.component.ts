import { Component, OnInit, ViewChild } from '@angular/core';
import { RegiaoBaseListComponent } from './regiao-base-list/regiao-base-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { RegiaoBaseFormComponent } from './regiao-base-form/regiao-base-form.component';
import { RegiaoBaseService } from 'src/app/Business/DataServices/RegiaoBaseService';

@Component({
  selector: 'app-regiao-base',
  templateUrl: './regiao-base.component.html',
  providers: [RegiaoBaseService]
})
export class RegiaoBaseComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: RegiaoBaseFormComponent;
  @ViewChild('dataList') dataList: RegiaoBaseListComponent;

  constructor(
    private principalService: RegiaoBaseService,
    private notifier: NotificationService
  ) {
    super();
  }

  ngOnInit(): void {}

  editMode = false;
  model: any = null;

  Adding() {
    this.editMode = true;
    this.model = null;
  }

  Edit(p: any) {
    this.editMode = true;
    this.model = p;
  }

  PrintContent() {
    super.onPrintByClass('printer');
  }

  FormCallBack(obj: any) {
    this.dataList._RefreshData();
    this.editMode = false;
  }
}
