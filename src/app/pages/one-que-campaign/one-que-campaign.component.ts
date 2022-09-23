import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';

@Component({
  selector: 'app-que-campaign',
  templateUrl: './one-que-campaign.component.html',
  styleUrls: ['./one-que-campaign.component.css']
})
export class OneQueCampaignComponent implements OnInit {

  quizid: any
  response: any
  campcode: any
  totalque!: any
  countQue!: any
  quetionTypeN="Normal";
  quetionTypeB="Bonus";
  campName!: any
  campId!: any
  bonusQuestion!: any;
  normalQue!: any
  bonusQue!: any
  bonusCounter!:any
  clicked = false;

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router) {
   }

  onSubmit(data: any){
    this.clicked=true;
    //data.date = new Date();
    data.campaign_question = data.campaign_question.trim();
    data.campaign_value1 = data.campaign_value1.trim();
    data.campaign_value2 = data.campaign_value2.trim();
    data.campaign_value3 = data.campaign_value3.trim();
    data.campaign_value4 = data.campaign_value4.trim();
    console.log(data);
    if(data.campaign_code!='' && data.campaign_question!='' && data.campaign_value1!='' && data.campaign_value2!='' && data.campaign_value3!='' && data.campaign_value4!='' && data.campaign_answer!='' && data.campaign_question_type!=''){
      this.http.post(environment.baseUrl+'/campaign/question', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        //this.router.navigate(['campaign-que-add/'+this.quizid]);
        //window.location.reload();
        //this.getOneCamp();
        //this.getQue();
        this.router.navigateByUrl('/campaign-que-add', { skipLocationChange: true }).then(() => {
          this.router.navigate(['campaign-que-add/'+this.quizid]);
      }); 
      }
      else{
        Swal.fire('something went wrong');
      }
    });
  }
    else{
      Swal.fire('Please fill all the fields!');
      this.clicked=false;
    }
}

  ngOnInit(): void {
    //console.log(this.campaign_code);

    this.quizid = this.actRoute.snapshot.params['id'];
    console.log(this.quizid);

    // this.http.get(environment.baseUrl+'/user/getonecampaign/'+this.quizid)
    // .subscribe((result)=>{
    // console.log(result);
    // this.campcode = result;
    // this.campName = this.campcode['campaign_code'];
    // this.campId = this.campcode['id'];
    // this.normalQue = this.campcode['no_of_normal_question'];
    // this.bonusQue = this.campcode['no_of_bonus_question'];
    // console.log(this.bonusQue);
    // if(this.bonusQuestion>=this.bonusQue){
    //   this.router.navigate(['view-campaign']);
    // }
    // //this.campName = _.findWhere(result['result']['campaign_code'], {id: this.quizid})
    // console.log(this.campName);
    // });

    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.quizid)
    .subscribe((result)=>{
    console.log(result);
    this.campcode = result['totalCount'];
    this.totalque = result['totalCount']['campaignsQuestions'].length;
    console.log(this.totalque);
    this.countQue = this.totalque+1;
    let bonusQues = _.where(result['totalCount']['campaignsQuestions'], {campaign_question_type: "Bonus"});
    this.bonusQuestion = bonusQues.length;
    this.bonusCounter = this.bonusQuestion+1;
    console.log(this.bonusCounter);

    this.campName = this.campcode['campaign_code'];
    this.campId = this.campcode['id'];
    this.normalQue = this.campcode['no_of_normal_question'];
    this.bonusQue = this.campcode['no_of_bonus_question'];
    console.log(this.bonusQue);
    if(this.bonusQuestion>=this.bonusQue){
      this.router.navigate(['view-campaign']);
    }
    // if(this.bonusQuestion>=this.bonusQue){
    //   this.router.navigate(['view-campaign']);
    // }
    });


  }

  getOneCamp(){
    this.http.get(environment.baseUrl+'/user/getonecampaign/'+this.quizid)
    .subscribe((result)=>{
    console.log(result);
    this.campcode = result;
    this.campName = this.campcode['campaign_code'];
    this.campId = this.campcode['id'];
    console.log(this.campId);
    //this.campName = _.findWhere(result['result']['campaign_code'], {id: this.quizid})
    console.log(this.campName);
    });
  }

  getQue(){
    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.quizid)
    .subscribe((result)=>{
    console.log(result);
    this.totalque = result['totalCount']['campaignsQuestions'].length;
    console.log(this.totalque);
    this.countQue = this.totalque+1;
    });
  }

  // selectCampaign(e:any){
  //   console.log(e.target.value);
  //   this.http.get(environment.baseUrl+'/campaign/totaldata?id='+e.target.value)
  //   .subscribe((result)=>{
  //   console.log(result);
  //   this.totalque = result['totalCount']['campaignsQuestions'].length;
  //   console.log(this.totalque);
  //   this.countQue = this.totalque+1;
  //   });
  // }
}
