import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTeacherCategoryComponent } from './view-teacher-category.component';

describe('ViewTeacherCategoryComponent', () => {
  let component: ViewTeacherCategoryComponent;
  let fixture: ComponentFixture<ViewTeacherCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewTeacherCategoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewTeacherCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
