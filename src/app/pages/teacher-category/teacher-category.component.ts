import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-teacher-category',
  templateUrl: './teacher-category.component.html',
  styleUrls: ['./teacher-category.component.css']
})
export class TeacherCategoryComponent implements OnInit {

  clicked: any;

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
    this.clicked=true;
    data.teacherCategory = data.teacherCategory.trim();
    if(data.teacherCategory!=''){
      this.http.post(environment.baseUrl+'/teacher/category', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-teacher-category']);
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
