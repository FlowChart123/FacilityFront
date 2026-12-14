import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeletorMunicipiosModalComponent } from './seletor-municipios-modal.component';

describe('SeletorMunicipiosModalComponent', () => {
  let component: SeletorMunicipiosModalComponent;
  let fixture: ComponentFixture<SeletorMunicipiosModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeletorMunicipiosModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeletorMunicipiosModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
