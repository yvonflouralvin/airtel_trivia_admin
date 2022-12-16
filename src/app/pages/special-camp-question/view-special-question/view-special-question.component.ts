import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';

@Component({
  selector: 'app-view-special-question',
  templateUrl: './view-special-question.component.html',
  styleUrls: ['./view-special-question.component.css']
})
export class ViewSpecialQuestionComponent implements OnInit {
  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any= [];
  p:number=1;
  itemsPerPage = 10;
  totalItems : any;
  filterValue: any;

  constructor(public http: HttpClient, private dialog: MatDialog, private loader: LoaderService) { }

  ngOnInit(): void {
    this.paginationApi(this.p);
  }

  paginationApi(page:any){
    let pages = page-1;
    this.http.get(environment.baseUrl+'/campaign/allquestion?page='+pages+'&size='+this.itemsPerPage)
      .subscribe((result)=>{
      console.log(result);
      this.response = result['result']['result'];
      this.totalItems = result['result']['totalItems'];
      console.log(this.totalItems);
      });
  }

  getAllSpecialQuestion() {
    this.http.get(environment.baseUrl + '/special_quest/getAllQuest')
      .subscribe((result) => {
        console.log(result);
        this.response = result['data']['result'];
      });
  }

  openDialog(templateRef:any) {
    let dialogRef = this.dialog.open(templateRef, {
     disableClose: true ,
     width: '548px'
   });
  }

}
