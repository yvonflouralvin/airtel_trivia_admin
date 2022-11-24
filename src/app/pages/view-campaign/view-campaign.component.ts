import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { environment } from 'environments/environment';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { data, param } from 'jquery';
import * as _ from 'underscore';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { LoaderService } from 'app/services/loader.service';
import { Observable, Subject } from 'rxjs';
import { SocketService } from 'app/services/socket.service';

@Component({
  selector: 'app-view-campaign',
  templateUrl: './view-campaign.component.html',
  styleUrls: ['./view-campaign.component.css']
})
export class ViewCampaignComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any = [];
  responses: any = [];
  cat1: any;
  cat2: any;
  catType: any;
  campaignStatus!: any
  p: number = 1;
  itemsPerPage = 10;
  totalItems: any;
  selectedPage!: any
  checked = false;

  //category-type-pagination
  pp: number = 1;
  itemsPerPages = 10;
  totalItemss: any;
  filterValue: any;
  campId: any;

  //loader 

  // show = false;
  // fullScreen = true;
  // template = ``

  constructor(private http: HttpClient, private dialog: MatDialog, private actRoute: ActivatedRoute, private router: Router, private _location: Location, private loader: LoaderService,private SocketService: SocketService) {

    //   this.actRoute.queryParams.subscribe(param => {
    //     console.log(param.page);

    //  this.paginationApi(param.page);
    //  this.paginationApifilter(param.page);
    //   });
  }

  ngOnInit(): void {

    this.paginationApi(this.p);

    // this.show = true;
    // this.fullScreen = true;
    // this.template = ``
    // setTimeout(() => {
    //     this.show = false
    // }, 5000);

    // this.http.get(environment.baseUrl+'/user/getcampaign')
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.response = result['result'];
    //   });
  }


  paginationApi(page: any) {
    let pages = page - 1;
    this.selectedPage = pages;
    this.http.get(environment.baseUrl + '/campaign/category-type?catType=All&page=' + this.selectedPage + '&size=' + this.itemsPerPage)
      .subscribe((result) => {
        console.log(result);
        //this.router.navigate(['view-campaign/'+page]);
        this.response = result['result']['result'];
        this.totalItems = result['result']['totalItems'];
        console.log(this.totalItems);

        this.router.navigate(['view-campaign'], { queryParams: { page: page }, queryParamsHandling: 'merge' });
      });
  }

  getAllCamp() {
    this.http.get(environment.baseUrl + '/campaign/category-type?catType=All')
      .subscribe((result) => {
        console.log(result);
        this.response = result['result']['result'];
        this.totalItems = result['result']['totalItems'];
        console.log(this.totalItems);
      });
  }

  paginationApifilter(page: any) {
    let pages = page - 1;
    this.http.get(environment.baseUrl + '/campaign/category-type?catType=' + this.catType + '&page=' + pages + '&size=' + this.itemsPerPage)
      .subscribe((result) => {
        console.log(result);
        //this.router.navigate(['view-campaign/'+page]);
        this.responses = result['result']['result'];
        this.totalItemss = result['result']['totalItems'];
        console.log(this.totalItemss);
        this.router.navigate(['view-campaign'], { queryParams: { page: page }, queryParamsHandling: 'merge' });
      });
  }


  filterChange(e: any) {
    console.log('filter')
    console.log(e.target.value);
    this.catType = decodeURIComponent(e.target.value);
    this.paginationApifilter(this.pp);

  }

  statusOne(id: any) {
    // let body = {"campaign_status":"0"}
    // this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
    //   .subscribe((response)=>{
    //   console.log(response);
    //   this.getAllCamp();
    //   });

    Swal.fire({
      title: "Are you sure?",
      text: "You want to Deactivate Campaign!",
      type: "danger",
      showCancelButton: true,
      confirmButtonClass: "btn-danger",
      confirmButtonText: "Yes!",
      closeOnConfirm: false
    }).then(
      (isConfirm) => {
        if (isConfirm.value) {
          let body = { "campaign_status": "2" }
          this.http.put(environment.baseUrl + '/user/campaignstatus/' + id, body, { observe: 'response' })
            .subscribe((response) => {
              console.log(response);
              this.getAllCamp();
            })
        }
        // else{
        //   Swal.fire("Cancelled", "Your imaginary file is safe :)", "error");
        // }
      });

  }

  statusZero(id: any) {
    let body = {"campaign_status":"1"}
    this.http.put(environment.baseUrl+'/user/campaignstatus/'+id, body, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      Swal.fire(response.body['message']);
      this.getAllCamp();
      });
    // Swal.fire({
    //   title: "Are you sure?",
    //   text: "You want to Activate New Campaign and Stop Your Previous Campaign!",
    //   type: "danger",
    //   showCancelButton: true,
    //   confirmButtonClass: "btn-danger",
    //   confirmButtonText: "Yes!",
    //   closeOnConfirm: false
    // }).then(
    //   (isConfirm) => {
    //     if (isConfirm.value) {
    //       let body = { "campaign_status": "1" }
    //       this.http.put(environment.baseUrl + '/user/campaignstatus/' + id, body, { observe: 'response' })
    //         .subscribe((response) => {
    //           console.log(response);
    //           Swal.fire(response.body['message']);
    //           this.getAllCamp();
    //         })
    //     }
    //   });
  }

  reset(id: any) {
    let body = { "campId": id }
    this.http.post(environment.baseUrl + '/reset/campaign', body, { observe: 'response' })
      .subscribe((response) => {
        console.log(response);
        this.getAllCamp();
      });
  }

  // stop(id: any) {
  //   let body = { "campId": id }
  //   this.http.post(environment.baseUrl + '/stop/campaign', body, { observe: 'response' })
  //     .subscribe((response) => {
  //       console.log(response);
  //       this.getAllCamp();
  //     });
  // }

  stop(id: any) {

    const payload = {
      campId: id,
    }
    this.SocketService.stopAnyCampaign(id);
    this.getAllCamp();

  }

  duplicateCampaign(id: any) {
    this.checked = true;
    this.http.get(environment.baseUrl + '/campaign/duplicatecampaign/' + id, { observe: 'response' })
      .subscribe((response) => {
        console.log(response);
        this.checked=false;
        this.getAllCamp();
      });
  }

  // view(id: any){
  //   this.campaignStatus = _.pluck(this.response, 'campaign_status');
  //   console.log(this.campaignStatus);
  // }

  search(e: any){
    console.log(e.target.value);
    this.filterValue = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl+'/search-campaigns?searchValue='+this.filterValue)
    .subscribe((result)=>{
      console.log(result);
      this.response = result;
    });
  }

  campaignDelete(id: any) {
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
          this.http.delete(environment.baseUrl + '/user/deletecampaigns/' + id, { observe: 'response' })
            .subscribe((response) => {
              console.log(response.status);
              if (response.status == 200) {
                Swal.fire("Deleted!", "Your file has been deleted.", "success");
                this.paginationApi(this.p);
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

}
