import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MegaMenuDynamicFavoritesComponent } from './mega-menu-dynamic-favorites.component';

describe('MegaMenuDynamicFavoritesComponent', () => {
  let component: MegaMenuDynamicFavoritesComponent;
  let fixture: ComponentFixture<MegaMenuDynamicFavoritesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MegaMenuDynamicFavoritesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MegaMenuDynamicFavoritesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
