import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  clicked: any

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
    this.clicked=true;
    if(data.name!=''&& data.email!='' && data.password!=''){
      this.http.post(environment.baseUrl+'/admin/register', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Registration Succesfull!', 'success');
        this.router.navigate(['/']);
      }
      else{
        Swal.fire('Email Already Exit!');
      }
    });
  }
    else{
      Swal.fire('Please Fill all the Details!');
    }
    this.clicked=false;
   }

}
