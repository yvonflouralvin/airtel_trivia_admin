import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OneQueCampaignComponent } from './one-que-campaign.component';

describe('QueCampaignComponent', () => {
  let component: OneQueCampaignComponent;
  let fixture: ComponentFixture<OneQueCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OneQueCampaignComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OneQueCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
