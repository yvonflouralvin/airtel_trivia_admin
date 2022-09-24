import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import { AuthService } from 'app/services/auth.service';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  clicked = false;
  email: any;
  password: any;
  returnUrl: any;

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router, private authService: AuthService) {
    // redirect to home if already logged in
    if (this.authService.currentUserValue) { 
      this.router.navigate(['dashboard']);
   }
  }

  ngOnInit(): void {
    // get return url from route parameters or default to '/'
    this.returnUrl = this.actRoute.snapshot.queryParams['returnUrl'] || 'dashboard';
  }

  onSubmit(data:any){
    this.clicked=true;
    data.email = data.email.trim();
    this.authService.login(data)
            .pipe(first())
            .subscribe(
              data => {
                    // get return url from query parameters or default to home page
                    this.router.navigate([this.returnUrl]);
                    this.clicked = false;
                    // this.router.navigate(['dashboard']);
                },
                 error => {
                    // this.error = error;
                    Swal.fire('Invalid Email! Please Login With Valid Credentials!');
                    this.clicked = false;
                });
            }
  //   if(data.email!='' && data.password!=''){
    // this.authService.login(data)
    // .pipe(first())
    //   .subscribe((response)=>{
    //   console.log(response);
    //   if(response.status==200){
    //     let token = response['body']['data']['token'];
    //     Swal.fire('Thank you...', 'Succesfully Login!', 'success');
    //     localStorage.setItem('token', token);
    //     this.router.navigate(['dashboard']);
    //   }
    //   else{
    //     Swal.fire('Invalid Email! Please Login With Valid Credentials!');
    //   }
    //   this.clicked=false;
    // });
  // }
  //   // else{
  //   //   Swal.fire('Login Details Are Required!');
  //   // }
  //   this.clicked=false;
  //  }


}
