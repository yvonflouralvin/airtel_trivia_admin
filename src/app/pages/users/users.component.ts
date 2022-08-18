import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { UserService } from 'app/sidebar/user.service';
// import { UserApiResp } from './UserAPIResp';
import { Pipe, PipeTransform } from '@angular/core';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any; 

  constructor(public user: UserService ,private http:HttpClient) { }

  ngOnInit(): void {

    this.paginationApi(this.p);
    // this.http.get(environment.baseUrl+'/user/getregister?page='+this.p+'&size='+this.itemsPerPage)
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.response = result['data']['result'];
    //   this.totalItems = result['data']['totalItems'];
    //   console.log(this.totalItems);
    //   });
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



}
