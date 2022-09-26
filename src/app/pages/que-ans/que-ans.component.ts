import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { Question } from './Question';
import { QuestionApiResp } from './QuestionApiResp';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';


@Component({
  selector: 'app-que-ans',
  templateUrl: './que-ans.component.html',
  styleUrls: ['./que-ans.component.css']
})
export class QueAnsComponent implements OnInit {

  response: any
  categorycode: any
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router) {
   }

  onSubmit(data: any){
    this.clicked=true;
    data.quizquestion = data.quizquestion.trim();
    data.quizvalue1 = data.quizvalue1.trim();
    data.quizvalue2 = data.quizvalue2.trim();
    data.quizvalue3 = data.quizvalue3.trim();
    data.quizvalue4 = data.quizvalue4.trim();
    if(data.category_id!='' && data.quizquestion!='' && data.quizvalue1!='' && data.quizvalue2!='' && data.quizvalue3!='' && data.quizvalue4!='' && data.answervalue!=''){
      this.http.post(environment.baseUrl+'/user/question', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-question']);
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
    this.http.get(environment.baseUrl+'/user/getcategory')
    .subscribe((result)=>{
    console.log(result);
    this.categorycode = result['data']['result'];
    });
  }
}
