import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-campaign',
  templateUrl: './campaign.component.html',
  styleUrls: ['./campaign.component.css']
})
export class CampaignComponent implements OnInit {
  notifier: any;

  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(data: any){
    if(data.campaign_name!=''){
      // this.http.post(environment.baseUrlUser+'/qa', data)
      // .subscribe((result)=>{
      // console.log(result);
      // const questionApiResp = result as QuestionApiResp
      //   this.response=questionApiResp
      //   console.log(this.response.respCode);
      //   if(this.response.respCode==0){
      //     //this.notifier.notify('success', 'Question submitted successfully!');
      //     alert('Question submitted successfully!');
      //     window.location.reload();
      //   }
      //   else{
      //     //this.notifier.notify('error','Whoops! Something went wrong');
      //     alert('Whoops! Something went wrong');
      //   }  
      // })
    }
    else{
      //this.notifier.notify('error','Whoops! Something went wrong');
      //alert('Please enter all fields');
    }
  }
}
