import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-campaign',
  templateUrl: './update-campaign.component.html',
  styleUrls: ['./update-campaign.component.css']
})
export class UpdateCampaignComponent implements OnInit {

  response: any
  campaignid: any
  campaign_code!: any
  campaign_desc!: any
  campaign_status!: any
  date!: any
  school!: any
  class!: any
  SelectedSchool!: any
  SelectedClass!: any
  SelectedCategory!: any


  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {
    this.campaignid = this.actRoute.snapshot.params['id'];
    console.log(this.campaignid);

    this.http.get(environment.baseUrl+'/user/getonecampaign/'+this.campaignid)
      .subscribe((result)=>{
       console.log(result);
       this.SelectedSchool = result['school_id'];
       this.SelectedClass = result['class_id'];
       this.SelectedCategory = result['add_category_type'];
       this.campaign_code = result['campaign_code'];
        this.campaign_desc = result['campaign_desc'];
        this.campaign_status = result['campaign_status'];
        this.date = result['date'];
      // this.response = result;
      });

      // this.http.get(environment.baseUrl+'/school/getregister')
      // .subscribe((result)=>{
      // console.log(result);
      // this.school = result['result'];
      // });


      // this.http.get(environment.baseUrl+'/user/allclasses')
      // .subscribe((result)=>{
      // console.log(result);
      // this.class = result['result'];
      // });
  }

  onSubmit(data: any){
    if(data.campaign_code!='' && data.campaign_desc!='' && data.campaign_status!='' && data.date!=""){
      this.http.put(environment.baseUrl+'/user/updatecampaigns/'+ this.campaignid, data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        this._location.back();
        //window.location.reload();
      }
      else{
        Swal.fire('something went wrong');
      }
    });
  }
    else{
      Swal.fire('Please fill all the fields!');
    }
  }

}
