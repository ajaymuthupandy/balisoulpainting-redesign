"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { WHATSAPP } from "./content";

const PAINTS = [
  { name: "Turquoise", hex: "#00b5c8" },
  { name: "Magenta", hex: "#e6007e" },
  { name: "Gold", hex: "#f7b500" },
  { name: "Ocean", hex: "#1e6c93" },
  { name: "Orange", hex: "#f2661b" },
  { name: "Lime", hex: "#8dc63f" },
  { name: "Red", hex: "#d62839" },
  { name: "Pink", hex: "#f59ac0" },
  { name: "Black", hex: "#161616" },
];

const SHAPES = ["Hexagon", "Circle", "Heart", "Square"] as const;
type Shape = (typeof SHAPES)[number];

const LAYERS = ["Mind", "Spirit", "Soul"] as const;

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 res;uniform float t;uniform float grow;uniform float seed;
uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
  float d=length(uv);
  float ang=t*.05+seed;mat2 rot=mat2(cos(ang),-sin(ang),sin(ang),cos(ang));
  vec2 p=rot*uv*2.4+seed*3.;
  vec2 q=vec2(fbm(p+vec2(0.,t*.025)),fbm(p+vec2(5.2,1.3)));
  vec2 r=vec2(fbm(p+3.6*q+vec2(1.7,9.2)+t*.018),fbm(p+3.6*q+vec2(8.3,2.8)));
  float f=fbm(p+3.2*r);
  float s=fract(f*2.1+r.x*.9+d*.7)*3.;
  vec3 col=s<1.?mix(c0,c1,smoothstep(.78,1.,s)):s<2.?mix(c1,c2,smoothstep(1.78,2.,s)):mix(c2,c0,smoothstep(2.78,3.,s));
  float e=abs(fract(f*6.+r.y*2.5)-.5);
  col=mix(col,vec3(.97),smoothstep(.455,.5,e)*.9);
  float cells=noise(p*7.+r*5.);
  col=mix(col,vec3(.98),smoothstep(.06,.0,abs(cells-.5))*.55*smoothstep(.3,.7,f));
  col*=.86+.18*smoothstep(.15,.85,f);
  float edge=grow*.95+(fbm(uv*3.+seed)-.5)*.35*grow;
  float m=smoothstep(edge,edge-.035,d);
  gl_FragColor=vec4(mix(vec3(.95,.95,.94),col,m),1.);
}`;

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function PourStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [colours, setColours] = useState<string[]>(["#00b5c8", "#e6007e", "#f7b500"]);
  const [shape, setShape] = useState<Shape>("Hexagon");
  const [ready, setReady] = useState(false);
  const state = useRef({ colours, start: 0, seed: Math.random() * 10, pour: () => {} });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: false });
    if (!gl) return;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = { res: u("res"), t: u("t"), grow: u("grow"), seed: u("seed"), c0: u("c0"), c1: u("c1"), c2: u("c2") };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const { width } = canvas.getBoundingClientRect();
      canvas.width = canvas.height = Math.max(2, Math.round(width * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = (now: number) => {
      const st = state.current;
      const el = (now - st.start) / 1000;
      const grow = reduced ? 1 : Math.min(1, 1 - Math.pow(1 - Math.min(el / 3.2, 1), 3));
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform1f(U.t, reduced ? 4 : el + 4);
      gl.uniform1f(U.grow, grow);
      gl.uniform1f(U.seed, st.seed);
      gl.uniform3fv(U.c0, rgb(st.colours[0]));
      gl.uniform3fv(U.c1, rgb(st.colours[1]));
      gl.uniform3fv(U.c2, rgb(st.colours[2]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };
    state.current.pour = () => {
      state.current.start = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    resize();
    state.current.start = performance.now();
    draw(performance.now());
    setReady(true);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const pick = (layer: number, hex: string) => {
    const next = [...colours];
    next[layer] = hex;
    setColours(next);
    state.current.colours = next;
    state.current.seed = Math.random() * 10;
    state.current.pour();
  };

  const pourAgain = () => {
    state.current.seed = Math.random() * 10;
    state.current.pour();
  };

  const nameOf = (hex: string) => PAINTS.find((p) => p.hex === hex)?.name ?? "";

  return (
    <div className="pour">
      <div className={`pour__stage shape-${shape.toLowerCase()}`}>
        <div className="pour__canvas">
          <Image
            className="pour__fallback"
            src="/images/hex-magenta.webp"
            alt="A finished hexagon soul painting"
            fill
            sizes="(max-width: 860px) 90vw, 46vw"
          />
          <canvas
            ref={canvasRef}
            className={ready ? "is-ready" : ""}
            aria-label={`Live pour in ${colours.map(nameOf).join(", ")} on a ${shape.toLowerCase()} canvas`}
            role="img"
          />
        </div>
      </div>

      <div className="pour__panel">
        <h2 className="h2" data-reveal>
          Pour your soul
        </h2>
        <p className="lead" data-reveal>
          Mind, spirit and soul, each felt through colour. Choose three and a canvas, and watch it pour, as you will
          in the studio.
        </p>

        {LAYERS.map((layer, i) => (
          <fieldset className="pour__row" key={layer} data-reveal>
            <legend>
              {layer} <span>{nameOf(colours[i])}</span>
            </legend>
            <div className="swatches">
              {PAINTS.map((p) => (
                <label key={p.hex} className="swatch" style={{ "--c": p.hex } as React.CSSProperties}>
                  <input
                    type="radio"
                    name={`layer-${layer}`}
                    value={p.hex}
                    checked={colours[i] === p.hex}
                    onChange={() => pick(i, p.hex)}
                  />
                  <span className="sr-only">{p.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        <fieldset className="pour__row" data-reveal>
          <legend>Canvas</legend>
          <div className="shapes">
            {SHAPES.map((s) => (
              <label key={s} className="shape-opt">
                <input
                  type="radio"
                  name="shape"
                  value={s}
                  checked={shape === s}
                  onChange={() => {
                    setShape(s);
                    pourAgain();
                  }}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="pour__actions" data-reveal>
          <a className="btn btn--light" href={WHATSAPP} target="_blank" rel="noopener">
            Book your experience
          </a>
          <button type="button" className="textlink textlink--light" onClick={pourAgain}>
            Pour again
          </button>
        </div>
      </div>
    </div>
  );
}
