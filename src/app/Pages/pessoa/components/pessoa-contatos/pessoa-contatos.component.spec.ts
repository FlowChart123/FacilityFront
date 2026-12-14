import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PessoaContatosComponent } from './pessoa-contatos.component';

describe('PessoaContatosComponent', () => {
  let component: PessoaContatosComponent;
  let fixture: ComponentFixture<PessoaContatosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PessoaContatosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PessoaContatosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
