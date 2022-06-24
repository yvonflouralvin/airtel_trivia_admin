import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateQueCampaignComponent } from './update-que-campaign.component';

describe('UpdateQueCampaignComponent', () => {
  let component: UpdateQueCampaignComponent;
  let fixture: ComponentFixture<UpdateQueCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateQueCampaignComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateQueCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
