import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-teacher-category',
  templateUrl: './update-teacher-category.component.html',
  styleUrls: ['./update-teacher-category.component.css']
})
export class UpdateTeacherCategoryComponent implements OnInit {

  classid: any
  response: any
  class_name!: any
  //class_status!: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.classid = this.actRoute.snapshot.params['id'];
    console.log(this.classid);

    this.http.get(environment.baseUrl+'/user/classesbyId/'+this.classid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result;
        this.class_name = this.response['class_name'];
        //this.class_status = this.response['class_status'];
      });
  }

  onSubmit(data: any){
    if(data.class_name!=''){
      this.http.put(environment.baseUrl+'/user/updateclasses/'+ this.classid, data, {observe: 'response'})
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
