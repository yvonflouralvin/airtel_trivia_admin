import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDxComponent } from './user-dx.component';

describe('UserDxComponent', () => {
  let component: UserDxComponent;
  let fixture: ComponentFixture<UserDxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
