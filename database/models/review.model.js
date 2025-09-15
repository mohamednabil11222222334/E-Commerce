
import {Schema,model,Types} from "mongoose"


const schema= new  Schema({
    comment:String,
    user:{
        type:Types.ObjectId,
        ref:"user",
        required:true,
    },
    product:{
        type:Types.ObjectId,
        ref:"product",
        required:true,
    },
    rate:{
        type:Number,
        min:0,
        max:5,
        required:true
    },

},
{timestamps:true,

})


export const Review  =model('Review',schema)