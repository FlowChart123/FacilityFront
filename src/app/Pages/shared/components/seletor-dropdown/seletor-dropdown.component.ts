import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatSelect } from '@angular/material/select';

@Component({
  selector: 'app-seletor-dropdown',
  templateUrl: './seletor-dropdown.component.html',
  styleUrls: ['./seletor-dropdown.component.sass']
})
export class SeletorDropdownComponent implements OnInit {


  @ViewChild('myDropdown') myDropdown: MatSelect;
  @Output() OnInit = new EventEmitter<any>();

  @Input() Title='';
  @Output() OnChange=new EventEmitter<any>();
  @Input() id;
  @Input() disabled=false;
  @Input() multiple=false;  
  @Input() showIcon=false;  

  constructor() { }
  myControl = new FormControl(); 
  options=[];
  invalid_msg='---';

  ngOnInit(): void {
    this.OnInit.emit(this);
  }

  AvoidValue(vr,msg)
  {
    this.myControl.setErrors(null);
    let value = this.GetValue();

    if (value==null || this.GetValue().id==vr)
    {
      this.invalid_msg=msg;
      this.myControl.setErrors({'error': true});
    }    
  }

  GetValue()
  {
    return this.myControl && this.myControl.value;
  }

  
  SetValue(id,defaultValue=null)
  {
    let obj = null;
    let item=this.options.filter(p=>{
      return p.id==id;
    });
    if (item && item.length>0) obj = item[0];    
    if (obj)  {this.myControl.setValue(obj);}
    else
    {          
      try {
        this.myControl.setValue(defaultValue);        
      }
      catch(e)
      {

      }
    }    
  }

  SetValues(ids)
  {    
    let t=[];    
    ids.forEach(px=>{
      let v = this.options.filter(pp=>{return pp.id==px})[0];      
      if (v) t.push(v);
    })    
    this.myControl.setValue(t);    
  }

  SetItems(data:any[])
  {  
    this.options=data;
    this.myControl.reset();    
  }

  OptionChange(evt:any)
  {                
    //console.log(this.myControl.value);    
    this.OnChange.emit(evt.value);
  }

  getIcon(d){
    return "vsm-icon " + d; //icon-selected
  }

}
