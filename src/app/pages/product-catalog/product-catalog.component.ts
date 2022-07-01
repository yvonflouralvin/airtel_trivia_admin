import { Component, OnInit, VERSION } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { data } from 'jquery';
import { ActivatedRoute, Router} from '@angular/router';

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

  constructor(private http:HttpClient,private dialog: MatDialog,private actRoute: ActivatedRoute,private router: Router) { }

   quizStart(){
    this.timer(1);
    var headElement =  document.getElementById("headButtons") as HTMLElement;
        headElement.style.display = 'none';
        var questionElement =  document.getElementById("question") as HTMLElement;
        questionElement.setAttribute ('style', 'display: block !important;');
   }

   timer(minute) {
    // let minute = 1;
    let seconds: number = minute * 30;
    let textSec: any = "0";
    let statSec: number = 30;

    const prefix = minute < 10 ? "0" : "";

    const timer = setInterval(() => {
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
        var resultElement =  document.getElementById("result") as HTMLElement;
        resultElement.style.display = 'block';
      }
    }, 1000);
  }

  showNext(){
    var resultElement =  document.getElementById("result") as HTMLElement;
        resultElement.style.display = 'none';
    var nextElement = document.getElementById("next") as HTMLElement;
        nextElement.style.display = 'block';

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
      });
  }

  campaignDetails(){
    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.campaign_code)
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      this.question = result['totalCount']['campaignsQuestions'];
      this.totalque = result['totalCount']['campaignsQuestions'].length;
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
