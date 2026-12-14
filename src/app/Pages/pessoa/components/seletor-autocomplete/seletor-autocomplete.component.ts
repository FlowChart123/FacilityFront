import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-seletor-autocomplete',
  templateUrl: './seletor-autocomplete.component.html',
  styleUrls: ['./seletor-autocomplete.component.sass']
})
export class SeletorAutocompleteComponent implements OnInit {

  //option = id,caption
  @Output() OnChange=new EventEmitter<any>();
  @ViewChild('inputAutoComplete') inputAutoComplete: any;
  @Input() Title='Field';
  // @Input() Data:[]; //usado para guardar dados cia viewchildren externo  
  // @Input() ReferenceId; //

  constructor() { }

  options:any[] = [];
  arrowIconSubject = new BehaviorSubject('arrow_drop_down');
  myControl = new FormControl();  
  filteredOptions: Observable<any[]>;

  Reset()
  {
    this.myControl?.reset();   
  }

  ngOnInit(): void {
   this.InitComponent();
  }

  protected InitComponent()
  {
      //PIPE INICIO
    //ONDE ESTA >-1 PODE SER === 0 PARA IGUAL AO VALOR
    this.filteredOptions = this.myControl.valueChanges
      .pipe(
        startWith(''),
        map(value => typeof value === 'string' ? value : value?.caption),
        map(caption => (caption ? this.options.filter(option => option.caption.toLowerCase().indexOf(caption.toLowerCase()) > -1) : this.options.slice()))
      );
  }

  clearInput(evt: any): void {
    evt.stopPropagation();
    this.myControl?.reset();
    this.inputAutoComplete?.nativeElement.focus();
  }


  openOrClosePanel(evt: any, trigger: MatAutocompleteTrigger): void {
    evt.stopPropagation();
    if (trigger.panelOpen)
      trigger.closePanel();
    else
      trigger.openPanel();
  }

  displayFn(obj: any): string {
    return obj && obj?.caption ? obj.caption : '';
  }

  
  GetValue()
  {
    return this.myControl && this.myControl.value;
  }
  

  
  SetValue(id)
  {
    let obj = null;
    let item=this.options.filter(p=>{
      return p.id==id;
    });
    if (item && item.length>0) obj = item[0];
    if (obj) this.myControl.setValue(obj);    
  }

  SetItems(data:any[])
  {
    this.options=data;
    this.Reset();
    //this.InitComponent();
  }
  
  
  OptionChange(evt:any)
  {
    this.arrowIconSubject.next('arrow_drop_down');
    this.OnChange.emit(evt.option.value);
  }

}
