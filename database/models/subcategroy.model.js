
import {Schema,model,Types} from "mongoose"


const schema= new Schema({

    name:{
        type:String,
        unique:[true,'name is required'],
        trim:true,
        required:true,
        minLenght:[2,'too short category name']
    },
    slug:{
        type:String,
        lowercase:true,
        required:true,
    },
 category:{
    type:Types.ObjectId,
    ref:"category" 
 },
 createdBy:{
    type:Types.ObjectId,
    ref:"User" 
}

},
{timestamps:true

})

export const SubCategory =model('SubCategory',schema)