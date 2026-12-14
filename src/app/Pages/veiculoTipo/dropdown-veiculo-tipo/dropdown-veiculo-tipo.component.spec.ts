import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropdownEmpresaComponent } from './dropdown-empresa.component';

describe('DropdownEmpresaComponent', () => {
  let component: DropdownEmpresaComponent;
  let fixture: ComponentFixture<DropdownEmpresaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DropdownEmpresaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DropdownEmpresaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
