import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
// import { UserApiResp } from './UserAPIResp';
import { Pipe, PipeTransform } from '@angular/core';
import { first } from 'rxjs/operators';
import { UserService } from 'app/services/users.service';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-inactive-users',
  templateUrl: '../users/users.component.html',
  styleUrls: ['../users/users.component.css']
})
export class InactiveUsersComponent implements OnInit {
  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  searchText: string;
  filterValue: any;
  
  constructor(public userService: UserService ,private http:HttpClient,private loader: LoaderService) { }

  ngOnInit(): void {
    this.paginationApi(this.p);
  }

  paginationApi(page:any){
    let pages = page-1;
    this.http.get(environment.baseUrl+'/user/getregister?status=0&page='+pages+'&size='+this.itemsPerPage)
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
    this.http.get(environment.baseUrl+'/search-users?searchValue='+this.filterValue)
    .subscribe((result)=>{
      console.log(result);
      this.response = result;
      // this.totalItems = result['data'];
    });
  }

  export(){
    this.http.get(environment.baseUrl+'/files/export_user')
    .subscribe((result)=>{
      console.log(result);
      this.response = result;
      // this.totalItems = result['data'];
    });
  }

  statusOne(id: any) {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to Deactivate User!",
      type: "danger",
      showCancelButton: true,
      confirmButtonClass: "btn-danger",
      confirmButtonText: "Yes!",
      closeOnConfirm: false
    }).then(
      (isConfirm) => {
        if (isConfirm.value) {
          let body = { "userId":id,"userStatus": "0" }
          this.http.put(environment.baseUrl + '/user/statusActive', body, { observe: 'response' })
            .subscribe((response) => {
              console.log(response);
              this.paginationApi(this.p);
            })
        }
      });

  }

  statusZero(id: any) {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to Activate User!",
      type: "danger",
      showCancelButton: true,
      confirmButtonClass: "btn-danger",
      confirmButtonText: "Yes!",
      closeOnConfirm: false
    }).then(
      (isConfirm) => {
        if (isConfirm.value) {
          let body = {"userId":id,"userStatus": "1" }
          this.http.put(environment.baseUrl + '/user/statusActive', body, { observe: 'response' })
            .subscribe((response) => {
              console.log(response);
              this.paginationApi(this.p);
            })
        }
      });
  }

}
