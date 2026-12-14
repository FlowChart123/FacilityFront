import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapsRoteirizacaoComponent } from './maps-roteirizacao.component';

describe('MapsRoteirizacaoComponent', () => {
  let component: MapsRoteirizacaoComponent;
  let fixture: ComponentFixture<MapsRoteirizacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MapsRoteirizacaoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MapsRoteirizacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
