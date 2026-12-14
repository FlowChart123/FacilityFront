import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilialDestinoGridComponent } from './filial-destino-grid.component';

describe('FilialDestinoGridComponent', () => {
  let component: FilialDestinoGridComponent;
  let fixture: ComponentFixture<FilialDestinoGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FilialDestinoGridComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FilialDestinoGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
