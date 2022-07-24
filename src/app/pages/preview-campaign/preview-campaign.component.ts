import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { FormControl } from '@angular/forms';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router} from '@angular/router';
import * as _ from 'underscore';
// import {MatListModule} from '@angular/material/list';


export interface Commune {
  name: string;
}

export interface Province {
  name: string;
}


export interface District {
  name: string;
}


export interface School {
  name: string;
}

export interface Class {
  name: string;
}

export interface Question {
  id: number
  name: string;
}

@Component({
  selector: 'app-preview-campaign',
  templateUrl: './preview-campaign.component.html',
  styleUrls: ['./preview-campaign.component.css']
})
export class PreviewCampaignComponent implements OnInit {

  display: any;
  response: any=[];
  campaign_code!: any
  question: any= [];
  totalque!: any


  communeType: Commune[] = [
    {
      name: 'Commune-A',
    },
    {
      name: 'Commune-B',
    },
    {
      name: 'Commune-C',
    },
  ];


  provinceType: Province[] = [
    {
      name: 'province-A',
    },
    {
      name: 'province-B',
    },
    {
      name: 'province-C',
    },
  ];

  districtList: District[] = [
    {
      name: 'District-A',
    },
    {
      name: 'District-B',
    },
    {
      name: 'District-C',
    },
  ];


  schoolList: School[] = [
    {
      name: 'School-A',
    },
    {
      name: 'School-B',
    },
    {
      name: 'School-C',
    },
  ];

  classList: Class[] = [
    {
      name: 'Class-A',
    },
    {
      name: 'Class-B',
    },
    {
      name: 'Class-C',
    },
  ];


  questionList: Question[] = [
    {
      id:1,
      name: 'What Colour is the DRC Flag'
    },
    {
      id:2,
      name: 'Quel animal peut-on trouver en RDC'
    },
    {
      id:3,
      name: 'What is the size of Congo River'
    },
  ];

  
 
  constructor(private http:HttpClient,private actRoute: ActivatedRoute,private router: Router) { }

  ngOnInit(): void {

    this.campaign_code = this.actRoute.snapshot.params['id'];
    console.log('====>',this.campaign_code);

    this.http.get(environment.baseUrl+'/campaign/totaldata?id='+this.campaign_code)
      .subscribe((result)=>{
      console.log(result);
      this.response = result;
      this.question = result['totalCount']['campaignsQuestions'];
      this.totalque = result['totalCount']['campaignsQuestions'].length;
      });

  }

  

}
