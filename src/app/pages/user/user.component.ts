import { Component, OnInit } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { environment } from 'environments/environment';

@Component({
    selector: 'user-cmp',
    moduleId: module.id,
    templateUrl: 'user.component.html'
})

export class UserComponent implements OnInit{
    passenger: any
    page: number = 1;
    itemsPerPage = 6;
    totalItems : any;

    constructor(private http: HttpClient){}

    ngOnInit(){
        this.getAllData();
    }

    getAllData() {
        this.http.get(environment.baseUrl+"/campaign/category-type?catType=All")
        .subscribe((data: any) => {
          console.log(data);
          this.passenger = data.result['result'];
          this.page =  0
          console.log(this.passenger);
          })
        };
}
