import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeletorPlacesSearchboxComponent } from './seletor-places-searchbox.component';

describe('SeletorPlacesSearchboxComponent', () => {
  let component: SeletorPlacesSearchboxComponent;
  let fixture: ComponentFixture<SeletorPlacesSearchboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeletorPlacesSearchboxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SeletorPlacesSearchboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
