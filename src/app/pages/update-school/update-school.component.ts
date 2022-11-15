import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-school',
  templateUrl: './update-school.component.html',
  styleUrls: ['./update-school.component.css']
})
export class UpdateSchoolComponent implements OnInit {

  schoolid: any
  response: any
  schoolname!: any
  province!: any
  district!: any
  idcode!: any
  commune!: any
  schoolheadmaster!: any
  schoolcontact!: any
  schoolemail!: any
  password!: any
  Selectedprovince!: any
  Selecteddistrict!: any
  Selectedcommune!: any
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.schoolid = this.actRoute.snapshot.params['id'];
    console.log(this.schoolid);

    this.http.get(environment.baseUrl+'/school/getschoolbyid/'+this.schoolid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result;
        this.schoolname = this.response['schoolname'];
        this.Selectedprovince = this.response['province_id'];
        console.log(this.Selectedprovince);
        this.Selecteddistrict = this.response['district_id'];
        console.log(this.Selecteddistrict);
        this.idcode = this.response['idcode'];
        this.Selectedcommune = this.response['commune_id'];
        console.log(this.Selectedcommune);
        this.schoolheadmaster = this.response['schoolheadmaster'];
        this.schoolcontact = this.response['schoolcontact'];
        this.schoolemail = this.response['schoolemail'];
        this.password = this.response['password'];
      });

      this.http.get(environment.baseUrl+'/fetchListBy/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.province = result['result'];
      });

      this.http.get(environment.baseUrl+'/fetchListBy/getAllDistrict')
      .subscribe((result)=>{
      console.log(result);
      this.district = result['result'];
      });

      this.http.get(environment.baseUrl+'/fetchListBy/getAllCommune')
      .subscribe((result)=>{
      console.log(result);
      this.commune = result['result'];
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.schoolname = data.schoolname.trim();
    data.schoolheadmaster = data.schoolheadmaster.trim();
    data.schoolemail = data.schoolemail.trim();
    data.password = data.password.trim();
    if(data.schoolname!='' && data.province_id!='' && data.idcode!='' && data.district_id!='' && data.commune_id!= '' && data.schoolheadmaster!='' && data.schoolemail!='' && data.password!=''){
      this.http.put(environment.baseUrl+'/school/updateregister/'+ this.schoolid, data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        this._location.back();
      }
      else if(response.status==201){
        Swal.fire('Oops!', response.body['message'], 'error');
        this.clicked=false;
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
