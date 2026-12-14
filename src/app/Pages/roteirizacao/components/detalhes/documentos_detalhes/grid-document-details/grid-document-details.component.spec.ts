import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDocumentDetailsComponent } from './grid-document-details.component';

describe('GridDocumentDetailsComponent', () => {
  let component: GridDocumentDetailsComponent;
  let fixture: ComponentFixture<GridDocumentDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridDocumentDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GridDocumentDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
