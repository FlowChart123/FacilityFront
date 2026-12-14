import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { EmpresaService } from 'src/app/Business/DataServices/EmpresaService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-dropdown-empresa',
  templateUrl: './dropdown-empresa.component.html',  
  providers:[EmpresaService]
})
export class DropdownEmpresaComponent implements OnInit {

  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(
    private empresaService: EmpresaService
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
    this.empresaService.List().subscribe(p=>{
      let tmp=[];      
      p.map(e=> {
        tmp.push({id:e.id,caption:e.nome});
      });      
      this.dropdownControl.SetItems(tmp);    
      this.dropdownControl.SetValue(this.id);
    });
  }
}
