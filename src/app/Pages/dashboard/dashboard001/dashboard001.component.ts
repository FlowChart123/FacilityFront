import { Component, OnInit, ViewChild } from '@angular/core';
import { AuthService } from 'src/app/Business/Services/AuthService';
import { NotificationService } from 'src/app/Business/Services/NotificationService';

@Component({
  selector: 'app-dashboard001',
  templateUrl: './dashboard001.component.html',
  styleUrls: ['./dashboard001.component.sass']
})
export class Dashboard001Component implements OnInit {

  tipoApp='0';

  constructor(
    private authService: AuthService,
    private notifier: NotificationService) {

  }
  
  ngOnInit(): void {
    let t = this.authService.getSistema().toString();
    this.tipoApp=t;    
  }
}


