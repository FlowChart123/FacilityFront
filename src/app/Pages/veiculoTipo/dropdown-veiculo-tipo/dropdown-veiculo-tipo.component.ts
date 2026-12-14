import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { VeiculoTipoService } from 'src/app/Business/DataServices/VeiculoTipoService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-dropdown-veiculo-tipo',
  templateUrl: './dropdown-veiculo-tipo.component.html',
  styleUrls: ['./dropdown-veiculo-tipo.component.sass'],
  providers:[VeiculoTipoService]
})
export class DropdownEmpresaComponent implements OnInit {

  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(
    private veiculoTipoService: VeiculoTipoService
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
    this.veiculoTipoService.List().subscribe(p=>{
      let tmp=[];      
      p.map(e=> {
        tmp.push({id:e.id,caption:e.nome});
      });      
      this.dropdownControl.SetItems(tmp);    
      this.dropdownControl.SetValue(this.id);
    });
  }
}
