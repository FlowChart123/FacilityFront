import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapsRoteirizacaoSeletorComponent } from './maps-roteirizacao-seletor.component';

describe('MapsRoteirizacaoSeletorComponent', () => {
  let component: MapsRoteirizacaoSeletorComponent;
  let fixture: ComponentFixture<MapsRoteirizacaoSeletorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MapsRoteirizacaoSeletorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MapsRoteirizacaoSeletorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
