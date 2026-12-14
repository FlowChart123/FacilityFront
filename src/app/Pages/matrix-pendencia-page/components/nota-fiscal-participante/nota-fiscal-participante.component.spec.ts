import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotaFiscalParticipanteComponent } from './nota-fiscal-participante.component';

describe('NotaFiscalParticipanteComponent', () => {
  let component: NotaFiscalParticipanteComponent;
  let fixture: ComponentFixture<NotaFiscalParticipanteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NotaFiscalParticipanteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NotaFiscalParticipanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
