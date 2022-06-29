import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-que-campaign',
  templateUrl: './que-campaign.component.html',
  styleUrls: ['./que-campaign.component.css']
})
export class QueCampaignComponent implements OnInit {

  response: any

  constructor(private http:HttpClient) {
   }

  onSubmit(data: any){
    data.date = new Date();
    if(data.campaign_code!='' && data.campaign_question!='' && data.campaign_value1!='' && data.campaign_value2!='' && data.campaign_value3!='' && data.campaign_value4!='' && data.campaign_answer!='' && data.date!=''){
      this.http.post(environment.baseUrl+'/campaign/question', data, {observe: 'response'})
      .subscribe((response)=>{
      console.log(response);
      if(response.status==200){
        Swal.fire('Thank you...', 'Your data submitted succesfully!', 'success');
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

  ngOnInit(): void {
  }
}
