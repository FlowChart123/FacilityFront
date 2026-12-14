import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalhesParadaModalComponent } from './detalhes-parada-modal.component';

describe('DetalhesParadaModalComponent', () => {
  let component: DetalhesParadaModalComponent;
  let fixture: ComponentFixture<DetalhesParadaModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetalhesParadaModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalhesParadaModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
