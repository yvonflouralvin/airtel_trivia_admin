import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';

@Component({
  selector: 'app-view-commune',
  templateUrl: './view-commune.component.html',
  styleUrls: ['./view-commune.component.css']
})
export class ViewCommuneComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  filterValue: any;

  constructor(public http:HttpClient,private dialog: MatDialog, private loader: LoaderService) { }

  ngOnInit(): void {

    this.paginationApi(this.p);

    // this.http.get(environment.baseUrl+'/commune/getAllCommune')
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.response = result['result'];
    //   });
  }

  paginationApi(page:any){
    let pages = page-1;
    this.http.get(environment.baseUrl+'/commune/getAllCommune?page='+pages+'&size='+this.itemsPerPage)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['data']['result'];
      this.totalItems = result['data']['totalItems'];
      console.log(this.totalItems);
      });
  }

  getCommune(){
    this.http.get(environment.baseUrl+'/commune/getAllCommune')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['data']['result'];
      });
  }

  search(e: any){
    console.log(e.target.value);
    this.filterValue = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl+'/search-commune?searchValue='+this.filterValue)
    .subscribe((result)=>{
      console.log(result);
      this.response = result;
      // this.totalItems = result['data'];
    });
  }

  openDialog(templateRef:any) {
    let dialogRef = this.dialog.open(templateRef, {
     disableClose: true ,
     width: '548px'
   });
  }

  communeDelete(id:any){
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
      this.http.delete(environment.baseUrl+'/commune/deleteCommuneById?communeId='+id,{observe: 'response'})
    .subscribe((response)=>{
      console.log(response.status);
      if(response.status == 200){
      Swal.fire("Deleted!", "Your data has been deleted.", "success");
      //this.getCommune();
      this.paginationApi(this.p);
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
