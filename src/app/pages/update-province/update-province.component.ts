import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-province',
  templateUrl: './update-province.component.html',
  styleUrls: ['./update-province.component.css']
})
export class UpdateProvinceComponent implements OnInit {

  categoryid: any
  response: any
  provinceName!: any
  clicked: any
  //category_status!: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.categoryid = this.actRoute.snapshot.params['id'];
    console.log(this.categoryid);

    this.http.get(environment.baseUrl+'/province/getProvinceById?provinceId='+this.categoryid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result['result'];
        this.provinceName = this.response['provinceName'];
        //this.category_status = this.response['category_status'];
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.provinceName = data.provinceName.trim();
    if(data.provinceName!=''){
      this.http.put(environment.baseUrl+'/province/updateProvinceById/'+ this.categoryid, data, {observe: 'response'})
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
