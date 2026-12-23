import{r as s}from"./index.DLkBFFtG.js";/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),l=(...i)=>i.filter((t,e,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===e).join(" ").trim();/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=s.forwardRef(({color:i="currentColor",size:t=24,strokeWidth:e=2,absoluteStrokeWidth:o,className:n="",children:r,iconNode:a,...u},d)=>s.createElement("svg",{ref:d,...p,width:t,height:t,stroke:i,strokeWidth:o?Number(e)*24/Number(t):e,className:l("lucide",n),...u},[...a.map(([f,m])=>s.createElement(f,m)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=(i,t)=>{const e=s.forwardRef(({className:o,...n},r)=>s.createElement(g,{ref:r,iconNode:t,className:l(`lucide-${w(i)}`,o),...n}));return e.displayName=`${i}`,e},c="bf_tactical_audio";class h{ctx=null;enabled=!1;constructor(){typeof window<"u"&&(this.enabled=window.localStorage.getItem(c)==="on")}isEnabled(){return this.enabled}setEnabled(t){return this.enabled=t,typeof window<"u"&&window.localStorage.setItem(c,t?"on":"off"),t&&this.playConfirm(),this.enabled}toggle(){return this.setEnabled(!this.enabled)}getContext(){if(!this.enabled||typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx||(this.ctx=new t),this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx):null}playTick(){const t=this.getContext();if(!t)return;const e=t.currentTime,o=t.createOscillator(),n=t.createGain();o.type="triangle",o.frequency.setValueAtTime(1180,e),o.frequency.exponentialRampToValueAtTime(760,e+.035),n.gain.setValueAtTime(.035,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.04),o.connect(n),n.connect(t.destination),o.start(e),o.stop(e+.042)}playConfirm(){const t=this.getContext();if(!t)return;const e=t.currentTime,o=[{freq:520,start:0,dur:.055},{freq:880,start:.055,dur:.085}];for(const n of o){const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(n.freq,e+n.start),a.gain.setValueAtTime(.05,e+n.start),a.gain.exponentialRampToValueAtTime(1e-4,e+n.start+n.dur),r.connect(a),a.connect(t.destination),r.start(e+n.start),r.stop(e+n.start+n.dur+.01)}}}const A=new h;export{b as c,A as t};
