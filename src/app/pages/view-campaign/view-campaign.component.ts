import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-view-campaign',
  templateUrl: './view-campaign.component.html',
  styleUrls: ['./view-campaign.component.css']
})
export class ViewCampaignComponent implements OnInit {

  response: any=[];

  constructor(private http:HttpClient,private dialog: MatDialog) { }

  ngOnInit(): void {
    this.http.get(environment.baseUrl+'/campaign/getregister')
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      });
  }

  CampaignDelete(id:any){
    //console.log(id);
    this.http.delete(environment.baseUrl+'/campaign/deleteregister/'+id,{observe: 'response'})
    .subscribe((response)=>{
      //console.log(result);
      if(response.status==200){
      window.location.reload();
      }
      else{
      Swal.fire('something went wrong');
      }
    })
  }

  openDialog(templateRef:any) {
    let dialogRef = this.dialog.open(templateRef, {
     disableClose: true ,
     width: '548px'
   });

}

}
