import { Component, OnInit } from '@angular/core';
import { environment } from 'environments/environment';
import { HttpClient } from '@angular/common/http';
import { UserService } from 'app/sidebar/user.service';
import { ViewUser } from './view-user';
import { ViewUserApiResp } from './ViewUserApiResp';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'underscore';
import { any, result } from 'underscore';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';
import {Location} from '@angular/common';

@Component({
  selector: 'app-view-user-details',
  templateUrl: './view-user-details.component.html',
  styleUrls: ['./view-user-details.component.css']
})
export class ViewUserDetailsComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any = [];
  responses: any = [];
  user_id:  any = [];
  // data1: any;
  // usersByNum:Array<any> = [];
  user_details: ViewUser[] = [];
  public obj: object =null;
  bonusOptin: any;

  constructor(public user: UserService, private http: HttpClient, private actRoute: ActivatedRoute, private router: Router,private loader: LoaderService,private _location: Location) { }

  ngOnInit(): void {
    // this.user.getParticiapantDetails(this.data1).subscribe(data => {
    //   this.data1 = [];
    //   console.log(data);
    //   this.data1 = data;

    //   console.log(this.data1);
    //   const viewUserApiResp = this.data1 as  ViewUserApiResp;
    //   this.usersByNum = viewUserApiResp.result
    //   console.log(this.usersByNum)
    // })

    this.user_details = this.actRoute.snapshot.params['participant_phone'];
    console.log('====>', this.user_details);

    this.getParticipantDetails();


  }

  getParticipantDetails() {
    let body = { "participant_phone": this.user_details }
    this.http.post(environment.baseUrl + '/admin/participantDetails', body)
      .subscribe((data) => {
        console.log(data);
         this.response = data['result'];
         console.log(this.response.userPoints);
         this.user_id = this.response.id;
        //  this.bonusOptin = this.response.userPoints[''];
        //  console.log(this.bonusOptin);

         this.http.get(environment.baseUrl + '/user/user-points?user_id='+this.user_id)
      .subscribe((data) => {
        console.log(data);
         this.responses = data['UserPoints']['total_points'];
         console.log(this.responses);

      });

        // const viewUserApiResp = data as ViewUserApiResp
        // this.usersByNum = Object.values(viewUserApiResp.result)
        // console.log(this.usersByNum)
      });
  }

  backClicked() {
    this._location.back();
  }

  // getUserPoints() {
  //   this.http.get(environment.baseUrl + '/user/user-points?'+this.user_id)
  //     .subscribe((data) => {
  //       console.log(data);
  //        this.response = data['result'];
  //        console.log(this.response.userPoints);

  //     });
  // }

}
