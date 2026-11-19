/*
 * space-viz - An interactive astrophysics visualization
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Licensed under the GNU AGPL-3.0-only, with additional terms under
 * Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

// ── Void shaders ────────────────────────────────────────────────────────
export const voidVert = `varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const voidFrag = `uniform float uT;varying vec3 vN;void main(){float cosA=abs(dot(vN,vec3(0,0,1)));float rim=pow(1.0-cosA,5.0);float pulse=0.45+0.55*sin(uT*0.25+0.5);vec3 col=vec3(0.02,0.07,0.22);gl_FragColor=vec4(col,rim*0.055*pulse);}`;

// ── Filament shaders ─────────────────────────────────────────────────────
export const filamentVert = `
attribute float aT,aW,aPhase,aDist,aBright;
uniform float uTime;
varying float vA,vT,vBright;
void main(){
  vec3 p=position;
  float wave=sin(aT*7.0-uTime*1.0+aPhase)*aW*0.045;
  float wave2=cos(aT*11.0+uTime*0.7+aPhase*1.4)*aW*0.025;
  p.y+=wave; p.x+=wave2;
  float eFade=smoothstep(0.,0.07,aT)*smoothstep(1.,0.93,aT);
  float pulse=0.5+0.5*sin(aT*9.0-uTime*1.8+aPhase);
  vA=eFade*(0.55+0.45*pulse); vT=aT; vBright=aBright;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
  gl_PointSize=1.6;
}`;
export const filamentFrag = `
varying float vA,vT,vBright;
void main(){
  if(vA<0.01)discard;
  vec3 cold=vec3(0.04,0.14,0.52);
  vec3 warm=vec3(0.38,0.65,1.0);
  vec3 col=mix(cold,warm,vBright*0.8+vT*(1.0-vT)*1.4);
  gl_FragColor=vec4(col,vA*0.65);
}`;

// ── Sheet / wall shaders ─────────────────────────────────────────────────
export const sheetVert = `attribute float aFade,aPhase;uniform float uTime;varying float vA;void main(){float pulse=0.35+0.65*sin(aPhase+uTime*0.55);vA=aFade*pulse;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_PointSize=1.1;}`;
export const sheetFrag = `varying float vA;void main(){if(vA<0.005)discard;gl_FragColor=vec4(0.12,0.28,0.72,vA*0.28);}`;

// ── Node shaders ─────────────────────────────────────────────────────────
export const nodeVert = `
attribute float aMass,aPhase,aIsQuasar;
uniform float uTime;
varying float vA,vMass,vIsQsr;
void main(){
  float pulse=0.75+0.25*sin(uTime*1.2+aPhase);
  vA=pulse; vMass=aMass; vIsQsr=aIsQuasar;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  float sz=2.5+aMass*4.5+aIsQuasar*3.0;
  gl_PointSize=sz;
}`;
export const nodeFrag = `
varying float vA,vMass,vIsQsr;
void main(){
  vec2 cxy=gl_PointCoord-0.5; float d=length(cxy);
  if(d>0.5)discard;
  float soft=1.0-smoothstep(0.0,0.5,d);
  float glow=exp(-d*d*10.0);
  vec3 coreCol=mix(vec3(0.88,0.94,1.0),vec3(1.0,0.88,0.42),vIsQsr);
  vec3 glowCol=mix(vec3(0.15,0.35,0.95),vec3(0.95,0.5,0.05),vIsQsr);
  vec3 col=mix(glowCol,coreCol,glow);
  gl_FragColor=vec4(col,soft*vA*0.92);
}`;

// ── Halo shaders ─────────────────────────────────────────────────────────
export const haloVert = `varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const haloFrag = `uniform float uT,uMass,uIsQuasar;varying vec3 vN;void main(){float rim=pow(1.0-abs(dot(vN,vec3(0,0,1))),4.5);float pulse=0.65+0.35*sin(uT*0.9+uMass*2.1);vec3 col=mix(vec3(0.06,0.18,0.72),vec3(0.85,0.42,0.04),uIsQuasar);float alpha=rim*0.22*pulse*uMass*0.5;gl_FragColor=vec4(col,alpha);}`;

// ── Dark matter shaders ──────────────────────────────────────────────────
export const dmVert = `attribute float aR,aPhase;uniform float uTime;varying float vA,vR;void main(){vR=aR;float nfw=1.0/(aR*0.4+0.1)*1.0/pow(1.0+aR*3.0,2.0);float pulse=0.8+0.2*sin(uTime*0.45+aPhase);vA=clamp(nfw*pulse,0.0,1.0);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_PointSize=1.4;}`;
export const dmFrag = `varying float vA,vR;void main(){if(vA<0.008)discard;vec3 col=mix(vec3(0.5,0.72,1.0),vec3(0.04,0.07,0.25),vR*vR);gl_FragColor=vec4(col,vA*0.18);}`;

// ── Baryon stream shaders ────────────────────────────────────────────────
export const streamVert = `attribute float aT,aPhase;uniform float uTime;varying float vA,vT;void main(){vec3 p=position;float eFade=smoothstep(0.,0.1,aT)*smoothstep(1.,0.85,aT);float trav=fract(aT-uTime*0.25+aPhase);float pulse=exp(-pow(trav-0.5,2.0)*18.0);vA=eFade*pulse*0.6;vT=aT;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);gl_PointSize=1.4;}`;
export const streamFrag = `varying float vA,vT;void main(){if(vA<0.005)discard;vec3 col=mix(vec3(0.03,0.1,0.4),vec3(0.4,0.7,1.0),vT);gl_FragColor=vec4(col,vA*0.55);}`;
