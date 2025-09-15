
import {Schema,model,Types} from "mongoose"


const schema= new Schema({

    title: {
        type: String,
        unique: true,
        trim: true,
        required: [true, 'name is required'],
        minLength: [2, 'too short category name']
      },
      
    slug:{
        type:String,
        lowercase:true,
        required:true,
    },
description:{
    type:String,
    minLength:30,
    maxLength:2000,
},
imageCover:String,
images:[String],
price:{
    type:Number,
    required:true,
    min:0,
},
priceAfterDescount:{
    type:Number,
    required:true,
    min:0,
},
sold:Number,
stock: {
    type: Number,
    required: [true, "stock is required"],
    min: 0,
    default: 0
  }
  
  
,
category:{
    type:Types.ObjectId,
    ref:"category" ,
},
subCategory:{
    type:Types.ObjectId,
    ref:"subCategory",
},
brand:{
    type:Types.ObjectId,
    ref:"brand",
},
rateAvg:{
    type:Number,
    min:0,
    max:5,
},
rateCount:Number,
createdBy:{
    type:Types.ObjectId,
    ref:"User" 
}
},
{timestamps:true,toJSON: { virtuals: true }})


schema.virtual('myReviews', {
    ref: 'Review',
    localField: '_id',
    foreignField: 'product',
    justOne: true
  });
  
schema.pre('findOne',function(){
    this.populate("myReviews")
     
     })

schema.post('init',function(doc){

   if(doc.imageCover) doc.imageCover=process.env.BASE_URL +"products/"+doc.imageCover
    
 if( doc.images) doc.images=doc.images.map(img=>process.env.BASE_URL +"products/"+img)
    
    })
    
export const Product =model('Product',schema)

//node2
//RcWxKzzD2NLTmzYa