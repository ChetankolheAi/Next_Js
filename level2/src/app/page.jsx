import Image from "next/image";
import Link from "next/link";
import { Poppins, Macondo, Josefin_Sans, Indie_Flower,My_Soul} from "next/font/google";

export const poppins = Poppins({ subsets: ["latin"], weight: ["200", "400", "600"] });
export const macondo = Macondo({ subsets: ["latin"], weight: "400" });
export const josefinSans = Josefin_Sans({ subsets: ["latin"], weight: ["400", "600"] });
export const indieFlower = Indie_Flower({ subsets: ["latin"], weight: "400" });
export const mysoul = My_Soul({ subsets: ["latin"], weight: "400" });

export default async function Home() {
  await new Promise((res)=>{
    setTimeout(res , 1000)
  })

  return (

    <div>
       <div className="w-screen h-[60px] fixed top-0 left-0 z-50 bg-red-500 text-white flex items-center px-6">
        <h1 className="font-bold text-[24px] text-black">Next Js</h1>
        <ul className="flex gap-5 justify-end ml-auto">
          <li className="cursor-pointer"><Link href={"/"}>Home</Link></li>
          <li><Link href={"/services"}>Services</Link></li>
          <li><Link href={"/about"}>About</Link></li>
          <li><Link href={"/contact"}>Contact</Link></li>
        </ul>
      </div>
      <div className="w-full h-[100vh] pt-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ">
      <div className="w-[100%] bg-blue-500 flex justify-center items-center ">
        <h1 className="font-bold text-[26px] font-Macondo border-2 border-white pt-4 pb-4 pr-16 pl-16 rounded-[20px] bg-black text-white
          shadow-[10px_10px_20px_rgba(0,0,0,0.3)] shadow-blue-800/100 hover:bg-white hover:text-black transition duration-300 hover:translate-y-[-5px]"
        >

        </h1>      
      </div>

      <div className="w-[100%] bg-pink-500 flex justify-center  items-center flex-col">
        <div className=" relative h-[200px] w-[200px] max-h-[200px] border-4 border-green-500 flex items-center gap-3 p-3 flex-col  justify-center rounded-[20px]">
        <Image
          src="https://images.unsplash.com/photo-1598434192043-71111c1b3f41?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          fill
          alt="Mumbai"
          className="rounded-lg object-cover"
        />
        
      </div>
        <h3 className={`${macondo.className} text-black font-bold text-[50px]`}>Mumbai Meri Jan</h3>
        <h3 className={`${josefinSans.className} text-black font-bold text-[50px]`}>Mumbai Meri Jan</h3>
        <h3 className={`${indieFlower.className} text-black font-bold text-[50px]`}>Mumbai Meri Jan</h3>
        <h3 className={`${mysoul.className} text-black font-bold text-[50px]`}>Mumbai Meri Jan</h3>
        <h1 className="font-bold te t-[26px] font-Macondo border-2 border-white pt-4 pb-4 pr-16 pl-16 rounded-[20px] bg-black text-white
          shadow-[10px_10px_20px_rgba(0,0,0,0.3)] shadow-pink-800/100 hover:bg-white hover:text-black transition duration-300 hover:translate-y-[-5px]"
        >
        <Link href={"/services"}>Services</Link>

        </h1>
      </div>

      <div className="w-[100%] bg-yellow-500 flex justify-center  items-center">
        <h1 className="font-bold text-[26px] font-Macondo border-2 border-white pt-4 pb-4 pr-16 pl-16 rounded-[20px] bg-black text-white
          shadow-[10px_10px_20px_rgba(0,0,0,0.3)] shadow-yellow-800/100 hover:bg-white hover:text-black transition duration-300 hover:translate-y-[-5px]"
        >
        <Link href={"/contact"}>Contact</Link>
        </h1>      
      </div>

      <div className="w-[100%] bg-green-500 flex justify-center  items-center">
        <h1 className="font-bold text-[26px] font-Macondo border-2 border-white pt-4 pb-4 pr-16 pl-16 rounded-[20px] bg-black text-white
          shadow-[10px_10px_20px_rgba(0,0,0,0.3)] shadow-green-800/100 hover:bg-white hover:text-black transition duration-300 hover:translate-y-[-5px]"
        >
          <Link href={"/about"}>About</Link>
      
        </h1>
      </div>

     
    </div>
    </div>
    
    
  );
}
