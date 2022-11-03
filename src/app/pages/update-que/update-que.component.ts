import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {Location} from '@angular/common';

@Component({
  selector: 'app-update-que',
  templateUrl: './update-que.component.html',
  styleUrls: ['./update-que.component.css']
})
export class UpdateQueComponent implements OnInit {

  quizid: any
  response: any
  quiz_code!: any
  quiz_question!: any
  quiz_value1!: any
  quiz_value2!: any
  quiz_value3!: any
  quiz_value4!: any
  answer_value!: any
  category_id!: any
  categories!: any
  selectedCategory!: any
  options = [
    {value: "1", name: "Option 1"},
    {value: "2", name: "Option 2"},
    {value: "3", name: "Option 3"},
    {value: "4", name: "Option 4"}
  ]
  clicked: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router,private _location: Location) { }

  ngOnInit(): void {

    this.quizid = this.actRoute.snapshot.params['id'];
    console.log(this.quizid);

    this.http.get(environment.baseUrl+'/user/questionbyId/'+this.quizid)
      .subscribe((result)=>{
       console.log(result);
        //this.response = result;
        this.selectedCategory = result['result']['category_id'];
        console.log(this.selectedCategory);
        this.quiz_question = result['result']['quiz_question'];
        this.quiz_value1 = result['result']['quiz_value1'];
        this.quiz_value2 = result['result']['quiz_value2'];
        this.quiz_value3 = result['result']['quiz_value3'];
        this.quiz_value4 = result['result']['quiz_value4'];
        this.answer_value = result['result']['answer_value'];
      });

      this.http.get(environment.baseUrl+'/user/getcategory')
      .subscribe((result)=>{
      console.log(result);
      this.categories = result['data']['result'];
      console.log(this.categories);
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.quiz_question = data.quiz_question.trim();
    data.quiz_value1 = data.quiz_value1.trim();
    data.quiz_value2 = data.quiz_value2.trim();
    data.quiz_value3 = data.quiz_value3.trim();
    data.quiz_value4 = data.quiz_value4.trim();
    if(data.category_id!='' && data.quiz_question!='' && data.quiz_value1!='' && data.quiz_value2!='' && data.quiz_value3!='' && data.quiz_value4!='' && data.answer_value!= ''){
      this.http.put(environment.baseUrl+'/user/updatequestion/'+ this.quizid, data, {observe: 'response'})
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
