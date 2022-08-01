import { Component, OnInit, VERSION } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { data } from 'jquery';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';
import { EventListenerFocusTrapInertStrategy } from '@angular/cdk/a11y';

@Component({
  selector: 'app-product-catalog',
  templateUrl: './product-catalog.component.html',
  styleUrls: ['./product-catalog.component.css']
})
export class ProductCatalogComponent implements OnInit {

  name = "Angular " + VERSION.major;
  display: any;
  response: any=[];
  campaign_code!: any
  question: any= [];
  totalque!: any
  attemptque!:any
  activequestion = 0;
  queCounter = 0;
  counter = 1;
  nextCounter!: any
  bonus=0;
  normalQues!: any
  bonusQues!: any

  constructor(private http:HttpClient,private dialog: MatDialog,private actRoute: ActivatedRoute,private router: Router) { }

   quizStart(){
    this.updateStartQuiz();
    
   }

   updateStartQuiz(){
    let body = {"quiz_status": "1"}
    this.http.put(environment.baseUrl+'/user/quizstatus/'+this.campaign_code, body)
      .subscribe((result)=>{
      console.log(result);
    //  this.campaignDetails();
     // this.timer(1);
     this.campaignDetails();


      var headElement =  document.getElementById("headButtons") as HTMLElement;
          headElement.style.display = 'none';
          // var questionElement =  document.getElementById("question") as HTMLElement;
          // questionElement.setAttribute ('style', 'display: block !important;');
          this.timer(10);
        });

       
   }

   timer(minute,type=0) {
    // let minute = 1;
    console.log(type);
   let seconds: number = minute;
    let textSec: any = "0";
    let statSec: number = minute;

    const prefix = minute < 10 ? "0" : "";

    const timer = setInterval((type) => {
      seconds--;
      if (statSec != 0) statSec--;
      else statSec = 29;

      if (statSec < 10) {
        textSec = "0" + statSec;
      } else textSec = statSec;

      this.display = `${prefix}${Math.floor(seconds / 60)}:${textSec}`;

      if (seconds == 0) {
        console.log("finished");
        clearInterval(timer);
        console.log(type);
        if(type==0){
          var resultElement =  document.getElementById("result") as HTMLElement;
          resultElement.style.display = 'block';
        }
        else if(type==1){
          this.showNext();
        }
        else if(type==2){
          this.showBonus();
        }
      }
    }, 1000,type);
  }



  displayResult(){
    this.nextCounter = this.counter++;
    console.log(this.nextCounter);
    this.activequestion = this.question.campaign_answer;
    this.http.get(environment.baseUrl+'/campaign/displayresult/?question_id='+this.question.id)
      .subscribe((result)=>{
      console.log(result);
      var resultElement =  document.getElementById("result") as HTMLElement;
    resultElement.style.display = 'none';
    this.timer(5,1);
    // this.timer(5,2);
      });
    

  }

  nextQue(){
    var nextElement = document.getElementById("next") as HTMLElement;
    nextElement.style.display = 'none';
    this.http.get(environment.baseUrl+'/campaign/nextquestion/?campaign_id='+this.campaign_code +'&campaign_question_id='+this.question.id, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response.body['success']);
      this.activequestion = 0;
      this.campaignDetails();
      this.timer(10);
      });

  }

  showNext(){
    var nextElement = document.getElementById("next") as HTMLElement;
        nextElement.style.display = 'block';
        // var nextElement = document.getElementById("stop") as HTMLElement;
        // nextElement.style.display = 'block';
  }

  showBonus(){
    this.bonus=1;
        // var nextElement = document.getElementById("stop") as HTMLElement;
        // nextElement.style.display = 'block';
  }

  stopCampaign(){
    let body = {"presenter":"2", "campaignId" : this.campaign_code}
    this.http.put(environment.baseUrl+'/campaign/stopCampaign', body)
      .subscribe((result)=>{
      console.log(result);
      //this.router.navigate(['view-poll-question/'+this.campaign_code]);
      //location.reload();
      Swal.fire('Thankyou! Quiz Completed!');
      //this.router.navigate(['view-campaign']);
      this.router.navigateByUrl('/view-poll-question', { skipLocationChange: true }).then(() => {
        this.router.navigate(['view-poll-question/'+this.campaign_code]);
    });
      });
  }

  bonusQue(){
    let body = { "bonusStatus":"1"}
    this.http.post(environment.baseUrl+'/campaign/bonus-status?id='+this.campaign_code, body)
      .subscribe((result)=>{
      console.log(result);
      //this.nextQue();
      this.campaignDetails();
      this.timer(10,2);
      this.showBonus();
      });
  }

  updateBonus(){
    let body = { "bonusStatus":"3"}
    this.http.post(environment.baseUrl+'/campaign/bonus-status?id='+this.campaign_code, body)
      .subscribe((result)=>{
        this.activequestion = 0;
        this.campaignDetails();
        this.timer(10);
      });
  }

  

  ngOnInit(): void {
    this.campaign_code = this.actRoute.snapshot.params['id'];
    console.log(this.campaign_code);

    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.campaign_code)
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      this.question = result['totalCount']['campaignsQuestions'];
      this.totalque = result['totalCount']['campaignsQuestions'].length;
      this.normalQues = result['totalCount']['no_of_normal_question'];
      this.bonusQues = result['totalCount']['no_of_bonus_question'];
      });
  }

  campaignDetails(){
    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.campaign_code)
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      this.question = _.findWhere(result['totalCount']['campaignsQuestions'], {campaign_status: "1"});
      let attemptedQuestion = _.where(result['totalCount']['campaignsQuestions'], {campaign_status: "2"});
      console.log(this.question);
      console.log(attemptedQuestion);
      this.queCounter = attemptedQuestion.length;
      console.log(this.queCounter);
      // = result['totalCount']['campaignsQuestions'];
      this.totalque = result['totalCount']['campaignsQuestions'].length;
      this.normalQues = result['totalCount']['no_of_normal_question'];
      this.bonusQues = result['totalCount']['no_of_bonus_question'];
      });
  }

  updatePresenter(){
    let body = {"presenter":"1"}
    this.http.put(environment.baseUrl+'/user/presenterstatus/'+this.campaign_code, body)
      .subscribe((result)=>{
      console.log(result);
      this.campaignDetails();
      });
  }

}
