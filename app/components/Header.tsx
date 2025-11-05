"use client";

import { Anonymous_Pro } from "next/font/google";

const anonymousPro = Anonymous_Pro({
    subsets: ["latin"],
    weight: ["400", "700"]
});

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Header() {
    const [showHeader, setShowHeader] = useState(false);

    const handleScroll = () => {
        setShowHeader(window.scrollY > 0);
    }

    useEffect(() => {

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className="fixed z-10 w-full h-20">
            <div className={showHeader ? "show" : "hide"}></div>

            <div className={`
                ${anonymousPro.className}
                w-full h-20
                z-10
                flex flex-row
                
                justify-between
                items-center

                `}>
                <div className={`
                    ml-8
                    flex
                    items-center
                    justify-center
                    rounded-4xl
                    logo ${showHeader ? "showLogo" : "hideLogo"}
                    font-bold
                    text-xl
                    gap-1
                    `}>
                    <Image className={`${showHeader ? "invert": ""}`} src="code.svg" width={25} height={25} alt="code"/>
                    <p className={`${showHeader ? "text-white" : "text-calm-black"}`}>JL</p>
                </div>

                <div className={`
                    flex 
                    
                    w-1/5
                    mr-8

                    justify-between

                    z-10
                    
                    transition-colors
                    font-bold
                    text-2xl
                    ${showHeader ? "text-calm-black" : "text-white"}
                    `}>
                    <h1>Home</h1>
                    <h1>About</h1>
                    <h1>Projects</h1>
                    <h1>|  Contact</h1>
                </div>
            </div>
    </nav>
  );
}
