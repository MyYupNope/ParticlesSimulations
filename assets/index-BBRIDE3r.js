import{V as Tn,C as oa,S as ia,O as ra,W as sa,a as Pe,B as Nt,b as Te,D as mt,c as $t,A as Ft,P as Qt,N as la,d as ca,L as wn,e as ua,M as wt,f as pa}from"./three-DsYxzsj3.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const t of l)if(t.type==="childList")for(const p of t.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&o(p)}).observe(document,{childList:!0,subtree:!0});function n(l){const t={};return l.integrity&&(t.integrity=l.integrity),l.referrerPolicy&&(t.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?t.credentials="include":l.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(l){if(l.ep)return;l.ep=!0;const t=n(l);fetch(l.href,t)}})();const da=`
uniform vec3 uHeatCold;
uniform vec3 uHeatWarm;
uniform vec3 uHeatHot;
uniform float uHeatDistance;
uniform float uPointSizeTrail;
uniform float uPixelRatio;
uniform float uPointScale;
uniform float uTornadoActive;
uniform float uTornadoFadeStart;
uniform float uTornadoFadeEnd;

attribute vec3 homePosition;
attribute vec3 livePosition;
attribute float funnelT;

varying vec3 vColor;
varying float vSpeed;
varying float vTornadoFade;

void main() {
    float movement = length(position - homePosition);
    float heat = smoothstep(0.05, uHeatDistance, movement);
    vec3 heatMap = (heat < 0.5)
        ? mix(uHeatCold, uHeatWarm, heat * 2.0)
        : mix(uHeatWarm, uHeatHot, (heat - 0.5) * 2.0);

    vSpeed = clamp(length(livePosition - position) / uHeatDistance, 0.0, 1.0);
    vColor = heatMap;
    float funnelFade = clamp(
        (funnelT - uTornadoFadeStart) / max(uTornadoFadeEnd - uTornadoFadeStart, 1e-4),
        0.0, 1.0);
    vTornadoFade = mix(1.0, 0.14 + 0.86 * funnelFade, uTornadoActive);

    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPointSizeTrail * uPixelRatio * uPointScale * (0.5 + 1.4 * vSpeed);
}
`,ma=`
uniform float uTrailStrength;
varying vec3 vColor;
varying float vSpeed;
varying float vTornadoFade;

void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;
    float alpha = (1.0 - smoothstep(0.0, 1.0, r)) * vSpeed * vSpeed * uTrailStrength;
    alpha *= vTornadoFade;
    gl_FragColor = vec4(vColor, alpha);
}
`,fa=`
attribute float aLife;
varying float vLife;

void main() {
    vLife = aLife;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.5 + 3.0 * aLife);
}
`,ha=`
varying float vLife;

