import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';
import { any } from 'underscore';
import { UserService } from 'app/services/users.service';
import { first } from 'rxjs/operators';


@Component({
  selector: 'app-update-que-campaign',
  templateUrl: './update-que-campaign.component.html',
  styleUrls: ['./update-que-campaign.component.css']
})
export class UpdateQueCampaignComponent implements OnInit {

  quizid: any
  response: any
  campaign_code!: any
  campaign_question!: any
  campaign_value1!: any
  campaign_value2!: any
  campaign_value3!: any
  campaign_value4!: any
  campaign_answer!: any
  date!: any
  campaigns!: any
  selectedQuestionType!: any
  questionType = [
    {name: "Normal"},
    {name: "Bonus"}
  ]
  options = [
    {value: "1", name: "Option 1"},
    {value: "2", name: "Option 2"},
    {value: "3", name: "Option 3"},
    {value: "4", name: "Option 4"}
  ]
  campaign_question_type!: any
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location, private userService: UserService) { }

  ngOnInit(): void {

    this.quizid = this.actRoute.snapshot.params['id'];
    console.log(this.quizid);

    this.http.get(environment.baseUrl+'/campaign/questionbyId/'+this.quizid)
      .subscribe((result)=>{
       console.log(result);
        //this.response = result;
        this.campaign_code = result['campaign_code'];
        this.campaign_question = result['campaign_question'];
        this.campaign_value1 = result['campaign_value1'];
        this.campaign_value2 = result['campaign_value2'];
        this.campaign_value3 = result['campaign_value3'];
        this.campaign_value4 = result['campaign_value4'];
        this.campaign_answer = result['campaign_answer'];
        this.date = result['date'];
        this.selectedQuestionType = result['campaign_question_type'];
      });

      this.getAllCampaignCode();
  }

  getAllCampaignCode(){
    this.userService.getAllCampaignCode().pipe(first()).subscribe(result => {
      console.log(result);
      this.campaigns = result['data'];
    });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.campaign_question = data.campaign_question.trim();
    data.campaign_value1 = data.campaign_value1.trim();
    data.campaign_value2 = data.campaign_value2.trim();
    data.campaign_value3 = data.campaign_value3.trim();
    data.campaign_value4 = data.campaign_value4.trim();
    console.log(data);
    if(data.campaign_code!='' && data.campaign_question!='' && data.campaign_value1!='' && data.campaign_value2!='' && data.campaign_value3!='' && data.campaign_value4!='' && data.campaign_answer!= '' &&data.campaign_question_type!=''){
      this.http.put(environment.baseUrl+'/campaign/updatequestion/'+ this.quizid, data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        this._location.back();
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

}
