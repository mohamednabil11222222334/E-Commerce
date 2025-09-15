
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
        lowercase:true,
        required:true,
    },
    logo:String,
createdBy:{
    type:Types.ObjectId,
    ref:"User" 
}
},
{timestamps:true

})

schema.post('init',function(doc){

    doc.logo=process.env.BASE_URL +"brands/"+doc.logo
    

})

export const Brand =model('Brand',schema)