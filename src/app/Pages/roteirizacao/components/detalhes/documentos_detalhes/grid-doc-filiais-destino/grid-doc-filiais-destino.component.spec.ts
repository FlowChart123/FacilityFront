import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDocFiliaisDestinoComponent } from './grid-doc-filiais-destino.component';

describe('GridDocFiliaisDestinoComponent', () => {
  let component: GridDocFiliaisDestinoComponent;
  let fixture: ComponentFixture<GridDocFiliaisDestinoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridDocFiliaisDestinoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GridDocFiliaisDestinoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
