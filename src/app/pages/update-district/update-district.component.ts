import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-district',
  templateUrl: './update-district.component.html',
  styleUrls: ['./update-district.component.css']
})
export class UpdateDistrictComponent implements OnInit {

  districtid: any
  response: any
  districtName!: any
  seletedProvinceid!: any
  province!: any
  province_data!: any
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.districtid = this.actRoute.snapshot.params['id'];
    console.log(this.districtid);

    this.http.get(environment.baseUrl+'/district/getDistrictById?id='+this.districtid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result['result'];
        this.districtName = this.response['districtName'];
        this.seletedProvinceid = this.response['province_id'];
        this.province_data = result['result']['province'];
        console.log(this.seletedProvinceid);
      });

      this.http.get(environment.baseUrl+'/province/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.province = result['data']['result'];
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.districtName = data.districtName.trim();
    if(data.province_id!='' && data.districtName!=''){
      this.http.put(environment.baseUrl+'/district/updateDistrictById?id='+ this.districtid, data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        this._location.back();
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
