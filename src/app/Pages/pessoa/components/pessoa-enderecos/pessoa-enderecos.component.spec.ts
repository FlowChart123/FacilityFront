import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PessoaEnderecosComponent } from './pessoa-enderecos.component';

describe('PessoaEnderecosComponent', () => {
  let component: PessoaEnderecosComponent;
  let fixture: ComponentFixture<PessoaEnderecosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PessoaEnderecosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PessoaEnderecosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
