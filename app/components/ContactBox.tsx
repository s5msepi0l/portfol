"use client";

import { useEffect, useState, useRef } from "react"
import Image from 'next/image'

import Link from "next/link";

import { Anonymous_Pro } from "next/font/google";
const anonymousPro = Anonymous_Pro({
    subsets: ["latin"],
    weight: ["400", "700"]
});


// TODO 
//   Fix styling issues (animation loop and stripe wrap alignment)
//   Add some kinda way to close it
export default function ContactBox() {
    return (<div className="
        w-1/7 h-1/6
        contactBox
        flex
        justify-center
        items-center
        p-3
        ">
        <div className="
            bg-calm-black
            w-full h-full
            
            flex flex-col 
            items-center
            justify-around
            ">
            <p className={`
                ${anonymousPro.className}
                w-4/5
                mt-4

                bg-white
                rounded-md
                shadow-md
                shadow-black

                text-black
                text-center
                text-xl

                font-bold

                `}>Get in touch !</p>

                <div className="flex justify-between w-1/2 invert">
                    <a target="_blank" href="https://github.com/s5msepi0l">
                        <Image
                            src = "github.svg" 
                            width = {45}
                            height = {45}
                            alt="github"
                        />
                    </a>
                    <a href="mailto:jacob.lindborg@outlook.com">
                        <Image 
                            src = "email.svg" 
                            width = {45}
                            height = {45}
                            alt="email"
                        />
                    </a>
                </div>
        </div>
    </div>)
}