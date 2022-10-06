import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import {Location} from '@angular/common';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';

@Component({
  selector: 'app-view-province',
  templateUrl: './view-province.component.html',
  styleUrls: ['./view-province.component.css']
})
export class ViewProvinceComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  filterValue: any;

  constructor(public http:HttpClient,private dialog: MatDialog,private actRoute: ActivatedRoute,private router: Router,private _location: Location, private loader: LoaderService) { }

  ngOnInit(): void {

    // this.actRoute.queryParams.subscribe(param => {
    //   console.log(param.page);
   
    //   this.paginationApi(param.page);
    //    });

    this.paginationApi(this.p);
    // this.http.get(environment.baseUrl+'/province/getAllProvince')
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.response = result['result'];
    //   });
  }

  paginationApi(page:any){
    let pages = page-1;
    this.http.get(environment.baseUrl+'/province/getAllProvince?page='+pages+'&size='+this.itemsPerPage)
      .subscribe((result)=>{
      console.log(result);
      this.router.navigate(['view-province'], { queryParams: { page: page }, queryParamsHandling: 'merge' });
      this.response = result['data']['result'];
      this.totalItems = result['data']['totalItems'];
      console.log(this.totalItems);
      });
  }

  search(e: any){
    console.log(e.target.value);
    this.filterValue = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl+'/search-province?searchValue='+this.filterValue)
    .subscribe((result)=>{
      console.log(result);
      this.response = result;
      // this.totalItems = result['data'];
    });
  }

  getProvince(){
    this.http.get(environment.baseUrl+'/province/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['data']['result'];
      });
  }

  provinceDelete(id:any){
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
      this.http.delete(environment.baseUrl+'/province/deleteProvinceById?provinceId='+id,{observe: 'response'})
    .subscribe((response)=>{
      console.log(response.status);
      if(response.status == 200){
      Swal.fire("Deleted!", "Your data has been deleted.", "success");
      //this.getProvince();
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
