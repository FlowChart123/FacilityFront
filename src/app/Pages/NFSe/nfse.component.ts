import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { PedidoService } from 'src/app/Business/DataServices/PedidoService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { NFSeFormComponent } from './components/nfse-form/nfse-form.component';
import { NFSeListComponent } from './components/nfse-list/nfse-list.component';


@Component({
  selector: 'app-nfse',
  templateUrl: './nfse.component.html',
})
export class NFSeComponent extends BasePageComponent implements OnInit  {

  editmode=false;
  @ViewChild("dataForm") dataForm: NFSeFormComponent;
  @ViewChild("dataList") dataList: NFSeListComponent;

  Edit(l: any) {  
    this.dataForm.model=l;
    this.dataForm.Initialize();
    this.editmode=true;
  }

  Adding() {
    this.dataForm.model=null;
    this.dataForm.Initialize();
    this.editmode=true;
  }
  PrintContent() {
    throw new Error('Method not implemented.');
  }  
    constructor(
      private principalService: PedidoService,
      @Inject(DOCUMENT) private document: Document,
      private renderer2: Renderer2,) {
      super();
    }

  ngOnInit(): void {
    
  }

  FormCallBack(evt){
    if (evt.mode=='back')
    {
      this.editmode=false;
      this.dataList.refresh();      
    }
  }

}
