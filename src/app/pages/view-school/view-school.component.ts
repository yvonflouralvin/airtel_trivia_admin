import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';

@Component({
  selector: 'app-view-school',
  templateUrl: './view-school.component.html',
  styleUrls: ['./view-school.component.css']
})
export class ViewSchoolComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  filterValue: any;

  constructor(public http:HttpClient,private dialog: MatDialog, private loader: LoaderService) { }

  ngOnInit(): void {

    this.paginationApi(this.p);

    // let body = {"provinceId": [],"districtId":[],"communeId":[]}
    // this.http.post(environment.baseUrl+'/school/getregister', body)
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.response = result['result'];
    //   });
  }

  paginationApi(page:any){
    let pages = page-1;
    let body = {"provinceId": [],"districtId":[],"communeId":[]}
    this.http.post(environment.baseUrl+'/school/getregister?page='+pages+'&size='+this.itemsPerPage, body)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['data']['result'];
      this.totalItems = result['data']['totalItems'];
      console.log(this.totalItems);
      });
  }

  search(e: any){
    console.log(e.target.value);
    this.filterValue = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl+'/search-school?searchValue='+this.filterValue)
    .subscribe((result)=>{
      console.log(result);
      this.response = result;
      // this.totalItems = result['data'];
    });
  }

  getRegisterUser(){
    let body = {"provinceId": [],"districtId":[],"communeId":[]}
    this.http.post(environment.baseUrl+'/school/getregister', body)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['data']['result'];
      });
  }

//   SchoolDelete(id:any){
//     //console.log(id);
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You will not be able to recover this data!",
//       type: "danger",
//       showCancelButton: true,
//       confirmButtonClass: "btn-danger",
//       confirmButtonText: "Yes, delete it!",
//       closeOnConfirm: false
//     }).then()
//     this.http.delete(environment.baseUrl+'/school/deleteregister/'+id,{observe: 'response'})
//     .subscribe((response)=>{
//       //console.log(result);
//       if(response.status==200){
//       Swal.fire("Deleted!", "Your imaginary file has been deleted.", "success");
//       window.location.reload();
//       }
//       else{
//       Swal.fire("Oops!","something went wrong","error");
//       }
//     })
//  }

  openDialog(templateRef:any) {
    let dialogRef = this.dialog.open(templateRef, {
     disableClose: true ,
     width: '548px'
   });
  }

  // statusOne(id: any) {
  //   // let body = {"campaign_status":"0"}
  //   // this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
  //   //   .subscribe((response)=>{
  //   //   console.log(response);
  //   //   this.getAllCamp();
  //   //   });

  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You want to Deactivate Campaign!",
  //     type: "danger",
  //     showCancelButton: true,
  //     confirmButtonClass: "btn-danger",
  //     confirmButtonText: "Yes!",
  //     closeOnConfirm: false
  //   }).then(
  //     (isConfirm) => {
  //       if (isConfirm.value) {
  //         let body = { "status": "2" }
  //         this.http.put(environment.baseUrl + '/user/campaignstatus/' + id, body, { observe: 'response' })
  //           .subscribe((response) => {
  //             console.log(response);
  //             this.getRegisterUser();
  //           })
  //       }
  //       // else{
  //       //   Swal.fire("Cancelled", "Your imaginary file is safe :)", "error");
  //       // }
  //     });

  // }

  // statusZero(id: any) {
  //   // let body = {"campaign_status":"1"}
  //   // this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
  //   //   .subscribe((response)=>{
  //   //   console.log(response);
  //   //   this.getAllCamp();
  //   //   });
  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You want to Activate New Campaign and Stop Your Previous Campaign!",
  //     type: "danger",
  //     showCancelButton: true,
  //     confirmButtonClass: "btn-danger",
  //     confirmButtonText: "Yes!",
  //     closeOnConfirm: false
  //   }).then(
  //     (isConfirm) => {
  //       if (isConfirm.value) {
  //         let body = { "status": "1" }
  //         this.http.put(environment.baseUrl + '/user/campaignstatus/' + id, body, { observe: 'response' })
  //           .subscribe((response) => {
  //             console.log(response);
  //             this.getRegisterUser();
  //           })
  //       }
  //       // else{
  //       //   Swal.fire("Cancelled", "Your imaginary file is safe :)", "error");
  //       // }
  //     });
  // }

  schoolDelete(id:any){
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
      this.http.delete(environment.baseUrl+'/school/deleteregister/'+id,{observe: 'response'})
    .subscribe((response)=>{
      console.log(response.status);
      if(response.status == 200){
      Swal.fire("Deleted!", "Your data has been deleted.", "success");
      this.getRegisterUser();
      }
      else{
      Swal.fire("Oops!","something went wrong","error");
      }
    })
    }
    // else{
    //   Swal.fire("Cancelled", "Your data is safe :)", "error");
    // }
  });
}


}
