import { useEffect, useRef } from "react";

const vertexSource = [
  "attribute vec2 a_position;",
  "void main() {",
  "  gl_Position = vec4(a_position, 0.0, 1.0);",
  "}"
].join("\n");

const fragmentSource = [
  "precision highp float;",
  "uniform vec2 u_resolution;",
  "uniform float u_time;",
  "float hash(vec2 p) {",
  "  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);",
  "}",
  "void main() {",
  "  vec2 pixelSize = vec2(7.0, 9.0);",
  "  vec2 pixelPosition = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);",
  "  vec2 cell = floor(pixelPosition / pixelSize);",
  "  vec2 cellUv = fract(pixelPosition / pixelSize);",
  "  float rows = floor(u_resolution.y / pixelSize.y);",
  "  float columnSeed = hash(vec2(cell.x, 17.0));",
  "  float columnActive = step(0.82, hash(vec2(cell.x, 4.0)));",
  "  float trailLength = mix(7.0, 21.0, hash(vec2(cell.x, 9.0)));",
  "  float fallSpeed = mix(5.0, 11.0, hash(vec2(cell.x, 13.0)));",
  "  float cycleLength = rows + trailLength + 2.0;",
  "  float head = mod(u_time * fallSpeed + columnSeed * cycleLength, cycleLength);",
  "  float behindHead = head - cell.y;",
  "  float inTrail = step(0.0, behindHead) * step(behindHead, trailLength);",
  "  float trailFade = 1.0 - behindHead / trailLength;",
  "  float symbolOn = step(0.42, hash(cell + vec2(floor(u_time * 0.18), 0.0)));",
  "  float pixelShape = step(0.12, cellUv.x) * step(cellUv.x, 0.88) * step(0.12, cellUv.y) * step(cellUv.y, 0.88);",
  "  float matrixPixel = columnActive * inTrail * symbolOn * pixelShape;",
  "  float trailLight = matrixPixel * (0.18 + trailFade * 0.58);",
  "  float headLight = columnActive * step(0.0, behindHead) * (1.0 - step(1.25, behindHead)) * pixelShape;",
  "  float sparkleSeed = hash(cell + vec2(floor(u_time * 0.7), 31.0));",
  "  float sparkle = step(0.997, sparkleSeed) * pixelShape * 0.42;",
  "  vec3 color = vec3(0.0);",
  "  color += vec3(0.17, 0.035, 0.34) * trailLight;",
  "  color += vec3(0.52, 0.25, 0.92) * headLight * 0.72;",
  "  color += vec3(0.32, 0.13, 0.62) * sparkle;",
  "  gl_FragColor = vec4(color, 1.0);",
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
    let buffer;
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

      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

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
      if (buffer) gl.deleteBuffer(buffer);
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} className="ambient-shader" aria-hidden="true" />;
}