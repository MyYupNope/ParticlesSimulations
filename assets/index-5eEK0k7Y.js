import{V as Rn,C as fa,S as ha,O as ga,W as va,a as ze,B as Jt,b as Me,D as ft,c as en,A as Vt,P as tn,N as xa,d as ya,L as Pn,e as Ta,M as At,f as wa}from"./three-DsYxzsj3.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const t of l)if(t.type==="childList")for(const d of t.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const t={};return l.integrity&&(t.integrity=l.integrity),l.referrerPolicy&&(t.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?t.credentials="include":l.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(l){if(l.ep)return;l.ep=!0;const t=n(l);fetch(l.href,t)}})();const Ma=`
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
`,Aa=`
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
`,Sa=`
attribute float aLife;
varying float vLife;

void main() {
    vLife = aLife;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.5 + 3.0 * aLife);
}
`,Da=`
varying float vLife;

void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;
    float a = (1.0 - r) * vLife;
    vec3 c = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.95, 0.7), vLife);
    gl_FragColor = vec4(c, a);
}
`;let ct=null,Ot=null;function ba(){return!ct&&(window.AudioContext||window.webkitAudioContext)&&(ct=new(window.AudioContext||window.webkitAudioContext)),ct&&ct.state==="suspended"&&ct.resume(),ct}function ke(e){if(Ot)return Ot;const a=e.sampleRate*2,n=e.createBuffer(1,a,e.sampleRate),o=n.getChannelData(0);for(let l=0;l<a;l++)o[l]=Math.random()*2-1;return Ot=n,n}function Ea(e,a){const n=ba();if(!n)return;const o=typeof e=="object"&&e!==null?e:{soundDuration:e||a},l=o.motionStyle!=null?o.motionStyle:typeof state<"u"&&state&&state.motionStyle!=null?state.motionStyle:0,t=n.currentTime,d=n.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(.6,t+.02),d.connect(n.destination);const p=o.soundDuration||a||1.5,f=o.soundPitch||140,D=o.soundType||"sine";if(l===1){const P=n.createBufferSource();P.buffer=ke(n),P.loop=!0;const R=n.createBiquadFilter();R.type="bandpass",R.frequency.setValueAtTime(60,t),R.frequency.linearRampToValueAtTime(180,t+3.5),R.frequency.exponentialRampToValueAtTime(580,t+6),R.frequency.linearRampToValueAtTime(320,t+8),R.frequency.linearRampToValueAtTime(220,t+11.5),R.frequency.exponentialRampToValueAtTime(45,t+15),R.Q.value=2.8;const S=n.createGain();S.gain.setValueAtTime(1e-4,t),S.gain.exponentialRampToValueAtTime(.18,t+3),S.gain.linearRampToValueAtTime(.38,t+6),S.gain.linearRampToValueAtTime(.24,t+11.5),S.gain.exponentialRampToValueAtTime(1e-4,t+15),P.connect(R),R.connect(S),S.connect(d),P.start(t),P.stop(t+15+.1),setTimeout(()=>{try{P.disconnect(),R.disconnect(),S.disconnect(),d.disconnect()}catch{}},(15+.2)*1e3);return}if(l===2){const P=o&&o.pattern||{},R=P.blowDir!=null?P.blowDir:1,S=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;if(S){const q=R>0?1:-1;S.pan.setValueAtTime(-.4*q,t),S.pan.linearRampToValueAtTime(.65*q,t+6),S.pan.linearRampToValueAtTime(0,t+10.5),S.connect(d)}const W=S||d,z=n.createBufferSource();z.buffer=ke(n),z.loop=!0;const T=n.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(160,t),T.frequency.linearRampToValueAtTime(260,t+2.5),T.frequency.exponentialRampToValueAtTime(740,t+5.5),T.frequency.linearRampToValueAtTime(320,t+9.8),T.frequency.exponentialRampToValueAtTime(60,t+12),T.Q.value=1.3;const H=n.createGain();H.gain.setValueAtTime(1e-4,t),H.gain.exponentialRampToValueAtTime(.12,t+1.2),H.gain.linearRampToValueAtTime(.15,t+2.5),H.gain.linearRampToValueAtTime(.38,t+5.5),H.gain.linearRampToValueAtTime(.1,t+9.8),H.gain.exponentialRampToValueAtTime(1e-4,t+12);const y=n.createOscillator();y.type="sine",y.frequency.setValueAtTime(8.5,t),y.frequency.linearRampToValueAtTime(14,t+5.5),y.frequency.linearRampToValueAtTime(4,t+12);const A=n.createGain();A.gain.setValueAtTime(.04,t),A.gain.linearRampToValueAtTime(.1,t+5.5),A.gain.linearRampToValueAtTime(0,t+9.8),y.connect(A),A.connect(H.gain),z.connect(T),T.connect(H),H.connect(W),z.start(t),z.stop(t+12+.1),y.start(t),y.stop(t+12+.1);const m=n.createOscillator();m.type="sine",m.frequency.setValueAtTime(587.33,t+9.8),m.frequency.exponentialRampToValueAtTime(440,t+12);const B=n.createGain();B.gain.setValueAtTime(1e-4,t+9.8),B.gain.exponentialRampToValueAtTime(.06,t+10.3),B.gain.exponentialRampToValueAtTime(1e-4,t+12),m.connect(B),B.connect(W),m.start(t+9.8),m.stop(t+12+.1),setTimeout(()=>{try{z.disconnect(),T.disconnect(),H.disconnect(),y.disconnect(),A.disconnect(),m.disconnect(),B.disconnect(),S&&S.disconnect(),d.disconnect()}catch{}},(12+.2)*1e3);return}if(l===3){const P=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;P&&(P.pan.setValueAtTime(-.75,t),P.pan.linearRampToValueAtTime(.75,t+7.5),P.connect(d));const R=P||d,S=n.createOscillator();S.type="sine",S.frequency.setValueAtTime(32,t),S.frequency.linearRampToValueAtTime(48,t+2.5),S.frequency.linearRampToValueAtTime(58,t+4.2),S.frequency.linearRampToValueAtTime(36,t+5.8),S.frequency.exponentialRampToValueAtTime(20,t+7.5);const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.24,t+2),W.gain.linearRampToValueAtTime(.48,t+4.2),W.gain.linearRampToValueAtTime(.18,t+5.8),W.gain.exponentialRampToValueAtTime(1e-4,t+7.5),S.connect(W),W.connect(R),S.start(t),S.stop(t+7.5+.1);const z=n.createBufferSource();z.buffer=ke(n),z.loop=!0;const T=n.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(140,t),T.frequency.exponentialRampToValueAtTime(420,t+2.2),T.frequency.exponentialRampToValueAtTime(1250,t+4.2),T.frequency.linearRampToValueAtTime(550,t+5.6),T.frequency.exponentialRampToValueAtTime(75,t+7.5),T.Q.value=1.1;const H=n.createGain();H.gain.setValueAtTime(1e-4,t),H.gain.exponentialRampToValueAtTime(.18,t+1.8),H.gain.linearRampToValueAtTime(.52,t+4.2),H.gain.linearRampToValueAtTime(.22,t+5.6),H.gain.exponentialRampToValueAtTime(1e-4,t+7.5),z.connect(T),T.connect(H),H.connect(R),z.start(t),z.stop(t+7.5+.1);const y=n.createBufferSource();y.buffer=ke(n),y.loop=!0;const A=n.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(1400,t),A.frequency.exponentialRampToValueAtTime(2400,t+3.8),A.frequency.exponentialRampToValueAtTime(3200,t+4.6),A.frequency.linearRampToValueAtTime(1800,t+6),A.frequency.exponentialRampToValueAtTime(600,t+7.5),A.Q.value=1.4;const m=n.createGain();m.gain.setValueAtTime(1e-4,t),m.gain.exponentialRampToValueAtTime(.04,t+2.5),m.gain.linearRampToValueAtTime(.38,t+4.4),m.gain.linearRampToValueAtTime(.26,t+5.4),m.gain.exponentialRampToValueAtTime(1e-4,t+7.5),y.connect(A),A.connect(m),m.connect(R),y.start(t),y.stop(t+7.5+.1);const B=n.createBufferSource();B.buffer=ke(n),B.loop=!0;const q=n.createBiquadFilter();q.type="bandpass",q.frequency.setValueAtTime(700,t+4.5),q.frequency.exponentialRampToValueAtTime(280,t+6.2),q.frequency.exponentialRampToValueAtTime(90,t+7.5),q.Q.value=1.8;const F=n.createGain();F.gain.setValueAtTime(1e-4,t),F.gain.setValueAtTime(1e-4,t+4.5),F.gain.linearRampToValueAtTime(.18,t+5.5),F.gain.exponentialRampToValueAtTime(1e-4,t+7.5),B.connect(q),q.connect(F),F.connect(R),B.start(t+4.5),B.stop(t+7.5+.1),setTimeout(()=>{try{S.disconnect(),W.disconnect(),z.disconnect(),T.disconnect(),H.disconnect(),y.disconnect(),A.disconnect(),m.disconnect(),B.disconnect(),q.disconnect(),F.disconnect(),P&&P.disconnect(),d.disconnect()}catch{}},(7.5+.2)*1e3);return}if(l===4){const P=n.createOscillator();P.type="sine",P.frequency.setValueAtTime(42,t),P.frequency.exponentialRampToValueAtTime(64,t+2.6),P.frequency.linearRampToValueAtTime(54,t+9.2),P.frequency.exponentialRampToValueAtTime(44,t+11.8),P.frequency.exponentialRampToValueAtTime(30,t+14);const R=n.createGain();R.gain.setValueAtTime(1e-4,t),R.gain.exponentialRampToValueAtTime(.28,t+2.6),R.gain.linearRampToValueAtTime(.24,t+9.2),R.gain.linearRampToValueAtTime(.12,t+11.8),R.gain.exponentialRampToValueAtTime(1e-4,t+14);const S=n.createOscillator();S.type="sine",S.frequency.value=1.05;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.linearRampToValueAtTime(.06,t+2.6),W.gain.linearRampToValueAtTime(.05,t+9.2),W.gain.linearRampToValueAtTime(0,t+11.8),S.connect(W),W.connect(R.gain),P.connect(R),R.connect(d),P.start(t),P.stop(t+14+.1),S.start(t),S.stop(t+14+.1);const z=n.createBufferSource();z.buffer=ke(n),z.loop=!0;const T=n.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(110,t),T.frequency.exponentialRampToValueAtTime(340,t+2.6),T.frequency.linearRampToValueAtTime(420,t+6),T.frequency.linearRampToValueAtTime(280,t+9.2),T.frequency.exponentialRampToValueAtTime(95,t+14),T.Q.value=1.8;const H=n.createGain();H.gain.setValueAtTime(1e-4,t),H.gain.exponentialRampToValueAtTime(.24,t+2.6),H.gain.linearRampToValueAtTime(.26,t+6.2),H.gain.linearRampToValueAtTime(.16,t+9.2),H.gain.exponentialRampToValueAtTime(1e-4,t+14),z.connect(T),T.connect(H),H.connect(d),z.start(t),z.stop(t+14+.1);const y=n.createBufferSource();y.buffer=ke(n),y.loop=!0;const A=n.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(750,t),A.frequency.exponentialRampToValueAtTime(1350,t+5.8),A.frequency.linearRampToValueAtTime(980,t+9.2),A.frequency.exponentialRampToValueAtTime(420,t+14),A.Q.value=2.4;const m=n.createGain();m.gain.setValueAtTime(1e-4,t),m.gain.exponentialRampToValueAtTime(.09,t+2.6),m.gain.linearRampToValueAtTime(.13,t+6),m.gain.linearRampToValueAtTime(.06,t+10.5),m.gain.exponentialRampToValueAtTime(1e-4,t+14),y.connect(A),A.connect(m),m.connect(d),y.start(t),y.stop(t+14+.1);const B=t+11.8,q=n.createOscillator();q.type="triangle",q.frequency.setValueAtTime(587.33,B),q.frequency.exponentialRampToValueAtTime(440,B+1.5);const F=n.createGain();F.gain.setValueAtTime(1e-4,B),F.gain.exponentialRampToValueAtTime(.1,B+.08),F.gain.exponentialRampToValueAtTime(1e-4,t+14),q.connect(F),F.connect(d),q.start(B),q.stop(t+14+.1),setTimeout(()=>{try{P.disconnect(),R.disconnect(),S.disconnect(),W.disconnect(),z.disconnect(),T.disconnect(),H.disconnect(),y.disconnect(),A.disconnect(),m.disconnect(),q.disconnect(),F.disconnect(),d.disconnect()}catch{}},(14+.2)*1e3);return}if(l===5){const P=o&&o.pattern||{},R=P.flockLaunchDir!=null&&P.flockLaunchDir<0?-1:1,S=P.flockSwirlDir!=null&&P.flockSwirlDir<0?-1:1,W=P.flockStrike1T!=null?P.flockStrike1T:3.8,z=P.flockStrike2T!=null?P.flockStrike2T:7.2,T=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;T&&(T.pan.setValueAtTime(-.55*R,t),T.pan.linearRampToValueAtTime(.65*R,t+3.2),T.pan.linearRampToValueAtTime(-.6*R*S,t+6.5),T.pan.linearRampToValueAtTime(.5*R,t+9.5),T.pan.linearRampToValueAtTime(0,t+12.5),T.connect(d));const H=T||d,y=n.createBufferSource();y.buffer=ke(n),y.loop=!0;const A=n.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(190,t),A.frequency.linearRampToValueAtTime(480,t+2.2),A.frequency.linearRampToValueAtTime(620,t+5.2),A.frequency.linearRampToValueAtTime(420,t+9.2),A.frequency.linearRampToValueAtTime(220,t+12),A.frequency.exponentialRampToValueAtTime(75,t+14),A.Q.value=1.25;const m=n.createGain();m.gain.setValueAtTime(1e-4,t),m.gain.exponentialRampToValueAtTime(.22,t+1.8),m.gain.linearRampToValueAtTime(.3,t+5),m.gain.linearRampToValueAtTime(.24,t+9.5),m.gain.linearRampToValueAtTime(.1,t+12),m.gain.exponentialRampToValueAtTime(1e-4,t+14);const B=n.createOscillator();B.type="sine",B.frequency.setValueAtTime(7.5,t),B.frequency.linearRampToValueAtTime(10.5,t+5),B.frequency.linearRampToValueAtTime(5,t+12);const q=n.createGain();q.gain.setValueAtTime(.05,t),q.gain.linearRampToValueAtTime(.09,t+5),q.gain.linearRampToValueAtTime(.01,t+12),B.connect(q),q.connect(m.gain),y.connect(A),A.connect(m),m.connect(H),y.start(t),y.stop(t+14+.1),B.start(t),B.stop(t+14+.1);const F=n.createBufferSource();F.buffer=ke(n),F.loop=!0;const j=n.createBiquadFilter();j.type="bandpass",j.frequency.setValueAtTime(1350,t),j.frequency.linearRampToValueAtTime(2200,t+4.5),j.frequency.linearRampToValueAtTime(1600,t+9.5),j.frequency.exponentialRampToValueAtTime(600,t+14),j.Q.value=1.8;const Z=n.createGain();Z.gain.setValueAtTime(1e-4,t),Z.gain.exponentialRampToValueAtTime(.07,t+2),Z.gain.linearRampToValueAtTime(.11,t+5),Z.gain.linearRampToValueAtTime(.04,t+11.5),Z.gain.exponentialRampToValueAtTime(1e-4,t+14),F.connect(j),j.connect(Z),Z.connect(H),F.start(t),F.stop(t+14+.1);const w=[];[W,z].forEach(V=>{const U=t+Math.max(.2,V-.15),O=.75,ue=n.createBufferSource();ue.buffer=ke(n),ue.loop=!0;const ee=n.createBiquadFilter();ee.type="bandpass",ee.frequency.setValueAtTime(1800,U),ee.frequency.exponentialRampToValueAtTime(340,U+O),ee.Q.value=2;const ne=n.createGain();ne.gain.setValueAtTime(1e-4,U),ne.gain.exponentialRampToValueAtTime(.24,U+.18),ne.gain.exponentialRampToValueAtTime(1e-4,U+O),ue.connect(ee),ee.connect(ne),ne.connect(H),ue.start(U),ue.stop(U+O+.05),w.push(ue,ee,ne)}),setTimeout(()=>{try{y.disconnect(),A.disconnect(),m.disconnect(),B.disconnect(),q.disconnect(),F.disconnect(),j.disconnect(),Z.disconnect(),w.forEach(V=>V.disconnect()),T&&T.disconnect(),d.disconnect()}catch{}},(14+.2)*1e3);return}const g=Math.max(1.8,p),u=n.createBufferSource();u.buffer=ke(n);const c=n.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1200,t),c.frequency.exponentialRampToValueAtTime(180,t+.25),c.Q.value=1.2;const v=n.createGain();v.gain.setValueAtTime(.75,t),v.gain.exponentialRampToValueAtTime(.001,t+.35),u.connect(c),c.connect(v),v.connect(d),u.start(t),u.stop(t+.4);const M=n.createBufferSource();M.buffer=ke(n),M.loop=!0;const E=n.createBiquadFilter();E.type="lowpass",E.frequency.setValueAtTime(450,t),E.frequency.exponentialRampToValueAtTime(65,t+g);const b=n.createGain();b.gain.setValueAtTime(.65,t),b.gain.exponentialRampToValueAtTime(1e-4,t+g),M.connect(E),E.connect(b),b.connect(d),M.start(t),M.stop(t+g+.05);const I=n.createOscillator();I.type=D||"sine",I.frequency.setValueAtTime(Math.max(f,120),t),I.frequency.exponentialRampToValueAtTime(26,t+Math.min(1.2,g));const k=n.createGain();k.gain.setValueAtTime(.7,t),k.gain.exponentialRampToValueAtTime(.001,t+g),I.connect(k),k.connect(d),I.start(t),I.stop(t+g+.05),setTimeout(()=>{try{u.disconnect(),c.disconnect(),v.disconnect(),M.disconnect(),E.disconnect(),b.disconnect(),I.disconnect(),k.disconnect(),d.disconnect()}catch{}},(g+.1)*1e3)}function Pt(e,a){a.funnelBottom,a.funnelHeight;const n=a.funnelWaistT!=null?a.funnelWaistT:a.funnelWaistU||.42,o=a.funnelTailRadius!=null?a.funnelTailRadius:.8,l=a.funnelWaistRadius!=null?a.funnelWaistRadius:3.5,t=a.funnelCrownRadius!=null?a.funnelCrownRadius:22,d=a.funnelCrownExp||1.4;if(e<=n){const p=e/Math.max(.01,n);return o+(l-o)*(p*p)}else{const p=(e-n)/Math.max(.01,1-n);return l+(t-l)*Math.pow(p,d)}}const Cn=.06081006264583979;function _n(e,a,n,o,l,t,d,p,f,D,g){const u=Pt(l,D),c=Math.atan2(d,t),v=Math.sqrt(a*a+o*o),M=3.5,E=D.vortexDuration||4.5,b=D.equilibriumDuration||3.5,I=3.5,k=14+.55*v,L=D.funnelBottom||-22,P=D.funnelHeight||46,R=.12*Math.sin(3*c-4.2*f+2.5*l),S=.08*Math.cos(5*c+6*f-3.8*l),W=.06*Math.sin(f*7.5+e*.03),z=1+R+S+W,T=(4+15/(v+4.5))*p,H=((D.spinSpeed||5.2)*2.8+4.5*(1-l))*p;if(f<M){const y=f/M,A=y*y*y*(y*(y*6-15)+10),m=(1-A)*v+A*k,B=c+T*(.6*f+.2*(f*f/M)),q=Math.cos(B)*m,F=(1-A)*n+A*(L+.022*m*m+3*(l-.5)),j=Math.sin(B)*m;return g?(g.x=q,g.y=F,g.z=j,g):{x:q,y:F,z:j}}else if(f<M+E){const y=f-M,A=y/E,m=A*A*(3-2*A),B=c+T*(.8*M),q=y+.6*E/Math.PI*(1-Math.cos(Math.PI*y/E)),F=B+H*1.25*q,j=(1-m)*k+m*(u*z),Z=2.8*Math.sin(1.8*f+2.2*l)*l*m,w=2.4*Math.cos(1.5*f+1.8*l)*l*m,V=Z+Math.cos(F)*j,U=(1-m)*(L+.022*k*k)+m*(L+P*l)+5.5*Math.sin(A*Math.PI)*l,O=w+Math.sin(F)*j;return g?(g.x=V,g.y=U,g.z=O,g):{x:V,y:U,z:O}}else if(f<M+E+b){const y=f-(M+E),A=y/b,m=1+.75*Math.sin(Math.PI*A)+.35*A,B=c+T*(.8*M),q=E+1.2*E/Math.PI,F=B+H*1.25*q,j=y-.2/2.4*(Math.cos(2.4*y)-1),Z=F+H*1.1*j,w=u*z*m,V=2.8*Math.sin(1.8*(M+E)+2.2*l)*l*(1-.4*A),U=2.4*Math.cos(1.5*(M+E)+1.8*l)*l*(1-.4*A),O=V+Math.cos(Z)*w,ue=L+P*l+(1-A)*2*l,ee=U+Math.sin(Z)*w;return g?(g.x=O,g.y=ue,g.z=ee,g):{x:O,y:ue,z:ee}}else{const y=f-(M+E+b),A=Math.min(1,y/I),m=c+T*(.8*M),B=E+1.2*E/Math.PI,q=m+H*1.25*B,F=b-.2/2.4*(Math.cos(2.4*b)-1),j=q+H*1.1*F,Z=.85*y-.275*(y*y/I),w=j+H*1.1*Z,V=u*z*(1-A)+k*A,U=(L+P*l)*(1-A)+(L+.022*k*k+3*(l-.5))*A,O=Math.cos(w)*V,ue=U,ee=Math.sin(w)*V,ne=.35*A+.65*Math.pow(A,2.2),ae=(1-ne)*O+ne*a,C=(1-ne)*ue+ne*n,Y=(1-ne)*ee+ne*o;return g?(g.x=ae,g.y=C,g.z=Y,g):{x:ae,y:C,z:Y}}}function Kn(e,a,n,o,l,t,d,p){const f=d||{},D=f.blowDir!=null?f.blowDir:1,g=f.intensity!=null?f.intensity:1,u=f.turbAmp!=null?f.turbAmp:.85+.45*g,c=f.billowFreq!=null?f.billowFreq:.22;f.windTilt!=null&&f.windTilt;const v=2.5,M=4.5,E=2.8,b=2.2,I=e*37.119%100/100,k=e*61.19%100/100,L=e*83.11%100/100,P=e*53.17%100/100,R=t*l;let S=Math.min(1,t/.6);S=S*S*(3-2*S);const W=Math.pow(Math.max(0,(n+12)/24),1.3),z=2.2*Math.sin(2.8*R-.12*a+I*1.5)+.8*Math.sin(5.5*R+k*3.14159),T=W*z*D*g*S,H=Math.abs(Math.sin(8.5*R+P*6.28))*.45*W*g*S,y=Math.sin(1.8*R+I*6.28)*1.5*W*g*S;let A=a+T,m=n+H,B=o+y;if(t>v){const Z=t-v,V=(D>0?a+45:45-a)*.008+k*.35+L*.15,U=Math.max(0,Z-V);let O=Math.min(1,U/1.2);O=O*O*(3-2*O);const ue=M+E,ee=Math.min(1,U/ue),ne=ee*(2-ee),ae=Math.sin(Math.min(Math.PI,ee*Math.PI));if(O>0){const C=I,_=(3.2+L*1.8)*R+k*6.28;let K=0,te=0,X=0;if(C<.45){const Q=.7+.6*L+.3*Math.sin(.15*a+I*6.28),N=(30+10*k)*g*Q;K=D*(N*ne);const $=(4+4.5*k)*Math.sin(c*(a+D*K*.35)-2.8*R+I*6.28),ge=(1.5+1.2*P)*Math.sin(.35*a-4.2*R+L*6.28),ve=(6+8*L)*ae;te=Math.max(0,ve+($+ge)*ae*u);const Fe=(4+4.5*P)*Math.cos(c*(a+D*K*.3)-2.4*R+k*6.28),be=1.6*Math.sin(6.5*R+I*6.28);X=(Fe+be)*ae*u}else if(C<.82){const Q=.8+.4*P,N=(22+7*L)*g*Q,$=Math.sin(_)*(2+1*I)*(1-ee*.6);K=D*(N*ne+$);const ge=Math.abs(Math.cos(_))*(4.5+3*P)*ae,ve=Math.abs(Math.sin(3*R+k*6.28))*1.5*ae*u;te=ge+ve,X=Math.sin(_*.75+I*6.28)*(3.5+2*k)*ae*u}else{const Q=(18+5*k)*g;K=D*(Q*ne),te=Math.abs(Math.sin(_*1.5))*(1.8+1*L)*(1-ee*.6),X=Math.sin(_*.5)*(2+.8*P)*(1-ee*.6)}A=A+K*O,m=m+te*O,B=B+X*O}}m=Math.max(n,m);let q=A,F=m,j=B;if(t>=v+M+E){const Z=t-(v+M+E),w=k*.2;let V=Math.max(0,Math.min(1,(Z-w)/(b-w)));const U=V*V*V*(V*(V*6-15)+10);q=A+(a-A)*U,F=m+(n-m)*U,j=B+(o-B)*U}return F=Math.max(n,F),p?(p.x=q,p.y=F,p.z=j,p):{x:q,y:F,z:j}}function Nn(e,a,n,o,l,t,d,p,f,D,g,u){const c=f!=null&&f>0?f:3,v=(1-Cn)*.82+.18,M=(2.8*Cn*.82+.18)/Math.max(.1,p),E=v+M*c*.78;let b;if(g<p){const P=g/p;b=((1-Math.exp(-2.8*P))*.82+.18*P)*d}else if(g<p+c){const P=g-p,R=P/Math.max(.01,c);b=(v+M*P*(1-.22*R))*d}else{const P=Math.min(1,Math.max(0,(g-(p+c))/Math.max(.1,D))),R=Math.max(0,1-Math.pow(P,2.4));b=E*R*d}const I=e+o*b,k=a+l*b,L=n+t*b;return u?(u.x=I,u.y=k,u.z=L,u):{x:I,y:k,z:L}}function Qn(e,a,n,o,l,t,d,p){const D=Math.min(1,Math.max(0,t/7.5)),g=-48+96*D,u=a+.25*n-g,c=9.2,v=Math.exp(-(u*u)/(2*c*c)),M=Math.sin(Math.PI*D),E=v*(.35+.65*M),b=Math.PI*u/(2*c),I=Math.cos(b),k=Math.sin(b),L=16,P=.5+.5*Math.tanh(n/8),R=L*(I-.3*Math.sin(2*b)),S=5*P*Math.max(0,I),W=-3.5*P*Math.max(0,k),z=E*(R+S),T=E*(L*.14*k+W),H=-E*(L*.06)*k,y=a+H,A=n+T,m=o+z;return p?(p.x=y,p.y=A,p.z=m,p):{x:y,y:A,z:m}}function pn(e,a,n,o,l,t,d,p){const c=e*37.119%100/100,v=e*61.19%100/100,M=e*83.11%100/100,E=d&&d.knotScale>0?d.knotScale:14.5,b=E*.92,k=E*.44*(.86+.28*Math.sqrt(M)),L=c*6.283185307179586,P=v*6.283185307179586,R=Math.sqrt(a*a+n*n),S=Math.max(0,Math.min(1,R/Math.max(1,E*1.4))),W=2.35*l;let z;if(t<2.6)z=W*(.4*t+.3*(t*t/2.6));else if(t<2.6+6.6){const J=t-2.6;z=W*(.7*2.6+J)}else if(t<2.6+6.6+2.6){const J=t-9.2;z=W*(.7*2.6+6.6+J-.325*(J*J/2.6))}else{const J=t-11.799999999999999;z=W*(.7*2.6+6.6+.675*2.6+.35*J)}const T=P+z,H=T-.24*Math.sin(T),y=.5*l,A=L+y*t,m=Math.max(0,Math.min(1,t/2.6)),B=m*m*m*(m*(m*6-15)+10),q=Math.max(0,Math.min(1,(t-2.6)/6.6)),F=Math.sin(3.14159265*q),j=Math.max(0,Math.min(1,(t-(2.6+6.6))/2.6)),Z=j*j*(3-2*j),w=1+.08*Math.sin(2.1*(t-2.6))*F,V=b*w*(1+.16*Z),U=k*(1-.45*Z),O=(.11*Math.sin(3*A-2.4*t)+.08*Math.sin(2*H)+.05*Math.cos(5*A+3.2*t-H))*F,ue=.1*Math.cos(3*A-2.2*t+.6)*F,ee=U*(1+O),ne=V+ee*Math.cos(H),ae=ne*Math.cos(A),C=ne*Math.sin(A),Y=ee*Math.sin(H)+E*ue,K=B*(1-Z)*(.64+.12*Math.sin(.95*t)),te=Math.cos(K),X=Math.sin(K),Q=Math.max(0,Math.min(1,(t-2.6)/(6.6+2.6))),$=6.283185307179586*(Q*Q*Q*(Q*(Q*6-15)+10)),ge=Math.cos($),ve=Math.sin($),Fe=ae,be=C*te-Y*X,ie=C*X+Y*te,me=Fe*ge-be*ve,le=Fe*ve+be*ge,se=ie;let ye,ce,de;if(t<2.6){const J=.85*l*Math.sin(3.14159265*B),pe=Math.cos(J),re=Math.sin(J),fe=a*pe-n*re,Te=a*re+n*pe,we=o+.14*E*Math.sin(3.14159265*B)*(.5-S);ye=fe+(me-fe)*B,ce=Te+(le-Te)*B,de=we+(se-we)*B}else if(t<2.6+6.6+2.6)ye=me,ce=le,de=se;else{const J=t-11.799999999999999,pe=(.5+.5*Math.sin(L))*.22,re=Math.max(0,Math.min(1,(J-pe)/(2.2-pe))),fe=re*re*re*(re*(re*6-15)+10);ye=me+(a-me)*fe,ce=le+(n-le)*fe,de=se+(o-se)*fe}return p?(p.x=ye,p.y=ce,p.z=de,p):{x:ye,y:ce,z:de}}const Ce=28,He=18,Ke=16,$e=Ce*He*Ke,nn=-48,Ra=48,an=-28,Pa=28,on=-24,Ca=24,Fn=(Ce-1)/(Ra-nn),Ln=(He-1)/(Pa-an),Vn=(Ke-1)/(Ca-on);function Fa(){return{capacity:0,count:0,initializedToken:-1,pos:null,freePos:null,vel:null,launchDelay:null,landDelay:null,speedScale:null,cohortBias:null,simElapsed:0,centroidX:0,centroidY:2,centroidZ:0,strike1Fired:!1,strike2Fired:!1,gMassA:new Float32Array($e),gVxA:new Float32Array($e),gVyA:new Float32Array($e),gVzA:new Float32Array($e),gMassB:new Float32Array($e),gVxB:new Float32Array($e),gVyB:new Float32Array($e),gVzB:new Float32Array($e),predatorStrike:{active:!1,x:0,y:0,z:0}}}function $n(e,a,n,o,l,t){if(!e||!a||o<=0)return;e.capacity<o&&(e.pos=new Float32Array(o*3),e.freePos=new Float32Array(o*3),e.vel=new Float32Array(o*3),e.launchDelay=new Float32Array(o),e.landDelay=new Float32Array(o),e.speedScale=new Float32Array(o),e.cohortBias=new Float32Array(o),e.capacity=o),e.count=o,e.initializedToken=t,e.simElapsed=0,e.strike1Fired=!1,e.strike2Fired=!1,e.predatorStrike.active=!1;const d=l||{},p=d.flockLaunchDir!=null?d.flockLaunchDir:1,f=n||a;let D=0,g=0,u=0;for(let v=0;v<o;v++){const M=v*3,E=M+1,b=M+2,I=f[M],k=f[E],L=f[b],P=a[M],R=a[E];e.pos[M]=I,e.pos[E]=k,e.pos[b]=L,e.freePos[M]=I,e.freePos[E]=k,e.freePos[b]=L,e.vel[M]=0,e.vel[E]=0,e.vel[b]=0,D+=I,g+=k,u+=L;const S=(v*.61803398875%1+1)%1,W=(v*.75487766625%1+1)%1,z=p>0?P+42:42-P,T=Math.max(0,Math.min(1,z/84)),H=.08*Math.sin(R*.25+P*.08);e.launchDelay[v]=Math.max(0,Math.min(1.35,T*.95+H+S*.22)),e.landDelay[v]=(1-T)*.35+W*.25,e.speedScale[v]=.9+S*.22,e.cohortBias[v]=Math.sin(P*.14+R*.18)}const c=1/o;e.centroidX=D*c,e.centroidY=g*c,e.centroidZ=u*c}function Yt(e,a,n,o,l,t,d,p,f){const D=Ce,g=Ce*He;for(let u=0;u<Ke;u++){const c=u>0?-g:0,v=u<Ke-1?g:0,M=u*g;for(let E=0;E<He;E++){const b=E>0?-D:0,I=E<He-1?D:0,k=M+E*D;for(let L=0;L<Ce;L++){const P=k+L;let R=P,S=P;f===0?(L>0&&(R=P-1),L<Ce-1&&(S=P+1)):f===1?(R=P+b,S=P+I):(R=P+c,S=P+v),l[P]=.25*e[R]+.5*e[P]+.25*e[S],t[P]=.25*a[R]+.5*a[P]+.25*a[S],d[P]=.25*n[R]+.5*n[P]+.25*n[S],p[P]=.25*o[R]+.5*o[P]+.25*o[S]}}}}function La(e,a,n,o,l){const t=e.count,d=e.pos,p=e.freePos,f=e.vel,D=e.launchDelay,g=e.landDelay,u=e.speedScale,c=e.cohortBias,v=l||{},M=v.flockLaunchDir!=null?v.flockLaunchDir:1,E=v.flockSwirlDir!=null?v.flockSwirlDir:1,b=v.flockStrike1T!=null?v.flockStrike1T:3.8,I=v.flockStrike2T!=null?v.flockStrike2T:7.2,k=v.flockDive1Angle!=null?v.flockDive1Angle:.45,L=v.flockDive2Angle!=null?v.flockDive2Angle:-.65,P=v.flockCruiseSpeed!=null?v.flockCruiseSpeed:18.5,R=e.gMassA,S=e.gVxA,W=e.gVyA,z=e.gVzA,T=e.gMassB,H=e.gVxB,y=e.gVyB,A=e.gVzB;R.fill(0),S.fill(0),W.fill(0),z.fill(0);const m=Ce,B=Ce*He;let q=0,F=0,j=0,Z=0;for(let ie=0;ie<t;ie++){if(o<=D[ie])continue;const me=ie*3,le=me+1,se=me+2,ye=d[me],ce=d[le],de=d[se];q+=ye,F+=ce,j+=de,Z++;let J=Math.floor((ye-nn)*Fn),pe=Math.floor((ce-an)*Ln),re=Math.floor((de-on)*Vn);J<0?J=0:J>=Ce&&(J=Ce-1),pe<0?pe=0:pe>=He&&(pe=He-1),re<0?re=0:re>=Ke&&(re=Ke-1);const fe=re*B+pe*m+J;R[fe]+=1,S[fe]+=f[me],W[fe]+=f[le],z[fe]+=f[se]}if(Z>0){const ie=1/Z;e.centroidX=q*ie,e.centroidY=F*ie,e.centroidZ=j*ie}Yt(R,S,W,z,T,H,y,A,0),Yt(T,H,y,A,R,S,W,z,1),Yt(R,S,W,z,T,H,y,A,2);const w=Math.max(0,Math.min(1,(o-9.5)/2.5)),V=w*w*(3-2*w),U=1-V,O=Math.sin(o*.55*E)*14,ue=3+Math.sin(o*.85+.7)*5.5,ee=Math.cos(o*.48*E)*8;let ne=!1,ae=0,C=0,Y=0,_=0,K=-1,te=0;const X=.65;let Q=-1,N=0;if(o>=b-.15&&o<=b+X?(Q=(o-(b-.15))/(X+.15),N=k,!e.strike1Fired&&o>=b&&(e.strike1Fired=!0,e.predatorStrike.active=!0,e.predatorStrike.x=e.centroidX,e.predatorStrike.y=e.centroidY,e.predatorStrike.z=e.centroidZ)):o>=I-.15&&o<=I+X&&(Q=(o-(I-.15))/(X+.15),N=L,!e.strike2Fired&&o>=I&&(e.strike2Fired=!0)),Q>=0&&w<.3){ne=!0;const ie=Math.cos(N);_=Math.sin(N)*.75,K=-.82,te=ie*.45;const le=Math.hypot(_,K,te)||1;_/=le,K/=le,te/=le;const se=(Q-.45)*44;ae=e.centroidX+_*se,C=e.centroidY+K*se,Y=e.centroidZ+te*se}const $=Math.max(2.5,t/1600),ge=1,ve=7.2*(1-.45*V),Fe=4.6,be=11.5;for(let ie=0;ie<t;ie++){const me=ie*3,le=me+1,se=me+2,ye=o-D[ie];if(ye<=0)continue;let ce=p[me],de=p[le],J=p[se],pe=f[me],re=f[le],fe=f[se];ye<.35&&pe===0&&re===0&&fe===0&&(pe=M*(6+3*c[ie]),re=9+2.5*u[ie],fe=3.5*c[ie]);let Te=Math.floor((ce-nn)*Fn),we=Math.floor((de-an)*Ln),qe=Math.floor((J-on)*Vn);Te<1?Te=1:Te>Ce-2&&(Te=Ce-2),we<1?we=1:we>He-2&&(we=He-2),qe<1?qe=1:qe>Ke-2&&(qe=Ke-2);const Ge=qe*B+we*m+Te,Qe=T[Ge];let Le=0,Ie=0,Ve=0;if(Qe>.01){const oe=1/Qe,xe=H[Ge]*oe,Ee=y[Ge]*oe,Ze=A[Ge]*oe;Le+=(xe-pe)*ve,Ie+=(Ee-re)*ve,Ve+=(Ze-fe)*ve;const Ue=T[Ge+1]-T[Ge-1],_e=T[Ge+m]-T[Ge-m],je=T[Ge+B]-T[Ge-B];if(Qe>$){const Re=Math.min(3,(Qe-$)/$);Le-=Ue*(be*Re/(Qe+1)),Ie-=_e*(be*Re/(Qe+1)),Ve-=je*(be*Re/(Qe+1))}else{const Re=Math.max(0,Te-2),at=Math.min(Ce-1,Te+2),ot=Math.max(0,we-2),it=Math.min(He-1,we+2),lt=Math.max(0,qe-2),pt=Math.min(Ke-1,qe+2),ma=T[qe*B+we*m+at]-T[qe*B+we*m+Re],da=T[qe*B+it*m+Te]-T[qe*B+ot*m+Te],pa=T[pt*B+we*m+Te]-T[lt*B+we*m+Te],Xt=Fe/(Qe+1.5);Le+=(Ue*.5+ma)*Xt,Ie+=(_e*.5+da)*Xt,Ve+=(je*.5+pa)*Xt}}if(U>.01){const oe=O-ce,xe=ue-de,Ee=ee-J;Le+=oe*(.42*U),Ie+=xe*(.55*U),Ve+=Ee*(.48*U);const Ze=ce-e.centroidX,Ue=J-e.centroidZ;Le+=(-Ue*E*.45+c[ie]*1.4)*U,Ve+=Ze*E*.45*U}const Ht=ce/38,Wt=(de-1.5)/20,Gt=J/18,Mn=Ht*Ht+Wt*Wt+Gt*Gt;if(Mn>.72){const oe=(Mn-.72)*18;Le-=Ht*oe,Ie-=Wt*oe,Ve-=Gt*oe}let jt=0;if(ne){const oe=ce-ae,xe=de-C,Ee=J-Y,Ze=oe*oe+xe*xe+Ee*Ee,Ue=11.5;if(Ze<Ue*Ue&&Ze>1e-4){const je=1-Math.sqrt(Ze)/Ue,Re=oe*_+xe*K+Ee*te;let at=oe-_*Re,ot=xe-K*Re,it=Ee-te*Re;const lt=Math.sqrt(at*at+ot*ot+it*it);lt>1e-4?(at/=lt,ot/=lt,it/=lt):(at=ie%2===0?1:-1,ot=.4,it=.3);const pt=95*je*je;Le+=at*pt,Ie+=ot*pt,Ve+=it*pt,jt=je*8}}if(V>.001){const oe=ce,xe=de-2,Ee=J;Le+=(-oe*3-Ee*E*1.8)*V,Ie+=-xe*3*V,Ve+=(-Ee*3+oe*E*1.8)*V}const An=Math.sqrt(Le*Le+Ie*Ie+Ve*Ve),Sn=48+jt*6;if(An>Sn){const oe=Sn/An;Le*=oe,Ie*=oe,Ve*=oe}pe+=Le*n,re+=Ie*n,fe+=Ve*n;const Dn=(P*u[ie]+jt)*(1-.58*V),bn=Math.max(2.5,Dn*.72*ge),En=Math.max(4,Dn*1.28),Ye=Math.sqrt(pe*pe+re*re+fe*fe);if(Ye>1e-4){let oe=Ye;Ye<bn?oe=Ye+(bn-Ye)*Math.min(1,n*6):Ye>En&&(oe=Ye+(En-Ye)*Math.min(1,n*8));const xe=oe/Ye;pe*=xe,re*=xe,fe*=xe}if(ce+=pe*n,de+=re*n,J+=fe*n,ye<.25){const oe=ye/.25,xe=oe*oe*(3-2*oe);ce=p[me]+(ce-p[me])*xe,de=p[le]+(de-p[le])*xe,J=p[se]+(J-p[se])*xe}if(p[me]=ce,p[le]=de,p[se]=J,o>=12){const oe=a[me],xe=a[le],Ee=a[se],Ze=o-12,Ue=g[ie],_e=Math.max(0,Math.min(1,(Ze-Ue)/(2-Ue))),je=_e*_e*_e*(_e*(_e*6-15)+10),Re=Math.max(0,1-2.6*n);pe*=Re,re*=Re,fe*=Re,ce=ce+(oe-ce)*je,de=de+(xe-de)*je,J=J+(Ee-J)*je}d[me]=ce,d[le]=de,d[se]=J,f[me]=pe,f[le]=re,f[se]=fe}}function Va(e,a,n,o,l,t){if(!e||!e.pos||!a||e.count<=0)return;e.predatorStrike.active=!1;const d=Math.max(0,Math.min(n>0?n:1/60,.05)),p=d>.025?2:1,f=d/p,D=Math.max(0,o-d);for(let g=0;g<p;g++){const u=Math.min(o,D+f*(g+1));La(e,a,f,u,l)}e.simElapsed=o}const wt=8,ka=40,za=2.2,Ba=.9;function Jn(e){const a=9+2.5*e,n=Math.min(ka,12+7*e);return{speed:a,maxRadius:n,lifetime:n/a,decay:2.2-.3*e,width:2+.75*e}}function qa(){return new Float32Array(wt*4)}function Ia(e,a,n,o,l){const t=a*4;e[t]=n,e[t+1]=o,e[t+2]=0,e[t+3]=l}function Ua(e,a){for(let n=0;n<e.length;n+=4){if(e[n+3]<=0)continue;e[n+2]+=a;const o=Jn(e[n+3]),l=e[n+2]*o.speed;(e[n+2]>o.lifetime||l>o.maxRadius)&&(e[n+3]=0)}}function kt(e){for(let a=3;a<e.length;a+=4)if(e[a]>0)return!0;return!1}function Ha(e,a){let n=0;for(let o=0;o<e.length;o+=4){const l=e[o+3];if(l<=0)continue;const t=e[o+2],d=9+2.5*l,p=2.2-.3*l,f=2+.75*l,D=n*5;a[D]=e[o],a[D+1]=e[o+1],a[D+2]=t*d,a[D+3]=1/f,a[D+4]=Math.exp(-p*t)*l,n++}return n}function Wa(e,a,n,o,l,t){let d=0,p=0,f=0;for(let D=0;D<l;D++){const g=D*5,u=e-o[g],c=a-o[g+1],v=Math.sqrt(u*u+c*c);if(v<1e-4)continue;const M=1-Math.abs(v-o[g+2])*o[g+3];if(M<=0)continue;const E=Math.sin(Math.PI*M)*o[g+4],b=E*za/v;d+=u*b,p+=c*b,f+=E*Ba}return t.x=d,t.y=p,t.z=f,t}const ea=75,fn=Math.tan(ea*Math.PI/360),h={initialZ:35,zoomMin:10,zoomMax:200,fitMargin:56,zoomSpeed:.8,zoomLerp:.08,rotationStep:.03,rotationAutoReturnLerp:.02,autoReturnGracePeriodMs:300,canvasWidth:800,canvasHeight:150,fontSize:44,pixelStep:2,pixelThreshold:120,targetWorldWidth:80,emojiOptions:["😀","😂","😍","🥰","😎","🤔","😭","😡","😱","🥳","👍","👎","👏","🙏","👌","💪","❤️","🔥","✨","🎉"],emojiRasterSize:320,emojiPixelStep:2,emojiFontSize:280,emojiDensityOverride:1,emojiJitterXY:.03,emojiJitterZ:.5,emojiDepthCue:.06,emojiPointSize:1.6,emojiMotionMix:.35,emojiDepthRange:6,imageRasterSize:320,imagePixelStep:2,imageAlphaThreshold:16,imageJitterXY:.03,imageJitterZ:.5,imageDepthCue:.06,imagePointSize:1.2,imageDepthRange:5,density:8,jitterXY:.08,jitterZ:2.5,explosionSpeedMin:.4,explosionSpeedRange:.8,heatDistance:2/3*35*Math.tan(ea*Math.PI/360),afterglowDuration:.2,mouseInfluence:6,rippleMoveSpeed:60,rippleEmitIntervalMs:90,rippleMoveAmpMin:.35,rippleMoveAmpMax:1.6,rippleMoveAmpDiv:300,rippleTapGraceMs:150,rippleChargeMs:1e3,rippleTapAmp:.8,rippleChargeAmp:4,chargeCancelPx:8,cursorChargeScale:3.4,springK:.12,springDamping:.82,tapCount:3,tapWindowMs:800,inputDebounceMs:150,pointSize:.5,pointSizeAttenuationScale:120,clearColor:131589,maxPixelRatio:2,themes:{ember:{hot:[1,.95,.75],warm:[1,.45,.05],cold:[.92,.18,.05]},arctic:{hot:[.92,.98,1],warm:[.18,.75,1],cold:[.05,.35,.88]},toxic:{hot:[.92,1,.4],warm:[.35,.95,.15],cold:[.06,.58,.22]},neon:{hot:[1,.92,.98],warm:[1,.08,.55],cold:[.35,.05,.88]},sakura:{hot:[1,.95,.96],warm:[1,.45,.65],cold:[.85,.18,.42]}},presets:{KINETIC:{description:"A 3D surf wave rolls through your message — luminous crest, deep blue troughs.",expansionDuration:3.75,contractionDuration:3.75,explosionMaxDistMultiplier:22,motionStyle:3,trailStrength:.7,emberBudget:0,soundPitch:45,soundDuration:7.5,soundType:"sine"},TORNADO:{description:"A four-phase vortex funnel — particles accrete, spiral upward, then dissolve.",expansionDuration:3.5,vortexDuration:4.5,equilibriumDuration:3.5,contractionDuration:3.5,explosionMaxDistMultiplier:26,motionStyle:1,spinSpeed:4.8,funnelHeight:46,funnelBottom:-22,funnelCrownRadius:22,funnelWaistRadius:4.5,funnelTailRadius:1.8,funnelWaistT:.38,funnelCrownT:.82,funnelFadeStart:.03,funnelFadeEnd:.3,trailStrength:.75,emberBudget:90,soundPitch:75,soundDuration:15,soundType:"sawtooth"},BREEZE:{description:"A gentle whisper breeze flexes and rustles the intact letters, then augments into a multi-tier leaf storm before floating softly home.",expansionDuration:2.5,contractionDuration:2.2,explosionMaxDistMultiplier:28,motionStyle:2,trailStrength:.6,emberBudget:0,soundPitch:95,soundDuration:12,soundType:"sine"},EXPLODE:{description:"A volumetric blast — particles burst outward, hang in the air, then rush home.",expansionDuration:1.2,driftDuration:3,contractionDuration:2,explosionMaxDistMultiplier:36,motionStyle:0,trailStrength:.3,emberBudget:140,soundPitch:110,soundDuration:6.2,soundType:"sine"},TORUS:{description:"Your message folds into a breathing poloidal vortex ring — particles roll inside-out through a luminous eye before crystallizing home.",expansionDuration:5.5,contractionDuration:2.2,explosionMaxDistMultiplier:30,motionStyle:4,trailStrength:.8,emberBudget:50,soundPitch:42,soundDuration:14,soundType:"sine"},MURMURATION:{description:"Your message lifts off as a living starling murmuration — sweeping turn-waves, falcon dive splits, a dusk roost spiral, and precision landing.",expansionDuration:2,contractionDuration:2,explosionMaxDistMultiplier:30,motionStyle:5,trailStrength:.72,emberBudget:60,soundPitch:70,soundDuration:14,soundType:"sine"},DEFAULT:{expansionDuration:1.2,driftDuration:3,contractionDuration:2,explosionMaxDistMultiplier:15,motionStyle:-1,spokes:12,spokeJitter:.03,spinSpeed:0,funnelHeight:0,funnelBottom:0,funnelCrownRadius:0,funnelWaistRadius:0,funnelTailRadius:0,funnelWaistT:0,funnelCrownT:0,funnelFadeStart:0,funnelFadeEnd:0,trailStrength:.25,soundPitch:140,soundDuration:1.5,soundType:"sine"}}};let Ne=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{Ne=e.matches});let Se=null;const Ga=384;let Ct=0,Pe=null,hn={w:80,h:80};const ja=`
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
uniform float uHasRipples;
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

