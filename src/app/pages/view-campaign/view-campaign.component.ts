import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-view-campaign',
  templateUrl: './view-campaign.component.html',
  styleUrls: ['./view-campaign.component.css']
})
export class ViewCampaignComponent implements OnInit {

  response: any=[];

  constructor(private http:HttpClient,private dialog: MatDialog) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/user/getcampaign')
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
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
       window.location.reload();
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
