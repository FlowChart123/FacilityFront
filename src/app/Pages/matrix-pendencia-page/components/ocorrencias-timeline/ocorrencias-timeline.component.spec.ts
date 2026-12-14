import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OcorrenciasTimelineComponent } from './ocorrencias-timeline.component';

describe('OcorrenciasTimelineComponent', () => {
  let component: OcorrenciasTimelineComponent;
  let fixture: ComponentFixture<OcorrenciasTimelineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OcorrenciasTimelineComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OcorrenciasTimelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
