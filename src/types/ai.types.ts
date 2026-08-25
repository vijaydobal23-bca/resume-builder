export interface generateSummaryBody{
  experienceLevel :string,
  skills : string[],
  jobTitle:string,

}


export interface GenerateSkillsBody{
  exprienceLevel:string,
  jobTitle:string
}


export interface GenerateProjectDescriptionBody{
  jobTitle:string,
  exprienceLevel:string,
  techStack:string[],
  
}

export interface GenerateProjectExperienceBody {
  jobTitle: string;
  exprienceLevel: string;
  yearsOfExperience:number;
  techStack: string[];
}


export interface GenerateExperienceDescriptionBody{
  exprienceLevel:string,
  jobRole:string,
  yearsOfExperience:number,
  techStack:string[]
}

export interface ImproveContentBody{
  content:string
}

export interface GenerateAtsScoreBody{
  resumeText:string,
}