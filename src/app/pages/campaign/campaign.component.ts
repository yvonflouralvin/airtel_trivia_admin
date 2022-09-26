import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import * as _ from 'underscore';

@Component({
  selector: 'app-campaign',
  templateUrl: './campaign.component.html',
  styleUrls: ['./campaign.component.css']
})
export class CampaignComponent implements OnInit {
  dropdownSettings:IDropdownSettings;
  classdropdownSettings:IDropdownSettings;
  provincedropdownSettings:IDropdownSettings;
  districtdropdownSettings:IDropdownSettings;
  communedropdownSettings:IDropdownSettings;
  teacherCategorydropdownSettings:IDropdownSettings;
  notifier: any;
  school: any= [];
  class: any= [];
  province: any= [];
  district: any= [];
  commune: any= [];

  dropdownList = [];
  //classdropdownList = [];
  schoolArray: any[];
  classArray: any[];
  provinceArray: any[];
  districtArray: any[];
  communeArray: any[];
  teacherCategoryArray: any[];
  teacherCategory!: any
  //dropdownSettings = {};
  provinceId=[];
  districtId=[];
  communeId=[];

  Idcommeune!: any

  isLoading = false;
  clicked = false;
  p:number=1;

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {

     //this.onProvinceSelect();

    // let body = {"provinceId": [this.provinceId],"districtId":[this.districtId],"communeId":[this.communeId]}
    // console.log(body);
    // this.http.post(environment.baseUrl+'/school/getregister', body)
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.school = result['result'];
    //   });


      this.http.get(environment.baseUrl+'/fetchListBy/getAllClass')
      .subscribe((result)=>{
      console.log(result);
      this.class = result['result'];
      });

      this.http.get(environment.baseUrl+'/fetchListBy/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.province = result['result'];
      });

      this.http.get(environment.baseUrl+'/fetchListBy/allCategory')
      .subscribe((result)=>{
      console.log(result);
      this.teacherCategory = result['result'];
      });

      // this.http.get(environment.baseUrl+'/district/getAllDistrict')
      // .subscribe((result)=>{
      // console.log(result);
      // this.district = result['result'];
      // });

      this.http.get(environment.baseUrl+'/fetchListBy/getAllCommune')
      .subscribe((result)=>{
      console.log(result);
      this.commune = result['result'];
      });

      // this.dropdownList = [
      //   { item_id: 1, item_text: 'Mumbai' },
      //   { item_id: 2, item_text: 'Bangaluru' },
      //   { item_id: 3, item_text: 'Pune' },
      //   { item_id: 4, item_text: 'Navsari' },
      //   { item_id: 5, item_text: 'New Delhi' }
      // ];
      // this.selectedItems = [
      //   { item_id: 3, item_text: 'Pune' },
      //   { item_id: 4, item_text: 'Navsari' }
      // ];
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

  onProvinceSelect(provinceid: any) {
    console.log(this.provinceArray);
    this.provinceId =  _.pluck(this.provinceArray, 'id');
    console.log(this.provinceId);
  }

  onProvinceDeSelect(provinceid: any){
    console.log(this.provinceArray);
    this.provinceId =  _.pluck(this.provinceArray, 'id');
  }

  onDistrictSelect(districtid: any) {
    console.log(this.districtArray);
    this.districtId =  _.pluck(this.districtArray, 'id');
  }

  onDistrictDeSelect(districtid: any){
    console.log(this.districtArray);
    this.districtId =  _.pluck(this.districtArray, 'id');
  }

  onCommuneSelect(communeid: any) {
    console.log(this.communeArray);
    this.communeId =  _.pluck(this.communeArray, 'id');
    // this.Idcommeune = _.where(this.communeId,{});
     console.log(this.communeId);
  }

  onCommuneDeSelect(communeid: any){
    console.log(this.communeArray);
    this.communeId =  _.pluck(this.communeArray, 'id');
  }

  // onteacherCategorySelect(communeid: any) {
  //   console.log(this.communeArray);
  //   this.communeId =  _.pluck(this.communeArray, 'id');
  //   // this.Idcommeune = _.where(this.communeId,{});
  //    console.log(this.communeId);
  // }

  // onteacherCategoryDeSelect(communeid: any){
  //   console.log(this.communeArray);
  //   this.communeId =  _.pluck(this.communeArray, 'id');
  // }

  chooseSchool(){
     let body = {"provinceId": this.provinceId,"districtId": this.districtId,"communeId": this.communeId}
    console.log(body);
    this.http.post(environment.baseUrl+'/fetchListBy/getAllSchool', body)
      .subscribe((result)=>{
      console.log(result);
      this.school = result['result'];
      });
  }

  chooseDistrict(){
    this.http.get(environment.baseUrl+'/fetchListBy/getAllDistrict?provinceId='+this.provinceId)
    .subscribe((result)=>{
    console.log(result);
    this.district = result['result'];
    });
  }

  load() : void {
    //console.log('gfsahgafdhfahg');
    this.isLoading = true;
    setTimeout( () => this.isLoading = false, 2000 );
  }

  async wait(ms: number): Promise<void> {
		return new Promise<void>( resolve => setTimeout( resolve, ms) );
	}


  onSubmit(data: any){
    this.clicked=true;
    console.log(data);
    data.date = new Date();
    data.campaignCode = data.campaignCode.trim();
    data.campaignDesc = data.campaignDesc.trim();
    if(data.addCategoryType && data.campaignDesc!='' && data.campaignCode!='' && data.date!='' && data.schoolArray!='' && data.classArray!='' && data.provinceArray!='' && data.districtArray!='' && data.communeArray!='' && data.noOfNormalQuestion!='' && data.noOfBonusQuestion!=''){
      this.http.post(environment.baseUrl+'/campaign/campaign-participated', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-campaign']);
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
