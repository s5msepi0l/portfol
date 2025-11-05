"use client";

import { useRef, useEffect, useState } from "react";

export default function ShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Track mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // --- Vertex shader (pass-through) ---
    const vertexShaderSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;

      void main() {
          v_uv = a_position * 0.5 + 0.5; // map [-1,1] to [0,1]
          gl_Position = vec4(a_position, 0, 1);
      }
    `;

    // --- Fragment shader (inverts pixels around mouse) ---
    const fragmentShaderSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform vec2 u_mouse;
      uniform vec2 u_resolution;

      void main() {
          vec2 pixelPos = v_uv * u_resolution;
          float dist = distance(pixelPos, u_mouse);

          vec3 baseColor = vec3(v_uv, 0.5); // example background gradient
          if (dist < 50.0) { // 50 px radius
              baseColor = 1.0 - baseColor; // invert color
          }

          gl_FragColor = vec4(baseColor, 1.0);
      }
    `;

    // --- Compile shader helper ---
    function compileShader(type: number, source: string) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
      }
      return shader;
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = compileShader(
      gl.FRAGMENT_SHADER,
      fragmentShaderSource
    );

    const program = gl.createProgram()!;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);

    // --- Fullscreen quad ---
    const buffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1, 
         1, -1, 
        -1,  1, 
        -1,  1, 
         1, -1, 
         1,  1
      ]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // --- Uniform locations ---
    const mouseLoc = gl.getUniformLocation(program, "u_mouse")!;
    const resLoc = gl.getUniformLocation(program, "u_resolution")!;

    function render() {
      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouse.x, canvas.height - mouse.y); // invert y

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      requestAnimationFrame(render);
    }
    render();
  }, [mouse]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "1vw",
        height: "1vh",
        pointerEvents: "none",
        zIndex: 999,
      }}
    />
  );
}
