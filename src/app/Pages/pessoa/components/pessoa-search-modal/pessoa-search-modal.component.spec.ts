import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PessoaSearchModalComponent } from './pessoa-search-modal.component';

describe('PessoaSearchModalComponent', () => {
  let component: PessoaSearchModalComponent;
  let fixture: ComponentFixture<PessoaSearchModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PessoaSearchModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PessoaSearchModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
