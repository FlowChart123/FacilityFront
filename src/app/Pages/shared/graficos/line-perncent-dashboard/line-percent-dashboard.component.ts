import { AfterViewInit, Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-line-percent-dashboard',
  templateUrl: './line-percent-dashboard.component.html',
  styleUrls: ['./line-percent-dashboard.component.sass']
})
export class LinePercentDashboardComponent implements AfterViewInit {

  constructor() { }
  ngAfterViewInit(): void {
    this.refreshView();
  }
  st = 'width:0%';
  _model = {
    total: 200,
    value: 25,
    cor:''
  }

  @Input() UseAutoColor = true;

  @Input()
  set model(value: any) {
    this._model = value
    this.refreshView();
  }
  private refreshView() {
    //this.st = "width: " + this.getPercent().toString() + "%";
    this.st = "width: 100%";
  }

  get model(): any {
    return this._model;
  }

  //#3f6ad8 blue
  //#d92550 red
  //#3ac47d green
  //#f7b924 yellow
  // #16aaff  light blue


  _color='';
  @Input() set color(vr){
    this._color=vr;
  }
  get color(){
    return this._color;
  }

  getColor() {    
    return this.color;
    
  }


  getPercent() {
    try {      
      let p = parseFloat(((this._model.value / this._model.total) * 100).toString()).toFixed(2);
      return p;
    }
    catch (e) {
      return '0';
    }
  }


  ngOnInit(): void {

  }

}
