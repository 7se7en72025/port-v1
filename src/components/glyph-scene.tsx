"use client";

import { useEffect, useRef, useState } from "react";

/*
 * The Oasis scene as four cards standing at different distances, seen through
 * a moving camera and drawn in code characters on the GPU. Around the pointer
 * the characters open into the artwork. Scrolling flies the camera in.
 */

const LAYERS = [0, 1, 2, 3].map((i) => `/hero/layer-${i}.webp`);

const GLYPHS = " .:-=+*;/<>(){}%&#@";
const TRAIL = 14;

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D layer0, layer1, layer2, layer3, glyphs;
uniform vec2 res, artSize, focus, cell, cam;
uniform float count, time, intro, radius, fly;
uniform bool cells;
uniform sampler2D averages;
uniform vec3 trail[${TRAIL}];
out vec4 o;

float hash(vec2 v){ return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }

// Same maths as object-fit: cover with an object-position.
vec2 cover(vec2 px){
  float s = max(res.x / artSize.x, res.y / artSize.y);
  vec2 shown = res / (artSize * s);
  return (1. - shown) * focus + px / res * shown;
}

// Each layer is a flat card at its own distance z. Moving the camera sideways
// slides near cards further, and flying forward by f enlarges them by z/(z-f).
vec2 card(vec2 uv, float z){
  float f = fly * 1.05;
  vec2 eye = vec2(.61, .62);
  float grow = z > f + .02 ? (z - f) / z : .02 / z;
  return eye + (uv - eye) * grow * (1. - .035 / z) - cam / z;
}
float solid(float z){ return smoothstep(.02, .22, z - fly * 1.05); }

vec3 over(vec3 back, vec4 front, float k){ return mix(back, front.rgb, front.a * k); }

vec4 petal(vec2 uv, float i, float aspect){
  float z = .55 + hash(vec2(i, 3.)) * 2.2;
  float speed = .045 + hash(vec2(i, 7.)) * .05;
  vec2 at = vec2(hash(vec2(i, 1.)) * 1.5 - time * speed * .8, hash(vec2(i, 2.)) + time * speed);
  at.x += sin(time * .7 + i) * .025;
  at = fract(at) * 1.2 - .1;
  vec2 d = (card(uv, z) - at) * vec2(aspect, 1.);
  float turn = time * (.6 + hash(vec2(i, 5.))) + i, c = cos(turn), n = sin(turn);
  d = mat2(c, -n, n, c) * d;
  // Tumbling in depth: the petal narrows as it turns edge-on.
  d.y /= .3 + .7 * abs(sin(time * 1.1 + i * 2.));
  float size = .0115 / z;
  float inside = 1. - smoothstep(.85, 1., length(d / vec2(size * 1.5, size)));
  return vec4(mix(vec3(1., .42, .52), vec3(1., .78, .8), hash(vec2(i, 9.))), inside * solid(z));
}

vec3 scene(vec2 px, float lod){
  vec2 uv = cover(px);
  vec3 c = textureLod(layer0, card(uv, 9.), lod).rgb;
  c = over(c, textureLod(layer1, card(uv, 4.), lod), 1.);
  c = over(c, textureLod(layer2, card(uv, 2.2), lod), 1.);
  c = over(c, textureLod(layer3, card(uv, 1.), lod), solid(1.));
  for (float i = 0.; i < 14.; i++) {
    vec4 p = petal(uv, i, artSize.x / artSize.y);
    c = over(c, p, 1.);
  }
  return c;
}

