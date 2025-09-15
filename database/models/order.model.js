import { model, Schema, Types } from "mongoose";

const schema=new Schema({
    user:{type:Types.ObjectId,ref:'User'},
    OrderItems:[{
        product:{type:Types.ObjectId,ref:'Product'},
        quantity:Number,
        price:Number,

    }],
    totalPrice:Number,
    shippingAddress:{
        city:String,
        street:String,
        phone:String
    },
    paymentType:{
        type:String,
        enum:['cash','card'],
        default:'cach'
    },
    isPaid:{
        type:Boolean,
        default:false
    },
    paidAt:Date,
    isDelivered:{
        type:Boolean,
        default:false
    },
    deliveredAt:Date

  },{ timestamps:true,versionKey:false })


export const Order=model('Order',schema)