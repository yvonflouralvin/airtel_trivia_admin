import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';
import { IDropdownSettings } from 'ng-multiselect-dropdown';

@Component({
  selector: 'app-update-campaign',
  templateUrl: './update-campaign.component.html',
  styleUrls: ['./update-campaign.component.css']
})
export class UpdateCampaignComponent implements OnInit {
  // dropdownSettings:IDropdownSettings;
  // classdropdownSettings:IDropdownSettings;
  // provincedropdownSettings:IDropdownSettings;
  // districtdropdownSettings:IDropdownSettings;
  // communedropdownSettings:IDropdownSettings;

  school: any= [];
  class: any= [];
  province: any= [];
  district: any= [];
  commune: any= [];

  // dropdownList = [];
  // schoolArray: any[];
  // classArray: any[];
  // provinceArray: any[];
  // districtArray: any[];
  // communeArray: any[];
  // provinceId=[];
  // districtId=[];
  // communeId=[];

  response: any
  campaignid: any
  campaign_code!: any
  campaign_desc!: any
  campaign_status!: any
  date!: any
  SelectedSchool!: any
  SelectedClass!: any
  SelectedCategory!: any
  categoryType = [
    {name: "TV Show Campaign"},
    {name: "Inter Class"},
    {name: "Inter School"}
  ]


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
       console.log(this.SelectedCategory);
       this.campaign_code = result['campaign_code'];
        this.campaign_desc = result['campaign_desc'];
        this.campaign_status = result['campaign_status'];
        this.date = result['date'];
      // this.response = result;
      });

      // this.http.get(environment.baseUrl+'/user/allclasses')
      // .subscribe((result)=>{
      // console.log(result);
      // this.class = result['result'];
      // });

      // this.http.get(environment.baseUrl+'/province/getAllProvince')
      // .subscribe((result)=>{
      // console.log(result);
      // this.province = result['result'];
      // });

      // this.http.get(environment.baseUrl+'/commune/getAllCommune')
      // .subscribe((result)=>{
      // console.log(result);
      // this.commune = result['result'];
      // });

      // this.dropdownSettings = {
      //   singleSelection: false,
      //   idField: 'id',
      //   textField: 'schoolname',
      //   selectAllText: 'Select All',
      //   unSelectAllText: 'UnSelect All',
      //   itemsShowLimit: 3,
      //   allowSearchFilter: true
      // };

      // this.classdropdownSettings = {
      //   singleSelection: false,
      //   idField: 'id',
      //   textField: 'class_name',
      //   selectAllText: 'Select All',
      //   unSelectAllText: 'UnSelect All',
      //   itemsShowLimit: 3,
      //   allowSearchFilter: true
      // };

      // this.provincedropdownSettings = {
      //   singleSelection: false,
      //   idField: 'id',
      //   textField: 'provinceName',
      //   selectAllText: 'Select All',
      //   unSelectAllText: 'UnSelect All',
      //   itemsShowLimit: 3,
      //   allowSearchFilter: true
      // };

      // this.districtdropdownSettings = {
      //   singleSelection: false,
      //   idField: 'id',
      //   textField: 'districtName',
      //   selectAllText: 'Select All',
      //   unSelectAllText: 'UnSelect All',
      //   itemsShowLimit: 3,
      //   allowSearchFilter: true
      // };

      // this.communedropdownSettings = {
      //   singleSelection: false,
      //   idField: 'id',
      //   textField: 'commune',
      //   selectAllText: 'Select All',
      //   unSelectAllText: 'UnSelect All',
      //   itemsShowLimit: 3,
      //   allowSearchFilter: true
      // };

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
