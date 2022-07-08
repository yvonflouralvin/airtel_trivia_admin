import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCommuneComponent } from './view-commune.component';

describe('ViewCommuneComponent', () => {
  let component: ViewCommuneComponent;
  let fixture: ComponentFixture<ViewCommuneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewCommuneComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCommuneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
