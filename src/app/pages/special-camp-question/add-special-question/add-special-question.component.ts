import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'underscore';
import { LoaderService } from 'app/services/loader.service';
import { Observable, Subject } from 'rxjs';
import { UserService } from 'app/services/users.service';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-add-special-question',
  templateUrl: './add-special-question.component.html',
  styleUrls: ['./add-special-question.component.css']
})
export class AddSpecialQuestionComponent implements OnInit {
  isLoading: Subject<boolean> = this.loader.isLoading;

  campcode: any
  clicked = false;

  constructor(private http: HttpClient, private actRoute: ActivatedRoute, private router: Router, private loader: LoaderService, private userService: UserService) { }

  onSubmit(data: any) {
    //data.date = new Date();
    this.clicked = true;
    data.campaign_question = data.campaign_question.trim();
    data.campaign_value1 = data.campaign_value1.trim();
    data.campaign_value2 = data.campaign_value2.trim();
    data.campaign_value3 = data.campaign_value3.trim();
    data.campaign_value4 = data.campaign_value4.trim();
    console.log(data);
    if (data.campaign_code != '' && data.campaign_question != '' && data.campaign_value1 != '' && data.campaign_value2 != '' && data.campaign_value3 != '' && data.campaign_value4 != '' && data.campaign_answer != '') {
      this.http.post(environment.baseUrl + '/special_quest/create', data, { observe: 'response' })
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

  ngOnInit(): void {
    this.getAllSpecialCampaignCode();
  }

  getAllSpecialCampaignCode() {
    this.userService.getAllSpecialCampaignCode().pipe(first()).subscribe(result => {
      console.log(result);
      this.campcode = result['data'];
    });
  }

}
