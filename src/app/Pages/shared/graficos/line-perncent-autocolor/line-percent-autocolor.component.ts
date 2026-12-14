import { AfterViewInit, Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-line-percent-autocolor',
  templateUrl: './line-percent-autocolor.component.html',
  styleUrls: ['./line-percent-autocolor.component.sass']
})
export class LinePercentAutoColorComponent implements AfterViewInit {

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
    this.st = "width: " + this.getPercent().toString() + "%";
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
    if (this.UseAutoColor == false) {
      if (this.color == 'blue') {
        return '#3f6ad8';
      }
      else if (this.color == 'red') {
        return '#d92550';
      }
      else if (this.color == 'green') {
        return '#3ac47d';
      }
      else if (this.color == 'yellow') {
        return '#f7b924';
      }
      else if (this.color == 'lightBlue') {
        return '#16aaff';
      }
      else return this.color;
    }
    else {
        let vr= parseFloat(this.getPercent());
        if (vr<25){
          return '#d92550';
        }
        else if (vr>25 && vr<50){
          return '#f7b924';
        }
        else if (vr>50 && vr<75){
          return '#3ac47d';
        }
        else if (vr>75){
          return '#3f6ad8';
        }
    }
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
