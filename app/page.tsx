import ContactBox from "./components/ContactBox";
import Donut from "./components/Donut";
import Header from "./components/Header";
import ShaderEffect from "./components/shaderEffect";

import { Anonymous_Pro } from "next/font/google";

const anonymousPro = Anonymous_Pro({
    subsets: ["latin"],
    weight: ["400", "700"]
});

import { Anton_SC } from "next/font/google";

const anton_sc = Anton_SC({
  subsets: ["latin"],
  weight: ["400"]
});

import { IBM_Plex_Mono } from "next/font/google";

const ibm_plex_mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"]
});

export default function Home() {
  return (<div className="h-full">
    <section className="h-screen bg-dark-purple overflow-hidden">
      <Header/>
      <ContactBox/>

        <div className="flex justify-between">
          <div className="flex flex-col align-middle justify-center ml-16">
            <div ></div> {/* dot background thing */}
            <p className={`${anonymousPro.className} text-3xl`}>Hi, my name is</p>
            <h1 className={`${anton_sc.className} text-[128px] text-calm-black`}>Jacob Lindborg</h1>
            <h4 className={`${anonymousPro.className} text-3xl font-bold`}>Web developer in finland</h4>
          </div>
          <div className="mr-64"><Donut/></div>
        
        </div>
    </section>
  </div>)
}