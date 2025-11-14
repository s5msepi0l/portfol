"use client";

import { useEffect, useRef, useState } from "react";
import { Anonymous_Pro } from "next/font/google";

const anonymousPro = Anonymous_Pro({
    subsets: ["latin"],
    weight: ["400", "700"]
});


export default function Donut() {
    const containerRef = useRef<HTMLPreElement>(null);

    useEffect(() => {
        let A = 0, B = 0;
        const width =  50;
        const height = 50;
        const R1 = 1;
        const R2 = 2;
        const K2 = 5;
        const K1 = width * K2 * 3 / (8 * (R1 + R2));

        let animationFrameId: number;
        const mouse = {x: 0, y: 0, isMouseDown: false};

        window.addEventListener("mousedown", (e) => {
            mouse.isMouseDown = true;
        });

        window.addEventListener("mouseup", (e) => {
            mouse.isMouseDown = false;
        });
        
        window.addEventListener("mousemove", (e) => {
            //console.log(e);
        mouse.x = e.clientX - window.innerWidth / 2;
        mouse.y = e.clientY - window.innerHeight / 2;
                })

        const renderFrame = () => {
        const output = Array(width * height).fill(" ");
        const zbuffer = Array(width * height).fill(0);

        for (let j = 0; j < 6.28; j += 0.07) {
            for (let i = 0; i < 6.28; i += 0.02) {
            const cosA = Math.cos(A), sinA = Math.sin(A);
            const cosB = Math.cos(B), sinB = Math.sin(B);
            const cosI = Math.cos(i), sinI = Math.sin(i);
            const cosJ = Math.cos(j), sinJ = Math.sin(j);

            const circleX = R2 + R1 * cosI;
            const circleY = R1 * sinI;

            const x = circleX * (cosB * cosJ + sinA * sinB * sinJ) - circleY * cosA * sinB;
            const y = circleX * (sinB * cosJ - sinA * cosB * sinJ) + circleY * cosA * cosB;
            const z = K2 + cosA * circleX * sinJ + circleY * sinA;
            const ooz = 1 / z;

            const xp = Math.floor(width / 2 + K1 * ooz * x);
            const yp = Math.floor(height / 2 - K1 * ooz * y);
            const idx = xp + yp * width;

            const L = cosJ * cosI * sinB - cosA * cosI * sinJ - sinA * sinI + cosB * (cosA * sinI - cosI * sinA * sinJ);

            if (idx >= 0 && idx < width * height) {
                if (ooz > zbuffer[idx]) {
                zbuffer[idx] = ooz;
                const luminance_index = Math.floor((L + 1) * 4.5);
                //.,-~:;=!*#$@
                //"'.\'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$'"
                const chars = ".,-~:;=!*#$@";
                output[idx] = chars[Math.max(0, Math.min(chars.length - 1, luminance_index))];
                }
            }
            }
        }

        if (containerRef.current) {
            containerRef.current.textContent = "";
            for (let i = 0; i < height; i++) {
            containerRef.current.textContent += output.slice(i * width, (i + 1) * width).join("") + "\n";
            }
        }

        //console.log(mouse);

        A += 0.02 + (0.00007 * mouse.y) * (mouse.isMouseDown ? 2 : 1);
        B += 0.04 + (0.00009 * mouse.x) * (mouse.isMouseDown ? 1.7 : 1);


        animationFrameId = requestAnimationFrame(renderFrame);
        };

        animationFrameId = requestAnimationFrame(renderFrame);

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

  return (
    <div className="rotate-90 z-20 select-none">
        
        <pre
      ref={containerRef}
      className={`${anonymousPro.className} overflow-hidden w-full origin-left text-rose-950`}
      style={{
        // monospace makes each character spacing uniform but I kinda like the weird effect
        // that using other fonts does
        fontFamily: "sans-serif",
        lineHeight: "20px",
        fontSize: "15px",
        whiteSpace: "pre",
      }}
    />
    </div>
  );
}
