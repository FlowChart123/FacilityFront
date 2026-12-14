import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpressoSeletorComponent } from './impresso-seletor.component';

describe('ImpressoSeletorComponent', () => {
  let component: ImpressoSeletorComponent;
  let fixture: ComponentFixture<ImpressoSeletorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImpressoSeletorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImpressoSeletorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
