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
  selector: 'app-special-campaign',
  templateUrl: './special-campaign.component.html',
  styleUrls: ['./special-campaign.component.css']
})
export class SpecialCampaignComponent<D> implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;
  private _destroyed = new Subject<void>();

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  searchText: string;
  filterValue: any;
  
  constructor(public userService: UserService ,private http:HttpClient,private loader: LoaderService,
    ) {
     }

  ngOnInit(): void {
    this.paginationApi(this.p);
  }

  paginationApi(page:any){
    let pages = page-1;
    let body = {}
    this.http.get(environment.baseUrl+'/fetchAll/special-questions?page='+pages+'&size='+this.itemsPerPage)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result']['result'];
      this.totalItems = result['result']['totalItems'];
      console.log("totalItems",this.totalItems);
      });
  }

  // search(e: any){
  //   console.log(e.target.value);
  //   this.filterValue = decodeURIComponent(e.target.value);
  //   this.http.get(environment.baseUrl+'/search-users?searchValue='+this.filterValue)
  //   .subscribe((result)=>{
  //     console.log(result);
  //     this.response = result;
  //     // this.totalItems = result['data'];
  //   });
  // }

}
