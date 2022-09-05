import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js';
import { environment } from 'environments/environment';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'app/auth.service';
import { result } from 'underscore';
//import { Loader } from '@googlemaps/js-api-loader';

@Component({
  selector: 'dashboard-cmp',
  moduleId: module.id,
  templateUrl: 'dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})

export class DashboardComponent implements OnInit {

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
  CorrectCampQuestPercentage: any;
  InCorrectCampQuestPercentage: any;

  // googlemaps
  // private map: google.maps.Map

  public canvas: any;
  public ctx;
  public chartColor;
  public chartEmail;
  public chartHours;

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get(environment.baseUrlD + '/user/getAllUserCount')
      .subscribe((result) => {
        console.log(result);
        this.users = result['data'];
      });

    this.http.get(environment.baseUrlD + '/user/getStudentUserCount')
      .subscribe((result) => {
        console.log(result);
        this.studentCount = result['data'];
      })

    this.http.get(environment.baseUrlD + '/user/getEducatorUserCount2')
      .subscribe((result) => {
        console.log(result);
        this.educatorCount = result['data'];
      })

    this.http.get(environment.baseUrl + '/user/allquestion')
      .subscribe((result) => {
        console.log(result);
        this.questionNornmal = result['data']['totalItems'];
      });

    this.http.get(environment.baseUrl + '/campaign/allquestion')
      .subscribe((result) => {
        console.log(result);
        this.questionLive = result['result']['totalItems'];
      });

    // let body = { "provinceId": [], "districtId": [], "communeId": [] }
    this.http.get(environment.baseUrlD + '/school/schoolCount')
      .subscribe((result) => {
        console.log(result);
        this.school = result['data'];
      });

    this.http.get(environment.baseUrlD + '/campaigns/allCount')
      .subscribe((result) => {
        console.log(result);
        this.campaigns = result['data'];
      })

    this.http.get(environment.baseUrlD + '/province/allCount')
      .subscribe((result) => {
        console.log(result);
        this.provinces = result['data'];
      })

    this.http.get(environment.baseUrlD + '/campaigns/campaign-code')
      .subscribe((result) => {
        console.log(result);
        this.campaignCode = result['data'];
        // console.log(this.campaignCode.campaign_code)
      })


    // this.chartColor = "#FFFFFF";

    // this.canvas = document.getElementById("chartHours");
    // this.ctx = this.canvas.getContext("2d");

    // this.chartHours = new Chart(this.ctx, {
    //   type: 'line',

    //   data: {
    //     labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    //     datasets: [{
    //       borderColor: "#6bd098",
    //       backgroundColor: "#6bd098",
    //       pointRadius: 0,
    //       pointHoverRadius: 0,
    //       borderWidth: 3,
    //       data: [300, 310, 316, 322, 330, 326, 333, 345, 338, 354]
    //     },
    //     {
    //       borderColor: "#f17e5d",
    //       backgroundColor: "#f17e5d",
    //       pointRadius: 0,
    //       pointHoverRadius: 0,
    //       borderWidth: 3,
    //       data: [320, 340, 365, 360, 370, 385, 390, 384, 408, 420]
    //     },
    //     {
    //       borderColor: "#fcc468",
    //       backgroundColor: "#fcc468",
    //       pointRadius: 0,
    //       pointHoverRadius: 0,
    //       borderWidth: 3,
    //       data: [370, 394, 415, 409, 425, 445, 460, 450, 478, 484]
    //     }
    //     ]
    //   },
    //   options: {
    //     legend: {
    //       display: false
    //     },

    //     tooltips: {
    //       enabled: false
    //     },

    //     scales: {
    //       yAxes: [{

    //         ticks: {
    //           fontColor: "#9f9f9f",
    //           beginAtZero: false,
    //           maxTicksLimit: 5,
    //           //padding: 20
    //         },
    //         gridLines: {
    //           drawBorder: false,
    //           zeroLineColor: "#ccc",
    //           color: 'rgba(255,255,255,0.05)'
    //         }

    //       }],

    //       xAxes: [{
    //         barPercentage: 1.6,
    //         gridLines: {
    //           drawBorder: false,
    //           color: 'rgba(255,255,255,0.1)',
    //           zeroLineColor: "transparent",
    //           display: false,
    //         },
    //         ticks: {
    //           padding: 20,
    //           fontColor: "#9f9f9f"
    //         }
    //       }]
    //     },
    //   }
    // });


    // this.canvas = document.getElementById("chartEmail");
    // this.ctx = this.canvas.getContext("2d");
    // this.chartEmail = new Chart(this.ctx, {
    //   type: 'pie',
    //   data: {
    //     labels: [1, 2, 3],
    //     datasets: [{
    //       label: "Emails",
    //       pointRadius: 0,
    //       pointHoverRadius: 0,
    //       backgroundColor: [
    //         '#e3e3e3',
    //         '#4acccd',
    //         '#fcc468',
    //         '#ef8157'
    //       ],
    //       borderWidth: 0,
    //       data: [342, 480, 530, 120]
    //     }]
    //   },

    //   options: {

    //     legend: {
    //       display: false
    //     },

    //     pieceLabel: {
    //       render: 'percentage',
    //       fontColor: ['white'],
    //       precision: 2
    //     },

    //     tooltips: {
    //       enabled: false
    //     },

    //     scales: {
    //       yAxes: [{

    //         ticks: {
    //           display: false
    //         },
    //         gridLines: {
    //           drawBorder: false,
    //           zeroLineColor: "transparent",
    //           color: 'rgba(255,255,255,0.05)'
    //         }

    //       }],

    //       xAxes: [{
    //         barPercentage: 1.6,
    //         gridLines: {
    //           drawBorder: false,
    //           color: 'rgba(255,255,255,0.1)',
    //           zeroLineColor: "transparent"
    //         },
    //         ticks: {
    //           display: false,
    //         }
    //       }]
    //     },
    //   }
    // });

    // var speedCanvas = document.getElementById("speedChart");

    // var dataFirst = {
    //   data: [0, 19, 15, 20, 30, 40, 40, 50, 25, 30, 50, 70],
    //   fill: false,
    //   borderColor: '#fbc658',
    //   backgroundColor: 'transparent',
    //   pointBorderColor: '#fbc658',
    //   pointRadius: 4,
    //   pointHoverRadius: 4,
    //   pointBorderWidth: 8,
    // };

    // var dataSecond = {
    //   data: [0, 5, 10, 12, 20, 27, 30, 34, 42, 45, 55, 63],
    //   fill: false,
    //   borderColor: '#51CACF',
    //   backgroundColor: 'transparent',
    //   pointBorderColor: '#51CACF',
    //   pointRadius: 4,
    //   pointHoverRadius: 4,
    //   pointBorderWidth: 8
    // };

    // var speedData = {
    //   labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    //   datasets: [dataFirst, dataSecond]
    // };

    // var chartOptions = {
    //   legend: {
    //     display: false,
    //     position: 'top'
    //   }
    // };

    // var lineChart = new Chart(speedCanvas, {
    //   type: 'line',
    //   hover: false,
    //   data: speedData,
    //   options: chartOptions
    // });
  }

  filterChange(e: any) {
    console.log('filter')
    console.log(e.target.value);
    this.campCode = decodeURIComponent(e.target.value);
    this.getCampaignQuestDetails();
  }

  getCampaignQuestDetails() {
    // console.log(this.campCode);
    this.http.get(environment.baseUrlD + '/campQuest/byId?CamQuesId=' + this.campCode)
      .subscribe((result) => {
        console.log(result);
        this.totalCampQuest = result['data']
      })

    this.http.get(environment.baseUrlD + '/campQuest/correctquesPercent?CamQuesId=' + this.campCode)
      .subscribe((result) => {
        console.log(result);
        this.CorrectCampQuestPercentage = result['data']
      })

    this.http.get(environment.baseUrlD + '/campQuest/inCorrectquesPercent?CamQuesId=' + this.campCode)
      .subscribe((result) => {
        console.log(result);
        this.InCorrectCampQuestPercentage = result['data']
      })
  }

}