void main(){
  float s = max(res.x / artSize.x, res.y / artSize.y);
  // First pass: one pixel per character, holding the colour under it.
  if (cells) { o = vec4(scene(gl_FragCoord.xy * cell, log2(max(cell.x / s, 1.))), 1.); return; }

  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 id = floor(px / cell), in01 = fract(px / cell), mid = (id + .5) * cell;

  float open = 0.;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 d = (mid - trail[i].xy) / radius;
    open += trail[i].z * exp(-dot(d, d) * 2.2);
  }
  // The picture is there first; characters sweep across it as intro runs 0 to 1.
  float sweep = (id.x * cell.x / res.x + id.y * cell.y / res.y) * .5 + hash(id) * .18;
  open += 1. - smoothstep(sweep, sweep + .12, intro * 1.35);
  // Flying in opens the whole picture, starting from the figure.
  open += smoothstep(0., .25, fly * 1.5 - length((mid / res - vec2(.62, .6)) * vec2(1., .7)));
  open = smoothstep(.42, .72, open + (hash(id + 3.) - .5) * .22);
  vec2 e = abs(in01 - .5);
  float show = step(max(e.x, e.y), open * .5 + (open > .98 ? 1. : 0.)) * step(.02, open);
  if (show > .5) { o = vec4(scene(px, 0.), 1.); return; }

  vec3 avg = texelFetch(averages, ivec2(id), 0).rgb;
  float lum = dot(avg, vec3(.3, .59, .11));
  float flick = hash(id + floor(time * 1.6 + hash(id) * 9.));
  float g = floor(clamp(pow(lum, .8) * 1.15 + (flick - .5) * .16, 0., .999) * count);
  float ink = textureLod(glyphs, vec2((g + in01.x) / count, in01.y), 0.).r;
  o = vec4(mix(avg * .46, min(avg * 1.25 + .06, 1.), ink), 1.);
}`;

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.error("GlyphScene shader failed:", gl.getProgramInfoLog(program));
  return null;
}

function glyphSheet(w: number, h: number, family: string) {
  const sheet = document.createElement("canvas");
  sheet.width = w * GLYPHS.length;
  sheet.height = h;
  const c = sheet.getContext("2d")!;
  c.fillStyle = "#fff";
  c.font = `700 ${h * 0.92}px ${family}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  [...GLYPHS].forEach((glyph, i) => c.fillText(glyph, (i + 0.5) * w, h * 0.54));
  return sheet;
}

