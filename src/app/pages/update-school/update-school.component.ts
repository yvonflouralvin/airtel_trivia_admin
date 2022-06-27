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

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.schoolid = this.actRoute.snapshot.params['id'];
    console.log(this.schoolid);

    this.http.get(environment.baseUrl+'/school/getschoolbyid/'+this.schoolid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result;
        this.schoolname = this.response['schoolname'];
        this.province = this.response['province'];
        this.district = this.response['district'];
        this.idcode = this.response['idcode'];
        this.commune = this.response['commune'];
        this.schoolheadmaster = this.response['schoolheadmaster'];
        this.schoolcontact = this.response['schoolcontact'];
      });
  }

  onSubmit(data: any){
    if(data.schoolname!='' && data.schoolheadmaster!='' && data.schoolcontact!='' && data.province!='' && data.idcode!='' && data.district!='' && data.commune!= ''){
      this.http.put(environment.baseUrl+'/school/updateregister/'+ this.schoolid, data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        this._location.back();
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
