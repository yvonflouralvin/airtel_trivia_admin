import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { data } from 'jquery';
import * as _ from 'underscore';


@Component({
  selector: 'app-view-campaign',
  templateUrl: './view-campaign.component.html',
  styleUrls: ['./view-campaign.component.css']
})
export class ViewCampaignComponent implements OnInit {

  response: any=[];
  cat1: any;
  cat2: any;
  catType: any;
  p: any;

  //loader 

  // show = false;
  // fullScreen = true;
  // template = ``

  constructor(private http:HttpClient,private dialog: MatDialog) { }

  ngOnInit(): void {

    // this.show = true;
    // this.fullScreen = true;
    // this.template = ``
    // setTimeout(() => {
    //     this.show = false
    // }, 5000);

    this.http.get(environment.baseUrl+'/user/getcampaign')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result'];
      // this.cat1 = _.where(result['result'], {add_category_type: " TV show Campaign"});
      // this.cat2 = _.where(result['result'], {add_category_type: "Inter-School or Inter-Class"});
      // console.log(this.cat2);
      });
  }

  getAllCamp(){
    this.http.get(environment.baseUrl+'/user/getcampaign')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result'];
      });
  }

  filterChange(e:any){
    console.log(e.target.value);
    this.catType = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl+'/campaign/category-type?catType='+this.catType)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result'];
      });
  }

  statusOne(id: any){
    // let body = {"campaign_status":"0"}
    // this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
    //   .subscribe((response)=>{
    //   console.log(response);
    //   this.getAllCamp();
    //   });

      Swal.fire({
        title: "Are you sure?",
        text: "You want to Deactivate Campaign!",
        type: "danger",
        showCancelButton: true,
        confirmButtonClass: "btn-danger",
        confirmButtonText: "Yes!",
        closeOnConfirm: false
      }).then(
        (isConfirm) => {
        if (isConfirm.value){
          let body = {"campaign_status":"0"}
           this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
          .subscribe((response)=>{
            console.log(response);
            this.getAllCamp();
        })
        }
        // else{
        //   Swal.fire("Cancelled", "Your imaginary file is safe :)", "error");
        // }
      });

  }

  statusZero(id: any){
    // let body = {"campaign_status":"1"}
    // this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
    //   .subscribe((response)=>{
    //   console.log(response);
    //   this.getAllCamp();
    //   });
    Swal.fire({
      title: "Are you sure?",
      text: "You want to Activate Campaign!",
      type: "danger",
      showCancelButton: true,
      confirmButtonClass: "btn-danger",
      confirmButtonText: "Yes!",
      closeOnConfirm: false
    }).then(
      (isConfirm) => {
      if (isConfirm.value){
        let body = {"campaign_status":"1"}
         this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
        .subscribe((response)=>{
          console.log(response);
          this.getAllCamp();
      })
      }
      // else{
      //   Swal.fire("Cancelled", "Your imaginary file is safe :)", "error");
      // }
    });
  }

  campaignDelete(id:any){
    Swal.fire({
     title: "Are you sure?",
     text: "You will not be able to recover this data!",
     type: "danger",
     showCancelButton: true,
     confirmButtonClass: "btn-danger",
     confirmButtonText: "Yes, delete it!",
     closeOnConfirm: false
   }).then(
     (isConfirm) => {
     if (isConfirm.value){
       this.http.delete(environment.baseUrl+'/user/deletecampaigns/'+id,{observe: 'response'})
     .subscribe((response)=>{
       console.log(response.status);
       if(response.status == 200){
       Swal.fire("Deleted!", "Your imaginary file has been deleted.", "success");
       this.getAllCamp();
       }
       else{
       Swal.fire("Oops!","something went wrong","error");
       }
     })
     }
     else{
       Swal.fire("Cancelled", "Your imaginary file is safe :)", "error");
     }
   });
 }


 

}
