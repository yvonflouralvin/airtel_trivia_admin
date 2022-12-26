import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';
import { UserService } from 'app/services/users.service';
import { first } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-view-special-question',
  templateUrl: './view-special-question.component.html',
  styleUrls: ['./view-special-question.component.css']
})
export class ViewSpecialQuestionComponent implements OnInit {
  isLoading: Subject<boolean> = this.loader.isLoading;

  response: any = [];
  p: number = 1;
  itemsPerPage = 10;
  totalItems: any;
  filterValue: any;
  isConfirm: any;
  campcode: any
  formData!: any

  constructor(public http: HttpClient, private dialog: MatDialog, private loader: LoaderService, private userService: UserService, private router: Router) { }

  ngOnInit(): void {
    this.getAllSpecialCampaignCode();
    this.paginationApi(this.p);
  }

  paginationApi(page: any) {
    let pages = page - 1;
    this.http.get(environment.baseUrl + '/special_quest/getAllQuest?page=' + pages + '&size=' + this.itemsPerPage)
      .subscribe((result) => {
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

  openDialog(templateRef: any) {
    let dialogRef = this.dialog.open(templateRef, {
      disableClose: true,
      width: '548px'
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
    }).then((isConfirm) => {
      if (isConfirm.value) {
        this.http.delete(environment.baseUrl + '/special_quest/deleteById?QuestId=' + id, { observe: 'response' })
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

  duplicateSpecialQuestion(id: any) {
    // this.checked = true;
    this.http.get(environment.baseUrl + '/special_quest/duplicateQuest?QuestId=' + id, { observe: 'response' })
      .subscribe((response) => {
        console.log(response);
        if (response.status == 200) {
          Swal.fire("Duplicated!", "Question has been Duplicated.", "success");
          //this.getAllQue();
          this.paginationApi(this.p);
        }
        else {
          Swal.fire("Oops!", "something went wrong", "error");
        }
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

  getAllSpecialCampaignCode() {
    this.userService.getAllSpecialCampaignCode().pipe(first()).subscribe(result => {
      console.log(result);
      this.campcode = result['data'];
    });
  }

  // uploadQuest() {
  //   Swal.fire({
  //     title: 'Select Document',
  //     input: 'file',
  //     inputAttributes: {
  //       'accept': 'excelFile/*',
  //       'aria-label': 'Upload Campaign Questions'
  //     }
  //   }).then((isUpload: any) => {
  //     if (isUpload.value) {
  //       this.http.post(environment.baseUrl + '/file/uploadSpecialQuest', this.formData, { observe: 'response' })
  //         .subscribe(response => {
  //           if (response.status == 200) {
  //             Swal.fire(response.body['message']);
  //             console.log('done');
  //             // this.ngOnInit();
  //           }
  //           else {
  //             Swal.fire(response.body['message']);
  //             // this.ngOnInit();
  //           }
  //         })
  //     }
  //   });
  // }

  uploadCsv(files: File[]) {
    this.formData = new FormData();
    Array.from(files).forEach(f => this.formData.append('file', f))

  }

  csvUpload() {
    this.http.post(environment.baseUrl + '/file/uploadSpecialQuest', this.formData, { observe: 'response' })
      .subscribe(response => {
        if (response.status == 200) {
          Swal.fire(response.body['message']);
          console.log('done');
          this.ngOnInit();
          // setTimeout(() => {

          //   this.router.navigate(['/view-special-quest'])
          //   // .then(() => {
          //   //   window.location.reload();
          //   // });
          // },1500)
        }
        else {
          Swal.fire(response.body['message']);
          this.ngOnInit();
        }
      })
  }

  openUpload(templateRef: any) {
    let dialogRef = this.dialog.open(templateRef, {
      disableClose: false,
      width: '600px'
    });

    dialogRef.afterOpened().subscribe(_ => {

      // setTimeout(() => {

      //   dialogRef.close();

      //   // this.router.navigate(['/']);

      // })

    })
  }

}