void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;
    float a = (1.0 - r) * vLife;
    vec3 c = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.95, 0.7), vLife);
    gl_FragColor = vec4(c, a);
}
`;let ct=null,Ht=null;function ga(){return!ct&&(window.AudioContext||window.webkitAudioContext)&&(ct=new(window.AudioContext||window.webkitAudioContext)),ct&&ct.state==="suspended"&&ct.resume(),ct}function qe(e){if(Ht)return Ht;const a=e.sampleRate*2,n=e.createBuffer(1,a,e.sampleRate),o=n.getChannelData(0);for(let l=0;l<a;l++)o[l]=Math.random()*2-1;return Ht=n,n}function va(e,a){const n=ga();if(!n)return;const o=typeof e=="object"&&e!==null?e:{soundDuration:e||a},l=o.motionStyle!=null?o.motionStyle:typeof state<"u"&&state&&state.motionStyle!=null?state.motionStyle:0,t=n.currentTime,p=n.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.linearRampToValueAtTime(.6,t+.02),p.connect(n.destination);const d=o.soundDuration||a||1.5,f=o.soundPitch||140,I=o.soundType||"sine";if(l===1){const x=n.createBufferSource();x.buffer=qe(n),x.loop=!0;const C=n.createBiquadFilter();C.type="bandpass",C.frequency.setValueAtTime(60,t),C.frequency.linearRampToValueAtTime(180,t+3.5),C.frequency.exponentialRampToValueAtTime(580,t+6),C.frequency.linearRampToValueAtTime(320,t+8),C.frequency.linearRampToValueAtTime(220,t+11.5),C.frequency.exponentialRampToValueAtTime(45,t+15),C.Q.value=2.8;const D=n.createGain();D.gain.setValueAtTime(1e-4,t),D.gain.exponentialRampToValueAtTime(.18,t+3),D.gain.linearRampToValueAtTime(.38,t+6),D.gain.linearRampToValueAtTime(.24,t+11.5),D.gain.exponentialRampToValueAtTime(1e-4,t+15),x.connect(C),C.connect(D),D.connect(p),x.start(t),x.stop(t+15+.1),setTimeout(()=>{try{x.disconnect(),C.disconnect(),D.disconnect(),p.disconnect()}catch{}},(15+.2)*1e3);return}if(l===2){const x=o&&o.pattern||{},C=x.blowDir!=null?x.blowDir:1,D=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;if(D){const q=C>0?1:-1;D.pan.setValueAtTime(-.4*q,t),D.pan.linearRampToValueAtTime(.65*q,t+6),D.pan.linearRampToValueAtTime(0,t+10.5),D.connect(p)}const j=D||p,U=n.createBufferSource();U.buffer=qe(n),U.loop=!0;const b=n.createBiquadFilter();b.type="bandpass",b.frequency.setValueAtTime(160,t),b.frequency.linearRampToValueAtTime(260,t+2.5),b.frequency.exponentialRampToValueAtTime(740,t+5.5),b.frequency.linearRampToValueAtTime(320,t+9.8),b.frequency.exponentialRampToValueAtTime(60,t+12),b.Q.value=1.3;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.12,t+1.2),W.gain.linearRampToValueAtTime(.15,t+2.5),W.gain.linearRampToValueAtTime(.38,t+5.5),W.gain.linearRampToValueAtTime(.1,t+9.8),W.gain.exponentialRampToValueAtTime(1e-4,t+12);const B=n.createOscillator();B.type="sine",B.frequency.setValueAtTime(8.5,t),B.frequency.linearRampToValueAtTime(14,t+5.5),B.frequency.linearRampToValueAtTime(4,t+12);const v=n.createGain();v.gain.setValueAtTime(.04,t),v.gain.linearRampToValueAtTime(.1,t+5.5),v.gain.linearRampToValueAtTime(0,t+9.8),B.connect(v),v.connect(W.gain),U.connect(b),b.connect(W),W.connect(j),U.start(t),U.stop(t+12+.1),B.start(t),B.stop(t+12+.1);const w=n.createOscillator();w.type="sine",w.frequency.setValueAtTime(587.33,t+9.8),w.frequency.exponentialRampToValueAtTime(440,t+12);const k=n.createGain();k.gain.setValueAtTime(1e-4,t+9.8),k.gain.exponentialRampToValueAtTime(.06,t+10.3),k.gain.exponentialRampToValueAtTime(1e-4,t+12),w.connect(k),k.connect(j),w.start(t+9.8),w.stop(t+12+.1),setTimeout(()=>{try{U.disconnect(),b.disconnect(),W.disconnect(),B.disconnect(),v.disconnect(),w.disconnect(),k.disconnect(),D&&D.disconnect(),p.disconnect()}catch{}},(12+.2)*1e3);return}if(l===3){const x=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;x&&(x.pan.setValueAtTime(-.75,t),x.pan.linearRampToValueAtTime(.75,t+7.5),x.connect(p));const C=x||p,D=n.createOscillator();D.type="sine",D.frequency.setValueAtTime(32,t),D.frequency.linearRampToValueAtTime(48,t+2.5),D.frequency.linearRampToValueAtTime(58,t+4.2),D.frequency.linearRampToValueAtTime(36,t+5.8),D.frequency.exponentialRampToValueAtTime(20,t+7.5);const j=n.createGain();j.gain.setValueAtTime(1e-4,t),j.gain.exponentialRampToValueAtTime(.24,t+2),j.gain.linearRampToValueAtTime(.48,t+4.2),j.gain.linearRampToValueAtTime(.18,t+5.8),j.gain.exponentialRampToValueAtTime(1e-4,t+7.5),D.connect(j),j.connect(C),D.start(t),D.stop(t+7.5+.1);const U=n.createBufferSource();U.buffer=qe(n),U.loop=!0;const b=n.createBiquadFilter();b.type="lowpass",b.frequency.setValueAtTime(140,t),b.frequency.exponentialRampToValueAtTime(420,t+2.2),b.frequency.exponentialRampToValueAtTime(1250,t+4.2),b.frequency.linearRampToValueAtTime(550,t+5.6),b.frequency.exponentialRampToValueAtTime(75,t+7.5),b.Q.value=1.1;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.18,t+1.8),W.gain.linearRampToValueAtTime(.52,t+4.2),W.gain.linearRampToValueAtTime(.22,t+5.6),W.gain.exponentialRampToValueAtTime(1e-4,t+7.5),U.connect(b),b.connect(W),W.connect(C),U.start(t),U.stop(t+7.5+.1);const B=n.createBufferSource();B.buffer=qe(n),B.loop=!0;const v=n.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(1400,t),v.frequency.exponentialRampToValueAtTime(2400,t+3.8),v.frequency.exponentialRampToValueAtTime(3200,t+4.6),v.frequency.linearRampToValueAtTime(1800,t+6),v.frequency.exponentialRampToValueAtTime(600,t+7.5),v.Q.value=1.4;const w=n.createGain();w.gain.setValueAtTime(1e-4,t),w.gain.exponentialRampToValueAtTime(.04,t+2.5),w.gain.linearRampToValueAtTime(.38,t+4.4),w.gain.linearRampToValueAtTime(.26,t+5.4),w.gain.exponentialRampToValueAtTime(1e-4,t+7.5),B.connect(v),v.connect(w),w.connect(C),B.start(t),B.stop(t+7.5+.1);const k=n.createBufferSource();k.buffer=qe(n),k.loop=!0;const q=n.createBiquadFilter();q.type="bandpass",q.frequency.setValueAtTime(700,t+4.5),q.frequency.exponentialRampToValueAtTime(280,t+6.2),q.frequency.exponentialRampToValueAtTime(90,t+7.5),q.Q.value=1.8;const g=n.createGain();g.gain.setValueAtTime(1e-4,t),g.gain.setValueAtTime(1e-4,t+4.5),g.gain.linearRampToValueAtTime(.18,t+5.5),g.gain.exponentialRampToValueAtTime(1e-4,t+7.5),k.connect(q),q.connect(g),g.connect(C),k.start(t+4.5),k.stop(t+7.5+.1),setTimeout(()=>{try{D.disconnect(),j.disconnect(),U.disconnect(),b.disconnect(),W.disconnect(),B.disconnect(),v.disconnect(),w.disconnect(),k.disconnect(),q.disconnect(),g.disconnect(),x&&x.disconnect(),p.disconnect()}catch{}},(7.5+.2)*1e3);return}if(l===4){const x=n.createOscillator();x.type="sine",x.frequency.setValueAtTime(55,t),x.frequency.exponentialRampToValueAtTime(36,t+1.2),x.frequency.exponentialRampToValueAtTime(68,t+2.8),x.frequency.linearRampToValueAtTime(62,t+10.5),x.frequency.exponentialRampToValueAtTime(28,t+16);const C=n.createGain();C.gain.setValueAtTime(1e-4,t),C.gain.exponentialRampToValueAtTime(.32,t+2.8),C.gain.linearRampToValueAtTime(.24,t+10.5),C.gain.exponentialRampToValueAtTime(1e-4,t+16);const D=n.createOscillator();D.type="sine",D.frequency.value=3.2;const j=n.createGain();j.gain.setValueAtTime(.06,t+2.8),j.gain.linearRampToValueAtTime(0,t+10.5),D.connect(j),j.connect(C.gain),x.connect(C),C.connect(p),x.start(t),x.stop(t+16+.1),D.start(t),D.stop(t+16+.1);const U=n.createBufferSource();U.buffer=qe(n),U.loop=!0;const b=n.createBiquadFilter();b.type="bandpass",b.frequency.setValueAtTime(110,t),b.frequency.exponentialRampToValueAtTime(680,t+2.8),b.frequency.linearRampToValueAtTime(840,t+6.5),b.frequency.linearRampToValueAtTime(520,t+10.5),b.frequency.exponentialRampToValueAtTime(90,t+16),b.Q.value=2.2;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.28,t+2.8),W.gain.linearRampToValueAtTime(.22,t+10.5),W.gain.exponentialRampToValueAtTime(1e-4,t+16);const B=n.createOscillator();B.type="sine",B.frequency.value=.75;const v=n.createGain();v.gain.setValueAtTime(.05,t+2.8),v.gain.linearRampToValueAtTime(0,t+10.5),B.connect(v),v.connect(W.gain),U.connect(b),b.connect(W),W.connect(p),U.start(t),U.stop(t+16+.1),B.start(t),B.stop(t+16+.1);const w=t+2.8,k=n.createOscillator();k.type="sine",k.frequency.setValueAtTime(115,w),k.frequency.exponentialRampToValueAtTime(38,w+.45);const q=n.createGain();q.gain.setValueAtTime(1e-4,w),q.gain.exponentialRampToValueAtTime(.32,w+.03),q.gain.exponentialRampToValueAtTime(1e-4,w+.55),k.connect(q),q.connect(p),k.start(w),k.stop(w+.6);const g=t+13.5,z=n.createOscillator();z.type="triangle",z.frequency.setValueAtTime(659.25,g),z.frequency.exponentialRampToValueAtTime(493.88,g+1.2);const H=n.createGain();H.gain.setValueAtTime(1e-4,g),H.gain.exponentialRampToValueAtTime(.12,g+.06),H.gain.exponentialRampToValueAtTime(1e-4,t+16),z.connect(H),H.connect(p),z.start(g),z.stop(t+16+.1),setTimeout(()=>{try{x.disconnect(),C.disconnect(),D.disconnect(),j.disconnect(),U.disconnect(),b.disconnect(),W.disconnect(),B.disconnect(),v.disconnect(),k.disconnect(),q.disconnect(),z.disconnect(),H.disconnect(),p.disconnect()}catch{}},(16+.2)*1e3);return}if(l===5){const x=o&&o.pattern||{},C=x.flockLaunchDir!=null&&x.flockLaunchDir<0?-1:1,D=x.flockSwirlDir!=null&&x.flockSwirlDir<0?-1:1,j=x.flockStrike1T!=null?x.flockStrike1T:3.8,U=x.flockStrike2T!=null?x.flockStrike2T:7.2,b=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;b&&(b.pan.setValueAtTime(-.55*C,t),b.pan.linearRampToValueAtTime(.65*C,t+3.2),b.pan.linearRampToValueAtTime(-.6*C*D,t+6.5),b.pan.linearRampToValueAtTime(.5*C,t+9.5),b.pan.linearRampToValueAtTime(0,t+12.5),b.connect(p));const W=b||p,B=n.createBufferSource();B.buffer=qe(n),B.loop=!0;const v=n.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(190,t),v.frequency.linearRampToValueAtTime(480,t+2.2),v.frequency.linearRampToValueAtTime(620,t+5.2),v.frequency.linearRampToValueAtTime(420,t+9.2),v.frequency.linearRampToValueAtTime(220,t+12),v.frequency.exponentialRampToValueAtTime(75,t+14),v.Q.value=1.25;const w=n.createGain();w.gain.setValueAtTime(1e-4,t),w.gain.exponentialRampToValueAtTime(.22,t+1.8),w.gain.linearRampToValueAtTime(.3,t+5),w.gain.linearRampToValueAtTime(.24,t+9.5),w.gain.linearRampToValueAtTime(.1,t+12),w.gain.exponentialRampToValueAtTime(1e-4,t+14);const k=n.createOscillator();k.type="sine",k.frequency.setValueAtTime(7.5,t),k.frequency.linearRampToValueAtTime(10.5,t+5),k.frequency.linearRampToValueAtTime(5,t+12);const q=n.createGain();q.gain.setValueAtTime(.05,t),q.gain.linearRampToValueAtTime(.09,t+5),q.gain.linearRampToValueAtTime(.01,t+12),k.connect(q),q.connect(w.gain),B.connect(v),v.connect(w),w.connect(W),B.start(t),B.stop(t+14+.1),k.start(t),k.stop(t+14+.1);const g=n.createBufferSource();g.buffer=qe(n),g.loop=!0;const z=n.createBiquadFilter();z.type="bandpass",z.frequency.setValueAtTime(1350,t),z.frequency.linearRampToValueAtTime(2200,t+4.5),z.frequency.linearRampToValueAtTime(1600,t+9.5),z.frequency.exponentialRampToValueAtTime(600,t+14),z.Q.value=1.8;const H=n.createGain();H.gain.setValueAtTime(1e-4,t),H.gain.exponentialRampToValueAtTime(.07,t+2),H.gain.linearRampToValueAtTime(.11,t+5),H.gain.linearRampToValueAtTime(.04,t+11.5),H.gain.exponentialRampToValueAtTime(1e-4,t+14),g.connect(z),z.connect(H),H.connect(W),g.start(t),g.stop(t+14+.1);const Z=[];[j,U].forEach(Y=>{const A=t+Math.max(.2,Y-.15),F=.75,K=n.createBufferSource();K.buffer=qe(n),K.loop=!0;const _=n.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(1800,A),_.frequency.exponentialRampToValueAtTime(340,A+F),_.Q.value=2;const ae=n.createGain();ae.gain.setValueAtTime(1e-4,A),ae.gain.exponentialRampToValueAtTime(.24,A+.18),ae.gain.exponentialRampToValueAtTime(1e-4,A+F),K.connect(_),_.connect(ae),ae.connect(W),K.start(A),K.stop(A+F+.05),Z.push(K,_,ae)}),setTimeout(()=>{try{B.disconnect(),v.disconnect(),w.disconnect(),k.disconnect(),q.disconnect(),g.disconnect(),z.disconnect(),H.disconnect(),Z.forEach(Y=>Y.disconnect()),b&&b.disconnect(),p.disconnect()}catch{}},(14+.2)*1e3);return}const T=Math.max(1.8,d),h=n.createBufferSource();h.buffer=qe(n);const u=n.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1200,t),u.frequency.exponentialRampToValueAtTime(180,t+.25),u.Q.value=1.2;const y=n.createGain();y.gain.setValueAtTime(.75,t),y.gain.exponentialRampToValueAtTime(.001,t+.35),h.connect(u),u.connect(y),y.connect(p),h.start(t),h.stop(t+.4);const E=n.createBufferSource();E.buffer=qe(n),E.loop=!0;const S=n.createBiquadFilter();S.type="lowpass",S.frequency.setValueAtTime(450,t),S.frequency.exponentialRampToValueAtTime(65,t+T);const P=n.createGain();P.gain.setValueAtTime(.65,t),P.gain.exponentialRampToValueAtTime(1e-4,t+T),E.connect(S),S.connect(P),P.connect(p),E.start(t),E.stop(t+T+.05);const R=n.createOscillator();R.type=I||"sine",R.frequency.setValueAtTime(Math.max(f,120),t),R.frequency.exponentialRampToValueAtTime(26,t+Math.min(1.2,T));const V=n.createGain();V.gain.setValueAtTime(.7,t),V.gain.exponentialRampToValueAtTime(.001,t+T),R.connect(V),V.connect(p),R.start(t),R.stop(t+T+.05),setTimeout(()=>{try{h.disconnect(),u.disconnect(),y.disconnect(),E.disconnect(),S.disconnect(),P.disconnect(),R.disconnect(),V.disconnect(),p.disconnect()}catch{}},(T+.1)*1e3)}function Et(e,a){a.funnelBottom,a.funnelHeight;const n=a.funnelWaistT!=null?a.funnelWaistT:a.funnelWaistU||.42,o=a.funnelTailRadius!=null?a.funnelTailRadius:.8,l=a.funnelWaistRadius!=null?a.funnelWaistRadius:3.5,t=a.funnelCrownRadius!=null?a.funnelCrownRadius:22,p=a.funnelCrownExp||1.4;if(e<=n){const d=e/Math.max(.01,n);return o+(l-o)*(d*d)}else{const d=(e-n)/Math.max(.01,1-n);return l+(t-l)*Math.pow(d,p)}}const Mn=.06081006264583979;function In(e,a,n,o,l,t,p,d,f,I,T){const h=Et(l,I),u=Math.atan2(p,t),y=Math.sqrt(a*a+o*o),E=3.5,S=I.vortexDuration||4.5,P=I.equilibriumDuration||3.5,R=3.5,V=14+.55*y,L=I.funnelBottom||-22,x=I.funnelHeight||46,C=.12*Math.sin(3*u-4.2*f+2.5*l),D=.08*Math.cos(5*u+6*f-3.8*l),j=.06*Math.sin(f*7.5+e*.03),U=1+C+D+j,b=(4+15/(y+4.5))*d,W=((I.spinSpeed||5.2)*2.8+4.5*(1-l))*d;if(f<E){const B=f/E,v=B*B*B*(B*(B*6-15)+10),w=(1-v)*y+v*V,k=u+b*(.6*f+.2*(f*f/E)),q=Math.cos(k)*w,g=(1-v)*n+v*(L+.022*w*w+3*(l-.5)),z=Math.sin(k)*w;return T?(T.x=q,T.y=g,T.z=z,T):{x:q,y:g,z}}else if(f<E+S){const B=f-E,v=B/S,w=v*v*(3-2*v),k=u+b*(.8*E),q=B+.6*S/Math.PI*(1-Math.cos(Math.PI*B/S)),g=k+W*1.25*q,z=(1-w)*V+w*(h*U),H=2.8*Math.sin(1.8*f+2.2*l)*l*w,Z=2.4*Math.cos(1.5*f+1.8*l)*l*w,Y=H+Math.cos(g)*z,A=(1-w)*(L+.022*V*V)+w*(L+x*l)+5.5*Math.sin(v*Math.PI)*l,F=Z+Math.sin(g)*z;return T?(T.x=Y,T.y=A,T.z=F,T):{x:Y,y:A,z:F}}else if(f<E+S+P){const B=f-(E+S),v=B/P,w=1+.75*Math.sin(Math.PI*v)+.35*v,k=u+b*(.8*E),q=S+1.2*S/Math.PI,g=k+W*1.25*q,z=B-.2/2.4*(Math.cos(2.4*B)-1),H=g+W*1.1*z,Z=h*U*w,Y=2.8*Math.sin(1.8*(E+S)+2.2*l)*l*(1-.4*v),A=2.4*Math.cos(1.5*(E+S)+1.8*l)*l*(1-.4*v),F=Y+Math.cos(H)*Z,K=L+x*l+(1-v)*2*l,_=A+Math.sin(H)*Z;return T?(T.x=F,T.y=K,T.z=_,T):{x:F,y:K,z:_}}else{const B=f-(E+S+P),v=Math.min(1,B/R),w=u+b*(.8*E),k=S+1.2*S/Math.PI,q=w+W*1.25*k,g=P-.2/2.4*(Math.cos(2.4*P)-1),z=q+W*1.1*g,H=.85*B-.275*(B*B/R),Z=z+W*1.1*H,Y=h*U*(1-v)+V*v,A=(L+x*l)*(1-v)+(L+.022*V*V+3*(l-.5))*v,F=Math.cos(Z)*Y,K=A,_=Math.sin(Z)*Y,ae=.35*v+.65*Math.pow(v,2.2),Q=(1-ae)*F+ae*a,c=(1-ae)*K+ae*n,G=(1-ae)*_+ae*o;return T?(T.x=Q,T.y=c,T.z=G,T):{x:Q,y:c,z:G}}}function Un(e,a,n,o,l,t,p,d){const f=p||{},I=f.blowDir!=null?f.blowDir:1,T=f.intensity!=null?f.intensity:1,h=f.turbAmp!=null?f.turbAmp:.85+.45*T,u=f.billowFreq!=null?f.billowFreq:.22;f.windTilt!=null&&f.windTilt;const y=2.5,E=4.5,S=2.8,P=2.2,R=e*37.119%100/100,V=e*61.19%100/100,L=e*83.11%100/100,x=e*53.17%100/100,C=t*l;let D=Math.min(1,t/.6);D=D*D*(3-2*D);const j=Math.pow(Math.max(0,(n+12)/24),1.3),U=2.2*Math.sin(2.8*C-.12*a+R*1.5)+.8*Math.sin(5.5*C+V*3.14159),b=j*U*I*T*D,W=Math.abs(Math.sin(8.5*C+x*6.28))*.45*j*T*D,B=Math.sin(1.8*C+R*6.28)*1.5*j*T*D;let v=a+b,w=n+W,k=o+B;if(t>y){const H=t-y,Y=(I>0?a+45:45-a)*.008+V*.35+L*.15,A=Math.max(0,H-Y);let F=Math.min(1,A/1.2);F=F*F*(3-2*F);const K=E+S,_=Math.min(1,A/K),ae=_*(2-_),Q=Math.sin(Math.min(Math.PI,_*Math.PI));if(F>0){const c=R,O=(3.2+L*1.8)*C+V*6.28;let $=0,te=0,N=0;if(c<.45){const se=.7+.6*L+.3*Math.sin(.15*a+R*6.28),J=(30+10*V)*T*se;$=I*(J*ae);const ne=(4+4.5*V)*Math.sin(u*(a+I*$*.35)-2.8*C+R*6.28),ue=(1.5+1.2*x)*Math.sin(.35*a-4.2*C+L*6.28),pe=(6+8*L)*Q;te=Math.max(0,pe+(ne+ue)*Q*h);const Me=(4+4.5*x)*Math.cos(u*(a+I*$*.3)-2.4*C+V*6.28),le=1.6*Math.sin(6.5*C+R*6.28);N=(Me+le)*Q*h}else if(c<.82){const se=.8+.4*x,J=(22+7*L)*T*se,ne=Math.sin(O)*(2+1*R)*(1-_*.6);$=I*(J*ae+ne);const ue=Math.abs(Math.cos(O))*(4.5+3*x)*Q,pe=Math.abs(Math.sin(3*C+V*6.28))*1.5*Q*h;te=ue+pe,N=Math.sin(O*.75+R*6.28)*(3.5+2*V)*Q*h}else{const se=(18+5*V)*T;$=I*(se*ae),te=Math.abs(Math.sin(O*1.5))*(1.8+1*L)*(1-_*.6),N=Math.sin(O*.5)*(2+.8*x)*(1-_*.6)}v=v+$*F,w=w+te*F,k=k+N*F}}w=Math.max(n,w);let q=v,g=w,z=k;if(t>=y+E+S){const H=t-(y+E+S),Z=V*.2;let Y=Math.max(0,Math.min(1,(H-Z)/(P-Z)));const A=Y*Y*Y*(Y*(Y*6-15)+10);q=v+(a-v)*A,g=w+(n-w)*A,z=k+(o-k)*A}return g=Math.max(n,g),d?(d.x=q,d.y=g,d.z=z,d):{x:q,y:g,z}}function Wn(e,a,n,o,l,t,p,d,f,I,T,h){const u=f!=null&&f>0?f:3,y=(1-Mn)*.82+.18,E=(2.8*Mn*.82+.18)/Math.max(.1,d),S=y+E*u*.78;let P;if(T<d){const x=T/d;P=((1-Math.exp(-2.8*x))*.82+.18*x)*p}else if(T<d+u){const x=T-d,C=x/Math.max(.01,u);P=(y+E*x*(1-.22*C))*p}else{const x=Math.min(1,Math.max(0,(T-(d+u))/Math.max(.1,I))),C=Math.max(0,1-Math.pow(x,2.4));P=S*C*p}const R=e+o*P,V=a+l*P,L=n+t*P;return h?(h.x=R,h.y=V,h.z=L,h):{x:R,y:V,z:L}}function Gn(e,a,n,o,l,t,p,d){const I=Math.min(1,Math.max(0,t/7.5)),T=-48+96*I,h=a+.25*n-T,u=9.2,y=Math.exp(-(h*h)/(2*u*u)),E=Math.sin(Math.PI*I),S=y*(.35+.65*E),P=Math.PI*h/(2*u),R=Math.cos(P),V=Math.sin(P),L=16,x=.5+.5*Math.tanh(n/8),C=L*(R-.3*Math.sin(2*P)),D=5*x*Math.max(0,R),j=-3.5*x*Math.max(0,V),U=S*(C+D),b=S*(L*.14*V+j),W=-S*(L*.06)*V,B=a+W,v=n+b,w=o+U;return d?(d.x=B,d.y=v,d.z=w,d):{x:B,y:v,z:w}}function jn(e,a,n,o,l,t,p,d){const u=e*37.119%100/100,y=e*61.19%100/100,E=e*83.11%100/100,S=e*53.17%100/100,P=t*l,R=p&&p.knotScale>0?p.knotScale:14.5,V=R,L=R*.35,C=e%3*2.094395,D=u*6.283185,j=y*6.283185+C,U=.75*l,b=3.2*l,W=D+U*P,B=j+b*P,v=Math.sin(Math.min(Math.PI,Math.max(0,(t-2.8)/7.7)*Math.PI)),w=Math.pow(Math.abs(Math.sin(3.5*P+E*6.28318)),3),k=(3.5+4.5*S)*w*v,q=2.2*Math.cos(2.8*P+u*6.28318)*v,g=V+(L*(.85+.3*Math.sqrt(E))+k)*Math.cos(B),z=g*Math.cos(W),H=g*Math.sin(W),Z=(L*(.85+.3*Math.sqrt(E))+k)*Math.sin(B)+q,Y=.28*Math.sin(.45*P),A=.22*Math.cos(.35*P),F=Math.cos(Y),K=Math.sin(Y),_=Math.cos(A),ae=Math.sin(A),Q=z*_-H*ae,c=(z*ae+H*_)*F-Z*K,G=(z*ae+H*_)*K+Z*F;let O,$,te;if(t<2.8){const le=t/2.8,ee=le*le*le*(le*(le*6-15)+10),oe=1-.22*Math.sin(Math.min(Math.PI,le*2.5*Math.PI)),ce=a*oe,We=n*oe,fe=o*oe,ge=1.5*l*Math.sin(Math.PI*ee),de=Math.cos(ge),ve=Math.sin(ge),ye=ce*de-fe*ve,xe=ce*ve+fe*de;O=ye+(Q-ye)*ee,$=We+(c-We)*ee,te=xe+(G-xe)*ee}else if(t<2.8+7.7)O=Q,$=c,te=G;else if(t<2.8+7.7+3){const le=(t-10.5)/3,ee=le*le*(3-2*le),ie=Q*(1-.35*ee),oe=c*(1-.35*ee),ce=G*(1-.7*ee);O=ie,$=oe,te=ce}else{const le=t-13.5,ee=y*.25;let ie=Math.max(0,Math.min(1,(le-ee)/(2.5-ee)));const oe=ie*ie*ie*(ie*(ie*6-15)+10);O=Q*(1-.35)*(1-oe)+a*oe,$=c*(1-.35)*(1-oe)+n*oe,te=G*(1-.7)*(1-oe)+o*oe}const N=Math.max(0,Math.min(1,(t-2.8)/(7.7+3))),J=6.283185307179586*(N*N*N*(N*(N*6-15)+10)),ne=Math.cos(J),ue=Math.sin(J),pe=ne*O+ue*te,Me=-ue*O+ne*te;return d?(d.x=pe,d.y=$,d.z=Me,d):{x:pe,y:$,z:Me}}const Re=28,Ie=18,Ke=16,Qe=Re*Ie*Ke,Jt=-48,ya=48,en=-28,xa=28,tn=-24,Ta=24,An=(Re-1)/(ya-Jt),Sn=(Ie-1)/(xa-en),Dn=(Ke-1)/(Ta-tn);function wa(){return{capacity:0,count:0,initializedToken:-1,pos:null,freePos:null,vel:null,launchDelay:null,landDelay:null,speedScale:null,cohortBias:null,simElapsed:0,centroidX:0,centroidY:2,centroidZ:0,strike1Fired:!1,strike2Fired:!1,gMassA:new Float32Array(Qe),gVxA:new Float32Array(Qe),gVyA:new Float32Array(Qe),gVzA:new Float32Array(Qe),gMassB:new Float32Array(Qe),gVxB:new Float32Array(Qe),gVyB:new Float32Array(Qe),gVzB:new Float32Array(Qe),predatorStrike:{active:!1,x:0,y:0,z:0}}}function Hn(e,a,n,o,l,t){if(!e||!a||o<=0)return;e.capacity<o&&(e.pos=new Float32Array(o*3),e.freePos=new Float32Array(o*3),e.vel=new Float32Array(o*3),e.launchDelay=new Float32Array(o),e.landDelay=new Float32Array(o),e.speedScale=new Float32Array(o),e.cohortBias=new Float32Array(o),e.capacity=o),e.count=o,e.initializedToken=t,e.simElapsed=0,e.strike1Fired=!1,e.strike2Fired=!1,e.predatorStrike.active=!1;const p=l||{},d=p.flockLaunchDir!=null?p.flockLaunchDir:1,f=n||a;let I=0,T=0,h=0;for(let y=0;y<o;y++){const E=y*3,S=E+1,P=E+2,R=f[E],V=f[S],L=f[P],x=a[E],C=a[S];e.pos[E]=R,e.pos[S]=V,e.pos[P]=L,e.freePos[E]=R,e.freePos[S]=V,e.freePos[P]=L,e.vel[E]=0,e.vel[S]=0,e.vel[P]=0,I+=R,T+=V,h+=L;const D=(y*.61803398875%1+1)%1,j=(y*.75487766625%1+1)%1,U=d>0?x+42:42-x,b=Math.max(0,Math.min(1,U/84)),W=.08*Math.sin(C*.25+x*.08);e.launchDelay[y]=Math.max(0,Math.min(1.35,b*.95+W+D*.22)),e.landDelay[y]=(1-b)*.35+j*.25,e.speedScale[y]=.9+D*.22,e.cohortBias[y]=Math.sin(x*.14+C*.18)}const u=1/o;e.centroidX=I*u,e.centroidY=T*u,e.centroidZ=h*u}function Xt(e,a,n,o,l,t,p,d,f){const I=Re,T=Re*Ie;for(let h=0;h<Ke;h++){const u=h>0?-T:0,y=h<Ke-1?T:0,E=h*T;for(let S=0;S<Ie;S++){const P=S>0?-I:0,R=S<Ie-1?I:0,V=E+S*I;for(let L=0;L<Re;L++){const x=V+L;let C=x,D=x;f===0?(L>0&&(C=x-1),L<Re-1&&(D=x+1)):f===1?(C=x+P,D=x+R):(C=x+u,D=x+y),l[x]=.25*e[C]+.5*e[x]+.25*e[D],t[x]=.25*a[C]+.5*a[x]+.25*a[D],p[x]=.25*n[C]+.5*n[x]+.25*n[D],d[x]=.25*o[C]+.5*o[x]+.25*o[D]}}}}function Ma(e,a,n,o,l){const t=e.count,p=e.pos,d=e.freePos,f=e.vel,I=e.launchDelay,T=e.landDelay,h=e.speedScale,u=e.cohortBias,y=l||{},E=y.flockLaunchDir!=null?y.flockLaunchDir:1,S=y.flockSwirlDir!=null?y.flockSwirlDir:1,P=y.flockStrike1T!=null?y.flockStrike1T:3.8,R=y.flockStrike2T!=null?y.flockStrike2T:7.2,V=y.flockDive1Angle!=null?y.flockDive1Angle:.45,L=y.flockDive2Angle!=null?y.flockDive2Angle:-.65,x=y.flockCruiseSpeed!=null?y.flockCruiseSpeed:18.5,C=e.gMassA,D=e.gVxA,j=e.gVyA,U=e.gVzA,b=e.gMassB,W=e.gVxB,B=e.gVyB,v=e.gVzB;C.fill(0),D.fill(0),j.fill(0),U.fill(0);const w=Re,k=Re*Ie;let q=0,g=0,z=0,H=0;for(let ee=0;ee<t;ee++){if(o<=I[ee])continue;const ie=ee*3,oe=ie+1,ce=ie+2,We=p[ie],fe=p[oe],ge=p[ce];q+=We,g+=fe,z+=ge,H++;let de=Math.floor((We-Jt)*An),ve=Math.floor((fe-en)*Sn),ye=Math.floor((ge-tn)*Dn);de<0?de=0:de>=Re&&(de=Re-1),ve<0?ve=0:ve>=Ie&&(ve=Ie-1),ye<0?ye=0:ye>=Ke&&(ye=Ke-1);const xe=ye*k+ve*w+de;C[xe]+=1,D[xe]+=f[ie],j[xe]+=f[oe],U[xe]+=f[ce]}if(H>0){const ee=1/H;e.centroidX=q*ee,e.centroidY=g*ee,e.centroidZ=z*ee}Xt(C,D,j,U,b,W,B,v,0),Xt(b,W,B,v,C,D,j,U,1),Xt(C,D,j,U,b,W,B,v,2);const Z=Math.max(0,Math.min(1,(o-9.5)/2.5)),Y=Z*Z*(3-2*Z),A=1-Y,F=Math.sin(o*.55*S)*14,K=3+Math.sin(o*.85+.7)*5.5,_=Math.cos(o*.48*S)*8;let ae=!1,Q=0,c=0,G=0,O=0,$=-1,te=0;const N=.65;let se=-1,J=0;if(o>=P-.15&&o<=P+N?(se=(o-(P-.15))/(N+.15),J=V,!e.strike1Fired&&o>=P&&(e.strike1Fired=!0,e.predatorStrike.active=!0,e.predatorStrike.x=e.centroidX,e.predatorStrike.y=e.centroidY,e.predatorStrike.z=e.centroidZ)):o>=R-.15&&o<=R+N&&(se=(o-(R-.15))/(N+.15),J=L,!e.strike2Fired&&o>=R&&(e.strike2Fired=!0)),se>=0&&Z<.3){ae=!0;const ee=Math.cos(J);O=Math.sin(J)*.75,$=-.82,te=ee*.45;const oe=Math.hypot(O,$,te)||1;O/=oe,$/=oe,te/=oe;const ce=(se-.45)*44;Q=e.centroidX+O*ce,c=e.centroidY+$*ce,G=e.centroidZ+te*ce}const ne=Math.max(2.5,t/1600),ue=1,pe=7.2*(1-.45*Y),Me=4.6,le=11.5;for(let ee=0;ee<t;ee++){const ie=ee*3,oe=ie+1,ce=ie+2,We=o-I[ee];if(We<=0)continue;let fe=d[ie],ge=d[oe],de=d[ce],ve=f[ie],ye=f[oe],xe=f[ce];We<.35&&ve===0&&ye===0&&xe===0&&(ve=E*(6+3*u[ee]),ye=9+2.5*h[ee],xe=3.5*u[ee]);let Fe=Math.floor((fe-Jt)*An),Le=Math.floor((ge-en)*Sn),ze=Math.floor((de-tn)*Dn);Fe<1?Fe=1:Fe>Re-2&&(Fe=Re-2),Le<1?Le=1:Le>Ie-2&&(Le=Ie-2),ze<1?ze=1:ze>Ke-2&&(ze=Ke-2);const Ge=ze*k+Le*w+Fe,$e=b[Ge];let Ve=0,je=0,ke=0;if($e>.01){const re=1/$e,he=W[Ge]*re,De=B[Ge]*re,Ze=v[Ge]*re;Ve+=(he-ve)*pe,je+=(De-ye)*pe,ke+=(Ze-xe)*pe;const Be=b[Ge+1]-b[Ge-1],_e=b[Ge+w]-b[Ge-w],He=b[Ge+k]-b[Ge-k];if($e>ne){const be=Math.min(3,($e-ne)/ne);Ve-=Be*(le*be/($e+1)),je-=_e*(le*be/($e+1)),ke-=He*(le*be/($e+1))}else{const be=Math.max(0,Fe-2),it=Math.min(Re-1,Fe+2),rt=Math.max(0,Le-2),st=Math.min(Ie-1,Le+2),lt=Math.max(0,ze-2),dt=Math.min(Ke-1,ze+2),ta=b[ze*k+Le*w+it]-b[ze*k+Le*w+be],na=b[ze*k+st*w+Fe]-b[ze*k+rt*w+Fe],aa=b[dt*k+Le*w+Fe]-b[lt*k+Le*w+Fe],jt=Me/($e+1.5);Ve+=(Be*.5+ta)*jt,je+=(_e*.5+na)*jt,ke+=(He*.5+aa)*jt}}if(A>.01){const re=F-fe,he=K-ge,De=_-de;Ve+=re*(.42*A),je+=he*(.55*A),ke+=De*(.48*A);const Ze=fe-e.centroidX,Be=de-e.centroidZ;Ve+=(-Be*S*.45+u[ee]*1.4)*A,ke+=Ze*S*.45*A}const It=fe/38,Ut=(ge-1.5)/20,Wt=de/18,fn=It*It+Ut*Ut+Wt*Wt;if(fn>.72){const re=(fn-.72)*18;Ve-=It*re,je-=Ut*re,ke-=Wt*re}let Gt=0;if(ae){const re=fe-Q,he=ge-c,De=de-G,Ze=re*re+he*he+De*De,Be=11.5;if(Ze<Be*Be&&Ze>1e-4){const He=1-Math.sqrt(Ze)/Be,be=re*O+he*$+De*te;let it=re-O*be,rt=he-$*be,st=De-te*be;const lt=Math.hypot(it,rt,st);lt>1e-4?(it/=lt,rt/=lt,st/=lt):(it=ee%2===0?1:-1,rt=.4,st=.3);const dt=95*He*He;Ve+=it*dt,je+=rt*dt,ke+=st*dt,Gt=He*8}}if(Y>.001){const re=fe,he=ge-2,De=de;Ve+=(-re*3-De*S*1.8)*Y,je+=-he*3*Y,ke+=(-De*3+re*S*1.8)*Y}const hn=Math.hypot(Ve,je,ke),gn=48+Gt*6;if(hn>gn){const re=gn/hn;Ve*=re,je*=re,ke*=re}ve+=Ve*n,ye+=je*n,xe+=ke*n;const vn=(x*h[ee]+Gt)*(1-.58*Y),yn=Math.max(2.5,vn*.72*ue),xn=Math.max(4,vn*1.28),Ye=Math.hypot(ve,ye,xe);if(Ye>1e-4){let re=Ye;Ye<yn?re=Ye+(yn-Ye)*Math.min(1,n*6):Ye>xn&&(re=Ye+(xn-Ye)*Math.min(1,n*8));const he=re/Ye;ve*=he,ye*=he,xe*=he}if(fe+=ve*n,ge+=ye*n,de+=xe*n,We<.25){const re=We/.25,he=re*re*(3-2*re);fe=d[ie]+(fe-d[ie])*he,ge=d[oe]+(ge-d[oe])*he,de=d[ce]+(de-d[ce])*he}if(d[ie]=fe,d[oe]=ge,d[ce]=de,o>=12){const re=a[ie],he=a[oe],De=a[ce],Ze=o-12,Be=T[ee],_e=Math.max(0,Math.min(1,(Ze-Be)/(2-Be))),He=_e*_e*_e*(_e*(_e*6-15)+10),be=Math.max(0,1-2.6*n);ve*=be,ye*=be,xe*=be,fe=fe+(re-fe)*He,ge=ge+(he-ge)*He,de=de+(De-de)*He}p[ie]=fe,p[oe]=ge,p[ce]=de,f[ie]=ve,f[oe]=ye,f[ce]=xe}}function Aa(e,a,n,o,l,t){if(!e||!e.pos||!a||e.count<=0)return;e.predatorStrike.active=!1;const p=Math.max(0,Math.min(n>0?n:1/60,.05)),d=p>.025?2:1,f=p/d,I=Math.max(0,o-p);for(let T=0;T<d;T++){const h=Math.min(o,I+f*(T+1));Ma(e,a,f,h,l)}e.simElapsed=o}const Vt=8,Sa=40,Da=2.2,ba=.9;function ln(e){const a=9+2.5*e,n=Math.min(Sa,12+7*e);return{speed:a,maxRadius:n,lifetime:n/a,decay:2.2-.3*e,width:2+.75*e}}function Ea(){return new Float32Array(Vt*4)}function Ra(e,a,n,o,l){const t=a*4;e[t]=n,e[t+1]=o,e[t+2]=0,e[t+3]=l}function Pa(e,a){for(let n=0;n<e.length;n+=4){if(e[n+3]<=0)continue;e[n+2]+=a;const o=ln(e[n+3]),l=e[n+2]*o.speed;(e[n+2]>o.lifetime||l>o.maxRadius)&&(e[n+3]=0)}}function nn(e){for(let a=3;a<e.length;a+=4)if(e[a]>0)return!0;return!1}function Ca(e,a,n,o,l){let t=0,p=0,d=0;for(let f=0;f<o.length;f+=4){const I=o[f+3];if(I<=0)continue;const T=o[f+2],h=ln(I),u=e-o[f],y=a-o[f+1],E=Math.sqrt(u*u+y*y);if(E<1e-4)continue;const S=T*h.speed,P=1-Math.abs(E-S)/h.width;if(P<=0)continue;const R=Math.sin(Math.PI*P)*Math.exp(-h.decay*T)*I,V=R*Da/E;t+=u*V,p+=y*V,d+=R*ba}return l.x=t,l.y=p,l.z=d,l}const bn=75,m={initialZ:35,cameraAngleDeg:bn,zoomMin:10,zoomMax:200,fitMargin:56,zoomSpeed:.8,zoomLerp:.08,rotationStep:.03,rotationAutoReturnLerp:.02,autoReturnGracePeriodMs:300,canvasWidth:800,canvasHeight:150,fontSize:44,pixelStep:2,pixelThreshold:120,targetWorldWidth:80,emojiOptions:["😀","😂","😍","🥰","😎","🤔","😭","😡","😱","🥳","👍","👎","👏","🙏","👌","💪","❤️","🔥","✨","🎉"],emojiRasterSize:320,emojiPixelStep:2,emojiFontSize:280,emojiDensityOverride:1,emojiJitterXY:.03,emojiJitterZ:.5,emojiDepthCue:.06,emojiPointSize:1.6,emojiMotionMix:.35,emojiDepthRange:6,imageRasterSize:320,imagePixelStep:2,imageAlphaThreshold:16,imageJitterXY:.03,imageJitterZ:.5,imageDepthCue:.06,imagePointSize:1.2,imageDepthRange:5,density:8,jitterXY:.08,jitterZ:2.5,explosionSpeedMin:.4,explosionSpeedRange:.8,heatDistance:2/3*35*Math.tan(bn*Math.PI/360),afterglowDuration:.2,mouseInfluence:6,rippleMoveSpeed:60,rippleEmitIntervalMs:90,rippleMoveAmpMin:.35,rippleMoveAmpMax:1.6,rippleMoveAmpDiv:300,rippleTapGraceMs:150,rippleChargeMs:1e3,rippleTapAmp:.8,rippleChargeAmp:4,chargeCancelPx:8,cursorChargeScale:3.4,springK:.12,springDamping:.82,tapCount:3,tapWindowMs:800,inputDebounceMs:150,pointSize:.5,pointSizeAttenuationScale:120,clearColor:131589,maxPixelRatio:2,themes:{ember:{hot:[1,.95,.75],warm:[1,.45,.05],cold:[.92,.18,.05]},arctic:{hot:[.92,.98,1],warm:[.18,.75,1],cold:[.05,.35,.88]},toxic:{hot:[.92,1,.4],warm:[.35,.95,.15],cold:[.06,.58,.22]},neon:{hot:[1,.92,.98],warm:[1,.08,.55],cold:[.35,.05,.88]},sakura:{hot:[1,.95,.96],warm:[1,.45,.65],cold:[.85,.18,.42]}},presets:{KINETIC:{description:"A 3D surf wave rolls through your message — luminous crest, deep blue troughs.",expansionDuration:3.75,contractionDuration:3.75,explosionMaxDistMultiplier:22,motionStyle:3,trailStrength:.7,emberBudget:0,soundPitch:45,soundDuration:7.5,soundType:"sine"},TORNADO:{description:"A four-phase vortex funnel — particles accrete, spiral upward, then dissolve.",expansionDuration:3.5,vortexDuration:4.5,equilibriumDuration:3.5,contractionDuration:3.5,explosionMaxDistMultiplier:26,motionStyle:1,spinSpeed:4.8,funnelHeight:46,funnelBottom:-22,funnelCrownRadius:22,funnelWaistRadius:4.5,funnelTailRadius:1.8,funnelWaistT:.38,funnelCrownT:.82,funnelFadeStart:.03,funnelFadeEnd:.3,trailStrength:.75,emberBudget:90,soundPitch:75,soundDuration:15,soundType:"sawtooth"},BREEZE:{description:"A gentle whisper breeze flexes and rustles the intact letters, then augments into a multi-tier leaf storm before floating softly home.",expansionDuration:2.5,contractionDuration:2.2,explosionMaxDistMultiplier:28,motionStyle:2,trailStrength:.6,emberBudget:0,soundPitch:95,soundDuration:12,soundType:"sine"},EXPLODE:{description:"A volumetric blast — particles burst outward, hang in the air, then rush home.",expansionDuration:1.2,driftDuration:3,contractionDuration:2,explosionMaxDistMultiplier:36,motionStyle:0,trailStrength:.3,emberBudget:140,soundPitch:110,soundDuration:6.2,soundType:"sine"},TORUS:{description:"Magnetic fields ignite your message into a high-energy tokamak fusion plasma ring with helical currents and solar flares, cooling into crystalline letterforms.",expansionDuration:8,contractionDuration:4,explosionMaxDistMultiplier:30,motionStyle:4,trailStrength:.8,emberBudget:50,soundPitch:40,soundDuration:16,soundType:"sine"},MURMURATION:{description:"Your message lifts off as a living starling murmuration — sweeping turn-waves, falcon dive splits, a dusk roost spiral, and precision landing.",expansionDuration:2,contractionDuration:2,explosionMaxDistMultiplier:30,motionStyle:5,trailStrength:.72,emberBudget:60,soundPitch:70,soundDuration:14,soundType:"sine"},DEFAULT:{expansionDuration:1.2,driftDuration:3,contractionDuration:2,explosionMaxDistMultiplier:15,motionStyle:-1,spokes:12,spokeJitter:.03,spinSpeed:0,funnelHeight:0,funnelBottom:0,funnelCrownRadius:0,funnelWaistRadius:0,funnelTailRadius:0,funnelWaistT:0,funnelCrownT:0,funnelFadeStart:0,funnelFadeEnd:0,trailStrength:.25,soundPitch:140,soundDuration:1.5,soundType:"sine"}}};let Ne=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{Ne=e.matches});let we=null;const Fa=384;let Rt=0,Ee=null,cn={w:80,h:80};const La=`
uniform vec3 uMouse;
uniform float uMouseInfluence;
uniform float uPointSize;
uniform float uPixelRatio;
uniform float uPointScale;
uniform float uDepthCue;
uniform vec3 uColorHot;
uniform vec3 uColorWarm;
uniform vec3 uColorCold;
uniform float uExplosionActive;
uniform float uTornadoActive;
uniform float uTornadoFadeStart;
uniform float uTornadoFadeEnd;
uniform float uHeatDistance;
uniform vec3 uHeatCold;
uniform vec3 uHeatWarm;
uniform vec3 uHeatHot;
uniform float uAudioMid;
uniform float uAudioHigh;
uniform float uAudioEnvelope;
uniform float uEmojiMode;
uniform float uEmojiMotionMix;

