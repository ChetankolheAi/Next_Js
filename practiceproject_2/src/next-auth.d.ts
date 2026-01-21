import { Session } from "inspector/promises";
import { DefaultSession } from "next-auth";

declare module "next-auth"{
    interface Session{
        user:{
            id:string
        }& DefaultSession['user']
    }
}
export{}