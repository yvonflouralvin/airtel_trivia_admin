import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
// import { UserApiResp } from './UserAPIResp';
import { Pipe, PipeTransform } from '@angular/core';
import { first } from 'rxjs/operators';
import { UserService } from 'app/services/users.service';
import { Subject } from 'rxjs';
import { LoaderService } from 'app/services/loader.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { DatePipe } from '@angular/common';
import { DateAdapter } from '@angular/material/core';
import {
  MatDateRangeSelectionStrategy,
  DateRange,
  MAT_DATE_RANGE_SELECTION_STRATEGY,
  MatDateRangeInput,
} from '@angular/material/datepicker';
import { FormGroup, FormControl, FormBuilder } from '@angular/forms';
import { Timestamp } from 'rxjs/internal/operators/timestamp';

@Component({
  selector: 'app-special-campaign',
  templateUrl: './special-campaign.component.html',
  styleUrls: ['./special-campaign.component.css']
})
export class SpecialCampaignComponent<D> implements OnInit {

  isLoading: Subject<boolean> = this.loader.isLoading;
  private _destroyed = new Subject<void>();

  response: any = [];
  p: number = 1;
  itemsPerPage = 10;
  totalItems: any;
  searchText: string;
  filterValue: any;
  date: any
  dateStart: any
  dateEnd: any
  getdate: any
  formatsDateTest: string[] = [
    'dd/MM/yyyy']
  // daterange:any;

  form: FormGroup
  comparisonStart = new Date()
  comparisonEnd = new Date()
  // comparisonStartTime = new Date

  showQuestDate: boolean;
  showRespDate: boolean;

  constructor(public userService: UserService, private http: HttpClient, private loader: LoaderService, public datepipe: DatePipe, private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.paginationApi(this.p);

    this.form = this.fb.group({
      daterange: new FormGroup({
        start: new FormControl(this.comparisonStart),
        end: new FormControl(this.comparisonEnd)
      }),
      // dateTimerange: new FormGroup({
      //   startTime: new FormControl(this.comparisonStartTime),
      //   endTime: new FormControl(this.comparisonEndTime)
      // })
    })
  }

  onSubmit(dateRange: HTMLInputElement) {
    console.log(this.form.value.daterange.start)
    console.log(this.form.value.daterange.end)

    this.dateStart = new Date(this.form.value.daterange.start);
    this.dateEnd = new Date(this.form.value.daterange.end)
    var start_date = this.datepipe.transform(this.dateStart, 'yyyy-MM-dd');
    var end_date = this.datepipe.transform(this.dateEnd, 'yyyy-MM-dd');
    // this.comparisonStart =this.date, 'yyyy-MM-dd';
    // this.comparisonEnd =this.date, 'yyyy-MM-dd';
    this.http.get(environment.baseUrl + '/search-specialUsers?startDate=' + start_date + '&endDate=' + end_date)
      .subscribe((result) => {
        console.log(result);
        this.response = result['rows'];
      });
  }

  paginationApi(page: any) {
    let pages = page - 1;
    let body = {}
    this.http.get(environment.baseUrl + '/fetchAll/special-questions?page=' + pages + '&size=' + this.itemsPerPage)
      .subscribe((result) => {
        console.log(result);
        this.response = result['result']['result'];
        this.totalItems = result['result']['totalItems'];
        console.log("totalItems", this.totalItems);
      });
  }

  search(e: any) {
    console.log(e.target.value);
    this.filterValue = decodeURIComponent(e.target.value);
    this.http.get(environment.baseUrl + '/search-specialUsers?searchValue=' + this.filterValue)
      .subscribe((result) => {
        console.log(result);
        this.response = result['rows'];
        console.log(this.response);
      });
  }

  onSelectDate(dateRange: HTMLInputElement) {
    console.log(dateRange);
    this.date = new Date(dateRange.value);
    var start_date = this.datepipe.transform(this.date, 'yyyy-MM-dd');
    var end_date = this.datepipe.transform(this.date, 'yyyy-MM-dd');
    console.log(start_date);
    console.log(end_date);
    this.http.get(environment.baseUrl + '/search-specialUsers?startDate=' + start_date + '&endDate=' + end_date)
      .subscribe((result) => {
        console.log(result);
        this.response = result['rows'];
      });
    // this.selected;
  }

  dateFunc(e: any) {
    console.log(e.target.value)
    if (e.target.value != undefined) {
      if (e.target.value == "v1") {
        this.showQuestDate=true;
        this.showRespDate=false;
      } else if (e.target.value == "v2") {
        this.showRespDate=true;
        this.showQuestDate=false;
      }
    }
  }

}
