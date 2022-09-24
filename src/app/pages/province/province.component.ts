import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-province',
  templateUrl: './province.component.html',
  styleUrls: ['./province.component.css']
})
export class ProvinceComponent implements OnInit {

  clicked: any

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
    this.clicked=true;
    // console.log(this.empForm.value);
    data.provinceName = data.provinceName.trim();
     if(data.provinceName!=''){
      this.http.post(environment.baseUrl+'/province/enterProvince', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-province']);
        //window.location.reload();
      }
      else if(response.status==201){
        Swal.fire('Oops!', 'Province Already Registered. Please Try with Another Name.', 'error');
        this.clicked=false;
      }
      else{
        Swal.fire('something went wrong');
        this.clicked=false;
      }
    });
  }
    else{
      Swal.fire('Please fill the field!');
      this.clicked=false;
    }
  }

}
