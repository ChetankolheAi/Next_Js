'use client'
import React from 'react'
import Image from "next/image";
import { FaPencilAlt } from "react-icons/fa";

import { poppins, macondo ,roboto ,josefinSans } from "@/lib/fonts";
import { useRouter  } from "next/navigation";
import { samsungSharpSans } from "@/lib/fonts";
import { signOut, useSession } from 'next-auth/react';
import { HiH1 } from 'react-icons/hi2';

function HomePage() {
    const router = useRouter()
    const {data}  = useSession()
    console.log(data)
    const handleSignout = async ()=>{
      try {
           await signOut()

      } catch (error) {
        
      }
    }
  return (
    <div className='bg-gray-100 h-auto w-screen pt-[140px] flex justify-center flex-col items-center gap-10'>
 
    {data ? <div className='relative w-full max-w-md border-2 border-gray-200 rounded-2xl p-8 items-center flex flex-col justify-center gap-5 bg-white z-[1] hover:scale-103 transition duration-300'>
      <FaPencilAlt size={22}  color='black-500' className='absolute right-[20px] top-[20px]' onClick={()=>router.push("/edit")}/>
    
        {data.user.image && <div className='relative h-[150px] w-[150px]  border-[2px] border-gray-400 rounded-full overflow-hidden '>
          <Image src={data.user.image} fill alt='profile image'/></div>}
          <div className='flex flex-col justify-center items-center'>
            {data.user.name&& <h1 className={`${josefinSans.className} text-[20px] font-medium`}>{data.user.name}</h1>}
            {data.user.email&& <h1>{data.user.email}</h1>}
          </div>
          <button className={`${josefinSans.className} w-full h-[40px] bg-gray-100  rounded-2xl items-center hover:bg-gray-200 `} onClick={handleSignout}>SignOut</button>
    </div>:<h1>Loading.....</h1>}



      <div className='grid grid-cols-5 pt-7 pl-6 gap-6'>
        <div className={`${samsungSharpSans.className} h-[300px] w-[300px] bg-white flex justify-center items-center flex-col text-[20px]`}>
            <h1>Galaxy S25</h1>
          <Image
            src="/S25.png"
            width={150}
            height={150}
            alt="Mumbai"
            className="rounded-lg  w-lg hover:scale-110 transition duration-300"
          />

        </div>
        <div className={`${samsungSharpSans.className} h-[300px] w-[300px] bg-white flex justify-center items-center flex-col text-[20px]`}>
            <h1>Galaxy Buds3 Pro</h1>
            <Image src="https://images.samsung.com/is/image/samsung/p6pim/in/2407/gallery/in-galaxy-buds3-pro-r630-sm-r630nzaainu-542134810?$Q90_1368_1094_F_JPG$" width={150} height={150} alt="Mumbai"
            className="rounded-lg w-lg hover:scale-110 transition duration-300"/>
        </div>
        <div className={`${samsungSharpSans.className} h-[300px] w-[300px] bg-white flex justify-center items-center flex-col text-[20px]`}>
            <h1>Galaxy Book5</h1>
            <Image src="https://images.samsung.com/is/image/samsung/p6pim/in/np750xhd-kd1in/gallery/in-galaxy-book5-15-inch-np750-np750xhd-kd1in-548012341?imbypass=true" width={150} height={150} alt="Mumbai"
            className="rounded-lg w-lg hover:scale-110 transition duration-300"/>
        </div>
        <div className={`${samsungSharpSans.className} h-[300px] w-[300px] bg-white flex justify-center items-center flex-col text-[20px]`}>
            <h1>Galaxy Watch8</h1>
            <Image src="https://images.samsung.com/is/image/samsung/p6pim/in/f2507/gallery/in-galaxy-watch8-l320-sm-l320nzsains-547660098?$Q90_2052_1641_JPG$" width={150} height={150} alt="Mumbai"
            className="rounded-lg w-lg hover:scale-110 transition duration-300"/>
        </div>
        <div className={`${samsungSharpSans.className} h-[300px] w-[300px] bg-white flex justify-center items-center flex-col text-[20px]`}>
            <h1>Neo QLED</h1>
            <Image src="https://images.samsung.com/is/image/samsung/p6pim/in/qa55qn70faulxl/gallery/in-qled-qn70f-qa55qn70faulxl-547298350?$Q90_1368_1094_F_JPG$" width={150} height={150} alt="Mumbai"
            className="rounded-lg w-lg hover:scale-110 transition duration-300"/>
        </div>
      </div>
      
    </div>
  )
}

export default HomePage