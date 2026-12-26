/**
 * The logo's S as a strip of silk. Its two edges are the logo's own curves, so the outline
 * always stays the mark; folds travel through the depth and the light. It turns slightly
 * towards the pointer and with the scroll. Drawing pauses whenever it is out of view.
 */
const LENGTH = 200, ACROSS = 36;

/** The logo's edges as cubic curves, tip to tip, in its own drawing units. */
const LEFT = [[210, 35], [100, 60], [28, 135], [28, 225], [28, 330], [130, 375], [210, 425], [285, 472], [314, 530], [314, 590], [314, 640], [285, 680], [240, 710]];
const RIGHT = [[210, 35], [165, 65], [150, 90], [150, 120], [150, 185], [205, 212], [285, 262], [400, 334], [472, 385], [472, 475], [472, 590], [370, 675], [240, 710]];

function edge(curve: number[][], u: number): [number, number] {
  const part = Math.min(3, Math.floor(u * 4)), k = u * 4 - part, r = 1 - k;
  const [a, b, c, d] = curve.slice(part * 3, part * 3 + 4);
  const at = (i: number) => r * r * r * a[i] + 3 * r * r * k * b[i] + 3 * r * k * k * c[i] + k * k * k * d[i];
  return [(at(0) - 250) / 385, (372 - at(1)) / 385];
}

const VERT = `attribute vec4 a;attribute vec2 b;uniform float t,aspect,turn;uniform vec2 m;
varying vec2 uv;varying vec3 nrm;
// a: position and place along/across; b: half the strip's width as a vector
float fold(float u,float v,float w){
  float s=v*w;
  return .10*sin(6.2832*u+.3*sin(t*.4))
    +.085*sin(u*8.5-t*.75+s*5.5)*smoothstep(0.,.12,u)*smoothstep(1.,.88,u)
    +.030*sin(u*15.+t*.6-s*9.);
}
void main(){
  float u=a.z,v=a.w,w=length(b);
  float z=fold(u,v,w);
  vec2 across=b/max(w,.0001),along=vec2(across.y,-across.x);
  float dv=(fold(u,v+.02,w)-fold(u,v-.02,w))/(.04*max(w,.02));
  float du=(fold(u+.004,v,w)-fold(u-.004,v,w))/(.008*2.3);
  vec3 N=normalize(vec3(-across*dv-along*du,1.));
  vec3 p=vec3(a.xy,z);
  float ry=.20*sin(t*.38)+m.x*.28+turn*.7,rx=.07*sin(t*.31+1.)+m.y*.14;
  mat3 R=mat3(cos(ry),0.,-sin(ry),0.,1.,0.,sin(ry),0.,cos(ry))*mat3(1.,0.,0.,0.,cos(rx),sin(rx),0.,-sin(rx),cos(rx));
  p=R*p;nrm=R*N;uv=vec2(u,v);
  float s=1./(1.-p.z*.35);
  gl_Position=vec4(p.x*s/aspect,p.y*s,-p.z*.5,1.);
}`;
const FRAG = `precision mediump float;varying vec2 uv;varying vec3 nrm;uniform float grow;
void main(){
  if(uv.x>grow)discard;
  vec3 N=normalize(nrm);float side=N.z<0.?-1.:1.;N*=side;
  vec3 L=normalize(vec3(-.45,.65,.75));
  float dif=clamp(dot(N,L),0.,1.);
  float spec=pow(clamp(dot(N,normalize(L+vec3(0.,0.,1.))),0.,1.),26.);
  vec3 deep=vec3(.024,.10,.55),blue=vec3(.04,.263,.96),sky=vec3(.10,.70,1.),ice=vec3(.80,.94,1.);
  float along=uv.x+uv.y*.10;
  vec3 c=mix(blue,sky,smoothstep(.42,.92,along));
  c=mix(deep,c,smoothstep(-.05,.34,along));
  if(side<0.)c=mix(c*.62,deep,.35);
  c*=.62+.56*dif;
  c+=ice*spec*.42;
  c+=vec3(.05,.10,.16)*pow(1.-abs(N.z),2.);
  c*=1.+.028*sin(uv.y*88.);
  c+=ice*.16*smoothstep(.965,1.,abs(uv.y));
  gl_FragColor=vec4(c,1.);
}`;

export function startSilkRibbon(canvas: HTMLCanvasElement, still: boolean): () => void {
  const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'low-power' });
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

  const points = new Float32Array((LENGTH + 1) * (ACROSS + 1) * 6);
  const index = new Uint16Array(LENGTH * ACROSS * 6);
  let p = 0, q = 0;
  for (let i = 0; i <= LENGTH; i++) for (let j = 0; j <= ACROSS; j++) {
    const along = i / LENGTH, v = (j / ACROSS) * 2 - 1;
    const [lx, ly] = edge(LEFT, along), [rx, ry] = edge(RIGHT, along);
    const hx = (rx - lx) / 2, hy = (ry - ly) / 2;
    points.set([lx + hx * (v + 1), ly + hy * (v + 1), along, v, hx, hy], p);
    p += 6;
    if (i === LENGTH || j === ACROSS) continue;
    const at = i * (ACROSS + 1) + j, below = at + ACROSS + 1;
    index.set([at, below, at + 1, at + 1, below, below + 1], q);
    q += 6;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  for (const [name, count, offset] of [['a', 4, 0], ['b', 2, 16]] as const) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, count, gl.FLOAT, false, 24, offset);
  }
  gl.enable(gl.DEPTH_TEST);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const ut = u('t'), ua = u('aspect'), uturn = u('turn'), ug = u('grow'), um = u('m');

  let mx = 0, my = 0, gx = 0, gy = 0, turn = 0, raf = 0, visible = true, first = 0, now = 0;
  const draw = () => {
    gx += (mx - gx) * 0.05;
    gy += (my - gy) * 0.05;
    turn += (window.scrollY / window.innerHeight - turn) * 0.08;
    const k = still ? 1 : Math.min(1, (now - first) / 1900);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(ut, 4 + (now - first) / 1000);
    gl.uniform1f(ua, canvas.width / canvas.height);
    gl.uniform1f(uturn, turn);
    gl.uniform1f(ug, 1.001 - Math.pow(1 - k, 3));
    gl.uniform2f(um, gx, -gy);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
  };
  const size = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  };
  const loop = (time: number) => {
    first ||= time;
    now = time;
    draw();
    raf = visible ? requestAnimationFrame(loop) : 0;
  };
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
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
    visible = false;
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', move);
  };
}
