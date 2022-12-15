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
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  static paginationApi() {
    throw new Error('Method not implemented.');
  }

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
    // this.search(this.p);
    // this.getUsersData({ page: this.p});

  }

  paginationApi(page:any){
    let pages = page-1;
    this.http.get(environment.baseUrl+'/user/getregister?page='+pages+'&size='+this.itemsPerPage)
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
              // this.paginationApi(this.p);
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
              // this.paginationApi(this.p);
            })
        }
      });
  }

  deleteUser(id: any) {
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
        if (isConfirm.value) {
          this.http.delete(environment.baseUrl + '/user/deleteUser?id=' + id, { observe: 'response' })
            .subscribe((response) => {
              console.log(response.status);
              if (response.status == 200) {
                Swal.fire("Deleted!", "Your file has been deleted.", "success");
                // this.paginationApi(this.p);
                //  this._location.back();
              }
              else {
                Swal.fire("Oops!", "something went wrong", "error");
              }
            })
        }
        //  else{
        //    Swal.fire("Cancelled", "Your file is safe :)", "error");
        //  }
      });
  }

  // paginationApi(event: any){
  //   console.log(event);
  //   const request = {};
  //       request['page'] = event;
  //       request['size'] = this.itemsPerPage;
  //       this.getUsersData(request);
  // }

  // getUsersData(request){
  //   console.log(request);
  //   this.userService.getUsersData(request).pipe(first()).subscribe(result => {
  //     console.log(result);
  //     this.response = result['data']['result'];
  //     this.totalItems = result['data']['totalItems'];
  //     console.log(this.totalItems);
  //   });
  // }


}
