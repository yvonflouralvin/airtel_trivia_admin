import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { UserService } from 'app/sidebar/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  constructor(public user: UserService ,private http:HttpClient) {
  //   this.user.getUser().subscribe(data => {
  //     console.log(data);
  //     // const productApiResp = data as ProductApiResp
  //     // this.response=productApiResp.products
  //     // console.log(this.response);
  //  }
  }

  ngOnInit(): void {
    this.http.get(environment.baseUrlUser+'/user/getregister')
      .subscribe((result)=>{
      console.log(result);
      });
  }



}
