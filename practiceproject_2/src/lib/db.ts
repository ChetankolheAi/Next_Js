import { connect } from "mongoose";

const mongoUrl = process.env.MONGODB_URL
if(!mongoUrl){
    throw new Error("MongoDb URL Not Found");
}
let cached = global.mongoose
if(!cached){
    cached = global.mongoose = {conn:null,promise:null}
}

const connectDb = async()=>{
    if(cached.conn){ //Check is connection Already Exists //if yes return Connection else //Wait for Pending Promise and Assign the result of the promise to Connection
        console.log("Cached Db Connected")
        return cached.conn
    }
    if(!cached.promise){
        cached.promise =  connect(mongoUrl).then(
            (c)=>c.connection
        )
    }
    try{
        cached.conn = await cached.promise
        console.log("Db Connected")
        
    }catch(error){
        throw error;
    }
    return cached.conn
}
export default connectDb;