import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { Question } from './Question';
import { QuestionApiResp } from './QuestionApiResp';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';


@Component({
  selector: 'app-que-ans',
  templateUrl: './que-ans.component.html',
  styleUrls: ['./que-ans.component.css']
})
export class QueAnsComponent implements OnInit {

  response: any
  categorycode: any

  constructor(private http:HttpClient) {
   }

  onSubmit(data: any){
    if(data.quizcode!='' && data.quizquestion!='' && data.quizvalue1!='' && data.quizvalue2!='' && data.quizvalue3!='' && data.quizvalue4!='' && data.answervalue!=''){
      this.http.post(environment.baseUrl+'/user/question', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        window.location.reload();
      }
      else{
        Swal.fire('something went wrong');
      }
    });
  }
    else{
      Swal.fire('Please fill all the fields!');
    }
}

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/user/getcategory')
    .subscribe((result)=>{
    console.log(result);
    this.categorycode = result['result'];
    });
  }
}
