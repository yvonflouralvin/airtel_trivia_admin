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
  selector: 'app-update-user',
  templateUrl: './update-user.component.html',
  styleUrls: ['./update-user.component.css']
})
export class UpdateUserComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  userid: any
  userDetails: any
  userName: any
  class: any= [];
  date!: any
  SelectedClass!: any
  SelectedCategory!: any
  categoryType = [
    {name: "eleve"},
    {name: "educator"}
  ]
  participant_category: any
  userPhone: any
  schoolCode: any
  teacherCategory = [
    {name:"Teacher"},
    {name:"Administrative"},
    {name:"Teacher/Administrative"}
  ]
  channel: any
  participant_function: any
  clicked: any
  SelectedUserCategory: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location, private loader: LoaderService) { }

  ngOnInit(): void {
    this.userid = this.actRoute.snapshot.params['id'];
    console.log(this.userid);

      this.http.get(environment.baseUrl+'/user/getById?id=' +this.userid)
      .subscribe((result)=>{
      this.userDetails = result['result'];
      console.log(this.userDetails);
      this.userName = result['result']['participant_full_name'];
      this.userPhone = result['result']['participant_phone'];
      this.schoolCode = result['result']['code_school'];
      this.participant_function = result['result']['participant_function'];
      this.SelectedCategory = result['result']['participant_category'];
      this.channel = result['result']['channel'];
      this.SelectedClass = result['result']['participant_class'];
      this.date = result['result']['date'];
      console.log(this.SelectedClass);
      });

      this.http.get(environment.baseUrl+'/user/allclasses')
      .subscribe((result)=>{
      console.log(result);
      this.class = result['data']['result'];
      });

  }

  onChangeCategory(e: any){
    console.log(e.target.value);
    this.SelectedUserCategory = decodeURIComponent(e.target.value);
  }

  onSubmit(data: any){
    this.clicked=true;
    data.participant_full_name = data.participant_full_name.trim();
    // data.channel = data.channel.trim();
    if(data.participant_full_name!='' && data.participant_phone!='' && data.participant_category!='' && data.code_school!='' ){
      this.http.post(environment.baseUrl+'/user/updateUserDetails ', data, {observe: 'response'})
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

  backClicked() {
    this._location.back();
  }

}
