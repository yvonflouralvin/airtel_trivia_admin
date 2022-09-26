import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';
import { LoaderService } from 'app/services/loader.service';
import { Observable,Subject } from 'rxjs';
import { UserService } from 'app/services/users.service';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-que-campaign',
  templateUrl: './que-campaign.component.html',
  styleUrls: ['./que-campaign.component.css']
})
export class QueCampaignComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any
  campcode: any
  totalque!: any
  countQue!: any
  quetionTypeN="Normal";
  quetionTypeB="Bonus";
  bonusQuestion!: any;
  normalQue!: any
  bonusQue!: any
  clicked = false;

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router, private loader: LoaderService, private userService: UserService) {
   }

  onSubmit(data: any){
    //data.date = new Date();
    this.clicked=true;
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
        this.router.navigate(['view-que-campaign']);
      }
      else{
        Swal.fire('something went wrong');
        this.clicked=false;
      }
    });
  }
    else{
      Swal.fire('Please fill all the fields!');
      this.clicked=false;
    }
}

  ngOnInit(): void {
    this.getAllCampaignCode();

  }

  getAllCampaignCode(){
    this.userService.getAllCampaignCode().pipe(first()).subscribe(result => {
      console.log(result);
      this.campcode = result['data'];
    });
  }

  selectCampaign(e:any){
    console.log(e.target.value);
    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+e.target.value)
    .subscribe((result)=>{
    console.log(result);
    this.totalque = result['totalCount']['campaignsQuestions'].length;
    console.log(this.totalque);
    this.countQue = this.totalque+1;
    let bonusQues = _.where(result['totalCount']['campaignsQuestions'], {campaign_question_type: "Bonus"});
    this.bonusQuestion = bonusQues.length;
    console.log(this.bonusQuestion);
    this.normalQue = result['totalCount']['no_of_normal_question'];
    this.bonusQue = result['totalCount']['no_of_bonus_question'];
    if(this.bonusQuestion>=this.bonusQue){
      this.router.navigate(['view-que-campaign']);
    }
    // if(this.countQue<=5){
    // Swal.fire('Question No.'+ this.countQue +' To Be Added as Normal Question For This Campaign!');
    // }
    // if(this.countQue>5){
    // Swal.fire('Question No.'+ this.countQue +' To Be Added as Bonus Question For This Campaign!');
    // }
    //this.campcode = result['result'];
    });
  }
}
