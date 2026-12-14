import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CodigoBarraService } from 'src/app/Business/DataServices/CodigoBarraService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-dropdown-codigobarra',
  templateUrl: './dropdown-codigobarra.component.html',  
  providers:[CodigoBarraService]
})
export class DropdownCodigoBarraComponent implements OnInit {

  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(
    private codigobarraService: CodigoBarraService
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
    this.codigobarraService.List().subscribe(p=>{
      let tmp=[];      
      p.map(e=> {
        tmp.push({id:e.id,caption:e.nome});
      });      
      this.dropdownControl.SetItems(tmp);    
      this.dropdownControl.SetValue(this.id);
    });
  }
}
