import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';
import { Observable, Subject } from 'rxjs';
import { LoaderService } from './loader.service';

@Injectable({ providedIn: 'root' })
export class UserService {

   isLoading: Subject<boolean> = this.loader.isLoading;

   constructor(private http: HttpClient, private loader: LoaderService,) { }

   //----------------Dashboard API's--------------------//

   getAllUsersCount(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/user/getAllUserCount');
   }

   getAllStudentsCount(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/user/getStudentUserCount');
   }

   getAllEducatorsCount(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/user/getEducatorUserCount2');
   }

   getAllSchoolCount(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/school/schoolCount');
   }

   getAllCampaignCount(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/campaigns/allCount');
   }

   getAllProvinceCount(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/province/allCount');
   }

   getAllCampaignCode(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/campaigns/campaign-code');
   }

   getAllSpecialCampaignCode(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/special-camp/campaign-code');
   }

   getUserCountById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/user/getUserCountByCampaignId?CamQuesId=';
      return this.http.get(url + id);
   }

   getAllSchoolRank(): Observable<any> {
      return this.http.get(environment.baseUrlD + '/school/schoolRank');
   }

   getAllSchoolRankById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/school/schoolRankByCampaign?CamQuesId=';
      return this.http.get(url + id);
   }

   getUserRankById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/user/getUserCountByCampaignId?CamQuesId=';
      return this.http.get(url + id);
   }

   getTotalCampQueById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/campQuest/byId?CamQuesId=';
      return this.http.get(url + id);
   }

   correctQuePercentageById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/campQuest/correctquesPercent?CamQuesId=';
      return this.http.get(url + id);
   }

   incorrectQuePercentageById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/campQuest/inCorrectquesPercent?CamQuesId=';
      return this.http.get(url + id);
   }

   getSchoolCountById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/school/schoolCountByCampaign?CamQuesId=';
      return this.http.get(url + id);
   }

   getProvinceCountById(id: any): Observable<any> {
      let url = environment.baseUrlD + '/province/provinceCountByCampaign?CamQuesId=';
      return this.http.get(url + id);
   }

   //--------------------UserDetails-----------------//

   getUsersData(request): Observable<any> {
      let url = environment.baseUrl + '/user/getregister?'
      return this.http.get(url + request);
   }

   //--------------------Province-----------------//

   getProvinceData() {
      return this.http.get(environment.baseUrl + '/province/getAllProvince');
   }


}