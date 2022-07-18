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
  p:any;

  constructor(public user: UserService ,private http:HttpClient) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/user/getregister')
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result'];
      });
  }



}
