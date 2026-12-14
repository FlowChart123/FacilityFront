import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuitemPlusComponent } from './menuitem-plus.component';

describe('MenuitemPlusComponent', () => {
  let component: MenuitemPlusComponent;
  let fixture: ComponentFixture<MenuitemPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuitemPlusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuitemPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
