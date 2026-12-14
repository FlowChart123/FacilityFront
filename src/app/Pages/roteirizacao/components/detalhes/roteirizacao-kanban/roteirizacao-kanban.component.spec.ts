import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoteirizacaoKanbanComponent } from './roteirizacao-kanban.component';

describe('RoteirizacaoKanbanComponent', () => {
  let component: RoteirizacaoKanbanComponent;
  let fixture: ComponentFixture<RoteirizacaoKanbanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoteirizacaoKanbanComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoteirizacaoKanbanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
