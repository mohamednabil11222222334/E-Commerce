
import {Schema,model,Types} from "mongoose"


const schema= new Schema({

    name:{
        type:String,
        unique:[true,'name is required'],
        trim:true,
        required:true,
        minLenght:[2,'too short categeory name']
    },
    slug:{
        type:String,
        unique:[true,'name is required'],
        lowercase:true,
        required:true,
    },
    image:String,
    createdBy:{
        type:Types.ObjectId,
        ref:"User" 
    }
},
{timestamps:true    }) 


    schema.post('init',function(doc){

      if(  doc.image)  doc.image=process.env.BASE_URL +"categories/"+doc.image
        
   
    })
        

     

export const Category =model('Category',schema)