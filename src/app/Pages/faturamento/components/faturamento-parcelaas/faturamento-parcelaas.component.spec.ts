import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaturamentoParcelaasComponent } from './faturamento-parcelaas.component';

describe('FaturamentoParcelaasComponent', () => {
  let component: FaturamentoParcelaasComponent;
  let fixture: ComponentFixture<FaturamentoParcelaasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FaturamentoParcelaasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaturamentoParcelaasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
