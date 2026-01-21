'use client'
import React from 'react'
import { SiSamsung  } from "react-icons/si";
import { FaSearch } from "react-icons/fa";
import { CiShoppingCart,CiUser  } from "react-icons/ci";

import { poppins, macondo ,roboto } from "@/lib/fonts";
import { useRouter  } from "next/navigation";
const linkCSS = `${roboto.className} hover:text-blue-900`

function Navbar() {
        const router = useRouter()

  return (
    <nav className='fixed top-0  bg-white w-screen flex gap-20 items-center  pl-[40px] z-[10] '>
        <h1 className=' cursor-pointer' onClick={()=>router.push("/")}>
          <SiSamsung 
          size={100}/>
        </h1>
        <ul className='flex gap-10 font-medium cursor-pointer'>
          <li className={linkCSS}>shop</li>
          <li className={linkCSS}>mobile</li>
          <li className={linkCSS}>monitors</li>
          <li className={linkCSS}>laptops</li>
        </ul>

        <div className='flex justify-center items-center ml-auto gap-4 pr-6'>

          <div className='flex justify-center items-center gap-5 bg-gray-100 rounded-[50px] pt-2 pb-2 pl-5 ml-auto '>
            <span><FaSearch
            color='gray-900'/></span>
            <input className='text-[20px]' type="text" placeholder='Search'/>
          </div>
          <div id='cart'><CiShoppingCart size={40}/></div>
          <div id='profile' onClick={()=>{
            router.push("/login")
          }}><CiUser size={35}/> </div>
        </div>
    
        
      </nav>
  )
}

export default Navbar