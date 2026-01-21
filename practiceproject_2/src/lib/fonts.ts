import React from 'react'
import { Poppins, Macondo, Josefin_Sans, Indie_Flower,My_Soul, Roboto} from "next/font/google";

export const poppins = Poppins({ subsets: ["latin"], weight: ["200", "400", "600"] });
export const macondo = Macondo({ subsets: ["latin"], weight: "400" });
export const josefinSans = Josefin_Sans({ subsets: ["latin"], weight: ["400", "600"] });
export const indieFlower = Indie_Flower({ subsets: ["latin"], weight: "400" });
export const mysoul = My_Soul({ subsets: ["latin"], weight: "400" });
export const roboto = Roboto({ subsets: ["latin"], weight: "500" });
import localFont from "next/font/local";

export const samsungSharpSans = localFont({
  src: [
    {
      path: "../assets/fonts/SamsungSans-bold.ttf",
      weight: "900",
      style: "normal",
    }
    
  ],
  variable: "--font-samsung",
});