// GPU Kinematics Uniforms
uniform float uGpuPhysics;
uniform int uMotionStyle;
uniform float uExplosionElapsed;
uniform float uExpDuration;
uniform float uDriftDuration;
uniform float uContractionDuration;
uniform float uMaxDist;
uniform float uSpinSpeed;
uniform float uFunnelBottom;
uniform float uFunnelHeight;
uniform float uFunnelCrownRadius;
uniform float uFunnelWaistRadius;
uniform float uFunnelTailRadius;
uniform float uFunnelWaistT;
uniform float uFunnelCrownExp;
uniform float uBreezeBlowDir;
uniform float uBreezeIntensity;
uniform float uBreezeSwirl;
// Torus knot auto-calibration (world units, from the camera frustum)
uniform float uKnotScale;
// Hover ripples: vec4 slots (x, y, age, amp) in local space, amp <= 0 = inactive.
// Ages advance on the CPU each frame; the shader only flashes light on wavefronts
// (displacement runs through the spring integrator on the CPU/worker side).
uniform vec4 uRipples[8];
// Pre-explosion tap indicator: vec4 (x, y, age, tapCount) in local space,
// tapCount 0 = inactive. Pure glow marker, no displacement.
uniform vec4 uTapRing;

attribute vec3 homePosition;
attribute vec4 sourceColor;
attribute float sampleSize;
attribute float funnelT;
attribute vec2 aSourceUV;
attribute vec3 aRandomDir;
attribute float aRandomSpeed;
attribute float aIndex;
attribute vec3 aSeed;
attribute float aCustomDir;

varying vec3 vColor;
varying float vCoverage;
varying float vTornadoFade;
varying vec2 vSourceUV;

float calcTornadoRadius(float u, float waistU, float rTail, float rWaist, float rCrown, float crownExp) {
    if (u <= waistU) {
        float t = u / max(0.01, waistU);
        return rTail + (rWaist - rTail) * (t * t);
    } else {
        float t = (u - waistU) / max(0.01, 1.0 - waistU);
        return rWaist + (rCrown - rWaist) * pow(t, crownExp);
    }
}

vec3 evalTornadoGPU(float i, vec3 home, float u, vec3 seed, float cd, float elapsed, float spinSpeed, float fBottom, float fHeight, float rCrown, float rWaist, float rTail, float waistU, float crownExp) {
    float radiusFunnel = calcTornadoRadius(u, waistU, rTail, rWaist, rCrown, crownExp);
    float baseAngle = atan(seed.z, seed.x);
    float r0 = length(home.xz);

    float t1 = 3.5;
    float t2 = 4.5;
    float t3 = 3.5;
    float t4 = 3.5;

    float discRadius = 14.0 + 0.55 * r0;
    float ripple1 = 0.12 * sin(3.0 * baseAngle - 4.2 * elapsed + 2.5 * u);
    float ripple2 = 0.08 * cos(5.0 * baseAngle + 6.0 * elapsed - 3.8 * u);
    float ripple3 = 0.06 * sin(elapsed * 7.5 + i * 0.03);
    float sheathRipple = 1.0 + ripple1 + ripple2 + ripple3;

    float diffSpin = (4.0 + 15.0 / (r0 + 4.5)) * cd;
    float vortexSpin = (spinSpeed * 2.8 + 4.5 * (1.0 - u)) * cd;

    if (elapsed < t1) {
        float p1 = elapsed / t1;
        float e1 = p1 * p1 * p1 * (p1 * (p1 * 6.0 - 15.0) + 10.0);
        float rDisc = (1.0 - e1) * r0 + e1 * discRadius;
        float angle1 = baseAngle + diffSpin * (0.6 * elapsed + 0.2 * (elapsed * elapsed / t1));
        float rx = cos(angle1) * rDisc;
        float ry = (1.0 - e1) * home.y + e1 * (fBottom + 0.022 * rDisc * rDisc + 3.0 * (u - 0.5));
        float rz = sin(angle1) * rDisc;
        return vec3(rx, ry, rz);
    } else if (elapsed < t1 + t2) {
        float tau = elapsed - t1;
        float p2 = tau / t2;
        float eLift = p2 * p2 * (3.0 - 2.0 * p2);
        float angleAtEnd1 = baseAngle + diffSpin * (0.8 * t1);
        float integral2 = tau + (0.6 * t2 / 3.14159265) * (1.0 - cos(3.14159265 * tau / t2));
        float angle2 = angleAtEnd1 + vortexSpin * 1.25 * integral2;
        float currentR = (1.0 - eLift) * discRadius + eLift * (radiusFunnel * sheathRipple);
        float axisX = 2.8 * sin(1.8 * elapsed + 2.2 * u) * u * eLift;
        float axisZ = 2.4 * cos(1.5 * elapsed + 1.8 * u) * u * eLift;
        float rx = axisX + cos(angle2) * currentR;
        float ry = (1.0 - eLift) * (fBottom + 0.022 * discRadius * discRadius) + eLift * (fBottom + fHeight * u) + 5.5 * sin(p2 * 3.14159265) * u;
        float rz = axisZ + sin(angle2) * currentR;
        return vec3(rx, ry, rz);
    } else if (elapsed < t1 + t2 + t3) {
        float tau3 = elapsed - (t1 + t2);
        float p3 = tau3 / t3;
        float bloom = 1.0 + 0.75 * sin(3.14159265 * p3) + 0.35 * p3;
        float angleAtEnd1 = baseAngle + diffSpin * (0.8 * t1);
        float integral2End = t2 + (1.2 * t2 / 3.14159265);
        float angleAtEnd2 = angleAtEnd1 + vortexSpin * 1.25 * integral2End;
        float integral3 = tau3 - (0.2 / 2.4) * (cos(2.4 * tau3) - 1.0);
        float angle3 = angleAtEnd2 + vortexSpin * 1.1 * integral3;
        float currentR3 = (radiusFunnel * sheathRipple) * bloom;
        float axisX3 = 2.8 * sin(1.8 * (t1 + t2) + 2.2 * u) * u * (1.0 - 0.4 * p3);
        float axisZ3 = 2.4 * cos(1.5 * (t1 + t2) + 1.8 * u) * u * (1.0 - 0.4 * p3);
        float rx = axisX3 + cos(angle3) * currentR3;
        float ry = fBottom + fHeight * u + (1.0 - p3) * 2.0 * u;
        float rz = axisZ3 + sin(angle3) * currentR3;
        return vec3(rx, ry, rz);
    } else {
        float tau4 = elapsed - (t1 + t2 + t3);
        float p4 = min(1.0, tau4 / t4);
        float angleAtEnd1 = baseAngle + diffSpin * (0.8 * t1);
        float integral2End = t2 + (1.2 * t2 / 3.14159265);
        float angleAtEnd2 = angleAtEnd1 + vortexSpin * 1.25 * integral2End;
        float integral3End = t3 - (0.2 / 2.4) * (cos(2.4 * t3) - 1.0);
        float angleAtEnd3 = angleAtEnd2 + vortexSpin * 1.1 * integral3End;
        float integral4 = 0.85 * tau4 - 0.275 * (tau4 * tau4 / t4);
        float angle4 = angleAtEnd3 + vortexSpin * 1.1 * integral4;
        float reverseFunnelR = (radiusFunnel * sheathRipple) * (1.0 - p4) + discRadius * p4;
        float reverseFunnelY = (fBottom + fHeight * u) * (1.0 - p4) + (fBottom + 0.022 * discRadius * discRadius + 3.0 * (u - 0.5)) * p4;
        float revDiscX = cos(angle4) * reverseFunnelR;
        float revDiscY = reverseFunnelY;
        float revDiscZ = sin(angle4) * reverseFunnelR;
        float returnProg = 0.35 * p4 + 0.65 * pow(p4, 2.2);
        float rx = (1.0 - returnProg) * revDiscX + returnProg * home.x;
        float ry = (1.0 - returnProg) * revDiscY + returnProg * home.y;
        float rz = (1.0 - returnProg) * revDiscZ + returnProg * home.z;
        return vec3(rx, ry, rz);
    }
}

// Style 2: Aero-Elastic Foliage Sway & Dispersal Streamlines — Starts with in-place cantilever
// foliage sway & leaf flutter (Phase 1: 0-2.5s), augments into 3-tier wind dispersal with turbulent canopy streamers (Phase 2 & 3: 2.5-9.8s),
// and lands gently via parachute settling (Phase 4: 9.8-12.0s). Mirrors evaluateBreezeParticle in physics-math.js.
vec3 evalBreezeGPU(float i, vec3 home, float cd, float elapsed, float gx, float intensity, float swirl) {
    float t1 = 2.5;
    float t2 = 4.5;
    float t3 = 2.8;
    float t4 = 2.2;

    float turbAmp = 0.85 + 0.45 * intensity + 0.35 * swirl;
    float billowFreq = 0.22 + 0.04 * sin(intensity * 2.5);
    float windTilt = 0.08 * sin(intensity * 4.0);

    float p1h = mod(i * 37.119, 100.0) / 100.0;
    float p2h = mod(i * 61.19, 100.0) / 100.0;
    float p3h = mod(i * 83.11, 100.0) / 100.0;
    float p4h = mod(i * 53.17, 100.0) / 100.0;

    float te = elapsed * cd;

    // Phase 1: In-place aero-elastic sway & strictly upward leaf flutter (Py >= hy always)
    float rampIn = min(1.0, elapsed / 0.6);
    rampIn = rampIn * rampIn * (3.0 - 2.0 * rampIn);

    float cantilever = pow(max(0.0, (home.y + 12.0) / 24.0), 1.3);
    float swayWave = 2.2 * sin(2.8 * te - 0.12 * home.x + p1h * 1.5) + 0.8 * sin(5.5 * te + p2h * 3.14159265);
    float sway = cantilever * swayWave * gx * intensity * rampIn;
    float flutterUp = abs(sin(8.5 * te + p4h * 6.28318)) * 0.45 * cantilever * intensity * rampIn;
    float depthWaft = sin(1.8 * te + p1h * 6.28318) * 1.5 * cantilever * intensity * rampIn;

    vec3 P = vec3(home.x + sway, home.y + flutterUp, home.z + depthWaft);

    // Phase 2 & 3: Wind surge dispersal with peeling arrival wave
    if (elapsed > t1) {
        float tauDisperse = elapsed - t1;
        float sweepCoord = (gx > 0.0) ? (home.x + 45.0) : (45.0 - home.x);
        float peelDelay = sweepCoord * 0.008 + p2h * 0.35 + p3h * 0.15;
        float ltSurge = max(0.0, tauDisperse - peelDelay);
        float pSurge = min(1.0, ltSurge / 1.2);
        pSurge = pSurge * pSurge * (3.0 - 2.0 * pSurge);

        float surgeActiveDur = t2 + t3;
        float uFlight = min(1.0, ltSurge / surgeActiveDur);
        float sDist = (uFlight * (2.0 - uFlight));
        float flightTimeEnv = sin(min(3.14159265, uFlight * 3.14159265));

        if (pSurge > 0.0) {
            float strata = p1h;
            float rockFreq = 3.2 + p3h * 1.8;
            float rockAngle = rockFreq * te + p2h * 6.28318;

            vec3 drift = vec3(0.0);
            if (strata < 0.45) {
                // Highly Turbulent Canopy Streamers (Anti-Blob, Elongated Vortex Ribbons)
                float speedVar = 0.70 + 0.60 * p3h + 0.30 * sin(0.15 * home.x + p1h * 6.28318);
                float maxDist = (30.0 + 10.0 * p2h) * intensity * speedVar;
                drift.x = gx * (maxDist * sDist);

                float waveY1 = (4.0 + 4.5 * p2h) * sin(billowFreq * (home.x + gx * drift.x * 0.35) - 2.8 * te + p1h * 6.28318);
                float waveY2 = (1.5 + 1.2 * p4h) * sin(0.35 * home.x - 4.2 * te + p3h * 6.28318);
                float baseLift = (6.0 + 8.0 * p3h) * flightTimeEnv;
                drift.y = max(0.0, baseLift + (waveY1 + waveY2) * flightTimeEnv * turbAmp);

                float waveZ1 = (4.0 + 4.5 * p4h) * cos(billowFreq * (home.x + gx * drift.x * 0.3) - 2.4 * te + p2h * 6.28318);
                float waveZ2 = 1.6 * sin(6.5 * te + p1h * 6.28318);
                drift.z = (waveZ1 + waveZ2) * flightTimeEnv * turbAmp;
            } else if (strata < 0.82) {
                // Mid-Air Tumbling Leaves: 3D pendulum rocking and strictly upward buoyant lift
                float speedVar = 0.80 + 0.40 * p4h;
                float maxDist = (22.0 + 7.0 * p3h) * intensity * speedVar;
                float rockX = sin(rockAngle) * (2.0 + 1.0 * p1h) * (1.0 - uFlight * 0.6);
                drift.x = gx * (maxDist * sDist + rockX);

                float rockY = abs(cos(rockAngle)) * (4.5 + 3.0 * p4h) * flightTimeEnv;
                float flutterLift = abs(sin(3.0 * te + p2h * 6.28318)) * 1.5 * flightTimeEnv * turbAmp;
                drift.y = rockY + flutterLift;

                drift.z = sin(rockAngle * 0.75 + p1h * 6.28318) * (3.5 + 2.0 * p2h) * flightTimeEnv * turbAmp;
            } else {
                // Ground Skitterers: Gliding & skipping above starting height
                float maxDist = (18.0 + 5.0 * p2h) * intensity;
                drift.x = gx * (maxDist * sDist);
                drift.y = abs(sin(rockAngle * 1.5)) * (1.8 + 1.0 * p3h) * (1.0 - uFlight * 0.6);
                drift.z = sin(rockAngle * 0.5) * (2.0 + 0.8 * p4h) * (1.0 - uFlight * 0.6);
            }

            P += drift * pSurge;
        }
    }

    // Strict non-descending invariant: particles NEVER drop below their starting height
    P.y = max(home.y, P.y);

    // Phase 4: Precision Harmonic Parachute Landing (9.8 -> 12.0s)
    if (elapsed >= (t1 + t2 + t3)) {
        float tau4 = elapsed - (t1 + t2 + t3);
        float st = p2h * 0.20;
        float q = clamp((tau4 - st) / (t4 - st), 0.0, 1.0);
        float e4 = q * q * q * (q * (q * 6.0 - 15.0) + 10.0);
        P = mix(P, home, e4);
    }

    P.y = max(home.y, P.y);
    return P;
}

