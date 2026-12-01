import{V as wn,C as ao,S as io,O as ro,W as so,a as Ve,B as Nt,b as xe,D as dt,c as $t,A as Ft,P as Qt,N as lo,d as co,L as Mn,e as uo,M as wt,f as mo}from"./three-DsYxzsj3.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const t of l)if(t.type==="childList")for(const d of t.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const t={};return l.integrity&&(t.integrity=l.integrity),l.referrerPolicy&&(t.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?t.credentials="include":l.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(l){if(l.ep)return;l.ep=!0;const t=n(l);fetch(l.href,t)}})();const po=`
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
`,fo=`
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
`,ho=`
attribute float aLife;
varying float vLife;

void main() {
    vLife = aLife;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.5 + 3.0 * aLife);
}
`,go=`
varying float vLife;

void main() {
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
    if (r > 1.0) discard;
    float a = (1.0 - r) * vLife;
    vec3 c = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.95, 0.7), vLife);
    gl_FragColor = vec4(c, a);
}
`;let ct=null,jt=null;function vo(){return!ct&&(window.AudioContext||window.webkitAudioContext)&&(ct=new(window.AudioContext||window.webkitAudioContext)),ct&&ct.state==="suspended"&&ct.resume(),ct}function Le(e){if(jt)return jt;const o=e.sampleRate*2,n=e.createBuffer(1,o,e.sampleRate),a=n.getChannelData(0);for(let l=0;l<o;l++)a[l]=Math.random()*2-1;return jt=n,n}function yo(e,o){const n=vo();if(!n)return;const a=typeof e=="object"&&e!==null?e:{soundDuration:e||o},l=a.motionStyle!=null?a.motionStyle:typeof state<"u"&&state&&state.motionStyle!=null?state.motionStyle:0,t=n.currentTime,d=n.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(.6,t+.02),d.connect(n.destination);const f=a.soundDuration||o||1.5,x=a.soundPitch||140,B=a.soundType||"sine";if(l===1){const w=n.createBufferSource();w.buffer=Le(n),w.loop=!0;const F=n.createBiquadFilter();F.type="bandpass",F.frequency.setValueAtTime(60,t),F.frequency.linearRampToValueAtTime(180,t+3.5),F.frequency.exponentialRampToValueAtTime(580,t+6),F.frequency.linearRampToValueAtTime(320,t+8),F.frequency.linearRampToValueAtTime(220,t+11.5),F.frequency.exponentialRampToValueAtTime(45,t+15),F.Q.value=2.8;const E=n.createGain();E.gain.setValueAtTime(1e-4,t),E.gain.exponentialRampToValueAtTime(.18,t+3),E.gain.linearRampToValueAtTime(.38,t+6),E.gain.linearRampToValueAtTime(.24,t+11.5),E.gain.exponentialRampToValueAtTime(1e-4,t+15),w.connect(F),F.connect(E),E.connect(d),w.start(t),w.stop(t+15+.1),setTimeout(()=>{try{w.disconnect(),F.disconnect(),E.disconnect(),d.disconnect()}catch{}},(15+.2)*1e3);return}if(l===2){const w=a&&a.pattern||{},F=w.blowDir!=null?w.blowDir:1,E=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;if(E){const k=F>0?1:-1;E.pan.setValueAtTime(-.4*k,t),E.pan.linearRampToValueAtTime(.65*k,t+6),E.pan.linearRampToValueAtTime(0,t+10.5),E.connect(d)}const G=E||d,q=n.createBufferSource();q.buffer=Le(n),q.loop=!0;const R=n.createBiquadFilter();R.type="bandpass",R.frequency.setValueAtTime(160,t),R.frequency.linearRampToValueAtTime(260,t+2.5),R.frequency.exponentialRampToValueAtTime(740,t+5.5),R.frequency.linearRampToValueAtTime(320,t+9.8),R.frequency.exponentialRampToValueAtTime(60,t+12),R.Q.value=1.3;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.12,t+1.2),W.gain.linearRampToValueAtTime(.15,t+2.5),W.gain.linearRampToValueAtTime(.38,t+5.5),W.gain.linearRampToValueAtTime(.1,t+9.8),W.gain.exponentialRampToValueAtTime(1e-4,t+12);const I=n.createOscillator();I.type="sine",I.frequency.setValueAtTime(8.5,t),I.frequency.linearRampToValueAtTime(14,t+5.5),I.frequency.linearRampToValueAtTime(4,t+12);const g=n.createGain();g.gain.setValueAtTime(.04,t),g.gain.linearRampToValueAtTime(.1,t+5.5),g.gain.linearRampToValueAtTime(0,t+9.8),I.connect(g),g.connect(W.gain),q.connect(R),R.connect(W),W.connect(G),q.start(t),q.stop(t+12+.1),I.start(t),I.stop(t+12+.1);const y=n.createOscillator();y.type="sine",y.frequency.setValueAtTime(587.33,t+9.8),y.frequency.exponentialRampToValueAtTime(440,t+12);const z=n.createGain();z.gain.setValueAtTime(1e-4,t+9.8),z.gain.exponentialRampToValueAtTime(.06,t+10.3),z.gain.exponentialRampToValueAtTime(1e-4,t+12),y.connect(z),z.connect(G),y.start(t+9.8),y.stop(t+12+.1),setTimeout(()=>{try{q.disconnect(),R.disconnect(),W.disconnect(),I.disconnect(),g.disconnect(),y.disconnect(),z.disconnect(),E&&E.disconnect(),d.disconnect()}catch{}},(12+.2)*1e3);return}if(l===3){const w=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;w&&(w.pan.setValueAtTime(-.75,t),w.pan.linearRampToValueAtTime(.75,t+7.5),w.connect(d));const F=w||d,E=n.createOscillator();E.type="sine",E.frequency.setValueAtTime(32,t),E.frequency.linearRampToValueAtTime(48,t+2.5),E.frequency.linearRampToValueAtTime(58,t+4.2),E.frequency.linearRampToValueAtTime(36,t+5.8),E.frequency.exponentialRampToValueAtTime(20,t+7.5);const G=n.createGain();G.gain.setValueAtTime(1e-4,t),G.gain.exponentialRampToValueAtTime(.24,t+2),G.gain.linearRampToValueAtTime(.48,t+4.2),G.gain.linearRampToValueAtTime(.18,t+5.8),G.gain.exponentialRampToValueAtTime(1e-4,t+7.5),E.connect(G),G.connect(F),E.start(t),E.stop(t+7.5+.1);const q=n.createBufferSource();q.buffer=Le(n),q.loop=!0;const R=n.createBiquadFilter();R.type="lowpass",R.frequency.setValueAtTime(140,t),R.frequency.exponentialRampToValueAtTime(420,t+2.2),R.frequency.exponentialRampToValueAtTime(1250,t+4.2),R.frequency.linearRampToValueAtTime(550,t+5.6),R.frequency.exponentialRampToValueAtTime(75,t+7.5),R.Q.value=1.1;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.18,t+1.8),W.gain.linearRampToValueAtTime(.52,t+4.2),W.gain.linearRampToValueAtTime(.22,t+5.6),W.gain.exponentialRampToValueAtTime(1e-4,t+7.5),q.connect(R),R.connect(W),W.connect(F),q.start(t),q.stop(t+7.5+.1);const I=n.createBufferSource();I.buffer=Le(n),I.loop=!0;const g=n.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(1400,t),g.frequency.exponentialRampToValueAtTime(2400,t+3.8),g.frequency.exponentialRampToValueAtTime(3200,t+4.6),g.frequency.linearRampToValueAtTime(1800,t+6),g.frequency.exponentialRampToValueAtTime(600,t+7.5),g.Q.value=1.4;const y=n.createGain();y.gain.setValueAtTime(1e-4,t),y.gain.exponentialRampToValueAtTime(.04,t+2.5),y.gain.linearRampToValueAtTime(.38,t+4.4),y.gain.linearRampToValueAtTime(.26,t+5.4),y.gain.exponentialRampToValueAtTime(1e-4,t+7.5),I.connect(g),g.connect(y),y.connect(F),I.start(t),I.stop(t+7.5+.1);const z=n.createBufferSource();z.buffer=Le(n),z.loop=!0;const k=n.createBiquadFilter();k.type="bandpass",k.frequency.setValueAtTime(700,t+4.5),k.frequency.exponentialRampToValueAtTime(280,t+6.2),k.frequency.exponentialRampToValueAtTime(90,t+7.5),k.Q.value=1.8;const v=n.createGain();v.gain.setValueAtTime(1e-4,t),v.gain.setValueAtTime(1e-4,t+4.5),v.gain.linearRampToValueAtTime(.18,t+5.5),v.gain.exponentialRampToValueAtTime(1e-4,t+7.5),z.connect(k),k.connect(v),v.connect(F),z.start(t+4.5),z.stop(t+7.5+.1),setTimeout(()=>{try{E.disconnect(),G.disconnect(),q.disconnect(),R.disconnect(),W.disconnect(),I.disconnect(),g.disconnect(),y.disconnect(),z.disconnect(),k.disconnect(),v.disconnect(),w&&w.disconnect(),d.disconnect()}catch{}},(7.5+.2)*1e3);return}if(l===4){const w=n.createOscillator();w.type="sine",w.frequency.setValueAtTime(42,t),w.frequency.exponentialRampToValueAtTime(64,t+2.6),w.frequency.linearRampToValueAtTime(54,t+9.2),w.frequency.exponentialRampToValueAtTime(44,t+11.8),w.frequency.exponentialRampToValueAtTime(30,t+14);const F=n.createGain();F.gain.setValueAtTime(1e-4,t),F.gain.exponentialRampToValueAtTime(.28,t+2.6),F.gain.linearRampToValueAtTime(.24,t+9.2),F.gain.linearRampToValueAtTime(.12,t+11.8),F.gain.exponentialRampToValueAtTime(1e-4,t+14);const E=n.createOscillator();E.type="sine",E.frequency.value=1.05;const G=n.createGain();G.gain.setValueAtTime(1e-4,t),G.gain.linearRampToValueAtTime(.06,t+2.6),G.gain.linearRampToValueAtTime(.05,t+9.2),G.gain.linearRampToValueAtTime(0,t+11.8),E.connect(G),G.connect(F.gain),w.connect(F),F.connect(d),w.start(t),w.stop(t+14+.1),E.start(t),E.stop(t+14+.1);const q=n.createBufferSource();q.buffer=Le(n),q.loop=!0;const R=n.createBiquadFilter();R.type="bandpass",R.frequency.setValueAtTime(110,t),R.frequency.exponentialRampToValueAtTime(340,t+2.6),R.frequency.linearRampToValueAtTime(420,t+6),R.frequency.linearRampToValueAtTime(280,t+9.2),R.frequency.exponentialRampToValueAtTime(95,t+14),R.Q.value=1.8;const W=n.createGain();W.gain.setValueAtTime(1e-4,t),W.gain.exponentialRampToValueAtTime(.24,t+2.6),W.gain.linearRampToValueAtTime(.26,t+6.2),W.gain.linearRampToValueAtTime(.16,t+9.2),W.gain.exponentialRampToValueAtTime(1e-4,t+14),q.connect(R),R.connect(W),W.connect(d),q.start(t),q.stop(t+14+.1);const I=n.createBufferSource();I.buffer=Le(n),I.loop=!0;const g=n.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(750,t),g.frequency.exponentialRampToValueAtTime(1350,t+5.8),g.frequency.linearRampToValueAtTime(980,t+9.2),g.frequency.exponentialRampToValueAtTime(420,t+14),g.Q.value=2.4;const y=n.createGain();y.gain.setValueAtTime(1e-4,t),y.gain.exponentialRampToValueAtTime(.09,t+2.6),y.gain.linearRampToValueAtTime(.13,t+6),y.gain.linearRampToValueAtTime(.06,t+10.5),y.gain.exponentialRampToValueAtTime(1e-4,t+14),I.connect(g),g.connect(y),y.connect(d),I.start(t),I.stop(t+14+.1);const z=t+11.8,k=n.createOscillator();k.type="triangle",k.frequency.setValueAtTime(587.33,z),k.frequency.exponentialRampToValueAtTime(440,z+1.5);const v=n.createGain();v.gain.setValueAtTime(1e-4,z),v.gain.exponentialRampToValueAtTime(.1,z+.08),v.gain.exponentialRampToValueAtTime(1e-4,t+14),k.connect(v),v.connect(d),k.start(z),k.stop(t+14+.1),setTimeout(()=>{try{w.disconnect(),F.disconnect(),E.disconnect(),G.disconnect(),q.disconnect(),R.disconnect(),W.disconnect(),I.disconnect(),g.disconnect(),y.disconnect(),k.disconnect(),v.disconnect(),d.disconnect()}catch{}},(14+.2)*1e3);return}if(l===5){const w=a&&a.pattern||{},F=w.flockLaunchDir!=null&&w.flockLaunchDir<0?-1:1,E=w.flockSwirlDir!=null&&w.flockSwirlDir<0?-1:1,G=w.flockStrike1T!=null?w.flockStrike1T:3.8,q=w.flockStrike2T!=null?w.flockStrike2T:7.2,R=typeof n.createStereoPanner=="function"?n.createStereoPanner():null;R&&(R.pan.setValueAtTime(-.55*F,t),R.pan.linearRampToValueAtTime(.65*F,t+3.2),R.pan.linearRampToValueAtTime(-.6*F*E,t+6.5),R.pan.linearRampToValueAtTime(.5*F,t+9.5),R.pan.linearRampToValueAtTime(0,t+12.5),R.connect(d));const W=R||d,I=n.createBufferSource();I.buffer=Le(n),I.loop=!0;const g=n.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(190,t),g.frequency.linearRampToValueAtTime(480,t+2.2),g.frequency.linearRampToValueAtTime(620,t+5.2),g.frequency.linearRampToValueAtTime(420,t+9.2),g.frequency.linearRampToValueAtTime(220,t+12),g.frequency.exponentialRampToValueAtTime(75,t+14),g.Q.value=1.25;const y=n.createGain();y.gain.setValueAtTime(1e-4,t),y.gain.exponentialRampToValueAtTime(.22,t+1.8),y.gain.linearRampToValueAtTime(.3,t+5),y.gain.linearRampToValueAtTime(.24,t+9.5),y.gain.linearRampToValueAtTime(.1,t+12),y.gain.exponentialRampToValueAtTime(1e-4,t+14);const z=n.createOscillator();z.type="sine",z.frequency.setValueAtTime(7.5,t),z.frequency.linearRampToValueAtTime(10.5,t+5),z.frequency.linearRampToValueAtTime(5,t+12);const k=n.createGain();k.gain.setValueAtTime(.05,t),k.gain.linearRampToValueAtTime(.09,t+5),k.gain.linearRampToValueAtTime(.01,t+12),z.connect(k),k.connect(y.gain),I.connect(g),g.connect(y),y.connect(W),I.start(t),I.stop(t+14+.1),z.start(t),z.stop(t+14+.1);const v=n.createBufferSource();v.buffer=Le(n),v.loop=!0;const U=n.createBiquadFilter();U.type="bandpass",U.frequency.setValueAtTime(1350,t),U.frequency.linearRampToValueAtTime(2200,t+4.5),U.frequency.linearRampToValueAtTime(1600,t+9.5),U.frequency.exponentialRampToValueAtTime(600,t+14),U.Q.value=1.8;const X=n.createGain();X.gain.setValueAtTime(1e-4,t),X.gain.exponentialRampToValueAtTime(.07,t+2),X.gain.linearRampToValueAtTime(.11,t+5),X.gain.linearRampToValueAtTime(.04,t+11.5),X.gain.exponentialRampToValueAtTime(1e-4,t+14),v.connect(U),U.connect(X),X.connect(W),v.start(t),v.stop(t+14+.1);const _=[];[G,q].forEach(Y=>{const S=t+Math.max(.2,Y-.15),L=.75,K=n.createBufferSource();K.buffer=Le(n),K.loop=!0;const Z=n.createBiquadFilter();Z.type="bandpass",Z.frequency.setValueAtTime(1800,S),Z.frequency.exponentialRampToValueAtTime(340,S+L),Z.Q.value=2;const te=n.createGain();te.gain.setValueAtTime(1e-4,S),te.gain.exponentialRampToValueAtTime(.24,S+.18),te.gain.exponentialRampToValueAtTime(1e-4,S+L),K.connect(Z),Z.connect(te),te.connect(W),K.start(S),K.stop(S+L+.05),_.push(K,Z,te)}),setTimeout(()=>{try{I.disconnect(),g.disconnect(),y.disconnect(),z.disconnect(),k.disconnect(),v.disconnect(),U.disconnect(),X.disconnect(),_.forEach(Y=>Y.disconnect()),R&&R.disconnect(),d.disconnect()}catch{}},(14+.2)*1e3);return}const A=Math.max(1.8,f),c=n.createBufferSource();c.buffer=Le(n);const m=n.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(1200,t),m.frequency.exponentialRampToValueAtTime(180,t+.25),m.Q.value=1.2;const p=n.createGain();p.gain.setValueAtTime(.75,t),p.gain.exponentialRampToValueAtTime(.001,t+.35),c.connect(m),m.connect(p),p.connect(d),c.start(t),c.stop(t+.4);const D=n.createBufferSource();D.buffer=Le(n),D.loop=!0;const T=n.createBiquadFilter();T.type="lowpass",T.frequency.setValueAtTime(450,t),T.frequency.exponentialRampToValueAtTime(65,t+A);const P=n.createGain();P.gain.setValueAtTime(.65,t),P.gain.exponentialRampToValueAtTime(1e-4,t+A),D.connect(T),T.connect(P),P.connect(d),D.start(t),D.stop(t+A+.05);const b=n.createOscillator();b.type=B||"sine",b.frequency.setValueAtTime(Math.max(x,120),t),b.frequency.exponentialRampToValueAtTime(26,t+Math.min(1.2,A));const C=n.createGain();C.gain.setValueAtTime(.7,t),C.gain.exponentialRampToValueAtTime(.001,t+A),b.connect(C),C.connect(d),b.start(t),b.stop(t+A+.05),setTimeout(()=>{try{c.disconnect(),m.disconnect(),p.disconnect(),D.disconnect(),T.disconnect(),P.disconnect(),b.disconnect(),C.disconnect(),d.disconnect()}catch{}},(A+.1)*1e3)}function Et(e,o){o.funnelBottom,o.funnelHeight;const n=o.funnelWaistT!=null?o.funnelWaistT:o.funnelWaistU||.42,a=o.funnelTailRadius!=null?o.funnelTailRadius:.8,l=o.funnelWaistRadius!=null?o.funnelWaistRadius:3.5,t=o.funnelCrownRadius!=null?o.funnelCrownRadius:22,d=o.funnelCrownExp||1.4;if(e<=n){const f=e/Math.max(.01,n);return a+(l-a)*(f*f)}else{const f=(e-n)/Math.max(.01,1-n);return l+(t-l)*Math.pow(f,d)}}const An=.06081006264583979;function Un(e,o,n,a,l,t,d,f,x,B,A){const c=Et(l,B),m=Math.atan2(d,t),p=Math.sqrt(o*o+a*a),D=3.5,T=B.vortexDuration||4.5,P=B.equilibriumDuration||3.5,b=3.5,C=14+.55*p,V=B.funnelBottom||-22,w=B.funnelHeight||46,F=.12*Math.sin(3*m-4.2*x+2.5*l),E=.08*Math.cos(5*m+6*x-3.8*l),G=.06*Math.sin(x*7.5+e*.03),q=1+F+E+G,R=(4+15/(p+4.5))*f,W=((B.spinSpeed||5.2)*2.8+4.5*(1-l))*f;if(x<D){const I=x/D,g=I*I*I*(I*(I*6-15)+10),y=(1-g)*p+g*C,z=m+R*(.6*x+.2*(x*x/D)),k=Math.cos(z)*y,v=(1-g)*n+g*(V+.022*y*y+3*(l-.5)),U=Math.sin(z)*y;return A?(A.x=k,A.y=v,A.z=U,A):{x:k,y:v,z:U}}else if(x<D+T){const I=x-D,g=I/T,y=g*g*(3-2*g),z=m+R*(.8*D),k=I+.6*T/Math.PI*(1-Math.cos(Math.PI*I/T)),v=z+W*1.25*k,U=(1-y)*C+y*(c*q),X=2.8*Math.sin(1.8*x+2.2*l)*l*y,_=2.4*Math.cos(1.5*x+1.8*l)*l*y,Y=X+Math.cos(v)*U,S=(1-y)*(V+.022*C*C)+y*(V+w*l)+5.5*Math.sin(g*Math.PI)*l,L=_+Math.sin(v)*U;return A?(A.x=Y,A.y=S,A.z=L,A):{x:Y,y:S,z:L}}else if(x<D+T+P){const I=x-(D+T),g=I/P,y=1+.75*Math.sin(Math.PI*g)+.35*g,z=m+R*(.8*D),k=T+1.2*T/Math.PI,v=z+W*1.25*k,U=I-.2/2.4*(Math.cos(2.4*I)-1),X=v+W*1.1*U,_=c*q*y,Y=2.8*Math.sin(1.8*(D+T)+2.2*l)*l*(1-.4*g),S=2.4*Math.cos(1.5*(D+T)+1.8*l)*l*(1-.4*g),L=Y+Math.cos(X)*_,K=V+w*l+(1-g)*2*l,Z=S+Math.sin(X)*_;return A?(A.x=L,A.y=K,A.z=Z,A):{x:L,y:K,z:Z}}else{const I=x-(D+T+P),g=Math.min(1,I/b),y=m+R*(.8*D),z=T+1.2*T/Math.PI,k=y+W*1.25*z,v=P-.2/2.4*(Math.cos(2.4*P)-1),U=k+W*1.1*v,X=.85*I-.275*(I*I/b),_=U+W*1.1*X,Y=c*q*(1-g)+C*g,S=(V+w*l)*(1-g)+(V+.022*C*C+3*(l-.5))*g,L=Math.cos(_)*Y,K=S,Z=Math.sin(_)*Y,te=.35*g+.65*Math.pow(g,2.2),Q=(1-te)*L+te*o,u=(1-te)*K+te*n,H=(1-te)*Z+te*a;return A?(A.x=Q,A.y=u,A.z=H,A):{x:Q,y:u,z:H}}}function Wn(e,o,n,a,l,t,d,f){const x=d||{},B=x.blowDir!=null?x.blowDir:1,A=x.intensity!=null?x.intensity:1,c=x.turbAmp!=null?x.turbAmp:.85+.45*A,m=x.billowFreq!=null?x.billowFreq:.22;x.windTilt!=null&&x.windTilt;const p=2.5,D=4.5,T=2.8,P=2.2,b=e*37.119%100/100,C=e*61.19%100/100,V=e*83.11%100/100,w=e*53.17%100/100,F=t*l;let E=Math.min(1,t/.6);E=E*E*(3-2*E);const G=Math.pow(Math.max(0,(n+12)/24),1.3),q=2.2*Math.sin(2.8*F-.12*o+b*1.5)+.8*Math.sin(5.5*F+C*3.14159),R=G*q*B*A*E,W=Math.abs(Math.sin(8.5*F+w*6.28))*.45*G*A*E,I=Math.sin(1.8*F+b*6.28)*1.5*G*A*E;let g=o+R,y=n+W,z=a+I;if(t>p){const X=t-p,Y=(B>0?o+45:45-o)*.008+C*.35+V*.15,S=Math.max(0,X-Y);let L=Math.min(1,S/1.2);L=L*L*(3-2*L);const K=D+T,Z=Math.min(1,S/K),te=Z*(2-Z),Q=Math.sin(Math.min(Math.PI,Z*Math.PI));if(L>0){const u=b,O=(3.2+V*1.8)*F+C*6.28;let $=0,ne=0,N=0;if(u<.45){const oe=.7+.6*V+.3*Math.sin(.15*o+b*6.28),J=(30+10*C)*A*oe;$=B*(J*te);const ee=(4+4.5*C)*Math.sin(m*(o+B*$*.35)-2.8*F+b*6.28),me=(1.5+1.2*w)*Math.sin(.35*o-4.2*F+V*6.28),pe=(6+8*V)*Q;ne=Math.max(0,pe+(ee+me)*Q*c);const Me=(4+4.5*w)*Math.cos(m*(o+B*$*.3)-2.4*F+C*6.28),Te=1.6*Math.sin(6.5*F+b*6.28);N=(Me+Te)*Q*c}else if(u<.82){const oe=.8+.4*w,J=(22+7*V)*A*oe,ee=Math.sin(O)*(2+1*b)*(1-Z*.6);$=B*(J*te+ee);const me=Math.abs(Math.cos(O))*(4.5+3*w)*Q,pe=Math.abs(Math.sin(3*F+C*6.28))*1.5*Q*c;ne=me+pe,N=Math.sin(O*.75+b*6.28)*(3.5+2*C)*Q*c}else{const oe=(18+5*C)*A;$=B*(oe*te),ne=Math.abs(Math.sin(O*1.5))*(1.8+1*V)*(1-Z*.6),N=Math.sin(O*.5)*(2+.8*w)*(1-Z*.6)}g=g+$*L,y=y+ne*L,z=z+N*L}}y=Math.max(n,y);let k=g,v=y,U=z;if(t>=p+D+T){const X=t-(p+D+T),_=C*.2;let Y=Math.max(0,Math.min(1,(X-_)/(P-_)));const S=Y*Y*Y*(Y*(Y*6-15)+10);k=g+(o-g)*S,v=y+(n-y)*S,U=z+(a-z)*S}return v=Math.max(n,v),f?(f.x=k,f.y=v,f.z=U,f):{x:k,y:v,z:U}}function Gn(e,o,n,a,l,t,d,f,x,B,A,c){const m=x!=null&&x>0?x:3,p=(1-An)*.82+.18,D=(2.8*An*.82+.18)/Math.max(.1,f),T=p+D*m*.78;let P;if(A<f){const w=A/f;P=((1-Math.exp(-2.8*w))*.82+.18*w)*d}else if(A<f+m){const w=A-f,F=w/Math.max(.01,m);P=(p+D*w*(1-.22*F))*d}else{const w=Math.min(1,Math.max(0,(A-(f+m))/Math.max(.1,B))),F=Math.max(0,1-Math.pow(w,2.4));P=T*F*d}const b=e+a*P,C=o+l*P,V=n+t*P;return c?(c.x=b,c.y=C,c.z=V,c):{x:b,y:C,z:V}}function Hn(e,o,n,a,l,t,d,f){const B=Math.min(1,Math.max(0,t/7.5)),A=-48+96*B,c=o+.25*n-A,m=9.2,p=Math.exp(-(c*c)/(2*m*m)),D=Math.sin(Math.PI*B),T=p*(.35+.65*D),P=Math.PI*c/(2*m),b=Math.cos(P),C=Math.sin(P),V=16,w=.5+.5*Math.tanh(n/8),F=V*(b-.3*Math.sin(2*P)),E=5*w*Math.max(0,b),G=-3.5*w*Math.max(0,C),q=T*(F+E),R=T*(V*.14*C+G),W=-T*(V*.06)*C,I=o+W,g=n+R,y=a+q;return f?(f.x=I,f.y=g,f.z=y,f):{x:I,y:g,z:y}}function ln(e,o,n,a,l,t,d,f){const m=e*37.119%100/100,p=e*61.19%100/100,D=e*83.11%100/100,T=d&&d.knotScale>0?d.knotScale:14.5,P=T*.92,C=T*.44*(.86+.28*Math.sqrt(D)),V=m*6.283185307179586,w=p*6.283185307179586,F=Math.sqrt(o*o+n*n),E=Math.max(0,Math.min(1,F/Math.max(1,T*1.4))),G=2.35*l;let q;if(t<2.6)q=G*(.4*t+.3*(t*t/2.6));else if(t<2.6+6.6){const ae=t-2.6;q=G*(.7*2.6+ae)}else if(t<2.6+6.6+2.6){const ae=t-9.2;q=G*(.7*2.6+6.6+ae-.325*(ae*ae/2.6))}else{const ae=t-11.799999999999999;q=G*(.7*2.6+6.6+.675*2.6+.35*ae)}const R=w+q,W=R-.24*Math.sin(R),I=.5*l,g=V+I*t,y=Math.max(0,Math.min(1,t/2.6)),z=y*y*y*(y*(y*6-15)+10),k=Math.max(0,Math.min(1,(t-2.6)/6.6)),v=Math.sin(3.14159265*k),U=Math.max(0,Math.min(1,(t-(2.6+6.6))/2.6)),X=U*U*(3-2*U),_=1+.08*Math.sin(2.1*(t-2.6))*v,Y=P*_*(1+.16*X),S=C*(1-.45*X),L=(.11*Math.sin(3*g-2.4*t)+.08*Math.sin(2*W)+.05*Math.cos(5*g+3.2*t-W))*v,K=.1*Math.cos(3*g-2.2*t+.6)*v,Z=S*(1+L),te=Y+Z*Math.cos(W),Q=te*Math.cos(g),u=te*Math.sin(g),H=Z*Math.sin(W)+T*K,$=z*(1-X)*(.64+.12*Math.sin(.95*t)),ne=Math.cos($),N=Math.sin($),oe=Math.max(0,Math.min(1,(t-2.6)/(6.6+2.6))),ee=6.283185307179586*(oe*oe*oe*(oe*(oe*6-15)+10)),me=Math.cos(ee),pe=Math.sin(ee),Me=Q,Te=u*ne-H*N,re=u*N+H*ne,se=Me*me-Te*pe,le=Me*pe+Te*me,ce=re;let Ee,de,fe;if(t<2.6){const ae=.85*l*Math.sin(3.14159265*z),ge=Math.cos(ae),ue=Math.sin(ae),ve=o*ge-n*ue,De=o*ue+n*ge,be=a+.14*T*Math.sin(3.14159265*z)*(.5-E);Ee=ve+(se-ve)*z,de=De+(le-De)*z,fe=be+(ce-be)*z}else if(t<2.6+6.6+2.6)Ee=se,de=le,fe=ce;else{const ae=t-11.799999999999999,ge=(.5+.5*Math.sin(V))*.22,ue=Math.max(0,Math.min(1,(ae-ge)/(2.2-ge))),ve=ue*ue*ue*(ue*(ue*6-15)+10);Ee=se+(o-se)*ve,de=le+(n-le)*ve,fe=ce+(a-ce)*ve}return f?(f.x=Ee,f.y=de,f.z=fe,f):{x:Ee,y:de,z:fe}}const Fe=28,Ue=18,Ke=16,Qe=Fe*Ue*Ke,Jt=-48,xo=48,en=-28,To=28,tn=-24,wo=24,Sn=(Fe-1)/(xo-Jt),Dn=(Ue-1)/(To-en),bn=(Ke-1)/(wo-tn);function Mo(){return{capacity:0,count:0,initializedToken:-1,pos:null,freePos:null,vel:null,launchDelay:null,landDelay:null,speedScale:null,cohortBias:null,simElapsed:0,centroidX:0,centroidY:2,centroidZ:0,strike1Fired:!1,strike2Fired:!1,gMassA:new Float32Array(Qe),gVxA:new Float32Array(Qe),gVyA:new Float32Array(Qe),gVzA:new Float32Array(Qe),gMassB:new Float32Array(Qe),gVxB:new Float32Array(Qe),gVyB:new Float32Array(Qe),gVzB:new Float32Array(Qe),predatorStrike:{active:!1,x:0,y:0,z:0}}}function jn(e,o,n,a,l,t){if(!e||!o||a<=0)return;e.capacity<a&&(e.pos=new Float32Array(a*3),e.freePos=new Float32Array(a*3),e.vel=new Float32Array(a*3),e.launchDelay=new Float32Array(a),e.landDelay=new Float32Array(a),e.speedScale=new Float32Array(a),e.cohortBias=new Float32Array(a),e.capacity=a),e.count=a,e.initializedToken=t,e.simElapsed=0,e.strike1Fired=!1,e.strike2Fired=!1,e.predatorStrike.active=!1;const d=l||{},f=d.flockLaunchDir!=null?d.flockLaunchDir:1,x=n||o;let B=0,A=0,c=0;for(let p=0;p<a;p++){const D=p*3,T=D+1,P=D+2,b=x[D],C=x[T],V=x[P],w=o[D],F=o[T];e.pos[D]=b,e.pos[T]=C,e.pos[P]=V,e.freePos[D]=b,e.freePos[T]=C,e.freePos[P]=V,e.vel[D]=0,e.vel[T]=0,e.vel[P]=0,B+=b,A+=C,c+=V;const E=(p*.61803398875%1+1)%1,G=(p*.75487766625%1+1)%1,q=f>0?w+42:42-w,R=Math.max(0,Math.min(1,q/84)),W=.08*Math.sin(F*.25+w*.08);e.launchDelay[p]=Math.max(0,Math.min(1.35,R*.95+W+E*.22)),e.landDelay[p]=(1-R)*.35+G*.25,e.speedScale[p]=.9+E*.22,e.cohortBias[p]=Math.sin(w*.14+F*.18)}const m=1/a;e.centroidX=B*m,e.centroidY=A*m,e.centroidZ=c*m}function Xt(e,o,n,a,l,t,d,f,x){const B=Fe,A=Fe*Ue;for(let c=0;c<Ke;c++){const m=c>0?-A:0,p=c<Ke-1?A:0,D=c*A;for(let T=0;T<Ue;T++){const P=T>0?-B:0,b=T<Ue-1?B:0,C=D+T*B;for(let V=0;V<Fe;V++){const w=C+V;let F=w,E=w;x===0?(V>0&&(F=w-1),V<Fe-1&&(E=w+1)):x===1?(F=w+P,E=w+b):(F=w+m,E=w+p),l[w]=.25*e[F]+.5*e[w]+.25*e[E],t[w]=.25*o[F]+.5*o[w]+.25*o[E],d[w]=.25*n[F]+.5*n[w]+.25*n[E],f[w]=.25*a[F]+.5*a[w]+.25*a[E]}}}}function Ao(e,o,n,a,l){const t=e.count,d=e.pos,f=e.freePos,x=e.vel,B=e.launchDelay,A=e.landDelay,c=e.speedScale,m=e.cohortBias,p=l||{},D=p.flockLaunchDir!=null?p.flockLaunchDir:1,T=p.flockSwirlDir!=null?p.flockSwirlDir:1,P=p.flockStrike1T!=null?p.flockStrike1T:3.8,b=p.flockStrike2T!=null?p.flockStrike2T:7.2,C=p.flockDive1Angle!=null?p.flockDive1Angle:.45,V=p.flockDive2Angle!=null?p.flockDive2Angle:-.65,w=p.flockCruiseSpeed!=null?p.flockCruiseSpeed:18.5,F=e.gMassA,E=e.gVxA,G=e.gVyA,q=e.gVzA,R=e.gMassB,W=e.gVxB,I=e.gVyB,g=e.gVzB;F.fill(0),E.fill(0),G.fill(0),q.fill(0);const y=Fe,z=Fe*Ue;let k=0,v=0,U=0,X=0;for(let re=0;re<t;re++){if(a<=B[re])continue;const se=re*3,le=se+1,ce=se+2,Ee=d[se],de=d[le],fe=d[ce];k+=Ee,v+=de,U+=fe,X++;let ae=Math.floor((Ee-Jt)*Sn),ge=Math.floor((de-en)*Dn),ue=Math.floor((fe-tn)*bn);ae<0?ae=0:ae>=Fe&&(ae=Fe-1),ge<0?ge=0:ge>=Ue&&(ge=Ue-1),ue<0?ue=0:ue>=Ke&&(ue=Ke-1);const ve=ue*z+ge*y+ae;F[ve]+=1,E[ve]+=x[se],G[ve]+=x[le],q[ve]+=x[ce]}if(X>0){const re=1/X;e.centroidX=k*re,e.centroidY=v*re,e.centroidZ=U*re}Xt(F,E,G,q,R,W,I,g,0),Xt(R,W,I,g,F,E,G,q,1),Xt(F,E,G,q,R,W,I,g,2);const _=Math.max(0,Math.min(1,(a-9.5)/2.5)),Y=_*_*(3-2*_),S=1-Y,L=Math.sin(a*.55*T)*14,K=3+Math.sin(a*.85+.7)*5.5,Z=Math.cos(a*.48*T)*8;let te=!1,Q=0,u=0,H=0,O=0,$=-1,ne=0;const N=.65;let oe=-1,J=0;if(a>=P-.15&&a<=P+N?(oe=(a-(P-.15))/(N+.15),J=C,!e.strike1Fired&&a>=P&&(e.strike1Fired=!0,e.predatorStrike.active=!0,e.predatorStrike.x=e.centroidX,e.predatorStrike.y=e.centroidY,e.predatorStrike.z=e.centroidZ)):a>=b-.15&&a<=b+N&&(oe=(a-(b-.15))/(N+.15),J=V,!e.strike2Fired&&a>=b&&(e.strike2Fired=!0)),oe>=0&&_<.3){te=!0;const re=Math.cos(J);O=Math.sin(J)*.75,$=-.82,ne=re*.45;const le=Math.hypot(O,$,ne)||1;O/=le,$/=le,ne/=le;const ce=(oe-.45)*44;Q=e.centroidX+O*ce,u=e.centroidY+$*ce,H=e.centroidZ+ne*ce}const ee=Math.max(2.5,t/1600),me=1,pe=7.2*(1-.45*Y),Me=4.6,Te=11.5;for(let re=0;re<t;re++){const se=re*3,le=se+1,ce=se+2,Ee=a-B[re];if(Ee<=0)continue;let de=f[se],fe=f[le],ae=f[ce],ge=x[se],ue=x[le],ve=x[ce];Ee<.35&&ge===0&&ue===0&&ve===0&&(ge=D*(6+3*m[re]),ue=9+2.5*c[re],ve=3.5*m[re]);let De=Math.floor((de-Jt)*Sn),be=Math.floor((fe-en)*Dn),ke=Math.floor((ae-tn)*bn);De<1?De=1:De>Fe-2&&(De=Fe-2),be<1?be=1:be>Ue-2&&(be=Ue-2),ke<1?ke=1:ke>Ke-2&&(ke=Ke-2);const Ge=ke*z+be*y+De,$e=R[Ge];let Be=0,He=0,qe=0;if($e>.01){const ie=1/$e,ye=W[Ge]*ie,Re=I[Ge]*ie,Ze=g[Ge]*ie;Be+=(ye-ge)*pe,He+=(Re-ue)*pe,qe+=(Ze-ve)*pe;const Ie=R[Ge+1]-R[Ge-1],_e=R[Ge+y]-R[Ge-y],je=R[Ge+z]-R[Ge-z];if($e>ee){const Pe=Math.min(3,($e-ee)/ee);Be-=Ie*(Te*Pe/($e+1)),He-=_e*(Te*Pe/($e+1)),qe-=je*(Te*Pe/($e+1))}else{const Pe=Math.max(0,De-2),it=Math.min(Fe-1,De+2),rt=Math.max(0,be-2),st=Math.min(Ue-1,be+2),lt=Math.max(0,ke-2),pt=Math.min(Ke-1,ke+2),to=R[ke*z+be*y+it]-R[ke*z+be*y+Pe],no=R[ke*z+st*y+De]-R[ke*z+rt*y+De],oo=R[pt*z+be*y+De]-R[lt*z+be*y+De],Ht=Me/($e+1.5);Be+=(Ie*.5+to)*Ht,He+=(_e*.5+no)*Ht,qe+=(je*.5+oo)*Ht}}if(S>.01){const ie=L-de,ye=K-fe,Re=Z-ae;Be+=ie*(.42*S),He+=ye*(.55*S),qe+=Re*(.48*S);const Ze=de-e.centroidX,Ie=ae-e.centroidZ;Be+=(-Ie*T*.45+m[re]*1.4)*S,qe+=Ze*T*.45*S}const It=de/38,Ut=(fe-1.5)/20,Wt=ae/18,hn=It*It+Ut*Ut+Wt*Wt;if(hn>.72){const ie=(hn-.72)*18;Be-=It*ie,He-=Ut*ie,qe-=Wt*ie}let Gt=0;if(te){const ie=de-Q,ye=fe-u,Re=ae-H,Ze=ie*ie+ye*ye+Re*Re,Ie=11.5;if(Ze<Ie*Ie&&Ze>1e-4){const je=1-Math.sqrt(Ze)/Ie,Pe=ie*O+ye*$+Re*ne;let it=ie-O*Pe,rt=ye-$*Pe,st=Re-ne*Pe;const lt=Math.hypot(it,rt,st);lt>1e-4?(it/=lt,rt/=lt,st/=lt):(it=re%2===0?1:-1,rt=.4,st=.3);const pt=95*je*je;Be+=it*pt,He+=rt*pt,qe+=st*pt,Gt=je*8}}if(Y>.001){const ie=de,ye=fe-2,Re=ae;Be+=(-ie*3-Re*T*1.8)*Y,He+=-ye*3*Y,qe+=(-Re*3+ie*T*1.8)*Y}const gn=Math.hypot(Be,He,qe),vn=48+Gt*6;if(gn>vn){const ie=vn/gn;Be*=ie,He*=ie,qe*=ie}ge+=Be*n,ue+=He*n,ve+=qe*n;const yn=(w*c[re]+Gt)*(1-.58*Y),xn=Math.max(2.5,yn*.72*me),Tn=Math.max(4,yn*1.28),Ye=Math.hypot(ge,ue,ve);if(Ye>1e-4){let ie=Ye;Ye<xn?ie=Ye+(xn-Ye)*Math.min(1,n*6):Ye>Tn&&(ie=Ye+(Tn-Ye)*Math.min(1,n*8));const ye=ie/Ye;ge*=ye,ue*=ye,ve*=ye}if(de+=ge*n,fe+=ue*n,ae+=ve*n,Ee<.25){const ie=Ee/.25,ye=ie*ie*(3-2*ie);de=f[se]+(de-f[se])*ye,fe=f[le]+(fe-f[le])*ye,ae=f[ce]+(ae-f[ce])*ye}if(f[se]=de,f[le]=fe,f[ce]=ae,a>=12){const ie=o[se],ye=o[le],Re=o[ce],Ze=a-12,Ie=A[re],_e=Math.max(0,Math.min(1,(Ze-Ie)/(2-Ie))),je=_e*_e*_e*(_e*(_e*6-15)+10),Pe=Math.max(0,1-2.6*n);ge*=Pe,ue*=Pe,ve*=Pe,de=de+(ie-de)*je,fe=fe+(ye-fe)*je,ae=ae+(Re-ae)*je}d[se]=de,d[le]=fe,d[ce]=ae,x[se]=ge,x[le]=ue,x[ce]=ve}}function So(e,o,n,a,l,t){if(!e||!e.pos||!o||e.count<=0)return;e.predatorStrike.active=!1;const d=Math.max(0,Math.min(n>0?n:1/60,.05)),f=d>.025?2:1,x=d/f,B=Math.max(0,a-d);for(let A=0;A<f;A++){const c=Math.min(a,B+x*(A+1));Ao(e,o,x,c,l)}e.simElapsed=a}const zt=8,Do=40,bo=2.2,Eo=.9;function cn(e){const o=9+2.5*e,n=Math.min(Do,12+7*e);return{speed:o,maxRadius:n,lifetime:n/o,decay:2.2-.3*e,width:2+.75*e}}function Ro(){return new Float32Array(zt*4)}function Po(e,o,n,a,l){const t=o*4;e[t]=n,e[t+1]=a,e[t+2]=0,e[t+3]=l}function Co(e,o){for(let n=0;n<e.length;n+=4){if(e[n+3]<=0)continue;e[n+2]+=o;const a=cn(e[n+3]),l=e[n+2]*a.speed;(e[n+2]>a.lifetime||l>a.maxRadius)&&(e[n+3]=0)}}function nn(e){for(let o=3;o<e.length;o+=4)if(e[o]>0)return!0;return!1}function Fo(e,o,n,a,l){let t=0,d=0,f=0;for(let x=0;x<a.length;x+=4){const B=a[x+3];if(B<=0)continue;const A=a[x+2],c=cn(B),m=e-a[x],p=o-a[x+1],D=Math.sqrt(m*m+p*p);if(D<1e-4)continue;const T=A*c.speed,P=1-Math.abs(D-T)/c.width;if(P<=0)continue;const b=Math.sin(Math.PI*P)*Math.exp(-c.decay*A)*B,C=b*bo/D;t+=m*C,d+=p*C,f+=b*Eo}return l.x=t,l.y=d,l.z=f,l}const En=75,h={initialZ:35,cameraAngleDeg:En,zoomMin:10,zoomMax:200,fitMargin:56,zoomSpeed:.8,zoomLerp:.08,rotationStep:.03,rotationAutoReturnLerp:.02,autoReturnGracePeriodMs:300,canvasWidth:800,canvasHeight:150,fontSize:44,pixelStep:2,pixelThreshold:120,targetWorldWidth:80,emojiOptions:["😀","😂","😍","🥰","😎","🤔","😭","😡","😱","🥳","👍","👎","👏","🙏","👌","💪","❤️","🔥","✨","🎉"],emojiRasterSize:320,emojiPixelStep:2,emojiFontSize:280,emojiDensityOverride:1,emojiJitterXY:.03,emojiJitterZ:.5,emojiDepthCue:.06,emojiPointSize:1.6,emojiMotionMix:.35,emojiDepthRange:6,imageRasterSize:320,imagePixelStep:2,imageAlphaThreshold:16,imageJitterXY:.03,imageJitterZ:.5,imageDepthCue:.06,imagePointSize:1.2,imageDepthRange:5,density:8,jitterXY:.08,jitterZ:2.5,explosionSpeedMin:.4,explosionSpeedRange:.8,heatDistance:2/3*35*Math.tan(En*Math.PI/360),afterglowDuration:.2,mouseInfluence:6,rippleMoveSpeed:60,rippleEmitIntervalMs:90,rippleMoveAmpMin:.35,rippleMoveAmpMax:1.6,rippleMoveAmpDiv:300,rippleTapGraceMs:150,rippleChargeMs:1e3,rippleTapAmp:.8,rippleChargeAmp:4,chargeCancelPx:8,cursorChargeScale:3.4,springK:.12,springDamping:.82,tapCount:3,tapWindowMs:800,inputDebounceMs:150,pointSize:.5,pointSizeAttenuationScale:120,clearColor:131589,maxPixelRatio:2,themes:{ember:{hot:[1,.95,.75],warm:[1,.45,.05],cold:[.92,.18,.05]},arctic:{hot:[.92,.98,1],warm:[.18,.75,1],cold:[.05,.35,.88]},toxic:{hot:[.92,1,.4],warm:[.35,.95,.15],cold:[.06,.58,.22]},neon:{hot:[1,.92,.98],warm:[1,.08,.55],cold:[.35,.05,.88]},sakura:{hot:[1,.95,.96],warm:[1,.45,.65],cold:[.85,.18,.42]}},presets:{KINETIC:{description:"A 3D surf wave rolls through your message — luminous crest, deep blue troughs.",expansionDuration:3.75,contractionDuration:3.75,explosionMaxDistMultiplier:22,motionStyle:3,trailStrength:.7,emberBudget:0,soundPitch:45,soundDuration:7.5,soundType:"sine"},TORNADO:{description:"A four-phase vortex funnel — particles accrete, spiral upward, then dissolve.",expansionDuration:3.5,vortexDuration:4.5,equilibriumDuration:3.5,contractionDuration:3.5,explosionMaxDistMultiplier:26,motionStyle:1,spinSpeed:4.8,funnelHeight:46,funnelBottom:-22,funnelCrownRadius:22,funnelWaistRadius:4.5,funnelTailRadius:1.8,funnelWaistT:.38,funnelCrownT:.82,funnelFadeStart:.03,funnelFadeEnd:.3,trailStrength:.75,emberBudget:90,soundPitch:75,soundDuration:15,soundType:"sawtooth"},BREEZE:{description:"A gentle whisper breeze flexes and rustles the intact letters, then augments into a multi-tier leaf storm before floating softly home.",expansionDuration:2.5,contractionDuration:2.2,explosionMaxDistMultiplier:28,motionStyle:2,trailStrength:.6,emberBudget:0,soundPitch:95,soundDuration:12,soundType:"sine"},EXPLODE:{description:"A volumetric blast — particles burst outward, hang in the air, then rush home.",expansionDuration:1.2,driftDuration:3,contractionDuration:2,explosionMaxDistMultiplier:36,motionStyle:0,trailStrength:.3,emberBudget:140,soundPitch:110,soundDuration:6.2,soundType:"sine"},TORUS:{description:"Your message folds into a breathing poloidal vortex ring — particles roll inside-out through a luminous eye before crystallizing home.",expansionDuration:5.5,contractionDuration:2.2,explosionMaxDistMultiplier:30,motionStyle:4,trailStrength:.8,emberBudget:50,soundPitch:42,soundDuration:14,soundType:"sine"},MURMURATION:{description:"Your message lifts off as a living starling murmuration — sweeping turn-waves, falcon dive splits, a dusk roost spiral, and precision landing.",expansionDuration:2,contractionDuration:2,explosionMaxDistMultiplier:30,motionStyle:5,trailStrength:.72,emberBudget:60,soundPitch:70,soundDuration:14,soundType:"sine"},DEFAULT:{expansionDuration:1.2,driftDuration:3,contractionDuration:2,explosionMaxDistMultiplier:15,motionStyle:-1,spokes:12,spokeJitter:.03,spinSpeed:0,funnelHeight:0,funnelBottom:0,funnelCrownRadius:0,funnelWaistRadius:0,funnelTailRadius:0,funnelWaistT:0,funnelCrownT:0,funnelFadeStart:0,funnelFadeEnd:0,trailStrength:.25,soundPitch:140,soundDuration:1.5,soundType:"sine"}}};let Ne=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{Ne=e.matches});let we=null;const Lo=384;let Rt=0,Ce=null,un={w:80,h:80};const Vo=`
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
`,zo=`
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
`,i={currentText:"Bring your message!",lastText:"Bring your message!",currentTheme:"ember",currentFont:"Outfit",messageMode:"text",activeImage:null,imageName:"",activePreset:null,lastRandomPreset:null,activeEmoji:null,lastEmoji:null,lastImage:null,lastImageName:"",audioEnabled:!0,gpuPhysics:!(typeof window<"u"&&(new URLSearchParams(window.location.search).get("noworker")==="1"||new URLSearchParams(window.location.search).get("gpu")==="0")),expansionDuration:h.presets.DEFAULT.expansionDuration,driftDuration:h.presets.DEFAULT.driftDuration||3,contractionDuration:h.presets.DEFAULT.contractionDuration,explosionMaxDistMultiplier:h.presets.DEFAULT.explosionMaxDistMultiplier,motionStyle:h.presets.DEFAULT.motionStyle,activeExpansionDuration:null,activeContractionDuration:null,activeMaxDist:null,actualTravelRadius:0,travelApplied:!1,embersSpawned:!1,dodgeEmbersFired:!1,afterglowStartTime:null,soundPitch:h.presets.DEFAULT.soundPitch,soundDuration:h.presets.DEFAULT.soundDuration,soundType:h.presets.DEFAULT.soundType,trailStrength:h.presets.DEFAULT.trailStrength,pattern:{spokes:h.presets.DEFAULT.spokes,spokeJitter:h.presets.DEFAULT.spokeJitter,spinSpeed:h.presets.DEFAULT.spinSpeed,funnelHeight:h.presets.DEFAULT.funnelHeight,funnelBottom:h.presets.DEFAULT.funnelBottom,funnelCrownRadius:h.presets.DEFAULT.funnelCrownRadius,funnelWaistRadius:h.presets.DEFAULT.funnelWaistRadius,funnelTailRadius:h.presets.DEFAULT.funnelTailRadius,funnelWaistT:h.presets.DEFAULT.funnelWaistT,funnelCrownT:h.presets.DEFAULT.funnelCrownT,funnelFadeStart:h.presets.DEFAULT.funnelFadeStart,funnelFadeEnd:h.presets.DEFAULT.funnelFadeEnd,trailStrength:.25,soundPitch:140,soundDuration:1.5,soundType:"sine"},heatCold:[.1,.4,1],heatWarm:[1,1,.1],heatHot:[1,.1,.1],get totalExplosionDuration(){const e=s&&s.activeStyle>=0?s.activeStyle:this.motionStyle;if(e===1){const l=this.expansionDuration||3.5,t=this.pattern&&this.pattern.vortexDuration?this.pattern.vortexDuration:4.5,d=this.pattern&&this.pattern.equilibriumDuration?this.pattern.equilibriumDuration:3.5,f=this.contractionDuration||3.5;return l+t+d+f}if(e===2)return 12;if(e===3)return 7.5;if(e===4||e===5)return 14;const o=this.activeExpansionDuration||this.expansionDuration,n=this.activeContractionDuration||this.contractionDuration;return o+(e===0||e===-1?3:0)+n}},r={scene:null,camera:null,renderer:null,particles:null,clock:new ao,trailPoints:null,trailData:null,trailLive:null,trailPosAttr:null,trailLiveAttr:null,emberPoints:null,emberData:null,emberVel:null,emberLife:null,emberPosAttr:null,emberLifeAttr:null,targetZ:h.initialZ,autoFit:!0,prevTime:0,prevDt:0,prevKFrame:0,prevDampFrame:0},s={posHome:null,posLive:null,explosionOrigin:null,springDisp:null,springVel:null,randomDir:null,randomSpeed:null,funnelT:null,funnelRadialX:null,funnelRadialZ:null,activeStyle:-1,slots:[],sendQueue:[],seq:0,sourceGeneration:0,motionToken:0,explosionStartTime:-1,positionsDirty:!1,randomized:null};function ko(){return typeof window<"u"&&new URLSearchParams(window.location.search).get("noworker")==="1"?15e3:we||i.gpuPhysics?3e4:15e3}const M={keys:{ArrowUp:!1,ArrowDown:!1,ArrowLeft:!1,ArrowRight:!1,"+":!1,"-":!1,"=":!1," ":!1},mouseWorld:new Ve,mouseLocal:new Ve,invMatrix:new mo,mouseWorldPos:new Ve(-1e3,-1e3,0),lastClickTime:0,lastPinchDist:null,lastMidpoint:new uo,lastGestureEndTime:0,inputDebounceTimer:null,toastTimer:null,flashTimer:null,drawerCloseTimer:null,wordmarkTimer:null,menuRestoreDesktop:!1,menuRestoreMobile:!1,isDragging:!1,prevMouseX:0,prevMouseY:0,pendingPointer:null,charge:{active:!1,pointerId:-1,x0:0,y0:0,t0:0,value:0,release:null},tapRing:{pending:null,x:0,y:0,age:0,count:0,active:!1}},he={el:null,elInner:null,stageEl:null,x:0,y:0,visible:!1,scale:1};function Rn(e){he.el&&(he.x=e.clientX,he.y=e.clientY,he.el.style.transform=`translate3d(${he.x}px, ${he.y}px, 0)`)}const Se=Ro(),Ae={idx:0,lastEmitMs:0,prevCX:0,prevCY:0,hasPrevClient:!1,speedU:0},Mt={x:0,y:0,z:0},Je=new Ve;function on(e,o,n){Po(Se,Ae.idx,e,o,n),Ae.idx=(Ae.idx+1)%zt}function Bo(){Se.fill(0)}const j={uMouse:{value:new Ve(-1e3,-1e3,0)},uMouseInfluence:{value:h.mouseInfluence},uPointSize:{value:h.pointSize},uPixelRatio:{value:1},uPointScale:{value:h.pointSizeAttenuationScale/h.initialZ},uDepthCue:{value:.28},uColorHot:{value:new Ve(1,0,0)},uColorWarm:{value:new Ve(1,1,0)},uColorCold:{value:new Ve(1,1,1)},uExplosionActive:{value:0},uTornadoActive:{value:0},uTornadoFadeStart:{value:.03},uTornadoFadeEnd:{value:.3},uHeatDistance:{value:h.heatDistance},uHeatCold:{value:new Ve(.1,.4,1)},uHeatWarm:{value:new Ve(1,1,.1)},uHeatHot:{value:new Ve(1,.1,.1)},uAudioMid:{value:0},uAudioHigh:{value:0},uAudioEnvelope:{value:0},uPointSizeTrail:{value:.4},uTrailStrength:{value:.25},uEmojiMode:{value:0},uEmojiMotionMix:{value:h.emojiMotionMix},uUseSourceTexture:{value:0},uSourceTexture:{value:null},uGpuPhysics:{value:1},uMotionStyle:{value:0},uExplosionElapsed:{value:-1},uExpDuration:{value:2},uDriftDuration:{value:3},uContractionDuration:{value:2},uMaxDist:{value:35},uSpinSpeed:{value:5.2},uFunnelBottom:{value:-22},uFunnelHeight:{value:46},uFunnelCrownRadius:{value:22},uFunnelWaistRadius:{value:3.5},uFunnelTailRadius:{value:.8},uFunnelWaistT:{value:.42},uFunnelCrownExp:{value:1.4},uBreezeBlowDir:{value:1},uBreezeIntensity:{value:1},uBreezeSwirl:{value:0},uKnotScale:{value:11},uRipples:{value:Array.from({length:zt},()=>new wn(0,0,0,0))},uTapRing:{value:new wn(0,0,0,0)}},Xe=Mo();let At=0,Ot=0,an=null,Yt=0,Zt=0;function nt(e,o="info"){const n=document.getElementById("toast");n&&(n.textContent=e,n.classList.remove("info","success","error"),n.classList.add(o==="success"||o==="error"?o:"info"),n.classList.add("show"),clearTimeout(M.toastTimer),M.toastTimer=setTimeout(()=>{n.classList.remove("show")},3e3))}function Tt(e){const o=document.getElementById("sr-announce");o&&(o.textContent=e)}function qo(){const e=document.getElementById("flash");e&&(e.classList.remove("active"),e.offsetWidth,e.classList.add("active"),clearTimeout(M.flashTimer),M.flashTimer=setTimeout(()=>e.classList.remove("active"),120))}let ze=null,ft=null,et=null,ot=null;function Io(){ze&&ft||(ze||(ze=new(window.AudioContext||window.webkitAudioContext)),ft=ze.createGain(),ft.gain.value=1,et=ze.createAnalyser(),et.fftSize=256,et.smoothingTimeConstant=.6,ft.connect(et),et.connect(ze.destination),ot=new Uint8Array(et.frequencyBinCount))}function _t(e,o,n,a){let l=0,t=0;const d=Math.max(0,Math.floor(o*a)),f=Math.min(a,Math.floor(n*a));for(let x=d;x<f;x++)l+=e[x]/255,t++;return t?l/t:0}function Uo(){if(!et||!ze||!ot)return;if(ze.state!=="running"){j.uAudioEnvelope.value=0;return}if(s.explosionStartTime<0&&j.uAudioEnvelope.value<.005&&j.uAudioMid.value<.005&&j.uAudioHigh.value<.005){j.uAudioMid.value=0,j.uAudioHigh.value=0,j.uAudioEnvelope.value=0;return}et.getByteFrequencyData(ot);const e=ot.length,o=_t(ot,.02,.25,e),n=_t(ot,.25,.55,e),a=_t(ot,.55,.92,e);j.uAudioMid.value+=(n-j.uAudioMid.value)*.5,j.uAudioHigh.value+=(a-j.uAudioHigh.value)*.5;const l=Math.min(1,o*1.3+n*.5+a*.6);j.uAudioEnvelope.value+=(l-j.uAudioEnvelope.value)*.6}function Wo(e){try{if(Io(),!ze)return;const o=ze.currentTime,n=Math.max(.3,e*.55),a=ze.createOscillator();a.type="sine",a.frequency.setValueAtTime(85,o),a.frequency.exponentialRampToValueAtTime(32,o+n);const l=ze.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(.24,o+Math.min(.25,n*.3)),l.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(l),l.connect(ft),a.start(o),a.stop(o+n+.05),setTimeout(()=>{try{a.disconnect(),l.disconnect()}catch{}},(n+.1)*1e3)}catch(o){console.warn("Rumble synthesis error:",o)}}async function Xn(e){if(!e)return;const o=`bold ${h.fontSize}px "${e}"`;try{await document.fonts.load(o)}catch(n){console.warn(`Font load note for "${e}":`,n)}}let St=null,Pn=null;function Go(e){St||(St=document.createElement("canvas"),Pn=St.getContext("2d",{willReadFrequently:!0}));const o=St,n=Pn;o.width=h.canvasWidth,o.height=h.canvasHeight,n.fillStyle="black",n.fillRect(0,0,h.canvasWidth,h.canvasHeight),n.fillStyle="white",n.font=`bold ${h.fontSize}px "${i.currentFont}", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,h.canvasWidth/2,h.canvasHeight/2);const a=n.getImageData(0,0,h.canvasWidth,h.canvasHeight).data,l=h.canvasWidth,t=h.canvasHeight,d=h.pixelStep,f=h.pixelThreshold;let x=0,B=1/0,A=-1/0,c=1/0,m=-1/0;for(let C=0;C<t;C+=d)for(let V=0;V<l;V+=d)a[(C*l+V)*4]>f&&(x++,V<B&&(B=V),V>A&&(A=V),C<c&&(c=C),C>m&&(m=C));if(x===0)return null;const p=h.targetWorldWidth/Math.max(A-B,1),D=(B+A)/2,T=(c+m)/2,P=new Float32Array(x*3);let b=0;for(let C=0;C<t;C+=d)for(let V=0;V<l;V+=d)a[(C*l+V)*4]>f&&(P[b++]=(V-D)*p,P[b++]=(T-C)*p,P[b++]=0);return P}let Dt=null,Cn=null;function Ho(e){if(!e)return null;const o=e.naturalWidth||e.width,n=e.naturalHeight||e.height;if(!o||!n)return null;Dt||(Dt=document.createElement("canvas"),Cn=Dt.getContext("2d",{willReadFrequently:!0}));const a=h.imageRasterSize,l=Dt,t=Cn;l.width=a,l.height=a,t.clearRect(0,0,a,a),t.imageSmoothingEnabled=!0;const d=Math.round(a*.04),f=Math.min((a-d*2)/o,(a-d*2)/n),x=Math.max(1,Math.round(o*f)),B=Math.max(1,Math.round(n*f)),A=Math.round((a-x)/2),c=Math.round((a-B)/2);t.drawImage(e,A,c,x,B);const m=t.getImageData(0,0,a,a).data,p=h.imagePixelStep,D=h.imageAlphaThreshold,T=[],P=[],b=[],C=[],V=[];let w=1/0,F=-1/0,E=1/0,G=-1/0;const q=(u,H)=>u<0||H<0||u>=a||H>=a?0:m[(H*a+u)*4+3];for(let u=0;u<a;u+=p)for(let H=0;H<a;H+=p){const O=(u*a+H)*4,$=m[O+3];if($<=D)continue;T.push(H,u),P.push(m[O],m[O+1],m[O+2]),b.push($),C.push(1);const ne=q(H-p,u)<=D||q(H+p,u)<=D||q(H,u-p)<=D||q(H,u+p)<=D;V.push(ne),H<w&&(w=H),H>F&&(F=H),u<E&&(E=u),u>G&&(G=u)}if(T.length===0)return null;const R=Math.max(F-w,1),W=Math.max(G-E,1),I=h.targetWorldWidth/Math.max(R,W),g=(w+F)/2,y=(E+G)/2,k=h.imageDepthRange*.5,v=T.length/2,U=[],X=[],_=[],Y=[],S=[];for(let u=0;u<v;u+=8){const H=T[u*2],O=T[u*2+1];U.push((H-g)*I,(y-O)*I,-k),X.push(H/a,1-O/a),_.push(P[u*3],P[u*3+1],P[u*3+2]),Y.push(b[u]),S.push(C[u])}for(let u=0;u<v;u++){if(!V[u])continue;const H=T[u*2],O=T[u*2+1],$=P[u*3],ne=P[u*3+1],N=P[u*3+2],oe=b[u],J=C[u],ee=H/a,me=1-O/a,pe=(H-g)*I,Me=(y-O)*I;U.push(pe,Me,-k*.33),X.push(ee,me),_.push($,ne,N),Y.push(oe),S.push(J),U.push(pe,Me,k*.33),X.push(ee,me),_.push($,ne,N),Y.push(oe),S.push(J)}for(let u=0;u<v;u++){const H=T[u*2],O=T[u*2+1];U.push((H-g)*I,(y-O)*I,k),X.push(H/a,1-O/a),_.push(P[u*3],P[u*3+1],P[u*3+2]),Y.push(b[u]),S.push(C[u])}const L=new Float32Array(U),K=new Float32Array(X),Z=new Uint8Array(_),te=new Uint8Array(Y),Q=new Uint8Array(S);return{flat:L,uvs:K,colors:Z,covers:te,sizes:Q,featureCount:v,frontCount:v,bounds:{w:R,h:W},sourceCanvas:l}}let bt=null,Fn=null;function jo(e){bt||(bt=document.createElement("canvas"),Fn=bt.getContext("2d",{willReadFrequently:!0}));const o=bt,n=Fn,a=h.emojiRasterSize;o.width=a,o.height=a,n.clearRect(0,0,a,a),n.fillStyle="white",n.font=`${h.emojiFontSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(e,a/2,a/2+a*.02);const l=n.getImageData(0,0,a,a).data,t=h.emojiPixelStep,d=h.pixelThreshold,f=[],x=[],B=[],A=[];let c=1/0,m=-1/0,p=1/0,D=-1/0;const T=(v,U)=>v<0||U<0||v>=a||U>=a?0:l[(U*a+v)*4+3];for(let v=0;v<a;v+=t)for(let U=0;U<a;U+=t){const X=(v*a+U)*4,_=l[X+3];if(_<=d)continue;f.push(U,v),x.push(l[X],l[X+1],l[X+2]),B.push(_);const Y=T(U-t,v)<=d||T(U+t,v)<=d||T(U,v-t)<=d||T(U,v+t)<=d;A.push(Y),U<c&&(c=U),U>m&&(m=U),v<p&&(p=v),v>D&&(D=v)}if(f.length===0)return null;const P=h.targetWorldWidth/Math.max(m-c,1),b=(c+m)/2,C=(p+D)/2,w=h.emojiDepthRange*.5,F=f.length/2,E=[],G=[],q=[],R=[],W=[];for(let v=0;v<F;v+=4){const U=f[v*2],X=f[v*2+1];E.push((U-b)*P,(C-X)*P,-w),G.push(U/a,1-X/a),q.push(x[v*3],x[v*3+1],x[v*3+2]),R.push(B[v]),W.push(1)}for(let v=0;v<F;v++){if(!A[v])continue;const U=f[v*2],X=f[v*2+1],_=x[v*3],Y=x[v*3+1],S=x[v*3+2],L=B[v],K=U/a,Z=1-X/a,te=(U-b)*P,Q=(C-X)*P;E.push(te,Q,-w*.33),G.push(K,Z),q.push(_,Y,S),R.push(L),W.push(1),E.push(te,Q,w*.33),G.push(K,Z),q.push(_,Y,S),R.push(L),W.push(1)}for(let v=0;v<F;v++){const U=f[v*2],X=f[v*2+1];E.push((U-b)*P,(C-X)*P,w),G.push(U/a,1-X/a),q.push(x[v*3],x[v*3+1],x[v*3+2]),R.push(B[v]),W.push(1)}const I=new Float32Array(E),g=new Float32Array(G),y=new Uint8Array(q),z=new Uint8Array(R),k=new Uint8Array(W);return{flat:I,uvs:g,colors:y,covers:z,sizes:k,featureCount:F,frontCount:F,bounds:{w:m-c,h:D-p},sourceCanvas:o}}let Kt=0;async function We(e,o=!1){Kt++;const n=Kt;await Xn(i.currentFont);const a=`bold ${h.fontSize}px "${i.currentFont}"`;if(!document.fonts.check(a))try{await document.fonts.load(a)}catch(u){console.warn(`Failed to pre-load custom font "${i.currentFont}":`,u)}if(n!==Kt)return;s.sourceGeneration++,s.motionToken++,s.randomized=null;const l=!!r.particles;let t=null;if(l){const u=r.particles.geometry.attributes.position;t=u?u.array:null}const d=i.messageMode==="emoji"&&i.activeEmoji&&h.emojiOptions.includes(i.activeEmoji),f=i.messageMode==="image"&&!!i.activeImage,x=d?jo(e):null,B=f?Ho(i.activeImage):null,A=x||B,c=!!A,m=A?A.flat:f?null:Go(e);if(!m){nt(f?"The image has no visible pixels!":"Text must contain at least one visible character!","error");return}const{jitterXY:p,jitterZ:D,explosionSpeedMin:T,explosionSpeedRange:P}=h,b=c?h.emojiDensityOverride:h.density;let C=m.length/3,V=1;const w=ko(),F=Math.floor(w/b);let E=m,G=null,q=null,R=null,W=null;if(c){if(G=A.colors,q=A.covers,R=A.sizes,W=A.uvs||null,C>w){const u=[],H=A.frontCount||C;if(H<=w){for(let me=0;me<H;me++)u.push(me);const J=w-H,ee=C-H;if(J>0&&ee>0){const me=Math.max(1,Math.ceil(ee/J));for(let pe=H;pe<C&&u.length<w;pe+=me)u.push(pe)}}else{const J=Math.ceil(H/w);for(let ee=0;ee<H&&u.length<w;ee+=J)u.push(ee)}const O=new Float32Array(u.length*3),$=new Uint8Array(u.length*3),ne=new Uint8Array(u.length),N=new Uint8Array(u.length),oe=W?new Float32Array(u.length*2):null;for(let J=0;J<u.length;J++){const ee=u[J];O[J*3]=E[ee*3],O[J*3+1]=E[ee*3+1],O[J*3+2]=E[ee*3+2],$[J*3]=G[ee*3],$[J*3+1]=G[ee*3+1],$[J*3+2]=G[ee*3+2],ne[J]=q[ee],N[J]=R[ee],oe&&W&&(oe[J*2]=W[ee*2],oe[J*2+1]=W[ee*2+1])}E=O,G=$,q=ne,R=N,W=oe,C=u.length}}else C*b>w&&(V=Math.max(1,Math.ceil(C/F)));const g=Math.ceil(C/V)*b;s.posHome=new Float32Array(g*3),s.posLive=new Float32Array(g*3),s.explosionOrigin=new Float32Array(g*3),s.springDisp=new Float32Array(g*3),s.springVel=new Float32Array(g*3),s.randomDir=new Float32Array(g*3),s.randomSpeed=new Float32Array(g),s.funnelT=new Float32Array(g),s.funnelRadialX=new Float32Array(g),s.funnelRadialZ=new Float32Array(g);const y=Math.PI*(3-Math.sqrt(5));for(let u=0;u<g;u++){const H=(u*.6180339887498949+.5)%1,O=.75+.3*((u*.7548776662466927+.17)%1),$=u*y%(Math.PI*2);s.funnelT[u]=Math.pow(H,.85),s.funnelRadialX[u]=Math.cos($)*O,s.funnelRadialZ[u]=Math.sin($)*O}const z=new Uint8Array(g*4),k=new Uint8Array(g),v=new Float32Array(g*2),U=d?{xy:h.emojiJitterXY,z:h.emojiJitterZ}:{xy:h.imageJitterXY,z:h.imageJitterZ},X=c?U.xy:p,_=c?U.z:D;let Y=0;for(let u=0;u<C;u+=V,Y++){const H=E[u*3],O=E[u*3+1],$=E[u*3+2];for(let ne=0;ne<b;ne++){const N=Y*b+ne,oe=N*3,J=oe+1,ee=oe+2,me=H+(Math.random()-.5)*X,pe=O+(Math.random()-.5)*X,Me=$+(Math.random()-.5)*_;s.posHome[oe]=me,s.posHome[J]=pe,s.posHome[ee]=Me;const Te=o?(Math.random()-.5)*45:0,re=o?(Math.random()-.5)*45:0,se=o?(Math.random()-.5)*35:0;s.posLive[oe]=me+Te,s.posLive[J]=pe+re,s.posLive[ee]=Me+se,s.springDisp[oe]=Te,s.springDisp[J]=re,s.springDisp[ee]=se;const le=Math.random()*Math.PI*2,ce=Math.acos(Math.random()*2-1);s.randomDir[oe]=Math.sin(ce)*Math.cos(le),s.randomDir[J]=Math.sin(ce)*Math.sin(le),s.randomDir[ee]=Math.cos(ce),s.randomSpeed[N]=T+Math.random()*P,G?(z[N*4]=G[u*3],z[N*4+1]=G[u*3+1],z[N*4+2]=G[u*3+2],z[N*4+3]=q[u],k[N]=R[u],W&&(v[N*2]=W[u*2],v[N*2+1]=W[u*2+1])):(z[N*4]=255,z[N*4+1]=255,z[N*4+2]=255,z[N*4+3]=255,k[N]=1,v[N*2]=0,v[N*2+1]=0)}}un=na(),r.autoFit&&xt(),l&&!o&&t&&t.length===s.posLive.length&&(s.posLive.set(t),s.springDisp.fill(0),s.springVel.fill(0)),s.explosionOrigin.set(s.posLive),s.slots=[],s.sendQueue=[];for(let u=0;u<2;u++){const H={posLive:new Float32Array(g*3),springDisp:new Float32Array(g*3),springVel:new Float32Array(g*3),inFlight:!1,needsReset:!1};H.posLive.set(s.posLive),H.springDisp.set(s.springDisp),H.springVel.set(s.springVel),s.slots.push(H)}const S=!r.particles,L=S?new Nt:r.particles.geometry,K=new xe(s.posLive,3);K.setUsage(dt),L.setAttribute("position",K),L.setAttribute("homePosition",new xe(s.posHome,3)),L.setAttribute("sourceColor",new xe(z,4,!0)),L.setAttribute("sampleSize",new xe(k,1)),L.setAttribute("funnelT",new xe(s.funnelT,1)),L.setAttribute("aSourceUV",new xe(v,2)),rn();const Z=new Float32Array(g),te=new Float32Array(g*3),Q=new Float32Array(g);for(let u=0;u<g;u++)Z[u]=u,te[u*3]=s.funnelRadialX[u],te[u*3+1]=0,te[u*3+2]=s.funnelRadialZ[u],Q[u]=u%2===0?1:-1;if(L.setAttribute("aRandomDir",new xe(new Float32Array(s.randomDir),3)),L.setAttribute("aRandomSpeed",new xe(new Float32Array(s.randomSpeed),1)),L.setAttribute("aIndex",new xe(Z,1)),L.setAttribute("aSeed",new xe(te,3)),L.setAttribute("aCustomDir",new xe(Q,1)),S){const u=new $t({uniforms:j,vertexShader:Vo,fragmentShader:zo,blending:Ft,depthWrite:!1,transparent:!0});r.particles=new Qt(L,u),r.scene.add(r.particles)}if(j.uEmojiMode.value=c?1:0,j.uPointSize.value=d?h.emojiPointSize:f?h.imagePointSize:h.pointSize,j.uDepthCue.value=d?h.emojiDepthCue:f?h.imageDepthCue:.28,r.particles.material.blending=c?lo:Ft,r.particles.material.needsUpdate=!0,j.uSourceTexture.value&&(j.uSourceTexture.value.dispose(),j.uSourceTexture.value=null),c&&A&&A.sourceCanvas){const u=new co(A.sourceCanvas);u.minFilter=Mn,u.magFilter=Mn,u.needsUpdate=!0,j.uSourceTexture.value=u,j.uUseSourceTexture.value=1}else j.uUseSourceTexture.value=0;r.particles.rotation.set(0,0,0),we&&we.postMessage({type:"init",data:{posHome:s.posHome.slice(),explosionOrigin:s.explosionOrigin.slice(),randomDir:s.randomDir.slice(),randomSpeed:s.randomSpeed.slice(),funnelT:s.funnelT.slice(),funnelRadialX:s.funnelRadialX.slice(),funnelRadialZ:s.funnelRadialZ.slice()}}),Xo()}function Xo(){const e=s.posLive.length;r.trailData=new Float32Array(e),r.trailLive=new Float32Array(e),r.trailData.set(s.posLive),r.trailLive.set(s.posLive);const o=new xe(r.trailData,3);o.setUsage(dt);const n=new xe(r.trailLive,3);n.setUsage(dt),r.trailPoints&&(r.scene.remove(r.trailPoints),r.trailPoints.geometry.dispose(),r.trailPoints.material.dispose());const a=new Nt;a.setAttribute("position",o),a.setAttribute("livePosition",n),a.setAttribute("homePosition",new xe(s.posHome,3)),a.setAttribute("funnelT",new xe(s.funnelT,1)),r.trailPoints=new Qt(a,new $t({uniforms:j,vertexShader:po,fragmentShader:fo,blending:Ft,depthWrite:!1,transparent:!0})),r.trailPoints.frustumCulled=!1,r.scene.add(r.trailPoints),r.trailPosAttr=o,r.trailLiveAttr=n;const l=300;r.emberData=new Float32Array(l*3),r.emberVel=new Float32Array(l*3),r.emberLife=new Float32Array(l),r.emberCount=l;const t=new xe(r.emberData,3);t.setUsage(dt);const d=new xe(r.emberLife,1);d.setUsage(dt),r.emberPoints&&(r.scene.remove(r.emberPoints),r.emberPoints.geometry.dispose(),r.emberPoints.material.dispose());const f=new Nt;f.setAttribute("position",t),f.setAttribute("aLife",d),r.emberPoints=new Qt(f,new $t({uniforms:{},vertexShader:ho,fragmentShader:go,blending:Ft,depthWrite:!1,transparent:!0})),r.emberPoints.renderOrder=2,r.scene.add(r.emberPoints),r.emberPosAttr=t,r.emberLifeAttr=d}function Oo(){if(!r.particles||!r.trailData)return;if(Ne&&r.trailPoints){r.trailPoints.visible=!1;return}const e=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&e!==5&&s.explosionStartTime>=0){r.trailPoints&&(r.trailPoints.visible=!1);return}if(r.trailPoints&&(r.trailPoints.visible=!0),s.positionsDirty||s.explosionStartTime>=0||M.isDragging||M.mouseLocal&&M.mouseLocal.x>-500||nn(Se))r.trailSettleFrames=0;else{if(r.trailSettleFrames>=20)return;r.trailSettleFrames=(r.trailSettleFrames||0)+1}s.positionsDirty=!1;const n=r.particles.geometry.attributes.position.array,a=r.trailData,l=r.trailLive,t=.22;for(let d=0;d<n.length;d++)a[d]+=(n[d]-a[d])*t,l[d]=n[d];r.trailPosAttr.needsUpdate=!0,r.trailLiveAttr.needsUpdate=!0}function Yo(){if(!r.emberData||!r.particles||Ne)return;const e=i.activePreset&&h.presets[i.activePreset]||null,o=e&&e.emberBudget||90,n=Math.min(r.emberCount,o),a=r.particles.geometry.attributes.position.array,l=s.explosionOrigin||s.posHome,t=s.posHome||l,f=a.length/3|0,x=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&x===4&&s.explosionStartTime>=0&&t){const A=r.clock.getElapsedTime()-s.explosionStartTime,c={x:0,y:0,z:0},m=Math.max(1,Math.floor(f/Math.max(1,n)));for(let p=0;p<n;p++){const D=p*m%f,T=D*3,P=(s.randomSpeed?s.randomSpeed[D]:1)*.35+.85;ln(D,t[T],t[T+1],t[T+2],P,A,i.pattern,c),r.emberData[p*3]=c.x,r.emberData[p*3+1]=c.y,r.emberData[p*3+2]=c.z;const b=Math.hypot(c.x,c.y,c.z)||1,C=3+Math.random()*11;r.emberVel[p*3]=c.x/b*C+(Math.random()-.5)*4,r.emberVel[p*3+1]=c.y/b*C+(Math.random()-.5)*4,r.emberVel[p*3+2]=c.z/b*C*.6+(Math.random()-.5)*3,r.emberLife[p]=.35+Math.random()*.45}return}const B=[];for(let A=0;A<f;A++){const c=A*3,m=a[c]-l[c],p=a[c+1]-l[c+1],D=a[c+2]-l[c+2];m*m+p*p+D*D>1&&B.push(A)}if(B.length!==0)for(let A=0;A<n;A++){const c=A*3,p=B[Math.random()*B.length|0]*3;r.emberData[c]=a[p],r.emberData[c+1]=a[p+1],r.emberData[c+2]=a[p+2];const D=a[p]-l[p],T=a[p+1]-l[p+1],P=a[p+2]-l[p+2],b=Math.sqrt(D*D+T*T+P*P)||1,C=3+Math.random()*14;r.emberVel[c]=D/b*C+(Math.random()-.5)*4,r.emberVel[c+1]=T/b*C+(Math.random()-.5)*4,r.emberVel[c+2]=P/b*C*.5+(Math.random()-.5)*2,r.emberLife[A]=.35+Math.random()*.45}}function On(e){if(!r.emberData||!r.emberPoints||Ne)return;const o=i.activePreset&&h.presets[i.activePreset]||null,n=o&&o.emberBudget||60,a=Math.min(r.emberCount,n),l=e||{x:0,y:2,z:0};for(let t=0;t<a;t++){const d=t*3;r.emberData[d]=l.x+(Math.random()-.5)*1.6,r.emberData[d+1]=l.y+(Math.random()-.5)*1.6,r.emberData[d+2]=l.z+(Math.random()-.5)*1.6;let f=Math.random()*2-1,x=Math.random()*2-1,B=Math.random()*2-1;const A=Math.sqrt(f*f+x*x+B*B)||1,c=5+Math.random()*8;r.emberVel[d]=f/A*c,r.emberVel[d+1]=x/A*c+3,r.emberVel[d+2]=B/A*c,r.emberLife[t]=.35+Math.random()*.45}r.emberPosAttr.needsUpdate=!0,r.emberLifeAttr.needsUpdate=!0}function Zo(e){if(!r.emberData)return;if(Ne&&r.emberPoints){r.emberPoints.visible=!1;return}r.emberPoints&&(r.emberPoints.visible=!0);const o=r.emberCount,n=Math.pow(.02,e);let a=0;for(let l=0;l<o;l++){if(r.emberLife[l]<=0)continue;a++;const t=l*3;r.emberData[t]+=r.emberVel[t]*e,r.emberData[t+1]+=r.emberVel[t+1]*e,r.emberData[t+2]+=r.emberVel[t+2]*e,r.emberVel[t+1]-=8*e,r.emberVel[t]*=n,r.emberVel[t+1]*=n,r.emberVel[t+2]*=n,r.emberLife[l]-=e,r.emberLife[l]<=0&&(r.emberLife[l]=0)}a>0&&(r.emberPosAttr.needsUpdate=!0,r.emberLifeAttr.needsUpdate=!0)}const ht=new Ve;function mn(e,o){const n=r.renderer.domElement.getBoundingClientRect(),a=(e-n.left)/n.width*2-1,l=-((o-n.top)/n.height)*2+1;r.camera.isOrthographicCamera&&(ht.set(a,l,0).unproject(r.camera),M.mouseWorld.copy(ht),M.mouseWorld.z=0)}function Ln(e,o,n){const a=r.renderer.domElement.getBoundingClientRect(),l=(e-a.left)/a.width*2-1,t=-((o-a.top)/a.height)*2+1;r.camera.isOrthographicCamera&&(ht.set(l,t,0).unproject(r.camera),n.set(ht.x,ht.y,0).applyMatrix4(M.invMatrix))}function rn(){if(!s.randomDir||!s.randomSpeed)return;const e=s.randomSpeed.length,{explosionSpeedMin:o,explosionSpeedRange:n}=h,a=i.pattern,l=s.posHome,t=typeof i.motionStyle=="number"&&i.motionStyle>=0?i.motionStyle:Math.floor(Math.random()*4);if(t===1){const q=Math.random()<.5?1:-1,R=(3.8+Math.random()*2.8)*q,W=38+Math.random()*16,I=18+Math.random()*12,g=2.4+Math.random()*2.8,y=.8+Math.random()*1.6,z=.32+Math.random()*.16,k=1.15+Math.random()*.65;i.pattern={...i.pattern,spinSpeed:R,funnelHeight:W,funnelCrownRadius:I,funnelWaistRadius:g,funnelTailRadius:y,funnelWaistT:z,funnelCrownExp:k}}At++;const d=[1.35,1.85,.9,2.2],x=d[At%d.length]*(.92+Math.random()*.16),A=(At%2===1?!0:Math.random()<.5)?1:-1;let c=A,m=(Math.random()-.5)*.08,p=(Math.random()-.5)*.05;const D=Math.sqrt(c*c+m*m+p*p)||1;c/=D,m/=D,p/=D;const T=[0,.85,1.45,.35,0,1.2],P=T[At%T.length],b=P===0?0:P*(.85+Math.random()*.3),C=.85+.5*x+.4*b+(Math.random()-.5)*.25,V=.18+Math.random()*.1,w=(Math.random()-.5)*.2;Ce={blowDir:A,intensity:x,swirl:b,turbAmp:C,billowFreq:V,windTilt:w,windAngleY:(Math.random()-.5)*.22,windAngleZ:(Math.random()-.5)*.12,strengthMult:x,easePower:1.45+Math.random()*.4,seedXi:Math.random()*100,peakX:(Math.random()-.5)*22,peakY:3.5+Math.random()*5,peakAmp:(16+Math.random()*7)*x,peakWidthX:.065+Math.random()*.025,peakWidthY:.11+Math.random()*.035,creaseY:-(3.5+Math.random()*4),creaseAmp:6.5+Math.random()*3,creaseFreq:.11+Math.random()*.04,billowAmp1:7.5+Math.random()*3,billowAmp2:3+Math.random()*2,depthAmp:13+Math.random()*4.5,shearMult:.22+Math.random()*.18},s.breeze=Ce;const F=Math.max(2,a.spokes||12),E=a.spokeJitter!=null?a.spokeJitter:.03,G=Math.PI*(3-Math.sqrt(5));for(let q=0;q<e;q++){const R=q*3,W=R+1,I=R+2;let g,y,z;if(t===1){const v=l[R],U=l[I],X=v*v+U*U;let _,Y;if(X>1e-6){const L=1/Math.sqrt(X);_=-U*L,Y=v*L}else{const L=Math.random()*Math.PI*2;_=Math.cos(L),Y=Math.sin(L)}const S=Math.random()<.5?1:-1;g=_*S+(Math.random()-.5)*.15,y=.72+(Math.random()-.5)*.12,z=Y*S+(Math.random()-.5)*.15}else if(t===2){c=A,m=(Math.random()-.5)*.04,p=(Math.random()-.5)*.04;const v=Math.hypot(c,m,p)||1;c/=v,m/=v,p/=v,g=c*.92+(Math.random()*2-1)*.08,y=(Math.random()*2-1)*.12,z=(Math.random()*2-1)*.12}else if(t===3){const v=q%F,U=v*G,X=Math.acos(Math.max(-1,Math.min(1,1-2*(v+.5)/F))),_=Math.sin(X)*Math.cos(U),Y=Math.sin(X)*Math.sin(U),S=Math.cos(X);g=_+(Math.random()-.5)*2*E,y=Y+(Math.random()-.5)*2*E,z=S+(Math.random()-.5)*2*E}else{const v=Math.random()*Math.PI*2,U=Math.acos(Math.random()*2-1);g=Math.sin(U)*Math.cos(v),y=Math.sin(U)*Math.sin(v),z=Math.cos(U)}const k=Math.sqrt(g*g+y*y+z*z)||1;if(g/=k,y/=k,z/=k,t===2)s.randomSpeed[q]=(o+Math.random()*n)*(1.4+Math.random()*.9);else if(t===3)s.randomSpeed[q]=(o+Math.random()*n)*(1.5+Math.random()*.7);else{const v=.75+Math.random()*.55;s.randomSpeed[q]=(o+Math.random()*n)*v}s.randomDir[R]=g,s.randomDir[W]=y,s.randomDir[I]=z}if(s.randomized={dirs:s.randomDir.slice(0,Lo*3),style:t},s.activeStyle=t,t===5&&l&&jn(Xe,l,s.explosionOrigin,e,i.pattern,s.motionToken),r.particles&&r.particles.geometry){const q=r.particles.geometry.attributes.aRandomDir;q&&q.array&&q.array.length===s.randomDir.length&&(q.copyArray(s.randomDir),q.needsUpdate=!0);const R=r.particles.geometry.attributes.aRandomSpeed;R&&R.array&&R.array.length===s.randomSpeed.length&&(R.copyArray(s.randomSpeed),R.needsUpdate=!0)}}function _o(){if(!r.particles||!s.explosionOrigin)return;const e=r.particles.geometry.attributes.position.array;if(e.length===s.explosionOrigin.length){s.explosionOrigin.set(e),s.posLive.set(e),s.springDisp.fill(0),s.springVel.fill(0),s.motionToken++;for(const o of s.slots)o.inFlight?o.needsReset=!0:((!o.posLive||!o.posLive.buffer||o.posLive.buffer.byteLength===0)&&(o.posLive=new Float32Array(e.length),o.springDisp=new Float32Array(e.length),o.springVel=new Float32Array(e.length)),o.posLive.set(e),o.springDisp.fill(0),o.springVel.fill(0),o.needsReset=!1)}}function Yn(e){document.querySelectorAll(".preset-chip").forEach(n=>{n.disabled=e,n.classList.toggle("disabled",e),e?n.setAttribute("aria-disabled","true"):n.removeAttribute("aria-disabled")})}function vt(e=!1){if(s.explosionStartTime>=0)return;if(s.explosionStartTime=-1,_o(),i.actualTravelRadius=0,i.travelApplied=!1,i.embersSpawned=!1,i.dodgeEmbersFired=!1,i.afterglowStartTime=null,Rt=0,i.motionStyle===5){Ot++;const l=Ot%2===1?1:-1,t=Math.random()<.5?1:-1,d=3.5+Math.random()*.8,f=6.9+Math.random()*.9;i.pattern={...i.pattern,flockLaunchDir:l,flockSwirlDir:t,flockStrike1T:d,flockStrike2T:f,flockDive1Angle:(Math.random()-.5)*2.2,flockDive2Angle:(Math.random()-.5)*2.2,flockCruiseSpeed:17.5+Math.random()*3,mLaunchDir:l,mModeIndex:Ot%5}}i.activeMaxDist=i.explosionMaxDistMultiplier*(.8+Math.random()*.4),i.activeExpansionDuration=i.expansionDuration*(.85+Math.random()*.3),i.activeContractionDuration=i.contractionDuration||4;const o=i.activeContractionDuration;if(r.camera){const l=r.camera,t=l.top-l.bottom,d=l.right-l.left,f=Math.max(1,Math.min(d,t))*.205;j.uKnotScale.value=f,i.pattern.knotScale=f}i.gpuPhysics&&i.motionStyle!==5?rn():we?we.postMessage({type:"randomize",data:{explosionSpeedMin:h.explosionSpeedMin,explosionSpeedRange:h.explosionSpeedRange,motionStyle:i.motionStyle,pattern:i.pattern,breeze:Ce,explosionOrigin:s.explosionOrigin.slice(),motionToken:s.motionToken,sourceGeneration:s.sourceGeneration}}):rn(),s.explosionStartTime=r.clock.getElapsedTime(),Yn(!0),ma();const n=i.activePreset||i.lastRandomPreset,a=n&&h.presets[n]?h.presets[n]:null;qt(a&&a.description?a.description:Bt(i.messageMode)),(i.motionStyle===0||i.motionStyle===-1)&&qo(),i.audioEnabled&&yo(i,o),Tt(`Explosion triggered for "${i.currentText}"`)}function yt(e,o,n,a=!0){const l=new URL(window.location);l.searchParams.set("t",e),l.searchParams.set("theme",o),l.searchParams.set("font",n),a?window.history.pushState({},"",l):window.history.replaceState({},"",l)}function pn(e){i.activeExpansionDuration=null,i.activeContractionDuration=null,i.expansionDuration=e.expansionDuration,i.driftDuration=e.driftDuration!==void 0?e.driftDuration:0,i.contractionDuration=e.contractionDuration,i.explosionMaxDistMultiplier=e.explosionMaxDistMultiplier,i.motionStyle=e.motionStyle!=null?e.motionStyle:-1,s.activeStyle=i.motionStyle,i.soundPitch=e.soundPitch,i.soundDuration=e.soundDuration,i.soundType=e.soundType,i.trailStrength=e.trailStrength!=null?e.trailStrength:.25,i.pattern={spokes:e.spokes!=null?e.spokes:12,spokeJitter:e.spokeJitter!=null?e.spokeJitter:.03,spinSpeed:e.spinSpeed!=null?e.spinSpeed:0,funnelHeight:e.funnelHeight!=null?e.funnelHeight:0,funnelBottom:e.funnelBottom!=null?e.funnelBottom:0,funnelCrownRadius:e.funnelCrownRadius!=null?e.funnelCrownRadius:0,funnelWaistRadius:e.funnelWaistRadius!=null?e.funnelWaistRadius:0,funnelTailRadius:e.funnelTailRadius!=null?e.funnelTailRadius:0,funnelWaistT:e.funnelWaistT!=null?e.funnelWaistT:0,funnelCrownT:e.funnelCrownT!=null?e.funnelCrownT:0,funnelFadeStart:e.funnelFadeStart!=null?e.funnelFadeStart:0,funnelFadeEnd:e.funnelFadeEnd!=null?e.funnelFadeEnd:0,vortexDuration:e.vortexDuration!=null?e.vortexDuration:4.5,equilibriumDuration:e.equilibriumDuration!=null?e.equilibriumDuration:3.5,swayAmp:e.swayAmp!=null?e.swayAmp:0,swayFreq:e.swayFreq!=null?e.swayFreq:0,gustAmp:e.gustAmp!=null?e.gustAmp:0,gustFreq:e.gustFreq!=null?e.gustFreq:0,windDrift:e.windDrift!=null?e.windDrift:0,turbulence:e.turbulence!=null?e.turbulence:0};const o=h.themes[i.currentTheme]||h.themes.ember;i.heatCold=o.cold,i.heatWarm=o.warm,i.heatHot=o.hot,j.uHeatCold.value.set(...i.heatCold),j.uHeatWarm.value.set(...i.heatWarm),j.uHeatHot.value.set(...i.heatHot),j.uTornadoFadeStart.value=i.pattern.funnelFadeStart,j.uTornadoFadeEnd.value=i.pattern.funnelFadeEnd,j.uTrailStrength.value=i.trailStrength}function ut(){pn(h.presets.DEFAULT)}function Zn(){if(s.explosionStartTime>=0||i.activePreset)return;const e=Object.keys(h.presets).filter(n=>n!=="DEFAULT"),o=e[Math.floor(Math.random()*e.length)];pn(h.presets[o]),i.lastRandomPreset=o}function Pt(e,o=!0){const n=h.themes[e]||h.themes.ember;i.currentTheme=e,j.uColorHot.value.set(...n.hot),j.uColorWarm.value.set(...n.warm),j.uColorCold.value.set(...n.cold),j.uHeatHot.value.set(...n.hot),j.uHeatWarm.value.set(...n.warm),j.uHeatCold.value.set(...n.cold),document.querySelectorAll(".theme-swatch").forEach(a=>{const l=a.getAttribute("data-theme")===e;a.classList.toggle("active",l),a.setAttribute("aria-pressed",l?"true":"false")}),yt(i.currentText,i.currentTheme,i.currentFont,o),Tt(`Theme changed to ${e}`)}async function _n(e,o=!0,n=!1){i.currentFont=e,document.querySelectorAll("#font-select, #drawer-font-select").forEach(a=>{a.value=e}),i.messageMode!=="text"&&(i.messageMode="text",at("text")),i.activeEmoji&&(i.activeEmoji=null,Oe(null)),await Xn(e),await We(i.currentText,n),yt(i.currentText,i.currentTheme,i.currentFont,o),Tt(`Font changed to ${e}`)}async function Kn(e,o=!0){const n=e.trim(),a=n.length>0?n:"Bring your message!";i.currentText=a,i.messageMode==="text"&&(i.lastText=a),await We(a,!1),yt(i.currentText,i.currentTheme,i.currentFont,o),Tt(`Text updated to "${i.currentText}"`)}function dn(e){const o=document.querySelectorAll(".char-counter");if(!o.length)return;const n=[...e].length;o.forEach(a=>{a.textContent=`${n}/25`,a.classList.remove("warning","danger"),n>=25?a.classList.add("danger"):n>=20&&a.classList.add("warning")})}async function sn(e,o=!1){pn(h.presets[e]||h.presets.DEFAULT),o&&await We(i.currentText,!0)}const Ko="#drawer, #menu-toggle-btn, #drawer-backdrop, #dock, #topbar, #input-bar, #hint, #toast",kt=e=>!!e.target.closest(Ko);function No(e){if(kt(e))return;if(e.pointerType==="mouse"&&(M.isDragging=!0,M.prevMouseX=e.clientX,M.prevMouseY=e.clientY),e.pointerType==="touch"&&!e.isPrimary){M.charge.active=!1,M.charge.release=null;return}s.explosionStartTime<0&&(M.charge.active=!0,M.charge.pointerId=e.pointerId,M.charge.x0=e.clientX,M.charge.y0=e.clientY,M.charge.t0=performance.now(),M.charge.value=0,M.charge.release=null);const o=performance.now();M.clickCount=o-M.lastClickTime<h.tapWindowMs?M.clickCount+1:1,M.lastClickTime=o,M.clickCount<h.tapCount&&s.explosionStartTime<0&&(M.tapRing.pending={clientX:e.clientX,clientY:e.clientY,count:M.clickCount}),M.clickCount>=h.tapCount&&(Zn(),vt(),M.clickCount=0)}function $o(e){if(!kt(e)){if(e.touches.length===1)mn(e.touches[0].clientX,e.touches[0].clientY);else if(e.touches.length===2){const o=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY;M.lastPinchDist=Math.sqrt(o*o+n*n),M.lastMidpoint.set((e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2)}}}function Qo(e){if(!kt(e)){if(e.preventDefault(),e.touches.length===1)mn(e.touches[0].clientX,e.touches[0].clientY);else if(e.touches.length===2){const o=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY,a=Math.sqrt(o*o+n*n);M.lastPinchDist&&(r.targetZ-=(a-M.lastPinchDist)*.15,r.autoFit=!1),M.lastPinchDist=a;const l=(e.touches[0].clientX+e.touches[1].clientX)/2,t=(e.touches[0].clientY+e.touches[1].clientY)/2;r.particles&&(r.particles.rotation.y+=(l-M.lastMidpoint.x)*.005,r.particles.rotation.x+=(t-M.lastMidpoint.y)*.005),M.lastMidpoint.set(l,t)}}}function Vn(e){if(e.pointerType==="mouse"&&(M.isDragging=!1),M.charge.active&&e.pointerId===M.charge.pointerId){if(M.charge.active=!1,e.type==="pointercancel")return;const o=performance.now()-M.charge.t0,n=Math.min(1,Math.max(0,(o-h.rippleTapGraceMs)/h.rippleChargeMs));M.charge.release={clientX:M.charge.x0,clientY:M.charge.y0,charge:n}}}function Jo(){M.lastPinchDist=null,M.lastGestureEndTime=performance.now()}function xt(){const e=document.getElementById("stage"),o=Math.max(e.clientWidth,1),n=Math.max(e.clientHeight,1);r.camera.aspect=o/n;const a=r.camera.position.z*Math.tan(h.cameraAngleDeg*Math.PI/360),l=a*r.camera.aspect;r.camera.left=-l,r.camera.right=l,r.camera.top=a,r.camera.bottom=-a,r.camera.updateProjectionMatrix(),r.renderer.setSize(o,n,!1);const t=Math.min(window.devicePixelRatio,h.maxPixelRatio);r.renderer.setPixelRatio(t),j.uPixelRatio.value=t,r.autoFit&&(r.targetZ=oa(o,n))}function ea(){const e=document.getElementById("topbar");return e?e.getBoundingClientRect().height:0}function ta(){const e=document.getElementById("dock");if(e){if(e.classList.contains("collapsed")){const a=e.firstElementChild;return(a?a.getBoundingClientRect().height:0)+24}const n=e.getBoundingClientRect();if(n.height>0)return n.height}const o=document.getElementById("input-bar");if(o){const n=o.getBoundingClientRect();if(n.height>0)return n.height}return 0}function na(){const e=s.posHome;if(!e||e.length===0)return{w:80,h:80};let o=1/0,n=-1/0,a=1/0,l=-1/0;for(let f=0;f<e.length;f+=3){const x=e[f],B=e[f+1];x<o&&(o=x),x>n&&(n=x),B<a&&(a=B),B>l&&(l=B)}const t=n-o,d=l-a;return!isFinite(t)||!isFinite(d)||t<1e-6||d<1e-6?{w:80,h:80}:{w:t,h:d}}function oa(e,o){const n=Math.tan(h.cameraAngleDeg*Math.PI/360),a=un,l=h.fitMargin,t=Math.max(e-2*l,1),d=Math.max(o-(ea()+l)-(ta()+l),1),f=a.w*o/(2*n*t),x=a.h*o/(2*n*d);return Math.min(h.zoomMax,Math.max(f,x,h.zoomMin))}const aa="Type a message — your words become thousands of glowing particles.",ia="Pick an emoji — it bursts into thousands of glowing, colorful particles.",ra="Upload an image — its pixels become thousands of glowing particles.";function Bt(e){return e==="emoji"?ia:e==="image"?ra:aa}function qt(e){const o=document.getElementById("context-line");o&&(o.textContent=e);const n=document.getElementById("mobile-context-line");n&&(n.textContent=e)}function Ct(e){i.activePreset=e,document.querySelectorAll(".preset-chip").forEach(a=>{a.getAttribute("data-text")===e?a.classList.add("active"):a.classList.remove("active")});const n=h.presets[e];qt(n&&n.description?n.description:Bt(i.messageMode))}function tt(){i.activePreset=null,document.querySelectorAll(".preset-chip").forEach(o=>{o.classList.remove("active")}),qt(Bt(i.messageMode))}function Oe(e){document.querySelectorAll(".emoji-chip").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-emoji")===e)})}function at(e){const o=e==="emoji"||e==="image"?e:"text";i.messageMode=o,document.querySelectorAll(".message-option").forEach(a=>{const l=a.getAttribute("data-message-mode")===o;a.classList.toggle("active",l),a.setAttribute("aria-selected",l?"true":"false")}),document.querySelectorAll(".text-message-mode").forEach(a=>{a.hidden=o!=="text"}),document.querySelectorAll(".emoji-message-mode").forEach(a=>{a.hidden=o!=="emoji"}),document.querySelectorAll(".image-message-mode").forEach(a=>{a.hidden=o!=="image"});const n=document.getElementById("input-bar");n&&(n.style.display=o==="text"?"":"none")}function zn(){r.particles&&(r.scene.remove(r.particles),r.particles=null),r.trailPoints&&(r.trailPoints.visible=!1),r.emberPoints&&(r.emberPoints.visible=!1),s.posHome=new Float32Array(0),s.posLive=new Float32Array(0),s.explosionOrigin=new Float32Array(0),s.springDisp=new Float32Array(0),s.springVel=new Float32Array(0),s.randomDir=new Float32Array(0),s.randomSpeed=new Float32Array(0),s.funnelT=new Float32Array(0),s.funnelRadialX=new Float32Array(0),s.funnelRadialZ=new Float32Array(0),s.slots=[],s.sendQueue=[],s.sourceGeneration++,s.motionToken++,un={w:80,h:80}}async function sa(e){if(at(e),tt(),ut(),i.messageMode==="emoji"){i.activeImage=null;const o=i.lastEmoji&&h.emojiOptions.includes(i.lastEmoji)?i.lastEmoji:null;o?(i.activeEmoji=o,Oe(o),Lt(o),await We(o,!1),yt(o,i.currentTheme,i.currentFont,!0)):(i.activeEmoji=null,Oe(null),zn())}else if(i.messageMode==="image"){i.activeEmoji=null,Oe(null);const o=document.querySelectorAll(".image-name");i.lastImage?(i.activeImage=i.lastImage,o.forEach(n=>{n.textContent=i.lastImageName}),await We(i.currentText,!1)):(i.activeImage=null,o.forEach(n=>{n.textContent="No file chosen"}),zn())}else{i.activeEmoji=null,i.activeImage=null,Oe(null);const o=i.lastText&&i.lastText.trim()||"Bring your message!";i.currentText=o,Lt(o),await We(o,!1),yt(i.currentText,i.currentTheme,i.currentFont,!0)}}function la(e){if(!e)return;if(!e.type.startsWith("image/")){nt("Please choose an image file!","error");return}const o=URL.createObjectURL(e),n=new Image;n.onload=async()=>{URL.revokeObjectURL(o),at("image"),i.activeImage=n,i.lastImage=n,i.lastImageName=e.name,i.imageName=e.name,i.activeEmoji=null,Oe(null),tt(),ut(),document.querySelectorAll(".image-name").forEach(a=>{a.textContent=e.name}),await We(i.currentText,!1),Tt(`Image uploaded: ${e.name}`)},n.onerror=()=>{URL.revokeObjectURL(o),nt("Could not read that image!","error")},n.src=o}const ca=1e3;function kn(){clearTimeout(M.drawerCloseTimer),M.drawerCloseTimer=setTimeout(mt,ca)}function Nn(){clearTimeout(M.drawerCloseTimer)}function $n(){const e=document.getElementById("drawer"),o=document.getElementById("drawer-backdrop"),n=document.getElementById("menu-toggle-btn");Nn(),e&&e.classList.add("open"),o&&o.classList.add("active"),n&&n.setAttribute("aria-expanded","true")}function mt(){const e=document.getElementById("drawer"),o=document.getElementById("drawer-backdrop"),n=document.getElementById("menu-toggle-btn");Nn(),e&&e.classList.remove("open"),o&&o.classList.remove("active"),n&&n.setAttribute("aria-expanded","false")}function ua(){const e=document.getElementById("drawer");e&&e.classList.contains("open")?mt():$n()}function Qn(){const e=document.getElementById("dock");if(!e||e.classList.contains("collapsed"))return!1;e.classList.add("collapsed");const o=document.getElementById("dock-toggle-btn");return o&&(o.setAttribute("aria-expanded","false"),o.title="Expand controls"),!0}function Jn(){const e=document.getElementById("dock");if(!e)return;e.classList.remove("collapsed");const o=document.getElementById("dock-toggle-btn");o&&(o.setAttribute("aria-expanded","true"),o.title="Collapse controls")}function fn(){r.autoFit&&(xt(),setTimeout(()=>{r.autoFit&&xt()},460))}function ma(){const e=document.getElementById("dock");M.menuRestoreDesktop=!!(e&&!e.classList.contains("collapsed")),Qn();const o=document.getElementById("drawer");M.menuRestoreMobile=!!(o&&o.classList.contains("open")),mt(),fn()}function pa(){M.menuRestoreMobile&&(M.menuRestoreMobile=!1,$n()),M.menuRestoreDesktop&&(M.menuRestoreDesktop=!1,Jn()),fn()}function Lt(e){document.querySelectorAll("#text-input, #mobile-text-input").forEach(o=>{o.value=e}),dn(e)}function Bn(e){at("text"),tt(),i.activeEmoji=null,i.activeImage=null,Oe(null),ut(),dn(e),clearTimeout(M.inputDebounceTimer),M.inputDebounceTimer=setTimeout(async()=>{await Kn(e)},h.inputDebounceMs)}function da(){r.renderer.render(r.scene,r.camera),r.renderer.domElement.toBlob(e=>{if(!e)return;const o=URL.createObjectURL(e),n=document.createElement("a"),a=(i.messageMode==="image"&&i.imageName?i.imageName:i.currentText).replace(/[^a-z0-9]/gi,"_").toLowerCase();n.download=`artz-sculpture-${a||"kinetic"}.png`,n.href=o,n.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)},"image/png")}async function fa(){try{const e=new URLSearchParams;i.activeEmoji?e.set("t",i.activeEmoji):i.messageMode==="text"&&i.currentText&&e.set("t",i.currentText),i.currentTheme&&i.currentTheme!=="ember"&&e.set("theme",i.currentTheme),i.currentFont&&i.currentFont!=="Outfit"&&e.set("font",i.currentFont),i.activePreset&&e.set("preset",i.activePreset);const o=e.toString(),n=`${window.location.origin}${window.location.pathname}${o?"?"+o:""}`;if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(n);else{const a=document.createElement("input");a.value=n,document.body.appendChild(a),a.select(),document.execCommand("copy"),document.body.removeChild(a)}nt("Link copied to clipboard!","success")}catch{nt("Could not copy link","error")}}function ha(){i.audioEnabled=!i.audioEnabled,document.querySelectorAll(".audio-btn").forEach(e=>{e.setAttribute("aria-pressed",i.audioEnabled.toString()),e.title=i.audioEnabled?"Toggle Sound (Mute/Unmute)":"Sound: MUTED (Click to unmute)"}),document.querySelectorAll(".audio-icon").forEach(e=>{e.textContent=(i.audioEnabled,"??")}),nt(i.audioEnabled?"?? Sound effects enabled":"?? Sound effects muted")}function Vt(){const e=document.getElementById("hint");e&&e.classList.add("dismissed");try{localStorage.setItem("artz-hint-seen","1")}catch{}}function ga(){const e=document.getElementById("text-input"),o=document.getElementById("mobile-text-input"),n=document.getElementById("menu-toggle-btn"),a=document.getElementById("menu-close-btn"),l=document.getElementById("drawer-backdrop"),t=document.getElementById("drawer"),d=document.getElementById("dock-toggle-btn"),f=document.getElementById("hint-dismiss"),x=document.getElementById("wordmark");if(x){const m=[{cls:"is-rippling",ms:1400},{cls:"is-playing",ms:1800},{cls:"is-dropping",ms:1600},{cls:"is-imploding",ms:1700}],p=700,D=()=>m.map(V=>V.cls),T=V=>{x.setAttribute("aria-label",V?"KINETICS — click to play title animation":"KINETICS — click to stop the title animation"),x.title=V?"Click to play":"Click to stop"};let P=!1,b=0;const C=()=>{const V=m[b];b=(b+1)%m.length,x.classList.remove(...D()),x.offsetWidth,x.classList.add(V.cls),M.wordmarkTimer=setTimeout(C,V.ms+p)};x.addEventListener("click",()=>{Ne||(P=!P,clearTimeout(M.wordmarkTimer),P?(b=0,T(!1),C()):(T(!0),x.classList.remove(...D())))})}n&&n.addEventListener("click",()=>{ua()}),a&&a.addEventListener("click",()=>{mt()}),l&&l.addEventListener("click",()=>{mt()}),t&&(t.addEventListener("click",m=>{m.target.closest(".message-option")||m.target.closest("select")||kn()}),t.querySelectorAll("select").forEach(m=>{m.addEventListener("change",kn)})),d&&d.addEventListener("click",()=>{const m=document.getElementById("dock");m&&(m.classList.contains("collapsed")?Jn():Qn(),fn())}),f&&f.addEventListener("click",Vt);try{localStorage.getItem("artz-hint-seen")==="1"&&Vt()}catch{}an=document.getElementById("status-fps");const B=document.getElementById("status-gpu");B&&(B.textContent=i.gpuPhysics?"GPU":we?"WORKER":"CPU"),qt(Bt(i.messageMode)),e&&(e.value=i.currentText,dn(i.currentText),e.addEventListener("input",()=>{o&&o.value!==e.value&&(o.value=e.value),Bn(e.value)})),o&&(o.value=i.currentText,o.addEventListener("input",()=>{e&&e.value!==o.value&&(e.value=o.value),Bn(o.value)})),document.querySelectorAll(".message-option").forEach(m=>{m.addEventListener("click",()=>{sa(m.getAttribute("data-message-mode"))})}),document.querySelectorAll(".image-input").forEach(m=>{m.addEventListener("change",()=>{la(m.files&&m.files[0]),m.value=""})}),document.querySelectorAll(".theme-swatch").forEach(m=>{m.addEventListener("click",()=>{tt(),ut(),Pt(m.getAttribute("data-theme"))})}),document.querySelectorAll("#font-select, #drawer-font-select").forEach(m=>{m.value=i.currentFont,m.addEventListener("change",async()=>{tt(),ut(),await _n(m.value)})}),document.querySelectorAll(".capture-btn").forEach(m=>{m.addEventListener("click",da)}),document.querySelectorAll(".share-btn").forEach(m=>{m.addEventListener("click",fa)}),document.querySelectorAll(".audio-btn").forEach(m=>{m.addEventListener("click",ha)}),document.querySelectorAll(".preset-chip").forEach(m=>{m.addEventListener("click",async()=>{if(s.explosionStartTime>=0)return;const p=m.getAttribute("data-text");await sn(p),Ct(p),vt()})}),document.querySelectorAll(".emoji-chip").forEach(m=>{m.addEventListener("click",async()=>{const p=m.getAttribute("data-emoji");p&&(at("emoji"),tt(),ut(),i.activeEmoji=p,i.lastEmoji=p,Oe(p),Lt(p),await Kn(p))})})}function qn(){if(we){try{we.terminate()}catch{}we=null;for(const e of s.slots)e.inFlight=!1;s.sendQueue.length=0}}const gt=[1,1.25,1.5,2];let va={level:gt.length-1,slowStreak:0,fastStreak:0};function In(e){const o=Math.min(window.devicePixelRatio,gt[e]);r.renderer.setPixelRatio(o),j.uPixelRatio.value=o}function ya(e){const o=va;if(e>28)o.slowStreak++,o.fastStreak=0,o.slowStreak>=30&&(o.slowStreak=0,o.level>0&&(o.level--,In(o.level)));else if(e<16){o.fastStreak++,o.slowStreak=0;const n=gt.length-1;o.fastStreak>=120&&o.level<n&&Math.min(window.devicePixelRatio,gt[o.level+1])>Math.min(window.devicePixelRatio,gt[o.level])&&(o.fastStreak=0,o.level++,In(o.level))}else o.slowStreak=0,o.fastStreak=0}function eo(){const e=performance.now();requestAnimationFrame(eo),Yt++,performance.now()-Zt>=500&&(an&&(an.textContent=`${Math.round(Yt*1e3/(performance.now()-Zt))} FPS`),Yt=0,Zt=performance.now());const o=r.clock.getElapsedTime(),n=Math.min(o-r.prevTime,.05);r.prevTime=o,Uo();const{keys:a,invMatrix:l,lastGestureEndTime:t}=M,{particles:d,camera:f}=r;if(d){a.ArrowUp&&(d.rotation.x-=h.rotationStep,M.lastGestureEndTime=performance.now()),a.ArrowDown&&(d.rotation.x+=h.rotationStep,M.lastGestureEndTime=performance.now()),a.ArrowLeft&&(d.rotation.y-=h.rotationStep,M.lastGestureEndTime=performance.now()),a.ArrowRight&&(d.rotation.y+=h.rotationStep,M.lastGestureEndTime=performance.now());const S=a.ArrowUp||a.ArrowDown||a.ArrowLeft||a.ArrowRight,L=performance.now()-t<h.autoReturnGracePeriodMs;if(!S&&!M.lastPinchDist&&!L&&!M.isDragging){const K=h.rotationAutoReturnLerp;d.rotation.x=wt.lerp(d.rotation.x,0,K),d.rotation.y=wt.lerp(d.rotation.y,0,K)}}(a["+"]||a["="])&&(r.targetZ-=h.zoomSpeed,r.autoFit=!1),a["-"]&&(r.targetZ+=h.zoomSpeed,r.autoFit=!1),r.targetZ=wt.clamp(r.targetZ,h.zoomMin,h.zoomMax),f.position.z=wt.lerp(f.position.z,r.targetZ,h.zoomLerp),Math.abs(f.position.z-r.targetZ)<.005&&(f.position.z=r.targetZ);const x=f.position.z*Math.tan(h.cameraAngleDeg*Math.PI/360),B=x*f.aspect;if(f.left=-B,f.right=B,f.top=x,f.bottom=-x,f.updateProjectionMatrix(),j.uPointScale.value=h.pointSizeAttenuationScale/f.position.z,!d){r.renderer.render(r.scene,f);return}if(M.pendingPointer){const S=M.pendingPointer;if(M.charge.active&&S.pointerId===M.charge.pointerId&&Math.hypot(S.clientX-M.charge.x0,S.clientY-M.charge.y0)>h.chargeCancelPx&&(M.charge.active=!1),Ae.hasPrevClient){const L=r.renderer.domElement.getBoundingClientRect(),K=(f.right-f.left)/Math.max(L.width,1);Ae.speedU=Math.hypot(S.clientX-Ae.prevCX,S.clientY-Ae.prevCY)*K/Math.max(n,1e-4)}if(Ae.prevCX=S.clientX,Ae.prevCY=S.clientY,Ae.hasPrevClient=!0,mn(S.clientX,S.clientY),M.isDragging&&S.pointerType==="mouse"){const L=S.clientX-M.prevMouseX,K=S.clientY-M.prevMouseY;r.particles&&(r.particles.rotation.y+=L*.005,r.particles.rotation.x+=K*.005),M.prevMouseX=S.clientX,M.prevMouseY=S.clientY,M.lastGestureEndTime=performance.now()}M.pendingPointer=null}l.copy(d.matrixWorld).invert(),M.mouseLocal.copy(M.mouseWorld).applyMatrix4(l);const A=s.explosionStartTime>=0;if(A?j.uMouse.value.set(-1e3,-1e3,0):j.uMouse.value.copy(M.mouseLocal),A)nn(Se)&&Bo(),M.charge.active=!1,M.charge.value=0,M.charge.release=null,M.tapRing.active=!1,M.tapRing.pending=null;else{if(M.charge.release){const K=M.charge.release;if(M.charge.release=null,Ln(K.clientX,K.clientY,Je),Je.x>-500){const Z=h.rippleTapAmp+(h.rippleChargeAmp-h.rippleTapAmp)*K.charge;on(Je.x,Je.y,Z*(Ne?.5:1))}}const S=M.mouseLocal.x,L=M.mouseLocal.y;if(S>-500&&!M.isDragging&&Ae.speedU>h.rippleMoveSpeed&&performance.now()-Ae.lastEmitMs>h.rippleEmitIntervalMs){const K=Math.min(h.rippleMoveAmpMax,Math.max(h.rippleMoveAmpMin,Ae.speedU/h.rippleMoveAmpDiv));on(S,L,K*(Ne?.5:1)),Ae.lastEmitMs=performance.now()}if(Ae.speedU=0,M.charge.active){const K=performance.now()-M.charge.t0;M.charge.value=Math.min(1,Math.max(0,(K-h.rippleTapGraceMs)/h.rippleChargeMs))}else M.charge.value!==0&&(M.charge.value=0)}const c=M.charge.active;if(he.visible=c,he.el&&(he.el.classList.toggle("is-visible",c),he.stageEl&&he.stageEl.classList.toggle("is-charging",c)),he.elInner){const S=1+M.charge.value*h.cursorChargeScale;Math.abs(S-he.scale)>.001&&(he.scale=S,he.elInner.style.transform=`scale(${S})`)}Co(Se,n);const m=j.uRipples.value;for(let S=0;S<zt;S++){const L=S*4;m[S].set(Se[L],Se[L+1],Se[L+2],Se[L+3])}const p=M.tapRing;if(!A)if(p.pending){const S=p.pending;p.pending=null,Ln(S.clientX,S.clientY,Je),Je.x>-500&&(p.x=Je.x,p.y=Je.y,p.age=0,p.count=S.count,p.active=!0)}else p.active&&(p.age+=n,p.age>.55&&(p.active=!1));j.uTapRing.value.set(p.x,p.y,p.age,p.active?p.count:0);const D=d.geometry.attributes.position,T=D.array,P=D.count,{posHome:b,explosionOrigin:C,springDisp:V,springVel:w,randomDir:F,randomSpeed:E,funnelT:G,funnelRadialX:q,funnelRadialZ:R}=s,W=nn(Se);let I,g;Math.abs(n-r.prevDt)<1e-4?(I=r.prevKFrame,g=r.prevDampFrame):(I=h.springK*(n*60),g=Math.pow(h.springDamping,n*60),r.prevDt=n,r.prevKFrame=I,r.prevDampFrame=g);let y=-1,z=0;const k=s.activeStyle>=0?s.activeStyle:i.motionStyle,v=i.activeExpansionDuration||i.expansionDuration,U=i.activeContractionDuration||i.contractionDuration,X=i.activeMaxDist||i.explosionMaxDistMultiplier;if(s.explosionStartTime>=0)if(y=o-s.explosionStartTime,y>i.totalExplosionDuration)s.explosionStartTime=-1,s.motionToken++,V.fill(0),w.fill(0),i.afterglowStartTime=o,y=-1,T&&b&&(T.set(b),D.needsUpdate=!0),r.trailPoints&&!Ne&&(r.trailPoints.visible=!0),tt(),Yn(!1),pa();else{(k===0||k===-1)&&y>=v+3&&!i.travelApplied&&(i.activeContractionDuration=i.contractionDuration||2,i.travelApplied=!0,i.audioEnabled&&Wo(i.activeContractionDuration)),y>=v&&!i.embersSpawned&&(i.embersSpawned=!0,k!==5&&Yo());const S=i.activeContractionDuration||i.contractionDuration;y<v?z=y/v:z=1-(y-v)/S}let _;if(s.explosionStartTime>=0?_=1:i.afterglowStartTime!=null?(_=Math.max(0,1-(o-i.afterglowStartTime)/h.afterglowDuration),_<=0&&(i.afterglowStartTime=null)):_=0,j.uExplosionActive.value=_,j.uTornadoActive.value=s.explosionStartTime>=0&&s.activeStyle===1?1:0,r.particles&&(r.particles.frustumCulled=z===0),r.particles&&!M.isDragging&&s.explosionStartTime>=0&&k===3&&y>=0&&y<=7.5){const S=y/7.5,L=Math.pow(Math.sin(Math.PI*S),1.2),K=.26*L,Z=-.36*L;r.particles.rotation.x=K,r.particles.rotation.y=Z,r.trailPoints&&(r.trailPoints.rotation.x=K,r.trailPoints.rotation.y=Z)}if(j.uMotionStyle.value=k>=0?k:0,j.uExplosionElapsed.value=s.explosionStartTime>=0?y:-1,r.camera){const S=r.camera,L=S.top-S.bottom,K=S.right-S.left,Z=Math.max(1,Math.min(K,L))*.205;j.uKnotScale.value=Z,i.pattern.knotScale=Z}if(i.gpuPhysics&&k!==5&&A)r.trailPoints&&(r.trailPoints.visible=!1),j.uGpuPhysics.value=1,j.uExpDuration.value=v,j.uDriftDuration.value=k===0||k===-1?3:0,j.uContractionDuration.value=U,j.uMaxDist.value=X,j.uSpinSpeed.value=i.pattern&&i.pattern.spinSpeed||5.2,j.uFunnelBottom.value=i.pattern&&i.pattern.funnelBottom||-22,j.uFunnelHeight.value=i.pattern&&i.pattern.funnelHeight||46,j.uFunnelCrownRadius.value=i.pattern&&i.pattern.funnelCrownRadius||22,j.uFunnelWaistRadius.value=i.pattern&&i.pattern.funnelWaistRadius||3.5,j.uFunnelTailRadius.value=i.pattern&&i.pattern.funnelTailRadius||.8,j.uFunnelWaistT.value=i.pattern&&i.pattern.funnelWaistT||.42,j.uFunnelCrownExp.value=i.pattern&&i.pattern.funnelCrownExp||1.4,j.uBreezeBlowDir.value=Ce&&Ce.blowDir||1,j.uBreezeIntensity.value=Ce&&Ce.intensity||1,j.uBreezeSwirl.value=Ce&&Ce.swirl!=null?Ce.swirl:0;else if(j.uGpuPhysics.value=0,we){let S=null;for(const L of s.slots)if(!L.inFlight){S=L;break}S&&(S.needsReset&&(S.posLive.set(s.explosionOrigin),S.springDisp.fill(0),S.springVel.fill(0),S.needsReset=!1),S.inFlight=!0,S.seq=s.seq++,s.sendQueue.push(S),we.postMessage({type:"update",data:{posLive:S.posLive,springDisp:S.springDisp,springVel:S.springVel,count:P,dt:n,elapsed:y,ripples:Se,kFrame:I,dampFrame:g,expansionDuration:v,driftDuration:k===0||k===3||k===-1?3:0,contractionDuration:U,explosionMaxDistMultiplier:X,knotScale:i.pattern.knotScale,breeze:Ce,sourceGeneration:s.sourceGeneration,motionToken:s.motionToken},seq:S.seq},[S.posLive.buffer,S.springDisp.buffer,S.springVel.buffer]))}else{const S=i.pattern,L={x:0,y:0,z:0},K=k===1&&S.funnelHeight&&G&&q&&R,Z=C||b,te=k===0||k===3||k===-1?3:0;y>=0&&k===5&&((Xe.initializedToken!==s.motionToken||Xe.count!==P)&&jn(Xe,b,Z,P,S,s.motionToken),So(Xe,b,n,y,S),Xe.predatorStrike.active&&!i.dodgeEmbersFired&&(i.dodgeEmbersFired=!0,On(Xe.predatorStrike)));for(let Q=0;Q<P;Q++){const u=Q*3,H=u+1,O=u+2;let $,ne,N;if(y>=0)if(k===1&&K)Un(Q,b[u],b[H],b[O],G[Q],q[Q],R[Q],(E?E[Q]:1)*.35+.85,y,S,L),$=L.x,ne=L.y,N=L.z;else if(k===2)Wn(Q,b[u],b[H],b[O],(E?E[Q]:1)*.35+.85,y,Ce,L),$=L.x,ne=L.y,N=L.z;else if(k===3)Hn(Q,b[u],b[H],b[O],(E?E[Q]:1)*.35+.85,y,S,L),$=L.x,ne=L.y,N=L.z;else if(k===4)ln(Q,b[u],b[H],b[O],(E?E[Q]:1)*.35+.85,y,S,L),$=L.x,ne=L.y,N=L.z;else if(k===5)$=Xe.pos[u],ne=Xe.pos[H],N=Xe.pos[O];else{const Te=E[Q]*X;Gn(Z[u],Z[H],Z[O],F[u],F[H],F[O],Te,v,te,U,y,L),$=L.x,ne=L.y,N=L.z}else $=b[u],ne=b[H],N=b[O];const oe=T[u],J=T[H],ee=T[O];let me=0,pe=0,Me=0;if(W&&(Fo(oe,J,ee,Se,Mt),me=Mt.x,pe=Mt.y,Me=Mt.z),w[u]=(w[u]+(me-V[u])*I)*g,w[H]=(w[H]+(pe-V[H])*I)*g,w[O]=(w[O]+(Me-V[O])*I)*g,V[u]+=w[u],V[H]+=w[H],V[O]+=w[O],T[u]=$+V[u],T[H]=ne+V[H],T[O]=N+V[O],y>=0){const Te=T[u]-Z[u],re=T[H]-Z[H],se=T[O]-Z[O],le=Te*Te+re*re+se*se;le>Rt&&(Rt=le)}}i.actualTravelRadius=Math.sqrt(Rt),D.needsUpdate=!0,s.positionsDirty=!0}Oo(),Zo(n),r.renderer.render(r.scene,f),ya(performance.now()-e)}async function xa(){r.scene=new io,r.camera=new ro(-1,1,1,-1,-600,600),r.camera.position.z=r.targetZ,r.renderer=new so({antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),r.renderer.setClearColor(h.clearColor,1);const e=r.renderer.domElement;if(e.setAttribute("role","img"),e.setAttribute("aria-label","Kinetic particle sculpture — interactive particle animation"),e.addEventListener("webglcontextlost",c=>{c.preventDefault(),nt("WebGL context lost — attempting restoration...")},!1),e.addEventListener("webglcontextrestored",async()=>{nt("WebGL context restored"),await We(i.currentText,!1)},!1),document.getElementById("stage").appendChild(e),xt(),!(new URLSearchParams(window.location.search).get("noworker")==="1"))try{we=new Worker(new URL("/ParticlesSimulations/assets/physics.worker-C3QlbnOy.js",import.meta.url),{type:"module"}),we.onmessage=function(c){const{type:m,seq:p,posLive:D,springDisp:T,springVel:P,travelRadius:b,predatorStrike:C,sourceGeneration:V,motionToken:w}=c.data;if(m==="randomized"){if(c.data.sourceGeneration!==s.sourceGeneration||c.data.motionToken!==s.motionToken)return;s.randomized={dirs:c.data.dirs,style:c.data.style},s.activeStyle=c.data.style;return}if(m==="update"){let F=-1;for(let q=0;q<s.sendQueue.length;q++)if(s.sendQueue[q].seq===p){F=q;break}if(F===-1)return;const E=s.sendQueue.splice(F,1)[0];if(E.inFlight=!1,E.posLive=D,E.springDisp=T,E.springVel=P,V!==s.sourceGeneration||w!==s.motionToken)return;typeof b=="number"&&b>0&&(i.actualTravelRadius=b),C&&!i.dodgeEmbersFired&&(i.dodgeEmbersFired=!0,On(C));const G=r.particles&&r.particles.geometry.attributes.position;G&&G.array.length===D.length&&(G.array.set(D),G.needsUpdate=!0,s.positionsDirty=!0)}},we.onerror=()=>{console.error("Physics worker error — switching to CPU fallback."),qn()},we.onmessageerror=()=>{console.error("Physics worker message error — switching to CPU fallback."),qn()}}catch(c){console.error("Failed to initialize physics Web Worker:",c)}await document.fonts.ready.catch(()=>{});const n=window.location.search||(window.location.hash.includes("?")?window.location.hash.substring(window.location.hash.indexOf("?")):""),a=new URLSearchParams(n),l=a.get("text")||a.get("t")||a.get("emoji")||"Bring your message!",t=a.get("theme")||"ember",d=a.get("font")||"Outfit",f=a.get("preset");a.get("gpu")==="0"&&(i.gpuPhysics=!1),i.currentText=l,i.currentTheme=t,i.currentFont=d,h.emojiOptions.includes(l)?(i.activeEmoji=l,i.lastEmoji=l,i.messageMode="emoji",i.lastText="Bring your message!"):(i.messageMode="text",i.lastText=l);const B=l.toUpperCase(),A=f?f.toUpperCase():h.presets[B]&&B!=="DEFAULT"?B:null;A&&h.presets[A]?(Pt(t,!1),await We(i.currentText,!1),await sn(A,!1),Ct(A)):h.presets[B]&&B!=="DEFAULT"?(await sn(B,!1),Ct(B)):(Pt(t,!1),await We(i.currentText,!1)),ga(),at(i.messageMode),he.el=document.getElementById("cursor-ring"),he.elInner=he.el?he.el.firstElementChild:null,he.stageEl=document.getElementById("stage"),window.addEventListener("pointermove",c=>{M.pendingPointer={clientX:c.clientX,clientY:c.clientY,pointerType:c.pointerType,pointerId:c.pointerId},Rn(c)}),window.addEventListener("pointerdown",No),window.addEventListener("pointerdown",Rn),window.addEventListener("pointerdown",c=>{kt(c)||Vt()}),window.addEventListener("keydown",c=>{(c.key===" "||c.key.startsWith("Arrow")||c.key==="+"||c.key==="-"||c.key==="=")&&Vt()}),window.addEventListener("pointerup",Vn),window.addEventListener("pointercancel",Vn),window.addEventListener("pointerleave",()=>{M.mouseWorld.set(-1e3,-1e3,0),j.uMouse.value.set(-1e3,-1e3,0),M.isDragging=!1,M.charge.active=!1,M.charge.release=null}),window.addEventListener("touchstart",$o,{passive:!1}),window.addEventListener("touchmove",Qo,{passive:!1}),window.addEventListener("touchend",Jo),window.addEventListener("resize",xt),window.addEventListener("keydown",c=>{if(c.key==="Escape"){const m=document.getElementById("drawer");if(m&&m.classList.contains("open")){mt();return}}M.keys[c.key]=!0,(c.code==="Space"||c.key.startsWith("Arrow"))&&document.activeElement.tagName!=="INPUT"&&document.activeElement.tagName!=="SELECT"&&(c.preventDefault(),c.code==="Space"&&s.explosionStartTime<0&&(Zn(),vt()))}),window.addEventListener("keyup",c=>M.keys[c.key]=!1),window.addEventListener("popstate",async()=>{const c=new URLSearchParams(window.location.search),m=c.get("t")||"Bring your message!",p=c.get("theme")||"ember",D=c.get("font")||"Outfit";i.currentText=m,i.currentTheme=p,i.currentFont=D;const T=h.emojiOptions.includes(m);i.activeEmoji=T?m:null,T?i.lastEmoji=m:i.lastText=m,at(T?"emoji":"text"),Lt(m),Pt(p,!1),T?(Oe(m),await We(m,!1)):await _n(D,!1);const P=m.toUpperCase();h.presets[P]&&P!=="DEFAULT"?Ct(P):tt(),Oe(i.activeEmoji)}),eo(),window.__artzReady=!0}window.__artzDebug={_render:()=>r,triggerExplosion:vt,get particleCount(){return s.posLive?s.posLive.length/3:0},get usingWorker(){return!!we},get usingGpu(){return i.gpuPhysics},get geometryCount(){return r.renderer?r.renderer.info.memory.geometries:-1},get textureCount(){return r.renderer?r.renderer.info.memory.textures:-1},get renderCalls(){return r.renderer?r.renderer.info.render.calls:-1},snapshot(e=96){var d;const o=s.posHome,n=s.explosionOrigin,a=Math.min(e*3,o?o.length:0);let l=(d=r.particles)==null?void 0:d.geometry.attributes.position.array;const t=s.activeStyle>=0?s.activeStyle:i.motionStyle;if(i.gpuPhysics&&t!==5&&s.explosionStartTime>=0&&o){const f=r.clock.getElapsedTime()-s.explosionStartTime,x=i.activeExpansionDuration||i.expansionDuration,B=i.activeContractionDuration||i.contractionDuration,A=i.activeMaxDist||i.explosionMaxDistMultiplier,c=t===0||t===3||t===-1?3:0,m={x:0,y:0,z:0},p=new Float32Array(a);for(let D=0;D<a/3;D++){const T=D*3,P=T+1,b=T+2;if(t===1)Un(D,o[T],o[P],o[b],s.funnelT?s.funnelT[D]:0,s.funnelRadialX?s.funnelRadialX[D]:0,s.funnelRadialZ?s.funnelRadialZ[D]:0,(s.randomSpeed?s.randomSpeed[D]:1)*.35+.85,f,i.pattern,m);else if(t===2)Wn(D,o[T],o[P],o[b],(s.randomSpeed?s.randomSpeed[D]:1)*.35+.85,f,Ce,m);else if(t===3)Hn(D,o[T],o[P],o[b],(s.randomSpeed?s.randomSpeed[D]:1)*.35+.85,f,i.pattern,m);else if(t===4)ln(D,o[T],o[P],o[b],(s.randomSpeed?s.randomSpeed[D]:1)*.35+.85,f,i.pattern,m);else{const C=(s.randomSpeed?s.randomSpeed[D]:1)*A,V=n||o;Gn(V[T],V[P],V[b],s.randomDir?s.randomDir[T]:0,s.randomDir?s.randomDir[P]:0,s.randomDir?s.randomDir[b]:0,C,x,c,B,f,m)}p[T]=m.x,p[P]=m.y,p[b]=m.z}l=p}return{position:l?Array.from(l.slice(0,a)):[],home:o?Array.from(o.slice(0,a)):[],explosionOrigin:n?Array.from(n.slice(0,a)):[],funnelT:s.funnelT?Array.from(s.funnelT.slice(0,e)):[],activeStyle:s.activeStyle,funnelProfile:{height:i.pattern.funnelHeight||0,bottom:i.pattern.funnelBottom||0,tailRadius:Et(.05,i.pattern),waistRadius:Et(.5,i.pattern),crownRadius:Et(.95,i.pattern),fadeStart:i.pattern.funnelFadeStart||0,fadeEnd:i.pattern.funnelFadeEnd||0},rotation:r.particles?[r.particles.rotation.x,r.particles.rotation.y,r.particles.rotation.z]:[0,0,0],sourceGeneration:s.sourceGeneration,motionToken:s.motionToken,explosionActive:s.explosionStartTime>=0,elapsed:s.explosionStartTime>=0?r.clock.getElapsedTime()-s.explosionStartTime:-1,expDuration:i.activeExpansionDuration||i.expansionDuration,conDuration:i.activeContractionDuration||i.contractionDuration,randomized:s.randomized?{style:s.randomized.style,dirs:Array.from(s.randomized.dirs)}:{style:-1,dirs:[]}}},triggerExplosion:vt,get rippleCount(){let e=0;for(let o=3;o<Se.length;o+=4)Se[o]>0&&e++;return e},get ripples(){return Array.from(Se)},get charge(){return{active:M.charge.active,value:M.charge.value}},get cursor(){return{visible:he.visible,scale:he.scale}},get tapRing(){return{active:M.tapRing.active,count:M.tapRing.count}},emitTestRipple(e,o,n){on(e,o,n)},rippleProfile(e){return cn(e)}};xa();
