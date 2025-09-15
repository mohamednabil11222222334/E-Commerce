
import {Schema,model} from "mongoose"


const schema= new Schema({
code:{
    type:String,
    unique:true,
    required:true,
},
expires:Date,
discount:Number,
},
{timestamps:true

})

export const Coupon =model('Coupon',schema)