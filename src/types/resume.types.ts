import { Types } from "mongoose"

export interface IPersonalInfo{
  fullname:string,
  email:string,
  mobile:string,
  loaction:string,
  github:string,
  linkdin:string,
  portfolio:string
}


export interface IWorkExprience {
  company:string,
  position:string,
  startDate:string,
  endDate:string,
  description:string,
}

export interface IProjects{
  title:string,
  description:string,
  githubUrl:string,
  liveLink:string
  techStack:string[]
}

export interface IEduction{
  institute:string,
  degree:string,
  startDate:string,
  endDate:string

}


export interface IResume{
  _id?:string,
  user_id:Types.ObjectId,
  title:string,
  summary:string,
  personalInfo:IPersonalInfo
  workExperience?:IWorkExprience[],
  skills :string[],
  projects:IProjects[],
  education:IEduction[],
  certifications?:string[],
  createdAt?:Date,
  updatedAt?:Date

}