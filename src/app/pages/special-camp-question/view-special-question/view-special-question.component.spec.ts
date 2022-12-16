import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewSpecialQuestionComponent } from './view-special-question.component';

describe('ViewSpecialQuestionComponent', () => {
  let component: ViewSpecialQuestionComponent;
  let fixture: ComponentFixture<ViewSpecialQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewSpecialQuestionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewSpecialQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
