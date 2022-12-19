import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';


@Component({
  selector: 'app-view-que-campaign',
  templateUrl: './view-que-campaign.component.html',
  styleUrls: ['./view-que-campaign.component.css']
})
export class ViewQueCampaignComponent implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any = [];
  p: number = 1;
  itemsPerPage = 10;
  totalItems: any;
  filterValue: any;

  constructor(public http: HttpClient, private dialog: MatDialog, private loader: LoaderService) { }

  ngOnInit(): void {

    this.paginationApi(this.p);
    // this.http.get(environment.baseUrl+'/campaign/allquestion')
    //   .subscribe((result)=>{
    //   console.log(result);
    //   this.response = result['result'];
    //   });
  }

  paginationApi(page: any) {
    let pages = page - 1;
    this.http.get(environment.baseUrl + '/campaign/allquestion?page=' + pages + '&size=' + this.itemsPerPage)
      .subscribe((result) => {
        console.log(result);
        this.response = result['result']['result'];
        this.totalItems = result['result']['totalItems'];
        console.log(this.totalItems);
      });
  }

  getAllQue() {
    this.http.get(environment.baseUrl + '/campaign/allquestion')
      .subscribe((result) => {
        console.log(result);
        this.response = result['data']['result'];
      });
  }

  openDialog(templateRef: any) {
    let dialogRef = this.dialog.open(templateRef, {
      disableClose: true,
      width: '548px'
    });
  }

  search(e: any) {
    console.log(e.target.value);
    this.filterValue = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl + '/search-campQuest?searchValue=' + this.filterValue)
      .subscribe((result) => {
        console.log(result);
        this.response = result;
        // this.totalItems = result['data'];
      });
  }

  campquizDelete(id: any) {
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
        if (isConfirm.value) {
          this.http.delete(environment.baseUrl + '/campaign/deletequestion/' + id, { observe: 'response' })
            .subscribe((response) => {
              console.log(response.status);
              if (response.status == 200) {
                Swal.fire("Deleted!", "Your data has been deleted.", "success");
                //this.getAllQue();
                this.paginationApi(this.p);
              }
              else {
                Swal.fire("Oops!", "something went wrong", "error");
              }
            })
        }
        // else{
        //   Swal.fire("Cancelled", "Your data is safe :)", "error");
        // }
      });
  }
}
