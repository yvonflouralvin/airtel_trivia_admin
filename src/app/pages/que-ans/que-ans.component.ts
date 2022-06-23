import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { Question } from './Question';
import { QuestionApiResp } from './QuestionApiResp';
import { FormControl } from '@angular/forms';


@Component({
  selector: 'app-que-ans',
  templateUrl: './que-ans.component.html',
  styleUrls: ['./que-ans.component.css']
})
export class QueAnsComponent implements OnInit {

  response: any

  constructor(private http:HttpClient) {
   }

  onSubmit(data: any){
    if(data.question!='' && data.option1!='' && data.option2!='' && data.option3!='' && data.option4!=''){
    this.http.post(environment.baseUrlUser+'/qa', data)
    .subscribe((result)=>{
    console.log(result);
    const questionApiResp = result as QuestionApiResp
      this.response=questionApiResp
      console.log(this.response.respCode);
      if(this.response.respCode==0){
        //this.notifier.notify('success', 'Question submitted successfully!');
        alert('Question submitted successfully!');
        window.location.reload();
      }
      else{
        //this.notifier.notify('error','Whoops! Something went wrong');
        alert('Whoops! Something went wrong');
      }  
    })
  }
  else{
    alert('Please enter all fields');
  }
}

  ngOnInit(): void {
  }
}
