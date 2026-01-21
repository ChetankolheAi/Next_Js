import mongoose from "mongoose";

interface userSchemaType{
    _id?:mongoose.Types.ObjectId,
    name?:string,
    image?:string,
    email:string,
    password?:string,
    createdAt?:Date,
    updatedAt?:Date
}
const userSchema = new mongoose.Schema<userSchemaType>({
    name:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:false,
    },
    image:{
        type:String,
    }

},{timestamps:true})

const userModel = mongoose.models.UserModel||mongoose.model('UserModel',userSchema)
                    //Check karta h ki Model mongoose me pehele se he ki nahi aagar hoga to use karo nahi to new create karo

export default userModel;
