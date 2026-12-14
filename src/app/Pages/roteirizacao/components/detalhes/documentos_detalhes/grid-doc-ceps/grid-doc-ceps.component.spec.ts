import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDocCepsComponent } from './grid-doc-ceps.component';

describe('GridDocCepsComponent', () => {
  let component: GridDocCepsComponent;
  let fixture: ComponentFixture<GridDocCepsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridDocCepsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GridDocCepsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
