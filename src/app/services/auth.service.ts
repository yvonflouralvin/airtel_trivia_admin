import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, delay } from 'rxjs/operators';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { map } from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUserSubject: BehaviorSubject<any>;
    public currentUser: Observable<any>;
  this: any;

    constructor(private http: HttpClient) {
      this.currentUserSubject = new BehaviorSubject<any>(JSON.parse(localStorage.getItem('currentUser')));
      this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
      return this.currentUserSubject.value;
  }

  login(data:any) {
    console.log(data);
      return this.http.post<any>(`${environment.baseUrl}/admin/login`, {email:data['email'],password:data['password']})
            .pipe(map(user => {
                // store user details and basic auth credentials in local storage to keep user logged in between page refreshes
                if(user['status'] == true){
                // user.authdata = window.btoa(data['email'] + ':' + data['password']);
                localStorage.setItem('currentUser', JSON.stringify(user));
                this.currentUserSubject.next(user);
                return user;
                }
                else{
                  Swal.fire('Invalid Email! Please Login With Valid Credentials!');
                }
            }));
  }

  logout() {
    console.log('working');
      // remove user from local storage to log user out
      //localStorage.clear();
      localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
  }
}