vec3 evalKineticGPU(vec3 home, float cd, float elapsed) {
    float totalDur = 7.5;
    float p = min(1.0, max(0.0, elapsed / totalDur));
    float xPeel = -48.0 + 96.0 * p;
    float dPeel = (home.x + 0.25 * home.y) - xPeel;
    float tubeWidth = 9.2;
    float env = exp(-(dPeel * dPeel) / (2.0 * tubeWidth * tubeWidth));

    float timeEnv = sin(3.14159265 * p);
    float waveEnv = env * (0.35 + 0.65 * timeEnv);

    float theta = (3.14159265 * dPeel) / (2.0 * tubeWidth);
    float cosT = cos(theta);
    float sinT = sin(theta);
    float waveHeight = 16.0;
    float e2y = exp(clamp(2.0 * (home.y / 8.0), -10.0, 10.0));
    float tanhVal = (e2y - 1.0) / (e2y + 1.0);
    float lipBlend = 0.5 + 0.5 * tanhVal;
    float baseWaveZ = waveHeight * (cosT - 0.30 * 2.0 * sinT * cosT);
    float curlZ = 5.0 * lipBlend * max(0.0, cosT);
    float curlY = -3.5 * lipBlend * max(0.0, sinT);

    float deltaZ = waveEnv * (baseWaveZ + curlZ);
    float deltaY = waveEnv * ((waveHeight * 0.14) * sinT + curlY);
    float deltaX = -waveEnv * (waveHeight * 0.06) * sinT;

    return vec3(home.x + deltaX, home.y + deltaY, home.z + deltaZ);
}

vec3 evalExplosionGPU(vec3 home, vec3 rDir, float rSpeed, float maxDist, float expDur, float driftDur, float contrDur, float elapsed) {
    float tDrift = driftDur > 0.0 ? driftDur : 3.0;
    float peakProg = (1.0 - 0.06081006) * 0.82 + 0.18;
    float vLatest = (2.8 * 0.06081006 * 0.82 + 0.18) / max(0.1, expDur);
    float driftPeakProg = peakProg + vLatest * tDrift * 0.78;
    float dist = 0.0;
    if (elapsed < expDur) {
        float u = elapsed / expDur;
        dist = ((1.0 - exp(-2.8 * u)) * 0.82 + 0.18 * u) * maxDist;
    } else if (elapsed < expDur + tDrift) {
        float dtDrift = elapsed - expDur;
        float driftRatio = dtDrift / max(0.01, tDrift);
        float prog = peakProg + vLatest * dtDrift * (1.0 - 0.22 * driftRatio);
        dist = prog * maxDist;
    } else {
        float v = min(1.0, max(0.0, (elapsed - (expDur + tDrift)) / max(0.1, contrDur)));
        float returnProg = max(0.0, 1.0 - pow(v, 2.4));
        dist = driftPeakProg * returnProg * maxDist;
    }
    return home + rDir * (dist * rSpeed);
}

// Style 4: Magnetic Tokamak Fusion Reactor & Solar Plasma Donut — Magnetic pinch ignition,
// 3-strand helical plasma current confinement (q=4.2 pitch), pulsating coronal solar flares,
// 360° turntable precession, and cold fusion re-crystallization. Mirrors evaluateTorusParticle in physics-math.js.
vec3 evalTorusGPU(float i, vec3 home, float cd, float elapsed) {
    float t1 = 2.8;
    float t2 = 7.7;
    float t3 = 3.0;
    float t4 = 2.5;

    float p1h = mod(i * 37.119, 100.0) / 100.0;
    float p2h = mod(i * 61.19, 100.0) / 100.0;
    float p3h = mod(i * 83.11, 100.0) / 100.0;
    float p4h = mod(i * 53.17, 100.0) / 100.0;

    float te = elapsed * cd;

    float scale = uKnotScale > 0.0 ? uKnotScale : 14.5;
    float R0 = scale;
    float r0 = scale * 0.35;

    float strandId = mod(i, 3.0);
    float strandPhase = strandId * 2.094395;

    float theta0 = p1h * 6.283185;
    float phi0 = p2h * 6.283185 + strandPhase;

    float omegaToroidal = 0.75 * cd;
    float omegaPoloidal = 3.20 * cd;

    float theta = theta0 + omegaToroidal * te;
    float phi = phi0 + omegaPoloidal * te;

    float flareEnv = sin(clamp((elapsed - t1) / t2, 0.0, 1.0) * 3.14159265);
    float flarePulse = pow(abs(sin(3.5 * te + p3h * 6.28318)), 3.0);
    float flareRadius = (3.5 + 4.5 * p4h) * flarePulse * flareEnv;
    float flareZ = (2.2 * cos(2.8 * te + p1h * 6.28318)) * flareEnv;

    float currentR = R0 + (r0 * (0.85 + 0.30 * sqrt(p3h)) + flareRadius) * cos(phi);
    float localX = currentR * cos(theta);
    float localY = currentR * sin(theta);
    float localZ = (r0 * (0.85 + 0.30 * sqrt(p3h)) + flareRadius) * sin(phi) + flareZ;

    float tiltX = 0.28 * sin(0.45 * te);
    float tiltZ = 0.22 * cos(0.35 * te);
    float cTx = cos(tiltX);
    float sTx = sin(tiltX);
    float cTz = cos(tiltZ);
    float sTz = sin(tiltZ);

    vec3 kp = vec3(
        localX * cTz - localY * sTz,
        (localX * sTz + localY * cTz) * cTx - localZ * sTx,
        (localX * sTz + localY * cTz) * sTx + localZ * cTx
    );

    vec3 p;
    if (elapsed < t1) {
        float p1 = elapsed / t1;
        float e1 = p1 * p1 * p1 * (p1 * (p1 * 6.0 - 15.0) + 10.0);

        float pinchEnv = sin(clamp(p1 * 2.5, 0.0, 1.0) * 3.14159265);
        float pinchScale = 1.0 - 0.22 * pinchEnv;

        vec3 hPinch = home * pinchScale;

        float swirlAngle = 1.5 * cd * sin(3.14159265 * e1);
        float cS = cos(swirlAngle), sS = sin(swirlAngle);
        vec3 sPos = vec3(hPinch.x * cS - hPinch.z * sS, hPinch.y, hPinch.x * sS + hPinch.z * cS);

        p = mix(sPos, kp, e1);
    } else if (elapsed < t1 + t2) {
        p = kp;
    } else if (elapsed < t1 + t2 + t3) {
        float p3 = (elapsed - (t1 + t2)) / t3;
        float e3 = p3 * p3 * (3.0 - 2.0 * p3);
        p = vec3(kp.x * (1.0 - 0.35 * e3), kp.y * (1.0 - 0.35 * e3), kp.z * (1.0 - 0.70 * e3));
    } else {
        float tau4 = elapsed - (t1 + t2 + t3);
        float st = p2h * 0.25;
        float q = clamp((tau4 - st) / (t4 - st), 0.0, 1.0);
        float e4 = q * q * q * (q * (q * 6.0 - 15.0) + 10.0);
        vec3 quenchPos = vec3(kp.x * 0.65, kp.y * 0.65, kp.z * 0.30);
        p = mix(quenchPos, home, e4);
    }

    float yawU = clamp((elapsed - t1) / (t2 + t3), 0.0, 1.0);
    float yawS = yawU * yawU * yawU * (yawU * (yawU * 6.0 - 15.0) + 10.0);
    float yawA = 6.28318530718 * yawS;
    float cyw = cos(yawA);
    float syw = sin(yawA);
    p = vec3(cyw * p.x + syw * p.z, p.y, -syw * p.x + cyw * p.z);
    return p;
}

