import mongoose from "mongoose";
import { IResume } from "@/types/resume.types";

const resumeSchema = new mongoose.Schema<IResume>({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },

  title: {
    type: String,
    default: "",
  },

  summary:{
    type:String,
    default:""
  },

  personalInfo:{
    type:{
      fullname:String,
      email:String,
      mobile:String,
      loaction:String,
      portfolio:String
    },
    default:{}
  },


  education:{
    type:[
      {institute:String,
        degree:String,
        startDate:String,
        endDate:String
      },
      
    ],
    default:[]
  },
  workExperience: {
    type: [
      {
        company: String,
        position: String,
        startDate: String,
        endDate: String,
        description: String,
      },
    ],
    default:[]
  },

  projects:{
    type:[
      {
        title:String,
        description:String,
        techStack:[String],
        githubUrl:String,
        liveUrl:String
      }
    ],
    default:[]
    
  },


  skills:{
    type:[String],
    default:[]
  },

  certifications:{
    type:[String]
  }

}, { timestamps: true });

const resumeModel = mongoose.models.resume || mongoose.model("resume", resumeSchema);
export default resumeModel;
