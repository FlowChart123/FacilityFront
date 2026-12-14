import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { PessoaService } from 'src/app/Business/DataServices/PessoaService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-dropdown-pessoa',
  templateUrl: './dropdown-pessoa.component.html',
  styleUrls: ['./dropdown-pessoa.component.sass'],
  providers:[PessoaService]
})
export class DropdownPessoaComponent implements OnInit {

  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(
    private pessoaService: PessoaService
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
    this.pessoaService.List().subscribe(p=>{      
      let tmp=[];      
      p.map(e=> {
        tmp.push({id:e.id,caption:e.nome});
      });      
      this.dropdownControl.SetItems(tmp);    
      this.dropdownControl.SetValue(this.id);
    });
  }
}
