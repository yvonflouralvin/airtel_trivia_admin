import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSpecialQuestionComponent } from './add-special-question.component';

describe('AddSpecialQuestionComponent', () => {
  let component: AddSpecialQuestionComponent;
  let fixture: ComponentFixture<AddSpecialQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddSpecialQuestionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddSpecialQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
