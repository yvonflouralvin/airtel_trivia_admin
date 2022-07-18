import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-view-class',
  templateUrl: './view-class.component.html',
  styleUrls: ['./view-class.component.css']
})
export class ViewClassComponent implements OnInit {

  response: any= [];
  p:any;

  constructor(public http:HttpClient,private dialog: MatDialog) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/user/allclasses')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result'];
      });
  }

  getClass(){
    this.http.get(environment.baseUrl+'/user/allclasses')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result'];
      });
  }

  openDialog(templateRef:any) {
    let dialogRef = this.dialog.open(templateRef, {
     disableClose: true ,
     width: '548px'
   });
  }

  classDelete(id:any){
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
      this.http.delete(environment.baseUrl+'/user/deleteclasses/'+id,{observe: 'response'})
    .subscribe((response)=>{
      console.log(response.status);
      if(response.status == 200){
      Swal.fire("Deleted!", "Your data has been deleted.", "success");
      this.getClass();
      }
      else{
      Swal.fire("Oops!","something went wrong","error");
      }
    })
    }
    else{
      Swal.fire("Cancelled", "Your data is safe :)", "error");
    }
  });
}

}
