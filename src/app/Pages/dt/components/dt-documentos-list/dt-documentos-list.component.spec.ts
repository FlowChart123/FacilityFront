import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DtDocumentosModalComponent } from './dt-documentos-modal.component';

describe('DtDocumentosModalComponent', () => {
  let component: DtDocumentosModalComponent;
  let fixture: ComponentFixture<DtDocumentosModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DtDocumentosModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DtDocumentosModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
