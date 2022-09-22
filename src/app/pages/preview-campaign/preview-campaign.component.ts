import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';
import {Location} from '@angular/common';
// import {MatListModule} from '@angular/material/list';


export interface Commune {
  name: string;
}

export interface Province {
  name: string;
}


export interface District {
  name: string;
}


export interface School {
  name: string;
}

export interface Class {
  name: string;
}

export interface Question {
  id: number
  name: string;
}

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
  SelectedSchool!: any
  SelectedClass!: any
  SelectedCategory!: any
  SelectedProvince = []
  SelectedDistrict = []
  SelectedCommune = []
  campaign_desc!: any
  campaign_status!: any
  date!: any
  category_type: any
  teacherCategory: any
  normalQue!: any
  bonusQue!: any
  formData!: any
  clicked = false;

  id = [
    {
      id: '1',
    },
    {
      id: '2',
    },
    {
      id: '3',
    },
    {
      id: '4',
    },
    {
      id: '5',
    },
    {
      id: '6',
    },
  ];

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.campaign_code = this.actRoute.snapshot.params['id'];
    console.log('====>',this.campaign_code);

    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.campaign_code)
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      this.question = result['totalCount']['campaignsQuestions'];
      this.totalque = result['totalCount']['campaignsQuestions'].length;
      });

      this.http.get(environment.baseUrl+'/user/getonecampaign/'+this.campaign_code)
      .subscribe((result)=>{
       console.log(result);
       //this.SelectedSchool = result['school_id'];
       //this.SelectedClass = result['class_id'];
       this.SelectedCategory = result['add_category_type'];
       console.log(this.SelectedCategory);
       let province = _.pluck(result['campaignParticipatedProvinces'], 'province');
       this.SelectedProvince = _.pluck(province, 'provinceName');
       let district = _.pluck(result['campaignParticipatedDistricts'], 'district');
       this.SelectedDistrict = _.pluck(district, 'districtName');
       let commune = _.pluck(result['campaignParticipatedCommunes'], 'commune');
       this.SelectedCommune = _.pluck(commune, 'commune');
       let classes = _.pluck(result['campaignParticipatedClasses'], 'class');
       this.SelectedClass = _.pluck(classes, 'class_name');
       let school = _.pluck(result['campaignsParticipatedSchools'], 'school');
       this.SelectedSchool = _.pluck(school, 'schoolname');
       let teacher = _.pluck(result['campaignParticipatedTeachers'], 'teacherCategory');
       this.teacherCategory = _.pluck(teacher, 'teacher_category_name');
       console.log(this.SelectedProvince);
       this.campaign_code = result['campaign_code'];
        this.campaign_desc = result['campaign_desc'];
        this.category_type = result['add_category_type'];
        this.campaign_status = result['campaign_status'];
        this.normalQue = result['no_of_normal_question'];
        this.bonusQue = result['no_of_bonus_question'];
        this.date = result['date'];
      // this.response = result;
      });

  }

  backClicked() {
    this._location.back();
  }


  uploadCsv(files: File[]){
     this.formData = new FormData();
    Array.from(files).forEach(f => this.formData.append('file', f))

  }

  csvUpload(){
    this.http.post(environment.baseUrl+'/files/uploadQuestions', this.formData,{observe: 'response'})
    .subscribe(response => {
      if(response.status==200){
              Swal.fire("Success", "File added succesfully", "success");
              this.clicked=true;
              console.log('done');
              this.ngOnInit();
              }
              else{
              Swal.fire("Oops!","Campaign Code or Questions Count not matched","error");
              this.ngOnInit();
              }
    })
  }

 

}
