import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClaimsForUserComponent } from './claims-for-user.component';

describe('ClaimsForUserComponent', () => {
  let component: ClaimsForUserComponent;
  let fixture: ComponentFixture<ClaimsForUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClaimsForUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimsForUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
