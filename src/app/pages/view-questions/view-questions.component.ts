import { Component, OnInit } from '@angular/core';
import { Question } from '../que-ans/Question';
import { QuestionApiResp } from '../que-ans/QuestionApiResp';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';

@Component({
  selector: 'app-view-questions',
  templateUrl: './view-questions.component.html',
  styleUrls: ['./view-questions.component.css']
})
export class ViewQuestionsComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;

  constructor(private http:HttpClient,private dialog: MatDialog, private loader: LoaderService) { }

  ngOnInit(): void {

    this.paginationApi(this.p);

    // this.http.get(environment.baseUrl+'/user/allquestion')
    // .subscribe((result)=>{
    // console.log(result);
    // this.response = result['result'];
    // });
  }

  paginationApi(page:any){
    let pages = page-1;
    this.http.get(environment.baseUrl+'/user/allquestion?page='+pages+'&size='+this.itemsPerPage)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['data']['result'];
      this.totalItems = result['data']['totalItems'];
      console.log(this.totalItems);
      });
  }

  getAllQue(){
    this.http.get(environment.baseUrl+'/user/allquestion')
    .subscribe((result)=>{
    console.log(result);
    this.response = result['data']['result'];
    });
  }

  quizDelete(id:any){
    Swal.fire({
     title: "Are you sure?",
     text: "You will not be able to recover this data!",
     type: "danger",
     showCancelButton: true,
     confirmButtonClass: "btn-danger",
     confirmButtonText: "Yes, delete it!",
     closeOnConfirm: false
   }).then(
     (isConfirm) => {
     if (isConfirm.value){
       this.http.delete(environment.baseUrl+'/user/deletequestion/'+id,{observe: 'response'})
     .subscribe((response)=>{
       console.log(response.status);
       if(response.status == 200){
       Swal.fire("Deleted!", "Your data has been deleted.", "success");
       //this.getAllQue();
       this.paginationApi(this.p);
       }
       else{
       Swal.fire("Oops!","something went wrong","error");
       }
     })
     }
    //  else{
    //    Swal.fire("Cancelled", "Your data is safe :)", "error");
    //  }
   });
 }

}
