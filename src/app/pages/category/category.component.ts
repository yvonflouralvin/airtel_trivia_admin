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

  //empForm!: FormGroup;

  //category!: FormArray;

  constructor(private http: HttpClient,private actRoute: ActivatedRoute,private router: Router) {
    // this.empForm = this.fb.group({
    //   category: this.fb.group({
    //     category_name: ['',Validators.required],
    //   })
    // });

    // this.category = this.empForm.get("category") as FormArray;
   }

  ngOnInit(): void {
  }

  onSubmit(data: any){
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
      }
    });
  }
    else{
      Swal.fire('Please fill all the fields!');
    }
  }

}
