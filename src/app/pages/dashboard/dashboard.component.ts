import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js';
import { environment } from 'environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'app/services/auth.service';
import { result } from 'underscore';
import * as _ from 'underscore';
import { Router } from '@angular/router';
import { UserService } from 'app/services/users.service';
import { first } from 'rxjs/operators';
//import { Loader } from '@googlemaps/js-api-loader';

@Component({
  selector: 'dashboard-cmp',
  moduleId: module.id,
  templateUrl: 'dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})

export class DashboardComponent implements OnInit {

  // isLoading: Subject<boolean> = this.loader.isLoading;

  users: any = [];
  studentCount: any = [];
  educatorCount: any = [];
  questionNornmal: any;
  questionLive: any;
  school: any;
  campaigns: any;
  p: any;
  size: any;
  provinces: any;
  campCode: any;
  campaignCode: any;
  CamQuesId: any;
  totalCampQuest: any;
  normalCampQuest: any;
  bonusCampQuest: any;
  CorrectCampQuestPercentage: any;
  InCorrectCampQuestPercentage: any;
  NormalCorrectCampQuestPercentage: any;
  NormalInCorrectCampQuestPercentage: any;
  BonusCorrectCampQuestPercentage: any;
  BonusInCorrectCampQuestPercentage: any;
  schoolRank: any;
  schoolName: any;
  user: any;
  topRankSchool: any;
  schoolData: any;
  bonusPoint: any;

  public canvas: any;
  public ctx;
  public chartColor;
  public chartEmail;
  public chartHours;
  public chartEmailId;
  chartvalue = 0

  colors = [
     '#00FF00','#ef8157','#fcc468','#e3e3e3','#4acccd','#800080','#00008B','#FFC0CB','#0000FF',
    '#808000',
  ];
  

  constructor(private http: HttpClient,private authService: AuthService,private router: Router,private userService: UserService) { }

  ngOnInit() {

    this.totalCampQuest = 0;
    this.CorrectCampQuestPercentage = 0;
    this.InCorrectCampQuestPercentage = 0;
    this.NormalCorrectCampQuestPercentage = 0;
    this.NormalInCorrectCampQuestPercentage = 0;
    this.BonusCorrectCampQuestPercentage = 0;
    this.BonusInCorrectCampQuestPercentage = 0;
    this.normalCampQuest = 'NA';
    this.bonusCampQuest = 'NA';

       this.getAllUsersCount();
       this.getAllStudentsCount();
       this.getAllEducatorsCount();
       this.getAllSchoolCount();
       this.getAllCampaignCount();
       this.getAllProvinceCount();
       this.getAllCampaignCode();
       this.getUserCountById();
       this.getAllSchoolRank();
  }

  getAllUsersCount(){
    this.userService.getAllUsersCount().pipe(first()).subscribe(result => {
      console.log(result);
      this.users = result['data'];
  });
  }

  getAllStudentsCount(){
    this.userService.getAllStudentsCount().pipe(first()).subscribe(result => {
      console.log(result);
      this.studentCount = result['data'];
  });
  }

  getAllEducatorsCount(){
    this.userService.getAllEducatorsCount().pipe(first()).subscribe(result => {
      console.log(result);
      this.educatorCount = result['data'];
  });
  }

  getAllSchoolCount(){
    this.userService.getAllSchoolCount().pipe(first()).subscribe(result => {
    console.log(result);
    this.school = result['data'];
  });
  }

  getAllCampaignCount(){
    this.userService.getAllCampaignCount().pipe(first()).subscribe(result => {
      console.log(result);
      this.campaigns = result['data'];
    });
  }

  getAllProvinceCount(){
    this.userService.getAllProvinceCount().pipe(first()).subscribe(result => {
      console.log(result);
      this.provinces = result['data'];
    });
  }

  getAllCampaignCode(){
    this.userService.getAllCampaignCode().pipe(first()).subscribe(result => {
      console.log(result);
      this.campaignCode = result['data'];
    });
  }

  getUserCountById(){
    this.userService.getUserCountById(this.campaignCode).pipe(first()).subscribe(result => {
      console.log(result);
      this.bonusPoint = result['totalBonusParticipated'];
    });
  }

  getAllSchoolRank(){
    this.userService.getAllSchoolRank().pipe(first()).subscribe(result => {
    console.log(result);
    this.schoolData = result['data'];
    this.schoolRank = _.pluck(result['data'], 'total_points');
    this.topRankSchool = _.pluck(result['data'], 'school');
    this.schoolName = _.pluck(this.topRankSchool, 'schoolname');
    console.log(this.schoolRank);
     //-----------------Pie-Chart Start-----------

     this.canvas = document.getElementById("chartEmail");
     this.ctx = this.canvas.getContext("2d");
     
     this.chartEmail = new Chart(this.ctx, {
       type: 'pie',
       data: {
         labels: this.schoolName,
         datasets: [{
           label: "Emails",
           pointRadius: 0,
           pointHoverRadius: 0,
           backgroundColor: this.colors,
           borderWidth: 0,
           data: this.schoolRank
           // data: [730,260,230,100,70]
         }]
       },
 
       options: {
 
         legend: {
           display: false
         },
 
         pieceLabel: {
           render: 'percentage',
           fontColor: ['white'],
           precision: 2
         },
 
         tooltips: {
           enabled: true
         },
 
         scales: {
           yAxes: [{
 
             ticks: {
               display: false
             },
             gridLines: {
               drawBorder: false,
               zeroLineColor: "transparent",
               color: 'rgba(255,255,255,0.05)'
             }
 
           }],
 
           xAxes: [{
             barPercentage: 1.6,
             gridLines: {
               drawBorder: false,
               color: 'rgba(255,255,255,0.1)',
               zeroLineColor: "transparent"
             },
             ticks: {
               display: false,
             }
           }]
         },
       }
     });
 
     //---------------Pie-Chart End---------------------
    });
  }


  filterChange(e: any) {
    console.log('filter')
    console.log(e.target.value);
    this.campCode = decodeURIComponent(e.target.value);
    
    if(this.campCode == 'Select Campaign'){
      this.ngOnInit();
      this.chartvalue = 0;
    }else{
      this.getCampaignQuestDetails();
      this.chartvalue = 1;
    }
  }

  getAllSchoolRankById(){
    this.userService.getAllSchoolRankById(this.campCode).pipe(first()).subscribe(result => {
      console.log(result);
      this.schoolData = result['data'];
      this.schoolRank = _.pluck(result['data'], 'total_points');
      this.topRankSchool = _.pluck(result['data'], 'school');
      this.schoolName = _.pluck(this.topRankSchool, 'schoolname')
      console.log(this.schoolName);
      this.canvas = document.getElementById("chartEmailId");
      this.ctx = this.canvas.getContext("2d");
      
      this.chartEmailId = new Chart(this.ctx, {
        type: 'pie',
        data: {
          labels: this.schoolName,
          datasets: [{
            label: "Emails",
            pointRadius: 0,
            pointHoverRadius: 0,
            backgroundColor: this.colors,
            borderWidth: 0,
            data: this.schoolRank
            // data: [5,4,0,0,0]
          }]
        },
  
        options: {
  
          legend: {
            display: false
          },
  
          pieceLabel: {
            render: 'percentage',
            fontColor: ['white'],
            precision: 2
          },
  
          tooltips: {
            enabled: true
          },
  
          scales: {
            yAxes: [{
  
              ticks: {
                display: false
              },
              gridLines: {
                drawBorder: false,
                zeroLineColor: "transparent",
                color: 'rgba(255,255,255,0.05)'
              }
  
            }],
  
            xAxes: [{
              barPercentage: 1.6,
              gridLines: {
                drawBorder: false,
                color: 'rgba(255,255,255,0.1)',
                zeroLineColor: "transparent"
              },
              ticks: {
                display: false,
              }
            }]
          },
        }
      });
  });
}

getUserRankById(){
  this.userService.getUserRankById(this.campCode).pipe(first()).subscribe(result => {
  console.log(result);
  this.users = result['totalUsers'];
  this.studentCount = result['totalStudents'];
  this.educatorCount = result['totalEducators'];
  this.bonusPoint = result['totalBonusPartByCampaign'];
  });
}

getTotalCampQueById(){
  this.userService.getTotalCampQueById(this.campCode).pipe(first()).subscribe(result => {
  console.log(result);
  this.totalCampQuest = result['data'];
  this.normalCampQuest = result['data'];
  this.bonusCampQuest = result['dataB'];
  });
}

correctQuePercentageById(){
  this.userService.correctQuePercentageById(this.campCode).pipe(first()).subscribe(result => {
    console.log(result);
    this.CorrectCampQuestPercentage = result['data'][0]['totalcorrectAnswerPercentage'];
    this.InCorrectCampQuestPercentage = result['data'][1]['totalIncorrectAnswerPercentage'];
    this.NormalCorrectCampQuestPercentage = result['data'][2]['totalcorrectNormalAnswerPercentage'];
    this.NormalInCorrectCampQuestPercentage = result['data'][3]['totalIncorrectNormalAnswerPercentage'];
    this.BonusCorrectCampQuestPercentage = result['data'][4]['totalcorrectBonusAnswerPercentage'];
    this.BonusInCorrectCampQuestPercentage = result['data'][5]['totalIncorrectBonusAnswerPercentage'];
    });
}

// incorrectQuePercentageById(){
//   this.userService.incorrectQuePercentageById(this.campCode).pipe(first()).subscribe(result => {
//     console.log(result);
//     this.InCorrectCampQuestPercentage = result['data']
//     });
// }

getSchoolCountById(){
  this.userService.getSchoolCountById(this.campCode).pipe(first()).subscribe(result => {
    console.log(result);
    this.school = result['data'];
    });
}

getProvinceCountById(){
  this.userService.getProvinceCountById(this.campCode).pipe(first()).subscribe(result => {
    console.log(result);
    this.provinces = result['data'];
    });
}

  getCampaignQuestDetails() {

    // this.chartvalue=1;
    this.campaigns = 1;
    this.getUserRankById();
    this.getSchoolCountById();
    this.getProvinceCountById();
    this.getTotalCampQueById();
    this.correctQuePercentageById();
    // this.incorrectQuePercentageById();
    this.getAllSchoolRankById();
  }


}
