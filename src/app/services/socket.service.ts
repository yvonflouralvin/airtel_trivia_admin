import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';  

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  constructor(private socket: Socket) { }

  //emit event

  makeConnection() {
		this.socket.emit('connection');
    console.log('==================>Socket Connection',this.socket.emit('connection'))
	} 

  campaign(campaign_code){
    console.log('=========campaign payload =====',campaign_code);

    this.socket.emit('campaign',{campaignCode:campaign_code});
  }

  presenterStatus(presenter,campaign_code){
    this.socket.emit('presenterStatus',{presenter:presenter,campaignCode:campaign_code});
  }

  quizStart(quiz_status,campaign_code){
    this.socket.emit('quizStart',{quiz_status:quiz_status,campaignCode:campaign_code})
  }

  nextQuestion(campaign_code,question){
    this.socket.emit('nextQuestion',{campaignId:campaign_code,campaignQuestionId:question})
  }

  displayResult(question){
    this.socket.emit('displayResult',{questionId:question})
  }

  bonusStatus(bonusStatus,campaign_code){
    this.socket.emit('bonusStatus',{bonusStatus:bonusStatus,campaignCode:campaign_code})
  }

  stopCampaign(presenter,campaign_code){
    this.socket.emit('stopCampaign',{presenter:presenter,campaignId:campaign_code})
  }

  showLeaderboard(){
    this.socket.emit('showLeaderboard')
  }

  generateLeaderboard(campaign_code){
    this.socket.emit('generateLeaderboard',{campaignId:campaign_code})
  }

  finalLeaderboard(campaign_code){
    this.socket.emit('finalLeaderboard',{campaignId:campaign_code})
  }

  stopAnyCampaign(campId){
    this.socket.emit('stopAnyCampaign',{campId:campId})
  }


  // listen event

  onConnection() {
    console.log('========= On connection =====');
		return this.socket.fromEvent('connected');
	}

  campaignData(){
    return this.socket.fromEvent('campaignData');
  }

  presenterStatusData(){
    return this.socket.fromEvent('presenterStatusData');
  }

  quizStartData(){
    return this.socket.fromEvent('quizStartData');
  }

  nextQuestionData(){
    return this.socket.fromEvent('nextQuestionData');
  }

  displayResultData(){
    return this.socket.fromEvent('displayResultData');
  }

  bonusStatusData(){
    return this.socket.fromEvent('bonusStatusData');
  }

  stopCampaignData(){
    return this.socket.fromEvent('stopCampaignData');
  }

}
