import { AfterViewInit, Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-card-percent-dashboard',
  templateUrl: './card-percent-dashboard.component.html',
  styleUrls: ['./card-percent-dashboard.component.sass']
})
export class CardPercentDashboardComponent implements AfterViewInit {

  constructor() { }
  ngAfterViewInit(): void {
    this.refreshView();
  }
  st = 'width:0%';
  _model = {
    title: 'totais',
    subTitle: 'sub-título se houver',
    total: 200,
    value: 25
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

  @Input() color = 'blue';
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
      if (this._model.value && this._model.total) {
      let p = parseFloat(((this._model.value / this._model.total) * 100).toString()).toFixed(2);
      return p;
      }
      else return '0';
    }
    catch (e) {
      return '0';
    }
  }


  ngOnInit(): void {

  }

}
