import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportByQuestionComponent } from './report-by-question.component';

describe('ReportBySchoolComponent', () => {
  let component: ReportByQuestionComponent;
  let fixture: ComponentFixture<ReportByQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportByQuestionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportByQuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
