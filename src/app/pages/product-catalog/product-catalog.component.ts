import { Component, OnInit, VERSION } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { data } from 'jquery';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';
import { EventListenerFocusTrapInertStrategy } from '@angular/cdk/a11y';
import { SocketService } from 'app/services/socket.service';  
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
  leaderboard=0;
  bonusScreen=0;
  // presenter!: any
  normalQues!: any
  bonusQues!: any
  leaderboardmulfive=0;
  queCounterfive = 0;

  constructor(private http:HttpClient,private dialog: MatDialog,private actRoute: ActivatedRoute,private router: Router,private SocketService:SocketService) { }

   quizStart(){
    this.updateStartQuiz();
    
   }

   updateStartQuiz(){

    const payload = {
      campaign_code:this.campaign_code,
      quiz_status: "1"
    }

    this.SocketService.quizStart('1',this.campaign_code);
    this.SocketService.quizStartData().subscribe((result: any) => {
      console.log('======quizStartData======',result);
      this.campaignDetails();
      var headElement =  document.getElementById("headButtons") as HTMLElement;
          headElement.style.display = 'none';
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
        else if(type==3){
          this.showBonusScreen();
        }
      }
    }, 1000,type);
  }



  displayResult(){
    this.nextCounter = this.counter++;
    console.log(this.nextCounter);
    this.activequestion = this.question.campaign_answer;
    const payload = {
      question:this.question.id,
    }
    this.SocketService.displayResult(this.question.id);
    this.SocketService.displayResultData().subscribe((result: any) => {
      console.log('======displayResultData======',result);
    //   var resultElement =  document.getElementById("result") as HTMLElement;
    // resultElement.style.display = 'none';
    // this.timer(5,1);
      });
      var resultElement =  document.getElementById("result") as HTMLElement;
      resultElement.style.display = 'none';
      this.timer(5,1);

  }

 showLeaderboard(data){
  if(data){
    this.leaderboard =1;
    this.SocketService.generateLeaderboard(this.campaign_code);
  }else{
    this.leaderboard =1;
    this.SocketService.showLeaderboard();
    this.timer(10,3);

  }
 
  }

  showLeaderboardfive(){
    this.SocketService.showLeaderboard();
    this.timer(10,1);
    this.leaderboardmulfive=1;
  }

  nextQue(){
    this.leaderboardmulfive=0;
    var nextElement = document.getElementById("next") as HTMLElement;
    nextElement.style.display = 'none';
    const payload = {
      campaign_code:this.campaign_code,
      question:this.question.id
    }
    this.SocketService.nextQuestion(this.campaign_code,this.question.id);
    this.SocketService.nextQuestionData().subscribe((result: any) => {
      console.log('======nextQuestion======',result);
      this.activequestion = 0;
      this.campaignDetails();
      this.timer(10);
      });

  }

  showNext(){
    var nextElement = document.getElementById("next") as HTMLElement;
        nextElement.style.display = 'block';
  }

  showBonus(){
    this.bonus=1;
  }

  stopCampaign(){
    const payload = {
      campaign_code:this.campaign_code,
      presenter: "2"
    }

    this.SocketService.stopCampaign('2',this.campaign_code);
    this.SocketService.stopCampaignData().subscribe((result: any) => {
      console.log('======stopCampaignData======',result);
      
      Swal.fire('Thankyou! Quiz Completed!');

      this.router.navigateByUrl('/view-poll-question', { skipLocationChange: true }).then(() => {
        this.router.navigate(['view-poll-question/'+this.campaign_code]);
    });
      });
  }

  showBonusScreen(){
    this.bonusScreen = 1;
  }

  bonusQue(){
    const payload = {
      campaign_code:this.campaign_code,
      bonusStatus: "1"
    }

    this.SocketService.bonusStatus('1',this.campaign_code);
    this.SocketService.bonusStatusData().subscribe((result: any) => {
      console.log('======bonusStatusData======',result);

      this.campaignDetails();
      this.timer(10);
      this.showBonus();
      });
  }

  updateBonus(){
    console.log('comg on bonus');
    const payload = {
      campaign_code:this.campaign_code,
      bonusStatus: "3"
    }

    console.log('comg on bonus 1');
    this.SocketService.bonusStatus('3',this.campaign_code);
    console.log('comg on bonus 2');
     console.log('comg on bonus 3');
     this.leaderboard=3;
     this.activequestion = 0;
      this.nextQue();
     
  }

  

  ngOnInit(): void {
    this.SocketService.makeConnection();
    
    this.SocketService.onConnection().subscribe((_data) => {
      console.log('===========socket connection established============',_data)
    })

    this.campaign_code = this.actRoute.snapshot.params['id'];
    console.log(this.campaign_code);

    const payload = {
      campaign_code:this.campaign_code
    }

    this.SocketService.campaign(this.campaign_code );
    this.SocketService.campaignData().subscribe((result: any) => {
      console.log('======campaignData======',result)
      this.response = result['data'];
      this.question = result['data']['campaignsQuestions'];
      this.totalque = result['data']['campaignsQuestions'].length;
      this.normalQues = result['data']['no_of_normal_question'];
      this.bonusQues = result['data']['no_of_bonus_question'];
      console.log(this.totalque);
    },(error) =>{
      console.log('======campaignData error======',error)
    })

  }

  campaignDetails(){

    const payload = {
      campaign_code:this.campaign_code
    }

    this.SocketService.campaign(this.campaign_code );
    this.SocketService.campaignData().subscribe((result: any) => {
      console.log('======campaignData======',result)
      this.response = result['data'];
      this.question = _.findWhere(result['data']['campaignsQuestions'], {campaign_status: "1"});
      let attemptedQuestion = _.where(result['data']['campaignsQuestions'], {campaign_status: "2"});
      // console.log(this.question);
      // console.log(attemptedQuestion);
      this.queCounter = attemptedQuestion.length;
      console.log(this.queCounter);
      this.totalque = result['data']['campaignsQuestions'].length;
      this.normalQues = result['data']['no_of_normal_question'];
      this.bonusQues = result['data']['no_of_bonus_question'];
      console.log(this.totalque);
    },(error) =>{
      console.log('======campaignData error======',error)
    })
  }

  updatePresenter(){

    const payload = {
      campaign_code:this.campaign_code,
      presenter: "1"
    }

    this.SocketService.presenterStatus('1',this.campaign_code);
    this.SocketService.presenterStatusData().subscribe((result: any) => {
      console.log('======presenterStatusData======',result);
      this.campaignDetails();
    })
  }

  // ngOnDestroy() {
  //   this.SocketService.unsubscribe();
  // }

}
