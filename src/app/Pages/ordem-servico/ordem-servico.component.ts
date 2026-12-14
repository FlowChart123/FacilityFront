import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2, ViewChild } from '@angular/core';
import { PedidoService } from 'src/app/Business/DataServices/PedidoService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { OrdemServicoFormComponent } from './components/ordem-servico-form/ordem-servico-form.component';
import { OrdemServicoListComponent } from './components/ordem-servico-list/ordem-servico-list.component';


@Component({
  selector: 'app-ordem-servico',
  templateUrl: './ordem-servico.component.html',
})
export class OrdemServicoComponent extends BasePageComponent implements OnInit  {

  editmode=false;
  @ViewChild("dataForm") dataForm: OrdemServicoFormComponent;
  @ViewChild("dataList") dataList: OrdemServicoListComponent;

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
