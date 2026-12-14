import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropdownProdutoComponent } from './dropdown-produto.component';

describe('DropdownProdutoComponent', () => {
  let component: DropdownProdutoComponent;
  let fixture: ComponentFixture<DropdownProdutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DropdownProdutoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DropdownProdutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
