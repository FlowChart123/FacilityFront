import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestinatarioGridComponent } from './destinatario-grid.component';

describe('DestinatarioGridComponent', () => {
  let component: DestinatarioGridComponent;
  let fixture: ComponentFixture<DestinatarioGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DestinatarioGridComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DestinatarioGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
