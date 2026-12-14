import { Component, Input, OnInit } from '@angular/core';
import { ClaimService } from 'src/app/Business/DataServices/ClaimsService';

@Component({
  selector: 'app-claims-for-user',
  templateUrl: './claims-for-user.component.html',
  styleUrls: ['./claims-for-user.component.sass']
})
export class ClaimsForUserComponent implements OnInit {

  constructor(private claims: ClaimService) { }

  _userId = null;
  data=[];

  @Input() set userId(vr) {
    this._userId = vr;
    this.listForUser();
  }

  get userId(): any {
    return this._userId;
  }

  listForUser() {
    this.claims.ListForUser(this.userId).subscribe(px => {
      console.log('claims do usuário:', px);
      this.data=px;
    })
  }

  ngOnInit(): void {

  }

  SetAll(){

  }

  UnsetAll(){

  }

  setValue(l){
    this.claims.SetForUser(this.userId, l.claimValue,l.claimType,l.selected).subscribe(px=>{

    });
  }
}