export function GlyphScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const redrawRef = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) return;
    const program = compile(gl);
    if (!program) return;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const at = Object.fromEntries(
      ["res", "artSize", "focus", "cell", "count", "time", "intro", "radius", "trail", "cam", "fly", "cells"].map((n) => [n, u(n)]),
    );
    LAYERS.forEach((_, i) => gl.uniform1i(u(`layer${i}`), i));
    gl.uniform1i(u("glyphs"), 4);
    gl.uniform1i(u("averages"), 5);
    const small = gl.createFramebuffer();
    let cols = 1, rows = 1;
    gl.uniform1f(at.count, GLYPHS.length);

    const track = canvas.closest<HTMLElement>(".hero")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = Array.from({ length: TRAIL }, () => ({ x: 0, y: 0 }));
    const pointer = { x: 0, y: 0, seen: -1e9 };
    const mono = getComputedStyle(canvas).fontFamily;
    const cam = { x: 0, y: 0, fly: 0 };
    let frame = 0, start = 0, elapsed = 0, last = 0, visible = true, loaded = false, gone = false, dpr = 1, focusX = 0.7;

    const texture = (unit: number, source: TexImageSource, mip: boolean) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.deleteTexture(gl.getParameter(gl.TEXTURE_BINDING_2D));
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    };

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const cw = Math.round((width < 700 ? 7 : 9) * dpr), ch = Math.round(cw * 1.45);
      texture(4, glyphSheet(cw, ch, mono), false);
      cols = Math.ceil(canvas.width / cw);
      rows = Math.ceil(canvas.height / ch);
      gl.activeTexture(gl.TEXTURE5);
      gl.deleteTexture(gl.getParameter(gl.TEXTURE_BINDING_2D));
      const averages = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, averages);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, cols, rows);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, small);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, averages, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      focusX = width < 700 ? 0.6 : 0.7;
      gl.uniform2f(at.res, canvas.width, canvas.height);
      gl.uniform2f(at.cell, cw, ch);
      gl.uniform2f(at.focus, focusX, 0.4);
      gl.uniform1f(at.radius, Math.min(300, Math.max(130, width * 0.19)) * dpr);
      if (loaded && !frame) draw(performance.now());
    };

    // With no pointer the opening wanders between the figure and the mountain.
    const wander = (t: number) => ({
      x: canvas.width * (0.66 + 0.17 * Math.sin(t * 0.33)),
      y: canvas.height * (0.46 + 0.16 * Math.sin(t * 0.47 + 1)),
    });

    function draw(now: number) {
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += step;
      const target = now - pointer.seen < 2600 ? pointer : wander(elapsed);
      const pull = 1 - Math.exp(-step * 16);
      points[0].x += (target.x - points[0].x) * pull * 0.6;
      points[0].y += (target.y - points[0].y) * pull * 0.6;
      for (let i = 1; i < TRAIL; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * pull;
        points[i].y += (points[i - 1].y - points[i].y) * pull;
      }
      gl!.uniform3fv(at.trail, points.flatMap((p, i) => [p.x, p.y, i ? 0.34 * (1 - i / TRAIL) : 0.8]));
      // The camera leans towards the pointer, and glides in as the page scrolls.
      const ease = 1 - Math.exp(-step * 5);
      cam.x += ((target.x / canvas.width - 0.5) * 0.05 - cam.x) * ease;
      cam.y += ((target.y / canvas.height - 0.5) * 0.028 - cam.y) * ease;
      const run = track.offsetHeight - innerHeight;
      const scrolled = still || run < 1 ? 0 : Math.min(1, Math.max(0, -track.getBoundingClientRect().top / run));
      cam.fly += (scrolled - cam.fly) * (1 - Math.exp(-step * 9));
      track.style.setProperty("--fly", cam.fly.toFixed(4));
      gl!.uniform2f(at.cam, still ? 0 : cam.x, still ? 0 : cam.y);
      gl!.uniform1f(at.fly, cam.fly);
      gl!.uniform1f(at.time, elapsed);
      gl!.uniform1f(at.intro, still ? 1 : Math.min(1, Math.max(0, (now - start - 350) / 1700)));
      // Unbind the cell texture while drawing into it.
      gl!.activeTexture(gl!.TEXTURE5);
      const averages = gl!.getParameter(gl!.TEXTURE_BINDING_2D);
      gl!.bindTexture(gl!.TEXTURE_2D, null);
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, small);
      gl!.viewport(0, 0, cols, rows);
      gl!.uniform1i(at.cells, 1);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      gl!.bindTexture(gl!.TEXTURE_2D, averages);
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.uniform1i(at.cells, 0);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    const loop = (now: number) => {
      frame = 0;
      draw(now);
      run();
    };
    const run = () => {
      if (!frame && loaded && visible && !still && !pausedRef.current) frame = requestAnimationFrame(loop);
    };
    redrawRef.current = run;

    const load = (src: string) => {
      const image = new Image();
      image.src = src;
      return image.decode().then(() => image);
    };
    Promise.all([...LAYERS.map(load), document.fonts.ready])
      .then((assets) => {
        if (gone) return;
        const images = assets.slice(0, LAYERS.length) as HTMLImageElement[];
        images.forEach((image, i) => texture(i, image, true));
        gl.uniform2f(at.artSize, images[0].naturalWidth, images[0].naturalHeight);
        loaded = true;
        resize();
        const first = wander(0);
        points.forEach((p) => Object.assign(p, first));
        start = last = performance.now();
        draw(start);
        setReady(true);
        run();
      })
      // The plain picture underneath stays in place if a layer fails to load.
      .catch((error) => console.error("GlyphScene could not load:", error));

    const host = track;
    const move = (event: Event) => {
      const { clientX, clientY } = event as PointerEvent;
      const box = canvas.getBoundingClientRect();
      pointer.x = (clientX - box.left) * dpr;
      pointer.y = (clientY - box.top) * dpr;
      pointer.seen = performance.now();
    };
    const sizeWatch = new ResizeObserver(resize);
    sizeWatch.observe(canvas);
    const viewWatch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    viewWatch.observe(canvas);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);

    return () => {
      cancelAnimationFrame(frame);
      gone = true;
      loaded = false;
      sizeWatch.disconnect();
      viewWatch.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      redrawRef.current = () => {};
    };
  }, []);

  const toggle = () => {
    pausedRef.current = !paused;
    setPaused(!paused);
    redrawRef.current();
  };

  return (
    <>
      <canvas ref={canvasRef} className="scene-canvas" data-ready={ready} aria-hidden="true" />
      {ready && (
        <button type="button" className="scene-pause" onClick={toggle}>
          {paused ? "Play animation" : "Pause animation"}
        </button>
      )}
    </>
  );
}
