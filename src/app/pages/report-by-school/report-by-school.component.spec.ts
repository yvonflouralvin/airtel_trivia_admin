import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportBySchoolComponent } from './report-by-school.component';

describe('ReportBySchoolComponent', () => {
  let component: ReportBySchoolComponent;
  let fixture: ComponentFixture<ReportBySchoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportBySchoolComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportBySchoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
