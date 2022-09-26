import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-district',
  templateUrl: './district.component.html',
  styleUrls: ['./district.component.css']
})
export class DistrictComponent implements OnInit {

  province!: any
  response!: any
  clicked: any

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/province/getAllProvince')
      .subscribe((result)=>{
      console.log(result);
      this.province = result['data']['result'];
      });
  }

  onSubmit(data: any){
    this.clicked=true;
    data.districtName = data.districtName.trim();
    // console.log(this.empForm.value);
     if(data.provinceId!='' && data.districtName!=''){
      this.http.post(environment.baseUrl+'/district/enterDistrict', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-district']);
        //window.location.reload();
      }
      else if(response.status==201){
        Swal.fire('Oops!', 'District Already Registered. Please Try with Another Name.', 'error');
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
