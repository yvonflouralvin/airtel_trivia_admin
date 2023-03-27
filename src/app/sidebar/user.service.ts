import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { ViewUser } from '../pages/view-user-details/view-user'

@Injectable({
  providedIn: 'root'
})
export class UserService {

  viewusers : ViewUser
  url1=environment.baseUrl+"/admin/participantDetails";

  constructor(public http: HttpClient) { }

  getUser(){
    let url= environment.baseUrl+"/user/getregister";
    return this.http.get(url);
  }

  // getParticiapantDetails(){
  //   let url1= environment.baseUrl+"/admin/participantDetails"
  // }
  getParticiapantDetails(viewusers : ViewUser): Observable<ViewUser> {
    // let url=environment.baseUrlUser+"/orders";
    // return this.http.get(url);
    let httpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache'
    });
    return this.http.post(this.url1, viewusers, { headers: httpHeaders }).pipe(
      map(this.extractData),
      catchError(this.handleErrorObservable)
    );
    
  }





  private extractData(res: any) {
    let body = res;
    return body;
  }
  private handleErrorObservable(error: any) {
    console.error(error.message || error);
    return throwError(error);
  }
}
