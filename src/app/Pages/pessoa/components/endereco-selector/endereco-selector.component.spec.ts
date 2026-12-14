import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnderecoSelectorComponent } from './endereco-selector.component';

describe('EnderecoSelectorComponent', () => {
  let component: EnderecoSelectorComponent;
  let fixture: ComponentFixture<EnderecoSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EnderecoSelectorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnderecoSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