void main() {
    vec3 livePos = position;
    if (uGpuPhysics > 0.5) {
        livePos = homePosition;
        if (uExplosionActive > 0.01 && uExplosionElapsed >= 0.0) {
            if (uMotionStyle == 1) {
                livePos = evalTornadoGPU(aIndex, homePosition, funnelT, aSeed, aCustomDir, uExplosionElapsed, uSpinSpeed, uFunnelBottom, uFunnelHeight, uFunnelCrownRadius, uFunnelWaistRadius, uFunnelTailRadius, uFunnelWaistT, uFunnelCrownExp);
            } else if (uMotionStyle == 2) {
                livePos = evalBreezeGPU(aIndex, homePosition, aCustomDir, uExplosionElapsed, uBreezeBlowDir, uBreezeIntensity, uBreezeSwirl);
            } else if (uMotionStyle == 3) {
                livePos = evalKineticGPU(homePosition, aCustomDir, uExplosionElapsed);
            } else if (uMotionStyle == 4) {
                livePos = evalTorusGPU(aIndex, homePosition, aCustomDir, uExplosionElapsed);
            } else {
                livePos = evalExplosionGPU(homePosition, aRandomDir, aRandomSpeed, uMaxDist, uExpDuration, uDriftDuration, uContractionDuration, uExplosionElapsed);
            }
        }
    }

    // Smooth spatial gradient across the sculpture blended with mouse hover glow.
    // Charge feedback lives in the DOM cursor ring (#cursor-ring), not here.
    float spatialGrad = clamp((homePosition.y + 12.0) / 24.0 + 0.15 * sin(0.12 * homePosition.x), 0.0, 1.0);
    float heatRadius = uMouseInfluence;
    float mouseHeat = clamp(1.0 - distance(uMouse, livePos) / heatRadius, 0.0, 1.0);
    // Passing ripple wavefront flash: light follows each expanding ring.
    // Mirrors the JS kernel's rippleProfile(amp) exactly — speed 9+2.5*amp,
    // decay 2.2-0.3*amp, width 2.0+0.75*amp — bigger splashes spread faster,
    // reach farther, and stay bright en route.
    float waveGlow = 0.0;
    for (int r = 0; r < 8; r++) {
        vec4 rp = uRipples[r];
        if (rp.w > 0.0) {
            float dist = distance(livePos.xy, rp.xy);
            float ringR = rp.z * (9.0 + 2.5 * rp.w);
            float s = 1.0 - abs(dist - ringR) / (2.0 + 0.75 * rp.w);
            if (s > 0.0) {
                waveGlow += sin(3.14159265 * s) * exp(-(2.2 - 0.3 * rp.w) * rp.z) * rp.w * 0.35;
            }
        }
    }
    waveGlow = clamp(waveGlow, 0.0, 1.0);
    // Tap indicator ping: a small, quick sonar ring marking each of the first
    // two taps of the explode gesture. Subtle by design — light only, no push.
    if (uTapRing.w > 0.0) {
        float tapDist = distance(livePos.xy, uTapRing.xy);
        float tapR = uTapRing.z * 10.0 * (1.0 + 0.35 * (uTapRing.w - 1.0));
        float tapFade = max(0.0, 1.0 - uTapRing.z * 2.0);
        float ts = 1.0 - abs(tapDist - tapR) / 1.2;
        if (ts > 0.0) {
            waveGlow += sin(3.14159265 * ts) * tapFade * tapFade * 0.25;
        }
    }
    float hoverMix = mix(spatialGrad, 1.0, mouseHeat * 0.9);
    float tMix = clamp(max(hoverMix, waveGlow), 0.0, 1.0);
    vec3 themeColor = (tMix < 0.5)
        ? mix(uColorCold, uColorWarm, tMix * 2.0)
        : mix(uColorWarm, uColorHot, (tMix - 0.5) * 2.0);

    // Emoji mode keeps the sampled glyph color (eyes, tears, mouth, hearts stay
    // readable); text mode keeps the theme heatmap exactly as before.
    vec3 baseColor = mix(themeColor, sourceColor.rgb, uEmojiMode);

    // Movement heatmap: cooler near the particle's OWN initial position, hotter
    // the further it has been displaced.
    float movement = length(livePos - homePosition);
    float heat = smoothstep(0.05, uHeatDistance, movement);
    vec3 movementColor = (heat < 0.5)
        ? mix(uHeatCold, uHeatWarm, heat * 2.0)
        : mix(uHeatWarm, uHeatHot, (heat - 0.5) * 2.0);

    // Blend the particle's intrinsic themeColor with the kinetic heat and motion
    // so the themed colors remain vivid and animate across the entire trajectory.
    // Murmuration moderates heat saturation so overlapping 3D folds stay legible.
    float heatMix = (uMotionStyle == 5) ? 0.26 : 0.45;
    vec3 themedMotionColor = mix(themeColor, movementColor, heatMix * heat);
    vec3 motionColor = mix(themedMotionColor, sourceColor.rgb, uEmojiMode * uEmojiMotionMix);
    vColor = mix(baseColor, motionColor, uExplosionActive);

    // Subtle per-bird wingbeat shimmer during murmuration flight
    float wingShimmer = (uMotionStyle == 5 && uExplosionActive > 0.01 && uExplosionElapsed >= 0.0)
        ? (0.86 + 0.22 * sin(uExplosionElapsed * 16.0 + aIndex * 1.73))
        : 1.0;
    vColor *= wingShimmer;

    // Audio-reactive brightness: mid/high energy brighten the particles, the envelope
    // gives a broad pulse while the blast is sounding.
    float audioBright = 1.0 + 0.35 * uAudioMid + 0.25 * uAudioHigh;
    vColor *= audioBright * (0.85 + 0.30 * uAudioEnvelope);

    // Depth cue: nearer particles (positive z depth) read slightly larger and
    // brighter, so the face-on sculpture still reads volumetric under the
    // orthographic projection. Murmuration tracks live Z so 3D folds contrast cleanly.
    float depthCue = (uMotionStyle == 5 && uExplosionActive > 0.01)
        ? clamp(1.0 + 0.025 * livePos.z, 0.45, 1.45)
        : (1.0 + uDepthCue * homePosition.z);
    vColor *= depthCue;

    vCoverage = sourceColor.a;
    vSourceUV = aSourceUV;

    // Safe fade for the funnel tail.
    float funnelFade = clamp(
        (funnelT - uTornadoFadeStart) / max(uTornadoFadeEnd - uTornadoFadeStart, 1e-4),
        0.0, 1.0);
    vTornadoFade = mix(1.0, 0.14 + 0.86 * funnelFade, uTornadoActive);

    vec4 mvPosition = modelViewMatrix * vec4(livePos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Size attenuation - corrected for device pixel ratio.
    float effectiveSampleSize = mix(sampleSize, 1.0, uEmojiMode);
    // Style 4 (torus knot): enlarge points so overlapping splats saturate the
    // strand interior — kills the twin-stripe limb artifact of additive blending.
    float stylePointSize = (uMotionStyle == 4) ? 1.3 : 1.0;
    gl_PointSize = uPointSize * uPixelRatio * uPointScale * depthCue * effectiveSampleSize * stylePointSize;
    gl_PointSize *= (1.0 + 0.5 * heat * uExplosionActive + 0.2 * uAudioHigh);
    gl_PointSize *= mix(1.0, 0.76 + 0.24 * funnelFade, uTornadoActive);
}
`,za=`
uniform float uEmojiMode;
uniform float uUseSourceTexture;
uniform sampler2D uSourceTexture;
varying vec3 vColor;
varying float vCoverage;
varying float vTornadoFade;
varying vec2 vSourceUV;

void main() {
    // Soft circular falloff with a solid bright core for lively, luminous dots
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;
    float softEdge = 1.0 - smoothstep(0.3, 1.0, r);

    // Approach C: sample the source canvas texture at this particle's UV coordinate.
    // Enhanced vibrancy & brightness boost so emojis and images feel luminous and alive.
    if (uUseSourceTexture > 0.5) {
        vec4 texel = texture2D(uSourceTexture, vSourceUV);
        vec3 vibrantColor = min(vec3(1.0), texel.rgb * 1.20);
        vec3 blendedColor = mix(vibrantColor, vColor, uEmojiMode * (1.0 - uUseSourceTexture + 0.001));
        float texAlpha = texel.a * softEdge * vTornadoFade;
        gl_FragColor = vec4(blendedColor, texAlpha);
        return;
    }

    float alpha = 0.9 * softEdge;
    // Emoji particles fade with their source coverage, keeping anti-aliased glyph
    // edges soft; text particles stay fully opaque as before.
    alpha *= mix(1.0, vCoverage, uEmojiMode);
    alpha *= vTornadoFade;
    gl_FragColor = vec4(vColor, alpha);
}
`,i={currentText:"Bring your message!",lastText:"Bring your message!",currentTheme:"ember",currentFont:"Outfit",messageMode:"text",activeImage:null,imageName:"",activePreset:null,lastRandomPreset:null,activeEmoji:null,lastEmoji:null,lastImage:null,lastImageName:"",audioEnabled:!0,gpuPhysics:!(typeof window<"u"&&(new URLSearchParams(window.location.search).get("noworker")==="1"||new URLSearchParams(window.location.search).get("gpu")==="0")),expansionDuration:m.presets.DEFAULT.expansionDuration,driftDuration:m.presets.DEFAULT.driftDuration||3,contractionDuration:m.presets.DEFAULT.contractionDuration,explosionMaxDistMultiplier:m.presets.DEFAULT.explosionMaxDistMultiplier,motionStyle:m.presets.DEFAULT.motionStyle,activeExpansionDuration:null,activeContractionDuration:null,activeMaxDist:null,actualTravelRadius:0,travelApplied:!1,embersSpawned:!1,dodgeEmbersFired:!1,afterglowStartTime:null,soundPitch:m.presets.DEFAULT.soundPitch,soundDuration:m.presets.DEFAULT.soundDuration,soundType:m.presets.DEFAULT.soundType,trailStrength:m.presets.DEFAULT.trailStrength,pattern:{spokes:m.presets.DEFAULT.spokes,spokeJitter:m.presets.DEFAULT.spokeJitter,spinSpeed:m.presets.DEFAULT.spinSpeed,funnelHeight:m.presets.DEFAULT.funnelHeight,funnelBottom:m.presets.DEFAULT.funnelBottom,funnelCrownRadius:m.presets.DEFAULT.funnelCrownRadius,funnelWaistRadius:m.presets.DEFAULT.funnelWaistRadius,funnelTailRadius:m.presets.DEFAULT.funnelTailRadius,funnelWaistT:m.presets.DEFAULT.funnelWaistT,funnelCrownT:m.presets.DEFAULT.funnelCrownT,funnelFadeStart:m.presets.DEFAULT.funnelFadeStart,funnelFadeEnd:m.presets.DEFAULT.funnelFadeEnd,trailStrength:.25,soundPitch:140,soundDuration:1.5,soundType:"sine"},heatCold:[.1,.4,1],heatWarm:[1,1,.1],heatHot:[1,.1,.1],get totalExplosionDuration(){const e=s&&s.activeStyle>=0?s.activeStyle:this.motionStyle;if(e===1){const l=this.expansionDuration||3.5,t=this.pattern&&this.pattern.vortexDuration?this.pattern.vortexDuration:4.5,p=this.pattern&&this.pattern.equilibriumDuration?this.pattern.equilibriumDuration:3.5,d=this.contractionDuration||3.5;return l+t+p+d}if(e===2)return 12;if(e===3)return 7.5;if(e===4)return 16;if(e===5)return 14;const a=this.activeExpansionDuration||this.expansionDuration,n=this.activeContractionDuration||this.contractionDuration;return a+(e===0||e===-1?3:0)+n}},r={scene:null,camera:null,renderer:null,particles:null,clock:new oa,trailPoints:null,trailData:null,trailLive:null,trailPosAttr:null,trailLiveAttr:null,emberPoints:null,emberData:null,emberVel:null,emberLife:null,emberPosAttr:null,emberLifeAttr:null,targetZ:m.initialZ,autoFit:!0,prevTime:0,prevDt:0,prevKFrame:0,prevDampFrame:0},s={posHome:null,posLive:null,explosionOrigin:null,springDisp:null,springVel:null,randomDir:null,randomSpeed:null,funnelT:null,funnelRadialX:null,funnelRadialZ:null,activeStyle:-1,slots:[],sendQueue:[],seq:0,sourceGeneration:0,motionToken:0,explosionStartTime:-1,positionsDirty:!1,randomized:null};function Va(){return typeof window<"u"&&new URLSearchParams(window.location.search).get("noworker")==="1"?15e3:we||i.gpuPhysics?3e4:15e3}const M={keys:{ArrowUp:!1,ArrowDown:!1,ArrowLeft:!1,ArrowRight:!1,"+":!1,"-":!1,"=":!1," ":!1},mouseWorld:new Pe,mouseLocal:new Pe,invMatrix:new pa,mouseWorldPos:new Pe(-1e3,-1e3,0),lastClickTime:0,lastPinchDist:null,lastMidpoint:new ua,lastGestureEndTime:0,inputDebounceTimer:null,toastTimer:null,flashTimer:null,drawerCloseTimer:null,wordmarkTimer:null,menuRestoreDesktop:!1,menuRestoreMobile:!1,isDragging:!1,prevMouseX:0,prevMouseY:0,pendingPointer:null,charge:{active:!1,pointerId:-1,x0:0,y0:0,t0:0,value:0,release:null},tapRing:{pending:null,x:0,y:0,age:0,count:0,active:!1}},me={el:null,elInner:null,stageEl:null,x:0,y:0,visible:!1,scale:1};function En(e){me.el&&(me.x=e.clientX,me.y=e.clientY,me.el.style.transform=`translate3d(${me.x}px, ${me.y}px, 0)`)}const Se=Ea(),Ae={idx:0,lastEmitMs:0,prevCX:0,prevCY:0,hasPrevClient:!1,speedU:0},Mt={x:0,y:0,z:0},Je=new Pe;function an(e,a,n){Ra(Se,Ae.idx,e,a,n),Ae.idx=(Ae.idx+1)%Vt}function ka(){Se.fill(0)}const X={uMouse:{value:new Pe(-1e3,-1e3,0)},uMouseInfluence:{value:m.mouseInfluence},uPointSize:{value:m.pointSize},uPixelRatio:{value:1},uPointScale:{value:m.pointSizeAttenuationScale/m.initialZ},uDepthCue:{value:.28},uColorHot:{value:new Pe(1,0,0)},uColorWarm:{value:new Pe(1,1,0)},uColorCold:{value:new Pe(1,1,1)},uExplosionActive:{value:0},uTornadoActive:{value:0},uTornadoFadeStart:{value:.03},uTornadoFadeEnd:{value:.3},uHeatDistance:{value:m.heatDistance},uHeatCold:{value:new Pe(.1,.4,1)},uHeatWarm:{value:new Pe(1,1,.1)},uHeatHot:{value:new Pe(1,.1,.1)},uAudioMid:{value:0},uAudioHigh:{value:0},uAudioEnvelope:{value:0},uPointSizeTrail:{value:.4},uTrailStrength:{value:.25},uEmojiMode:{value:0},uEmojiMotionMix:{value:m.emojiMotionMix},uUseSourceTexture:{value:0},uSourceTexture:{value:null},uGpuPhysics:{value:1},uMotionStyle:{value:0},uExplosionElapsed:{value:-1},uExpDuration:{value:2},uDriftDuration:{value:3},uContractionDuration:{value:2},uMaxDist:{value:35},uSpinSpeed:{value:5.2},uFunnelBottom:{value:-22},uFunnelHeight:{value:46},uFunnelCrownRadius:{value:22},uFunnelWaistRadius:{value:3.5},uFunnelTailRadius:{value:.8},uFunnelWaistT:{value:.42},uFunnelCrownExp:{value:1.4},uBreezeBlowDir:{value:1},uBreezeIntensity:{value:1},uBreezeSwirl:{value:0},uKnotScale:{value:11},uRipples:{value:Array.from({length:Vt},()=>new Tn(0,0,0,0))},uTapRing:{value:new Tn(0,0,0,0)}},Xe=wa();let At=0,Ot=0,on=null,Yt=0,Zt=0;function nt(e,a="info"){const n=document.getElementById("toast");n&&(n.textContent=e,n.classList.remove("info","success","error"),n.classList.add(a==="success"||a==="error"?a:"info"),n.classList.add("show"),clearTimeout(M.toastTimer),M.toastTimer=setTimeout(()=>{n.classList.remove("show")},3e3))}function Tt(e){const a=document.getElementById("sr-announce");a&&(a.textContent=e)}function Ba(){const e=document.getElementById("flash");e&&(e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),clearTimeout(M.flashTimer),M.flashTimer=setTimeout(()=>e.classList.remove("active"),120))}let Ce=null,ft=null,et=null,at=null;function qa(){Ce&&ft||(Ce||(Ce=new(window.AudioContext||window.webkitAudioContext)),ft=Ce.createGain(),ft.gain.value=1,et=Ce.createAnalyser(),et.fftSize=256,et.smoothingTimeConstant=.6,ft.connect(et),et.connect(Ce.destination),at=new Uint8Array(et.frequencyBinCount))}function _t(e,a,n,o){let l=0,t=0;const p=Math.max(0,Math.floor(a*o)),d=Math.min(o,Math.floor(n*o));for(let f=p;f<d;f++)l+=e[f]/255,t++;return t?l/t:0}function Ia(){if(!et||!Ce||!at)return;if(Ce.state!=="running"){X.uAudioEnvelope.value=0;return}if(s.explosionStartTime<0&&X.uAudioEnvelope.value<.005&&X.uAudioMid.value<.005&&X.uAudioHigh.value<.005){X.uAudioMid.value=0,X.uAudioHigh.value=0,X.uAudioEnvelope.value=0;return}et.getByteFrequencyData(at);const e=at.length,a=_t(at,.02,.25,e),n=_t(at,.25,.55,e),o=_t(at,.55,.92,e);X.uAudioMid.value+=(n-X.uAudioMid.value)*.5,X.uAudioHigh.value+=(o-X.uAudioHigh.value)*.5;const l=Math.min(1,a*1.3+n*.5+o*.6);X.uAudioEnvelope.value+=(l-X.uAudioEnvelope.value)*.6}function Ua(e){try{if(qa(),!Ce)return;const a=Ce.currentTime,n=Math.max(.3,e*.55),o=Ce.createOscillator();o.type="sine",o.frequency.setValueAtTime(85,a),o.frequency.exponentialRampToValueAtTime(32,a+n);const l=Ce.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.24,a+Math.min(.25,n*.3)),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l),l.connect(ft),o.start(a),o.stop(a+n+.05),setTimeout(()=>{try{o.disconnect(),l.disconnect()}catch{}},(n+.1)*1e3)}catch(a){console.warn("Rumble synthesis error:",a)}}async function Xn(e){if(!e)return;const a=`bold ${m.fontSize}px "${e}"`;try{await document.fonts.load(a)}catch(n){console.warn(`Font load note for "${e}":`,n)}}let St=null,Rn=null;function Wa(e){St||(St=document.createElement("canvas"),Rn=St.getContext("2d",{willReadFrequently:!0}));const a=St,n=Rn;a.width=m.canvasWidth,a.height=m.canvasHeight,n.fillStyle="black",n.fillRect(0,0,m.canvasWidth,m.canvasHeight),n.fillStyle="white",n.font=`bold ${m.fontSize}px "${i.currentFont}", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,m.canvasWidth/2,m.canvasHeight/2);const o=n.getImageData(0,0,m.canvasWidth,m.canvasHeight).data,l=m.canvasWidth,t=m.canvasHeight,p=m.pixelStep,d=m.pixelThreshold;let f=0,I=1/0,T=-1/0,h=1/0,u=-1/0;for(let V=0;V<t;V+=p)for(let L=0;L<l;L+=p)o[(V*l+L)*4]>d&&(f++,L<I&&(I=L),L>T&&(T=L),V<h&&(h=V),V>u&&(u=V));if(f===0)return null;const y=m.targetWorldWidth/Math.max(T-I,1),E=(I+T)/2,S=(h+u)/2,P=new Float32Array(f*3);let R=0;for(let V=0;V<t;V+=p)for(let L=0;L<l;L+=p)o[(V*l+L)*4]>d&&(P[R++]=(L-E)*y,P[R++]=(S-V)*y,P[R++]=0);return P}let Dt=null,Pn=null;function Ga(e){if(!e)return null;const a=e.naturalWidth||e.width,n=e.naturalHeight||e.height;if(!a||!n)return null;Dt||(Dt=document.createElement("canvas"),Pn=Dt.getContext("2d",{willReadFrequently:!0}));const o=m.imageRasterSize,l=Dt,t=Pn;l.width=o,l.height=o,t.clearRect(0,0,o,o),t.imageSmoothingEnabled=!0;const p=Math.round(o*.04),d=Math.min((o-p*2)/a,(o-p*2)/n),f=Math.max(1,Math.round(a*d)),I=Math.max(1,Math.round(n*d)),T=Math.round((o-f)/2),h=Math.round((o-I)/2);t.drawImage(e,T,h,f,I);const u=t.getImageData(0,0,o,o).data,y=m.imagePixelStep,E=m.imageAlphaThreshold,S=[],P=[],R=[],V=[],L=[];let x=1/0,C=-1/0,D=1/0,j=-1/0;const U=(c,G)=>c<0||G<0||c>=o||G>=o?0:u[(G*o+c)*4+3];for(let c=0;c<o;c+=y)for(let G=0;G<o;G+=y){const O=(c*o+G)*4,$=u[O+3];if($<=E)continue;S.push(G,c),P.push(u[O],u[O+1],u[O+2]),R.push($),V.push(1);const te=U(G-y,c)<=E||U(G+y,c)<=E||U(G,c-y)<=E||U(G,c+y)<=E;L.push(te),G<x&&(x=G),G>C&&(C=G),c<D&&(D=c),c>j&&(j=c)}if(S.length===0)return null;const b=Math.max(C-x,1),W=Math.max(j-D,1),B=m.targetWorldWidth/Math.max(b,W),v=(x+C)/2,w=(D+j)/2,q=m.imageDepthRange*.5,g=S.length/2,z=[],H=[],Z=[],Y=[],A=[];for(let c=0;c<g;c+=8){const G=S[c*2],O=S[c*2+1];z.push((G-v)*B,(w-O)*B,-q),H.push(G/o,1-O/o),Z.push(P[c*3],P[c*3+1],P[c*3+2]),Y.push(R[c]),A.push(V[c])}for(let c=0;c<g;c++){if(!L[c])continue;const G=S[c*2],O=S[c*2+1],$=P[c*3],te=P[c*3+1],N=P[c*3+2],se=R[c],J=V[c],ne=G/o,ue=1-O/o,pe=(G-v)*B,Me=(w-O)*B;z.push(pe,Me,-q*.33),H.push(ne,ue),Z.push($,te,N),Y.push(se),A.push(J),z.push(pe,Me,q*.33),H.push(ne,ue),Z.push($,te,N),Y.push(se),A.push(J)}for(let c=0;c<g;c++){const G=S[c*2],O=S[c*2+1];z.push((G-v)*B,(w-O)*B,q),H.push(G/o,1-O/o),Z.push(P[c*3],P[c*3+1],P[c*3+2]),Y.push(R[c]),A.push(V[c])}const F=new Float32Array(z),K=new Float32Array(H),_=new Uint8Array(Z),ae=new Uint8Array(Y),Q=new Uint8Array(A);return{flat:F,uvs:K,colors:_,covers:ae,sizes:Q,featureCount:g,frontCount:g,bounds:{w:b,h:W},sourceCanvas:l}}let bt=null,Cn=null;function ja(e){bt||(bt=document.createElement("canvas"),Cn=bt.getContext("2d",{willReadFrequently:!0}));const a=bt,n=Cn,o=m.emojiRasterSize;a.width=o,a.height=o,n.clearRect(0,0,o,o),n.fillStyle="white",n.font=`${m.emojiFontSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,o/2,o/2+o*.02);const l=n.getImageData(0,0,o,o).data,t=m.emojiPixelStep,p=m.pixelThreshold,d=[],f=[],I=[],T=[];let h=1/0,u=-1/0,y=1/0,E=-1/0;const S=(g,z)=>g<0||z<0||g>=o||z>=o?0:l[(z*o+g)*4+3];for(let g=0;g<o;g+=t)for(let z=0;z<o;z+=t){const H=(g*o+z)*4,Z=l[H+3];if(Z<=p)continue;d.push(z,g),f.push(l[H],l[H+1],l[H+2]),I.push(Z);const Y=S(z-t,g)<=p||S(z+t,g)<=p||S(z,g-t)<=p||S(z,g+t)<=p;T.push(Y),z<h&&(h=z),z>u&&(u=z),g<y&&(y=g),g>E&&(E=g)}if(d.length===0)return null;const P=m.targetWorldWidth/Math.max(u-h,1),R=(h+u)/2,V=(y+E)/2,x=m.emojiDepthRange*.5,C=d.length/2,D=[],j=[],U=[],b=[],W=[];for(let g=0;g<C;g+=4){const z=d[g*2],H=d[g*2+1];D.push((z-R)*P,(V-H)*P,-x),j.push(z/o,1-H/o),U.push(f[g*3],f[g*3+1],f[g*3+2]),b.push(I[g]),W.push(1)}for(let g=0;g<C;g++){if(!T[g])continue;const z=d[g*2],H=d[g*2+1],Z=f[g*3],Y=f[g*3+1],A=f[g*3+2],F=I[g],K=z/o,_=1-H/o,ae=(z-R)*P,Q=(V-H)*P;D.push(ae,Q,-x*.33),j.push(K,_),U.push(Z,Y,A),b.push(F),W.push(1),D.push(ae,Q,x*.33),j.push(K,_),U.push(Z,Y,A),b.push(F),W.push(1)}for(let g=0;g<C;g++){const z=d[g*2],H=d[g*2+1];D.push((z-R)*P,(V-H)*P,x),j.push(z/o,1-H/o),U.push(f[g*3],f[g*3+1],f[g*3+2]),b.push(I[g]),W.push(1)}const B=new Float32Array(D),v=new Float32Array(j),w=new Uint8Array(U),k=new Uint8Array(b),q=new Uint8Array(W);return{flat:B,uvs:v,colors:w,covers:k,sizes:q,featureCount:C,frontCount:C,bounds:{w:u-h,h:E-y},sourceCanvas:a}}let Kt=0;async function Ue(e,a=!1){Kt++;const n=Kt;await Xn(i.currentFont);const o=`bold ${m.fontSize}px "${i.currentFont}"`;if(!document.fonts.check(o))try{await document.fonts.load(o)}catch(c){console.warn(`Failed to pre-load custom font "${i.currentFont}":`,c)}if(n!==Kt)return;s.sourceGeneration++,s.motionToken++,s.randomized=null;const l=!!r.particles;let t=null;if(l){const c=r.particles.geometry.attributes.position;t=c?c.array:null}const p=i.messageMode==="emoji"&&i.activeEmoji&&m.emojiOptions.includes(i.activeEmoji),d=i.messageMode==="image"&&!!i.activeImage,f=p?ja(e):null,I=d?Ga(i.activeImage):null,T=f||I,h=!!T,u=T?T.flat:d?null:Wa(e);if(!u){nt(d?"The image has no visible pixels!":"Text must contain at least one visible character!","error");return}const{jitterXY:y,jitterZ:E,explosionSpeedMin:S,explosionSpeedRange:P}=m,R=h?m.emojiDensityOverride:m.density;let V=u.length/3,L=1;const x=Va(),C=Math.floor(x/R);let D=u,j=null,U=null,b=null,W=null;if(h){if(j=T.colors,U=T.covers,b=T.sizes,W=T.uvs||null,V>x){const c=[],G=T.frontCount||V;if(G<=x){for(let ue=0;ue<G;ue++)c.push(ue);const J=x-G,ne=V-G;if(J>0&&ne>0){const ue=Math.max(1,Math.ceil(ne/J));for(let pe=G;pe<V&&c.length<x;pe+=ue)c.push(pe)}}else{const J=Math.ceil(G/x);for(let ne=0;ne<G&&c.length<x;ne+=J)c.push(ne)}const O=new Float32Array(c.length*3),$=new Uint8Array(c.length*3),te=new Uint8Array(c.length),N=new Uint8Array(c.length),se=W?new Float32Array(c.length*2):null;for(let J=0;J<c.length;J++){const ne=c[J];O[J*3]=D[ne*3],O[J*3+1]=D[ne*3+1],O[J*3+2]=D[ne*3+2],$[J*3]=j[ne*3],$[J*3+1]=j[ne*3+1],$[J*3+2]=j[ne*3+2],te[J]=U[ne],N[J]=b[ne],se&&W&&(se[J*2]=W[ne*2],se[J*2+1]=W[ne*2+1])}D=O,j=$,U=te,b=N,W=se,V=c.length}}else V*R>x&&(L=Math.max(1,Math.ceil(V/C)));const v=Math.ceil(V/L)*R;s.posHome=new Float32Array(v*3),s.posLive=new Float32Array(v*3),s.explosionOrigin=new Float32Array(v*3),s.springDisp=new Float32Array(v*3),s.springVel=new Float32Array(v*3),s.randomDir=new Float32Array(v*3),s.randomSpeed=new Float32Array(v),s.funnelT=new Float32Array(v),s.funnelRadialX=new Float32Array(v),s.funnelRadialZ=new Float32Array(v);const w=Math.PI*(3-Math.sqrt(5));for(let c=0;c<v;c++){const G=(c*.6180339887498949+.5)%1,O=.75+.3*((c*.7548776662466927+.17)%1),$=c*w%(Math.PI*2);s.funnelT[c]=Math.pow(G,.85),s.funnelRadialX[c]=Math.cos($)*O,s.funnelRadialZ[c]=Math.sin($)*O}const k=new Uint8Array(v*4),q=new Uint8Array(v),g=new Float32Array(v*2),z=p?{xy:m.emojiJitterXY,z:m.emojiJitterZ}:{xy:m.imageJitterXY,z:m.imageJitterZ},H=h?z.xy:y,Z=h?z.z:E;let Y=0;for(let c=0;c<V;c+=L,Y++){const G=D[c*3],O=D[c*3+1],$=D[c*3+2];for(let te=0;te<R;te++){const N=Y*R+te,se=N*3,J=se+1,ne=se+2,ue=G+(Math.random()-.5)*H,pe=O+(Math.random()-.5)*H,Me=$+(Math.random()-.5)*Z;s.posHome[se]=ue,s.posHome[J]=pe,s.posHome[ne]=Me;const le=a?(Math.random()-.5)*45:0,ee=a?(Math.random()-.5)*45:0,ie=a?(Math.random()-.5)*35:0;s.posLive[se]=ue+le,s.posLive[J]=pe+ee,s.posLive[ne]=Me+ie,s.springDisp[se]=le,s.springDisp[J]=ee,s.springDisp[ne]=ie;const oe=Math.random()*Math.PI*2,ce=Math.acos(Math.random()*2-1);s.randomDir[se]=Math.sin(ce)*Math.cos(oe),s.randomDir[J]=Math.sin(ce)*Math.sin(oe),s.randomDir[ne]=Math.cos(ce),s.randomSpeed[N]=S+Math.random()*P,j?(k[N*4]=j[c*3],k[N*4+1]=j[c*3+1],k[N*4+2]=j[c*3+2],k[N*4+3]=U[c],q[N]=b[c],W&&(g[N*2]=W[c*2],g[N*2+1]=W[c*2+1])):(k[N*4]=255,k[N*4+1]=255,k[N*4+2]=255,k[N*4+3]=255,q[N]=1,g[N*2]=0,g[N*2+1]=0)}}cn=to(),r.autoFit&&xt(),l&&!a&&t&&t.length===s.posLive.length&&(s.posLive.set(t),s.springDisp.fill(0),s.springVel.fill(0)),s.explosionOrigin.set(s.posLive),s.slots=[],s.sendQueue=[];for(let c=0;c<2;c++){const G={posLive:new Float32Array(v*3),springDisp:new Float32Array(v*3),springVel:new Float32Array(v*3),inFlight:!1,needsReset:!1};G.posLive.set(s.posLive),G.springDisp.set(s.springDisp),G.springVel.set(s.springVel),s.slots.push(G)}const A=!r.particles,F=A?new Nt:r.particles.geometry,K=new Te(s.posLive,3);K.setUsage(mt),F.setAttribute("position",K),F.setAttribute("homePosition",new Te(s.posHome,3)),F.setAttribute("sourceColor",new Te(k,4,!0)),F.setAttribute("sampleSize",new Te(q,1)),F.setAttribute("funnelT",new Te(s.funnelT,1)),F.setAttribute("aSourceUV",new Te(g,2)),rn();const _=new Float32Array(v),ae=new Float32Array(v*3),Q=new Float32Array(v);for(let c=0;c<v;c++)_[c]=c,ae[c*3]=s.funnelRadialX[c],ae[c*3+1]=0,ae[c*3+2]=s.funnelRadialZ[c],Q[c]=c%2===0?1:-1;if(F.setAttribute("aRandomDir",new Te(new Float32Array(s.randomDir),3)),F.setAttribute("aRandomSpeed",new Te(new Float32Array(s.randomSpeed),1)),F.setAttribute("aIndex",new Te(_,1)),F.setAttribute("aSeed",new Te(ae,3)),F.setAttribute("aCustomDir",new Te(Q,1)),A){const c=new $t({uniforms:X,vertexShader:La,fragmentShader:za,blending:Ft,depthWrite:!1,transparent:!0});r.particles=new Qt(F,c),r.scene.add(r.particles)}if(X.uEmojiMode.value=h?1:0,X.uPointSize.value=p?m.emojiPointSize:d?m.imagePointSize:m.pointSize,X.uDepthCue.value=p?m.emojiDepthCue:d?m.imageDepthCue:.28,r.particles.material.blending=h?la:Ft,r.particles.material.needsUpdate=!0,X.uSourceTexture.value&&(X.uSourceTexture.value.dispose(),X.uSourceTexture.value=null),h&&T&&T.sourceCanvas){const c=new ca(T.sourceCanvas);c.minFilter=wn,c.magFilter=wn,c.needsUpdate=!0,X.uSourceTexture.value=c,X.uUseSourceTexture.value=1}else X.uUseSourceTexture.value=0;r.particles.rotation.set(0,0,0),we&&we.postMessage({type:"init",data:{posHome:s.posHome.slice(),explosionOrigin:s.explosionOrigin.slice(),randomDir:s.randomDir.slice(),randomSpeed:s.randomSpeed.slice(),funnelT:s.funnelT.slice(),funnelRadialX:s.funnelRadialX.slice(),funnelRadialZ:s.funnelRadialZ.slice()}}),Ha()}function Ha(){const e=s.posLive.length;r.trailData=new Float32Array(e),r.trailLive=new Float32Array(e),r.trailData.set(s.posLive),r.trailLive.set(s.posLive);const a=new Te(r.trailData,3);a.setUsage(mt);const n=new Te(r.trailLive,3);n.setUsage(mt),r.trailPoints&&(r.scene.remove(r.trailPoints),r.trailPoints.geometry.dispose(),r.trailPoints.material.dispose());const o=new Nt;o.setAttribute("position",a),o.setAttribute("livePosition",n),o.setAttribute("homePosition",new Te(s.posHome,3)),o.setAttribute("funnelT",new Te(s.funnelT,1)),r.trailPoints=new Qt(o,new $t({uniforms:X,vertexShader:da,fragmentShader:ma,blending:Ft,depthWrite:!1,transparent:!0})),r.trailPoints.frustumCulled=!1,r.scene.add(r.trailPoints),r.trailPosAttr=a,r.trailLiveAttr=n;const l=300;r.emberData=new Float32Array(l*3),r.emberVel=new Float32Array(l*3),r.emberLife=new Float32Array(l),r.emberCount=l;const t=new Te(r.emberData,3);t.setUsage(mt);const p=new Te(r.emberLife,1);p.setUsage(mt),r.emberPoints&&(r.scene.remove(r.emberPoints),r.emberPoints.geometry.dispose(),r.emberPoints.material.dispose());const d=new Nt;d.setAttribute("position",t),d.setAttribute("aLife",p),r.emberPoints=new Qt(d,new $t({uniforms:{},vertexShader:fa,fragmentShader:ha,blending:Ft,depthWrite:!1,transparent:!0})),r.emberPoints.renderOrder=2,r.scene.add(r.emberPoints),r.emberPosAttr=t,r.emberLifeAttr=p}function Xa(){if(!r.particles||!r.trailData)return;if(Ne&&r.trailPoints){r.trailPoints.visible=!1;return}const e=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&e!==5&&s.explosionStartTime>=0){r.trailPoints&&(r.trailPoints.visible=!1);return}if(r.trailPoints&&(r.trailPoints.visible=!0),s.positionsDirty||s.explosionStartTime>=0||M.isDragging||M.mouseLocal&&M.mouseLocal.x>-500||nn(Se))r.trailSettleFrames=0;else{if(r.trailSettleFrames>=20)return;r.trailSettleFrames=(r.trailSettleFrames||0)+1}s.positionsDirty=!1;const n=r.particles.geometry.attributes.position.array,o=r.trailData,l=r.trailLive,t=.22;for(let p=0;p<n.length;p++)o[p]+=(n[p]-o[p])*t,l[p]=n[p];r.trailPosAttr.needsUpdate=!0,r.trailLiveAttr.needsUpdate=!0}function Oa(){if(!r.emberData||!r.particles||Ne)return;const e=i.activePreset&&m.presets[i.activePreset]||null,a=e&&e.emberBudget||90,n=Math.min(r.emberCount,a),o=r.particles.geometry.attributes.position.array,l=s.explosionOrigin||s.posHome,t=o.length,p=[];for(let d=0;d<t/3;d++){const f=d*3,I=o[f]-l[f],T=o[f+1]-l[f+1],h=o[f+2]-l[f+2];I*I+T*T+h*h>1&&p.push(d)}if(p.length!==0)for(let d=0;d<n;d++){const f=d*3,T=p[Math.random()*p.length|0]*3;r.emberData[f]=o[T],r.emberData[f+1]=o[T+1],r.emberData[f+2]=o[T+2];const h=o[T]-l[T],u=o[T+1]-l[T+1],y=o[T+2]-l[T+2],E=Math.sqrt(h*h+u*u+y*y)||1,S=3+Math.random()*14;r.emberVel[f]=h/E*S+(Math.random()-.5)*4,r.emberVel[f+1]=u/E*S+(Math.random()-.5)*4,r.emberVel[f+2]=y/E*S*.5+(Math.random()-.5)*2,r.emberLife[d]=.35+Math.random()*.45}}function On(e){if(!r.emberData||!r.emberPoints||Ne)return;const a=i.activePreset&&m.presets[i.activePreset]||null,n=a&&a.emberBudget||60,o=Math.min(r.emberCount,n),l=e||{x:0,y:2,z:0};for(let t=0;t<o;t++){const p=t*3;r.emberData[p]=l.x+(Math.random()-.5)*1.6,r.emberData[p+1]=l.y+(Math.random()-.5)*1.6,r.emberData[p+2]=l.z+(Math.random()-.5)*1.6;let d=Math.random()*2-1,f=Math.random()*2-1,I=Math.random()*2-1;const T=Math.sqrt(d*d+f*f+I*I)||1,h=5+Math.random()*8;r.emberVel[p]=d/T*h,r.emberVel[p+1]=f/T*h+3,r.emberVel[p+2]=I/T*h,r.emberLife[t]=.35+Math.random()*.45}r.emberPosAttr.needsUpdate=!0,r.emberLifeAttr.needsUpdate=!0}function Ya(e){if(!r.emberData)return;if(Ne&&r.emberPoints){r.emberPoints.visible=!1;return}r.emberPoints&&(r.emberPoints.visible=!0);const a=r.emberCount,n=Math.pow(.02,e);let o=0;for(let l=0;l<a;l++){if(r.emberLife[l]<=0)continue;o++;const t=l*3;r.emberData[t]+=r.emberVel[t]*e,r.emberData[t+1]+=r.emberVel[t+1]*e,r.emberData[t+2]+=r.emberVel[t+2]*e,r.emberVel[t+1]-=8*e,r.emberVel[t]*=n,r.emberVel[t+1]*=n,r.emberVel[t+2]*=n,r.emberLife[l]-=e,r.emberLife[l]<=0&&(r.emberLife[l]=0)}o>0&&(r.emberPosAttr.needsUpdate=!0,r.emberLifeAttr.needsUpdate=!0)}const ht=new Pe;function un(e,a){const n=r.renderer.domElement.getBoundingClientRect(),o=(e-n.left)/n.width*2-1,l=-((a-n.top)/n.height)*2+1;r.camera.isOrthographicCamera&&(ht.set(o,l,0).unproject(r.camera),M.mouseWorld.copy(ht),M.mouseWorld.z=0)}function Fn(e,a,n){const o=r.renderer.domElement.getBoundingClientRect(),l=(e-o.left)/o.width*2-1,t=-((a-o.top)/o.height)*2+1;r.camera.isOrthographicCamera&&(ht.set(l,t,0).unproject(r.camera),n.set(ht.x,ht.y,0).applyMatrix4(M.invMatrix))}function rn(){if(!s.randomDir||!s.randomSpeed)return;const e=s.randomSpeed.length,{explosionSpeedMin:a,explosionSpeedRange:n}=m,o=i.pattern,l=s.posHome,t=typeof i.motionStyle=="number"&&i.motionStyle>=0?i.motionStyle:Math.floor(Math.random()*4);if(t===1){const U=Math.random()<.5?1:-1,b=(3.8+Math.random()*2.8)*U,W=38+Math.random()*16,B=18+Math.random()*12,v=2.4+Math.random()*2.8,w=.8+Math.random()*1.6,k=.32+Math.random()*.16,q=1.15+Math.random()*.65;i.pattern={...i.pattern,spinSpeed:b,funnelHeight:W,funnelCrownRadius:B,funnelWaistRadius:v,funnelTailRadius:w,funnelWaistT:k,funnelCrownExp:q}}At++;const p=[1.35,1.85,.9,2.2],f=p[At%p.length]*(.92+Math.random()*.16),T=(At%2===1?!0:Math.random()<.5)?1:-1;let h=T,u=(Math.random()-.5)*.08,y=(Math.random()-.5)*.05;const E=Math.sqrt(h*h+u*u+y*y)||1;h/=E,u/=E,y/=E;const S=[0,.85,1.45,.35,0,1.2],P=S[At%S.length],R=P===0?0:P*(.85+Math.random()*.3),V=.85+.5*f+.4*R+(Math.random()-.5)*.25,L=.18+Math.random()*.1,x=(Math.random()-.5)*.2;Ee={blowDir:T,intensity:f,swirl:R,turbAmp:V,billowFreq:L,windTilt:x,windAngleY:(Math.random()-.5)*.22,windAngleZ:(Math.random()-.5)*.12,strengthMult:f,easePower:1.45+Math.random()*.4,seedXi:Math.random()*100,peakX:(Math.random()-.5)*22,peakY:3.5+Math.random()*5,peakAmp:(16+Math.random()*7)*f,peakWidthX:.065+Math.random()*.025,peakWidthY:.11+Math.random()*.035,creaseY:-(3.5+Math.random()*4),creaseAmp:6.5+Math.random()*3,creaseFreq:.11+Math.random()*.04,billowAmp1:7.5+Math.random()*3,billowAmp2:3+Math.random()*2,depthAmp:13+Math.random()*4.5,shearMult:.22+Math.random()*.18},s.breeze=Ee;const C=Math.max(2,o.spokes||12),D=o.spokeJitter!=null?o.spokeJitter:.03,j=Math.PI*(3-Math.sqrt(5));for(let U=0;U<e;U++){const b=U*3,W=b+1,B=b+2;let v,w,k;if(t===1){const g=l[b],z=l[B],H=g*g+z*z;let Z,Y;if(H>1e-6){const F=1/Math.sqrt(H);Z=-z*F,Y=g*F}else{const F=Math.random()*Math.PI*2;Z=Math.cos(F),Y=Math.sin(F)}const A=Math.random()<.5?1:-1;v=Z*A+(Math.random()-.5)*.15,w=.72+(Math.random()-.5)*.12,k=Y*A+(Math.random()-.5)*.15}else if(t===2){h=T,u=(Math.random()-.5)*.04,y=(Math.random()-.5)*.04;const g=Math.hypot(h,u,y)||1;h/=g,u/=g,y/=g,v=h*.92+(Math.random()*2-1)*.08,w=(Math.random()*2-1)*.12,k=(Math.random()*2-1)*.12}else if(t===3){const g=U%C,z=g*j,H=Math.acos(Math.max(-1,Math.min(1,1-2*(g+.5)/C))),Z=Math.sin(H)*Math.cos(z),Y=Math.sin(H)*Math.sin(z),A=Math.cos(H);v=Z+(Math.random()-.5)*2*D,w=Y+(Math.random()-.5)*2*D,k=A+(Math.random()-.5)*2*D}else{const g=Math.random()*Math.PI*2,z=Math.acos(Math.random()*2-1);v=Math.sin(z)*Math.cos(g),w=Math.sin(z)*Math.sin(g),k=Math.cos(z)}const q=Math.sqrt(v*v+w*w+k*k)||1;if(v/=q,w/=q,k/=q,t===2)s.randomSpeed[U]=(a+Math.random()*n)*(1.4+Math.random()*.9);else if(t===3)s.randomSpeed[U]=(a+Math.random()*n)*(1.5+Math.random()*.7);else{const g=.75+Math.random()*.55;s.randomSpeed[U]=(a+Math.random()*n)*g}s.randomDir[b]=v,s.randomDir[W]=w,s.randomDir[B]=k}if(s.randomized={dirs:s.randomDir.slice(0,Fa*3),style:t},s.activeStyle=t,t===5&&l&&Hn(Xe,l,s.explosionOrigin,e,i.pattern,s.motionToken),r.particles&&r.particles.geometry){const U=r.particles.geometry.attributes.aRandomDir;U&&U.array&&U.array.length===s.randomDir.length&&(U.copyArray(s.randomDir),U.needsUpdate=!0);const b=r.particles.geometry.attributes.aRandomSpeed;b&&b.array&&b.array.length===s.randomSpeed.length&&(b.copyArray(s.randomSpeed),b.needsUpdate=!0)}}function Za(){if(!r.particles||!s.explosionOrigin)return;const e=r.particles.geometry.attributes.position.array;if(e.length===s.explosionOrigin.length){s.explosionOrigin.set(e),s.posLive.set(e),s.springDisp.fill(0),s.springVel.fill(0),s.motionToken++;for(const a of s.slots)a.inFlight?a.needsReset=!0:((!a.posLive||!a.posLive.buffer||a.posLive.buffer.byteLength===0)&&(a.posLive=new Float32Array(e.length),a.springDisp=new Float32Array(e.length),a.springVel=new Float32Array(e.length)),a.posLive.set(e),a.springDisp.fill(0),a.springVel.fill(0),a.needsReset=!1)}}function Yn(e){document.querySelectorAll(".preset-chip").forEach(n=>{n.disabled=e,n.classList.toggle("disabled",e),e?n.setAttribute("aria-disabled","true"):n.removeAttribute("aria-disabled")})}function vt(e=!1){if(s.explosionStartTime>=0)return;if(s.explosionStartTime=-1,Za(),i.actualTravelRadius=0,i.travelApplied=!1,i.embersSpawned=!1,i.dodgeEmbersFired=!1,i.afterglowStartTime=null,Rt=0,i.motionStyle===5){Ot++;const l=Ot%2===1?1:-1,t=Math.random()<.5?1:-1,p=3.5+Math.random()*.8,d=6.9+Math.random()*.9;i.pattern={...i.pattern,flockLaunchDir:l,flockSwirlDir:t,flockStrike1T:p,flockStrike2T:d,flockDive1Angle:(Math.random()-.5)*2.2,flockDive2Angle:(Math.random()-.5)*2.2,flockCruiseSpeed:17.5+Math.random()*3,mLaunchDir:l,mModeIndex:Ot%5}}i.activeMaxDist=i.explosionMaxDistMultiplier*(.8+Math.random()*.4),i.activeExpansionDuration=i.expansionDuration*(.85+Math.random()*.3),i.activeContractionDuration=i.contractionDuration||4;const a=i.activeContractionDuration;i.gpuPhysics&&i.motionStyle!==5?rn():we?we.postMessage({type:"randomize",data:{explosionSpeedMin:m.explosionSpeedMin,explosionSpeedRange:m.explosionSpeedRange,motionStyle:i.motionStyle,pattern:i.pattern,breeze:Ee,explosionOrigin:s.explosionOrigin.slice(),motionToken:s.motionToken,sourceGeneration:s.sourceGeneration}}):rn(),s.explosionStartTime=r.clock.getElapsedTime(),Yn(!0),uo();const n=i.activePreset||i.lastRandomPreset,o=n&&m.presets[n]?m.presets[n]:null;qt(o&&o.description?o.description:Bt(i.messageMode)),(i.motionStyle===0||i.motionStyle===-1)&&Ba(),i.audioEnabled&&va(i,a),Tt(`Explosion triggered for "${i.currentText}"`)}function yt(e,a,n,o=!0){const l=new URL(window.location);l.searchParams.set("t",e),l.searchParams.set("theme",a),l.searchParams.set("font",n),o?window.history.pushState({},"",l):window.history.replaceState({},"",l)}function pn(e){i.activeExpansionDuration=null,i.activeContractionDuration=null,i.expansionDuration=e.expansionDuration,i.driftDuration=e.driftDuration!==void 0?e.driftDuration:0,i.contractionDuration=e.contractionDuration,i.explosionMaxDistMultiplier=e.explosionMaxDistMultiplier,i.motionStyle=e.motionStyle!=null?e.motionStyle:-1,s.activeStyle=i.motionStyle,i.soundPitch=e.soundPitch,i.soundDuration=e.soundDuration,i.soundType=e.soundType,i.trailStrength=e.trailStrength!=null?e.trailStrength:.25,i.pattern={spokes:e.spokes!=null?e.spokes:12,spokeJitter:e.spokeJitter!=null?e.spokeJitter:.03,spinSpeed:e.spinSpeed!=null?e.spinSpeed:0,funnelHeight:e.funnelHeight!=null?e.funnelHeight:0,funnelBottom:e.funnelBottom!=null?e.funnelBottom:0,funnelCrownRadius:e.funnelCrownRadius!=null?e.funnelCrownRadius:0,funnelWaistRadius:e.funnelWaistRadius!=null?e.funnelWaistRadius:0,funnelTailRadius:e.funnelTailRadius!=null?e.funnelTailRadius:0,funnelWaistT:e.funnelWaistT!=null?e.funnelWaistT:0,funnelCrownT:e.funnelCrownT!=null?e.funnelCrownT:0,funnelFadeStart:e.funnelFadeStart!=null?e.funnelFadeStart:0,funnelFadeEnd:e.funnelFadeEnd!=null?e.funnelFadeEnd:0,vortexDuration:e.vortexDuration!=null?e.vortexDuration:4.5,equilibriumDuration:e.equilibriumDuration!=null?e.equilibriumDuration:3.5,swayAmp:e.swayAmp!=null?e.swayAmp:0,swayFreq:e.swayFreq!=null?e.swayFreq:0,gustAmp:e.gustAmp!=null?e.gustAmp:0,gustFreq:e.gustFreq!=null?e.gustFreq:0,windDrift:e.windDrift!=null?e.windDrift:0,turbulence:e.turbulence!=null?e.turbulence:0};const a=m.themes[i.currentTheme]||m.themes.ember;i.heatCold=a.cold,i.heatWarm=a.warm,i.heatHot=a.hot,X.uHeatCold.value.set(...i.heatCold),X.uHeatWarm.value.set(...i.heatWarm),X.uHeatHot.value.set(...i.heatHot),X.uTornadoFadeStart.value=i.pattern.funnelFadeStart,X.uTornadoFadeEnd.value=i.pattern.funnelFadeEnd,X.uTrailStrength.value=i.trailStrength}function ut(){pn(m.presets.DEFAULT)}function Zn(){if(s.explosionStartTime>=0||i.activePreset)return;const e=Object.keys(m.presets).filter(n=>n!=="DEFAULT"),a=e[Math.floor(Math.random()*e.length)];pn(m.presets[a]),i.lastRandomPreset=a}function Pt(e,a=!0){const n=m.themes[e]||m.themes.ember;i.currentTheme=e,X.uColorHot.value.set(...n.hot),X.uColorWarm.value.set(...n.warm),X.uColorCold.value.set(...n.cold),X.uHeatHot.value.set(...n.hot),X.uHeatWarm.value.set(...n.warm),X.uHeatCold.value.set(...n.cold),document.querySelectorAll(".theme-swatch").forEach(o=>{const l=o.getAttribute("data-theme")===e;o.classList.toggle("active",l),o.setAttribute("aria-pressed",l?"true":"false")}),yt(i.currentText,i.currentTheme,i.currentFont,a),Tt(`Theme changed to ${e}`)}async function _n(e,a=!0,n=!1){i.currentFont=e,document.querySelectorAll("#font-select, #drawer-font-select").forEach(o=>{o.value=e}),i.messageMode!=="text"&&(i.messageMode="text",ot("text")),i.activeEmoji&&(i.activeEmoji=null,Oe(null)),await Xn(e),await Ue(i.currentText,n),yt(i.currentText,i.currentTheme,i.currentFont,a),Tt(`Font changed to ${e}`)}async function Kn(e,a=!0){const n=e.trim(),o=n.length>0?n:"Bring your message!";i.currentText=o,i.messageMode==="text"&&(i.lastText=o),await Ue(o,!1),yt(i.currentText,i.currentTheme,i.currentFont,a),Tt(`Text updated to "${i.currentText}"`)}function dn(e){const a=document.querySelectorAll(".char-counter");if(!a.length)return;const n=[...e].length;a.forEach(o=>{o.textContent=`${n}/25`,o.classList.remove("warning","danger"),n>=25?o.classList.add("danger"):n>=20&&o.classList.add("warning")})}async function sn(e,a=!1){pn(m.presets[e]||m.presets.DEFAULT),a&&await Ue(i.currentText,!0)}const _a="#drawer, #menu-toggle-btn, #drawer-backdrop, #dock, #topbar, #input-bar, #hint, #toast",kt=e=>!!e.target.closest(_a);function Ka(e){if(kt(e))return;if(e.pointerType==="mouse"&&(M.isDragging=!0,M.prevMouseX=e.clientX,M.prevMouseY=e.clientY),e.pointerType==="touch"&&!e.isPrimary){M.charge.active=!1,M.charge.release=null;return}s.explosionStartTime<0&&(M.charge.active=!0,M.charge.pointerId=e.pointerId,M.charge.x0=e.clientX,M.charge.y0=e.clientY,M.charge.t0=performance.now(),M.charge.value=0,M.charge.release=null);const a=performance.now();M.clickCount=a-M.lastClickTime<m.tapWindowMs?M.clickCount+1:1,M.lastClickTime=a,M.clickCount<m.tapCount&&s.explosionStartTime<0&&(M.tapRing.pending={clientX:e.clientX,clientY:e.clientY,count:M.clickCount}),M.clickCount>=m.tapCount&&(Zn(),vt(),M.clickCount=0)}function Na(e){if(!kt(e)){if(e.touches.length===1)un(e.touches[0].clientX,e.touches[0].clientY);else if(e.touches.length===2){const a=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY;M.lastPinchDist=Math.sqrt(a*a+n*n),M.lastMidpoint.set((e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2)}}}function $a(e){if(!kt(e)){if(e.preventDefault(),e.touches.length===1)un(e.touches[0].clientX,e.touches[0].clientY);else if(e.touches.length===2){const a=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY,o=Math.sqrt(a*a+n*n);M.lastPinchDist&&(r.targetZ-=(o-M.lastPinchDist)*.15,r.autoFit=!1),M.lastPinchDist=o;const l=(e.touches[0].clientX+e.touches[1].clientX)/2,t=(e.touches[0].clientY+e.touches[1].clientY)/2;r.particles&&(r.particles.rotation.y+=(l-M.lastMidpoint.x)*.005,r.particles.rotation.x+=(t-M.lastMidpoint.y)*.005),M.lastMidpoint.set(l,t)}}}function Ln(e){if(e.pointerType==="mouse"&&(M.isDragging=!1),M.charge.active&&e.pointerId===M.charge.pointerId){if(M.charge.active=!1,e.type==="pointercancel")return;const a=performance.now()-M.charge.t0,n=Math.min(1,Math.max(0,(a-m.rippleTapGraceMs)/m.rippleChargeMs));M.charge.release={clientX:M.charge.x0,clientY:M.charge.y0,charge:n}}}function Qa(){M.lastPinchDist=null,M.lastGestureEndTime=performance.now()}function xt(){const e=document.getElementById("stage"),a=Math.max(e.clientWidth,1),n=Math.max(e.clientHeight,1);r.camera.aspect=a/n;const o=r.camera.position.z*Math.tan(m.cameraAngleDeg*Math.PI/360),l=o*r.camera.aspect;r.camera.left=-l,r.camera.right=l,r.camera.top=o,r.camera.bottom=-o,r.camera.updateProjectionMatrix(),r.renderer.setSize(a,n,!1);const t=Math.min(window.devicePixelRatio,m.maxPixelRatio);r.renderer.setPixelRatio(t),X.uPixelRatio.value=t,r.autoFit&&(r.targetZ=no(a,n))}function Ja(){const e=document.getElementById("topbar");return e?e.getBoundingClientRect().height:0}function eo(){const e=document.getElementById("dock");if(e){if(e.classList.contains("collapsed")){const o=e.firstElementChild;return(o?o.getBoundingClientRect().height:0)+24}const n=e.getBoundingClientRect();if(n.height>0)return n.height}const a=document.getElementById("input-bar");if(a){const n=a.getBoundingClientRect();if(n.height>0)return n.height}return 0}function to(){const e=s.posHome;if(!e||e.length===0)return{w:80,h:80};let a=1/0,n=-1/0,o=1/0,l=-1/0;for(let d=0;d<e.length;d+=3){const f=e[d],I=e[d+1];f<a&&(a=f),f>n&&(n=f),I<o&&(o=I),I>l&&(l=I)}const t=n-a,p=l-o;return!isFinite(t)||!isFinite(p)||t<1e-6||p<1e-6?{w:80,h:80}:{w:t,h:p}}function no(e,a){const n=Math.tan(m.cameraAngleDeg*Math.PI/360),o=cn,l=m.fitMargin,t=Math.max(e-2*l,1),p=Math.max(a-(Ja()+l)-(eo()+l),1),d=o.w*a/(2*n*t),f=o.h*a/(2*n*p);return Math.min(m.zoomMax,Math.max(d,f,m.zoomMin))}const ao="Type a message — your words become thousands of glowing particles.",oo="Pick an emoji — it bursts into thousands of glowing, colorful particles.",io="Upload an image — its pixels become thousands of glowing particles.";function Bt(e){return e==="emoji"?oo:e==="image"?io:ao}function qt(e){const a=document.getElementById("context-line");a&&(a.textContent=e);const n=document.getElementById("mobile-context-line");n&&(n.textContent=e)}function Ct(e){i.activePreset=e,document.querySelectorAll(".preset-chip").forEach(o=>{o.getAttribute("data-text")===e?o.classList.add("active"):o.classList.remove("active")});const n=m.presets[e];qt(n&&n.description?n.description:Bt(i.messageMode))}function tt(){i.activePreset=null,document.querySelectorAll(".preset-chip").forEach(a=>{a.classList.remove("active")}),qt(Bt(i.messageMode))}function Oe(e){document.querySelectorAll(".emoji-chip").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-emoji")===e)})}function ot(e){const a=e==="emoji"||e==="image"?e:"text";i.messageMode=a,document.querySelectorAll(".message-option").forEach(o=>{const l=o.getAttribute("data-message-mode")===a;o.classList.toggle("active",l),o.setAttribute("aria-selected",l?"true":"false")}),document.querySelectorAll(".text-message-mode").forEach(o=>{o.hidden=a!=="text"}),document.querySelectorAll(".emoji-message-mode").forEach(o=>{o.hidden=a!=="emoji"}),document.querySelectorAll(".image-message-mode").forEach(o=>{o.hidden=a!=="image"});const n=document.getElementById("input-bar");n&&(n.style.display=a==="text"?"":"none")}function zn(){r.particles&&(r.scene.remove(r.particles),r.particles=null),r.trailPoints&&(r.trailPoints.visible=!1),r.emberPoints&&(r.emberPoints.visible=!1),s.posHome=new Float32Array(0),s.posLive=new Float32Array(0),s.explosionOrigin=new Float32Array(0),s.springDisp=new Float32Array(0),s.springVel=new Float32Array(0),s.randomDir=new Float32Array(0),s.randomSpeed=new Float32Array(0),s.funnelT=new Float32Array(0),s.funnelRadialX=new Float32Array(0),s.funnelRadialZ=new Float32Array(0),s.slots=[],s.sendQueue=[],s.sourceGeneration++,s.motionToken++,cn={w:80,h:80}}async function ro(e){if(ot(e),tt(),ut(),i.messageMode==="emoji"){i.activeImage=null;const a=i.lastEmoji&&m.emojiOptions.includes(i.lastEmoji)?i.lastEmoji:null;a?(i.activeEmoji=a,Oe(a),Lt(a),await Ue(a,!1),yt(a,i.currentTheme,i.currentFont,!0)):(i.activeEmoji=null,Oe(null),zn())}else if(i.messageMode==="image"){i.activeEmoji=null,Oe(null);const a=document.querySelectorAll(".image-name");i.lastImage?(i.activeImage=i.lastImage,a.forEach(n=>{n.textContent=i.lastImageName}),await Ue(i.currentText,!1)):(i.activeImage=null,a.forEach(n=>{n.textContent="No file chosen"}),zn())}else{i.activeEmoji=null,i.activeImage=null,Oe(null);const a=i.lastText&&i.lastText.trim()||"Bring your message!";i.currentText=a,Lt(a),await Ue(a,!1),yt(i.currentText,i.currentTheme,i.currentFont,!0)}}function so(e){if(!e)return;if(!e.type.startsWith("image/")){nt("Please choose an image file!","error");return}const a=URL.createObjectURL(e),n=new Image;n.onload=async()=>{URL.revokeObjectURL(a),ot("image"),i.activeImage=n,i.lastImage=n,i.lastImageName=e.name,i.imageName=e.name,i.activeEmoji=null,Oe(null),tt(),ut(),document.querySelectorAll(".image-name").forEach(o=>{o.textContent=e.name}),await Ue(i.currentText,!1),Tt(`Image uploaded: ${e.name}`)},n.onerror=()=>{URL.revokeObjectURL(a),nt("Could not read that image!","error")},n.src=a}const lo=1e3;function Vn(){clearTimeout(M.drawerCloseTimer),M.drawerCloseTimer=setTimeout(pt,lo)}function Nn(){clearTimeout(M.drawerCloseTimer)}function $n(){const e=document.getElementById("drawer"),a=document.getElementById("drawer-backdrop"),n=document.getElementById("menu-toggle-btn");Nn(),e&&e.classList.add("open"),a&&a.classList.add("active"),n&&n.setAttribute("aria-expanded","true")}function pt(){const e=document.getElementById("drawer"),a=document.getElementById("drawer-backdrop"),n=document.getElementById("menu-toggle-btn");Nn(),e&&e.classList.remove("open"),a&&a.classList.remove("active"),n&&n.setAttribute("aria-expanded","false")}function co(){const e=document.getElementById("drawer");e&&e.classList.contains("open")?pt():$n()}function Qn(){const e=document.getElementById("dock");if(!e||e.classList.contains("collapsed"))return!1;e.classList.add("collapsed");const a=document.getElementById("dock-toggle-btn");return a&&(a.setAttribute("aria-expanded","false"),a.title="Expand controls"),!0}function Jn(){const e=document.getElementById("dock");if(!e)return;e.classList.remove("collapsed");const a=document.getElementById("dock-toggle-btn");a&&(a.setAttribute("aria-expanded","true"),a.title="Collapse controls")}function mn(){r.autoFit&&(xt(),setTimeout(()=>{r.autoFit&&xt()},460))}function uo(){const e=document.getElementById("dock");M.menuRestoreDesktop=!!(e&&!e.classList.contains("collapsed")),Qn();const a=document.getElementById("drawer");M.menuRestoreMobile=!!(a&&a.classList.contains("open")),pt(),mn()}function po(){M.menuRestoreMobile&&(M.menuRestoreMobile=!1,$n()),M.menuRestoreDesktop&&(M.menuRestoreDesktop=!1,Jn()),mn()}function Lt(e){document.querySelectorAll("#text-input, #mobile-text-input").forEach(a=>{a.value=e}),dn(e)}function kn(e){ot("text"),tt(),i.activeEmoji=null,i.activeImage=null,Oe(null),ut(),dn(e),clearTimeout(M.inputDebounceTimer),M.inputDebounceTimer=setTimeout(async()=>{await Kn(e)},m.inputDebounceMs)}function mo(){r.renderer.render(r.scene,r.camera),r.renderer.domElement.toBlob(e=>{if(!e)return;const a=URL.createObjectURL(e),n=document.createElement("a"),o=(i.messageMode==="image"&&i.imageName?i.imageName:i.currentText).replace(/[^a-z0-9]/gi,"_").toLowerCase();n.download=`artz-sculpture-${o||"kinetic"}.png`,n.href=a,n.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)},"image/png")}async function fo(){try{const e=new URLSearchParams;i.activeEmoji?e.set("t",i.activeEmoji):i.messageMode==="text"&&i.currentText&&e.set("t",i.currentText),i.currentTheme&&i.currentTheme!=="ember"&&e.set("theme",i.currentTheme),i.currentFont&&i.currentFont!=="Outfit"&&e.set("font",i.currentFont),i.activePreset&&e.set("preset",i.activePreset);const a=e.toString(),n=`${window.location.origin}${window.location.pathname}${a?"?"+a:""}`;if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(n);else{const o=document.createElement("input");o.value=n,document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}nt("Link copied to clipboard!","success")}catch{nt("Could not copy link","error")}}function ho(){i.audioEnabled=!i.audioEnabled,document.querySelectorAll(".audio-btn").forEach(e=>{e.setAttribute("aria-pressed",i.audioEnabled.toString()),e.title=i.audioEnabled?"Toggle Sound (Mute/Unmute)":"Sound: MUTED (Click to unmute)"}),document.querySelectorAll(".audio-icon").forEach(e=>{e.textContent=(i.audioEnabled,"??")}),nt(i.audioEnabled?"?? Sound effects enabled":"?? Sound effects muted")}function zt(){const e=document.getElementById("hint");e&&e.classList.add("dismissed");try{localStorage.setItem("artz-hint-seen","1")}catch{}}function go(){const e=document.getElementById("text-input"),a=document.getElementById("mobile-text-input"),n=document.getElementById("menu-toggle-btn"),o=document.getElementById("menu-close-btn"),l=document.getElementById("drawer-backdrop"),t=document.getElementById("drawer"),p=document.getElementById("dock-toggle-btn"),d=document.getElementById("hint-dismiss"),f=document.getElementById("wordmark");if(f){const u=[{cls:"is-rippling",ms:1400},{cls:"is-playing",ms:1800},{cls:"is-dropping",ms:1600},{cls:"is-imploding",ms:1700}],y=700,E=()=>u.map(L=>L.cls),S=L=>{f.setAttribute("aria-label",L?"KINETICS — click to play title animation":"KINETICS — click to stop the title animation"),f.title=L?"Click to play":"Click to stop"};let P=!1,R=0;const V=()=>{const L=u[R];R=(R+1)%u.length,f.classList.remove(...E()),f.offsetWidth,f.classList.add(L.cls),M.wordmarkTimer=setTimeout(V,L.ms+y)};f.addEventListener("click",()=>{Ne||(P=!P,clearTimeout(M.wordmarkTimer),P?(R=0,S(!1),V()):(S(!0),f.classList.remove(...E())))})}n&&n.addEventListener("click",()=>{co()}),o&&o.addEventListener("click",()=>{pt()}),l&&l.addEventListener("click",()=>{pt()}),t&&(t.addEventListener("click",u=>{u.target.closest(".message-option")||u.target.closest("select")||Vn()}),t.querySelectorAll("select").forEach(u=>{u.addEventListener("change",Vn)})),p&&p.addEventListener("click",()=>{const u=document.getElementById("dock");u&&(u.classList.contains("collapsed")?Jn():Qn(),mn())}),d&&d.addEventListener("click",zt);try{localStorage.getItem("artz-hint-seen")==="1"&&zt()}catch{}on=document.getElementById("status-fps");const I=document.getElementById("status-gpu");I&&(I.textContent=i.gpuPhysics?"GPU":we?"WORKER":"CPU"),qt(Bt(i.messageMode)),e&&(e.value=i.currentText,dn(i.currentText),e.addEventListener("input",()=>{a&&a.value!==e.value&&(a.value=e.value),kn(e.value)})),a&&(a.value=i.currentText,a.addEventListener("input",()=>{e&&e.value!==a.value&&(e.value=a.value),kn(a.value)})),document.querySelectorAll(".message-option").forEach(u=>{u.addEventListener("click",()=>{ro(u.getAttribute("data-message-mode"))})}),document.querySelectorAll(".image-input").forEach(u=>{u.addEventListener("change",()=>{so(u.files&&u.files[0]),u.value=""})}),document.querySelectorAll(".theme-swatch").forEach(u=>{u.addEventListener("click",()=>{tt(),ut(),Pt(u.getAttribute("data-theme"))})}),document.querySelectorAll("#font-select, #drawer-font-select").forEach(u=>{u.value=i.currentFont,u.addEventListener("change",async()=>{tt(),ut(),await _n(u.value)})}),document.querySelectorAll(".capture-btn").forEach(u=>{u.addEventListener("click",mo)}),document.querySelectorAll(".share-btn").forEach(u=>{u.addEventListener("click",fo)}),document.querySelectorAll(".audio-btn").forEach(u=>{u.addEventListener("click",ho)}),document.querySelectorAll(".preset-chip").forEach(u=>{u.addEventListener("click",async()=>{if(s.explosionStartTime>=0)return;const y=u.getAttribute("data-text");await sn(y),Ct(y),vt()})}),document.querySelectorAll(".emoji-chip").forEach(u=>{u.addEventListener("click",async()=>{const y=u.getAttribute("data-emoji");y&&(ot("emoji"),tt(),ut(),i.activeEmoji=y,i.lastEmoji=y,Oe(y),Lt(y),await Kn(y))})})}function Bn(){if(we){try{we.terminate()}catch{}we=null;for(const e of s.slots)e.inFlight=!1;s.sendQueue.length=0}}const gt=[1,1.25,1.5,2];let vo={level:gt.length-1,slowStreak:0,fastStreak:0};function qn(e){const a=Math.min(window.devicePixelRatio,gt[e]);r.renderer.setPixelRatio(a),X.uPixelRatio.value=a}function yo(e){const a=vo;if(e>28)a.slowStreak++,a.fastStreak=0,a.slowStreak>=30&&(a.slowStreak=0,a.level>0&&(a.level--,qn(a.level)));else if(e<16){a.fastStreak++,a.slowStreak=0;const n=gt.length-1;a.fastStreak>=120&&a.level<n&&Math.min(window.devicePixelRatio,gt[a.level+1])>Math.min(window.devicePixelRatio,gt[a.level])&&(a.fastStreak=0,a.level++,qn(a.level))}else a.slowStreak=0,a.fastStreak=0}function ea(){const e=performance.now();requestAnimationFrame(ea),Yt++,performance.now()-Zt>=500&&(on&&(on.textContent=`${Math.round(Yt*1e3/(performance.now()-Zt))} FPS`),Yt=0,Zt=performance.now());const a=r.clock.getElapsedTime(),n=Math.min(a-r.prevTime,.05);r.prevTime=a,Ia();const{keys:o,invMatrix:l,lastGestureEndTime:t}=M,{particles:p,camera:d}=r;if(p){o.ArrowUp&&(p.rotation.x-=m.rotationStep,M.lastGestureEndTime=performance.now()),o.ArrowDown&&(p.rotation.x+=m.rotationStep,M.lastGestureEndTime=performance.now()),o.ArrowLeft&&(p.rotation.y-=m.rotationStep,M.lastGestureEndTime=performance.now()),o.ArrowRight&&(p.rotation.y+=m.rotationStep,M.lastGestureEndTime=performance.now());const A=o.ArrowUp||o.ArrowDown||o.ArrowLeft||o.ArrowRight,F=performance.now()-t<m.autoReturnGracePeriodMs;if(!A&&!M.lastPinchDist&&!F&&!M.isDragging){const K=m.rotationAutoReturnLerp;p.rotation.x=wt.lerp(p.rotation.x,0,K),p.rotation.y=wt.lerp(p.rotation.y,0,K)}}(o["+"]||o["="])&&(r.targetZ-=m.zoomSpeed,r.autoFit=!1),o["-"]&&(r.targetZ+=m.zoomSpeed,r.autoFit=!1),r.targetZ=wt.clamp(r.targetZ,m.zoomMin,m.zoomMax),d.position.z=wt.lerp(d.position.z,r.targetZ,m.zoomLerp),Math.abs(d.position.z-r.targetZ)<.005&&(d.position.z=r.targetZ);const f=d.position.z*Math.tan(m.cameraAngleDeg*Math.PI/360),I=f*d.aspect;if(d.left=-I,d.right=I,d.top=f,d.bottom=-f,d.updateProjectionMatrix(),X.uPointScale.value=m.pointSizeAttenuationScale/d.position.z,!p){r.renderer.render(r.scene,d);return}if(M.pendingPointer){const A=M.pendingPointer;if(M.charge.active&&A.pointerId===M.charge.pointerId&&Math.hypot(A.clientX-M.charge.x0,A.clientY-M.charge.y0)>m.chargeCancelPx&&(M.charge.active=!1),Ae.hasPrevClient){const F=r.renderer.domElement.getBoundingClientRect(),K=(d.right-d.left)/Math.max(F.width,1);Ae.speedU=Math.hypot(A.clientX-Ae.prevCX,A.clientY-Ae.prevCY)*K/Math.max(n,1e-4)}if(Ae.prevCX=A.clientX,Ae.prevCY=A.clientY,Ae.hasPrevClient=!0,un(A.clientX,A.clientY),M.isDragging&&A.pointerType==="mouse"){const F=A.clientX-M.prevMouseX,K=A.clientY-M.prevMouseY;r.particles&&(r.particles.rotation.y+=F*.005,r.particles.rotation.x+=K*.005),M.prevMouseX=A.clientX,M.prevMouseY=A.clientY,M.lastGestureEndTime=performance.now()}M.pendingPointer=null}l.copy(p.matrixWorld).invert(),M.mouseLocal.copy(M.mouseWorld).applyMatrix4(l);const T=s.explosionStartTime>=0;if(T?X.uMouse.value.set(-1e3,-1e3,0):X.uMouse.value.copy(M.mouseLocal),T)nn(Se)&&ka(),M.charge.active=!1,M.charge.value=0,M.charge.release=null,M.tapRing.active=!1,M.tapRing.pending=null;else{if(M.charge.release){const K=M.charge.release;if(M.charge.release=null,Fn(K.clientX,K.clientY,Je),Je.x>-500){const _=m.rippleTapAmp+(m.rippleChargeAmp-m.rippleTapAmp)*K.charge;an(Je.x,Je.y,_*(Ne?.5:1))}}const A=M.mouseLocal.x,F=M.mouseLocal.y;if(A>-500&&!M.isDragging&&Ae.speedU>m.rippleMoveSpeed&&performance.now()-Ae.lastEmitMs>m.rippleEmitIntervalMs){const K=Math.min(m.rippleMoveAmpMax,Math.max(m.rippleMoveAmpMin,Ae.speedU/m.rippleMoveAmpDiv));an(A,F,K*(Ne?.5:1)),Ae.lastEmitMs=performance.now()}if(Ae.speedU=0,M.charge.active){const K=performance.now()-M.charge.t0;M.charge.value=Math.min(1,Math.max(0,(K-m.rippleTapGraceMs)/m.rippleChargeMs))}else M.charge.value!==0&&(M.charge.value=0)}const h=M.charge.active;if(me.visible=h,me.el&&(me.el.classList.toggle("is-visible",h),me.stageEl&&me.stageEl.classList.toggle("is-charging",h)),me.elInner){const A=1+M.charge.value*m.cursorChargeScale;Math.abs(A-me.scale)>.001&&(me.scale=A,me.elInner.style.transform=`scale(${A})`)}Pa(Se,n);const u=X.uRipples.value;for(let A=0;A<Vt;A++){const F=A*4;u[A].set(Se[F],Se[F+1],Se[F+2],Se[F+3])}const y=M.tapRing;if(!T)if(y.pending){const A=y.pending;y.pending=null,Fn(A.clientX,A.clientY,Je),Je.x>-500&&(y.x=Je.x,y.y=Je.y,y.age=0,y.count=A.count,y.active=!0)}else y.active&&(y.age+=n,y.age>.55&&(y.active=!1));X.uTapRing.value.set(y.x,y.y,y.age,y.active?y.count:0);const E=p.geometry.attributes.position,S=E.array,P=E.count,{posHome:R,explosionOrigin:V,springDisp:L,springVel:x,randomDir:C,randomSpeed:D,funnelT:j,funnelRadialX:U,funnelRadialZ:b}=s,W=nn(Se);let B,v;Math.abs(n-r.prevDt)<1e-4?(B=r.prevKFrame,v=r.prevDampFrame):(B=m.springK*(n*60),v=Math.pow(m.springDamping,n*60),r.prevDt=n,r.prevKFrame=B,r.prevDampFrame=v);let w=-1,k=0;const q=s.activeStyle>=0?s.activeStyle:i.motionStyle,g=i.activeExpansionDuration||i.expansionDuration,z=i.activeContractionDuration||i.contractionDuration,H=i.activeMaxDist||i.explosionMaxDistMultiplier;if(s.explosionStartTime>=0)if(w=a-s.explosionStartTime,w>i.totalExplosionDuration)s.explosionStartTime=-1,s.motionToken++,L.fill(0),x.fill(0),i.afterglowStartTime=a,w=-1,S&&R&&(S.set(R),E.needsUpdate=!0),r.trailPoints&&!Ne&&(r.trailPoints.visible=!0),tt(),Yn(!1),po();else{(q===0||q===-1)&&w>=g+3&&!i.travelApplied&&(i.activeContractionDuration=i.contractionDuration||2,i.travelApplied=!0,i.audioEnabled&&Ua(i.activeContractionDuration)),w>=g&&!i.embersSpawned&&(i.embersSpawned=!0,q!==5&&Oa());const A=i.activeContractionDuration||i.contractionDuration;w<g?k=w/g:k=1-(w-g)/A}let Z;if(s.explosionStartTime>=0?Z=1:i.afterglowStartTime!=null?(Z=Math.max(0,1-(a-i.afterglowStartTime)/m.afterglowDuration),Z<=0&&(i.afterglowStartTime=null)):Z=0,X.uExplosionActive.value=Z,X.uTornadoActive.value=s.explosionStartTime>=0&&s.activeStyle===1?1:0,r.particles&&(r.particles.frustumCulled=k===0),r.particles&&!M.isDragging&&s.explosionStartTime>=0&&q===3&&w>=0&&w<=7.5){const A=w/7.5,F=Math.pow(Math.sin(Math.PI*A),1.2),K=.26*F,_=-.36*F;r.particles.rotation.x=K,r.particles.rotation.y=_,r.trailPoints&&(r.trailPoints.rotation.x=K,r.trailPoints.rotation.y=_)}if(X.uMotionStyle.value=q>=0?q:0,X.uExplosionElapsed.value=s.explosionStartTime>=0?w:-1,i.gpuPhysics&&q!==5&&T){r.trailPoints&&(r.trailPoints.visible=!1),X.uGpuPhysics.value=1,X.uExpDuration.value=g,X.uDriftDuration.value=q===0||q===-1?3:0,X.uContractionDuration.value=z,X.uMaxDist.value=H,X.uSpinSpeed.value=i.pattern&&i.pattern.spinSpeed||5.2,X.uFunnelBottom.value=i.pattern&&i.pattern.funnelBottom||-22,X.uFunnelHeight.value=i.pattern&&i.pattern.funnelHeight||46,X.uFunnelCrownRadius.value=i.pattern&&i.pattern.funnelCrownRadius||22,X.uFunnelWaistRadius.value=i.pattern&&i.pattern.funnelWaistRadius||3.5,X.uFunnelTailRadius.value=i.pattern&&i.pattern.funnelTailRadius||.8,X.uFunnelWaistT.value=i.pattern&&i.pattern.funnelWaistT||.42,X.uFunnelCrownExp.value=i.pattern&&i.pattern.funnelCrownExp||1.4,X.uBreezeBlowDir.value=Ee&&Ee.blowDir||1,X.uBreezeIntensity.value=Ee&&Ee.intensity||1,X.uBreezeSwirl.value=Ee&&Ee.swirl!=null?Ee.swirl:0;{const A=r.camera,F=A.top-A.bottom,K=A.right-A.left,_=Math.max(1,Math.min(K,F))*.205;X.uKnotScale.value=_,i.pattern.knotScale=_}}else if(X.uGpuPhysics.value=0,we){let A=null;for(const F of s.slots)if(!F.inFlight){A=F;break}A&&(A.needsReset&&(A.posLive.set(s.explosionOrigin),A.springDisp.fill(0),A.springVel.fill(0),A.needsReset=!1),A.inFlight=!0,A.seq=s.seq++,s.sendQueue.push(A),we.postMessage({type:"update",data:{posLive:A.posLive,springDisp:A.springDisp,springVel:A.springVel,count:P,dt:n,elapsed:w,ripples:Se,kFrame:B,dampFrame:v,expansionDuration:g,driftDuration:q===0||q===3||q===-1?3:0,contractionDuration:z,explosionMaxDistMultiplier:H,breeze:Ee,sourceGeneration:s.sourceGeneration,motionToken:s.motionToken},seq:A.seq},[A.posLive.buffer,A.springDisp.buffer,A.springVel.buffer]))}else{const A=i.pattern,F={x:0,y:0,z:0},K=q===1&&A.funnelHeight&&j&&U&&b,_=V||R,ae=q===0||q===3||q===-1?3:0;w>=0&&q===5&&((Xe.initializedToken!==s.motionToken||Xe.count!==P)&&Hn(Xe,R,_,P,A,s.motionToken),Aa(Xe,R,n,w,A),Xe.predatorStrike.active&&!i.dodgeEmbersFired&&(i.dodgeEmbersFired=!0,On(Xe.predatorStrike)));for(let Q=0;Q<P;Q++){const c=Q*3,G=c+1,O=c+2;let $,te,N;if(w>=0)if(q===1&&K)In(Q,R[c],R[G],R[O],j[Q],U[Q],b[Q],(D?D[Q]:1)*.35+.85,w,A,F),$=F.x,te=F.y,N=F.z;else if(q===2)Un(Q,R[c],R[G],R[O],(D?D[Q]:1)*.35+.85,w,Ee,F),$=F.x,te=F.y,N=F.z;else if(q===3)Gn(Q,R[c],R[G],R[O],(D?D[Q]:1)*.35+.85,w,A,F),$=F.x,te=F.y,N=F.z;else if(q===4)jn(Q,R[c],R[G],R[O],(D?D[Q]:1)*.35+.85,w,A,F),$=F.x,te=F.y,N=F.z;else if(q===5)$=Xe.pos[c],te=Xe.pos[G],N=Xe.pos[O];else{const le=D[Q]*H;Wn(_[c],_[G],_[O],C[c],C[G],C[O],le,g,ae,z,w,F),$=F.x,te=F.y,N=F.z}else $=R[c],te=R[G],N=R[O];const se=S[c],J=S[G],ne=S[O];let ue=0,pe=0,Me=0;if(W&&(Ca(se,J,ne,Se,Mt),ue=Mt.x,pe=Mt.y,Me=Mt.z),x[c]=(x[c]+(ue-L[c])*B)*v,x[G]=(x[G]+(pe-L[G])*B)*v,x[O]=(x[O]+(Me-L[O])*B)*v,L[c]+=x[c],L[G]+=x[G],L[O]+=x[O],S[c]=$+L[c],S[G]=te+L[G],S[O]=N+L[O],w>=0){const le=S[c]-_[c],ee=S[G]-_[G],ie=S[O]-_[O],oe=le*le+ee*ee+ie*ie;oe>Rt&&(Rt=oe)}}i.actualTravelRadius=Math.sqrt(Rt),E.needsUpdate=!0,s.positionsDirty=!0}Xa(),Ya(n),r.renderer.render(r.scene,d),yo(performance.now()-e)}async function xo(){r.scene=new ia,r.camera=new ra(-1,1,1,-1,-600,600),r.camera.position.z=r.targetZ,r.renderer=new sa({antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),r.renderer.setClearColor(m.clearColor,1);const e=r.renderer.domElement;if(e.setAttribute("role","img"),e.setAttribute("aria-label","Kinetic particle sculpture — interactive particle animation"),e.addEventListener("webglcontextlost",h=>{h.preventDefault(),nt("WebGL context lost — attempting restoration...")},!1),e.addEventListener("webglcontextrestored",async()=>{nt("WebGL context restored"),await Ue(i.currentText,!1)},!1),document.getElementById("stage").appendChild(e),xt(),!(new URLSearchParams(window.location.search).get("noworker")==="1"))try{we=new Worker(new URL("/ParticlesSimulations/assets/physics.worker-CFBGfFx4.js",import.meta.url),{type:"module"}),we.onmessage=function(h){const{type:u,seq:y,posLive:E,springDisp:S,springVel:P,travelRadius:R,predatorStrike:V,sourceGeneration:L,motionToken:x}=h.data;if(u==="randomized"){if(h.data.sourceGeneration!==s.sourceGeneration||h.data.motionToken!==s.motionToken)return;s.randomized={dirs:h.data.dirs,style:h.data.style},s.activeStyle=h.data.style;return}if(u==="update"){let C=-1;for(let U=0;U<s.sendQueue.length;U++)if(s.sendQueue[U].seq===y){C=U;break}if(C===-1)return;const D=s.sendQueue.splice(C,1)[0];if(D.inFlight=!1,D.posLive=E,D.springDisp=S,D.springVel=P,L!==s.sourceGeneration||x!==s.motionToken)return;typeof R=="number"&&R>0&&(i.actualTravelRadius=R),V&&!i.dodgeEmbersFired&&(i.dodgeEmbersFired=!0,On(V));const j=r.particles&&r.particles.geometry.attributes.position;j&&j.array.length===E.length&&(j.array.set(E),j.needsUpdate=!0,s.positionsDirty=!0)}},we.onerror=()=>{console.error("Physics worker error — switching to CPU fallback."),Bn()},we.onmessageerror=()=>{console.error("Physics worker message error — switching to CPU fallback."),Bn()}}catch(h){console.error("Failed to initialize physics Web Worker:",h)}await document.fonts.ready.catch(()=>{});const n=window.location.search||(window.location.hash.includes("?")?window.location.hash.substring(window.location.hash.indexOf("?")):""),o=new URLSearchParams(n),l=o.get("text")||o.get("t")||o.get("emoji")||"Bring your message!",t=o.get("theme")||"ember",p=o.get("font")||"Outfit",d=o.get("preset");o.get("gpu")==="0"&&(i.gpuPhysics=!1),i.currentText=l,i.currentTheme=t,i.currentFont=p,m.emojiOptions.includes(l)?(i.activeEmoji=l,i.lastEmoji=l,i.messageMode="emoji",i.lastText="Bring your message!"):(i.messageMode="text",i.lastText=l);const I=l.toUpperCase(),T=d?d.toUpperCase():m.presets[I]&&I!=="DEFAULT"?I:null;T&&m.presets[T]?(Pt(t,!1),await Ue(i.currentText,!1),await sn(T,!1),Ct(T)):m.presets[I]&&I!=="DEFAULT"?(await sn(I,!1),Ct(I)):(Pt(t,!1),await Ue(i.currentText,!1)),go(),ot(i.messageMode),me.el=document.getElementById("cursor-ring"),me.elInner=me.el?me.el.firstElementChild:null,me.stageEl=document.getElementById("stage"),window.addEventListener("pointermove",h=>{M.pendingPointer={clientX:h.clientX,clientY:h.clientY,pointerType:h.pointerType,pointerId:h.pointerId},En(h)}),window.addEventListener("pointerdown",Ka),window.addEventListener("pointerdown",En),window.addEventListener("pointerdown",h=>{kt(h)||zt()}),window.addEventListener("keydown",h=>{(h.key===" "||h.key.startsWith("Arrow")||h.key==="+"||h.key==="-"||h.key==="=")&&zt()}),window.addEventListener("pointerup",Ln),window.addEventListener("pointercancel",Ln),window.addEventListener("pointerleave",()=>{M.mouseWorld.set(-1e3,-1e3,0),X.uMouse.value.set(-1e3,-1e3,0),M.isDragging=!1,M.charge.active=!1,M.charge.release=null}),window.addEventListener("touchstart",Na,{passive:!1}),window.addEventListener("touchmove",$a,{passive:!1}),window.addEventListener("touchend",Qa),window.addEventListener("resize",xt),window.addEventListener("keydown",h=>{if(h.key==="Escape"){const u=document.getElementById("drawer");if(u&&u.classList.contains("open")){pt();return}}M.keys[h.key]=!0,(h.code==="Space"||h.key.startsWith("Arrow"))&&document.activeElement.tagName!=="INPUT"&&document.activeElement.tagName!=="SELECT"&&(h.preventDefault(),h.code==="Space"&&s.explosionStartTime<0&&(Zn(),vt()))}),window.addEventListener("keyup",h=>M.keys[h.key]=!1),window.addEventListener("popstate",async()=>{const h=new URLSearchParams(window.location.search),u=h.get("t")||"Bring your message!",y=h.get("theme")||"ember",E=h.get("font")||"Outfit";i.currentText=u,i.currentTheme=y,i.currentFont=E;const S=m.emojiOptions.includes(u);i.activeEmoji=S?u:null,S?i.lastEmoji=u:i.lastText=u,ot(S?"emoji":"text"),Lt(u),Pt(y,!1),S?(Oe(u),await Ue(u,!1)):await _n(E,!1);const P=u.toUpperCase();m.presets[P]&&P!=="DEFAULT"?Ct(P):tt(),Oe(i.activeEmoji)}),ea(),window.__artzReady=!0}window.__artzDebug={_render:()=>r,triggerExplosion:vt,get particleCount(){return s.posLive?s.posLive.length/3:0},get usingWorker(){return!!we},get usingGpu(){return i.gpuPhysics},get geometryCount(){return r.renderer?r.renderer.info.memory.geometries:-1},get textureCount(){return r.renderer?r.renderer.info.memory.textures:-1},get renderCalls(){return r.renderer?r.renderer.info.render.calls:-1},snapshot(e=96){var p;const a=s.posHome,n=s.explosionOrigin,o=Math.min(e*3,a?a.length:0);let l=(p=r.particles)==null?void 0:p.geometry.attributes.position.array;const t=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&t!==5&&s.explosionStartTime>=0&&a){const d=r.clock.getElapsedTime()-s.explosionStartTime,f=i.activeExpansionDuration||i.expansionDuration,I=i.activeContractionDuration||i.contractionDuration,T=i.activeMaxDist||i.explosionMaxDistMultiplier,h=t===0||t===3||t===-1?3:0,u={x:0,y:0,z:0},y=new Float32Array(o);for(let E=0;E<o/3;E++){const S=E*3,P=S+1,R=S+2;if(t===1)In(E,a[S],a[P],a[R],s.funnelT?s.funnelT[E]:0,s.funnelRadialX?s.funnelRadialX[E]:0,s.funnelRadialZ?s.funnelRadialZ[E]:0,(s.randomSpeed?s.randomSpeed[E]:1)*.35+.85,d,i.pattern,u);else if(t===2)Un(E,a[S],a[P],a[R],(s.randomSpeed?s.randomSpeed[E]:1)*.35+.85,d,Ee,u);else if(t===3)Gn(E,a[S],a[P],a[R],(s.randomSpeed?s.randomSpeed[E]:1)*.35+.85,d,i.pattern,u);else if(t===4)jn(E,a[S],a[P],a[R],(s.randomSpeed?s.randomSpeed[E]:1)*.35+.85,d,i.pattern,u);else{const V=(s.randomSpeed?s.randomSpeed[E]:1)*T,L=n||a;Wn(L[S],L[P],L[R],s.randomDir?s.randomDir[S]:0,s.randomDir?s.randomDir[P]:0,s.randomDir?s.randomDir[R]:0,V,f,h,I,d,u)}y[S]=u.x,y[P]=u.y,y[R]=u.z}l=y}return{position:l?Array.from(l.slice(0,o)):[],home:a?Array.from(a.slice(0,o)):[],explosionOrigin:n?Array.from(n.slice(0,o)):[],funnelT:s.funnelT?Array.from(s.funnelT.slice(0,e)):[],activeStyle:s.activeStyle,funnelProfile:{height:i.pattern.funnelHeight||0,bottom:i.pattern.funnelBottom||0,tailRadius:Et(.05,i.pattern),waistRadius:Et(.5,i.pattern),crownRadius:Et(.95,i.pattern),fadeStart:i.pattern.funnelFadeStart||0,fadeEnd:i.pattern.funnelFadeEnd||0},rotation:r.particles?[r.particles.rotation.x,r.particles.rotation.y,r.particles.rotation.z]:[0,0,0],sourceGeneration:s.sourceGeneration,motionToken:s.motionToken,explosionActive:s.explosionStartTime>=0,elapsed:s.explosionStartTime>=0?r.clock.getElapsedTime()-s.explosionStartTime:-1,expDuration:i.activeExpansionDuration||i.expansionDuration,conDuration:i.activeContractionDuration||i.contractionDuration,randomized:s.randomized?{style:s.randomized.style,dirs:Array.from(s.randomized.dirs)}:{style:-1,dirs:[]}}},triggerExplosion:vt,get rippleCount(){let e=0;for(let a=3;a<Se.length;a+=4)Se[a]>0&&e++;return e},get ripples(){return Array.from(Se)},get charge(){return{active:M.charge.active,value:M.charge.value}},get cursor(){return{visible:me.visible,scale:me.scale}},get tapRing(){return{active:M.tapRing.active,count:M.tapRing.count}},emitTestRipple(e,a,n){an(e,a,n)},rippleProfile(e){return ln(e)}};xo();
