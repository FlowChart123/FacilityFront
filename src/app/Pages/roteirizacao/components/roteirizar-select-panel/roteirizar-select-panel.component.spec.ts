import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoteirizarSelectPanelComponent } from './roteirizar-select-panel.component';

describe('RoteirizarSelectPanelComponent', () => {
  let component: RoteirizarSelectPanelComponent;
  let fixture: ComponentFixture<RoteirizarSelectPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoteirizarSelectPanelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoteirizarSelectPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
