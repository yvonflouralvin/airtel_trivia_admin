import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import {Location} from '@angular/common';
import * as _ from 'underscore';

@Component({
  selector: 'app-bonus-optin-users',
  templateUrl: './bonus-optin-users.component.html',
  styleUrls: ['./bonus-optin-users.component.css']
})
export class BonusOptinUsersComponent implements OnInit {

  camp_id: any;
  response: any;
  createdAt: any;
  date: any;
  campName: any;

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {this.camp_id = this.actRoute.snapshot.params['id'];
  console.log('====>',this.camp_id);

  this.http.get(environment.baseUrl+'/campaign/bonus-optin?campaign_id='+this.camp_id)
  .subscribe((result)=>{
  console.log(result);
  this.response = result['result'];
  this.campName = this.response[0]['campaign']['campaign_code'];
  console.log(this.campName);
  this.date = new Date();
  });
}

backClicked() {
  this._location.back();
}

}
