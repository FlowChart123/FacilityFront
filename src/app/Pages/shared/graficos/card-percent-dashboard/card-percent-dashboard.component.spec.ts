import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardPercentDashboardComponent } from './card-percent-dashboard.component';

describe('CardPercentDashboardComponent', () => {
  let component: CardPercentDashboardComponent;
  let fixture: ComponentFixture<CardPercentDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardPercentDashboardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardPercentDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
