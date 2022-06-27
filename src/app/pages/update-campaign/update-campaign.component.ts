import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ActivatedRoute, Router} from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-update-campaign',
  templateUrl: './update-campaign.component.html',
  styleUrls: ['./update-campaign.component.css']
})
export class UpdateCampaignComponent implements OnInit {

  campaignid: any

  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {
    this.campaignid = this.actRoute.snapshot.params['id'];
    console.log(this.campaignid);

    this.http.get(environment.baseUrl+'campaign/getschoolbyid/'+this.campaignid)
      .subscribe((result)=>{
       console.log(result);
      // this.response = result;
      });
  }

  onSubmit(data: any){
    if(data.campaignname!=''){
      this.http.post(environment.baseUrl+'/school/updateregister'+ this.campaignid, data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data updated succesfully!', 'success');
        window.location.reload();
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
