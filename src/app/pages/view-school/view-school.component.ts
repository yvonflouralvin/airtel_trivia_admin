import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-view-school',
  templateUrl: './view-school.component.html',
  styleUrls: ['./view-school.component.css']
})
export class ViewSchoolComponent implements OnInit {

  response: any= [];

  constructor(private http:HttpClient,private dialog: MatDialog) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/school/getregister')
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      });
  }

  SchoolDelete(id:any){
    //console.log(id);
    this.http.delete(environment.baseUrl+'/school/deleteregister/'+id,{observe: 'response'})
    .subscribe((response)=>{
      //console.log(result);
      if(response.status==200){
      window.location.reload();
      }
      else{
      Swal.fire('something went wrong');
      }
    })
  }

  openDialog(templateRef:any) {
    let dialogRef = this.dialog.open(templateRef, {
     disableClose: true ,
     width: '548px'
   });
  }

  schoolDelete(){
   Swal.fire({
    title: "Are you sure?",
    text: "You will not be able to recover this data!",
    type: "danger",
    showCancelButton: true,
    confirmButtonClass: "btn-danger",
    confirmButtonText: "Yes, delete it!",
    closeOnConfirm: false
  }).then(
  function(){
    Swal.fire("Deleted!", "Your imaginary file has been deleted.", "success");
  });
}


}
