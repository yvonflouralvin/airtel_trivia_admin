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
  selector: 'app-update-special-question',
  templateUrl: './update-special-question.component.html',
  styleUrls: ['./update-special-question.component.css']
})
export class UpdateSpecialQuestionComponent implements OnInit {
  quizid: any;
  campcode: any
  clicked = false;
  response: any
  campaign_code!: any
  campaign_question!: any
  campaign_value1!: any
  campaign_value2!: any
  campaign_value3!: any
  campaign_value4!: any
  campaign_answer!: any
  date!: any
  // selectedQuestionType!: any
  options = [
    {value: "1", name: "Option 1"},
    {value: "2", name: "Option 2"},
    {value: "3", name: "Option 3"},
    {value: "4", name: "Option 4"}
  ]

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location, private userService: UserService) { }

  ngOnInit(): void {
    this.quizid = this.actRoute.snapshot.params['id'];
    console.log(this.quizid);

    this.http.get(environment.baseUrl+'/special_quest/getOneQuest?QuestId='+this.quizid)
      .subscribe((result)=>{
       console.log(result);
        this.response = result['result'];
        this.campaign_code = this.response['campaign_code'];
        this.campaign_question = this.response['campaign_question'];
        this.campaign_value1 = this.response['campaign_value1'];
        this.campaign_value2 = this.response['campaign_value2'];
        this.campaign_value3 = this.response['campaign_value3'];
        this.campaign_value4 = this.response['campaign_value4'];
        this.campaign_answer = this.response['campaign_answer'];
        this.date = this.response['date'];
        // this.selectedQuestionType = result['campaign_question_type'];
      });

    this.getAllSpecialCampaignCode();
  }

  getAllSpecialCampaignCode() {
    this.userService.getAllSpecialCampaignCode().pipe(first()).subscribe(result => {
      console.log(result);
      this.campcode = result['data'];
    });
  }

  onSubmit(data: any) {
    //data.date = new Date();
    this.clicked = true;
    data.campaign_question = data.campaign_question.trim();
    data.campaign_value1 = data.campaign_value1.trim();
    data.campaign_value2 = data.campaign_value2.trim();
    data.campaign_value3 = data.campaign_value3.trim();
    data.campaign_value4 = data.campaign_value4.trim();
    // data.campaign_answer = data.campaign_answer.trim();
    console.log(data);
    if (data.campaign_question != '' && data.campaign_value1 != '' && data.campaign_value2 != '' && data.campaign_value3 != '' && data.campaign_value4 != '' && data.campaign_answer != '') {
      this.http.put(environment.baseUrl + '/special_quest/updateQuest?QuestId='+ this.quizid, data, { observe: 'response' })
        .subscribe((response) => {
          console.log(response);
          if (response.status == 200) {
            Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
            this.router.navigate(['view-special-quest']);
          }
          else {
            Swal.fire('something went wrong');
            this.clicked = false;
          }
        });
    }
    else {
      Swal.fire('Please fill all the fields!');
      this.clicked = false;
    }
  }

}
