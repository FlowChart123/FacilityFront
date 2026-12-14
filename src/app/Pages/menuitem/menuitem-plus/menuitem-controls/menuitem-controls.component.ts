import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-menuitem-controls',
  templateUrl: './menuitem-controls.component.html',
  styleUrls: ['./menuitem-controls.component.css']
})
export class MenuitemControlsComponent implements OnInit {

  @Output() DoAction=new EventEmitter<any>();
  constructor() { }

  ngOnInit(): void {
  }

  action(d){
    this.DoAction.emit(d);
  }

}
