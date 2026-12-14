import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Menuitem2FormComponent } from './menuitem-form.component';

describe('Menuitem2FormComponent', () => {
  let component: Menuitem2FormComponent;
  let fixture: ComponentFixture<Menuitem2FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Menuitem2FormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Menuitem2FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
