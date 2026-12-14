import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuitemOptionsModalComponent } from './menuitem-options-modal.component';

describe('MenuitemOptionsModalComponent', () => {
  let component: MenuitemOptionsModalComponent;
  let fixture: ComponentFixture<MenuitemOptionsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuitemOptionsModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuitemOptionsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
