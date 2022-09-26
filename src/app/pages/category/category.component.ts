import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { observable } from 'rxjs';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
//import { FormGroup, FormControl,FormArray, Validators, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {

  clicked = false;

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) {   }

  ngOnInit(): void {
  }

  onSubmit(data: any){
    this.clicked=true;
    data.category_name = data.category_name.trim();
    // console.log(this.empForm.value);
     if(data.category_name!=''){
      this.http.post(environment.baseUrl+'/user/category', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
        this.router.navigate(['view-category']);
        //window.location.reload();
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
