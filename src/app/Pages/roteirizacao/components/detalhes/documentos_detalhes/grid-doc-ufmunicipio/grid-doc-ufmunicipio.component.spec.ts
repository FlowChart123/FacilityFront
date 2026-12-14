import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDocUfmunicipioComponent } from './grid-doc-ufmunicipio.component';

describe('GridDocUfmunicipioComponent', () => {
  let component: GridDocUfmunicipioComponent;
  let fixture: ComponentFixture<GridDocUfmunicipioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridDocUfmunicipioComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GridDocUfmunicipioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
