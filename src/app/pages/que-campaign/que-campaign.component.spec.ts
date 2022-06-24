import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueCampaignComponent } from './que-campaign.component';

describe('QueCampaignComponent', () => {
  let component: QueCampaignComponent;
  let fixture: ComponentFixture<QueCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QueCampaignComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QueCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
