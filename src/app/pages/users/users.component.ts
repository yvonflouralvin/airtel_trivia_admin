import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
// import { UserApiResp } from './UserAPIResp';
import { Pipe, PipeTransform } from '@angular/core';
import { first } from 'rxjs/operators';
import { UserService } from 'app/services/users.service';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  searchText: string;
  
  constructor(public userService: UserService ,private http:HttpClient,private loader: LoaderService) { }

  ngOnInit(): void {

    this.paginationApi(this.p);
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
