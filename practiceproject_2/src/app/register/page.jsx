"use client"
import React ,{useState } from 'react'
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";



const inputCSS = 'pt-4 pr-4 pb-4 pl-2 border-b-[2px] border-white  font-medium placeholder-white text-white hover:cursor-pointer'
function Register() {
    const[name , setName] = useState("");
    const[email , setEmail] = useState("");
    const[password , setPassword] = useState("");
    const router = useRouter()
    const handleRegister=async (e)=>{
        e.preventDefault()
        try {
            const result = await axios.post('/api/auth/register',{
                name , email , password
            })
            console.log(result);
            router.push("/login")
        } catch (error) {
            console.log(error)
        }
    }
    return (
    <div className='h-screen w-screen flex justify-center items-center flex-col gap-4 bg-black'>
        <h1>{name}{email}{password}</h1>
        <h1 className='text-[30px] font-medium text-white'>Register</h1>
        <form onSubmit={handleRegister} className='flex flex-col gap-4 border-[2px] border-white rounded-[10px] p-10 pl-5 w-sm bg-gray-900'>
            <input 
                className={inputCSS} 
                type="name" 
                placeholder='Enter Name'
                onChange={(e)=>setName(e.target.value)}/>
            <input 
                className={inputCSS} 
                type="email" 
                placeholder='Enter Email'
                onChange={(e)=>setEmail(e.target.value)}/>
            <input 
                className={inputCSS} 
                type="password" 
                placeholder='Enter Password' 
                onChange={(e)=>setPassword(e.target.value)}/>

            
            <div className='ml-1 flex gap-1 items-center justify-center'>
                <p className='text-sm  placeholder-white text-white' >Already have Account?</p> <a className=' text-white hover:text-violet-500 hover:cursor-pointer' onClick={()=>
                    router.push("/login")}>Login</a>
            </div>
            <button className='bg-black text-white  pt-2 pb-2 pl-1 pr-1 rounded-[10px] ml-1  hover:bg-gray-500 cursor-pointer'>Submit</button>
            <div className='ml-1 flex gap-1 items-center justify-center'>
                <hr className='flex-grow  border-gray-500'/>
                <span className='text-white'>OR</span>
                <hr className='flex-grow border-gray-500'/>
            </div>
            <div className=' w-[100%] ' >
                <button type='button' className='text-white border-[2px] border-gray-500 rounded-[10px] flex justify-center items-center gap-5  pt-2 pb-2 pl-1 pr-1 w-[100%] hover:bg-white hover:text-black hover:cursor-pointer ' onClick={()=>signIn('google',{
                   callbackUrl:"/"
                })}>
                    <FcGoogle/> Signup With Google
                </button>
            </div>
        </form>
    </div>
  )
}

export default Register