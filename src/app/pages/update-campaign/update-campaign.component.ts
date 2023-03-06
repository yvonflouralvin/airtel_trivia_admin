import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import * as _ from 'underscore';
import { LoaderService } from 'app/services/loader.service';
import { Observable,Subject } from 'rxjs';

@Component({
  selector: 'app-update-campaign',
  templateUrl: './update-campaign.component.html',
  styleUrls: ['./update-campaign.component.css']
})
export class UpdateCampaignComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  dropdownSettings:IDropdownSettings;
  classdropdownSettings:IDropdownSettings;
  provincedropdownSettings:IDropdownSettings;
  districtdropdownSettings:IDropdownSettings;
  communedropdownSettings:IDropdownSettings;
  teacherCategorydropdownSettings:IDropdownSettings;

  school: any= [];
  class: any= [];
  province: any= [];
  district: any= [];
  commune: any= [];
  classes: any= [];
  dropdownList = [];
  schoolArray: any[];
  classArray: any[];
  provinceArray: any[];
  districtArray: any[];
  communeArray: any[];
  teacherCategoryArray: any[];
  teacherCategory!: any
  provinceId=[];
  districtId=[];
  communeId=[];
  categoryId=[];

  response: any
  campaignid: any
  campaign_code!: any
  campaign_desc!: any
  campaign_status!: any
  date: string[] = [
    'dd/MM/yyyy']
  SelectedSchool!: any
  SelectedClass!: any
  SelectedCategory!: any
  SelectedProvince = []
  SelectedDistrict = []
  SelectedCommune = []
  SelectedTeacherCategory = []
  categoryType = [
    {name: "TV Show Campaign"},
    {name: "Inter-Class"},
    {name: "Inter-School"}
  ]
  addCategoryType!: any
  normalQue!: any
  bonusQue!:any
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location, private loader: LoaderService) { }

  ngOnInit(): void {
    this.campaignid = this.actRoute.snapshot.params['id'];
    console.log(this.campaignid);

    this.http.get(environment.baseUrl+'/user/getonecampaign/'+this.campaignid)
      .subscribe((result)=>{
       console.log(result);
       //this.SelectedSchool = result['school_id'];
       //this.SelectedClass = result['class_id'];
       this.SelectedCategory = result['add_category_type'];
       console.log(this.SelectedCategory);
      //let province = _.pluck(result['campaignParticipatedProvinces'], 'province');
      //let province = _.where(result['campaignParticipatedProvinces'], {campaign_id: this.campaignid});
       //this.SelectedProvince = _.pluck(province, 'provinceName');
       this.SelectedProvince = _.pluck(result['campaignParticipatedProvinces'], 'province');
       //let district = _.pluck(result['campaignParticipatedDistricts'], 'district');
       //this.SelectedDistrict = _.pluck(district, 'districtName');
       this.SelectedDistrict = _.pluck(result['campaignParticipatedDistricts'], 'district');
       this.SelectedCommune = _.pluck(result['campaignParticipatedCommunes'], 'commune');
       //this.SelectedCommune = _.pluck(commune, 'commune');
       this.SelectedClass = _.pluck(result['campaignParticipatedClasses'], 'class');
       //this.SelectedClass = _.pluck(classes, 'class_name');
       this.SelectedSchool = _.pluck(result['campaignsParticipatedSchools'], 'school');
       this.SelectedTeacherCategory = _.pluck(result['campaignParticipatedTeachers'], 'teacherCategory');
       //this.SelectedSchool = _.pluck(school, 'schoolname');
       console.log(this.SelectedCommune);
       this.campaign_code = result['campaign_code'];
        this.campaign_desc = result['campaign_desc'];
        this.campaign_status = result['campaign_status'];
        this.normalQue = result['no_of_normal_question'];
        this.bonusQue = result['no_of_bonus_question'];
        // this.date = result['date'];
        this.date = result['updated_at'];
      // this.response = result;
      });

      this.http.get(environment.baseUrl+'/user/allclasses')
      .subscribe((result)=>{
      console.log(result);
      this.class = result['data']['result'];
      });

      this.http.get(environment.baseUrl+'/province/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.province = result['data']['result'];
      });

      this.http.get(environment.baseUrl+'/commune/getAllCommune')
      .subscribe((result)=>{
      console.log(result);
      this.commune = result['data']['result'];
      });

      this.http.get(environment.baseUrl+'/fetchListBy/allCategory')
      .subscribe((result)=>{
      console.log(result);
      this.teacherCategory = result['result'];
      });

      this.dropdownSettings = {
        singleSelection: false,
        idField: 'id',
        textField: 'schoolname',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 3,
        allowSearchFilter: true
      };

      this.classdropdownSettings = {
        singleSelection: false,
        idField: 'id',
        textField: 'class_name',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 3,
        allowSearchFilter: true
      };

      this.provincedropdownSettings = {
        singleSelection: false,
        idField: 'id',
        textField: 'provinceName',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 3,
        allowSearchFilter: true
      };

      this.districtdropdownSettings = {
        singleSelection: false,
        idField: 'id',
        textField: 'districtName',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 3,
        allowSearchFilter: true
      };

      this.communedropdownSettings = {
        singleSelection: false,
        idField: 'id',
        textField: 'commune',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 3,
        allowSearchFilter: true
      };

      this.teacherCategorydropdownSettings = {
        singleSelection: false,
        idField: 'id',
        textField: 'teacher_category_name',
        selectAllText: 'Select All',
        unSelectAllText: 'UnSelect All',
        itemsShowLimit: 3,
        allowSearchFilter: true
      };

  }

  onItemSelect(item: any) {
    console.log(item['id']);
    // let body = {"provinceId": [item['id']],"districtId":[item['id']],"communeId":[item['id']]}
    // console.log(body);
    // this.http.post(environment.baseUrl+'/school/getregister', body)
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.school = result['result'];
    //   });
  }

  onSelectAll(items: any) {
    console.log(items);
  }

  onSchoolDeSelect(provinceid: any){
    console.log(this.SelectedSchool);
    this.provinceId =  _.pluck(this.SelectedSchool, 'id');
  }
  onClassDeSelect(provinceid: any){
    console.log(this.SelectedClass);
    this.provinceId =  _.pluck(this.SelectedClass, 'id');
  }

  onProvinceSelect(provinceid: any) {
    console.log(this.SelectedProvince);
    this.provinceId =  _.pluck(this.SelectedProvince, 'id');
    console.log(this.provinceId);
  }

  onProvinceDeSelect(provinceid: any){
    console.log(this.SelectedProvince);
    this.provinceId =  _.pluck(this.SelectedProvince, 'id');
  }

  onDistrictSelect(districtid: any) {
    console.log(this.SelectedDistrict);
    this.districtId =  _.pluck(this.SelectedDistrict, 'id');
  }

  onDistrictDeSelect(districtid: any){
    console.log(this.SelectedDistrict);
    this.districtId =  _.pluck(this.SelectedDistrict, 'id');
  }

  onCommuneSelect(communeid: any) {
    console.log(this.SelectedCommune);
    this.communeId =  _.pluck(this.SelectedCommune, 'id');
    // this.Idcommeune = _.where(this.communeId,{});
     console.log(this.communeId);
  }

  onCommuneDeSelect(communeid: any){
    console.log(this.SelectedCommune);
    this.communeId =  _.pluck(this.SelectedCommune, 'id');
  }

  // onteacherCategorySelect(communeid: any) {
  //   console.log(this.communeArray);
  //   this.communeId =  _.pluck(this.communeArray, 'id');
  //   // this.Idcommeune = _.where(this.communeId,{});
  //    console.log(this.communeId);
  // }

  onteacherCategoryDeSelect(communeid: any){
    console.log(this.SelectedTeacherCategory);
    this.categoryId =  _.pluck(this.SelectedTeacherCategory, 'id');
  }

  chooseSchool(){
     let body = {"provinceId": this.provinceId,"districtId": this.districtId,"communeId": this.communeId}
    console.log(body);
    this.http.post(environment.baseUrl+'/school/getregister', body)
      .subscribe((result)=>{
      console.log(result);
      this.school = result['data']['result'];
      });
  }

  chooseDistrict(){
    this.http.get(environment.baseUrl+'/district/getAllDistrict?provinceId='+this.provinceId)
    .subscribe((result)=>{
    console.log(result);
    this.district = result['data']['result'];
    });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.campaignCode = data.campaignCode.trim();
    data.campaignDesc = data.campaignDesc.trim();
    if(data.campaignCode!='' && data.add_category_type!='' && data.provinceArray!='' && data.districtArray!='' && data.communeArray!='' && data.schoolArray!='' && data.classArray!='' && data.campaignDesc!='' && data.date!="" && data.noOfNormalQuestion!='' && data.noOfBonusQuestion!='' && data.teacherArray!=''){
      this.http.put(environment.baseUrl+'/update/campaigns', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        this._location.back();
        //window.location.reload();
      }
      else{
        Swal.fire('something went wrong');
        this.clicked=false;
      }
    });
  }
    else{
      Swal.fire('Please fill all the fields!');
      this.clicked=false;
    }
  }

}
