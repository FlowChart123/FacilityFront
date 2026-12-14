import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UfMunicipioGridComponent } from './uf-municipio-grid.component';

describe('UfMunicipioGridComponent', () => {
  let component: UfMunicipioGridComponent;
  let fixture: ComponentFixture<UfMunicipioGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UfMunicipioGridComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UfMunicipioGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
