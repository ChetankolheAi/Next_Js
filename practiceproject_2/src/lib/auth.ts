import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectDb from "@/lib/db";
import userModel from "@/model/user.model";
import bcrypt from "bcryptjs";
import Google from "next-auth/providers/google";

 const authOptions:NextAuthOptions={
    //Login Kaise Karoge
    providers:[  //email password :- CredentialProvider
        CredentialsProvider({
            name:"Credentials",
            credentials:{
                email:{
                    label:'Email',
                    type:'text'
                },
                password:{
                    label:'Password',
                    type:'password'
                }
            },
            async authorize(credentials,req){
                const  email =  credentials?.email;
                const password = credentials?.password;
                if(!email||!password){
                    throw new Error('Email Password Not Found')
                }
                await connectDb();
                const existUser = await userModel.findOne({email})
                if(!existUser){
                    throw new Error("User Not Found")
                }
                const Checkpass = await bcrypt.compare(password , existUser.password)
                if(!Checkpass){
                    throw new Error("Password Wrong! Try Again !")
                }

                return {
                    id:existUser._id,
                    name:existUser.name,
                    email:existUser.email,
                    image:existUser.image,
                }


            }
        }),
        Google({
            clientId:process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECERT!

        })
        
    ],
    callbacks:{
        async signIn({ account, user }) {
            if (account?.provider === "google") {
                await connectDb();
                let exituser = await userModel.findOne({email:user?.email})
                if(!exituser){
                    exituser = await userModel.create({
                        name:user.name,
                        email:user?.email
                    })
                }
                user.id = exituser._id as string

            }
            return true // Do different verification for other providers that don't have `email_verified`
        },
        async jwt({token , user}) {
            if(user){
                token.id= user.id
                token.name = user.name
                token.email = user.email
                token.image = user.image
            }
            return token
        },
        async session({session,token}){
            await connectDb(); // ✅ IMPORTANT

            const dbUser = await userModel.findOne({ email: session.user.email });

            if(dbUser){
                session.user.id= dbUser.id as string
                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                session.user.name = dbUser.name,
                session.user.email = dbUser.email,
                session.user.image = dbUser.image as string

            }
            return session
        }
    },
    session:{
        strategy:"jwt",
        maxAge:1000*60*60*24*30
    },
    pages:{
        signIn:'/login',
        error:'/login'
    },
    secret:process.env.NEXTAUTH_SECRET
}
export default authOptions;


