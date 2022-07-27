import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTeacherCategoryComponent } from './update-teacher-category.component';

describe('UpdateTeacherCategoryComponent', () => {
  let component: UpdateTeacherCategoryComponent;
  let fixture: ComponentFixture<UpdateTeacherCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateTeacherCategoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateTeacherCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
