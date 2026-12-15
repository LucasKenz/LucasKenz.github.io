"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[556],{556:(e,t,o)=>{o.r(t),o.d(t,{default:()=>m});var r=o(5155),i=o(2115),l=o(5860),a=o(6275),n=o(5269),s=o(3164);let c=`
  uniform float scroll;
  uniform float time;
  uniform float flash;
  // A ragged, continuous boundary shared by the solid and its dust.
  float edge(vec3 p){
    float wave = sin(31.*p.x+9.*p.y)*cos(26.*p.z) + .6*sin(48.*p.y+32.*p.z);
    return 2.65*scroll + p.y - 1.23 + .13*wave;
  }
`,p=`
  attribute float occlusion;
  varying vec3 n, eye, p;
  varying float ao;
  void main(){
    p = position;
    ao = occlusion;
    n = normalMatrix*normal;
    vec4 view = modelViewMatrix*vec4(p,1.);
    eye = -view.xyz;
    gl_Position = projectionMatrix*view;
  }
`,d=c+`
  varying vec3 n, eye, p;
  varying float ao;
  uniform vec2 cursor;
  uniform sampler2D lettering;
  uniform bool plinth;
  float lobe(vec3 r,vec3 dir,float power){
    return pow(max(0.,dot(r,normalize(dir))),power);
  }
  float strip(vec3 r,vec3 dir, float width){
    return 1.-smoothstep(0.,width,abs(dot(r,normalize(dir))));
  }
  void main(){
    float dissolve = edge(p);
    if(dissolve>0. || (!plinth && p.y<-.731)) discard;
    vec3 N = normalize(n), V = normalize(eye);
    float grain = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
    vec3 R = reflect(-V,N);
    R.x += .055*sin(time*.65)+.09*cursor.x;
    R.y += .07*cursor.y;
    float rim = pow(1.-clamp(dot(N,V),0.,1.),3.);
    float direct = max(0.,dot(N,normalize(vec3(-.62,.9,.42))));
    float light = .1 + .34*direct + .05*N.y;
    light += .92*lobe(R,vec3(-.65,1.,.25),6.) + 1.65*lobe(R,vec3(-.7,1.,.2),39.);
    light += .58*lobe(R,vec3(.55,.3,.5),11.) + .85*lobe(R,vec3(.8,.25,-.7),7.);
    light += .6*lobe(R,vec3(-1.,-.5,-.5),5.) + .42*lobe(R,vec3(.05,-1.,.2),7.);
    light += 1.14*strip(R,vec3(.2,1.,.1),.22)*smoothstep(.55,.95,-R.z);
    light += 1.92*strip(R,vec3(1.,-.2,.32),.18)*smoothstep(.1,.86,R.z);
    light += 1.5*strip(R,vec3(1.,.08,-.42),.25)*smoothstep(.0,.85,-R.z);
    light += .75*strip(R,vec3(.12,1.,-.42),.14)*smoothstep(.0,.75,R.z);
    light += rim*(1.75+.65*N.y);
    light *= plinth ? (.55+.45*smoothstep(.08,.38,length(p.xz))) : (.12+.88*ao*ao);
    light += 1.5*smoothstep(-.09,0.,dissolve);
    light += flash*.85*(.5+rim);
    light += .015*grain;
    vec3 gold = vec3(1.)-exp(-pow(max(light,.0),1.32)*vec3(2.4,1.23,.39));
    gold += vec3(.04,.029,.018)+vec3(.0,.05,.27)*smoothstep(.92,2.7,light);
    if (plinth && p.y<-.794 && p.y>-.914){
      vec2 uv=vec2(.5+atan(p.x,p.z)/1.83,.5+(p.y+.854)/.112);
      float stamp=texture2D(lettering,uv).r;
      vec3 onyx=vec3(.032,.026,.022)+.074*gold+.035*rim;
      gold=mix(onyx,vec3(.98,.81,.54)*(.7+.3*light),stamp);
    }
    gl_FragColor = vec4(gold+grain*.022,1.);
  }
