import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-class',
  templateUrl: './class.component.html',
  styleUrls: ['./class.component.css']
})
export class ClassComponent implements OnInit {

  clicked: any;

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
    this.clicked=true;
    data.class_name = data.class_name.trim();
    if(data.class_name!=''){
      this.http.post(environment.baseUrl+'/user/classes', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-class']);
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
