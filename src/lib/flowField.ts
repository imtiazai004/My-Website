/**
 * The soft ribbon of colour behind the homepage opening. It follows the S curve of
 * the logo and leans towards the pointer. Drawn at a third of the screen size, since
 * it is only blur, and paused whenever it is out of view.
 */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 u=gl_FragCoord.xy/r;
  float a=r.x/r.y,tall=step(a,1.);
  float y=u.y;
  float warp=(n(vec2(y*1.7+t*.10,t*.13))-.5)*.20+(n(vec2(u.x*2.+4.,y*2.6-t*.12))-.5)*.10;
  float mid=mix(.95,1.08,tall)+sin((y-.5)*5.4+t*.16)*mix(.10,.12,tall)+(y-.5)*mix(.16,.06,tall)+m.x*.05;
  float d=u.x-mid-warp-m.y*.03*sin(y*4.);
  float w=mix(.25,.44,tall)*(.82+.36*n(vec2(t*.09,y*1.5)));
  float k=(d+w*.5)/w;
  vec3 paper=vec3(.957,.961,.973);
  vec3 mist=vec3(.86,.93,1.),aqua=vec3(.42,.80,1.),blue=vec3(.20,.47,1.),deep=vec3(.09,.34,.97),ice=vec3(.80,.92,1.);
  vec3 c=mix(paper,mist,smoothstep(-.95,-.10,k));
  c=mix(c,aqua,smoothstep(-.12,.18,k));
  c=mix(c,blue,smoothstep(.14,.42,k));
  c=mix(c,deep,smoothstep(.36,.62,k));
  c=mix(c,aqua,smoothstep(.62,.98,k));
  c=mix(c,ice,smoothstep(.92,1.35,k));
  c=mix(c,paper,smoothstep(1.3,2.2,k));
  c=mix(c,mix(ice,paper,.35),smoothstep(.74,1.04,y)*(1.-tall)*.85);
  c+=(h(gl_FragCoord.xy+fract(t))-.5)*.012;
  gl_FragColor=vec4(c,1.);
}`;

export function startFlowField(canvas: HTMLCanvasElement, still: boolean): () => void {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return () => {};
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const ur = uniform('r'), ut = uniform('t'), um = uniform('m');

  let mx = 0, my = 0, gx = 0, gy = 0, raf = 0, last = 0, visible = true;
  const draw = (seconds: number) => {
    gx += (mx - gx) * 0.06;
    gy += (my - gy) * 0.06;
    gl.uniform2f(ur, canvas.width, canvas.height);
    gl.uniform1f(ut, 6 + seconds);
    gl.uniform2f(um, gx, gy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const size = () => {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth / 3));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight / 3));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(last / 1000);
  };
  const loop = (now: number) => {
    raf = visible ? requestAnimationFrame(loop) : 0;
    if (now - last < 30) return;
    last = now;
    draw(now / 1000);
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  canvas.classList.add('on');
  if (still) return () => ro.disconnect();

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(canvas);
  const move = (e: PointerEvent) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', move, { passive: true });
  return () => {
    ro.disconnect();
    io.disconnect();
    cancelAnimationFrame(raf);
    visible = false;
    window.removeEventListener('pointermove', move);
  };
}
