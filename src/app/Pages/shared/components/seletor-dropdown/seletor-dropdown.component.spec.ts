import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeletorDropdownComponent } from './seletor-dropdown.component';

describe('SeletorDropdownComponent', () => {
  let component: SeletorDropdownComponent;
  let fixture: ComponentFixture<SeletorDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeletorDropdownComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeletorDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
