import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { UserService } from 'app/sidebar/user.service';
import { UserApiResp } from './UserAPIResp';
import { Pipe, PipeTransform } from '@angular/core';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  response: any= [];
  

  constructor(public user: UserService ,private http:HttpClient) {
  //   this.user.getUser().subscribe(data => {
  //     console.log(data);
  //     // const productApiResp = data as ProductApiResp
  //     // this.response=productApiResp.products
  //     // console.log(this.response);
  //  }
  }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/user/getregister')
      .subscribe((result)=>{
      console.log(result);
      //this.response = JSON.stringify(result);
      this.response = result;
      //console.log(this.response);
      // const userApiResp = result as UserApiResp
      // this.response=userApiResp.data
      // console.log(this.response);
      });
  }



}
