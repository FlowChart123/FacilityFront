import { Component, OnInit, ViewChild } from '@angular/core';
import { RegiaoEntregaListComponent } from './regiao-entrega-list/regiao-entrega-list.component';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { RegiaoEntregaFormComponent } from './regiao-entrega-form/regiao-entrega-form.component';
import { RegiaoEntregaService } from 'src/app/Business/DataServices/RegiaoEntregaService';

@Component({
  selector: 'app-regiao-entrega',
  templateUrl: './regiao-entrega.component.html',
  providers: [RegiaoEntregaService],
})
export class RegiaoEntregaComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: RegiaoEntregaFormComponent;
  @ViewChild('dataList') dataList: RegiaoEntregaListComponent;

  constructor(
    private principalService: RegiaoEntregaService,
    private notifier: NotificationService
  ) {
    super();
  }

  ngOnInit(): void {}

  editMode = false;
  model: any = null;

  Adding(): void {
    this.editMode = true;
    this.model = null;
  }

  Edit(p: any): void {
    this.editMode = true;
    this.model = p;
  }

  PrintContent(): void {
    super.onPrintByClass('printer');
  }

  FormCallBack(_obj: any): void {
    this.dataList._RefreshData();
    this.editMode = false;
  }
}
