// Prints a video in the page's ink color with grain, on a transparent background.
// The video holds two pictures stacked: the person on top (in gray, over the paper color), their transparency below.
// Used by WalkOn.astro, PointUp.astro and FooterWalk.astro, so they always match.

const VERTEX = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FRAGMENT = `precision highp float;varying vec2 u;uniform sampler2D s;uniform float px;uniform vec2 size;uniform vec4 part;uniform float radius,solid;
  const float paper=.8627;const vec3 ink=vec3(46.,44.,40.)/255.,night=vec3(53.,52.,50.)/255.,light=vec3(236.,235.,230.)/255.;
  float al(vec2 q){float a=texture2D(s,part.xy+vec2(q.x,.5+clamp(q.y,.003,.997)*.5)*part.zw).r;return a<.02?0.:a;}
  float pre(vec2 q,float a){return clamp(texture2D(s,part.xy+vec2(q.x,clamp(q.y,.003,.997)*.5)*part.zw).r-paper*(1.-a),0.,a);}
  float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  void main(){
    float a=al(u);if(a==0.||(solid>.5&&u.y<.06)){ // the footer clip has video noise along its top edge, above his head
      gl_FragColor=vec4(0.);return;}
    float L=pre(u,a)/a,sum=0.,w=0.; // lift local detail, so the face and folds hold up
    for(int i=0;i<8;i++){float t=float(i)*.7854;vec2 q=u+vec2(cos(t),sin(t))/size*radius;float b=al(q);sum+=pre(q,b);w+=b;}
    L+=.75*(L-sum/max(w,.01));
    float k=1.-smoothstep(.10,.83,L); // darkness = how much ink
    vec2 p=gl_FragCoord.xy/px;
    float n=.6*noise(p*1.7)+.4*hash(floor(p*2.)); // grain
    k+=(n-.5)*.42*(1.-abs(2.*k-1.)*.55);
  if(solid>.5){gl_FragColor=vec4(mix(light,night,clamp(k,0.,1.))*a,a);return;} // dark backgrounds: light on dark, and nothing shows through
  k=clamp(max(k,.05),0.,1.)*a;
    gl_FragColor=vec4(ink*k,k);
  }`;

/**
 * width and height: the size of one of the two pictures, in the video's own pixels.
 * radius: how far to look when sharpening detail (smaller for a smaller figure). solid: for dark backgrounds.
 * Returns null if the browser can't do it.
 */
export function inkPrinter(canvas: HTMLCanvasElement, width: number, height: number, { radius = 9, solid = false } = {}) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, code); gl.compileShader(sh); gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  for (const size of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, size, gl.LINEAR);
  gl.uniform1f(gl.getUniformLocation(prog, 'radius'), radius);
  gl.uniform1f(gl.getUniformLocation(prog, 'solid'), solid ? 1 : 0);
  const uPx = gl.getUniformLocation(prog, 'px'), uSize = gl.getUniformLocation(prog, 'size'), uPart = gl.getUniformLocation(prog, 'part');

  const clear = () => { gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); };
  /** Take the video's current frame. density: device pixels per CSS pixel. */
  const load = (video: HTMLVideoElement, density: number) => {
    clear();
    gl.uniform1f(uPx, density);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
  };
  /**
   * Print it. x, y, w, h: where it goes, in canvas pixels from the bottom left.
   * part: which piece of the video to print, as fractions (left, top, width, height), if it holds several.
   */
  const place = (x: number, y: number, w: number, h: number, part = [0, 0, 1, 1]) => {
    gl.uniform4f(uPart, part[0], part[1], part[2], part[3]);
    gl.uniform2f(uSize, width * part[2], height);
    gl.viewport(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const draw = (video: HTMLVideoElement, density: number, x: number, y: number, w: number, h: number) => { load(video, density); place(x, y, w, h); };
  return { clear, load, place, draw };
}
