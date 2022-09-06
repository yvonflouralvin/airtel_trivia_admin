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

  clicked: any

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
  //   this.clicked=true;
  //   if(data.email!='' && data.password!=''){
  //     this.http.post(environment.baseUrl+'/admin/login', data, {observe: 'response'})
  //     .subscribe((response)=>{
  //     console.log(response);
  //     if(response.status==200){
  //       let token = response['body']['data']['token'];
  //       Swal.fire('Thank you...', 'Succesfully Login!', 'success');
  //       localStorage.setItem('token', token);
  //       this.router.navigate(['dashboard']);
  //     }
  //     else{
  //       Swal.fire('Invalid Email! Please Login With Valid Credentials!');
  //     }
  //   });
  // }
  //   else{
  //     Swal.fire('Login Details Are Required!');
  //   }
  //   this.clicked=false;
   }

  //  logout() {
  //   localStorage.removeItem("token"); 
  // }  
  
  // isLoggedIn() {   
  //   return false;  
  // } 

}
