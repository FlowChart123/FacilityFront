import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { MenuitemIconsetComponent } from '../components/menuitem-iconset/menuitem-iconset.component';

@Component({
  selector: 'app-menuitem2-form',
  templateUrl: './menuitem-form.component.html',
  styleUrls: ['./menuitem-form.component.sass']
})
export class Menuitem2FormComponent implements OnInit {

  @ViewChild('primaryFormElement') primaryFormElement: NgForm;
  @ViewChild('iconSet') iconSet:MenuitemIconsetComponent;
  
  @Output() OnSave = new  EventEmitter<any>();

  constructor(
    private fb: FormBuilder  
  ) { }

  submitted = false;
  form: FormGroup;
  

  _model=null;

  @Input() set model(vr:any)
  {
    this._model=vr;
    this.createForm();
  }
  
  
  RaiseForm()
  {  
    this.primaryFormElement.onSubmit(undefined);
  }


  get model():any{
    return this._model;
  }
  
  SetValues(obj)
  {
    this.model=obj;
    this.createForm();
  }

  createForm() {        
    this.form = this.fb.group
      (
        {
          id: [this.model.key],
          data: [this.model.data, [Validators.required]],
          label: [this.model.label, [Validators.required]],
        }
      )
  }

  ngOnInit(): void {
    
  }

  SaveEnd()
  {        
    this.submitted=true;
    if (this.form.invalid) return;
    let vr = this.form.value;    
    vr.css=this.iconSet.selectIcon;
    //
    this.OnSave.emit(vr);
  }


}
