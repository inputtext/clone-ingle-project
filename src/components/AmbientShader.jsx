import { useEffect, useRef } from "react";

const vertexSource = "attribute vec2 a_position;\nvoid main(){ gl_Position = vec4(a_position, 0.0, 1.0); }";

const fragmentSource = [
  "precision highp float;",
  "uniform vec2 u_resolution;",
  "uniform float u_time;",
  "float field(vec2 p, vec2 center, float strength){ vec2 d=p-center; return exp(-dot(d,d)*strength); }",
  "void main(){",
  "  vec2 uv=gl_FragCoord.xy/u_resolution.xy;",
  "  vec2 p=(uv-0.5)*vec2(u_resolution.x/u_resolution.y,1.0);",
  "  float t=u_time*0.12;",
  "  vec2 blueA=vec2(sin(t*0.8)*0.48-0.28,cos(t*0.65)*0.32+0.12);",
  "  vec2 blueB=vec2(cos(t*0.53)*0.55+0.25,sin(t*0.75)*0.28-0.18);",
  "  vec2 violet=vec2(sin(t*0.42+2.0)*0.45,cos(t*0.6+1.2)*0.28);",
  "  vec2 cyan=vec2(cos(t*0.36+2.5)*0.52,sin(t*0.49+0.8)*0.3);",
  "  float b1=field(p,blueA,3.1);",
  "  float b2=field(p,blueB,3.8);",
  "  float v1=field(p,violet,4.6);",
  "  float c1=field(p,cyan,5.0);",
  "  vec3 color=vec3(0.008,0.012,0.026);",
  "  color+=vec3(0.07,0.18,0.72)*b1;",
  "  color+=vec3(0.22,0.12,0.68)*v1;",
  "  color+=vec3(0.02,0.32,0.48)*c1;",
  "  color+=vec3(0.06,0.12,0.36)*b2;",
  "  float vignette=1.0-smoothstep(0.12,1.15,length(p*vec2(0.85,1.1)));",
  "  color*=0.62+vignette*0.38;",
  "  gl_FragColor=vec4(color,1.0);",
  "}"
].join("\n");

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create WebGL shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Shader compilation failed.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

export default function AmbientShader() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      canvas.classList.add("shader-fallback");
      return undefined;
    }

    let program;
    let frameId = 0;
    let disposed = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();

    try {
      const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
      const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
      program = gl.createProgram();
      if (!program) throw new Error("Unable to create WebGL program.");

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || "Program linking failed.");
      }

      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);

      const position = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const resolution = gl.getUniformLocation(program, "u_resolution");
      const time = gl.getUniformLocation(program, "u_time");

      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
        const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
          gl.uniform2f(resolution, width, height);
        }
      };

      const draw = (now) => {
        if (disposed) return;
        resize();
        gl.uniform1f(time, reducedMotion ? 0 : (now - startTime) / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (!reducedMotion) frameId = requestAnimationFrame(draw);
      };

      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      resize();
      draw(startTime);

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        observer.disconnect();
        if (program) gl.deleteProgram(program);
        if (buffer) gl.deleteBuffer(buffer);
      };
    } catch {
      canvas.classList.add("shader-fallback");
      if (program) gl.deleteProgram(program);
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} className="ambient-shader" aria-hidden="true" />;
}