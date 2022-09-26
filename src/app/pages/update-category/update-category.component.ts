import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-category',
  templateUrl: './update-category.component.html',
  styleUrls: ['./update-category.component.css']
})
export class UpdateCategoryComponent implements OnInit {

  categoryid: any
  response: any
  category_name!: any
  category_status!: any
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.categoryid = this.actRoute.snapshot.params['id'];
    console.log(this.categoryid);

    this.http.get(environment.baseUrl+'/user/getonecategory?id='+this.categoryid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result['result'];
        this.category_name = this.response['category_name'];
        this.category_status = this.response['category_status'];
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.category_name = data.category_name.trim();
    if(data.category_name!=''){
      this.http.put(environment.baseUrl+'/user/updatecategory?id='+ this.categoryid, data, {observe: 'response'})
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
