import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateSpecialQuestionComponent } from './update-special-question.component';

describe('UpdateSpecialQuestionComponent', () => {
  let component: UpdateSpecialQuestionComponent;
  let fixture: ComponentFixture<UpdateSpecialQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateSpecialQuestionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateSpecialQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
