import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-form-base',
  templateUrl: './form-base.component.html',
  styleUrls: ['./form-base.component.sass']
})
export class FormBaseComponent implements OnInit {

  public Guid={
    NewGuid:function(){
      return '00000000-0000-0000-0000-000000000000';
    }
  }
  

  ngOnInit(): void {
  }

}