// Style 4: Poloidal Vortex Ring — Iris fold, continuous inside-out poloidal turnover,
// Bernoulli throat speedup, coherent Kelvin waves, 360° turntable presentation, and
// azimuth-staggered crystallization home. Mirrors evaluateTorusParticle in physics-math.js.
vec3 evalTorusGPU(float i, vec3 home, float cd, float elapsed) {
    float t1 = 2.6;
    float t2 = 6.6;
    float t3 = 2.6;
    float t4 = 2.2;

    float p1h = mod(i * 37.119, 100.0) / 100.0;
    float p2h = mod(i * 61.19, 100.0) / 100.0;
    float p3h = mod(i * 83.11, 100.0) / 100.0;
    float p4h = mod(i * 53.17, 100.0) / 100.0;

    float scale = uKnotScale > 0.0 ? uKnotScale : 14.5;
    float R0 = scale * 0.92;
    float rBase = scale * 0.44;
    float rShell = rBase * (0.86 + 0.28 * sqrt(p3h));

    float theta0 = p1h * 6.283185307179586;
    float phi0 = p2h * 6.283185307179586;
    float rHome = length(home.xy);
    float normR = clamp(rHome / max(1.0, scale * 1.4), 0.0, 1.0);

    float omegaPhi = 2.35 * cd;
    float intPhi = 0.0;
    if (elapsed < t1) {
        intPhi = omegaPhi * (0.40 * elapsed + 0.30 * (elapsed * elapsed / t1));
    } else if (elapsed < t1 + t2) {
        float tau2 = elapsed - t1;
        intPhi = omegaPhi * (0.70 * t1 + tau2);
    } else if (elapsed < t1 + t2 + t3) {
        float tau3 = elapsed - (t1 + t2);
        intPhi = omegaPhi * (0.70 * t1 + t2 + tau3 - 0.325 * (tau3 * tau3 / t3));
    } else {
        float tau4 = elapsed - (t1 + t2 + t3);
        intPhi = omegaPhi * (0.70 * t1 + t2 + 0.675 * t3 + 0.35 * tau4);
    }

    float phi = phi0 + intPhi;
    float phiEff = phi - 0.24 * sin(phi);

    float omegaTheta = 0.50 * cd;
    float theta = theta0 + omegaTheta * elapsed;

    float p1 = clamp(elapsed / t1, 0.0, 1.0);
    float e1 = p1 * p1 * p1 * (p1 * (p1 * 6.0 - 15.0) + 10.0);

    float u2 = clamp((elapsed - t1) / t2, 0.0, 1.0);
    float kelvinEnv = sin(3.14159265 * u2);

    float p3 = clamp((elapsed - (t1 + t2)) / t3, 0.0, 1.0);
    float e3 = p3 * p3 * (3.0 - 2.0 * p3);

    float breath = 1.0 + 0.08 * sin(2.1 * (elapsed - t1)) * kelvinEnv;
    float R = R0 * breath * (1.0 + 0.16 * e3);
    float rTube = rShell * (1.0 - 0.45 * e3);

    float kelvinR = (0.11 * sin(3.0 * theta - 2.4 * elapsed)
        + 0.08 * sin(2.0 * phiEff)
        + 0.05 * cos(5.0 * theta + 3.2 * elapsed - phiEff)) * kelvinEnv;
    float kelvinZ = 0.10 * cos(3.0 * theta - 2.2 * elapsed + 0.6) * kelvinEnv;

    float rLocal = rTube * (1.0 + kelvinR);
    float ringR = R + rLocal * cos(phiEff);
    float localX = ringR * cos(theta);
    float localY = ringR * sin(theta);
    float localZ = rLocal * sin(phiEff) + scale * kelvinZ;

    float tiltEnv = e1 * (1.0 - e3);
    float tiltAngle = tiltEnv * (0.64 + 0.12 * sin(0.95 * elapsed));
    float cT = cos(tiltAngle);
    float sT = sin(tiltAngle);

    float yawU = clamp((elapsed - t1) / (t2 + t3), 0.0, 1.0);
    float yawS = yawU * yawU * yawU * (yawU * (yawU * 6.0 - 15.0) + 10.0);
    float precessA = 6.283185307179586 * yawS;
    float cP = cos(precessA);
    float sP = sin(precessA);

    float px = localX;
    float py = localY * cT - localZ * sT;
    float pz = localY * sT + localZ * cT;

    vec3 tp = vec3(px * cP - py * sP, px * sP + py * cP, pz);

    if (elapsed < t1) {
        float swirlAngle = 0.85 * cd * sin(3.14159265 * e1);
        float cS = cos(swirlAngle);
        float sS = sin(swirlAngle);
        vec3 sp = vec3(
            home.x * cS - home.y * sS,
            home.x * sS + home.y * cS,
            home.z + 0.14 * scale * sin(3.14159265 * e1) * (0.5 - normR)
        );
        return mix(sp, tp, e1);
    } else if (elapsed < t1 + t2 + t3) {
        return tp;
    } else {
        float tau4 = elapsed - (t1 + t2 + t3);
        float st4 = (0.5 + 0.5 * sin(theta0)) * 0.22;
        float q = clamp((tau4 - st4) / (t4 - st4), 0.0, 1.0);
        float e4 = q * q * q * (q * (q * 6.0 - 15.0) + 10.0);
        return mix(tp, home, e4);
    }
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
    if (uHasRipples > 0.5) {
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
    }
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
    // orthographic projection. Murmuration and Torus track live Z so 3D folds contrast cleanly.
    float torusScale = uKnotScale > 0.0 ? uKnotScale : 14.5;
    float torusDepthBlend = (uMotionStyle == 4 && uExplosionActive > 0.01 && uExplosionElapsed >= 0.0)
        ? smoothstep(0.0, 1.2, uExplosionElapsed) * (1.0 - smoothstep(12.2, 14.0, uExplosionElapsed))
        : 0.0;
    float throatGlow = (uMotionStyle == 4 && torusDepthBlend > 0.0)
        ? (1.0 - smoothstep(0.45 * torusScale, 1.05 * torusScale, length(livePos))) * torusDepthBlend
        : 0.0;
    vColor *= (1.0 + 0.22 * throatGlow);

    float torusDepthCue = clamp(1.0 + 0.022 * livePos.z, 0.48, 1.42);
    float depthCue = (uMotionStyle == 5 && uExplosionActive > 0.01)
        ? clamp(1.0 + 0.025 * livePos.z, 0.45, 1.45)
        : mix(1.0 + uDepthCue * homePosition.z, torusDepthCue, torusDepthBlend);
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
    // Style 4 (poloidal vortex ring): gently enlarge points for silky fluid streamlines.
    float stylePointSize = (uMotionStyle == 4) ? 1.12 : 1.0;
    gl_PointSize = uPointSize * uPixelRatio * uPointScale * depthCue * effectiveSampleSize * stylePointSize;
    gl_PointSize *= (1.0 + 0.5 * heat * uExplosionActive + 0.2 * uAudioHigh);
    gl_PointSize *= mix(1.0, 0.76 + 0.24 * funnelFade, uTornadoActive);
}
`,Xa=`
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
`,i={currentText:"Bring your message!",lastText:"Bring your message!",currentTheme:"ember",currentFont:"Outfit",messageMode:"text",activeImage:null,imageName:"",activePreset:null,lastRandomPreset:null,activeEmoji:null,lastEmoji:null,lastImage:null,lastImageName:"",audioEnabled:!0,gpuPhysics:!(typeof window<"u"&&(new URLSearchParams(window.location.search).get("noworker")==="1"||new URLSearchParams(window.location.search).get("gpu")==="0")),expansionDuration:h.presets.DEFAULT.expansionDuration,driftDuration:h.presets.DEFAULT.driftDuration||3,contractionDuration:h.presets.DEFAULT.contractionDuration,explosionMaxDistMultiplier:h.presets.DEFAULT.explosionMaxDistMultiplier,motionStyle:h.presets.DEFAULT.motionStyle,activeExpansionDuration:null,activeContractionDuration:null,activeMaxDist:null,actualTravelRadius:0,travelApplied:!1,embersSpawned:!1,dodgeEmbersFired:!1,afterglowStartTime:null,soundPitch:h.presets.DEFAULT.soundPitch,soundDuration:h.presets.DEFAULT.soundDuration,soundType:h.presets.DEFAULT.soundType,trailStrength:h.presets.DEFAULT.trailStrength,pattern:{spokes:h.presets.DEFAULT.spokes,spokeJitter:h.presets.DEFAULT.spokeJitter,spinSpeed:h.presets.DEFAULT.spinSpeed,funnelHeight:h.presets.DEFAULT.funnelHeight,funnelBottom:h.presets.DEFAULT.funnelBottom,funnelCrownRadius:h.presets.DEFAULT.funnelCrownRadius,funnelWaistRadius:h.presets.DEFAULT.funnelWaistRadius,funnelTailRadius:h.presets.DEFAULT.funnelTailRadius,funnelWaistT:h.presets.DEFAULT.funnelWaistT,funnelCrownT:h.presets.DEFAULT.funnelCrownT,funnelFadeStart:h.presets.DEFAULT.funnelFadeStart,funnelFadeEnd:h.presets.DEFAULT.funnelFadeEnd,trailStrength:.25,soundPitch:140,soundDuration:1.5,soundType:"sine"},heatCold:[.1,.4,1],heatWarm:[1,1,.1],heatHot:[1,.1,.1],get totalExplosionDuration(){const e=s&&s.activeStyle>=0?s.activeStyle:this.motionStyle;if(e===1){const l=this.expansionDuration||3.5,t=this.pattern&&this.pattern.vortexDuration?this.pattern.vortexDuration:4.5,d=this.pattern&&this.pattern.equilibriumDuration?this.pattern.equilibriumDuration:3.5,p=this.contractionDuration||3.5;return l+t+d+p}if(e===2)return 12;if(e===3)return 7.5;if(e===4||e===5)return 14;const a=this.activeExpansionDuration||this.expansionDuration,n=this.activeContractionDuration||this.contractionDuration;return a+(e===0||e===-1?3:0)+n}},r={scene:null,camera:null,renderer:null,particles:null,clock:new fa,trailPoints:null,trailMaterial:null,trailData:null,trailLive:null,trailPosAttr:null,trailLiveAttr:null,emberPoints:null,emberData:null,emberVel:null,emberLife:null,emberPosAttr:null,emberLifeAttr:null,targetZ:h.initialZ,autoFit:!0,prevTime:0,prevDt:0,prevKFrame:0,prevDampFrame:0,lastCamZ:-1,lastCamAspect:-1,lastFpsText:""},s={posHome:null,posLive:null,explosionOrigin:null,springDisp:null,springVel:null,randomDir:null,randomSpeed:null,funnelT:null,funnelRadialX:null,funnelRadialZ:null,activeStyle:-1,slots:[],sendQueue:[],seq:0,sourceGeneration:0,motionToken:0,explosionStartTime:-1,positionsDirty:!1,springsActive:!0,settledFrames:0,randomized:null};function Oa(){return typeof window<"u"&&new URLSearchParams(window.location.search).get("noworker")==="1"?15e3:Se||i.gpuPhysics?3e4:15e3}const x={keys:{ArrowUp:!1,ArrowDown:!1,ArrowLeft:!1,ArrowRight:!1,"+":!1,"-":!1,"=":!1," ":!1},mouseWorld:new ze,mouseLocal:new ze,invMatrix:new wa,mouseWorldPos:new ze(-1e3,-1e3,0),lastClickTime:0,lastPinchDist:null,lastMidpoint:new Ta,lastGestureEndTime:0,inputDebounceTimer:null,toastTimer:null,flashTimer:null,drawerCloseTimer:null,wordmarkTimer:null,menuRestoreDesktop:!1,menuRestoreMobile:!1,isDragging:!1,prevMouseX:0,prevMouseY:0,pendingPointer:null,charge:{active:!1,pointerId:-1,x0:0,y0:0,t0:0,value:0,release:null},tapRing:{pending:null,x:0,y:0,age:0,count:0,active:!1}},he={el:null,elInner:null,stageEl:null,x:0,y:0,visible:!1,prevCharging:!1,scale:1};function kn(e){he.el&&(he.x=e.clientX,he.y=e.clientY,he.el.style.transform=`translate3d(${he.x}px, ${he.y}px, 0)`)}const Ae=qa(),De={idx:0,lastEmitMs:0,prevCX:0,prevCY:0,hasPrevClient:!1,speedU:0},St={x:0,y:0,z:0},Je=new ze,zn=new Float32Array(wt*5);function rn(e,a,n){Ia(Ae,De.idx,e,a,n),De.idx=(De.idx+1)%wt,s.springsActive=!0,s.settledFrames=0}function Ya(){Ae.fill(0)}const G={uMouse:{value:new ze(-1e3,-1e3,0)},uMouseInfluence:{value:h.mouseInfluence},uPointSize:{value:h.pointSize},uPixelRatio:{value:1},uPointScale:{value:h.pointSizeAttenuationScale/h.initialZ},uDepthCue:{value:.28},uColorHot:{value:new ze(1,0,0)},uColorWarm:{value:new ze(1,1,0)},uColorCold:{value:new ze(1,1,1)},uExplosionActive:{value:0},uTornadoActive:{value:0},uTornadoFadeStart:{value:.03},uTornadoFadeEnd:{value:.3},uHeatDistance:{value:h.heatDistance},uHeatCold:{value:new ze(.1,.4,1)},uHeatWarm:{value:new ze(1,1,.1)},uHeatHot:{value:new ze(1,.1,.1)},uAudioMid:{value:0},uAudioHigh:{value:0},uAudioEnvelope:{value:0},uPointSizeTrail:{value:.4},uTrailStrength:{value:.25},uEmojiMode:{value:0},uEmojiMotionMix:{value:h.emojiMotionMix},uUseSourceTexture:{value:0},uSourceTexture:{value:null},uGpuPhysics:{value:1},uMotionStyle:{value:0},uExplosionElapsed:{value:-1},uExpDuration:{value:2},uDriftDuration:{value:3},uContractionDuration:{value:2},uMaxDist:{value:35},uSpinSpeed:{value:5.2},uFunnelBottom:{value:-22},uFunnelHeight:{value:46},uFunnelCrownRadius:{value:22},uFunnelWaistRadius:{value:3.5},uFunnelTailRadius:{value:.8},uFunnelWaistT:{value:.42},uFunnelCrownExp:{value:1.4},uBreezeBlowDir:{value:1},uBreezeIntensity:{value:1},uBreezeSwirl:{value:0},uKnotScale:{value:11},uHasRipples:{value:0},uRipples:{value:Array.from({length:wt},()=>new Rn(0,0,0,0))},uTapRing:{value:new Rn(0,0,0,0)}},Xe=Fa();let Dt=0,Zt=0,sn=null,_t=0,Kt=0;function nt(e,a="info"){const n=document.getElementById("toast");n&&(n.textContent=e,n.classList.remove("info","success","error"),n.classList.add(a==="success"||a==="error"?a:"info"),n.classList.add("show"),clearTimeout(x.toastTimer),x.toastTimer=setTimeout(()=>{n.classList.remove("show")},3e3))}function Mt(e){const a=document.getElementById("sr-announce");a&&(a.textContent=e)}function Za(){const e=document.getElementById("flash");e&&(e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),clearTimeout(x.flashTimer),x.flashTimer=setTimeout(()=>e.classList.remove("active"),120))}let Be=null,ht=null,et=null,rt=null;function _a(){Be&&ht||(Be||(Be=new(window.AudioContext||window.webkitAudioContext)),ht=Be.createGain(),ht.gain.value=1,et=Be.createAnalyser(),et.fftSize=256,et.smoothingTimeConstant=.6,ht.connect(et),et.connect(Be.destination),rt=new Uint8Array(et.frequencyBinCount))}function Nt(e,a,n,o){let l=0,t=0;const d=Math.max(0,Math.floor(a*o)),p=Math.min(o,Math.floor(n*o));for(let f=d;f<p;f++)l+=e[f]/255,t++;return t?l/t:0}function Ka(){if(!et||!Be||!rt)return;if(Be.state!=="running"){G.uAudioEnvelope.value=0;return}if(s.explosionStartTime<0&&G.uAudioEnvelope.value<.005&&G.uAudioMid.value<.005&&G.uAudioHigh.value<.005){G.uAudioMid.value=0,G.uAudioHigh.value=0,G.uAudioEnvelope.value=0;return}et.getByteFrequencyData(rt);const e=rt.length,a=Nt(rt,.02,.25,e),n=Nt(rt,.25,.55,e),o=Nt(rt,.55,.92,e);G.uAudioMid.value+=(n-G.uAudioMid.value)*.5,G.uAudioHigh.value+=(o-G.uAudioHigh.value)*.5;const l=Math.min(1,a*1.3+n*.5+o*.6);G.uAudioEnvelope.value+=(l-G.uAudioEnvelope.value)*.6}function Na(e){try{if(_a(),!Be)return;const a=Be.currentTime,n=Math.max(.3,e*.55),o=Be.createOscillator();o.type="sine",o.frequency.setValueAtTime(85,a),o.frequency.exponentialRampToValueAtTime(32,a+n);const l=Be.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.24,a+Math.min(.25,n*.3)),l.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(l),l.connect(ht),o.start(a),o.stop(a+n+.05),setTimeout(()=>{try{o.disconnect(),l.disconnect()}catch{}},(n+.1)*1e3)}catch(a){console.warn("Rumble synthesis error:",a)}}const Qa={"Fira Code":"https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600;700&display=swap",Pacifico:"https://fonts.googleapis.com/css2?family=Pacifico&display=swap","Playfair Display":"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap"},Bn=new Set,qn=new Set;async function gn(e,a=1200){if(!e)return;const n=`bold ${h.fontSize}px "${e}"`;if(Bn.has(e)&&document.fonts.check(n))return;const o=Qa[e];if(o&&!qn.has(e)){qn.add(e);const l=document.createElement("link");l.rel="stylesheet",l.href=o,document.head.appendChild(l)}try{await Promise.race([document.fonts.load(n),new Promise(l=>setTimeout(l,a))]),document.fonts.check(n)&&Bn.add(e)}catch(l){console.warn(`Font load note for "${e}":`,l)}}let bt=null,In=null;function $a(e){bt||(bt=document.createElement("canvas"),In=bt.getContext("2d",{willReadFrequently:!0}));const a=bt,n=In;a.width=h.canvasWidth,a.height=h.canvasHeight,n.fillStyle="black",n.fillRect(0,0,h.canvasWidth,h.canvasHeight),n.fillStyle="white",n.font=`bold ${h.fontSize}px "${i.currentFont}", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,h.canvasWidth/2,h.canvasHeight/2);const o=n.getImageData(0,0,h.canvasWidth,h.canvasHeight).data,l=h.canvasWidth,t=h.canvasHeight,d=h.pixelStep,p=h.pixelThreshold;let f=0,D=1/0,g=-1/0,u=1/0,c=-1/0;for(let k=0;k<t;k+=d)for(let L=0;L<l;L+=d)o[(k*l+L)*4]>p&&(f++,L<D&&(D=L),L>g&&(g=L),k<u&&(u=k),k>c&&(c=k));if(f===0)return null;const v=h.targetWorldWidth/Math.max(g-D,1),M=(D+g)/2,E=(u+c)/2,b=new Float32Array(f*3);let I=0;for(let k=0;k<t;k+=d)for(let L=0;L<l;L+=d)o[(k*l+L)*4]>p&&(b[I++]=(L-M)*v,b[I++]=(E-k)*v,b[I++]=0);return b}let Et=null,Un=null;function ta(e,a,n,o,l,t,d){let p=0,f=0,D=1/0,g=-1/0,u=1/0,c=-1/0;for(let q=0;q<n;q+=o)for(let F=0;F<n;F+=o){if(a[(q*n+F)*4+3]<=l)continue;p++;const Z=F-o>=0?a[(q*n+(F-o))*4+3]:0,w=F+o<n?a[(q*n+(F+o))*4+3]:0,V=q-o>=0?a[((q-o)*n+F)*4+3]:0,U=q+o<n?a[((q+o)*n+F)*4+3]:0;(Z<=l||w<=l||V<=l||U<=l)&&f++,F<D&&(D=F),F>g&&(g=F),q<u&&(u=q),q>c&&(c=q)}if(p===0)return null;const v=Math.max(g-D,1),M=Math.max(c-u,1),E=h.targetWorldWidth/Math.max(v,M),b=(D+g)/2,I=(u+c)/2,k=t*.5,L=1/n,P=Math.ceil(p/d),R=P+f*2+p,S=new Float32Array(R*3),W=new Float32Array(R*2),z=new Uint8Array(R*3),T=new Uint8Array(R),H=new Uint8Array(R);H.fill(1);let y=0,A=P,m=P+f*2,B=0;for(let q=0;q<n;q+=o)for(let F=0;F<n;F+=o){const j=(q*n+F)*4,Z=a[j+3];if(Z<=l)continue;const w=a[j],V=a[j+1],U=a[j+2],O=(F-b)*E,ue=(I-q)*E,ee=F*L,ne=1-q*L;if(B%d===0){const X=y*3,Q=y*2;S[X]=O,S[X+1]=ue,S[X+2]=-k,W[Q]=ee,W[Q+1]=ne,z[X]=w,z[X+1]=V,z[X+2]=U,T[y]=Z,y++}const ae=F-o>=0?a[(q*n+(F-o))*4+3]:0,C=F+o<n?a[(q*n+(F+o))*4+3]:0,Y=q-o>=0?a[((q-o)*n+F)*4+3]:0,_=q+o<n?a[((q+o)*n+F)*4+3]:0;if(ae<=l||C<=l||Y<=l||_<=l){const X=A*3,Q=A*2;S[X]=O,S[X+1]=ue,S[X+2]=-k*.33,W[Q]=ee,W[Q+1]=ne,z[X]=w,z[X+1]=V,z[X+2]=U,T[A]=Z,A++;const N=A*3,$=A*2;S[N]=O,S[N+1]=ue,S[N+2]=k*.33,W[$]=ee,W[$+1]=ne,z[N]=w,z[N+1]=V,z[N+2]=U,T[A]=Z,A++}const K=m*3,te=m*2;S[K]=O,S[K+1]=ue,S[K+2]=k,W[te]=ee,W[te+1]=ne,z[K]=w,z[K+1]=V,z[K+2]=U,T[m]=Z,m++,B++}return{flat:S,uvs:W,colors:z,covers:T,sizes:H,featureCount:p,frontCount:p,bounds:{w:v,h:M},sourceCanvas:e}}function Ja(e){if(!e)return null;const a=e.naturalWidth||e.width,n=e.naturalHeight||e.height;if(!a||!n)return null;Et||(Et=document.createElement("canvas"),Un=Et.getContext("2d",{willReadFrequently:!0}));const o=h.imageRasterSize,l=Et,t=Un;l.width=o,l.height=o,t.clearRect(0,0,o,o),t.imageSmoothingEnabled=!0;const d=Math.round(o*.04),p=Math.min((o-d*2)/a,(o-d*2)/n),f=Math.max(1,Math.round(a*p)),D=Math.max(1,Math.round(n*p)),g=Math.round((o-f)/2),u=Math.round((o-D)/2);t.drawImage(e,g,u,f,D);const c=t.getImageData(0,0,o,o).data;return ta(l,c,o,h.imagePixelStep,h.imageAlphaThreshold,h.imageDepthRange,8)}let Rt=null,Hn=null;function eo(e){Rt||(Rt=document.createElement("canvas"),Hn=Rt.getContext("2d",{willReadFrequently:!0}));const a=Rt,n=Hn,o=h.emojiRasterSize;a.width=o,a.height=o,n.clearRect(0,0,o,o),n.fillStyle="white",n.font=`${h.emojiFontSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,o/2,o/2+o*.02);const l=n.getImageData(0,0,o,o).data;return ta(a,l,o,h.emojiPixelStep,h.pixelThreshold,h.emojiDepthRange,4)}let Qt=0;async function We(e,a=!1){Qt++;const n=Qt;if(await gn(i.currentFont),n!==Qt)return;s.sourceGeneration++,s.motionToken++,s.randomized=null;const o=!!r.particles;let l=null;if(o){const C=r.particles.geometry.attributes.position;l=C?C.array:null}const t=i.messageMode==="emoji"&&i.activeEmoji&&h.emojiOptions.includes(i.activeEmoji),d=i.messageMode==="image"&&!!i.activeImage,p=t?eo(e):null,f=d?Ja(i.activeImage):null,D=p||f,g=!!D,u=D?D.flat:d?null:$a(e);if(!u){nt(d?"The image has no visible pixels!":"Text must contain at least one visible character!","error");return}const{jitterXY:c,jitterZ:v,explosionSpeedMin:M,explosionSpeedRange:E}=h,b=g?h.emojiDensityOverride:h.density;let I=u.length/3,k=1;const L=Oa(),P=Math.floor(L/b);let R=u,S=null,W=null,z=null,T=null;if(g){if(S=D.colors,W=D.covers,z=D.sizes,T=D.uvs||null,I>L){const C=[],Y=D.frontCount||I;if(Y<=L){for(let ge=0;ge<Y;ge++)C.push(ge);const N=L-Y,$=I-Y;if(N>0&&$>0){const ge=Math.max(1,Math.ceil($/N));for(let ve=Y;ve<I&&C.length<L;ve+=ge)C.push(ve)}}else{const N=Math.ceil(Y/L);for(let $=0;$<Y&&C.length<L;$+=N)C.push($)}const _=new Float32Array(C.length*3),K=new Uint8Array(C.length*3),te=new Uint8Array(C.length),X=new Uint8Array(C.length),Q=T?new Float32Array(C.length*2):null;for(let N=0;N<C.length;N++){const $=C[N];_[N*3]=R[$*3],_[N*3+1]=R[$*3+1],_[N*3+2]=R[$*3+2],K[N*3]=S[$*3],K[N*3+1]=S[$*3+1],K[N*3+2]=S[$*3+2],te[N]=W[$],X[N]=z[$],Q&&T&&(Q[N*2]=T[$*2],Q[N*2+1]=T[$*2+1])}R=_,S=K,W=te,z=X,T=Q,I=C.length}}else I*b>L&&(k=Math.max(1,Math.ceil(I/P)));const y=Math.ceil(I/k)*b;s.posHome=new Float32Array(y*3),s.posLive=new Float32Array(y*3),s.explosionOrigin=new Float32Array(y*3),s.springDisp=new Float32Array(y*3),s.springVel=new Float32Array(y*3),s.randomDir=new Float32Array(y*3),s.randomSpeed=new Float32Array(y),s.funnelT=new Float32Array(y),s.funnelRadialX=new Float32Array(y),s.funnelRadialZ=new Float32Array(y);const A=Math.PI*(3-Math.sqrt(5));for(let C=0;C<y;C++){const Y=(C*.6180339887498949+.5)%1,_=.75+.3*((C*.7548776662466927+.17)%1),K=C*A%(Math.PI*2);s.funnelT[C]=Math.pow(Y,.85),s.funnelRadialX[C]=Math.cos(K)*_,s.funnelRadialZ[C]=Math.sin(K)*_}const m=new Uint8Array(y*4),B=new Uint8Array(y),q=new Float32Array(y*2),F=t?{xy:h.emojiJitterXY,z:h.emojiJitterZ}:{xy:h.imageJitterXY,z:h.imageJitterZ},j=g?F.xy:c,Z=g?F.z:v;let w=0;for(let C=0;C<I;C+=k,w++){const Y=R[C*3],_=R[C*3+1],K=R[C*3+2];for(let te=0;te<b;te++){const X=w*b+te,Q=X*3,N=Q+1,$=Q+2,ge=Y+(Math.random()-.5)*j,ve=_+(Math.random()-.5)*j,Fe=K+(Math.random()-.5)*Z;s.posHome[Q]=ge,s.posHome[N]=ve,s.posHome[$]=Fe;const be=a?(Math.random()-.5)*45:0,ie=a?(Math.random()-.5)*45:0,me=a?(Math.random()-.5)*35:0;s.posLive[Q]=ge+be,s.posLive[N]=ve+ie,s.posLive[$]=Fe+me,s.springDisp[Q]=be,s.springDisp[N]=ie,s.springDisp[$]=me;const le=Math.random()*Math.PI*2,se=Math.acos(Math.random()*2-1);s.randomDir[Q]=Math.sin(se)*Math.cos(le),s.randomDir[N]=Math.sin(se)*Math.sin(le),s.randomDir[$]=Math.cos(se),s.randomSpeed[X]=M+Math.random()*E,S?(m[X*4]=S[C*3],m[X*4+1]=S[C*3+1],m[X*4+2]=S[C*3+2],m[X*4+3]=W[C],B[X]=z[C],T&&(q[X*2]=T[C*2],q[X*2+1]=T[C*2+1])):(m[X*4]=255,m[X*4+1]=255,m[X*4+2]=255,m[X*4+3]=255,B[X]=1,q[X*2]=0,q[X*2+1]=0)}}hn=fo(),r.autoFit&&Tt(),o&&!a&&l&&l.length===s.posLive.length&&(s.posLive.set(l),s.springDisp.fill(0),s.springVel.fill(0)),s.explosionOrigin.set(s.posLive),s.slots=[],s.sendQueue=[];for(let C=0;C<2;C++){const Y={posLive:new Float32Array(y*3),springDisp:new Float32Array(y*3),springVel:new Float32Array(y*3),inFlight:!1,needsReset:!1};Y.posLive.set(s.posLive),Y.springDisp.set(s.springDisp),Y.springVel.set(s.springVel),s.slots.push(Y)}const V=!r.particles,U=V?new Jt:r.particles.geometry,O=new Me(s.posLive,3);O.setUsage(ft),U.setAttribute("position",O),U.setAttribute("homePosition",new Me(s.posHome,3)),U.setAttribute("sourceColor",new Me(m,4,!0)),U.setAttribute("sampleSize",new Me(B,1)),U.setAttribute("funnelT",new Me(s.funnelT,1)),U.setAttribute("aSourceUV",new Me(q,2)),ln();const ue=new Float32Array(y),ee=new Float32Array(y*3),ne=new Float32Array(y);for(let C=0;C<y;C++)ue[C]=C,ee[C*3]=s.funnelRadialX[C],ee[C*3+1]=0,ee[C*3+2]=s.funnelRadialZ[C],ne[C]=C%2===0?1:-1;if(U.setAttribute("aRandomDir",new Me(s.randomDir,3)),U.setAttribute("aRandomSpeed",new Me(s.randomSpeed,1)),U.setAttribute("aIndex",new Me(ue,1)),U.setAttribute("aSeed",new Me(ee,3)),U.setAttribute("aCustomDir",new Me(ne,1)),V){const C=new en({uniforms:G,vertexShader:ja,fragmentShader:Xa,blending:Vt,depthWrite:!1,transparent:!0});r.particles=new tn(U,C),r.scene.add(r.particles)}G.uEmojiMode.value=g?1:0,G.uPointSize.value=t?h.emojiPointSize:d?h.imagePointSize:h.pointSize,G.uDepthCue.value=t?h.emojiDepthCue:d?h.imageDepthCue:.28;const ae=g?xa:Vt;if(r.particles.material.blending!==ae&&(r.particles.material.blending=ae,r.particles.material.needsUpdate=!0),G.uSourceTexture.value&&(G.uSourceTexture.value.dispose(),G.uSourceTexture.value=null),g&&D&&D.sourceCanvas){const C=new ya(D.sourceCanvas);C.minFilter=Pn,C.magFilter=Pn,C.needsUpdate=!0,G.uSourceTexture.value=C,G.uUseSourceTexture.value=1}else G.uUseSourceTexture.value=0;if(r.particles.rotation.set(0,0,0),s.springsActive=!0,s.settledFrames=0,Se){const C=s.posHome.slice(),Y=s.explosionOrigin.slice(),_=s.randomDir.slice(),K=s.randomSpeed.slice(),te=s.funnelT.slice(),X=s.funnelRadialX.slice(),Q=s.funnelRadialZ.slice();Se.postMessage({type:"init",data:{posHome:C,explosionOrigin:Y,randomDir:_,randomSpeed:K,funnelT:te,funnelRadialX:X,funnelRadialZ:Q}},[C.buffer,Y.buffer,_.buffer,K.buffer,te.buffer,X.buffer,Q.buffer])}to()}function to(){const e=s.posLive.length;r.trailData=new Float32Array(e),r.trailLive=new Float32Array(e),r.trailData.set(s.posLive),r.trailLive.set(s.posLive);const a=new Me(r.trailData,3);a.setUsage(ft);const n=new Me(r.trailLive,3);n.setUsage(ft);const o=new Jt;if(o.setAttribute("position",a),o.setAttribute("livePosition",n),o.setAttribute("homePosition",new Me(s.posHome,3)),o.setAttribute("funnelT",new Me(s.funnelT,1)),r.trailMaterial||(r.trailMaterial=new en({uniforms:G,vertexShader:Ma,fragmentShader:Aa,blending:Vt,depthWrite:!1,transparent:!0})),r.trailPoints?(r.trailPoints.geometry.dispose(),r.trailPoints.geometry=o):(r.trailPoints=new tn(o,r.trailMaterial),r.trailPoints.frustumCulled=!1,r.scene.add(r.trailPoints)),r.trailPosAttr=a,r.trailLiveAttr=n,r.emberPoints){r.emberLife.fill(0),r.emberLifeAttr.needsUpdate=!0;return}const l=300;r.emberData=new Float32Array(l*3),r.emberVel=new Float32Array(l*3),r.emberLife=new Float32Array(l),r.emberCount=l;const t=new Me(r.emberData,3);t.setUsage(ft);const d=new Me(r.emberLife,1);d.setUsage(ft);const p=new Jt;p.setAttribute("position",t),p.setAttribute("aLife",d),r.emberPoints=new tn(p,new en({uniforms:{},vertexShader:Sa,fragmentShader:Da,blending:Vt,depthWrite:!1,transparent:!0})),r.emberPoints.renderOrder=2,r.scene.add(r.emberPoints),r.emberPosAttr=t,r.emberLifeAttr=d}function no(){if(!r.particles||!r.trailData)return;if(Ne&&r.trailPoints){r.trailPoints.visible=!1;return}const e=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&e!==5&&s.explosionStartTime>=0){r.trailPoints&&(r.trailPoints.visible=!1);return}if(r.trailPoints&&(r.trailPoints.visible=!0),s.positionsDirty||s.explosionStartTime>=0||x.isDragging||x.mouseLocal&&x.mouseLocal.x>-500||kt(Ae))r.trailSettleFrames=0;else{if(r.trailSettleFrames>=20)return;r.trailSettleFrames=(r.trailSettleFrames||0)+1}s.positionsDirty=!1;const n=r.particles.geometry.attributes.position.array,o=r.trailData,l=r.trailLive,t=.22;for(let d=0;d<n.length;d++)o[d]+=(n[d]-o[d])*t,l[d]=n[d];r.trailPosAttr.needsUpdate=!0,r.trailLiveAttr.needsUpdate=!0}function ao(){if(!r.emberData||!r.particles||Ne)return;const e=i.activePreset&&h.presets[i.activePreset]||null,a=e&&e.emberBudget||90,n=Math.min(r.emberCount,a),o=r.particles.geometry.attributes.position.array,l=s.explosionOrigin||s.posHome,t=s.posHome||l,p=o.length/3|0,f=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&f===4&&s.explosionStartTime>=0&&t){const g=r.clock.getElapsedTime()-s.explosionStartTime,u={x:0,y:0,z:0},c=Math.max(1,Math.floor(p/Math.max(1,n)));for(let v=0;v<n;v++){const M=v*c%p,E=M*3,b=(s.randomSpeed?s.randomSpeed[M]:1)*.35+.85;pn(M,t[E],t[E+1],t[E+2],b,g,i.pattern,u),r.emberData[v*3]=u.x,r.emberData[v*3+1]=u.y,r.emberData[v*3+2]=u.z;const I=Math.hypot(u.x,u.y,u.z)||1,k=3+Math.random()*11;r.emberVel[v*3]=u.x/I*k+(Math.random()-.5)*4,r.emberVel[v*3+1]=u.y/I*k+(Math.random()-.5)*4,r.emberVel[v*3+2]=u.z/I*k*.6+(Math.random()-.5)*3,r.emberLife[v]=.35+Math.random()*.45}return}const D=[];for(let g=0;g<p;g++){const u=g*3,c=o[u]-l[u],v=o[u+1]-l[u+1],M=o[u+2]-l[u+2];c*c+v*v+M*M>1&&D.push(g)}if(D.length!==0)for(let g=0;g<n;g++){const u=g*3,v=D[Math.random()*D.length|0]*3;r.emberData[u]=o[v],r.emberData[u+1]=o[v+1],r.emberData[u+2]=o[v+2];const M=o[v]-l[v],E=o[v+1]-l[v+1],b=o[v+2]-l[v+2],I=Math.sqrt(M*M+E*E+b*b)||1,k=3+Math.random()*14;r.emberVel[u]=M/I*k+(Math.random()-.5)*4,r.emberVel[u+1]=E/I*k+(Math.random()-.5)*4,r.emberVel[u+2]=b/I*k*.5+(Math.random()-.5)*2,r.emberLife[g]=.35+Math.random()*.45}}function na(e){if(!r.emberData||!r.emberPoints||Ne)return;const a=i.activePreset&&h.presets[i.activePreset]||null,n=a&&a.emberBudget||60,o=Math.min(r.emberCount,n),l=e||{x:0,y:2,z:0};for(let t=0;t<o;t++){const d=t*3;r.emberData[d]=l.x+(Math.random()-.5)*1.6,r.emberData[d+1]=l.y+(Math.random()-.5)*1.6,r.emberData[d+2]=l.z+(Math.random()-.5)*1.6;let p=Math.random()*2-1,f=Math.random()*2-1,D=Math.random()*2-1;const g=Math.sqrt(p*p+f*f+D*D)||1,u=5+Math.random()*8;r.emberVel[d]=p/g*u,r.emberVel[d+1]=f/g*u+3,r.emberVel[d+2]=D/g*u,r.emberLife[t]=.35+Math.random()*.45}r.emberPosAttr.needsUpdate=!0,r.emberLifeAttr.needsUpdate=!0}function oo(e){if(!r.emberData)return;if(Ne&&r.emberPoints){r.emberPoints.visible=!1;return}r.emberPoints&&(r.emberPoints.visible=!0);const a=r.emberCount,n=Math.pow(.02,e);let o=0;for(let l=0;l<a;l++){if(r.emberLife[l]<=0)continue;o++;const t=l*3;r.emberData[t]+=r.emberVel[t]*e,r.emberData[t+1]+=r.emberVel[t+1]*e,r.emberData[t+2]+=r.emberVel[t+2]*e,r.emberVel[t+1]-=8*e,r.emberVel[t]*=n,r.emberVel[t+1]*=n,r.emberVel[t+2]*=n,r.emberLife[l]-=e,r.emberLife[l]<=0&&(r.emberLife[l]=0)}o>0&&(r.emberPosAttr.needsUpdate=!0,r.emberLifeAttr.needsUpdate=!0)}const gt=new ze;let ut={left:0,top:0,width:0,height:0};function vn(){return ut.width>1&&ut.height>1||r.renderer&&r.renderer.domElement&&(ut=r.renderer.domElement.getBoundingClientRect()),ut}function xn(e,a){const n=vn(),o=(e-n.left)/Math.max(n.width,1)*2-1,l=-((a-n.top)/Math.max(n.height,1))*2+1;r.camera.isOrthographicCamera&&(gt.set(o,l,0).unproject(r.camera),x.mouseWorld.copy(gt),x.mouseWorld.z=0)}function Wn(e,a,n){const o=vn(),l=(e-o.left)/Math.max(o.width,1)*2-1,t=-((a-o.top)/Math.max(o.height,1))*2+1;r.camera.isOrthographicCamera&&(gt.set(l,t,0).unproject(r.camera),n.set(gt.x,gt.y,0).applyMatrix4(x.invMatrix))}function ln(){if(!s.randomDir||!s.randomSpeed)return;const e=s.randomSpeed.length,{explosionSpeedMin:a,explosionSpeedRange:n}=h,o=i.pattern,l=s.posHome,t=typeof i.motionStyle=="number"&&i.motionStyle>=0?i.motionStyle:Math.floor(Math.random()*4);if(t===1){const z=Math.random()<.5?1:-1,T=(3.8+Math.random()*2.8)*z,H=38+Math.random()*16,y=18+Math.random()*12,A=2.4+Math.random()*2.8,m=.8+Math.random()*1.6,B=.32+Math.random()*.16,q=1.15+Math.random()*.65;i.pattern={...i.pattern,spinSpeed:T,funnelHeight:H,funnelCrownRadius:y,funnelWaistRadius:A,funnelTailRadius:m,funnelWaistT:B,funnelCrownExp:q}}Dt++;const d=[1.35,1.85,.9,2.2],f=d[Dt%d.length]*(.92+Math.random()*.16),g=(Dt%2===1?!0:Math.random()<.5)?1:-1;let u=g,c=(Math.random()-.5)*.08,v=(Math.random()-.5)*.05;const M=Math.sqrt(u*u+c*c+v*v)||1;u/=M,c/=M,v/=M;const E=[0,.85,1.45,.35,0,1.2],b=E[Dt%E.length],I=b===0?0:b*(.85+Math.random()*.3),k=.85+.5*f+.4*I+(Math.random()-.5)*.25,L=.18+Math.random()*.1,P=(Math.random()-.5)*.2;Pe={blowDir:g,intensity:f,swirl:I,turbAmp:k,billowFreq:L,windTilt:P,windAngleY:(Math.random()-.5)*.22,windAngleZ:(Math.random()-.5)*.12,strengthMult:f,easePower:1.45+Math.random()*.4,seedXi:Math.random()*100,peakX:(Math.random()-.5)*22,peakY:3.5+Math.random()*5,peakAmp:(16+Math.random()*7)*f,peakWidthX:.065+Math.random()*.025,peakWidthY:.11+Math.random()*.035,creaseY:-(3.5+Math.random()*4),creaseAmp:6.5+Math.random()*3,creaseFreq:.11+Math.random()*.04,billowAmp1:7.5+Math.random()*3,billowAmp2:3+Math.random()*2,depthAmp:13+Math.random()*4.5,shearMult:.22+Math.random()*.18},s.breeze=Pe;const R=Math.max(2,o.spokes||12),S=o.spokeJitter!=null?o.spokeJitter:.03,W=Math.PI*(3-Math.sqrt(5));for(let z=0;z<e;z++){const T=z*3,H=T+1,y=T+2;let A,m,B;if(t===1){const F=l[T],j=l[y],Z=F*F+j*j;let w,V;if(Z>1e-6){const O=1/Math.sqrt(Z);w=-j*O,V=F*O}else{const O=Math.random()*Math.PI*2;w=Math.cos(O),V=Math.sin(O)}const U=Math.random()<.5?1:-1;A=w*U+(Math.random()-.5)*.15,m=.72+(Math.random()-.5)*.12,B=V*U+(Math.random()-.5)*.15}else if(t===2){u=g,c=(Math.random()-.5)*.04,v=(Math.random()-.5)*.04;const F=Math.hypot(u,c,v)||1;u/=F,c/=F,v/=F,A=u*.92+(Math.random()*2-1)*.08,m=(Math.random()*2-1)*.12,B=(Math.random()*2-1)*.12}else if(t===3){const F=z%R,j=F*W,Z=Math.acos(Math.max(-1,Math.min(1,1-2*(F+.5)/R))),w=Math.sin(Z)*Math.cos(j),V=Math.sin(Z)*Math.sin(j),U=Math.cos(Z);A=w+(Math.random()-.5)*2*S,m=V+(Math.random()-.5)*2*S,B=U+(Math.random()-.5)*2*S}else{const F=Math.random()*Math.PI*2,j=Math.acos(Math.random()*2-1);A=Math.sin(j)*Math.cos(F),m=Math.sin(j)*Math.sin(F),B=Math.cos(j)}const q=Math.sqrt(A*A+m*m+B*B)||1;if(A/=q,m/=q,B/=q,t===2)s.randomSpeed[z]=(a+Math.random()*n)*(1.4+Math.random()*.9);else if(t===3)s.randomSpeed[z]=(a+Math.random()*n)*(1.5+Math.random()*.7);else{const F=.75+Math.random()*.55;s.randomSpeed[z]=(a+Math.random()*n)*F}s.randomDir[T]=A,s.randomDir[H]=m,s.randomDir[y]=B}if(s.randomized={dirs:s.randomDir.slice(0,Ga*3),style:t},s.activeStyle=t,t===5&&l&&$n(Xe,l,s.explosionOrigin,e,i.pattern,s.motionToken),r.particles&&r.particles.geometry){const z=r.particles.geometry.attributes.aRandomDir;z&&z.array&&z.array.length===s.randomDir.length&&(z.copyArray(s.randomDir),z.needsUpdate=!0);const T=r.particles.geometry.attributes.aRandomSpeed;T&&T.array&&T.array.length===s.randomSpeed.length&&(T.copyArray(s.randomSpeed),T.needsUpdate=!0)}}function io(){if(!r.particles||!s.explosionOrigin)return;const e=r.particles.geometry.attributes.position.array;if(e.length===s.explosionOrigin.length){s.explosionOrigin.set(e),s.posLive.set(e),s.springDisp.fill(0),s.springVel.fill(0),s.motionToken++;for(const a of s.slots)a.inFlight?a.needsReset=!0:((!a.posLive||!a.posLive.buffer||a.posLive.buffer.byteLength===0)&&(a.posLive=new Float32Array(e.length),a.springDisp=new Float32Array(e.length),a.springVel=new Float32Array(e.length)),a.posLive.set(e),a.springDisp.fill(0),a.springVel.fill(0),a.needsReset=!1)}}function aa(e){document.querySelectorAll(".preset-chip").forEach(n=>{n.disabled=e,n.classList.toggle("disabled",e),e?n.setAttribute("aria-disabled","true"):n.removeAttribute("aria-disabled")})}function xt(e=!1){if(s.explosionStartTime>=0)return;if(s.explosionStartTime=-1,io(),i.actualTravelRadius=0,i.travelApplied=!1,i.embersSpawned=!1,i.dodgeEmbersFired=!1,i.afterglowStartTime=null,Ct=0,s.springsActive=!0,s.settledFrames=0,i.motionStyle===5){Zt++;const l=Zt%2===1?1:-1,t=Math.random()<.5?1:-1,d=3.5+Math.random()*.8,p=6.9+Math.random()*.9;i.pattern={...i.pattern,flockLaunchDir:l,flockSwirlDir:t,flockStrike1T:d,flockStrike2T:p,flockDive1Angle:(Math.random()-.5)*2.2,flockDive2Angle:(Math.random()-.5)*2.2,flockCruiseSpeed:17.5+Math.random()*3,mLaunchDir:l,mModeIndex:Zt%5}}i.activeMaxDist=i.explosionMaxDistMultiplier*(.8+Math.random()*.4),i.activeExpansionDuration=i.expansionDuration*(.85+Math.random()*.3),i.activeContractionDuration=i.contractionDuration||4;const a=i.activeContractionDuration;if(r.camera){const l=r.camera,t=l.top-l.bottom,d=l.right-l.left,p=Math.max(1,Math.min(d,t))*.205;G.uKnotScale.value=p,i.pattern.knotScale=p}i.gpuPhysics&&i.motionStyle!==5?ln():Se?Se.postMessage({type:"randomize",data:{explosionSpeedMin:h.explosionSpeedMin,explosionSpeedRange:h.explosionSpeedRange,motionStyle:i.motionStyle,pattern:i.pattern,breeze:Pe,explosionOrigin:s.explosionOrigin.slice(),motionToken:s.motionToken,sourceGeneration:s.sourceGeneration}}):ln(),s.explosionStartTime=r.clock.getElapsedTime(),aa(!0),Ao();const n=i.activePreset||i.lastRandomPreset,o=n&&h.presets[n]?h.presets[n]:null;Ut(o&&o.description?o.description:It(i.messageMode)),(i.motionStyle===0||i.motionStyle===-1)&&Za(),i.audioEnabled&&Ea(i,a),Mt(`Explosion triggered for "${i.currentText}"`)}function yt(e,a,n,o=!0){const l=new URL(window.location);l.searchParams.set("t",e),l.searchParams.set("theme",a),l.searchParams.set("font",n),o?window.history.pushState({},"",l):window.history.replaceState({},"",l)}function yn(e){i.activeExpansionDuration=null,i.activeContractionDuration=null,i.expansionDuration=e.expansionDuration,i.driftDuration=e.driftDuration!==void 0?e.driftDuration:0,i.contractionDuration=e.contractionDuration,i.explosionMaxDistMultiplier=e.explosionMaxDistMultiplier,i.motionStyle=e.motionStyle!=null?e.motionStyle:-1,s.activeStyle=i.motionStyle,i.soundPitch=e.soundPitch,i.soundDuration=e.soundDuration,i.soundType=e.soundType,i.trailStrength=e.trailStrength!=null?e.trailStrength:.25,i.pattern={spokes:e.spokes!=null?e.spokes:12,spokeJitter:e.spokeJitter!=null?e.spokeJitter:.03,spinSpeed:e.spinSpeed!=null?e.spinSpeed:0,funnelHeight:e.funnelHeight!=null?e.funnelHeight:0,funnelBottom:e.funnelBottom!=null?e.funnelBottom:0,funnelCrownRadius:e.funnelCrownRadius!=null?e.funnelCrownRadius:0,funnelWaistRadius:e.funnelWaistRadius!=null?e.funnelWaistRadius:0,funnelTailRadius:e.funnelTailRadius!=null?e.funnelTailRadius:0,funnelWaistT:e.funnelWaistT!=null?e.funnelWaistT:0,funnelCrownT:e.funnelCrownT!=null?e.funnelCrownT:0,funnelFadeStart:e.funnelFadeStart!=null?e.funnelFadeStart:0,funnelFadeEnd:e.funnelFadeEnd!=null?e.funnelFadeEnd:0,vortexDuration:e.vortexDuration!=null?e.vortexDuration:4.5,equilibriumDuration:e.equilibriumDuration!=null?e.equilibriumDuration:3.5,swayAmp:e.swayAmp!=null?e.swayAmp:0,swayFreq:e.swayFreq!=null?e.swayFreq:0,gustAmp:e.gustAmp!=null?e.gustAmp:0,gustFreq:e.gustFreq!=null?e.gustFreq:0,windDrift:e.windDrift!=null?e.windDrift:0,turbulence:e.turbulence!=null?e.turbulence:0};const a=h.themes[i.currentTheme]||h.themes.ember;i.heatCold=a.cold,i.heatWarm=a.warm,i.heatHot=a.hot,G.uHeatCold.value.set(...i.heatCold),G.uHeatWarm.value.set(...i.heatWarm),G.uHeatHot.value.set(...i.heatHot),G.uTornadoFadeStart.value=i.pattern.funnelFadeStart,G.uTornadoFadeEnd.value=i.pattern.funnelFadeEnd,G.uTrailStrength.value=i.trailStrength}function mt(){yn(h.presets.DEFAULT)}function oa(){if(s.explosionStartTime>=0||i.activePreset)return;const e=Object.keys(h.presets).filter(n=>n!=="DEFAULT"),a=e[Math.floor(Math.random()*e.length)];yn(h.presets[a]),i.lastRandomPreset=a}function Ft(e,a=!0){const n=h.themes[e]||h.themes.ember;i.currentTheme=e,G.uColorHot.value.set(...n.hot),G.uColorWarm.value.set(...n.warm),G.uColorCold.value.set(...n.cold),G.uHeatHot.value.set(...n.hot),G.uHeatWarm.value.set(...n.warm),G.uHeatCold.value.set(...n.cold),document.querySelectorAll(".theme-swatch").forEach(o=>{const l=o.getAttribute("data-theme")===e;o.classList.toggle("active",l),o.setAttribute("aria-pressed",l?"true":"false")}),yt(i.currentText,i.currentTheme,i.currentFont,a),Mt(`Theme changed to ${e}`)}async function ia(e,a=!0,n=!1){i.currentFont=e,document.querySelectorAll("#font-select, #drawer-font-select").forEach(o=>{o.value=e}),i.messageMode!=="text"&&(i.messageMode="text",st("text")),i.activeEmoji&&(i.activeEmoji=null,Oe(null)),await gn(e),await We(i.currentText,n),yt(i.currentText,i.currentTheme,i.currentFont,a),Mt(`Font changed to ${e}`)}async function ra(e,a=!0){const n=e.trim(),o=n.length>0?n:"Bring your message!";i.currentText=o,i.messageMode==="text"&&(i.lastText=o),await We(o,!1),yt(i.currentText,i.currentTheme,i.currentFont,a),Mt(`Text updated to "${i.currentText}"`)}function Tn(e){const a=document.querySelectorAll(".char-counter");if(!a.length)return;const n=[...e].length;a.forEach(o=>{o.textContent=`${n}/25`,o.classList.remove("warning","danger"),n>=25?o.classList.add("danger"):n>=20&&o.classList.add("warning")})}async function cn(e,a=!1){yn(h.presets[e]||h.presets.DEFAULT),a&&await We(i.currentText,!0)}const ro="#drawer, #menu-toggle-btn, #drawer-backdrop, #dock, #topbar, #input-bar, #hint, #toast",qt=e=>!!e.target.closest(ro);function so(e){if(qt(e))return;if(e.pointerType==="mouse"&&(x.isDragging=!0,x.prevMouseX=e.clientX,x.prevMouseY=e.clientY),e.pointerType==="touch"&&!e.isPrimary){x.charge.active=!1,x.charge.release=null;return}s.explosionStartTime<0&&(x.charge.active=!0,x.charge.pointerId=e.pointerId,x.charge.x0=e.clientX,x.charge.y0=e.clientY,x.charge.t0=performance.now(),x.charge.value=0,x.charge.release=null);const a=performance.now();x.clickCount=a-x.lastClickTime<h.tapWindowMs?x.clickCount+1:1,x.lastClickTime=a,x.clickCount<h.tapCount&&s.explosionStartTime<0&&(x.tapRing.pending={clientX:e.clientX,clientY:e.clientY,count:x.clickCount}),x.clickCount>=h.tapCount&&(oa(),xt(),x.clickCount=0)}function lo(e){if(!qt(e)){if(e.touches.length===1)xn(e.touches[0].clientX,e.touches[0].clientY);else if(e.touches.length===2){const a=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY;x.lastPinchDist=Math.sqrt(a*a+n*n),x.lastMidpoint.set((e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2)}}}function co(e){if(!qt(e)){if(e.preventDefault(),e.touches.length===1)xn(e.touches[0].clientX,e.touches[0].clientY);else if(e.touches.length===2){const a=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY,o=Math.sqrt(a*a+n*n);x.lastPinchDist&&(r.targetZ-=(o-x.lastPinchDist)*.15,r.autoFit=!1),x.lastPinchDist=o;const l=(e.touches[0].clientX+e.touches[1].clientX)/2,t=(e.touches[0].clientY+e.touches[1].clientY)/2;r.particles&&(r.particles.rotation.y+=(l-x.lastMidpoint.x)*.005,r.particles.rotation.x+=(t-x.lastMidpoint.y)*.005),x.lastMidpoint.set(l,t)}}}function Gn(e){if(e.pointerType==="mouse"&&(x.isDragging=!1),x.charge.active&&e.pointerId===x.charge.pointerId){if(x.charge.active=!1,e.type==="pointercancel")return;const a=performance.now()-x.charge.t0,n=Math.min(1,Math.max(0,(a-h.rippleTapGraceMs)/h.rippleChargeMs));x.charge.release={clientX:x.charge.x0,clientY:x.charge.y0,charge:n}}}function uo(){x.lastPinchDist=null,x.lastGestureEndTime=performance.now()}function Tt(){const e=document.getElementById("stage"),a=Math.max(e.clientWidth,1),n=Math.max(e.clientHeight,1);r.camera.aspect=a/n;const o=r.camera.position.z*fn,l=o*r.camera.aspect;r.camera.left=-l,r.camera.right=l,r.camera.top=o,r.camera.bottom=-o,r.camera.updateProjectionMatrix(),r.lastCamZ=r.camera.position.z,r.lastCamAspect=r.camera.aspect,r.renderer.setSize(a,n,!1),ut=r.renderer.domElement.getBoundingClientRect();const t=Math.min(window.devicePixelRatio,h.maxPixelRatio);r.renderer.setPixelRatio(t),G.uPixelRatio.value=t,r.autoFit&&(r.targetZ=ho(a,n))}function mo(){const e=document.getElementById("topbar");return e?e.getBoundingClientRect().height:0}function po(){const e=document.getElementById("dock");if(e){if(e.classList.contains("collapsed")){const o=e.firstElementChild;return(o?o.getBoundingClientRect().height:0)+24}const n=e.getBoundingClientRect();if(n.height>0)return n.height}const a=document.getElementById("input-bar");if(a){const n=a.getBoundingClientRect();if(n.height>0)return n.height}return 0}function fo(){const e=s.posHome;if(!e||e.length===0)return{w:80,h:80};let a=1/0,n=-1/0,o=1/0,l=-1/0;for(let p=0;p<e.length;p+=3){const f=e[p],D=e[p+1];f<a&&(a=f),f>n&&(n=f),D<o&&(o=D),D>l&&(l=D)}const t=n-a,d=l-o;return!isFinite(t)||!isFinite(d)||t<1e-6||d<1e-6?{w:80,h:80}:{w:t,h:d}}function ho(e,a){const n=fn,o=hn,l=h.fitMargin,t=Math.max(e-2*l,1),d=Math.max(a-(mo()+l)-(po()+l),1),p=o.w*a/(2*n*t),f=o.h*a/(2*n*d);return Math.min(h.zoomMax,Math.max(p,f,h.zoomMin))}const go="Type a message — your words become thousands of glowing particles.",vo="Pick an emoji — it bursts into thousands of glowing, colorful particles.",xo="Upload an image — its pixels become thousands of glowing particles.";function It(e){return e==="emoji"?vo:e==="image"?xo:go}function Ut(e){const a=document.getElementById("context-line");a&&(a.textContent=e);const n=document.getElementById("mobile-context-line");n&&(n.textContent=e)}function Lt(e){i.activePreset=e,document.querySelectorAll(".preset-chip").forEach(o=>{o.getAttribute("data-text")===e?o.classList.add("active"):o.classList.remove("active")});const n=h.presets[e];Ut(n&&n.description?n.description:It(i.messageMode))}function tt(){i.activePreset=null,document.querySelectorAll(".preset-chip").forEach(a=>{a.classList.remove("active")}),Ut(It(i.messageMode))}function Oe(e){document.querySelectorAll(".emoji-chip").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-emoji")===e)})}function st(e){const a=e==="emoji"||e==="image"?e:"text";i.messageMode=a,document.querySelectorAll(".message-option").forEach(o=>{const l=o.getAttribute("data-message-mode")===a;o.classList.toggle("active",l),o.setAttribute("aria-selected",l?"true":"false")}),document.querySelectorAll(".text-message-mode").forEach(o=>{o.hidden=a!=="text"}),document.querySelectorAll(".emoji-message-mode").forEach(o=>{o.hidden=a!=="emoji"}),document.querySelectorAll(".image-message-mode").forEach(o=>{o.hidden=a!=="image"});const n=document.getElementById("input-bar");n&&(n.style.display=a==="text"?"":"none")}function jn(){r.particles&&(r.scene.remove(r.particles),r.particles=null),r.trailPoints&&(r.trailPoints.visible=!1),r.emberPoints&&(r.emberPoints.visible=!1),s.posHome=new Float32Array(0),s.posLive=new Float32Array(0),s.explosionOrigin=new Float32Array(0),s.springDisp=new Float32Array(0),s.springVel=new Float32Array(0),s.randomDir=new Float32Array(0),s.randomSpeed=new Float32Array(0),s.funnelT=new Float32Array(0),s.funnelRadialX=new Float32Array(0),s.funnelRadialZ=new Float32Array(0),s.slots=[],s.sendQueue=[],s.sourceGeneration++,s.motionToken++,hn={w:80,h:80}}async function yo(e){if(st(e),tt(),mt(),i.messageMode==="emoji"){i.activeImage=null;const a=i.lastEmoji&&h.emojiOptions.includes(i.lastEmoji)?i.lastEmoji:null;a?(i.activeEmoji=a,Oe(a),zt(a),await We(a,!1),yt(a,i.currentTheme,i.currentFont,!0)):(i.activeEmoji=null,Oe(null),jn())}else if(i.messageMode==="image"){i.activeEmoji=null,Oe(null);const a=document.querySelectorAll(".image-name");i.lastImage?(i.activeImage=i.lastImage,a.forEach(n=>{n.textContent=i.lastImageName}),await We(i.currentText,!1)):(i.activeImage=null,a.forEach(n=>{n.textContent="No file chosen"}),jn())}else{i.activeEmoji=null,i.activeImage=null,Oe(null);const a=i.lastText&&i.lastText.trim()||"Bring your message!";i.currentText=a,zt(a),await We(a,!1),yt(i.currentText,i.currentTheme,i.currentFont,!0)}}function To(e){if(!e)return;if(!e.type.startsWith("image/")){nt("Please choose an image file!","error");return}const a=URL.createObjectURL(e),n=new Image;n.onload=async()=>{URL.revokeObjectURL(a),st("image"),i.activeImage=n,i.lastImage=n,i.lastImageName=e.name,i.imageName=e.name,i.activeEmoji=null,Oe(null),tt(),mt(),document.querySelectorAll(".image-name").forEach(o=>{o.textContent=e.name}),await We(i.currentText,!1),Mt(`Image uploaded: ${e.name}`)},n.onerror=()=>{URL.revokeObjectURL(a),nt("Could not read that image!","error")},n.src=a}const wo=1e3;function Xn(){clearTimeout(x.drawerCloseTimer),x.drawerCloseTimer=setTimeout(dt,wo)}function sa(){clearTimeout(x.drawerCloseTimer)}function la(){const e=document.getElementById("drawer"),a=document.getElementById("drawer-backdrop"),n=document.getElementById("menu-toggle-btn");sa(),e&&e.classList.add("open"),a&&a.classList.add("active"),n&&n.setAttribute("aria-expanded","true")}function dt(){const e=document.getElementById("drawer"),a=document.getElementById("drawer-backdrop"),n=document.getElementById("menu-toggle-btn");sa(),e&&e.classList.remove("open"),a&&a.classList.remove("active"),n&&n.setAttribute("aria-expanded","false")}function Mo(){const e=document.getElementById("drawer");e&&e.classList.contains("open")?dt():la()}function ca(){const e=document.getElementById("dock");if(!e||e.classList.contains("collapsed"))return!1;e.classList.add("collapsed");const a=document.getElementById("dock-toggle-btn");return a&&(a.setAttribute("aria-expanded","false"),a.title="Expand controls"),!0}function ua(){const e=document.getElementById("dock");if(!e)return;e.classList.remove("collapsed");const a=document.getElementById("dock-toggle-btn");a&&(a.setAttribute("aria-expanded","true"),a.title="Collapse controls")}function wn(){r.autoFit&&(Tt(),setTimeout(()=>{r.autoFit&&Tt()},460))}function Ao(){const e=document.getElementById("dock");x.menuRestoreDesktop=!!(e&&!e.classList.contains("collapsed")),ca();const a=document.getElementById("drawer");x.menuRestoreMobile=!!(a&&a.classList.contains("open")),dt(),wn()}function So(){x.menuRestoreMobile&&(x.menuRestoreMobile=!1,la()),x.menuRestoreDesktop&&(x.menuRestoreDesktop=!1,ua()),wn()}function zt(e){document.querySelectorAll("#text-input, #mobile-text-input").forEach(a=>{a.value=e}),Tn(e)}function On(e){st("text"),tt(),i.activeEmoji=null,i.activeImage=null,Oe(null),mt(),Tn(e),clearTimeout(x.inputDebounceTimer),x.inputDebounceTimer=setTimeout(async()=>{await ra(e)},h.inputDebounceMs)}function Do(){r.renderer.render(r.scene,r.camera),r.renderer.domElement.toBlob(e=>{if(!e)return;const a=URL.createObjectURL(e),n=document.createElement("a"),o=(i.messageMode==="image"&&i.imageName?i.imageName:i.currentText).replace(/[^a-z0-9]/gi,"_").toLowerCase();n.download=`artz-sculpture-${o||"kinetic"}.png`,n.href=a,n.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)},"image/png")}async function bo(){try{const e=new URLSearchParams;i.activeEmoji?e.set("t",i.activeEmoji):i.messageMode==="text"&&i.currentText&&e.set("t",i.currentText),i.currentTheme&&i.currentTheme!=="ember"&&e.set("theme",i.currentTheme),i.currentFont&&i.currentFont!=="Outfit"&&e.set("font",i.currentFont),i.activePreset&&e.set("preset",i.activePreset);const a=e.toString(),n=`${window.location.origin}${window.location.pathname}${a?"?"+a:""}`;if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(n);else{const o=document.createElement("input");o.value=n,document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}nt("Link copied to clipboard!","success")}catch{nt("Could not copy link","error")}}function Eo(){i.audioEnabled=!i.audioEnabled,document.querySelectorAll(".audio-btn").forEach(e=>{e.setAttribute("aria-pressed",i.audioEnabled.toString()),e.title=i.audioEnabled?"Toggle Sound (Mute/Unmute)":"Sound: MUTED (Click to unmute)"}),document.querySelectorAll(".audio-icon").forEach(e=>{e.textContent=(i.audioEnabled,"??")}),nt(i.audioEnabled?"?? Sound effects enabled":"?? Sound effects muted")}function Bt(){const e=document.getElementById("hint");e&&e.classList.add("dismissed");try{localStorage.setItem("artz-hint-seen","1")}catch{}}function Ro(){const e=document.getElementById("text-input"),a=document.getElementById("mobile-text-input"),n=document.getElementById("menu-toggle-btn"),o=document.getElementById("menu-close-btn"),l=document.getElementById("drawer-backdrop"),t=document.getElementById("drawer"),d=document.getElementById("dock-toggle-btn"),p=document.getElementById("hint-dismiss"),f=document.getElementById("wordmark");if(f){const c=[{cls:"is-rippling",ms:1400},{cls:"is-playing",ms:1800},{cls:"is-dropping",ms:1600},{cls:"is-imploding",ms:1700}],v=700,M=()=>c.map(L=>L.cls),E=L=>{f.setAttribute("aria-label",L?"KINETICS — click to play title animation":"KINETICS — click to stop the title animation"),f.title=L?"Click to play":"Click to stop"};let b=!1,I=0;const k=()=>{const L=c[I];I=(I+1)%c.length,f.classList.remove(...M()),f.offsetWidth,f.classList.add(L.cls),x.wordmarkTimer=setTimeout(k,L.ms+v)};f.addEventListener("click",()=>{Ne||(b=!b,clearTimeout(x.wordmarkTimer),b?(I=0,E(!1),k()):(E(!0),f.classList.remove(...M())))})}n&&n.addEventListener("click",()=>{Mo()}),o&&o.addEventListener("click",()=>{dt()}),l&&l.addEventListener("click",()=>{dt()}),t&&(t.addEventListener("click",c=>{c.target.closest(".message-option")||c.target.closest("select")||Xn()}),t.querySelectorAll("select").forEach(c=>{c.addEventListener("change",Xn)})),d&&d.addEventListener("click",()=>{const c=document.getElementById("dock");c&&(c.classList.contains("collapsed")?ua():ca(),wn())}),p&&p.addEventListener("click",Bt);try{localStorage.getItem("artz-hint-seen")==="1"&&Bt()}catch{}sn=document.getElementById("status-fps");const D=document.getElementById("status-gpu");D&&(D.textContent=i.gpuPhysics?"GPU":Se?"WORKER":"CPU"),Ut(It(i.messageMode)),e&&(e.value=i.currentText,Tn(i.currentText),e.addEventListener("input",()=>{a&&a.value!==e.value&&(a.value=e.value),On(e.value)})),a&&(a.value=i.currentText,a.addEventListener("input",()=>{e&&e.value!==a.value&&(e.value=a.value),On(a.value)})),document.querySelectorAll(".message-option").forEach(c=>{c.addEventListener("click",()=>{yo(c.getAttribute("data-message-mode"))})}),document.querySelectorAll(".image-input").forEach(c=>{c.addEventListener("change",()=>{To(c.files&&c.files[0]),c.value=""})}),document.querySelectorAll(".theme-swatch").forEach(c=>{c.addEventListener("click",()=>{tt(),mt(),Ft(c.getAttribute("data-theme"))})}),document.querySelectorAll("#font-select, #drawer-font-select").forEach(c=>{c.value=i.currentFont,c.addEventListener("change",async()=>{tt(),mt(),await ia(c.value)})}),document.querySelectorAll(".capture-btn").forEach(c=>{c.addEventListener("click",Do)}),document.querySelectorAll(".share-btn").forEach(c=>{c.addEventListener("click",bo)}),document.querySelectorAll(".audio-btn").forEach(c=>{c.addEventListener("click",Eo)}),document.querySelectorAll(".preset-chip").forEach(c=>{c.addEventListener("click",async()=>{if(s.explosionStartTime>=0)return;const v=c.getAttribute("data-text");await cn(v),Lt(v),xt()})}),document.querySelectorAll(".emoji-chip").forEach(c=>{c.addEventListener("click",async()=>{const v=c.getAttribute("data-emoji");v&&(st("emoji"),tt(),mt(),i.activeEmoji=v,i.lastEmoji=v,Oe(v),zt(v),await ra(v))})})}function Yn(){if(Se){try{Se.terminate()}catch{}Se=null;for(const e of s.slots)e.inFlight=!1;s.sendQueue.length=0}}const vt=[1,1.25,1.5,2];let Po={level:vt.length-1,slowStreak:0,fastStreak:0};function Zn(e){const a=Math.min(window.devicePixelRatio,vt[e]);r.renderer.setPixelRatio(a),G.uPixelRatio.value=a}function Co(e){const a=Po;if(e>28)a.slowStreak++,a.fastStreak=0,a.slowStreak>=30&&(a.slowStreak=0,a.level>0&&(a.level--,Zn(a.level)));else if(e<16){a.fastStreak++,a.slowStreak=0;const n=vt.length-1;a.fastStreak>=120&&a.level<n&&Math.min(window.devicePixelRatio,vt[a.level+1])>Math.min(window.devicePixelRatio,vt[a.level])&&(a.fastStreak=0,a.level++,Zn(a.level))}else a.slowStreak=0,a.fastStreak=0}let un=null,mn=performance.now(),$t=16.67;function dn(){if(document.hidden){un=null;return}const e=performance.now(),a=e-mn;if(mn=e,a>0&&a<250&&($t+=(a-$t)*.15),un=requestAnimationFrame(dn),_t++,e-Kt>=500){if(sn){const w=`${Math.round(_t*1e3/(e-Kt))} FPS`;w!==r.lastFpsText&&(r.lastFpsText=w,sn.textContent=w)}_t=0,Kt=e}const n=r.clock.getElapsedTime(),o=Math.min(n-r.prevTime,.05);r.prevTime=n,Ka();const{keys:l,invMatrix:t,lastGestureEndTime:d}=x,{particles:p,camera:f}=r;if(p){l.ArrowUp&&(p.rotation.x-=h.rotationStep,x.lastGestureEndTime=performance.now()),l.ArrowDown&&(p.rotation.x+=h.rotationStep,x.lastGestureEndTime=performance.now()),l.ArrowLeft&&(p.rotation.y-=h.rotationStep,x.lastGestureEndTime=performance.now()),l.ArrowRight&&(p.rotation.y+=h.rotationStep,x.lastGestureEndTime=performance.now());const w=l.ArrowUp||l.ArrowDown||l.ArrowLeft||l.ArrowRight,V=performance.now()-d<h.autoReturnGracePeriodMs;if(!w&&!x.lastPinchDist&&!V&&!x.isDragging){const U=h.rotationAutoReturnLerp;p.rotation.x=At.lerp(p.rotation.x,0,U),p.rotation.y=At.lerp(p.rotation.y,0,U)}}if((l["+"]||l["="])&&(r.targetZ-=h.zoomSpeed,r.autoFit=!1),l["-"]&&(r.targetZ+=h.zoomSpeed,r.autoFit=!1),r.targetZ=At.clamp(r.targetZ,h.zoomMin,h.zoomMax),f.position.z=At.lerp(f.position.z,r.targetZ,h.zoomLerp),Math.abs(f.position.z-r.targetZ)<.005&&(f.position.z=r.targetZ),Math.abs(f.position.z-r.lastCamZ)>1e-6||Math.abs(f.aspect-r.lastCamAspect)>1e-6){const w=f.position.z*fn,V=w*f.aspect;f.left=-V,f.right=V,f.top=w,f.bottom=-w,f.updateProjectionMatrix(),G.uPointScale.value=h.pointSizeAttenuationScale/f.position.z,r.lastCamZ=f.position.z,r.lastCamAspect=f.aspect}if(!p){r.renderer.render(r.scene,f);return}if(x.pendingPointer){const w=x.pendingPointer;if(x.charge.active&&w.pointerId===x.charge.pointerId&&Math.hypot(w.clientX-x.charge.x0,w.clientY-x.charge.y0)>h.chargeCancelPx&&(x.charge.active=!1),De.hasPrevClient){const V=vn(),U=(f.right-f.left)/Math.max(V.width,1);De.speedU=Math.hypot(w.clientX-De.prevCX,w.clientY-De.prevCY)*U/Math.max(o,1e-4)}if(De.prevCX=w.clientX,De.prevCY=w.clientY,De.hasPrevClient=!0,xn(w.clientX,w.clientY),x.isDragging&&w.pointerType==="mouse"){const V=w.clientX-x.prevMouseX,U=w.clientY-x.prevMouseY;r.particles&&(r.particles.rotation.y+=V*.005,r.particles.rotation.x+=U*.005),x.prevMouseX=w.clientX,x.prevMouseY=w.clientY,x.lastGestureEndTime=performance.now()}x.pendingPointer=null}t.copy(p.matrixWorld).invert(),x.mouseLocal.copy(x.mouseWorld).applyMatrix4(t);const D=s.explosionStartTime>=0;if(D?G.uMouse.value.set(-1e3,-1e3,0):G.uMouse.value.copy(x.mouseLocal),D)kt(Ae)&&Ya(),x.charge.active=!1,x.charge.value=0,x.charge.release=null,x.tapRing.active=!1,x.tapRing.pending=null;else{if(x.charge.release){const U=x.charge.release;if(x.charge.release=null,Wn(U.clientX,U.clientY,Je),Je.x>-500){const O=h.rippleTapAmp+(h.rippleChargeAmp-h.rippleTapAmp)*U.charge;rn(Je.x,Je.y,O*(Ne?.5:1))}}const w=x.mouseLocal.x,V=x.mouseLocal.y;if(w>-500&&!x.isDragging&&De.speedU>h.rippleMoveSpeed&&performance.now()-De.lastEmitMs>h.rippleEmitIntervalMs){const U=Math.min(h.rippleMoveAmpMax,Math.max(h.rippleMoveAmpMin,De.speedU/h.rippleMoveAmpDiv));rn(w,V,U*(Ne?.5:1)),De.lastEmitMs=performance.now()}if(De.speedU=0,x.charge.active){const U=performance.now()-x.charge.t0;x.charge.value=Math.min(1,Math.max(0,(U-h.rippleTapGraceMs)/h.rippleChargeMs))}else x.charge.value!==0&&(x.charge.value=0)}const g=x.charge.active;if(he.visible=g,g!==he.prevCharging&&(he.prevCharging=g,he.el&&(he.el.classList.toggle("is-visible",g),he.stageEl&&he.stageEl.classList.toggle("is-charging",g))),he.elInner){const w=1+x.charge.value*h.cursorChargeScale;Math.abs(w-he.scale)>.001&&(he.scale=w,he.elInner.style.transform=`scale(${w})`)}Ua(Ae,o);const u=kt(Ae);if(G.uHasRipples.value=u?1:0,u){const w=G.uRipples.value;for(let V=0;V<wt;V++){const U=V*4;w[V].set(Ae[U],Ae[U+1],Ae[U+2],Ae[U+3])}}const c=x.tapRing;if(!D)if(c.pending){const w=c.pending;c.pending=null,Wn(w.clientX,w.clientY,Je),Je.x>-500&&(c.x=Je.x,c.y=Je.y,c.age=0,c.count=w.count,c.active=!0)}else c.active&&(c.age+=o,c.age>.55&&(c.active=!1));G.uTapRing.value.set(c.x,c.y,c.age,c.active?c.count:0);const v=p.geometry.attributes.position,M=v.array,E=v.count,{posHome:b,explosionOrigin:I,springDisp:k,springVel:L,randomDir:P,randomSpeed:R,funnelT:S,funnelRadialX:W,funnelRadialZ:z}=s;let T,H;Math.abs(o-r.prevDt)<1e-4?(T=r.prevKFrame,H=r.prevDampFrame):(T=h.springK*(o*60),H=Math.pow(h.springDamping,o*60),r.prevDt=o,r.prevKFrame=T,r.prevDampFrame=H);let y=-1,A=0;const m=s.activeStyle>=0?s.activeStyle:i.motionStyle,B=i.activeExpansionDuration||i.expansionDuration,q=i.activeContractionDuration||i.contractionDuration,F=i.activeMaxDist||i.explosionMaxDistMultiplier;if(s.explosionStartTime>=0)if(y=n-s.explosionStartTime,y>i.totalExplosionDuration){s.explosionStartTime=-1,s.motionToken++,k.fill(0),L.fill(0);for(const w of s.slots)w.needsReset=!0;s.springsActive=!1,s.settledFrames=0,i.afterglowStartTime=n,y=-1,M&&b&&(M.set(b),v.needsUpdate=!0,s.positionsDirty=!0),r.trailPoints&&!Ne&&(r.trailPoints.visible=!0),tt(),aa(!1),So()}else{(m===0||m===-1)&&y>=B+3&&!i.travelApplied&&(i.activeContractionDuration=i.contractionDuration||2,i.travelApplied=!0,i.audioEnabled&&Na(i.activeContractionDuration)),y>=B&&!i.embersSpawned&&(i.embersSpawned=!0,m!==5&&ao());const w=i.activeContractionDuration||i.contractionDuration;y<B?A=y/B:A=1-(y-B)/w}let j;if(s.explosionStartTime>=0?j=1:i.afterglowStartTime!=null?(j=Math.max(0,1-(n-i.afterglowStartTime)/h.afterglowDuration),j<=0&&(i.afterglowStartTime=null)):j=0,G.uExplosionActive.value=j,G.uTornadoActive.value=s.explosionStartTime>=0&&s.activeStyle===1?1:0,r.particles&&(r.particles.frustumCulled=A===0),r.particles&&!x.isDragging&&s.explosionStartTime>=0&&m===3&&y>=0&&y<=7.5){const w=y/7.5,V=Math.pow(Math.sin(Math.PI*w),1.2),U=.26*V,O=-.36*V;r.particles.rotation.x=U,r.particles.rotation.y=O,r.trailPoints&&(r.trailPoints.rotation.x=U,r.trailPoints.rotation.y=O)}if(G.uMotionStyle.value=m>=0?m:0,G.uExplosionElapsed.value=s.explosionStartTime>=0?y:-1,r.camera){const w=r.camera,V=w.top-w.bottom,U=w.right-w.left,O=Math.max(1,Math.min(U,V))*.205;G.uKnotScale.value=O,i.pattern.knotScale=O}if(i.gpuPhysics&&m!==5&&D)r.trailPoints&&(r.trailPoints.visible=!1),G.uGpuPhysics.value=1,G.uExpDuration.value=B,G.uDriftDuration.value=m===0||m===-1?3:0,G.uContractionDuration.value=q,G.uMaxDist.value=F,G.uSpinSpeed.value=i.pattern&&i.pattern.spinSpeed||5.2,G.uFunnelBottom.value=i.pattern&&i.pattern.funnelBottom||-22,G.uFunnelHeight.value=i.pattern&&i.pattern.funnelHeight||46,G.uFunnelCrownRadius.value=i.pattern&&i.pattern.funnelCrownRadius||22,G.uFunnelWaistRadius.value=i.pattern&&i.pattern.funnelWaistRadius||3.5,G.uFunnelTailRadius.value=i.pattern&&i.pattern.funnelTailRadius||.8,G.uFunnelWaistT.value=i.pattern&&i.pattern.funnelWaistT||.42,G.uFunnelCrownExp.value=i.pattern&&i.pattern.funnelCrownExp||1.4,G.uBreezeBlowDir.value=Pe&&Pe.blowDir||1,G.uBreezeIntensity.value=Pe&&Pe.intensity||1,G.uBreezeSwirl.value=Pe&&Pe.swirl!=null?Pe.swirl:0;else if(D||u||s.springsActive)if(G.uGpuPhysics.value=0,Se){let w=null;for(const V of s.slots)if(!V.inFlight){w=V;break}w&&(w.needsReset&&(w.posLive.set(s.explosionOrigin),w.springDisp.fill(0),w.springVel.fill(0),w.needsReset=!1),w.inFlight=!0,w.seq=s.seq++,s.sendQueue.push(w),Se.postMessage({type:"update",data:{posLive:w.posLive,springDisp:w.springDisp,springVel:w.springVel,count:E,dt:o,elapsed:y,ripples:Ae,kFrame:T,dampFrame:H,expansionDuration:B,driftDuration:m===0||m===3||m===-1?3:0,contractionDuration:q,explosionMaxDistMultiplier:F,knotScale:i.pattern.knotScale,breeze:Pe,sourceGeneration:s.sourceGeneration,motionToken:s.motionToken},seq:w.seq},[w.posLive.buffer,w.springDisp.buffer,w.springVel.buffer]))}else{const w=i.pattern,V={x:0,y:0,z:0},U=m===1&&w.funnelHeight&&S&&W&&z,O=I||b,ue=m===0||m===3||m===-1?3:0,ee=u?Ha(Ae,zn):0;let ne=0;y>=0&&m===5&&((Xe.initializedToken!==s.motionToken||Xe.count!==E)&&$n(Xe,b,O,E,w,s.motionToken),Va(Xe,b,o,y,w),Xe.predatorStrike.active&&!i.dodgeEmbersFired&&(i.dodgeEmbersFired=!0,na(Xe.predatorStrike)));for(let ae=0;ae<E;ae++){const C=ae*3,Y=C+1,_=C+2;let K,te,X;if(y>=0)if(m===1&&U)_n(ae,b[C],b[Y],b[_],S[ae],W[ae],z[ae],(R?R[ae]:1)*.35+.85,y,w,V),K=V.x,te=V.y,X=V.z;else if(m===2)Kn(ae,b[C],b[Y],b[_],(R?R[ae]:1)*.35+.85,y,Pe,V),K=V.x,te=V.y,X=V.z;else if(m===3)Qn(ae,b[C],b[Y],b[_],(R?R[ae]:1)*.35+.85,y,w,V),K=V.x,te=V.y,X=V.z;else if(m===4)pn(ae,b[C],b[Y],b[_],(R?R[ae]:1)*.35+.85,y,w,V),K=V.x,te=V.y,X=V.z;else if(m===5)K=Xe.pos[C],te=Xe.pos[Y],X=Xe.pos[_];else{const re=R[ae]*F;Nn(O[C],O[Y],O[_],P[C],P[Y],P[_],re,B,ue,q,y,V),K=V.x,te=V.y,X=V.z}else K=b[C],te=b[Y],X=b[_];const Q=M[C],N=M[Y],$=M[_];let ge=0,ve=0,Fe=0;ee>0&&(Wa(Q,N,$,zn,ee,St),ge=St.x,ve=St.y,Fe=St.z);const be=k[C],ie=k[Y],me=k[_],le=(L[C]+(ge-be)*T)*H,se=(L[Y]+(ve-ie)*T)*H,ye=(L[_]+(Fe-me)*T)*H;L[C]=le,L[Y]=se,L[_]=ye;const ce=be+le,de=ie+se,J=me+ye;k[C]=ce,k[Y]=de,k[_]=J;const pe=ce*ce+de*de+J*J+le*le+se*se+ye*ye;if(pe>ne&&(ne=pe),M[C]=K+ce,M[Y]=te+de,M[_]=X+J,y>=0){const re=M[C]-O[C],fe=M[Y]-O[Y],Te=M[_]-O[_],we=re*re+fe*fe+Te*Te;we>Ct&&(Ct=we)}}!D&&!u&&ne<1e-10&&(k.fill(0),L.fill(0),M.set(b),s.springsActive=!1),i.actualTravelRadius=Math.sqrt(Ct),v.needsUpdate=!0,s.positionsDirty=!0}else G.uGpuPhysics.value=0;no(),oo(o),r.renderer.render(r.scene,f),Co($t)}async function Fo(){r.scene=new ha,r.camera=new ga(-1,1,1,-1,-600,600),r.camera.position.z=r.targetZ,r.renderer=new va({antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),r.renderer.setClearColor(h.clearColor,1);const e=r.renderer.domElement;if(e.setAttribute("role","img"),e.setAttribute("aria-label","Kinetic particle sculpture — interactive particle animation"),e.addEventListener("webglcontextlost",u=>{u.preventDefault(),nt("WebGL context lost — attempting restoration...")},!1),e.addEventListener("webglcontextrestored",async()=>{nt("WebGL context restored"),await We(i.currentText,!1)},!1),document.getElementById("stage").appendChild(e),Tt(),!(new URLSearchParams(window.location.search).get("noworker")==="1"))try{Se=new Worker(new URL("/ParticlesSimulations/assets/physics.worker-BzDqSE6a.js",import.meta.url),{type:"module"}),Se.onmessage=function(u){const{type:c,seq:v,posLive:M,springDisp:E,springVel:b,travelRadius:I,predatorStrike:k,sourceGeneration:L,motionToken:P}=u.data;if(c==="randomized"){if(u.data.sourceGeneration!==s.sourceGeneration||u.data.motionToken!==s.motionToken)return;s.randomized={dirs:u.data.dirs,style:u.data.style},s.activeStyle=u.data.style;return}if(c==="update"){let R=-1;for(let z=0;z<s.sendQueue.length;z++)if(s.sendQueue[z].seq===v){R=z;break}if(R===-1)return;const S=s.sendQueue.splice(R,1)[0];if(S.inFlight=!1,S.posLive=M,S.springDisp=E,S.springVel=b,L!==s.sourceGeneration||P!==s.motionToken)return;typeof I=="number"&&I>0&&(i.actualTravelRadius=I),k&&!i.dodgeEmbersFired&&(i.dodgeEmbersFired=!0,na(k));const W=r.particles&&r.particles.geometry.attributes.position;W&&W.array.length===M.length&&(u.data.settled&&s.explosionStartTime<0&&!kt(Ae)?s.springsActive&&(W.array.set(M),W.needsUpdate=!0,s.positionsDirty=!0,++s.settledFrames>=2&&(s.springsActive=!1)):(s.settledFrames=0,s.springsActive=!0,W.array.set(M),W.needsUpdate=!0,s.positionsDirty=!0))}},Se.onerror=()=>{console.error("Physics worker error — switching to CPU fallback."),Yn()},Se.onmessageerror=()=>{console.error("Physics worker message error — switching to CPU fallback."),Yn()}}catch(u){console.error("Failed to initialize physics Web Worker:",u)}const n=window.location.search||(window.location.hash.includes("?")?window.location.hash.substring(window.location.hash.indexOf("?")):""),o=new URLSearchParams(n),l=o.get("text")||o.get("t")||o.get("emoji")||"Bring your message!",t=o.get("theme")||"ember",d=o.get("font")||"Outfit",p=o.get("preset");await gn(d,250),o.get("gpu")==="0"&&(i.gpuPhysics=!1),i.currentText=l,i.currentTheme=t,i.currentFont=d,h.emojiOptions.includes(l)?(i.activeEmoji=l,i.lastEmoji=l,i.messageMode="emoji",i.lastText="Bring your message!"):(i.messageMode="text",i.lastText=l);const D=l.toUpperCase(),g=p?p.toUpperCase():h.presets[D]&&D!=="DEFAULT"?D:null;g&&h.presets[g]?(Ft(t,!1),await We(i.currentText,!1),await cn(g,!1),Lt(g)):h.presets[D]&&D!=="DEFAULT"?(await cn(D,!1),Lt(D)):(Ft(t,!1),await We(i.currentText,!1)),Ro(),st(i.messageMode),he.el=document.getElementById("cursor-ring"),he.elInner=he.el?he.el.firstElementChild:null,he.stageEl=document.getElementById("stage"),window.addEventListener("pointermove",u=>{x.pendingPointer={clientX:u.clientX,clientY:u.clientY,pointerType:u.pointerType,pointerId:u.pointerId},kn(u)}),window.addEventListener("pointerdown",so),window.addEventListener("pointerdown",kn),window.addEventListener("pointerdown",u=>{qt(u)||Bt()}),window.addEventListener("keydown",u=>{(u.key===" "||u.key.startsWith("Arrow")||u.key==="+"||u.key==="-"||u.key==="=")&&Bt()}),window.addEventListener("pointerup",Gn),window.addEventListener("pointercancel",Gn),window.addEventListener("pointerleave",()=>{x.mouseWorld.set(-1e3,-1e3,0),G.uMouse.value.set(-1e3,-1e3,0),x.isDragging=!1,x.charge.active=!1,x.charge.release=null}),window.addEventListener("touchstart",lo,{passive:!1}),window.addEventListener("touchmove",co,{passive:!1}),window.addEventListener("touchend",uo),window.addEventListener("resize",Tt),window.addEventListener("keydown",u=>{if(u.key==="Escape"){const c=document.getElementById("drawer");if(c&&c.classList.contains("open")){dt();return}}x.keys[u.key]=!0,(u.code==="Space"||u.key.startsWith("Arrow"))&&document.activeElement.tagName!=="INPUT"&&document.activeElement.tagName!=="SELECT"&&(u.preventDefault(),u.code==="Space"&&s.explosionStartTime<0&&(oa(),xt()))}),window.addEventListener("keyup",u=>x.keys[u.key]=!1),window.addEventListener("popstate",async()=>{const u=new URLSearchParams(window.location.search),c=u.get("t")||"Bring your message!",v=u.get("theme")||"ember",M=u.get("font")||"Outfit";i.currentText=c,i.currentTheme=v,i.currentFont=M;const E=h.emojiOptions.includes(c);i.activeEmoji=E?c:null,E?i.lastEmoji=c:i.lastText=c,st(E?"emoji":"text"),zt(c),Ft(v,!1),E?(Oe(c),await We(c,!1)):await ia(M,!1);const b=c.toUpperCase();h.presets[b]&&b!=="DEFAULT"?Lt(b):tt(),Oe(i.activeEmoji)}),document.addEventListener("visibilitychange",()=>{!document.hidden&&un===null&&(r.prevTime=r.clock.getElapsedTime(),mn=performance.now(),dn())}),dn(),window.__artzReady=!0}window.__artzDebug={_render:()=>r,triggerExplosion:xt,get particleCount(){return s.posLive?s.posLive.length/3:0},get usingWorker(){return!!Se},get usingGpu(){return i.gpuPhysics},get springsActive(){return s.springsActive},get workerDispatches(){return s.seq},get geometryCount(){return r.renderer?r.renderer.info.memory.geometries:-1},get textureCount(){return r.renderer?r.renderer.info.memory.textures:-1},get renderCalls(){return r.renderer?r.renderer.info.render.calls:-1},snapshot(e=96){var d;const a=s.posHome,n=s.explosionOrigin,o=Math.min(e*3,a?a.length:0);let l=(d=r.particles)==null?void 0:d.geometry.attributes.position.array;const t=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&t!==5&&s.explosionStartTime>=0&&a){const p=r.clock.getElapsedTime()-s.explosionStartTime,f=i.activeExpansionDuration||i.expansionDuration,D=i.activeContractionDuration||i.contractionDuration,g=i.activeMaxDist||i.explosionMaxDistMultiplier,u=t===0||t===3||t===-1?3:0,c={x:0,y:0,z:0},v=new Float32Array(o);for(let M=0;M<o/3;M++){const E=M*3,b=E+1,I=E+2;if(t===1)_n(M,a[E],a[b],a[I],s.funnelT?s.funnelT[M]:0,s.funnelRadialX?s.funnelRadialX[M]:0,s.funnelRadialZ?s.funnelRadialZ[M]:0,(s.randomSpeed?s.randomSpeed[M]:1)*.35+.85,p,i.pattern,c);else if(t===2)Kn(M,a[E],a[b],a[I],(s.randomSpeed?s.randomSpeed[M]:1)*.35+.85,p,Pe,c);else if(t===3)Qn(M,a[E],a[b],a[I],(s.randomSpeed?s.randomSpeed[M]:1)*.35+.85,p,i.pattern,c);else if(t===4)pn(M,a[E],a[b],a[I],(s.randomSpeed?s.randomSpeed[M]:1)*.35+.85,p,i.pattern,c);else{const k=(s.randomSpeed?s.randomSpeed[M]:1)*g,L=n||a;Nn(L[E],L[b],L[I],s.randomDir?s.randomDir[E]:0,s.randomDir?s.randomDir[b]:0,s.randomDir?s.randomDir[I]:0,k,f,u,D,p,c)}v[E]=c.x,v[b]=c.y,v[I]=c.z}l=v}return{position:l?Array.from(l.slice(0,o)):[],home:a?Array.from(a.slice(0,o)):[],explosionOrigin:n?Array.from(n.slice(0,o)):[],funnelT:s.funnelT?Array.from(s.funnelT.slice(0,e)):[],activeStyle:s.activeStyle,funnelProfile:{height:i.pattern.funnelHeight||0,bottom:i.pattern.funnelBottom||0,tailRadius:Pt(.05,i.pattern),waistRadius:Pt(.5,i.pattern),crownRadius:Pt(.95,i.pattern),fadeStart:i.pattern.funnelFadeStart||0,fadeEnd:i.pattern.funnelFadeEnd||0},rotation:r.particles?[r.particles.rotation.x,r.particles.rotation.y,r.particles.rotation.z]:[0,0,0],sourceGeneration:s.sourceGeneration,motionToken:s.motionToken,explosionActive:s.explosionStartTime>=0,elapsed:s.explosionStartTime>=0?r.clock.getElapsedTime()-s.explosionStartTime:-1,expDuration:i.activeExpansionDuration||i.expansionDuration,conDuration:i.activeContractionDuration||i.contractionDuration,randomized:s.randomized?{style:s.randomized.style,dirs:Array.from(s.randomized.dirs)}:{style:-1,dirs:[]}}},triggerExplosion:xt,get rippleCount(){let e=0;for(let a=3;a<Ae.length;a+=4)Ae[a]>0&&e++;return e},get ripples(){return Array.from(Ae)},get charge(){return{active:x.charge.active,value:x.charge.value}},get cursor(){return{visible:he.visible,scale:he.scale}},get tapRing(){return{active:x.tapRing.active,count:x.tapRing.count}},emitTestRipple(e,a,n){rn(e,a,n)},rippleProfile(e){return Jn(e)}};Fo();
