import { Question } from "./Question"

export class QuestionApiResp{
    respCode!: number
    message!: string
    savedQa!: Question[]
  }