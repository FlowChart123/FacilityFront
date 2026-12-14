import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasecepGridComponent } from './basecep-grid.component';

describe('BasecepGridComponent', () => {
  let component: BasecepGridComponent;
  let fixture: ComponentFixture<BasecepGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BasecepGridComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BasecepGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
