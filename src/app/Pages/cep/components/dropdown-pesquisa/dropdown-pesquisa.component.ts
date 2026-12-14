
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-dropdown-pesquisa',
  templateUrl: './dropdown-pesquisa.component.html',  
})
export class DropdownPesquisaComponent implements OnInit {

  @Input() Title="Pesquisar";
  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;  
  @Input() id: any = 'Cep';
  @Output() idChange = new EventEmitter<any>();
  tipos=['Cep','Uf Municipio','Uf','Logradouro','Municipio Bairro'];

  constructor(
    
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
  
      setTimeout(() => {  
        let tmp=[];      
        this.tipos.map(e=> {
          tmp.push({id:e,caption:e});
        });      
        this.dropdownControl.SetItems(tmp);    
        this.dropdownControl.SetValue(this.id);
      }, 400);
    
    }
}


