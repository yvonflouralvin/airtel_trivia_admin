import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-commune',
  templateUrl: './update-commune.component.html',
  styleUrls: ['./update-commune.component.css']
})
export class UpdateCommuneComponent implements OnInit {

  communeid: any
  response: any
  commune!: any
  clicked: any
  //category_status!: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.communeid = this.actRoute.snapshot.params['id'];
    console.log(this.communeid);

    this.http.get(environment.baseUrl+'/commune/getCommuneById?communeId='+this.communeid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result['result'];
        this.commune = this.response['commune'];
        //this.category_status = this.response['category_status'];
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.commune = data.commune.trim();
    if(data.commune!=''){
      this.http.put(environment.baseUrl+'/commune/updateCommuneById/'+ this.communeid, data, {observe: 'response'})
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
