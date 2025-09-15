import { model, Schema,Types } from "mongoose";
import bcrypt from "bcrypt";
import  joi  from "joi";

const schema= new Schema({

    name:{
       type: String,
       required:true
    },
    email:String,
    password:String,
    isPlocked:{
        type:Boolean,
        default:false,

    },
   
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'       



},
passwordChangedAt:Date,

wishList:[{type:Types.ObjectId,ref:"product"}],
addresses:[{
    city:String,
    phone:String,
    street:String,
}]
},{
     timestamps:true

})
schema.pre('save', function(next) {
    if (this.isModified("password") && this.password) {
        this.password = bcrypt.hashSync(this.password, 8);
    }
    next();
});

schema.pre('findOneAndUpdate', function(next) {
    if (this._update.password) {
        this._update.password = bcrypt.hashSync(this._update.password, 8);
    }
    next();
});


export const User=model('User',schema)