import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
  //   if(data.email!='' && data.password!=''){
  //     this.http.post(environment.baseUrl+'/admin/login', data, {observe: 'response'})
  //     .subscribe((response)=>{
  //     console.log(response.status);
  //     if(response.status==200){
  //       Swal.fire('Thank you...', 'Succesfully Login!', 'success');
  //       //this.router.navigate(['dashboard']);
  //     }
  //     else{
  //       Swal.fire('Invalid Email! Please Login With Valid Credentials!');
  //     }
  //   });
  // }
  //   else{
  //     Swal.fire('Login Details Are Required!');
  //   }
   }

}
