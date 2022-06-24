import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewQueCampaignComponent } from './view-que-campaign.component';

describe('ViewQueCampaignComponent', () => {
  let component: ViewQueCampaignComponent;
  let fixture: ComponentFixture<ViewQueCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewQueCampaignComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewQueCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
