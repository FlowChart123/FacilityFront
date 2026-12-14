import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuitemIconSeletorComponent } from './menuitem-icon-seletor.component';

describe('MenuitemIconSeletorComponent', () => {
  let component: MenuitemIconSeletorComponent;
  let fixture: ComponentFixture<MenuitemIconSeletorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuitemIconSeletorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuitemIconSeletorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
