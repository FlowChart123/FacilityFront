import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TenantService } from 'src/app/Business/DataServices/TenantService';
import { SeletorDropdownComponent } from 'src/app/Pages/shared/components/seletor-dropdown/seletor-dropdown.component';


@Component({
  selector: 'app-dropdown-tenant',
  templateUrl: './dropdown-tenant.component.html',
  styleUrls: ['./dropdown-tenant.component.sass'],
  providers:[TenantService]
})
export class DropdownTenantComponent implements OnInit {

  @ViewChild("dropdownControl") dropdownControl: SeletorDropdownComponent;
  @Input() id!:any;
  @Output() idChange = new EventEmitter<any>();

  constructor(
    private tenantService: TenantService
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
    this.tenantService.List().subscribe(p=>{
      let tmp=[];      
      p.map(e=> {
        tmp.push({id:e.id,caption:e.nome});
      });      
      this.dropdownControl.SetItems(tmp);    
      this.dropdownControl.SetValue(this.id);
    });
  }
}
