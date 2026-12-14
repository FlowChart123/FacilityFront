import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ProdutoService } from 'src/app/Business/DataServices/ProdutoService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';
@Component({
  selector: 'app-dropdown-produto',
  templateUrl: './dropdown-produto.component.html',
  styleUrls: ['./dropdown-produto.component.sass'],
  providers:[ProdutoService]
})
export class DropdownProdutoComponent implements OnInit {

  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(
    private produtoService: ProdutoService
  ) { }

  ngOnInit(): void {
    this.LoadSelects();
  }

  change(ev)
  {
    this.id=this.dropdownControl.GetValue().id;
    this.idChange.emit(this.id);
  }
  
  LoadSelects()
  {            
    this.produtoService.List().subscribe(p=>{
      let tmp=[];      
      p.map(e=> {
        tmp.push({id:e.id,caption:e.nome});
      });      
      this.dropdownControl.SetItems(tmp);    
      this.dropdownControl.SetValue(this.id);
    });
  }
}