`,u=c+`
  uniform float ratio;
  varying float alpha;
  varying float seed;
  void main(){
    seed = fract(sin(dot(position,vec3(31.5,24.1,41.7)))*4637.);
    float t = max(0.,edge(position)+.025);
    float phase = seed*345. + time*.5;
    vec3 p = position;
    float s = pow(t,.8);
    p.x += s*(.52*sin(phase)+.32*cos(4.*p.y+time));
    p.y += s*(.65*cos(phase*5.)-.48);
    p.z += s*.7*sin(phase*7.);
    alpha = smoothstep(.0,.08,t)*(1.-smoothstep(.2,1.42,t));
    gl_PointSize = ratio*(.75+1.7*seed);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,h=`
  varying float alpha;
  varying float seed;
  void main(){
    float glow = 1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
    gl_FragColor = vec4(1.,.52+seed*.35,.17+.4*seed,alpha*glow);
  }
`,v=[[0,-.95],[.535,-.95],[.546,-.945],[.549,-.937],[.549,-.929],[.543,-.922],[.509,-.916],[.503,-.911],[.503,-.8],[.499,-.795],[.47,-.789],[.466,-.784],[.466,-.772],[.46,-.766],[.399,-.732],[.388,-.728],[.38,-.728],[0,-.728]].map(([e,t])=>new n.I9Y(e,t));function g({motion:e,geometry:t,onReady:o}){let a=(0,i.useRef)(null),s=(0,i.useRef)(null),c=(0,i.useRef)(!1),m=(0,i.useMemo)(()=>{let e,t;return{cursor:{value:new n.I9Y},ratio:{value:1},time:{value:0},scroll:{value:0},flash:{value:0},plinth:{value:!1},lettering:{value:((e=document.createElement("canvas")).width=1024,e.height=128,(t=e.getContext("2d")).fillStyle="white",t.font="bold 49px Arial",t.letterSpacing="7px",t.textAlign="center",t.fillText("CAPIVARA DE OURO",516,82),new n.GOR(e))}}},[]),f=(0,i.useMemo)(()=>({...m,plinth:{value:!0}}),[m]);return(0,i.useEffect)(()=>()=>m.lettering.value.dispose(),[m]),(0,l.F)(({clock:t,gl:r},i)=>{let l=e.current,n=l.reduced?0:t.elapsedTime,p=l.reduced?0:l.progress,d=l.reduced?1:1-Math.exp(-10*i);for(let e of(m.cursor.value.lerp(l.pointer,d),l.glow=(l.glow||0)*Math.exp(-3*i),l.pulse&&(l.glow=+!l.reduced,l.pulse=!1),a.current.children)){let t=e.material.uniforms;t.time.value=n,t.scroll.value=p,t.ratio.value=r.getPixelRatio(),t.flash.value=l.glow}l.dragging||l.reduced||(l.angle+=l.speed*Math.min(i,.05),l.speed*=Math.exp(-4*i));let u=l.angle+2.7*p+.115*Math.sin(.56*n)+.21*m.cursor.value.x;a.current.rotation.y+=(u-a.current.rotation.y)*d,s.current.visible=p>.005,c.current||(c.current=!0,o())}),(0,r.jsxs)("group",{ref:a,children:[(0,r.jsx)("mesh",{geometry:t.mesh,children:(0,r.jsx)("shaderMaterial",{uniforms:m,vertexShader:p,fragmentShader:d})}),(0,r.jsxs)("mesh",{children:[(0,r.jsx)("latheGeometry",{args:[v,144]}),(0,r.jsx)("shaderMaterial",{uniforms:f,vertexShader:p,fragmentShader:d})]}),(0,r.jsx)("points",{geometry:t.points,ref:s,children:(0,r.jsx)("shaderMaterial",{transparent:!0,depthWrite:!1,blending:n.EZo,uniforms:m,vertexShader:u,fragmentShader:h})})]})}function m({motion:e,path:t,onReady:o}){let[l,c]=(0,i.useState)(null),[p,d]=(0,i.useState)(!0),u=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let e,r=new AbortController,i=new IntersectionObserver(([e])=>d(e.isIntersecting));return i.observe(u.current),(async function(e,t){let o=await fetch(e,{signal:t});if(!o.ok)throw Error("Modelo indispon\xedvel");let{buffer:r}=(0,s.Wt)(new Uint8Array(await o.arrayBuffer())),i=new DataView(r).getUint32(0,!0),l=new n.LoY;l.setAttribute("position",new n.THS(new Int16Array(r,4,3*i),3,!0)),l.setAttribute("normal",new n.THS(new Int8Array(r,4+6*i,3*i),3,!0)),l.setAttribute("occlusion",new n.THS(new Uint8Array(r,4+9*i,i),1,!0)),l.setIndex(new n.THS(new Uint16Array(r,4+10*i),1));let a=new n.LoY;return a.setAttribute("position",l.attributes.position),{mesh:l,points:a}})(t+"trophy.bin",r.signal).then(t=>{e=t,c(t)}).catch(()=>o(!1)),()=>{r.abort(),i.disconnect(),e?.mesh.dispose(),e?.points.dispose()}},[t,o]),(0,r.jsx)("div",{className:"webgl",ref:u,children:l&&(0,r.jsx)(a.Hl,{dpr:[1,1.75],camera:{position:[0,.59,5.1],fov:25},gl:{antialias:!0,alpha:!0},frameloop:p?"always":"never",onCreated:({gl:e})=>{e.domElement.addEventListener("webglcontextlost",()=>o(!1)),e.domElement.addEventListener("webglcontextrestored",()=>o(!0))},children:(0,r.jsx)(g,{motion:e,geometry:l,onReady:o})})})}}}]);