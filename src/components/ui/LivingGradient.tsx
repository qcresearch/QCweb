"use client";

import { useEffect, useRef } from "react";

const VERTEX = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0., 1.); }`;

/* Bends the designer's image with slow layered waves, leaning towards the
   pointer. The source files are small, so colour is blurred smooth and the film
   grain is redrawn sharp. */
const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D tex;
uniform vec2 res, img, pointer;
uniform float t;
out vec4 color;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res;
  float screen = res.x / res.y, source = img.x / img.y;
  vec2 cover = screen > source ? vec2(1., source / screen) : vec2(screen / source, 1.);

  vec2 p = uv * vec2(screen, 1.), q = p;
  for (float i = 1.; i < 4.; i++)
    q += .19 / i * sin(i * 2.1 * q.yx + t * vec2(.52, .39) + i * vec2(1.7, 4.1));
  vec2 toPointer = pointer * vec2(screen, 1.) - p;
  q += toPointer * .32 * exp(-dot(toPointer, toPointer) * 4.);

  vec2 at = (uv - .5) * cover * .85 + .5 + (q - p) * cover / vec2(screen, 1.);
  vec3 sum = vec3(0.);
  for (float i = 0.; i < 16.; i++) {
    float a = i * 2.39996;
    sum += textureLod(tex, at + vec2(cos(a), sin(a)) * sqrt(i / 16.) * .035, 3.).rgb;
  }
  color = vec4(sum / 16. + (hash(gl_FragCoord.xy) - .5) * .09, 1.);
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * One of the designer's gradient images, slowly moving. The still image stays
 * underneath and is all that shows without WebGL2 or with reduced motion.
 */
export function LivingGradient({ src, className = "" }: { src: string; className?: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = imgRef.current!;
    const canvas = canvasRef.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = canvas.getContext("webgl2", { antialias: false });
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    let frame = 0;
    let disposed = false;
    const pointer = { x: 0.5, y: 0.5 };
    const target = { x: 0.5, y: 0.5 };
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const [uRes, uImg, uPointer, uT] = ["res", "img", "pointer", "t"].map(uniform);

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      // One canvas pixel per CSS pixel: the picture is soft, retina detail is wasted work.
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      pointer.x += (target.x - pointer.x) * 0.03;
      pointer.y += (target.y - pointer.y) * 0.03;
      gl.uniform2f(uRes, width, height);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform1f(uT, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    };

    const onPointer = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width;
      target.y = (e.clientY - box.top) / box.height;
    };

    // Only animate while on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });

    const start = () => {
      if (disposed) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);
      observer.observe(canvas);
      addEventListener("pointermove", onPointer, { passive: true });
    };
    // A failed image load just leaves the block's background colour.
    img.decode().then(start, () => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("pointermove", onPointer);
    };
  }, [src]);

  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimisation */}
      <img ref={imgRef} src={src} alt="" className="absolute inset-0 size-full object-cover" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000"
      />
    </div>
  );
}
