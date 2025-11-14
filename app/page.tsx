"use client";

import { useEffect, useRef } from "react";

import ContactBox from "./components/ContactBox";
import Donut from "./components/Donut";
import Header from "./components/Header";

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
import Projects from "./components/projects";

const ibm_plex_mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"]
});

export default function Home() {
  const dots = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!dots.current) return; 

    for (let i = 0; i < 15; i++) {
      dots.current.innerHTML += `${". ".repeat(30)}<br/>`;
    
    console.log("hrer");
    }
  }, []);

  return (<div className="h-full">
    <section id="home" className="h-screen bg-dark-purple overflow-hidden">
      <Header/>
      <ContactBox/>

        <div className="flex justify-between">
          <div className="flex flex-col align-middle justify-center ml-16">
            <div className={`
              ${anonymousPro.className}
              z-0 absolute
              left-8
              opacity-75
              
              text-calm-black
              [text-shadow:1px_1px_4px_#000000BB]
              text-2xl 

              tracking-widest 
              select-none cursor-default
              `} ref={dots}></div> {/* dot background thing */}
            <p className={`${anonymousPro.className} text-3xl z-0`}>Hi, my name is</p>
            <h1 className={`${anton_sc.className} text-[128px] text-calm-black z-10`}>Jacob Lindborg</h1>
            <h4 className={`${anonymousPro.className} text-3xl font-bold z-0`}>Web developer in finland</h4>
          </div>
          <div className="mr-64"><Donut/></div>
        
        </div>
    </section>
            
    <section id="about" className={`
      flex flex-col
      items-center
      justify-center
      h-1/4
      text-left
    `}>
      <h1 className={`${anton_sc.className} text-7xl`}> About </h1>
      <p className={`${anonymousPro.className} text-xl w-2/3 mt-8`}> Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque 
      faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi 
      pretium tellus duis convallis. Tempus leo eu aenean sed diam urna 
      tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. 
      Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit  
      semper vel class aptent taciti sociosqu. Ad litora torquent per conubia 
      nostra inceptos himenaeos. </p>
    </section>

    <Projects/>
  </div>)
}