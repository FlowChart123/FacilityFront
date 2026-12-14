import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PixModalComponent } from './pix-modal.component';

describe('PixModalComponent', () => {
  let component: PixModalComponent;
  let fixture: ComponentFixture<PixModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PixModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PixModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
