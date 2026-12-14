import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotaFiscalOcorrenciaMatrixComponent } from './nota-fiscal-ocorrencia-matrix.component';

describe('NotaFiscalOcorrenciaMatrixComponent', () => {
  let component: NotaFiscalOcorrenciaMatrixComponent;
  let fixture: ComponentFixture<NotaFiscalOcorrenciaMatrixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NotaFiscalOcorrenciaMatrixComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NotaFiscalOcorrenciaMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
