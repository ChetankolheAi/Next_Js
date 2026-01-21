"use client"
import { signIn, useSession } from "next-auth/react";
import { useRouter  } from "next/navigation";
import React,{useState} from "react";
import { FcGoogle } from "react-icons/fc";

function Login() {
    const[email , setEmail] = useState("")
    const[password , setPassword] = useState("")
    const router = useRouter()
    const session = useSession();
    console.log(session);

    const handleSignIn=async (e)=>{
        e.preventDefault()
        try {
            const result = await signIn('credentials',{
                email,password,redirect:false
            })
            console.log(result)
            router.push("/")
        } catch (error) {
            console.log(error)
            throw new Error(error);
        }
    }
  return (
    <div className="h-screen w-screen flex justify-center items-center bg-black">
      <form className="flex flex-col gap-5 border-2 border-white rounded-xl p-10 w-[350px] bg-gray-900" onSubmit={handleSignIn}>
        <h1 className="text-3xl font-medium text-white text-center">Login</h1>


        <input
          type="email"
          placeholder="Enter Email"
          className="py-3 px-2 border-b-2 border-white bg-transparent text-white placeholder-gray-300 outline-none"
          onChange={(e)=>setEmail(e.target.value)}
          />

        <input
          type="password"
          placeholder="Enter Password"
          className="py-3 px-2 border-b-2 border-white bg-transparent text-white placeholder-gray-300 outline-none"
          onChange={(e)=>setPassword(e.target.value)}
        />
        <div className='ml-1 flex gap-1 items-center justify-center'>
            <p className='text-sm  placeholder-white text-white' >New User?</p> <a className=' text-white hover:text-violet-500 hover:cursor-pointer' onClick={()=>
                    router.push("/register")}>register</a>
        </div>
        <button className="bg-black text-white py-2 rounded-lg hover:bg-gray-700 transition duration-300">
          Submit
        </button>
        <div className='ml-1 flex gap-1 items-center justify-center'>
            <hr className='flex-grow  border-gray-500'/>
            <span className='text-white'>OR</span>
            <hr className='flex-grow border-gray-500'/>
        </div>
         <div className=' w-[100%] ' >
            <button type='button' className='text-white border-[2px] border-gray-500 rounded-[10px] flex justify-center items-center gap-5  pt-2 pb-2 pl-1 pr-1 w-[100%] hover:bg-white hover:text-black hover:cursor-pointer ' onClick={async()=>{
                await signIn('google',{
                    callbackUrl:"/"
                })
           }}>
                <FcGoogle/> Signup With Google
            </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
