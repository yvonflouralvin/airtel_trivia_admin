import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';

@Component({
  selector: 'app-preview-campaign',
  templateUrl: './preview-campaign.component.html',
  styleUrls: ['./preview-campaign.component.css']
})
export class PreviewCampaignComponent implements OnInit {

  display: any;
  response: any=[];
  campaign_code!: any
  question: any= [];
  totalque!: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {

    this.campaign_code = this.actRoute.snapshot.params['id'];
    console.log(this.campaign_code);

    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.campaign_code)
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      this.question = result['totalCount']['campaignsQuestions'];
      this.totalque = result['totalCount']['campaignsQuestions'].length;
      });

  }

}
