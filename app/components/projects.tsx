"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { Anton_SC } from "next/font/google";

const anton_sc = Anton_SC({
  subsets: ["latin"],
  weight: ["400"]
});

import { Source_Code_Pro } from "next/font/google";

const source_sans = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"]
});


type element = {
    type: string
    name: string
    description: string
    url: string
};

export default function Projects() {
    const [projects, setProjects] = useState<element[]>([]);
    const [projectDisplay, setProjectDisplay] = useState<element>();
    
    const [index, setIndex] = useState(0);

    useEffect(() => {
        let tmp = {
                type: "web game",
                name: "memory test",
                description: "Nextjs game to test visual memory",
                url: "https://github.com/s5msepi0l/memoryTest"
        };

        setProjects([tmp]);

        setProjectDisplay(tmp);

        /*
            setProjects(Array(5).fill({
                type: "web app",
                name: "memory test",
                description: "memory test",
                url: "https://github.com/s5msepi0l/memoryTest"
            }));*/

    }, []);



    useEffect(() => {
        console.log(index);
    }, [index]);

    return (
    <section id="projects" className={`
        h-3/11
        flex flex-col
        items-center
        text-center
        justify-between
    `}>
        <h1 className={`${anton_sc.className} text-6xl`}>Projects</h1>

        <div className={`
            flex
            justify-between
            w-2/3
            items-center
        `}>
            <div className={`${source_sans.className}`}>
                <h3 className="text-4xl font-light ">{projectDisplay?.type}</h3>
                <h1 className="text-5xl mb-8">{projectDisplay?.name}</h1>
                <h4 className="text-2xl mb-16 text-gray-200">{projectDisplay?.description}</h4>

                <a className="text-2xl font-light flex items-center justify-center" target="_blank" href={projectDisplay?.url}>View source code
                    <Image className="invert" height={25} width="25" alt="arrow" src="arrow.svg"/>
                </a>
                
            </div>

            <div className={`
                ml-16

                bg-gray-500
                w-250
                h-120

                flex justify-between
                rounded-xl
                `}
                
                style={{
                    backgroundImage: 'url("/projects/memory.png")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}

            >
                <Image
                    src="/next.svg"
                    width= {35}
                    height={35}
                    alt="arrow"
                    onClick={() => {
                        if (index === 0)setIndex(projects.length - 1);
                        else setIndex(index)
                    }}
                    className="text-black rotate-180"
                />

                <Image
                    src="/next.svg"
                    width= {35}
                    height={35}
                    alt="arrow"
                    onClick={() => {
                        if (index === projects.length - 1) setIndex(0);
                        else setIndex(index+1);
                    }}
                    className=" "
                />
            </div>
        </div>
        
        <div style={{width: `${projects.length * 15}px`}} className={`flex items-center justify-between`}>
            {projects.map((_, i) => (
                <div key={i} className={`bg-[#D9D9D9] ${(index === i) ? "w-4 h-4" : "w-3 h-3"} rounded-full`}></div>
            ))}
        </div>
    </section>);
}