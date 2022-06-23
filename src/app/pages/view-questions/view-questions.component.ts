import { Component, OnInit } from '@angular/core';
import { Question } from '../que-ans/Question';
import { QuestionApiResp } from '../que-ans/QuestionApiResp';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';

@Component({
  selector: 'app-view-questions',
  templateUrl: './view-questions.component.html',
  styleUrls: ['./view-questions.component.css']
})
export class ViewQuestionsComponent implements OnInit {

  response: any

  constructor(private http:HttpClient) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrlUser+'/qa/')
      .subscribe((result)=>{
      console.log(result);
      const questionApiResp = result as QuestionApiResp
      this.response=questionApiResp.savedQa
      console.log(this.response);
    });
  }

}
