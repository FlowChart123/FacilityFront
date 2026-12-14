import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransportadorFormDadosComponent } from './transportador-form-dados.component';

describe('TransportadorFormDadosComponent', () => {
  let component: TransportadorFormDadosComponent;
  let fixture: ComponentFixture<TransportadorFormDadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TransportadorFormDadosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TransportadorFormDadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
