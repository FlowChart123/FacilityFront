import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDocDestinatarioComponent } from './grid-doc-destinatario.component';

describe('GridDocDestinatarioComponent', () => {
  let component: GridDocDestinatarioComponent;
  let fixture: ComponentFixture<GridDocDestinatarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridDocDestinatarioComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GridDocDestinatarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
