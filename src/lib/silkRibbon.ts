/**
 * The ribbon of the logo as a strip of silk: one small mesh along an S curve, twisted
 * and lit in the vertex shader. It leans towards the pointer and turns with the scroll.
 * Drawing pauses whenever it is out of view.
 */
const LENGTH = 240, ACROSS = 28;

const VERT = `attribute vec2 a;uniform float t,aspect,turn,grow;uniform vec2 m;
varying vec2 uv;varying vec3 nrm;varying float dep;
vec2 path(float u){
  float x=-.56*sin(6.2832*u)*(1.+.05*sin(t*.5))+.30*cos(3.1416*u)+.03*sin(t*.45+u*5.);
  return vec2(x+m.x*.05*(u-.5),mix(.86,-.86,u)+.05*sin(6.2832*u*2.));
}
void main(){
  float u=a.x*grow,v=a.y;
  vec2 c=path(u),d=normalize(path(u+.004)-path(u-.004)),n=vec2(-d.y,d.x);
  float twist=.35+turn*1.8+m.x*.25+.95*sin(u*6.6+4.2+.95*sin(t*.55))+v*(.75+.25*sin(t*.3))*sin(u*8.+5.7+.8*sin(t*.43+1.));
  float taper=pow(sin(3.1416*clamp(u,.0,1.)),.62);
  float w=.35*taper*(.94+.06*sin(u*5.+t*.4));
  float ct=cos(twist),st=sin(twist);
  // Seen a little from the side, so the strip keeps its body even when it turns edge-on.
  vec2 p=c+w*v*(n*ct+(d*.35+n*.25)*st);
  float z=w*v*st+.12*sin(6.2832*u);
  uv=vec2(u,v);dep=z;
  nrm=normalize(vec3(-n*st,ct));
  float s=1.+z*.18;
  gl_Position=vec4(p.x*s/aspect,p.y*s,-z*.5,1.);
}`;
const FRAG = `precision mediump float;varying vec2 uv;varying vec3 nrm;varying float dep;
void main(){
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

  const points = new Float32Array((LENGTH + 1) * (ACROSS + 1) * 2);
  const index = new Uint16Array(LENGTH * ACROSS * 6);
  let p = 0, q = 0;
  for (let i = 0; i <= LENGTH; i++) for (let j = 0; j <= ACROSS; j++) {
    points[p++] = i / LENGTH;
    points[p++] = (j / ACROSS) * 2 - 1;
    if (i === LENGTH || j === ACROSS) continue;
    const a = i * (ACROSS + 1) + j, b = a + ACROSS + 1;
    index.set([a, b, a + 1, a + 1, b, b + 1], q);
    q += 6;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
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
    gl.uniform1f(ug, 1 - Math.pow(1 - k, 3));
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
