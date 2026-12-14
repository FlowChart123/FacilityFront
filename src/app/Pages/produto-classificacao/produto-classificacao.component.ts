import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/Business/Services/NotificationService';
import { BasePageComponent } from 'src/app/Components/base-page/base-page.component';
import { FilialService } from 'src/app/Business/DataServices/FilialService';
import { ProdutoClassificacaoFormComponent } from './produto-classificacao-form/produto-classificacao-form.component';
import { ProdutoClassificacaoListComponent } from './produto-classificacao-list/produto-classificacao-list.component';



@Component({
  selector: 'app-produto-classificacao',
  templateUrl: './produto-classificacao.component.html',
  styleUrls: ['./produto-classificacao.component.sass'],
  providers:[FilialService]
  
})
export class ProdutoClassificacaoComponent extends BasePageComponent implements OnInit {
  @ViewChild('dataForm') dataForm: ProdutoClassificacaoFormComponent;
  @ViewChild('dataList') dataList: ProdutoClassificacaoListComponent;

  constructor( private principalService: FilialService,
    private notifier: NotificationService ) {    
      super();
  }

  ngOnInit(): void {
      
  }

  editMode=false;
  model=null;

  Adding()
  {        
    this.model=null;
    this.editMode = true;    
  }

  Edit(p)
  {    
    this.editMode = true;   
    this.model=p;  
  }

  
  PrintContent()
  {
    super.onPrintByClass('printer');
  }
  
  FormCallBack(obj)
  {    
    this.dataList._RefreshData();
    this.editMode = false;
  }
}
