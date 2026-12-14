import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PixComprovanteComponent } from './pix-comprovante.component';

describe('PixComprovanteComponent', () => {
  let component: PixComprovanteComponent;
  let fixture: ComponentFixture<PixComprovanteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PixComprovanteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PixComprovanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
