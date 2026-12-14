import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuitemIconsetComponent } from './menuitem-iconset.component';

describe('MenuitemIconsetComponent', () => {
  let component: MenuitemIconsetComponent;
  let fixture: ComponentFixture<MenuitemIconsetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuitemIconsetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuitemIconsetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
