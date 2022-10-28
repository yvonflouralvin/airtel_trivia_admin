import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import {Location} from '@angular/common';
import * as _ from 'underscore';

@Component({
  selector: 'app-report-by-question',
  templateUrl: './report-by-question.component.html',
  styleUrls: ['./report-by-question.component.css']
})
export class ReportByQuestionComponent implements OnInit {

  camp_id: any;
  ques_id: any;
  response: any;
  campaignDetail: any;
  campaignDetails: any;
  userDetail: any;
  question: any;
  questions: any;
  commonDetail: any;
  counter: any
  date: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {
    this.camp_id = this.actRoute.snapshot.params['camp_id'];
    console.log('====>',this.camp_id);

    this.ques_id = this.actRoute.snapshot.params['ques_id'];
    console.log('====>',this.ques_id);

    this.counter = this.actRoute.snapshot.params['counter'];
    console.log('====>',this.counter);

    this.http.get(environment.baseUrl+'/report/perQuest?campaignId='+this.camp_id +'&questId='+this.ques_id)
    .subscribe((result)=>{
    console.log(result);
    this.response = result['result'];
    this.commonDetail = result['result'][0];
    this.campaignDetail = _.pluck(result['result'], 'quizOnCampaign');
    this.campaignDetails = this.campaignDetail[0];
    this.question = _.pluck(this.campaignDetail, 'quizOnCampaignQuest');
    this.questions = this.question[0];
    this.userDetail = _.pluck(result['result'], 'quizUser');
    console.log(this.question);
    this.date = new Date();
    // this.question = result['totalCount']['campaignsQuestions'];
    // this.totalque = result['totalCount']['campaignsQuestions'].length;
    });
  }

  backClicked() {
    this._location.back();
  }

}
