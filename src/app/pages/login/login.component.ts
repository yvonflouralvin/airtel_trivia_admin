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
                if(data.user.role_type=='admin'){
                    // get return url from query parameters or default to home page
                    this.router.navigate([this.returnUrl]);
                    this.clicked = false;
                    console.log(data.user.role_type);
                    // this.router.navigate(['dashboard']);
                  }
                  else{
                    this.router.navigate(['users']);
                    this.clicked = false;
                  }
                },
                 error => {
                    // this.error = error;
                    Swal.fire('Invalid Email! Please Login With Valid Credentials!');
                    this.clicked = false;
                });
            }

}
