import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RotaDetalhesModalComponent } from './rota-detalhes-modal.component';

describe('RotaDetalhesModalComponent', () => {
  let component: RotaDetalhesModalComponent;
  let fixture: ComponentFixture<RotaDetalhesModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RotaDetalhesModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RotaDetalhesModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
