import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
//import { IDropdownSettings } from 'ng-multiselect-dropdown';

@Component({
  selector: 'app-school',
  templateUrl: './school.component.html',
  styleUrls: ['./school.component.css']
})
export class SchoolComponent implements OnInit {
  // provincedropdownSettings:IDropdownSettings;
  // districtdropdownSettings:IDropdownSettings;
  // communedropdownSettings:IDropdownSettings;
  province: any= [];
  district: any= [];
  commune: any= [];
  clicked: any;
  // provinceArray: any[];
  // districtArray: any[];
  // communeArray: any[];

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {

    this.http.get(environment.baseUrl+'/province/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.province = result['data']['result'];
      });

      this.http.get(environment.baseUrl+'/district/getAllDistrict')
      .subscribe((result)=>{
      console.log(result);
      this.district = result['data']['result'];
      });

      this.http.get(environment.baseUrl+'/commune/getAllCommune')
      .subscribe((result)=>{
      console.log(result);
      this.commune = result['data']['result'];
      });

    // this.provincedropdownSettings = {
    //   singleSelection: false,
    //   idField: 'id',
    //   textField: 'provinceName',
    //   selectAllText: 'Select All',
    //   unSelectAllText: 'UnSelect All',
    //   itemsShowLimit: 3,
    //   allowSearchFilter: true
    // };

    // this.districtdropdownSettings = {
    //   singleSelection: false,
    //   idField: 'id',
    //   textField: 'districtName',
    //   selectAllText: 'Select All',
    //   unSelectAllText: 'UnSelect All',
    //   itemsShowLimit: 3,
    //   allowSearchFilter: true
    // };

    // this.communedropdownSettings = {
    //   singleSelection: false,
    //   idField: 'id',
    //   textField: 'commune',
    //   selectAllText: 'Select All',
    //   unSelectAllText: 'UnSelect All',
    //   itemsShowLimit: 3,
    //   allowSearchFilter: true
    // };
  }

  // onItemSelect(item: any) {
  //   console.log(item);
  // }
  // onSelectAll(items: any) {
  //   console.log(items);
  // }

  onSubmit(data: any){
    this.clicked=true;
    data.schoolname = data.schoolname.trim();
    data.schoolheadmaster = data.schoolheadmaster.trim();
    data.schoolemail = data.schoolemail.trim();
    data.password = data.password.trim();
    if(data.schoolname!='' && data.province!='' && data.idcode!='' && data.district!='' && data.commune!= '' && data.schoolheadmaster!='' && data.schoolemail!='' && data.password!=''){
    this.http.post(environment.baseUrl+'/school/register', data, {observe: 'response'})
    .subscribe((response)=>{
    console.log(response);
    if(response.status==200){
      Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
      this.router.navigate(['view-school']);
    }
    else if(response.status==201){
      Swal.fire('Oops!', response.body['message'], 'error');
      this.clicked=false;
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
