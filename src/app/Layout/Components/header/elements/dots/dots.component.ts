import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { NgbDropdown } from '@ng-bootstrap/ng-bootstrap';
// import { faRefresh } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-dots',
  templateUrl: './dots.component.html',
})
export class DotsComponent implements OnInit {

  @ViewChild("notificator") notificator: NgbDropdown;
  @Output() OnPagar=new EventEmitter<any>();

  // faRefresh = faRefresh;

  constructor() { }
  @Input() messages = [];
  
  openNotifications() {
    this.notificator.open();
  }

  ngOnInit() {
  }

  getAlertMessage() {
    if (this.messages.length == 0) {
      return "Nenhum pagamento pendente";
    }
    else if (this.messages.length == 1) {
      return "Você tem 1 conta à vencer";
    }
    else {
      return "Você tem " + this.messages.length + " contas à vencer";
    }
  }

  Pagar(item){
    this.OnPagar.emit(item);
  }

}
