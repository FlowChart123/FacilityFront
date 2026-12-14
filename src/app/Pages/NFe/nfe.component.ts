import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { PedidoService } from 'src/app/Business/DataServices/PedidoService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { NFeFormComponent } from './components/nfe-form/nfe-form.component';
import { NFeListComponent } from './components/nfe-list/nfe-list.component';


@Component({
  selector: 'app-nfe',
  templateUrl: './nfe.component.html',
})
export class NFeComponent extends BasePageComponent implements OnInit  {

  editmode=false;
  @ViewChild("dataForm") dataForm: NFeFormComponent;
  @ViewChild("dataList") dataList: NFeListComponent;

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
