import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BonusOptinUsersComponent } from './bonus-optin-users.component';

describe('BonusOptinUsersComponent', () => {
  let component: BonusOptinUsersComponent;
  let fixture: ComponentFixture<BonusOptinUsersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BonusOptinUsersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BonusOptinUsersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
