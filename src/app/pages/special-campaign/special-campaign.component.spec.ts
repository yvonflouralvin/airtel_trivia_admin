import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialCampaignComponent } from './special-campaign.component';

describe('SpecialCampaignComponent', () => {
  let component: SpecialCampaignComponent;
  let fixture: ComponentFixture<SpecialCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialCampaignComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
