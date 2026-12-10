import{a as c,j as e,A as ye,m as g,u as ve,b as je,R as ge}from"./motion-BXLq5tUE.js";import{C as Y,a as D,u as S,A as be,M as N,S as ke,O as ce,E as we,L as O,F as W,b as Ne,I as Me,V as Pe,c as H,d as Ae,T as Se,e as se,B as Ce,f as F,g as Ie}from"./three-vendor-CJdWpee7.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))d(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&d(l)}).observe(document,{childList:!0,subtree:!0});function r(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function d(a){if(a.ep)return;a.ep=!0;const n=r(a);fetch(a.href,n)}})();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),le=(...t)=>t.filter((s,r,d)=>!!s&&s.trim()!==""&&d.indexOf(s)===r).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Re={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=c.forwardRef(({color:t="currentColor",size:s=24,strokeWidth:r=2,absoluteStrokeWidth:d,className:a="",children:n,iconNode:l,...h},p)=>c.createElement("svg",{ref:p,...Re,width:s,height:s,stroke:t,strokeWidth:d?Number(r)*24/Number(s):r,className:le("lucide",a),...h},[...l.map(([o,u])=>c.createElement(o,u)),...Array.isArray(n)?n:[n]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=(t,s)=>{const r=c.forwardRef(({className:d,...a},n)=>c.createElement(Ee,{ref:n,iconNode:s,className:le(`lucide-${Le(t)}`,d),...a}));return r.displayName=`${t}`,r};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te=f("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=f("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=f("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=f("BrainCircuit",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4",key:"10igwf"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M12 13h4",key:"1ku699"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1",key:"105ag5"}],["path",{d:"M12 8h8",key:"1lhi5i"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2",key:"u6izg6"}],["circle",{cx:"16",cy:"13",r:".5",key:"ry7gng"}],["circle",{cx:"18",cy:"3",r:".5",key:"1aiba7"}],["circle",{cx:"20",cy:"21",r:".5",key:"yhc1fs"}],["circle",{cx:"20",cy:"8",r:".5",key:"1e43v0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=f("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=f("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=f("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=f("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=f("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=f("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=f("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=f("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=f("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve=f("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=f("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=f("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=f("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=f("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=f("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);class X extends c.Component{constructor(s){super(s),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback??null:this.props.children}}function We({scrollRef:t,pointerRef:s,reducedMotion:r}){const d=c.useRef(),a=c.useRef(),{positions:n,colors:l}=c.useMemo(()=>{const p=new Float32Array(1260),o=new Float32Array(420*3),u=[new D("#d8d2c7"),new D("#9ea6bf"),new D("#cbb695"),new D("#b6bccb")];for(let m=0;m<420;m++){const i=m*3;p[i]=(Math.random()-.5)*28,p[i+1]=(Math.random()-.5)*22,p[i+2]=(Math.random()-.5)*18-2;const x=u[m%u.length];o[i]=x.r,o[i+1]=x.g,o[i+2]=x.b}return{positions:p,colors:o}},[]);return S((h,p)=>{if(!d.current||!a.current)return;const o=t.current,u=s.current;r||(a.current.rotation.y+=p*.018,a.current.rotation.x+=p*.008);const m=u.x*.45,i=-u.y*.35+o*1.6;d.current.position.x=N.lerp(d.current.position.x,m,.04),d.current.position.y=N.lerp(d.current.position.y,i,.05),d.current.rotation.z=N.lerp(d.current.rotation.z,o*.14,.04)}),e.jsx("group",{ref:d,children:e.jsxs("points",{ref:a,children:[e.jsxs("bufferGeometry",{children:[e.jsx("bufferAttribute",{attach:"attributes-position",count:n.length/3,array:n,itemSize:3}),e.jsx("bufferAttribute",{attach:"attributes-color",count:l.length/3,array:l,itemSize:3})]}),e.jsx("pointsMaterial",{size:.042,vertexColors:!0,transparent:!0,opacity:.34,sizeAttenuation:!0,depthWrite:!1,blending:be})]})})}function Xe(){const t=c.useRef(0),s=c.useRef({x:0,y:0}),[r,d]=c.useState(!1);return c.useEffect(()=>{var p;const a=window.matchMedia("(prefers-reduced-motion: reduce)");d(a.matches);const n=o=>d(o.matches);(p=a.addEventListener)==null||p.call(a,"change",n);const l=()=>{const o=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);t.current=window.scrollY/o},h=o=>{s.current={x:o.clientX/window.innerWidth*2-1,y:o.clientY/window.innerHeight*2-1}};return window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("pointermove",h,{passive:!0}),()=>{var o;(o=a.removeEventListener)==null||o.call(a,"change",n),window.removeEventListener("scroll",l),window.removeEventListener("pointermove",h)}},[]),e.jsx("div",{className:"ambient-space","aria-hidden":"true",children:e.jsx(X,{fallback:null,children:e.jsx(c.Suspense,{fallback:null,children:e.jsx(Y,{camera:{position:[0,0,8],fov:50},dpr:[1,1.5],gl:{antialias:!1,alpha:!0,powerPreference:"high-performance"},children:e.jsx(We,{scrollRef:t,pointerRef:s,reducedMotion:r})})})})})}const $e=[{id:"core",label:"Liquid Core"},{id:"lattice",label:"Data Lattice"},{id:"prism",label:"Orbital Prism"}];function Ke({pointer:t}){const s=c.useRef(),r=c.useRef();return S((d,a)=>{const n=d.clock.elapsedTime;s.current&&(s.current.rotation.y+=a*.16,s.current.rotation.x=N.lerp(s.current.rotation.x,Math.sin(n*.25)*.16+t.current.y*.2,.06)),r.current&&(r.current.rotation.y-=a*.1,r.current.rotation.z+=a*.07)}),e.jsx(W,{speed:1.3,rotationIntensity:.22,floatIntensity:.45,children:e.jsxs("group",{children:[e.jsxs("mesh",{ref:s,scale:1.38,children:[e.jsx("icosahedronGeometry",{args:[1,6]}),e.jsx(Ne,{color:"#95a5ff",roughness:.14,metalness:.82,distort:.32,speed:1.4,envMapIntensity:1.5})]}),e.jsxs("mesh",{ref:r,scale:1.68,children:[e.jsx("icosahedronGeometry",{args:[1,1]}),e.jsx("meshBasicMaterial",{color:"#b7c3ff",wireframe:!0,transparent:!0,opacity:.18})]}),e.jsxs("mesh",{scale:.72,children:[e.jsx("sphereGeometry",{args:[1,24,24]}),e.jsx("meshBasicMaterial",{color:"#d2bd98",transparent:!0,opacity:.14})]})]})})}function Qe({pointer:t}){const s=c.useRef(),r=c.useRef(),{nodes:d,linePositions:a}=c.useMemo(()=>{const l=new Me(1.52,1).attributes.position,h=[],p=new Set;for(let u=0;u<l.count;u++){const m=new Pe().fromBufferAttribute(l,u),i=`${m.x.toFixed(3)},${m.y.toFixed(3)},${m.z.toFixed(3)}`;p.has(i)||(p.add(i),h.push(m))}const o=[];for(let u=0;u<h.length;u++)for(let m=u+1;m<h.length;m++)h[u].distanceTo(h[m])<1.05&&o.push(h[u].x,h[u].y,h[u].z,h[m].x,h[m].y,h[m].z);return{nodes:h,linePositions:new Float32Array(o)}},[]);return S((n,l)=>{s.current&&(s.current.rotation.y+=l*.22,s.current.rotation.x=N.lerp(s.current.rotation.x,Math.sin(n.clock.elapsedTime*.3)*.15+t.current.y*.22,.06)),r.current&&(r.current.rotation.y-=l*.28,r.current.rotation.z+=l*.14)}),e.jsx(W,{speed:1.2,rotationIntensity:.2,floatIntensity:.4,children:e.jsxs("group",{ref:s,children:[e.jsxs("lineSegments",{children:[e.jsx("bufferGeometry",{children:e.jsx("bufferAttribute",{attach:"attributes-position",count:a.length/3,array:a,itemSize:3})}),e.jsx("lineBasicMaterial",{color:"#9aa9ff",transparent:!0,opacity:.45})]}),d.map((n,l)=>e.jsxs("mesh",{position:[n.x,n.y,n.z],children:[e.jsx("sphereGeometry",{args:[l%4===0?.065:.04,14,14]}),e.jsx("meshBasicMaterial",{color:l%4===0?"#8ef0e3":"#d8e0ff"})]},l)),e.jsxs("mesh",{ref:r,scale:.78,children:[e.jsx("octahedronGeometry",{args:[1,0]}),e.jsx("meshStandardMaterial",{color:"#8e9eff",metalness:.88,roughness:.14,emissive:"#3b4999",emissiveIntensity:.5})]})]})})}function Je({pointer:t}){const s=c.useRef(),r=c.useRef();return S((d,a)=>{s.current&&(s.current.rotation.y+=a*.24,s.current.rotation.x=N.lerp(s.current.rotation.x,.3+t.current.y*.25,.06)),r.current&&(r.current.rotation.y-=a*.35,r.current.rotation.z+=a*.18)}),e.jsx(W,{speed:1.25,rotationIntensity:.25,floatIntensity:.45,children:e.jsxs("group",{children:[e.jsxs("mesh",{ref:s,scale:1.48,children:[e.jsx("octahedronGeometry",{args:[1,0]}),e.jsx("meshPhysicalMaterial",{color:"#a9b7ff",roughness:.08,metalness:.65,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.6,flatShading:!0})]}),e.jsxs("mesh",{scale:1.74,rotation:[.4,.2,0],children:[e.jsx("octahedronGeometry",{args:[1,0]}),e.jsx("meshBasicMaterial",{color:"#8ae8db",wireframe:!0,transparent:!0,opacity:.22})]}),e.jsxs("mesh",{ref:r,scale:.68,children:[e.jsx("dodecahedronGeometry",{args:[1,0]}),e.jsx("meshStandardMaterial",{color:"#7fe2d6",emissive:"#4a5cc7",emissiveIntensity:.8,metalness:.9,roughness:.15})]})]})})}function _({radius:t,speed:s,tiltX:r=0,tiltY:d=.25,opacity:a=.3,satelliteColor:n="#dce2ff"}){const l=c.useRef();return S((h,p)=>{l.current&&(l.current.rotation.z+=p*s)}),e.jsxs("group",{ref:l,rotation:[r,d,0],children:[e.jsxs("mesh",{children:[e.jsx("torusGeometry",{args:[t,.007,10,180]}),e.jsx("meshBasicMaterial",{color:"#a9b6ff",transparent:!0,opacity:a})]}),e.jsxs("mesh",{position:[t,0,0],children:[e.jsx("sphereGeometry",{args:[.042,16,16]}),e.jsx("meshBasicMaterial",{color:n})]}),e.jsxs("mesh",{position:[-t,0,0],children:[e.jsx("sphereGeometry",{args:[.025,12,12]}),e.jsx("meshBasicMaterial",{color:"#aebaff",transparent:!0,opacity:.75})]})]})}function Ze({mode:t,pointer:s}){const r=c.useRef();return S(()=>{r.current&&(r.current.rotation.y=N.lerp(r.current.rotation.y,s.current.x*.28,.05),r.current.rotation.x=N.lerp(r.current.rotation.x,-s.current.y*.18,.05))}),e.jsxs("group",{ref:r,children:[t==="core"&&e.jsx(Ke,{pointer:s}),t==="lattice"&&e.jsx(Qe,{pointer:s}),t==="prism"&&e.jsx(Je,{pointer:s}),e.jsx(_,{radius:2.12,speed:.14,tiltX:.42,tiltY:.28,opacity:.44,satelliteColor:"#8ff0e4"}),e.jsx(_,{radius:2.48,speed:-.1,tiltX:1.18,tiltY:-.32,opacity:.24,satelliteColor:"#dce2ff"}),e.jsx(_,{radius:2.82,speed:.07,tiltX:-.72,tiltY:.65,opacity:.14,satelliteColor:"#aebaff"})]})}function et(){return e.jsx(we,{resolution:256,children:e.jsxs("group",{rotation:[-Math.PI/3,0,0],children:[e.jsx(O,{form:"circle",intensity:3.2,color:"#dce2f5",scale:6,position:[0,4,-4]}),e.jsx(O,{form:"rect",intensity:2.1,color:"#d6c09d",scale:[8,2,1],position:[-5,1,2]}),e.jsx(O,{form:"rect",intensity:2,color:"#7e8cc7",scale:[8,3,1],position:[5,-2,3]}),e.jsx(O,{form:"ring",intensity:1.4,color:"#f3f1ec",scale:4,position:[0,-4,4]})]})})}function ne(){return e.jsxs("div",{className:"orb-fallback","aria-hidden":"true",children:[e.jsx("div",{className:"orb-fallback-core"}),e.jsx("div",{className:"orb-fallback-ring ring-a"}),e.jsx("div",{className:"orb-fallback-ring ring-b"})]})}function tt(){const[t,s]=c.useState("core"),r=c.useRef({x:0,y:0}),d=n=>{const l=n.currentTarget.getBoundingClientRect();r.current={x:(n.clientX-l.left)/l.width*2-1,y:(n.clientY-l.top)/l.height*2-1}},a=()=>{r.current={x:0,y:0}};return e.jsxs("div",{className:"orb-scene-wrapper",onPointerMove:d,onPointerLeave:a,children:[e.jsx("div",{className:"orb-scene","aria-label":"Interactive 3D sculpture — drag to orbit",children:e.jsx(X,{fallback:e.jsx(ne,{}),children:e.jsx(c.Suspense,{fallback:e.jsx(ne,{}),children:e.jsxs(Y,{camera:{position:[0,0,6.4],fov:42},dpr:[1,1.8],gl:{antialias:!0,alpha:!0},children:[e.jsx("ambientLight",{intensity:.65}),e.jsx("pointLight",{position:[4,3,4],intensity:26,color:"#b2bfff"}),e.jsx("pointLight",{position:[-4,-2.5,3],intensity:16,color:"#5cd6cb"}),e.jsx("pointLight",{position:[0,-4,-3],intensity:12,color:"#6370d6"}),e.jsx(Ze,{mode:t,pointer:r}),e.jsx(ke,{count:70,scale:6.8,size:1.45,speed:.22,opacity:.48,color:"#cbd4ff"}),e.jsx(et,{}),e.jsx(ce,{enableZoom:!1,enablePan:!1,enableDamping:!0,dampingFactor:.055,autoRotate:!0,autoRotateSpeed:.55,rotateSpeed:.65})]})})})}),e.jsx("div",{className:"orb-controls",role:"group","aria-label":"3D visualization mode",children:$e.map(n=>e.jsx("button",{type:"button",className:t===n.id?"orb-pill active":"orb-pill",onClick:()=>s(n.id),children:n.label},n.id))})]})}const st=[{id:"particles",label:"01 Kinetic"},{id:"relief",label:"02 Relief"},{id:"mono",label:"03 Lens"}],rt=`
  uniform sampler2D uTexture;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform float uPulseStart;

  varying vec2 vUv;
  varying float vLuma;
  varying float vDist;
  varying float vRing;

  void main() {
    vUv = uv;
    vec4 tex = texture2D(uTexture, uv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vLuma = luma;

    float d = distance(uv, uPointer);
    vDist = d;

    float hoverWave = exp(-d * 6.0) * uHover * (0.1 + 0.025 * sin(d * 26.0 - uTime * 4.5));

    float pulseAge = uTime - uPulseStart;
    float pulseMask = step(0.0, pulseAge) * exp(-pulseAge * 1.9);
    float ring = exp(-pow((d - pulseAge * 0.8) * 9.5, 2.0)) * pulseMask;
    vRing = ring;

    vec3 pos = position;
    float centerWeight = smoothstep(0.78, 0.18, distance(uv, vec2(0.5, 0.48)));
    float breathe = sin(uTime * 1.05 + uv.x * 3.2 + uv.y * 2.4) * 0.012;
    pos.z += (luma * 0.22 * (0.45 + 0.55 * centerWeight)) + breathe + hoverWave + ring * 0.18;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,at=`
  uniform sampler2D uTexture;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform float uMode;

  varying vec2 vUv;
  varying float vLuma;
  varying float vDist;
  varying float vRing;

  float roundedRectSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 texel = vec2(1.0 / 240.0);
    vec3 col = texture2D(uTexture, vUv).rgb;

    float lL = dot(texture2D(uTexture, vUv - vec2(texel.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lR = dot(texture2D(uTexture, vUv + vec2(texel.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lD = dot(texture2D(uTexture, vUv - vec2(0.0, texel.y)).rgb, vec3(0.299, 0.587, 0.114));
    float lU = dot(texture2D(uTexture, vUv + vec2(0.0, texel.y)).rgb, vec3(0.299, 0.587, 0.114));

    vec3 normal = normalize(vec3((lL - lR) * 2.8, (lD - lU) * 2.8, 1.0));
    vec3 lightDir = normalize(vec3((uPointer - 0.5) * 1.8 * uHover + vec2(0.25, 0.35), 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);

    float diff = max(dot(normal, lightDir), 0.0);
    float spec = pow(max(dot(normal, halfDir), 0.0), 22.0) * (0.06 + 0.14 * uHover);

    vec3 shaded = col * (0.86 + diff * 0.2) + vec3(0.96, 0.89, 0.78) * spec;
    shaded += vec3(0.88, 0.82, 0.72) * vRing * 0.14;

    if (uMode > 0.5) {
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      float contrastLuma = smoothstep(0.04, 0.94, luma);
      vec3 mono = vec3(contrastLuma) * vec3(1.0, 0.98, 0.94);
      float lens = smoothstep(0.34, 0.08, vDist) * uHover;
      float lensRing = exp(-pow((vDist - 0.25) * 32.0, 2.0)) * uHover * 0.22;
      shaded = mix(mono, shaded, lens) + vec3(0.86, 0.78, 0.65) * lensRing;
    }

    float grain = (fract(sin(dot(vUv * 512.0 + fract(uTime * 0.1), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.022;
    shaded += grain;

    float sdf = roundedRectSDF(vUv - 0.5, vec2(0.475), 0.045);
    float edgeMask = 1.0 - smoothstep(-0.015, 0.01, sdf);
    float vignette = smoothstep(0.76, 0.24, distance(vUv, vec2(0.5, 0.5)));
    shaded *= mix(0.84, 1.0, vignette);

    if (edgeMask < 0.01) discard;
    gl_FragColor = vec4(clamp(shaded, 0.0, 1.0), edgeMask);
  }
`,it=`
  attribute vec3 aColor;
  attribute float aLuma;
  attribute float aSeed;

  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform float uPulseStart;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vEnergy;

  void main() {
    vec3 pos = position;
    vec2 pointerWorld = (uPointer - 0.5) * 3.15;

    float d = distance(pos.xy, pointerWorld);
    float influence = smoothstep(0.68, 0.0, d) * uHover;

    vec2 dir = normalize(pos.xy - pointerWorld + vec2(0.0001, 0.0002));
    vec2 swirl = vec2(-dir.y, dir.x);

    pos.xy += dir * influence * 0.38 + swirl * influence * 0.16;
    pos.z += aLuma * 0.46;
    pos.z += sin(uTime * 1.35 + aSeed * 6.2831) * 0.032;
    pos.z += influence * 0.48;

    float pulseAge = uTime - uPulseStart;
    float pulseMask = step(0.0, pulseAge) * exp(-pulseAge * 1.7);
    float dNorm = d / 3.15;
    float ring = exp(-pow((dNorm - pulseAge * 0.85) * 9.0, 2.0)) * pulseMask;
    pos.z += ring * 0.5;
    pos.xy += dir * ring * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float size = (3.05 + aLuma * 1.15 + influence * 2.0 + ring * 2.2) * uPixelRatio;
    gl_PointSize = size * (4.6 / max(1.0, -mvPosition.z));

    vColor = aColor;
    vEnergy = clamp(influence + ring, 0.0, 1.0);
  }
`,nt=`
  varying vec3 vColor;
  varying float vEnergy;

  void main() {
    float dist = length(gl_PointCoord - 0.5);
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.16, dist) * (0.88 + 0.12 * vEnergy);
    vec3 col = mix(vColor, vColor * 1.18 + vec3(0.08, 0.06, 0.04), vEnergy * 0.55);
    gl_FragColor = vec4(col, alpha);
  }
`;function ot(){const t=c.useMemo(()=>new Float32Array([-1.66,1.66,.16,-1.44,1.66,.16,-1.66,1.66,.16,-1.66,1.44,.16,1.66,1.66,.16,1.44,1.66,.16,1.66,1.66,.16,1.66,1.44,.16,-1.66,-1.66,.16,-1.44,-1.66,.16,-1.66,-1.66,.16,-1.66,-1.44,.16,1.66,-1.66,.16,1.44,-1.66,.16,1.66,-1.66,.16,1.66,-1.44,.16]),[]);return e.jsxs("lineSegments",{children:[e.jsx("bufferGeometry",{children:e.jsx("bufferAttribute",{attach:"attributes-position",count:t.length/3,array:t,itemSize:3})}),e.jsx("lineBasicMaterial",{color:"#d2bd98",transparent:!0,opacity:.42})]})}function ct({imageUrl:t,mode:s,pointerUvRef:r,hoverRef:d,pulseRef:a}){const n=c.useRef(),l=c.useRef(),h=c.useRef(),{gl:p}=Ae(),[o,u]=c.useState(null);c.useEffect(()=>{let k=!0;const j=new Image;return j.crossOrigin="anonymous",j.src=t,j.onload=()=>{if(!k)return;const P=new Se(j);P.needsUpdate=!0,P.minFilter=se,P.magFilter=se;const y=132,A=document.createElement("canvas");A.width=y,A.height=y;const C=A.getContext("2d");C.drawImage(j,0,0,y,y);const U=C.getImageData(0,0,y,y).data,E=y*y,T=new Float32Array(E*3),z=new Float32Array(E*3),$=new Float32Array(E),K=new Float32Array(E);let w=0;for(let L=0;L<y;L++)for(let R=0;R<y;R++){const V=(L*y+R)*4,Q=U[V]/255,J=U[V+1]/255,Z=U[V+2]/255,he=.299*Q+.587*J+.114*Z,ee=R/(y-1),te=L/(y-1),pe=(ee-.5)*3.15,me=(.5-te)*3.15,xe=Math.abs(ee-.5)-.455,fe=Math.abs(te-.5)-.455;Math.hypot(Math.max(xe,0),Math.max(fe,0))>.045||(T[w*3]=pe,T[w*3+1]=me,T[w*3+2]=0,z[w*3]=Q,z[w*3+1]=J,z[w*3+2]=Z,$[w]=he,K[w]=(L*37+R*17)%100/100,w++)}const I=new Ce;I.setAttribute("position",new F(T.slice(0,w*3),3)),I.setAttribute("aColor",new F(z.slice(0,w*3),3)),I.setAttribute("aLuma",new F($.slice(0,w),1)),I.setAttribute("aSeed",new F(K.slice(0,w),1)),u({texture:P,particleGeo:I})},()=>{k=!1}},[t]),c.useEffect(()=>()=>{var k,j;(k=o==null?void 0:o.texture)==null||k.dispose(),(j=o==null?void 0:o.particleGeo)==null||j.dispose()},[o]);const m=c.useMemo(()=>({uTexture:{value:(o==null?void 0:o.texture)??null},uPointer:{value:new H(.5,.5)},uHover:{value:0},uTime:{value:0},uPulseStart:{value:-10},uMode:{value:0}}),[o]),i=c.useMemo(()=>({uPointer:{value:new H(.5,.5)},uHover:{value:0},uTime:{value:0},uPulseStart:{value:-10},uPixelRatio:{value:Math.min(p.getPixelRatio(),2)}}),[p]),x=c.useRef(new H(.5,.5)),b=c.useRef(0);return S(k=>{const j=k.clock.elapsedTime;if(x.current.lerp(r.current,.1),b.current=N.lerp(b.current,d.current,.08),a.current.pending&&(a.current.startTime=j,a.current.pending=!1),n.current){const P=Math.sin(j*.55)*.11,y=Math.cos(j*.42)*.045,A=P+(x.current.x-.5)*.3*b.current,C=y+(.5-x.current.y)*.22*b.current;n.current.rotation.y=N.lerp(n.current.rotation.y,A,.08),n.current.rotation.x=N.lerp(n.current.rotation.x,C,.08)}l.current&&(o!=null&&o.texture)&&(l.current.uniforms.uTexture.value=o.texture,l.current.uniforms.uPointer.value.copy(x.current),l.current.uniforms.uHover.value=b.current,l.current.uniforms.uTime.value=j,l.current.uniforms.uPulseStart.value=a.current.startTime,l.current.uniforms.uMode.value=s==="mono"?1:0),h.current&&(h.current.uniforms.uPointer.value.copy(x.current),h.current.uniforms.uHover.value=b.current,h.current.uniforms.uTime.value=j,h.current.uniforms.uPulseStart.value=a.current.startTime)}),o?e.jsxs("group",{ref:n,children:[e.jsxs("mesh",{position:[0,0,-.18],children:[e.jsx("planeGeometry",{args:[3.22,3.22]}),e.jsx("meshBasicMaterial",{color:"#0d0e13",transparent:!0,opacity:.82})]}),s==="particles"?e.jsx("points",{geometry:o.particleGeo,children:e.jsx("shaderMaterial",{ref:h,vertexShader:it,fragmentShader:nt,uniforms:i,transparent:!0,depthWrite:!1})}):e.jsxs("mesh",{children:[e.jsx("planeGeometry",{args:[3.15,3.15,136,136]}),e.jsx("shaderMaterial",{ref:l,vertexShader:rt,fragmentShader:at,uniforms:m,transparent:!0,toneMapped:!1})]}),e.jsx(ot,{})]}):null}function oe({imageUrl:t}){return e.jsx("div",{className:"portrait-fallback",children:e.jsx("img",{src:t,alt:"Eshanth Donikena"})})}function lt({imageUrl:t}){const[s,r]=c.useState("particles"),d=c.useRef(new H(.5,.5)),a=c.useRef(0),n=c.useRef({pending:!1,startTime:-10}),l=o=>{const u=o.currentTarget.getBoundingClientRect(),m=N.clamp((o.clientX-u.left)/u.width,0,1),i=N.clamp(1-(o.clientY-u.top)/u.height,0,1);d.current.set(m,i),a.current=1},h=()=>{a.current=0},p=()=>{n.current.pending=!0};return e.jsxs("div",{className:"portrait-stage",children:[e.jsx("div",{className:"portrait-canvas-wrap",onPointerMove:l,onPointerLeave:h,onClick:p,role:"img","aria-label":"Interactive 3D portrait of Eshanth Donikena — move cursor, drag to tilt, or click to pulse",children:e.jsx(X,{fallback:e.jsx(oe,{imageUrl:t}),children:e.jsx(c.Suspense,{fallback:e.jsx(oe,{imageUrl:t}),children:e.jsxs(Y,{camera:{position:[0,0,4.45],fov:44},dpr:[1,2],gl:{antialias:!0,alpha:!0},children:[e.jsx(ct,{imageUrl:t,mode:s,pointerUvRef:d,hoverRef:a,pulseRef:n}),e.jsx(ce,{enableZoom:!1,enablePan:!1,enableDamping:!0,dampingFactor:.07,rotateSpeed:.5,minAzimuthAngle:-.55,maxAzimuthAngle:.55,minPolarAngle:Math.PI/2-.42,maxPolarAngle:Math.PI/2+.42})]})})})}),e.jsxs("div",{className:"portrait-hud",children:[e.jsx("div",{className:"portrait-modes",role:"group","aria-label":"3D portrait mode",children:st.map(o=>e.jsx("button",{type:"button",className:s===o.id?"portrait-mode-btn active":"portrait-mode-btn",onClick:()=>r(o.id),children:o.label},o.id))}),e.jsx("span",{className:"portrait-hint",children:"MOVE · DRAG · CLICK"})]})]})}function dt({type:t,Icon:s}){return e.jsxs("div",{className:`project-art project-art--${t}`,children:[e.jsx("div",{className:"art-grid"}),e.jsx("div",{className:"art-ring ring-one"}),e.jsx("div",{className:"art-ring ring-two"}),t==="sales"&&e.jsxs("div",{className:"art-bars","aria-hidden":"true",children:[e.jsx("span",{style:{"--h":"38%"}}),e.jsx("span",{style:{"--h":"62%"}}),e.jsx("span",{style:{"--h":"48%"}}),e.jsx("span",{style:{"--h":"82%"}}),e.jsx("span",{style:{"--h":"70%"}})]}),t==="student"&&e.jsxs("svg",{className:"art-network",viewBox:"0 0 220 120","aria-hidden":"true",children:[e.jsxs("g",{stroke:"rgba(174,186,255,0.28)",strokeWidth:"1.2",children:[e.jsx("line",{x1:"36",y1:"30",x2:"110",y2:"22"}),e.jsx("line",{x1:"36",y1:"30",x2:"110",y2:"60"}),e.jsx("line",{x1:"36",y1:"90",x2:"110",y2:"60"}),e.jsx("line",{x1:"36",y1:"90",x2:"110",y2:"98"}),e.jsx("line",{x1:"110",y1:"22",x2:"184",y2:"60"}),e.jsx("line",{x1:"110",y1:"60",x2:"184",y2:"60"}),e.jsx("line",{x1:"110",y1:"98",x2:"184",y2:"60"})]}),e.jsxs("g",{fill:"#aebaff",children:[e.jsx("circle",{cx:"36",cy:"30",r:"3.5"}),e.jsx("circle",{cx:"36",cy:"90",r:"3.5"}),e.jsx("circle",{cx:"110",cy:"22",r:"3.5"}),e.jsx("circle",{cx:"110",cy:"60",r:"4",fill:"#8ef0e3"}),e.jsx("circle",{cx:"110",cy:"98",r:"3.5"}),e.jsx("circle",{cx:"184",cy:"60",r:"4.5",fill:"#d8e0ff"})]})]}),t==="loan"&&e.jsxs("div",{className:"art-radar","aria-hidden":"true",children:[e.jsx("span",{className:"radar-sweep"}),e.jsx("span",{className:"radar-dot dot-a"}),e.jsx("span",{className:"radar-dot dot-b"})]}),e.jsx("div",{className:"art-icon",children:e.jsx(s,{size:32,strokeWidth:1.35})}),e.jsx("span",{className:"art-orbit-dot"})]})}function ut({project:t,onClose:s}){return c.useEffect(()=>{if(!t)return;const r=d=>{d.key==="Escape"&&s()};return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[t,s]),e.jsx(ye,{children:t&&e.jsx(g.div,{className:"modal-backdrop",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:s,role:"dialog","aria-modal":"true","aria-labelledby":"modal-project-title",children:e.jsxs(g.div,{className:"modal-card",initial:{opacity:0,y:28,scale:.96},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:18,scale:.96},transition:{duration:.28,ease:[.22,1,.36,1]},onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"eyebrow",children:["PROJECT ",t.number," · ",t.type]}),e.jsx("h3",{id:"modal-project-title",children:t.title})]}),e.jsx("button",{type:"button",className:"modal-close",onClick:s,"aria-label":"Close project details",children:e.jsx(ue,{size:18})})]}),e.jsx("p",{className:"modal-summary",children:t.summary}),e.jsxs("div",{className:"modal-highlights",children:[e.jsx("span",{className:"modal-label",children:"KEY FOCUS & WORKFLOW"}),e.jsx("ul",{children:t.highlights.map(r=>e.jsxs("li",{children:[e.jsx(Fe,{size:15}),e.jsx("span",{children:r})]},r))})]}),e.jsxs("div",{className:"modal-footer",children:[e.jsx("div",{className:"tag-list",children:t.stack.map(r=>e.jsx("span",{children:r},r))}),e.jsxs("a",{className:"button button-primary",href:t.href,target:"_blank",rel:"noreferrer",children:["View on GitHub ",e.jsx(M,{size:16})]})]})]})})})}function B({as:t="div",className:s="",children:r,maxTilt:d=8,...a}){const n=c.useRef(null),l=p=>{if(p.pointerType==="touch")return;const o=n.current;if(!o)return;const u=o.getBoundingClientRect(),m=(p.clientX-u.left)/u.width,i=(p.clientY-u.top)/u.height,x=(m-.5)*d*2,b=(.5-i)*d*2;o.style.setProperty("--mx",`${(m*100).toFixed(2)}%`),o.style.setProperty("--my",`${(i*100).toFixed(2)}%`),o.style.setProperty("--rx",`${b.toFixed(2)}deg`),o.style.setProperty("--ry",`${x.toFixed(2)}deg`),o.style.setProperty("--spot-opacity","1")},h=()=>{const p=n.current;p&&(p.style.setProperty("--rx","0deg"),p.style.setProperty("--ry","0deg"),p.style.setProperty("--spot-opacity","0"))};return e.jsx(t,{ref:n,className:`tilt-card ${s}`.trim(),onPointerMove:l,onPointerLeave:h,...a,children:r})}const v={initials:"ED",name:"Eshanth Donikena",role:"B.Tech CS & AI · Data Analytics",location:"BASED IN INDIA",email:"eshanthdonikena230@gmail.com",github:"https://github.com/Eshanth1727",linkedin:"https://www.linkedin.com/in/eshanth-donikena-28ba1a349/",resumeUrl:"/assets/Eshanth_Donikena_Resume.pdf",portraitUrl:"/assets/eshanth-portrait.jpg"},ht=[["About","#about"],["Projects","#projects"],["Skills","#skills"],["Journey","#journey"],["Contact","#contact"]],pt=["Data Analytics","Python & Pandas","SQL & Modeling","Applied AI","Interactive BI"],mt=[{index:"01",title:"Analytical mindset",detail:"Breaking noisy datasets into clear patterns, trends, and testable questions."},{index:"02",title:"Hands-on projects",detail:"Learning through end-to-end builds across dashboards, SQL exploration, and ML."},{index:"03",title:"Always learning",detail:"Continuously sharpening foundations in statistics, databases, and applied AI."}],xt=[{number:"01",artType:"sales",title:"Sales Data Analysis Dashboard",type:"DATA ANALYTICS",description:"An interactive view of sales performance designed to turn raw business data into clear trends and actionable insights.",summary:"Built to explore revenue patterns, product performance, and regional breakdowns through structured data preparation in Python/Pandas and interactive visual storytelling in Power BI.",highlights:["Cleaned and transformed raw transactional tables using Python and Pandas for consistent reporting.","Designed interactive Power BI views to surface seasonal trends, category mix, and performance drivers.","Structured visual KPIs so stakeholders can quickly move from high-level summaries to granular slices."],stack:["Python","Pandas","Power BI","Data Visualization"],href:"https://github.com/Eshanth1727/sales-data-analysis-dashboard",icon:de},{number:"02",artType:"student",title:"Student Performance Prediction",type:"MACHINE LEARNING",description:"A predictive system that applies machine-learning techniques to student data to estimate academic performance.",summary:"An applied machine learning workflow that examines academic and behavioral indicators to model student outcomes, paired with a clean web interface for interactive input.",highlights:["Prepared and analyzed student attributes with Pandas to identify key features influencing scores.","Trained and evaluated regression/classification pipelines using supervised ML workflows in Python.","Connected predictions to a lightweight HTML/CSS interface for accessible input and result display."],stack:["Python","Machine Learning","Pandas","HTML / CSS"],href:"https://github.com/Eshanth1727/student-performance-prediction",icon:De},{number:"03",artType:"loan",title:"Bank Loan Risk Analysis",type:"BUSINESS ANALYTICS",description:"An analysis project focused on understanding loan applicant data and exploring patterns relevant to credit risk.",summary:"A structured credit-risk exploration combining SQL querying and Python analysis to examine applicant profiles, repayment indicators, and risk segmentation.",highlights:["Queried and aggregated applicant records with SQL to uncover default-related distributions.","Analyzed credit attributes in Python to compare borrower segments and risk factors.","Visualized risk profiles to communicate lending insights clearly for decision support."],stack:["SQL","Python","Data Analysis","Visualization"],href:"https://github.com/Eshanth1727/bank-loan-risk-analysis",icon:Ue}],ft=[{index:"01",title:"Data & Analytics",subtitle:"Turning raw records into clear narratives",icon:de,items:["SQL","Excel","Power BI","Statistics","Data Cleaning"]},{index:"02",title:"Programming",subtitle:"Wrangling data and building clean interfaces",icon:Be,items:["Python","Pandas","NumPy","HTML","CSS"]},{index:"03",title:"Tools & Foundations",subtitle:"Core systems, storage, and intelligent models",icon:He,items:["MySQL","SQLite","Git","GitHub","DBMS","Machine Learning"]}],yt=[{date:"2023 — 2027 · EXPECTED",title:"B.Tech · Computer Science & AI",org:"Parul University · Vadodara, Gujarat",detail:"Building foundations in computer science, artificial intelligence, databases and software development.",kind:"education"},{date:"HACKATHON",title:"National-level finalist",org:"Innova Hack · Team Lead",detail:"Led a project team and collaborated through the competition journey to reach the finals.",kind:"award"}],vt=[{num:"01",name:"SQL Basic",issuer:"HackerRank",href:"/assets/hackerrank-sql-certificate.png"},{num:"02",name:"Data Analytics Job Simulation",issuer:"Deloitte · Forage",href:"/assets/deloitte-data-analytics.pdf"},{num:"03",name:"AWS Cloud Practitioner Foundation",issuer:"ScholarHat",href:"/assets/aws-cloud-practitioner.pdf"},{num:"04",name:"Introduction to Internet of Things",issuer:"NPTEL · IIT Kharagpur",href:"/assets/nptel-iot-certificate.png"}],q={hidden:{opacity:0,y:24},visible:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}}};function G({eyebrow:t,title:s,note:r}){return e.jsxs(g.div,{className:"section-heading",variants:q,initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.25},children:[e.jsx("span",{className:"eyebrow",children:t}),e.jsx("h2",{children:s}),r&&e.jsx("p",{children:r})]})}function jt(){const[t,s]=c.useState(!1),[r,d]=c.useState(null),[a,n]=c.useState(!1),[l,h]=c.useState("#home"),{scrollYProgress:p}=ve(),o=je(p,{stiffness:140,damping:24,restDelta:.001});c.useEffect(()=>{const x=["home","about","projects","skills","journey","contact"].map(k=>document.getElementById(k)).filter(Boolean);if(!x.length)return;const b=new IntersectionObserver(k=>{var P,y;const j=k.filter(A=>A.isIntersecting).sort((A,C)=>C.intersectionRatio-A.intersectionRatio);(y=(P=j[0])==null?void 0:P.target)!=null&&y.id&&h(`#${j[0].target.id}`)},{rootMargin:"-28% 0px -50% 0px",threshold:[.1,.35,.6]});return x.forEach(k=>b.observe(k)),()=>b.disconnect()},[]);const u=()=>s(!1),m=async()=>{try{await navigator.clipboard.writeText(v.email),n(!0),setTimeout(()=>n(!1),2200)}catch{window.location.href=`mailto:${v.email}`}};return e.jsxs("div",{className:"site-shell",children:[e.jsx(Xe,{}),e.jsx("div",{className:"noise","aria-hidden":"true"}),e.jsx(g.div,{className:"scroll-progress",style:{scaleX:o},"aria-hidden":"true"}),e.jsx("header",{className:"topbar-wrap",children:e.jsxs("div",{className:"topbar",children:[e.jsxs("a",{className:"wordmark",href:"#home",onClick:u,children:[v.initials,e.jsx("span",{children:"."})]}),e.jsx("nav",{className:t?"nav-links open":"nav-links","aria-label":"Primary",children:ht.map(([i,x])=>e.jsx("a",{href:x,onClick:u,className:l===x?"active":void 0,children:i},i))}),e.jsxs("a",{className:"top-cta",href:`mailto:${v.email}`,children:["Let’s talk ",e.jsx(M,{size:15})]}),e.jsx("button",{type:"button",className:"menu-toggle",onClick:()=>s(!t),"aria-label":"Toggle navigation","aria-expanded":t,children:t?e.jsx(ue,{size:20}):e.jsx(Ye,{size:20})})]})}),e.jsxs("main",{children:[e.jsxs("section",{className:"hero section-wrap",id:"home",children:[e.jsxs("div",{className:"hero-copy",children:[e.jsxs(g.div,{className:"availability",initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{delay:.12},children:[e.jsx("span",{className:"status-dot"}),"OPEN TO OPPORTUNITIES"]}),e.jsxs(g.p,{className:"hero-kicker",initial:{opacity:0},animate:{opacity:1},transition:{delay:.22},children:["HELLO, I’M ",v.name.toUpperCase()]}),e.jsxs(g.h1,{initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{delay:.3,duration:.8},children:["Curious mind.",e.jsx("br",{}),e.jsx("span",{children:"Clear insights."})]}),e.jsx(g.p,{className:"hero-description",initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{delay:.45},children:"I’m a Computer Science student focused on data analytics and applied AI — turning complex data into simple, useful decisions."}),e.jsxs(g.div,{className:"hero-actions",initial:{opacity:0},animate:{opacity:1},transition:{delay:.6},children:[e.jsxs("a",{className:"button button-primary",href:"#projects",children:["Explore my work ",e.jsx(M,{size:17})]}),e.jsxs("a",{className:"button button-ghost",href:v.resumeUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(re,{size:15})," Resume"]}),e.jsxs("a",{className:"text-link",href:v.github,target:"_blank",rel:"noreferrer",children:[e.jsx(ae,{size:17})," GitHub"]}),e.jsxs("a",{className:"text-link",href:v.linkedin,target:"_blank",rel:"noreferrer",children:[e.jsx(ie,{size:17})," LinkedIn"]})]}),e.jsxs(g.div,{className:"hero-meta",initial:{opacity:0},animate:{opacity:1},transition:{delay:.78},children:[e.jsx("span",{children:v.location}),e.jsx("span",{className:"meta-line"}),e.jsx("span",{children:"DATA · CODE · CURIOSITY"})]})]}),e.jsxs(g.div,{className:"hero-visual",initial:{opacity:0,scale:.93},animate:{opacity:1,scale:1},transition:{duration:1,delay:.2},children:[e.jsx("div",{className:"visual-glow","aria-hidden":"true"}),e.jsx(tt,{}),e.jsxs("div",{className:"visual-caption",children:[e.jsx("span",{children:"FIG. 01 · DRAG TO ORBIT"}),e.jsx("span",{children:"Ideas in motion"})]})]}),e.jsxs("a",{className:"scroll-cue",href:"#about",children:[e.jsx("span",{children:"SCROLL TO EXPLORE"}),e.jsx(Te,{size:14})]})]}),e.jsx("section",{className:"intro-band",id:"about",children:e.jsxs("div",{className:"section-wrap intro-grid",children:[e.jsxs("div",{className:"intro-aside",children:[e.jsx(G,{eyebrow:"A LITTLE ABOUT ME",title:e.jsxs(e.Fragment,{children:["Building with",e.jsx("br",{}),e.jsx("em",{children:"curiosity."})]})}),e.jsx(lt,{imageUrl:v.portraitUrl}),e.jsx("div",{className:"focus-strip","aria-label":"Focus areas",children:pt.map(i=>e.jsx("span",{children:i},i))})]}),e.jsxs(g.div,{className:"intro-text",variants:q,initial:"hidden",whileInView:"visible",viewport:{once:!0},children:[e.jsx("p",{className:"large-copy",children:"I enjoy finding the story hidden inside data and building practical solutions around it."}),e.jsx("p",{children:"I’m pursuing my B.Tech in Computer Science with an Artificial Intelligence specialization. My interests sit at the intersection of analytics, problem-solving and technology. I like learning by building — from dashboards that explain business performance to ML projects that explore real-world patterns."}),e.jsx("div",{className:"intro-facts",children:mt.map(i=>e.jsxs(B,{className:"pillar-card",maxTilt:6,children:[e.jsx("strong",{children:i.index}),e.jsx("h3",{children:i.title}),e.jsx("p",{children:i.detail})]},i.index))})]})]})}),e.jsxs("section",{className:"projects-section section-wrap",id:"projects",children:[e.jsx(G,{eyebrow:"SELECTED WORK · 2025—26",title:"Projects with purpose.",note:"Interactive case studies of things I’ve explored, analysed and built. Select a card to inspect its workflow."}),e.jsx("div",{className:"project-grid",children:xt.map((i,x)=>e.jsx(g.div,{initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{delay:x*.1,duration:.55},children:e.jsxs(B,{as:"article",className:"project-card",maxTilt:7,children:[e.jsxs("div",{className:"project-top",children:[e.jsxs("span",{children:[i.number," / 03"]}),e.jsx("span",{className:"project-type",children:i.type})]}),e.jsx(dt,{type:i.artType,Icon:i.icon}),e.jsxs("div",{className:"project-content",children:[e.jsx("h3",{children:i.title}),e.jsx("p",{children:i.description}),e.jsx("div",{className:"tag-list",children:i.stack.map(b=>e.jsx("span",{children:b},b))}),e.jsxs("div",{className:"project-actions",children:[e.jsxs("button",{type:"button",className:"project-inspect",onClick:()=>d(i),children:[e.jsx(_e,{size:14})," Inspect details"]}),e.jsxs("a",{className:"project-link",href:i.href,target:"_blank",rel:"noreferrer",children:["GitHub ",e.jsx(M,{size:15})]})]})]})]})},i.number))})]}),e.jsx("section",{className:"skills-section",id:"skills",children:e.jsxs("div",{className:"section-wrap",children:[e.jsx(G,{eyebrow:"MY TOOLKIT",title:"Tools I think with.",note:"A growing toolkit for exploring data and building useful things."}),e.jsx("div",{className:"skills-grid",children:ft.map((i,x)=>{const b=i.icon;return e.jsx(g.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:x*.1},children:e.jsxs(B,{className:"skill-card",maxTilt:6,children:[e.jsxs("div",{className:"skill-card-head",children:[e.jsx("span",{className:"skill-index",children:i.index}),e.jsx("span",{className:"skill-icon-badge",children:e.jsx(b,{size:16})})]}),e.jsx("h3",{children:i.title}),e.jsx("p",{className:"skill-subtitle",children:i.subtitle}),e.jsx("div",{className:"skill-tags",children:i.items.map(k=>e.jsx("span",{children:k},k))})]})},i.title)})})]})}),e.jsxs("section",{className:"journey-section section-wrap",id:"journey",children:[e.jsx(G,{eyebrow:"THE JOURNEY SO FAR",title:"Learning by doing."}),e.jsxs("div",{className:"journey-grid",children:[e.jsx(g.div,{className:"journey-main",variants:q,initial:"hidden",whileInView:"visible",viewport:{once:!0},children:yt.map(i=>e.jsxs("div",{className:"timeline-item",children:[e.jsx("span",{className:"timeline-mark",children:i.kind==="education"?e.jsx(Ve,{size:18}):e.jsx(ze,{size:18})}),e.jsxs("div",{children:[e.jsx("span",{className:"timeline-date",children:i.date}),e.jsx("h3",{children:i.title}),e.jsx("p",{children:i.org}),e.jsx("small",{children:i.detail})]})]},i.title))}),e.jsx(g.aside,{initial:{opacity:0,x:20},whileInView:{opacity:1,x:0},viewport:{once:!0},children:e.jsxs(B,{className:"credential-panel",maxTilt:5,children:[e.jsx("span",{className:"eyebrow",children:"CERTIFICATIONS"}),e.jsx("ul",{children:vt.map(i=>e.jsx("li",{children:e.jsxs("a",{className:"cert-link",href:i.href,target:"_blank",rel:"noreferrer",children:[e.jsx("span",{className:"cert-num",children:i.num}),e.jsxs("div",{children:[e.jsx("strong",{children:i.name}),e.jsx("small",{children:i.issuer})]}),e.jsx(M,{size:14,className:"cert-arrow"})]})},i.num))})]})})]})]}),e.jsx("section",{className:"contact-section",id:"contact",children:e.jsxs("div",{className:"section-wrap contact-inner",children:[e.jsxs(g.div,{initial:{opacity:0,y:25},whileInView:{opacity:1,y:0},viewport:{once:!0},children:[e.jsx("span",{className:"eyebrow",children:"HAVE A GOOD PROJECT IN MIND?"}),e.jsxs("h2",{children:["Let’s make",e.jsx("br",{}),e.jsx("em",{children:"something matter."})]}),e.jsx("p",{children:"I’m open to entry-level opportunities, internships and conversations around data, analytics and technology."}),e.jsxs("div",{className:"contact-cta-row",children:[e.jsxs("a",{className:"button button-primary contact-button",href:`mailto:${v.email}`,children:["Get in touch ",e.jsx(M,{size:17})]}),e.jsx("button",{type:"button",className:"button button-ghost",onClick:m,children:a?e.jsxs(e.Fragment,{children:[e.jsx(Oe,{size:15})," Email copied"]}):e.jsxs(e.Fragment,{children:[e.jsx(Ge,{size:15})," Copy email"]})})]})]}),e.jsxs("div",{className:"contact-links",children:[e.jsxs("a",{href:`mailto:${v.email}`,children:[e.jsx(qe,{size:17}),e.jsx("span",{children:v.email}),e.jsx(M,{size:15})]}),e.jsxs("a",{href:v.linkedin,target:"_blank",rel:"noreferrer",children:[e.jsx(ie,{size:17}),e.jsx("span",{children:"LinkedIn"}),e.jsx(M,{size:15})]}),e.jsxs("a",{href:v.github,target:"_blank",rel:"noreferrer",children:[e.jsx(ae,{size:17}),e.jsx("span",{children:"GitHub · Eshanth1727"}),e.jsx(M,{size:15})]}),e.jsxs("a",{href:v.resumeUrl,target:"_blank",rel:"noreferrer",children:[e.jsx(re,{size:17}),e.jsx("span",{children:"Resume (PDF)"}),e.jsx(M,{size:15})]})]})]})})]}),e.jsxs("footer",{className:"footer section-wrap",children:[e.jsxs("a",{className:"wordmark",href:"#home",children:[v.initials,e.jsx("span",{children:"."})]}),e.jsx("span",{children:"DESIGNED & BUILT WITH CURIOSITY"}),e.jsxs("span",{children:["© ",new Date().getFullYear()," ",v.name.toUpperCase()]})]}),e.jsx(ut,{project:r,onClose:()=>d(null)})]})}Ie.createRoot(document.getElementById("root")).render(e.jsx(ge.StrictMode,{children:e.jsx(jt,{})}));
