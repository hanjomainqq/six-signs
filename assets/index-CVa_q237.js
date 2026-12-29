(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=26,is=30,xc={furnace:{name:`Bigger furnace`,text:`Fireballs hit a wider area`},embers:{name:`Embers`,text:`Fireballs leave the ground burning`},arcs:{name:`Long arcs`,text:`Lightning jumps to 3 more`},burst:{name:`Bad company`,text:`Copies explode harder and wider`},fist:{name:`Heavy fist`,text:`Fist hits harder and further`},bolts:{name:`Split bolt`,text:`Two fingers fires at 1 more`},heart:{name:`Second wind`,text:`Get 2 hearts back`},focus:{name:`Focus`,text:`Ultimate charges faster`}},_l=class{hearts=5;maxHearts=5;wave=0;time=0;kills=0;charge=0;shield=0;slow=0;foes=[];decoys=[];fires=[];choices=null;over=!1;won=!1;owned={};height;random;waveLeft=0;spawnIn=0;safe=0;nextId=1;bossOut=!1;constructor(e=360,t=Math.random){this.height=e,this.random=t}get charged(){return this.charge>=is}get chargeLevel(){return Math.min(1,this.charge/is)}get boss(){return this.foes.find(e=>e.boss)??null}get inView(){return this.foes.filter(e=>Math.abs(e.x)<176&&Math.abs(e.y)<this.height/2-4)}has(e){return this.owned[e]??0}spawn(e,t,n=!1){let r=this.height/2+24,i=Math.min(204/Math.max(1e-6,Math.abs(Math.cos(t))),r/Math.max(1e-6,Math.abs(Math.sin(t)))),a=n?95:3+Math.floor(this.wave/2)+(e===`storm`?2:0);this.foes.push({id:this.nextId++,kind:e,x:Math.cos(t)*i,y:Math.sin(t)*i,hp:a,max:a,boss:n,speed:n?7:(e===`crowd`?21:e===`storm`?13:17)+this.wave*.8,r:n?40:15,stun:0,flash:0,phase:this.random()*6})}tick(e){if(this.over||this.choices)return[];let t=[];this.time+=e,this.wave===0&&(this.wave=1,this.waveLeft=lr,this.spawnIn=1,t.push({type:`wave`,wave:1})),this.shield=Math.max(0,this.shield-e),this.slow=Math.max(0,this.slow-e),this.safe=Math.max(0,this.safe-e);let n=this.wave===6;if(this.waveLeft-=e,n&&!this.bossOut&&(this.bossOut=!0,this.spawn(`fire`,-Math.PI/2,!0),t.push({type:`boss`})),this.spawnIn-=e,this.spawnIn<=0&&(n||this.waveLeft>3)){let e=this.random()*Math.PI*2,t=[`fire`,`storm`,`crowd`][Math.floor(this.random()*3)],r=n?3:2+Math.floor((this.wave+1)/2);for(let n=0;n<r;n++)this.spawn(t,e+(n-(r-1)/2)*.2);this.spawnIn=n?6:Math.max(3,5.4-this.wave*.42)}for(let n of this.foes){if(n.flash=Math.max(0,n.flash-e),n.stun>0){n.stun-=e;continue}let r={x:0,y:0},i=Math.hypot(n.x,n.y);for(let e of this.decoys){let t=Math.hypot(e.x-n.x,e.y-n.y);t<i+60&&t<160&&(i=t,r=e)}let a=r.x-n.x,o=r.y-n.y,s=Math.hypot(a,o)||1,c=n.speed*(this.slow>0?.35:1)*e;if(s>n.r+(r.x||r.y?6:0)&&(n.x+=a/s*c,n.y+=o/s*c),Math.hypot(n.x,n.y)<n.r+13){if(this.shield>0)this.shield=0,t.push({type:`blocked`}),this.shove(150,90);else if(this.safe<=0&&(this.hearts--,this.safe=1.4,t.push({type:`hurt`}),this.shove(130,80),this.hearts<=0))return[...t,...this.finish(!1)]}}for(let t of this.fires){t.left-=e;for(let n of this.foes)Math.hypot(n.x-t.x,n.y-t.y)<t.r+n.r&&this.hurt(n,2.2*e,null)}this.fires=this.fires.filter(e=>e.left>0);for(let n of this.decoys){if(n.left-=e,n.left>0)continue;let r=58+20*this.has(`burst`);t.push({type:`pop`,x:n.x,y:n.y,r}),this.area(n.x,n.y,r,(5+3*this.has(`burst`))*n.power,`crowd`)}if(this.decoys=this.decoys.filter(e=>e.left>0),t.push(...this.sweep()),this.over)return t;if(!n&&this.waveLeft<=0){this.wave++,this.waveLeft=lr,this.spawnIn=1.5;let e=Object.keys(xc).filter(e=>e===`heart`?this.hearts<this.maxHearts:this.has(e)<3);this.choices=e.map(e=>({u:e,k:this.random()})).sort((e,t)=>e.k-t.k).slice(0,3).map(e=>e.u),t.push({type:`choose`})}return t}choose(e){let t=this.choices?.[e];return t?(this.owned[t]=this.has(t)+1,t===`heart`&&(this.hearts=Math.min(this.maxHearts,this.hearts+2)),this.choices=null,[{type:`wave`,wave:this.wave}]):[]}quick(e){if(this.over||this.choices)return[];let t=this.inView.sort((e,t)=>Math.hypot(e.x,e.y)-Math.hypot(t.x,t.y)),n=[];if(e===`fist`){let e=80+14*this.has(`fist`);this.area(0,0,e,2+this.has(`fist`),null),n.push({type:`smash`,r:e})}else if(e===`two`){let e=t.slice(0,1+this.has(`bolts`));e.forEach(e=>this.hurt(e,3,null)),n.push({type:`bolt`,to:e.map(({x:e,y:t})=>({x:e,y:t}))})}else if(e===`horns`){let e=t.slice(0,4);e.forEach(e=>this.hurt(e,1.2,null)),n.push({type:`spikes`,to:e.map(({x:e,y:t})=>({x:e,y:t}))})}else e===`palm`?(this.shove(125,60),n.push({type:`push`,r:125})):e===`shaka`?(this.slow=2,n.push({type:`slow`,r:210})):(this.shield=5,n.push({type:`shield`,r:30}));return[...n,...this.sweep()]}cast(e){if(this.over||this.choices)return[];let t=this.charged?2:1,n=[];if(e===`fire`){let e=82+18*this.has(`furnace`),r={x:0,y:-70},i=-1;for(let t of this.inView){let n=this.foes.reduce((n,r)=>n+ +(Math.hypot(t.x-r.x,t.y-r.y)<e),0)+60/(60+Math.hypot(t.x,t.y));n>i&&(i=n,r={x:t.x,y:t.y})}this.area(r.x,r.y,e,8*t,`fire`),this.has(`embers`)&&this.fires.push({...r,r:e*.8,left:2+2*this.has(`embers`)}),n.push({type:`fire`,...r,r:e})}else if(e===`storm`){let e=[{x:0,y:0}],r=this.inView;for(let n=0;n<6+3*this.has(`arcs`)&&r.length;n++){let n=e[e.length-1];r.sort((e,t)=>Math.hypot(e.x-n.x,e.y-n.y)-Math.hypot(t.x-n.x,t.y-n.y));let i=r.shift();e.push({x:i.x,y:i.y}),i.stun=Math.max(i.stun,.8),this.hurt(i,6*t,`storm`)}n.push({type:`storm`,path:e})}else{let e=this.random()*6;this.decoys.push(...[0,1,2].map(n=>({x:Math.cos(e+n*2.094)*85,y:Math.sin(e+n*2.094)*85,left:4.5,power:t}))),n.push({type:`crowd`})}return[...n,...this.sweep()]}ultimate(e){if(this.over||this.choices||!this.charged)return[];this.charge=0;for(let t of this.foes)this.hurt(t,e===`sunfall`?30:16,null),e===`stormline`&&(t.stun=5);return[{type:`ultimate`,kind:e},...this.sweep()]}hurt(e,t,n){e.hp-=t*(n===e.kind&&!e.boss?2:1),e.flash=.12}area(e,t,n,r,i){for(let a of this.foes)Math.hypot(a.x-e,a.y-t)<n+a.r&&this.hurt(a,r,i)}shove(e,t){for(let n of this.foes){let r=Math.hypot(n.x,n.y)||1;if(r>e+n.r)continue;let i=t*(n.boss?.3:1);n.x+=n.x/r*i,n.y+=n.y/r*i,n.stun=Math.max(n.stun,.3)}}sweep(){let e=[],t=this.charged,n=!1;for(let t of this.foes)t.hp<=0&&(this.kills++,this.charge+=1+.35*this.has(`focus`),e.push({type:`kill`,foe:t}),n||=t.boss);return this.foes=this.foes.filter(e=>e.hp>0),this.charged&&!t&&e.push({type:`charged`}),n&&e.push(...this.finish(!0)),e}finish(e){return this.over=!0,this.won=e,[{type:`end`,won:e}]}},i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,ee=1021,E=1022,D=1023,te=1026,O=1027,k=1028,ne=1029,re=1030,A=1031,ie=1033,ae=33776,oe=33777,se=33778,j=33779,ce=35840,M=35841,le=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37488,he=37489,ge=37490,_e=37491,ve=37808,ye=37809,be=37810,xe=37811,Se=37812,Ce=37813,we=37814,Te=37815,Ee=37816,et=37817,tt=37818,nt=37819,rt=37820,it=37821,at=36492,ot=36494,st=36495,ct=36283,lt=36284,ut=36285,dt=36286,ft=2300,N=2301,pt=2302,mt=2303,ht=2400,P=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=2e3;function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,F(...e))}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var mn=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new L,_n=new hn,R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new R,yn=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=Tt(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new L,ir=class e extends an{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=D,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=ln(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new mn(0,0),this.repeat=new mn(1,1),this.center=new mn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=un(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],E=r[9],D=r[13],te=r[2],O=r[6],k=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*te+c*re,i[4]=a*S+o*ee+s*O+c*A,i[8]=a*C+o*E+s*k+c*ie,i[12]=a*w+o*D+s*ne+c*ae,i[1]=l*x+u*T+d*te+f*re,i[5]=l*S+u*ee+d*O+f*A,i[9]=l*C+u*E+d*k+f*ie,i[13]=l*w+u*D+d*ne+f*ae,i[2]=p*x+m*T+h*te+g*re,i[6]=p*S+m*ee+h*O+g*A,i[10]=p*C+m*E+h*k+g*ie,i[14]=p*w+m*D+h*ne+g*ae,i[3]=_*x+v*T+y*te+b*re,i[7]=_*S+v*ee+y*O+b*A,i[11]=_*C+v*E+y*k+b*ie,i[15]=_*w+v*D+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,ee=u*h-d*m,E=u*g-f*m,D=d*g-f*h,te=_*D-v*E+y*ee+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*D-s*E+c*ee)*O,e[1]=(r*E-n*D-i*ee)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*D-c*w)*O,e[5]=(t*D-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*E-o*T+c*C)*O,e[9]=(n*T-t*E-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*ee-s*C)*O,e[13]=(t*ee-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new L,fr=new ur,pr=new L(0,0,0),mr=new L(1,1,1),hr=new L,gr=new L,_r=new L,vr=new ur,yr=new hn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-un(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(un(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new L,wr=new hn,Tr=new ur,Er=new L,ei=new L,ti=new L,ni=new hn,ri=new L(1,0,0),ii=new L(0,1,0),ai=new L(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new br,r=new hn,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new R}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?I(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new L(0,1,0);var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=gi[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return xn.workingToColorSpace(xi.copy(this),e),Math.round(un(xi.r*255,0,255))*65536+Math.round(un(xi.g*255,0,255))*256+Math.round(un(xi.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=vt){xn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=dn(_i.h,vi.h,t),r=dn(_i.s,vi.s,t),i=dn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new bi;bi.NAMES=gi;var Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new L,wi=new L,Ti=new L,Ei=new L,ea=new L,ta=new L,na=new L,ra=new L,ia=new L,aa=new L,oa=new ar,sa=new ar,ca=new ar,la=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new L,new L,new L,new L,new L,new L,new L,new L],fa=new L,pa=new ua,ma=new L,ha=new L,ga=new L,_a=new L,va=new L,ya=new L,ba=new L,xa=new L,Sa=new L,Ca=new L,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new L,eo=new mn,to=0,no=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=y,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new ua,so=new L,co=new L,lo=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new ur,po=new fi,mo=new L,ho=new ua,go=new ua,_o=new L,vo=new L,yo=new L,bo=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new mn,p=new mn,m=new mn,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=new L,So=new L,Co=new R,wo=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new mn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new L,ts=new L,ns=new L,rs=new L,t=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=rs.dot(this.direction),s=-rs.dot(ns),c=rs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ts).addScaledVector(ns,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),r=es.dot(es)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,ee,E,D,te,O,k,ne,re;if(y>=b&&y>=x?(w=s,E=u,O=p,re=g,s>=0?(S=c,C=l,T=d,ee=f,D=m,te=h,k=_,ne=v):(S=l,C=c,T=f,ee=d,D=h,te=m,k=v,ne=_)):b>=x?(w=c,E=d,O=m,re=_,c>=0?(S=l,C=s,T=f,ee=u,D=h,te=p,k=v,ne=g):(S=s,C=l,T=u,ee=f,D=p,te=h,k=g,ne=v)):(w=l,E=f,O=h,re=v,l>=0?(S=s,C=c,T=u,ee=d,D=p,te=m,k=g,ne=_):(S=c,C=s,T=d,ee=u,D=m,te=p,k=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*E,se=ee-ie*E,j=D-A*O,ce=te-ie*O,M=k-A*re,le=ne-ie*re,ue=M*ce-le*j,de=oe*le-se*M,fe=j*se-ce*oe;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ae*(ue*E+de*O+fe*re);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},os=new ur,ss=new t,cs=new lo,ls=new L,us=new L,ds=new L,fs=new L,ps=new L,ms=new L,hs=new L,gs=new mn,_s=new mn,vs=new mn,ys=new ar,bs=new ar,xs=new L,Ss=new L,Cs=class extends fi{constructor(e=new bo,t=new as){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ys.fromBufferAttribute(a[e],t),o?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(n),r))}n.add(bs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),ss.copy(e.ray).recast(e.near),cs.containsPoint(ss.origin)===!1&&(ss.intersectSphere(cs,ls)===null||ss.origin.distanceToSquared(ls)>(e.far-e.near)**2)||(os.copy(i).invert(),ss.copy(e.ray).applyMatrix4(os),(n.boundingBox===null||ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ws(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ws(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ws(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ws(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ws(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,us),e.getVertexAttribute(`position`,c,ds),e.getVertexAttribute(`position`,l,fs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,us,ds,fs,xs);if(u){let t=new L;la.getBarycoord(xs,us,ds,fs,t),i&&(e.getVertexAttribute(`uv`,s,gs),e.getVertexAttribute(`uv`,c,_s),e.getVertexAttribute(`uv`,l,vs),u.uv=new mn().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gs),e.getVertexAttribute(`uv1`,c,_s),e.getVertexAttribute(`uv1`,l,vs),u.uv1=new mn().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ps),e.getVertexAttribute(`normal`,c,ms),e.getVertexAttribute(`normal`,l,hs),u.normal=new L().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};la.getNormal(us,ds,fs,n.normal),u.face=n,u.barycoord=t}return u}var Ts=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Es=new lo,ec=new mn(.5,.5),tc=new L,nc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476+ec.distanceTo(e.center),Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new ur,ic=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nc),n[e].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ac=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new bi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oc=new ur,sc=new t,cc=new lo,lc=new L,uc=class extends fi{constructor(e=new bo,t=new ac){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),cc.radius+=i,e.ray.intersectsSphere(cc)===!1)return;oc.copy(r).invert(),sc.copy(e.ray).applyMatrix4(oc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);lc.fromBufferAttribute(l,n),dc(lc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)lc.fromBufferAttribute(l,a),dc(lc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dc(e,t,n,r,i,a,o){let s=sc.distanceSqToPoint(e);if(s<n){let n=new L;sc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fc=class extends ir{constructor(e,t,n,r,i=u,a=u,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function d(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},pc=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hc=class extends ir{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=te,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gc=class extends hc{constructor(e,t=v,n=301,r,i,a=s,o=s,c,l=te){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_c=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vc=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0,E=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ee+=6}o.addGroup(f,ee,_),f+=ee,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yc=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function bc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sc(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=bc(e[n]);for(let e in r)t[e]=r[e]}return t}function Sc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var wc={clone:bc,merge:n},Tc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ec=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,el=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tc,this.fragmentShader=Ec,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new mn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends el{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nl=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function al(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ol=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sl=class extends ol{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case P:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case P:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cl=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ll=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends ol{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pl(n,t,g,y,r);i[p]=dl(x,o,_,b,m)}return i}};function dl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ml=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),al(e.settings)&&(n.settings={inTangents:il(e.settings.inTangents,Array),outTangents:il(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ft:t=this.InterpolantFactoryMethodDiscrete;break;case N:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ft;case this.InterpolantFactoryMethodLinear:return N;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;al(this.settings)&&(hl(this.settings.inTangents,e),hl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;al(this.settings)&&(gl(this.settings.inTangents,e),gl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,al(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ml.prototype.ValueTypeName=``,ml.prototype.TimeBufferType=Float32Array,ml.prototype.ValueBufferType=Float32Array,ml.prototype.DefaultInterpolation=N;var r=class extends ml{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=ft,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};vl.prototype.ValueTypeName=`color`;var yl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};yl.prototype.ValueTypeName=`number`;var bl=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};xl.prototype.ValueTypeName=`quaternion`,xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends ml{constructor(e,t,n){super(e,t,n)}};Sl.prototype.ValueTypeName=`string`,Sl.prototype.ValueBufferType=Array,Sl.prototype.DefaultInterpolation=ft,Sl.prototype.InterpolantFactoryMethodLinear=void 0,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};Cl.prototype.ValueTypeName=`vector`;var wl=new L,Tl=new hn,El=new L,eu=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tu=new L,nu=new mn,ru=new mn,iu=class extends eu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tu.x,tu.y).multiplyScalar(-e/tu.z),tu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tu.x,tu.y).multiplyScalar(-e/tu.z)}getViewSize(e,t){return this.getViewBounds(e,nu,ru),t.subVectors(ru,nu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},au=class extends eu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=-90,su=1,cu=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new iu(ou,su,e,t);r.layers=this.layers,this.add(r);let i=new iu(ou,su,e,t);i.layers=this.layers,this.add(i);let a=new iu(ou,su,e,t);a.layers=this.layers,this.add(a);let o=new iu(ou,su,e,t);o.layers=this.layers,this.add(o);let s=new iu(ou,su,e,t);s.layers=this.layers,this.add(s);let c=new iu(ou,su,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lu=class extends iu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uu=RegExp(`[\\[\\]\\.:\\/]`,`g`),du=`[^\\[\\]\\.:\\/]`,fu=`((?:WC+[\\/:])*)`.replace(`WC`,du),pu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,du),mu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,du),hu=RegExp(`^`+fu+`([^\\[\\]:\\/]+)?`+pu+mu+`$`),gu=[`material`,`materials`,`bones`,`map`],_u=[`__proto__`,`constructor`,`prototype`],vu=class{constructor(e,t,n){let r=n||yu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(uu,``)}static parseTrackName(e){let t=hu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_u.includes(r)||_u.includes(n.objectIndex)||_u.includes(i)||_u.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function bu(e,t,n,r){let i=function(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ee:return e*t;case k:case ne:return e*t/i.components*i.byteLength;case re:case A:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case ie:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case ue:return Math.max(e,16)*Math.max(t,8)/4;case ce:case le:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case ge:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case at:case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}yu.Composite=vu,yu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yu.prototype.GetterByBindingType=[yu.prototype._getValue_direct,yu.prototype._getValue_array,yu.prototype._getValue_arrayElement,yu.prototype._getValue_toArray],yu.prototype.SetterByBindingTypeAndVersioning=[[yu.prototype._setValue_direct,yu.prototype._setValue_direct_setNeedsUpdate,yu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_array,yu.prototype._setValue_array_setNeedsUpdate,yu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_arrayElement,yu.prototype._setValue_arrayElement_setNeedsUpdate,yu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_fromArray,yu.prototype._setValue_fromArray_setNeedsUpdate,yu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function xu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Su(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Cu={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},wu=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vc(5,5,5),i=new el({name:`CubemapFromEquirect`,uniforms:bc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cu(1,10,null),this._boxMesh=new Cs(new vc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eu(e,t,n){return new wu(e,{minFilter:f,generateMipmaps:t,type:b,colorSpace:yt,depthBuffer:n})}function ed(e,t,n){return new el({name:e,uniforms:t,vertexShader:Cu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function td(e){return ed(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nd(e){return ed(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rd=256,id=256,ad=512,od=class{constructor(e){this._cubeMapGenerator=new Tu(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),rd),o=Math.min(2*a,id),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eu(a,!1,!1),n.texture.minFilter=u);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ed(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),id),ad);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},z={common:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new mn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},center:{value:new mn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},sd={basic:{uniforms:n([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:Cu.meshbasic_vert,fragmentShader:Cu.meshbasic_frag},lambert:{uniforms:n([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new bi(0)},envMapIntensity:{value:1}}]),vertexShader:Cu.meshlambert_vert,fragmentShader:Cu.meshlambert_frag},phong:{uniforms:n([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new bi(0)},specular:{value:new bi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cu.meshphong_vert,fragmentShader:Cu.meshphong_frag},standard:{uniforms:n([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new bi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cu.meshphysical_vert,fragmentShader:Cu.meshphysical_frag},toon:{uniforms:n([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new bi(0)}}]),vertexShader:Cu.meshtoon_vert,fragmentShader:Cu.meshtoon_frag},matcap:{uniforms:n([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:Cu.meshmatcap_vert,fragmentShader:Cu.meshmatcap_frag},points:{uniforms:n([z.points,z.fog]),vertexShader:Cu.points_vert,fragmentShader:Cu.points_frag},dashed:{uniforms:n([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cu.linedashed_vert,fragmentShader:Cu.linedashed_frag},depth:{uniforms:n([z.common,z.displacementmap]),vertexShader:Cu.depth_vert,fragmentShader:Cu.depth_frag},normal:{uniforms:n([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:Cu.meshnormal_vert,fragmentShader:Cu.meshnormal_frag},sprite:{uniforms:n([z.sprite,z.fog]),vertexShader:Cu.sprite_vert,fragmentShader:Cu.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cu.background_vert,fragmentShader:Cu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:Cu.backgroundCube_vert,fragmentShader:Cu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cu.cube_vert,fragmentShader:Cu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cu.equirect_vert,fragmentShader:Cu.equirect_frag},distance:{uniforms:n([z.common,z.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cu.distance_vert,fragmentShader:Cu.distance_frag},shadow:{uniforms:n([z.lights,z.fog,{color:{value:new bi(0)},opacity:{value:1}}]),vertexShader:Cu.shadow_vert,fragmentShader:Cu.shadow_frag}};sd.physical={uniforms:n([sd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new mn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new bi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new mn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new bi(0)},specularColor:{value:new bi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new mn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:Cu.meshphysical_vert,fragmentShader:Cu.meshphysical_frag};var cd={r:0,b:0,g:0},ld=new ur,ud=new R;ud.set(-1,0,0,0,1,0,0,0,1);function dd(e,t,n,r,i,a){let o=new bi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new od(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(cd,Cc(e)),n.buffers.color.setClear(cd.r,cd.g,cd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cs(new vc(1,1,1),new el({name:`BackgroundCubeMaterial`,uniforms:bc(sd.backgroundCube.uniforms),vertexShader:sd.backgroundCube.vertexShader,fragmentShader:sd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ld.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ud),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cs(new yc(2,2),new el({name:`BackgroundMaterial`,uniforms:bc(sd.background.uniforms),vertexShader:sd.background.vertexShader,fragmentShader:sd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function md(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gd=256,_d=3,vd=20,yd=256,bd=16,xd=3,Sd=new L,Cd=new bi,wd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cd));let h=new cu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),n=Math.log2(e)-_d;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ed(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ed(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bd);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xd)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ed(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vd}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Td(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wu(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ed(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ef(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function rf(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cr(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new mn(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function af(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var of={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sf(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ao([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Cs(u,d),p=new au(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hc(t,n),a===!0&&(l.format=O,l.type=C)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=of[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var cf=new ir,lf=new hc(1,1),uf=new gc(1),df=new cr,ff=new e,pf=new pc,mf=[],hf=[],gf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function yf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mf[i];if(a===void 0&&(a=new Float32Array(i),mf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sf(e,t){let n=hf[t];n===void 0&&(n=new Int32Array(t),hf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2fv(this.addr,t),xf(n,t)}}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bf(n,t))return;e.uniform3fv(this.addr,t),xf(n,t)}}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4fv(this.addr,t),xf(n,t)}}function ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;vf.set(r),e.uniformMatrix2fv(this.addr,!1,vf),xf(n,r)}}function tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;_f.set(r),e.uniformMatrix3fv(this.addr,!1,_f),xf(n,r)}}function np(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;gf.set(r),e.uniformMatrix4fv(this.addr,!1,gf),xf(n,r)}}function rp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2iv(this.addr,t),xf(n,t)}}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bf(n,t))return;e.uniform3iv(this.addr,t),xf(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4iv(this.addr,t),xf(n,t)}}function sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2uiv(this.addr,t),xf(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bf(n,t))return;e.uniform3uiv(this.addr,t),xf(n,t)}}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4uiv(this.addr,t),xf(n,t)}}function dp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dp(lf):cf,n.setTexture2D(t||a,i)}function pp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ff,i)}function mp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dp(uf):pf,n.setTextureCube(t||a,i)}function hp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||df,i)}function gp(e,t){e.uniform1fv(this.addr,t)}function _p(e,t){let n=yf(t,this.size,2);e.uniform2fv(this.addr,n)}function vp(e,t){let n=yf(t,this.size,3);e.uniform3fv(this.addr,n)}function yp(e,t){let n=yf(t,this.size,4);e.uniform4fv(this.addr,n)}function bp(e,t){let n=yf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xp(e,t){let n=yf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sp(e,t){let n=yf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Cp(e,t){e.uniform1iv(this.addr,t)}function wp(e,t){e.uniform2iv(this.addr,t)}function Tp(e,t){e.uniform3iv(this.addr,t)}function Ep(e,t){e.uniform4iv(this.addr,t)}function em(e,t){e.uniform1uiv(this.addr,t)}function tm(e,t){e.uniform2uiv(this.addr,t)}function nm(e,t){e.uniform3uiv(this.addr,t)}function rm(e,t){e.uniform4uiv(this.addr,t)}function im(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i),o;bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dp(lf):cf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function am(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i);bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ff,a[e])}function om(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i),o;bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dp(uf):pf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sm(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i);bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||df,a[e])}var cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Cf;case 35664:return wf;case 35665:return Tf;case 35666:return Ef;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return rp;case 35667:case 35671:return ip;case 35668:case 35672:return ap;case 35669:case 35673:return op;case 5125:return sp;case 36294:return cp;case 36295:return lp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return fp;case 35679:case 36299:case 36307:return pp;case 35680:case 36300:case 36308:case 36293:return mp;case 36289:case 36303:case 36311:case 36292:return hp}}(t.type)}},lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return gp;case 35664:return _p;case 35665:return vp;case 35666:return yp;case 35674:return bp;case 35675:return xp;case 35676:return Sp;case 5124:case 35670:return Cp;case 35667:case 35671:return wp;case 35668:case 35672:return Tp;case 35669:case 35673:return Ep;case 5125:return em;case 36294:return tm;case 36295:return nm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return sm}}(t.type)}},um=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dm=/(\w+)(\])?(\[|\.)?/g;function fm(e,t){e.seq.push(t),e.map[t.id]=t}function pm(e,t,n){let r=e.name,i=r.length;for(dm.lastIndex=0;;){let a=dm.exec(r),o=dm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fm(n,l===void 0?new cm(s,e,t):new lm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new um(s),fm(n,e)),n=e}}}var mm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gm=37297,_m=0,vm=new R;function ym(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var bm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},xm=new L;function Sm(e){return e!==``}function Cm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Em(e){return e.replace(Tm,eh)}function eh(e,t){let n=Cu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Em(n)}var th=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(e){return e.replace(th,rh)}function rh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ih(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ah={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},oh={302:`ENVMAP_MODE_REFRACTION`},sh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ch(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ah[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:oh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:sh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sm).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sm).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sm).join(`
`)).length>0&&(g+=`
`)):(h=[ih(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sm).join(`
`),g=[ih(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cu.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=bm[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cu.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(vm,xn.workingColorSpace,e);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(xm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xm.x.toFixed(4)}, ${xm.y.toFixed(4)}, ${xm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sm).join(`
`)),o=Em(o),o=Cm(o,n),o=wm(o,n),s=Em(s),s=Cm(s,n),s=wm(s,n),o=nh(o),s=nh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hm(i,i.VERTEX_SHADER,v),x=hm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ym(i,b,`vertex`),n=ym(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mm(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gm)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lh=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=lh++,this.code=e,this.usedTimes=0}};function fh(e,t,n,r,i,a){let o=new xr,s=new uh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,ee=0,E,D,te,O;if(v.morphAttributes.position!==void 0&&(ee=1),v.morphAttributes.normal!==void 0&&(ee=2),v.morphAttributes.color!==void 0&&(ee=3),S){let e=sd[S];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let k=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,j=!!i.aoMap,ce=!!i.lightMap,M=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,N=!!i.extensions,pt=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?mt.length-1:null,envMapSize:se?mt[0].width:null,aoMap:j,lightMap:ce,bumpMap:M,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:j&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:M&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ee,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sd[t];n=wc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ch(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ph(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function mh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||mh),r.length>1&&r.sort(t||hh),i.length>1&&i.sort(t||hh)}}}function _h(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new gh,e.set(t,[i])):n>=r.length?(i=new gh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function vh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new bi};break;case`SpotLight`:n={position:new L,direction:new L,color:new bi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new bi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new bi,groundColor:new bi};break;case`RectAreaLight`:n={color:new bi,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var yh=0;function bh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xh(e){let t=new vh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(bh);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Sh(e){let t=new xh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ch(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sh(e),t.set(n,[a])):r>=i.length?(a=new Sh(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var wh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Th=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Eh=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],eg=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],tg=new ur,ng=new L,rg=new L;function ig(e,t,n){let r=new nc,i=new mn,a=new mn,o=new ar,c=new nl,l=new rl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new el({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mn},radius:{value:4}},vertexShader:wh,fragmentShader:Th}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new bo;g.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Cs(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){F(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new sr(i.x,i.y,{format:re,type:b,minFilter:u,magFilter:u,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new hc(i.x,i.y,y),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=te,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else d.isPointLight?(p.map=new wu(i.x),p.map.depthTexture=new gc(i.x,v)):(p.map=new sr(i.x,i.y),p.map.depthTexture=new hc(i.x,i.y,v)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=te,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ng.setFromMatrixPosition(d.matrixWorld),e.position.copy(ng),rg.copy(e.position),rg.add(Eh[t]),e.up.copy(eg[t]),e.lookAt(rg),e.updateMatrixWorld(),n.makeTranslation(-ng.x,-ng.y,-ng.z),tg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(tg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:re,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ag(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,D=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(ne)[1]),O=k>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ar().fromArray(ie),se=new ar().fromArray(ae);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),M(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),M(e.CULL_FACE),fe(0);function M(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(M(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(M(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(M(e.POLYGON_OFFSET_FILL),(E!==n||D!==i)&&(E=n,D=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:M,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):M(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==ee&&(O&&e.lineWidth(t),ee=t)},setPolygonOffset:he,setScissorTest:function(t){t?M(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+te-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,D=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function og(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new mn,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function ee(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function E(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=ee(n,a));let o=t?ee(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function te(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ae(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function oe(e){j(e.target)}function se(e){ce(e.target)}function j(e){e.removeEventListener(`dispose`,oe),ae(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(t){t.removeEventListener(`dispose`,se),ae(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}let le=0;function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ge(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=E(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=Ee(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=ne(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(he(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=re(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=et(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}D(i)&&i.mipmapsAutoUpdate===!0&&te(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},pe={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,i){let a=i.magFilter,o=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||o!==1003&&o!==1004)&&nn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=s,o=o!==1003&&o!==1006&&i.mipmaps.length>0?c:s),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[o]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ge(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=E(i.image,!1,p.maxTextureSize);r=Ee(i,r);let u=m.convert(i.format,i.colorSpace),d=m.convert(i.type),f=ne(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);he(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,x=A(i,r);if(i.isDepthTexture)f=re(i.format===O,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(y){if(i.layerUpdates.size>0){let r=bu(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,r.width,r.height,r.depth),y){if(i.layerUpdates.size>0){let t=bu(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,f,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,f,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),b.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=et(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=et(r);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,r);D(i)&&i.mipmapsAutoUpdate===!0&&te(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ye(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=ne(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,we(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let l=s.__webglTexture,u=we(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Te(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=p.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,se),ie(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Te(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=ne(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);D(i)?te(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),he(l,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),D(o)&&te(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);D(i)?te(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(D(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),te(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):j(t))}C.clear(),b.clear()}}function sg(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ug=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new el({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cs(new yc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dg=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ug,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new mn,ee=null,E=null,k=new iu;k.viewport=new ar;let ne=new iu;ne.viewport=new ar;let re=[k,ne],A=new lu,ie=null,ae=null;function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}ie=null,ae=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,j),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:te,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new sr(d.textureWidth,d.textureHeight,{format:D,type:p,depthTexture:new hc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new sr(f.framebufferWidth,f.framebufferHeight,{format:D,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=ne.near=k.near=t,A.far=ne.far=k.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,k.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(k.projectionMatrix),A.projectionMatrixInverse.copy(k.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let M=null,le=new xu;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=re[n];o===void 0&&(o=new iu,o.layers.enable(n),o.viewport=new ar,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new _c,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},fg=new ur,pg=new R;pg.set(-1,0,0,0,1,0,0,0,1);function mg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(pg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function hg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_g=null,vg=class{constructor(e={}){let{canvas:t=function(){let e=Tt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:_=p}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=o;let w=_,T=new Set([ie,A,ne]),ee=new Set([p,v,g,C,x,S]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,ae=[],oe=[],se=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ce=!1,M=null,le=null,ue=null,de=null;this._outputColorSpace=vt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new ar,ve=new ar,ye=null,be=new bi(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new ar(0,0,Se,Ce),tt=new ar(0,0,Se,Ce),nt=!1,rt=new nc,it=new ic,at=!1,ot=!1,st=new ur,ct=new L,lt=new ar,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let N=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,P,gt,_t,yt,bt,xt,St,Ct,Et,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,R,!1),N===null){let t=`webgl2`;if((N=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),I(`WebGLRenderer: `+e.message),e}function mn(){mt=new Ed(N),mt.init(),dn=new sg(N,mt),ht=new md(N,mt,e,dn),P=new ag(N,mt),ht.reversedDepthBuffer&&h&&P.buffers.depth.setReversed(!0),le=N.createFramebuffer(),ue=N.createFramebuffer(),de=N.createFramebuffer(),gt=new nf(N),_t=new ph,yt=new og(N,mt,P,_t,ht,dn,gt),bt=new Td(j),xt=new Su(N),fn=new fd(N,xt),St=new ef(N,xt,gt,fn),Ct=new af(N,St,xt,fn,gt),cn=new rf(N,ht,yt),an=new hd(_t),Et=new fh(j,bt,mt,ht,fn,an),tn=new mg(j,_t),nn=new _h,rn=new Ch(mt),sn=new dd(j,bt,P,Ct,y,c),on=new ig(j,Ct,ht),pn=new hg(N,gt,ht,P),ln=new pd(N,mt,gt),un=new tf(N,mt,gt),gt.programs=Et.programs,j.capabilities=ht,j.extensions=mt,j.properties=_t,j.renderLists=nn,j.shadowMap=on,j.state=P,j.info=gt}w!==1009&&(se=new sf(w,t.width,t.height,s,r,i));let hn=new dg(j,N);function gn(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),ce=!0}function _n(){en(`WebGLRenderer: Context Restored.`),ce=!1;let e=gt.autoReset,t=on.enabled,n=on.autoUpdate,r=on.needsUpdate,i=on.type;mn(),gt.autoReset=e,on.enabled=t,on.autoUpdate=n,on.needsUpdate=r,on.type=i}function R(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=_t.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),_t.remove(e)}(t)}function yn(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),at===!0&&an.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ir(e,t,r),e.side=0,e.needsUpdate=!0,ir(e,t,r),e.side=2):ir(e,t,r)}this.xr=hn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){hn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}se.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),P.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){P.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(sn.getClearColor())},this.setClearColor=function(){sn.setClearColor(...arguments)},this.getClearAlpha=function(){return sn.getClearAlpha()},this.setClearAlpha=function(){sn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=T.has(t)}if(e){let e=me.texture.type,t=ee.has(e),n=sn.getClearColor(),r=sn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),se!==null&&se.dispose(),sn.dispose(),nn.dispose(),rn.dispose(),yt.dispose(),_t.dispose(),bt.dispose(),Ct.dispose(),St.dispose(),fn.dispose(),pn.dispose(),Et.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,Sn),hn.removeEventListener(`sessionend`,Cn),wn.stop()},this.renderBufferDirect=function(e,t,n,r,i,o){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=bt.get(r.envMap||s,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,x=_t.get(r),S=k.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;an.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||i.isBatchedMesh&&x.batching===!1||!i.isBatchedMesh&&x.batching===!0||i.isBatchedMesh&&x.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&x.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&x.instancing===!1||!i.isInstancedMesh&&x.instancing===!0||i.isSkinnedMesh&&x.skinning===!1||!i.isSkinnedMesh&&x.skinning===!0||i.isInstancedMesh&&x.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&x.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&x.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&x.instancingMorph===!1&&i.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==an.numPlanes||x.numIntersection!==an.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.morphTargetsCount===y&&x.numLightProbeGrids===rr(k.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=_t.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ir(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ir(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,T,x));let ee=!1,E=!1,D=!1,O=T.getUniforms(),ne=x.uniforms;if(P.useProgram(T.program)&&(D=E=ee=!0),r.id!==he&&(he=r.id,E=!0),ee||ge!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,S.state.sunShadowMap,yt),S.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,S.state.directionalShadowMap,yt),S.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,S.state.spotShadowMap,yt),S.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,S.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,yt),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,yt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&cn.update(i,n,T),(E||x.receiveShadow!==i.receiveShadow)&&(x.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ne.envMapIntensity.value=t.environmentIntensity),ne.dfgLUT!==void 0&&(ne.dfgLUT.value=(_g===null&&(_g=new Ts(gg,16,16,re,b),_g.name=`DFG_LUT`,_g.minFilter=u,_g.magFilter=u,_g.wrapS=a,_g.wrapT=a,_g.generateMipmaps=!1,_g.needsUpdate=!0),_g)),E){if(O.setValue(N,`toneMappingExposure`,j.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ne,D),o&&r.fog===!0&&tn.refreshFogUniforms(ne,o),tn.refreshMaterialUniforms(ne,r,we,Ce,k.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=te,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ne.probesSH.value=e.textures,ne.probesMin.value=e.min,ne.probesMax.value=e.max,ne.probesResolution.value=e.resolution,ne.probesIntensity.value=e.intensity}mm.upload(N,or(x),ne,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mm.upload(N,or(x),ne,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,T),pn.bind(n,T)}}return T}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,d=1;if(r.wireframe===!0){if((l=St.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;fn.setup(i,r,c,n,l);let _,v=ln;if(l!==null&&(_=xt.get(l),(v=un).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*ft()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=_t.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),k=rn.get(n),k.init(t),oe.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),M!==null&&M.updateLights(k.state.lightsArray),ot=this.localClippingEnabled,(at=an.init(this.clippingPlanes,ot))===!0&&an.setGlobalState(this.clippingPlanes,t),M!==null&&on.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),k=oe.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=_t.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function Sn(){wn.stop()}function Cn(){wn.start()}let wn=new xu;function Tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Ct.update(e),a=e.material;a.visible&&O.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,lt.z,s,t)}}else a.visible&&O.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tn(i[e],t,n,r)}function En(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),at===!0&&an.setGlobalState(j.clippingPlanes,n),r&&P.viewport(_e.copy(r)),i.length>0&&tr(i,t,n),a.length>0&&tr(a,t,n),o.length>0&&tr(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function er(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?b:p,minFilter:f,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&sn.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),at===!0&&an.setGlobalState(j.clippingPlanes,r),tr(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(be,xe),d!==void 0&&(r.viewport=d),j.toneMapping=u}function tr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nr(o,t,n,s,l,c)}}function nr(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function rr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ir(e,t,n){t.isScene!==!0&&(t=ut);let r=_t.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cr(e,s),d}else s.uniforms=Et.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=an.uniform),cr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rr(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function or(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cr(e,t){let n=_t.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function lr(e){let t=_t.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}wn.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&wn.setContext(self),this.setAnimationLoop=function(e){bn=e,hn.setAnimationLoop(e),e===null?wn.stop():wn.start()},hn.addEventListener(`sessionstart`,Sn),hn.addEventListener(`sessionend`,Cn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;M!==null&&M.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=se!==null&&(me===null||n)&&se.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(se===null||se.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),k=rn.get(e,oe.length),k.init(t),k.state.textureUnits=yt.getTextureUnits(),oe.push(k),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,wt,t.reversedDepth),ot=this.localClippingEnabled,at=an.init(this.clippingPlanes,ot),O=nn.get(e,ae.length),O.init(),ae.push(O),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Tn(e,t,-1/0,j.sortObjects)}Tn(e,t,0,j.sortObjects),O.finish(),M!==null&&M.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Te,Ee),(dt=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&sn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&an.beginShadows();let i=k.state.shadowsArray;if(on.render(i,e,t),at===!0&&an.endShadows(),(r&&se.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)er(n,r,e,i[t]);dt&&sn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];En(O,e,n,n.viewport)}}else r.length>0&&er(n,r,e,t),dt&&sn.render(e),En(O,e,t)}me!==null&&pe===0&&(yt.updateMultisampleRenderTarget(me),yt.updateRenderTargetMipmap(me)),r&&se.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),fn.resetDefaultState(),he=-1,ge=null,oe.pop(),oe.length>0?(k=oe[oe.length-1],yt.setTextureUnits(k.state.textureUnits),at===!0&&an.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,ae.pop(),O=ae.length>0?ae[ae.length-1]:null,M!==null&&M.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=_t.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),_t.get(e.texture).__webglTexture=t,_t.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=_t.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=_t.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,_t.get(e.texture).__webglTexture,_t.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&_t.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=_t.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?_t.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),i){let r=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=_t.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=lr(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,dn.convert(c),dn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=lr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=_t.get(e),r=_t.get(t),h=_t.get(n.__renderTarget),g=_t.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||_t.has(e)){let n=_t.get(e),r=_t.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ue),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){_t.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,P.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},yg={fire:[1,.45,.12],storm:[.45,.75,1],crowd:[.6,1,.55]},bg=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,xg=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a*noise(p); p = p*2.03 + 17.; a *= .5; } return v; }`,Sg=`
varying vec2 vUv; uniform sampler2D video, person; uniform vec2 res, vid, lightPos, shake;
uniform vec3 lightCol; uniform float lightR, dim, clones, on, time; ${xg}
vec2 toVideo(vec2 px){ float s = max(res.x/vid.x, res.y/vid.y); return (px - (res - vid*s)*.5) / (vid*s); }
vec3 shot(vec2 v){ return texture2D(video, vec2(1.-v.x, 1.-v.y)).rgb; }
float body(vec2 v){ vec2 e = step(vec2(0.), v) * step(v, vec2(1.)); return smoothstep(.35, .7, texture2D(person, vec2(1.-v.x, v.y)).r) * e.x * e.y; }
void main(){
  vec2 px = vec2(vUv.x, vUv.y) * res + shake;
  vec3 c;
  if (on > .5) {
    vec2 v = toVideo(px);
    c = shot(clamp(v, 0., 1.));
    if (clones > .01) {
      float me = body(v);
      vec3 back = c;
      for (int i = 0; i < 4; i++) {
        float n = float(i), sgn = mod(n, 2.) < .5 ? -1. : 1., far = floor(n / 2.);
        float size = .9 - (1. - far) * .14;
        vec2 base = vec2(res.x * .5, res.y);
        vec2 q = (px - base - vec2(sgn * res.x * (.24 + .22 * far), 0.)) / size + base;
        vec2 cv = toVideo(q);
        float m = body(cv) * smoothstep(0., 1., clones * 1.6 - .15 * n);
        back = mix(back, shot(clamp(cv, 0., 1.)) * vec3(.82, 1., .86) * (.8 + .1 * far), m);
      }
      c = mix(back, c, me);
    }
    float g = dot(c, vec3(.3, .6, .1));
    c = mix(vec3(g), c, .82) * vec3(.94, .97, 1.06);
  } else {
    float n = fbm(px / res.x * 3. + vec2(time * .04, time * .07));
    c = mix(vec3(.035, .04, .09), vec3(.12, .1, .2), n * smoothstep(1.1, .1, length(vUv - vec2(.5, .42))));
  }
  float l = exp(-pow(length(px - lightPos) / max(lightR, 1.), 2.) * 1.4);
  vec2 e = vUv - .5;
  c *= dim * (1. - dot(e, e) * .7);
  c += c * lightCol * l * 2.6 + lightCol * l * .1;
  gl_FragColor = vec4(c, 1.);
}`,Cg=`
varying vec2 vUv; uniform float t, heat; ${xg}
void main(){
  vec2 p = (vUv - .5) * 2.; float d = length(p); vec2 way = p / max(d, .001);
  float n = fbm(way * 1.7 + vec2(d * 1.6 - t * 2.4, t * 1.3 - d)) * .55 + fbm(p * 3.4 + vec2(t * .7, -t * 1.9)) * .6;
  float v = smoothstep(.95, .1, d + n * .75 - .22) * heat;
  vec3 c = mix(vec3(.75, .06, .0), vec3(1., .42, .04), smoothstep(.1, .5, v));
  c = mix(c, vec3(1., .85, .4), smoothstep(.45, .8, v)); c = mix(c, vec3(1., .98, .88), smoothstep(.8, 1., v));
  gl_FragColor = vec4(c * smoothstep(0., .35, v) * 1.15, 1.);
}`,wg=1400,Tg=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Eg=(e,t)=>e+Math.random()*(t-e),e_=class{video;canvas;w=1;h=1;personWanted=!1;recording=!1;gl;scene=new Si;camera=new au(0,1,0,1,-10,10);mirror;quad;ball;fire;bolts;points;parts=Array.from({length:wg},()=>({x:0,y:0,vx:0,vy:0,life:0,max:1,size:1,r:1,g:1,b:1,drag:0,lift:0}));next=0;fx=[];boltPaths=[];boltPower=0;boltAt=0;light={x:0,y:0,r:1,c:[0,0,0],power:0};shake=0;dim=1;faces;ratio=Math.min(devicePixelRatio,1.5);slow=0;now=0;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;charge={level:0,technique:null,at:{x:0,y:0}};hands=[];power=null;split=!1;shown=[];glow=null;lines;showCamera=!1;constructor(e,t){this.video=t,this.canvas=e,this.gl=new vg({canvas:e,powerPreference:`high-performance`}),this.gl.outputColorSpace=yt;let n=new fc(t),r=new Ts(new Uint8Array([0]),1,1,k);r.needsUpdate=!0,this.mirror=new el({vertexShader:bg,fragmentShader:Sg,depthTest:!1,depthWrite:!1,side:2,uniforms:{video:{value:n},person:{value:r},res:{value:new mn(1,1)},vid:{value:new mn(4,3)},lightPos:{value:new mn},lightCol:{value:new L},lightR:{value:1},shake:{value:new mn},dim:{value:1},clones:{value:0},on:{value:0},time:{value:0}}});let i=e=>{let t=new yc(1,1);return e||t.translate(.5,.5,0),t};this.quad=new Cs(i(!1),this.mirror),this.quad.renderOrder=0;let a={transparent:!0,blending:2,depthTest:!1,depthWrite:!1,side:2};this.fire=new el({vertexShader:bg,fragmentShader:Cg,uniforms:{t:{value:0},heat:{value:1}},...a}),this.ball=new Cs(i(!0),this.fire),this.ball.visible=!1,this.ball.renderOrder=3;let o=new bo;o.setAttribute(`position`,new no(new Float32Array(wg*3),3)),o.setAttribute(`color`,new no(new Float32Array(wg*3),3)),o.setAttribute(`size`,new no(new Float32Array(wg),1)),this.points=new uc(o,new el({vertexShader:`attribute vec3 color; attribute float size; varying vec3 c; uniform float ratio;
        void main(){ c = color; gl_PointSize = size * ratio; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 1.8); gl_FragColor = vec4(c * a, 1.); }`,uniforms:{ratio:{value:this.ratio}},...a})),this.points.frustumCulled=!1,this.points.renderOrder=4;let s=new bo;s.setAttribute(`position`,new no(new Float32Array(5184),3)),s.setAttribute(`uv`,new no(new Float32Array(3456),2)),this.bolts=new Cs(s,new el({vertexShader:bg,uniforms:{power:{value:0}},...a,fragmentShader:`varying vec2 vUv; uniform float power; void main(){ float d = abs(vUv.x - .5) * 2.;
        float core = smoothstep(.16, .04, d), halo = pow(1. - d, 3.);
        gl_FragColor = vec4((vec3(1.) * core + vec3(.25, .5, 1.) * halo * .75) * power, 1.); }`})),this.bolts.frustumCulled=!1,this.bolts.renderOrder=3;let c=new bo;c.setAttribute(`position`,new no(new Float32Array(2*Tg.length*6*3),3)),c.setAttribute(`uv`,new no(new Float32Array(2*Tg.length*6*2),2)),this.lines=new Cs(c,new el({vertexShader:bg,uniforms:{tint:{value:new L(1,1,1)}},...a,fragmentShader:`varying vec2 vUv; uniform vec3 tint; void main(){ float d = abs(vUv.x - .5) * 2.;
        gl_FragColor = vec4(mix(tint, vec3(1.), .35) * smoothstep(.3, .12, d) * .8 + tint * pow(1. - d, 2.5) * .45, 1.); }`})),this.lines.frustumCulled=!1,this.lines.renderOrder=2;let l=e=>{let t=new Cs(i(!0),new as({map:function(e){let t=new mc(t_(e));return t.flipY=!1,t.anisotropy=4,t}(e),transparent:!0,depthTest:!1,depthWrite:!1,side:2}));return t.visible=!1,t.renderOrder=2,t};this.faces={fire:l(`fire`),storm:l(`storm`),crowd:l(`crowd`)},this.scene.add(this.quad,this.ball,this.points,this.bolts,this.lines,...Object.values(this.faces)),this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=innerHeight>=innerWidth;this.w=this.split&&!e?Math.round(innerWidth/2):innerWidth,this.h=this.split&&e?Math.round(innerHeight*.46):innerHeight,this.canvas.style.width=`${this.w}px`,this.canvas.style.height=`${this.h}px`;let t=e=>Math.round(e*this.ratio/2)*2;this.gl.setSize(t(this.w),t(this.h),!1),this.camera.right=this.w,this.camera.bottom=this.h,this.camera.updateProjectionMatrix(),this.quad.scale.set(this.w,this.h,1),this.mirror.uniforms.res.value.set(this.w,this.h),this.points.material.uniforms.ratio.value=this.ratio}toScreen(e){let t=this.video.videoWidth||4,n=this.video.videoHeight||3,r=Math.max(this.w/t,this.h/n);return{x:this.w-((this.w-t*r)/2+e.x*t*r),y:(this.h-n*r)/2+e.y*n*r}}setPerson(e){let t=new Uint8Array(e.data.length);for(let n=0;n<t.length;n++)t[n]=e.data[n]*255;let n=this.mirror.uniforms.person.value;if(n.image.width===e.width&&n.image.height===e.height)n.image.data=t;else{n.dispose();let r=new Ts(t,e.width,e.height,k);r.minFilter=r.magFilter=u,r.unpackAlignment=1,this.mirror.uniforms.person.value=r}this.mirror.uniforms.person.value.needsUpdate=!0}spark(e,t,n,r,i,a,o,s=1.5,c=0){Object.assign(this.parts[this.next=(this.next+1)%wg],{x:e,y:t,vx:n,vy:r,life:i,max:i,size:a,r:o[0],g:o[1],b:o[2],drag:s,lift:c})}burst(e,t,n,r,i,a=.8,o=0){for(let s=0;s<t;s++){let t=Math.random()*Math.PI*2,s=n*Math.sqrt(Math.random());this.spark(e.x,e.y,Math.cos(t)*s,Math.sin(t)*s,Eg(.4,1)*a,r*Eg(.4,1),i,2.2,o)}}lit(e,t,n,r){r>=this.light.power&&(this.light={x:e.x,y:e.y,r:t,c:[...n],power:r})}cast(e,t,n,r){let{w:i}=this,a=n??{x:this.w/2,y:this.h*.45},o=!1,s=()=>{o||(o=!0,r())};if(e===`fire`)this.fx.push({t:0,end:1.55,step:(e,r)=>{let c=Math.min(1,e/.3),l=Math.max(0,Math.min(1,(e-.3)/.65)),u=l*l,d={x:t.mouth.x+(a.x-t.mouth.x)*u,y:t.mouth.y+(a.y-t.mouth.y)*u},f=i*(.12*c+(n?.75:1.9)*u),p=Math.max(0,1-Math.max(0,e-.95)/.5);if(this.ball.visible=!0,this.ball.position.set(d.x,d.y,0),this.ball.scale.set(f*1.5,f*1.5,1),this.fire.uniforms.t.value=e*1.6,this.fire.uniforms.heat.value=p,this.lit(d,i*(.5+u*.9),yg.fire,(.6+u)*p),e<.3)for(let e=0;e<3;e++){let e=Math.random()*6.28,t=i*.3;this.spark(d.x+Math.cos(e)*t,d.y+Math.sin(e)*t,-Math.cos(e)*t*3.2,-Math.sin(e)*t*3.2,.3,16,[1,.5,.15],0)}else if(e<1)for(let e=0;e<9;e++){let e=Math.random()*u;this.spark(t.mouth.x+(a.x-t.mouth.x)*e+Eg(-1,1)*f*.25*e,t.mouth.y+(a.y-t.mouth.y)*e+Eg(-1,1)*f*.25*e,Eg(-60,60),Eg(-160,-20),Eg(.25,.7),(18+90*e)*Eg(.5,1),[.55,.17,.03],1,-120)}l>=1&&!o&&(this.burst(d,170,i*1.7,i*.1,[.9,.33,.06],1,-90),this.shake=1,s())}});else if(e===`storm`)this.fx.push({t:0,end:1.35,step:e=>{let r=Math.min(1,e/.08)*Math.max(0,1-Math.max(0,e-.85)/.5);if(this.boltPower=r,e-this.boltAt>.07||e<this.boltAt){this.boltAt=e,this.boltPaths=t.tips.flatMap((e,r)=>{let o=n?i*.09:i*.7,s=n?{x:a.x+Eg(-1,1)*o,y:a.y+Eg(-1,1)*o}:{x:t.palm.x+Math.sin((r-2)*.62)*this.h,y:t.palm.y-Math.cos((r-2)*.62)*this.h},c={x:e.x+(s.x-e.x)*Eg(.3,.6),y:e.y+(s.y-e.y)*Eg(.3,.6)};return[{from:e,to:s,width:34},{from:c,to:{x:c.x+Eg(-1,1)*i*.35,y:c.y+Eg(-1,.4)*i*.35},width:15}]});for(let e of t.tips)this.burst(e,3,i*.5,14,[.5,.75,1],.4)}this.lit(n&&e>.3?a:t.palm,i*1.1,yg.storm,r*1.1),e>.35&&!o&&(this.burst(a,n?130:60,i*1.5,i*.06,[.35,.6,1],.8),this.shake=.8,s())}});else{let e=[-.24,.24,-.46,.46].map(e=>this.w*(.5+e)),r=()=>e.forEach(e=>{for(let t=0;t<26;t++)this.spark(e+Eg(-1,1)*i*.12,this.h*Eg(.3,.95),Eg(-70,70),Eg(-90,10),Eg(.4,1),i*Eg(.1,.24),[.2,.25,.21],1.5)});this.personWanted=!0;let c=!1,l=!1;this.fx.push({t:0,end:3.4,step:e=>{c||(c=!0,r()),this.mirror.uniforms.clones.value=Math.min(1,e/.35)*Math.max(0,1-Math.max(0,e-3.05)/.3),this.lit(t.palm,i*.9,yg.crowd,.5*Math.max(0,1-e/.9)),e>1.1&&!o&&(this.burst(a,n?110:0,i*1.2,i*.07,[.35,.6,.32],.9),s()),e>3&&!l&&(l=!0,r())}})}}get exit(){return innerHeight>=innerWidth?{x:this.w/2,y:this.h*1.2}:{x:this.w*1.2,y:this.h*.55}}middle(){let[e,t]=this.shown;return e&&t?{x:(e[9].x+t[9].x)/2,y:(e[9].y+t[9].y)/2}:null}ultimate(e,t){let n=this.middle()??{x:this.w/2,y:this.h/2},r=!1;this.shake=1.4,this.burst(n,200,this.w*1.9,this.w*.1,e===`sunfall`?[.9,.4,.08]:[.35,.6,1],1.1),this.fx.push({t:0,end:1.5,step:i=>{let a=Math.max(0,1-Math.max(0,i-.6)/.8);if(e===`sunfall`){let e=Math.max(this.w,this.h)*(.5+2.4*Math.min(1,i/.6));this.ball.visible=!0,this.ball.position.set(n.x,n.y,0),this.ball.scale.set(e,e,1),this.fire.uniforms.t.value=i*1.6,this.fire.uniforms.heat.value=a,this.lit(n,this.w*1.6,yg.fire,1.6*a)}else this.boltPower=a,(i-this.boltAt>.07||i<this.boltAt)&&(this.boltAt=i,this.boltPaths=Array.from({length:14},(e,t)=>{let r=t/14*6.28+Eg(-.2,.2),i=this.w+this.h;return{from:n,to:{x:n.x+Math.cos(r)*i,y:n.y+Math.sin(r)*i},width:36}})),this.lit(n,this.w*1.6,yg.storm,1.4*a);i>.45&&!r&&(r=!0,t())}})}get busy(){return this.fx.length>0}fizzle(e){this.burst(e,40,this.w*.5,40,[.22,.21,.24],.9,-60)}hitPlayer(){this.shake=1.2,this.burst({x:this.w/2,y:this.h*.45},60,this.w,this.w*.12,[.5,.05,.08],.7)}maskAt(e){let t=(e.age/e.life)**2.2,n=Math.min(this.w,this.h)*(.24+.2*Math.min(1,e.age/.4)+.75*t),r=e.side*Math.min(this.w*.24,260)*(1-t);return{x:this.w/2+r+Math.sin(e.age*1.7)*10,y:this.h*(.24+.16*t)+Math.sin(e.age*2.3)*8,size:n}}idle(){Math.random()<.25&&this.spark(Eg(0,this.w),this.h+10,Eg(-14,14),Eg(-110,-50),Eg(3,6),Eg(5,15),[.9,.4,.13],0)}frame(e,t,n){this.now=t;let r=this.mirror.uniforms;this.light.power=0,this.boltPower=0,this.ball.visible=!1,r.clones.value=0;for(let t of this.fx)t.t+=e,t.step(t.t,e);this.fx=this.fx.filter(e=>e.t<e.end),this.fx.length||(this.personWanted=!1);let{level:i,technique:a,at:o}=this.charge;if(a&&i>0){let e=yg[a];for(let t=0;t<1+i*3;t++){let t=Math.random()*6.28,n=this.w*(.16+.1*Math.random());this.spark(o.x+Math.cos(t)*n,o.y+Math.sin(t)*n,-Math.sin(t)*210-Math.cos(t)*n*1.4,Math.cos(t)*210-Math.sin(t)*n*1.4,.55,9+15*i,e.map(e=>e*.75),.5)}this.lit(o,this.w*(.35+.35*i),e,.25+.45*i+.06*Math.sin(t*9))}this.gather(t);let s=this.power?.4:this.personWanted?.9:this.fx.length?.42:1-.5*i;this.dim+=(s-this.dim)*Math.min(1,e*5);for(let[e,t]of Object.entries(this.faces)){if(t.visible=n?.weakness===e,!t.visible||!n)continue;let r=this.maskAt(n),i=n.age/n.life;t.position.set(r.x+(i>.75&&!this.calm?Eg(-4,4):0),r.y,0),t.scale.set(r.size,r.size,1),t.rotation.z=Math.sin(n.age*1.3)*.09}r.lightPos.value.set(this.light.x,this.light.y),r.lightCol.value.set(this.light.c[0],this.light.c[1],this.light.c[2]).multiplyScalar(this.light.power),r.lightR.value=this.light.r,this.shake=Math.max(0,this.shake-e*2.2);let c=this.calm?0:this.shake*14;r.shake.value.set(Math.sin(t*71)*c,Math.sin(t*57)*c),r.dim.value=this.dim,r.time.value=t,r.on.value=this.showCamera&&this.video.videoWidth?1:0,r.vid.value.set(this.video.videoWidth||4,this.video.videoHeight||3),this.moveParts(e),this.drawBolts(),this.drawHands(e),this.glow&&this.lit(this.glow.at,this.w*.9,this.glow.color,this.glow.power),this.gl.render(this.scene,this.camera),this.slow=this.slow*.97+(e>.03?.03:0),this.slow>.6&&this.ratio>.8&&!this.recording&&(this.ratio=Math.max(.8,this.ratio-.35),this.slow=0,this.resize())}gather(e){let t=this.middle(),[n,r]=this.shown;if(!this.power||!t)return;let{kind:i,energy:a}=this.power,o=i===`sunfall`,s=o?yg.fire:yg.storm;if(o){let n=this.w*(.12+.62*a);this.ball.visible=!0,this.ball.position.set(t.x,t.y,0),this.ball.scale.set(n,n,1),this.fire.uniforms.t.value=e*1.3,this.fire.uniforms.heat.value=.75+.25*a}else{this.boltPower=.45+.55*a;let t=e%1e3;Math.abs(t-this.boltAt)>.07&&(this.boltAt=t,this.boltPaths=[4,8,12,16,20].map(e=>({from:n[e],to:r[e],width:14+22*a})))}for(let e of[n,r])for(let n of[4,8,12,16,20])Math.random()<.3+a*.5&&this.spark(e[n].x,e[n].y,(t.x-e[n].x)*2.6,(t.y-e[n].y)*2.6,.38,10+16*a,s,0);this.lit(t,this.w*(.4+.6*a),s,.5+.8*a)}drawHands(e){let t=1-Math.exp(-e/.028);this.shown=this.hands.slice(0,2).map((e,n)=>{let r=this.shown[n];return!r||Math.hypot(r[0].x-e[0].x,r[0].y-e[0].y)>this.w*.35?e.map(e=>({...e})):e.map((e,n)=>({x:r[n].x+(e.x-r[n].x)*t,y:r[n].y+(e.y-r[n].y)*t}))});let n=this.lines.geometry,r=n.attributes.position.array,i=n.attributes.uv.array,a=0,o=(e,t,n)=>{r[a*3]=e,r[a*3+1]=t,i[a*2]=n,a++};for(let e of this.shown)for(let[t,n]of Tg){let r=e[t],i=e[n],a=Math.hypot(i.x-r.x,i.y-r.y)||1,s=-(i.y-r.y)/a*9,c=(i.x-r.x)/a*9;o(r.x-s,r.y-c,0),o(r.x+s,r.y+c,1),o(i.x+s,i.y+c,1),o(r.x-s,r.y-c,0),o(i.x+s,i.y+c,1),o(i.x-s,i.y-c,0)}this.lines.visible=a>0,n.setDrawRange(0,a),n.attributes.position.needsUpdate=n.attributes.uv.needsUpdate=!0;let s=this.charge.technique,c=s?yg[s]:[.55,.62,.85];this.lines.material.uniforms.tint.value.set(c[0],c[1],c[2]);let l=s?this.charge.level:0;for(let e of this.shown)for(let t of[4,8,12,16,20])this.spark(e[t].x,e[t].y,0,0,.05,20,c,0),l&&Math.random()<l*.6&&this.spark(e[t].x,e[t].y,Eg(-25,25),Eg(-150,-70),Eg(.2,.45),12+16*l,c.map(e=>e*.8),.5)}moveParts(e){let t=this.points.geometry,n=t.attributes.position.array,r=t.attributes.color.array,i=t.attributes.size.array;this.parts.forEach((t,a)=>{if(t.life<=0){i[a]=0,n[a*3]=-999;return}t.life-=e;let o=Math.exp(-t.drag*e);t.vx*=o,t.vy=t.vy*o+t.lift*e,t.x+=t.vx*e,t.y+=t.vy*e;let s=Math.max(0,t.life/t.max),c=Math.min(1,s*2);n[a*3]=t.x,n[a*3+1]=t.y,r[a*3]=t.r*c,r[a*3+1]=t.g*c*c,r[a*3+2]=t.b*c*c,i[a]=t.size*(.6+.4*s)});for(let e of[`position`,`color`,`size`])t.attributes[e].needsUpdate=!0}drawBolts(){if(this.bolts.material.uniforms.power.value=this.boltPower,this.bolts.visible=this.boltPower>.01,!this.bolts.visible)return;let e=this.bolts.geometry,t=e.attributes.position.array,n=e.attributes.uv.array,r=0,i=(e,i,a)=>{t[r*3]=e,t[r*3+1]=i,n[r*2]=a,r++},a=Math.floor(this.boltAt*1e3)+1,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff*2-1;for(let{from:e,to:t,width:n}of this.boltPaths.slice(0,16)){let r=t.x-e.x,a=t.y-e.y,s=Math.hypot(r,a)||1,c=-a/s,l=r/s,u=e.x,d=e.y;for(let t=1;t<=18;t++){let f=t/18,p=t===18?0:o()*Math.min(46,s*.07),m=e.x+r*f+c*p,h=e.y+a*f+l*p,g=n/2;i(u-c*g,d-l*g,0),i(u+c*g,d+l*g,1),i(m+c*g,h+l*g,1),i(u-c*g,d-l*g,0),i(m+c*g,h+l*g,1),i(m-c*g,h-l*g,0),u=m,d=h}}e.setDrawRange(0,r),e.attributes.position.needsUpdate=e.attributes.uv.needsUpdate=!0}};function t_(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=(e,t,r=`#120d10`,i=12)=>{let a=new Path2D(e);n.fillStyle=t,n.fill(a),i&&(n.strokeStyle=r,n.lineWidth=i,n.lineJoin=`round`,n.stroke(a))},i=(e,t,r,i)=>{n.save(),n.shadowColor=i,n.shadowBlur=26,n.fillStyle=i,n.beginPath(),n.ellipse(e,t,r,r*.72,0,0,7),n.fill(),n.restore(),n.fillStyle=`#120d10`,n.beginPath(),n.ellipse(e,t,r*.24,r*.62,0,0,7),n.fill()};if(e===`fire`){r(`M120 190C90 120 50 90 44 24C110 50 170 90 196 140Z`,`#d8b98a`),r(`M392 190C422 120 462 90 468 24C402 50 342 90 316 140Z`,`#d8b98a`),r(`M256 104C360 104 424 170 420 268C418 372 340 482 256 488C172 482 94 372 92 268C88 170 152 104 256 104Z`,`#a8683a`),n.strokeStyle=`rgba(60,28,12,.55)`,n.lineWidth=5;for(let e of[150,196,256,316,362])n.beginPath(),n.moveTo(e,130),n.bezierCurveTo(e-14,230,e+16,330,e+(256-e)*.4,460),n.stroke();r(`M110 214L236 262L226 292L118 256Z`,`#4a2413`),r(`M402 214L276 262L286 292L394 256Z`,`#4a2413`),i(178,296,32,`#ffd76a`),i(334,296,32,`#ffd76a`),r(`M236 300L276 300L292 356L220 356Z`,`#8d5229`),r(`M160 384C210 364 302 364 352 384C340 440 172 440 160 384Z`,`#2a0f0c`),r(`M178 384L196 436L214 380Z`,`#f3e6c8`,`#120d10`,6),r(`M334 384L316 436L298 380Z`,`#f3e6c8`,`#120d10`,6)}else if(e===`storm`){r(`M256 40C392 40 440 150 436 300L450 420L366 452L352 482L160 482L146 452L62 420L76 300C72 150 120 40 256 40Z`,`#75808f`),r(`M256 40C392 40 440 150 436 300L256 330L76 300C72 150 120 40 256 40Z`,`#96a3b3`),r(`M232 24L280 24L290 330L222 330Z`,`#4d5663`),r(`M104 262L238 288L238 330L112 312Z`,`#14161c`),r(`M408 262L274 288L274 330L400 312Z`,`#14161c`),i(184,300,22,`#9fe0ff`),i(328,300,22,`#9fe0ff`);for(let e of[176,216,256,296,336])r(`M${e-9} 372L${e+9} 372L${e+9} 452L${e-9} 452Z`,`#14161c`,`#14161c`,2);n.fillStyle=`#d5dde6`;for(let[e,t]of[[104,232],[408,232],[132,136],[380,136],[94,398],[418,398]])n.beginPath(),n.arc(e,t,11,0,7),n.fill()}else{r(`M256 22C350 60 456 130 462 262C470 380 420 430 432 492C390 462 372 500 340 482C312 504 290 470 256 496C222 470 200 504 172 482C140 500 122 462 80 492C92 430 42 380 50 262C56 130 162 60 256 22Z`,`#3b2a55`),r(`M256 92C330 116 396 170 398 266C400 366 340 424 256 428C172 424 112 366 114 266C116 170 182 116 256 92Z`,`#1c1230`,`#120d10`,8);for(let[e,t,n]of[[256,270,54],[176,218,28],[336,218,28],[166,314,24],[346,314,24],[256,164,24],[218,374,20],[298,374,20]])i(e,t,n,`#c5ff9a`)}return t}var n_=([e,t,n],r=1)=>`rgba(${e*255},${t*255},${n*255},${r})`,r_=(e,t)=>e+Math.random()*(t-e),i_=[1,.45,.12],a_=[.5,.78,1],o_=[1,.85,.45],s_=[.95,.94,.9],c_=class{canvas;c;scale=1;w=0;h=0;fx=[];ground=null;sprites;shake=0;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e){this.canvas=e,this.c=e.getContext(`2d`);let t=e=>{let t=document.createElement(`canvas`);return t.width=t.height=160,t.getContext(`2d`).drawImage(t_(e),0,0,160,160),t};this.sprites={fire:t(`fire`),storm:t(`storm`),crowd:t(`crowd`)}}resize(){let{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return 360;let n=Math.min(devicePixelRatio,1.5);return this.w=e,this.h=t,this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.scale=this.fit(),this.ground=this.paintGround(),t/e*360}fit(){return this.canvas.width/360}clear(){this.fx=[],this.shake=0}paintGround(){let e=document.createElement(`canvas`);e.width=this.canvas.width,e.height=this.canvas.height;let t=e.getContext(`2d`),n=this.scale;t.fillStyle=`#1a1b33`,t.fillRect(0,0,e.width,e.height);let r=45*n;for(let i=-1;i<e.height/r+1;i++)for(let a=-1;a<e.width/r+1;a++){let e=12.5+Math.random()*4;t.fillStyle=`hsl(${236+Math.random()*14} 30% ${e}%)`,t.beginPath(),t.roundRect((a+(i%2?.5:0))*r+1.5*n,i*r+1.5*n,r-3*n,r-3*n,5*n),t.fill()}let i=t.createRadialGradient(e.width/2,e.height/2,60*n,e.width/2,e.height/2,Math.max(e.width,e.height)*.62);return i.addColorStop(0,`rgba(120,110,190,.16)`),i.addColorStop(.4,`rgba(10,10,26,.1)`),i.addColorStop(1,`rgba(6,6,18,.82)`),t.fillStyle=i,t.fillRect(0,0,e.width,e.height),e}add(e,t){this.fx.push({t:0,end:e,draw:t})}ring(e,t,n,r,i=6,a=.35){this.add(a,(a,o)=>{a.strokeStyle=n_(r,1-o),a.lineWidth=i*(1-o)+1,a.beginPath(),a.arc(e,t,n*(.25+.75*Math.sqrt(o)),0,7),a.stroke()})}sparks(e,t,n,r,i,a=4,o=.5){let s=Array.from({length:n},()=>({a:r_(0,6.28),v:r*r_(.3,1),s:a*r_(.5,1)}));this.add(o,(n,r)=>{n.fillStyle=n_(i,1-r);for(let i of s){let a=i.v*(1-(1-r)**2),o=i.s*(1-r);n.fillRect(e+Math.cos(i.a)*a-o/2,t+Math.sin(i.a)*a-o/2,o,o)}})}zap(e,t,n,r,i){let a=Math.max(3,Math.round(Math.hypot(t.x-e.x,t.y-e.y)/14)),o=Array.from({length:a+1},(n,r)=>{let i=r/a,o=r&&r<a?9:0;return{x:e.x+(t.x-e.x)*i+r_(-o,o),y:e.y+(t.y-e.y)*i+r_(-o,o)}});this.add(i,(e,t)=>{for(let[i,a]of[[r*3,n_(n,.35*(1-t))],[r,`rgba(255,255,255,${1-t})`]])e.strokeStyle=a,e.lineWidth=i,e.beginPath(),o.forEach((t,n)=>n?e.lineTo(t.x,t.y):e.moveTo(t.x,t.y)),e.stroke()})}blast(e,t,n){let r=Array.from({length:16},()=>({a:r_(0,6.28),d:r_(0,.75),r:r_(.3,.6)}));this.add(.7,(i,a)=>{for(let o of r){let r=n*o.d*Math.sqrt(a),s=n*o.r*(.5+.7*Math.sqrt(a))*(1-a*.4),c=e+Math.cos(o.a)*r,l=t+Math.sin(o.a)*r-14*a,u=i.createRadialGradient(c,l,0,c,l,s);u.addColorStop(0,`rgba(255,${230-140*a},${150-140*a},${.75*(1-a)})`),u.addColorStop(.5,`rgba(255,${120-60*a},20,${.45*(1-a)})`),u.addColorStop(1,`rgba(160,20,0,0)`),i.fillStyle=u,i.beginPath(),i.arc(c,l,s,0,7),i.fill()}}),this.ring(e,t,n*1.1,o_,9,.4),this.sparks(e,t,34,n*1.5,i_,6,.8)}play(e,t){let n={x:0,y:-14};if(e.type===`smash`)this.ring(0,0,e.r,o_,10),this.sparks(0,0,18,e.r,o_,5),this.shake=Math.max(this.shake,.3);else if(e.type===`push`)this.ring(0,0,e.r,s_,5),this.ring(0,0,e.r*.75,s_,3);else if(e.type===`slow`)this.ring(0,0,e.r,a_,14,.8);else if(e.type===`shield`)this.ring(0,0,36,[.6,1,.55],6);else if(e.type===`bolt`)for(let t of e.to)this.zap(n,t,o_,3,.2),this.sparks(t.x,t.y,9,34,o_);else if(e.type===`spikes`)for(let t of e.to)this.zap({x:t.x,y:t.y+14},{x:t.x,y:t.y-26},[1,.4,.5],4,.25);else if(e.type===`fire`)this.blast(e.x,e.y,e.r),this.shake=.8;else if(e.type===`storm`)e.path.slice(1).forEach((t,n)=>{this.zap(e.path[n],t,a_,4,.45),this.sparks(t.x,t.y,10,40,a_)}),this.shake=.5;else if(e.type===`pop`)this.ring(e.x,e.y,e.r,[.6,1,.55],9,.4),this.sparks(e.x,e.y,22,e.r*1.2,[.6,1,.55],6);else if(e.type===`crowd`)for(let e of t.decoys)this.sparks(e.x,e.y,18,34,s_,8,.5);else if(e.type===`ultimate`){if(this.shake=1.4,e.kind===`sunfall`)this.blast(0,0,270),this.ring(0,0,360,o_,26,.9);else for(let e=0;e<12;e++)this.zap({x:Math.cos(e*.52)*24,y:Math.sin(e*.52)*24},{x:Math.cos(e*.52)*360,y:Math.sin(e*.52)*360},a_,6,.8)}else if(e.type===`kill`){let t=e.foe;this.sparks(t.x,t.y,t.boss?90:12,t.boss?190:42,yg[t.kind],t.boss?11:6,t.boss?1.4:.55),t.boss&&(this.blast(t.x,t.y,130),this.shake=1.4)}else e.type===`hurt`?(this.shake=1,this.add(.45,(e,t)=>{e.fillStyle=`rgba(200,20,40,${.4*(1-t)})`,e.fillRect(-360,-720,720,1440)})):e.type===`blocked`&&(this.ring(0,0,70,[.6,1,.55],12),this.sparks(0,0,20,70,[.6,1,.55]))}person(e,t,n,r,i,a=!1){let o=Math.sin(i*3+t)*1.2;e.save(),e.translate(t,n),e.fillStyle=`rgba(0,0,0,.4)`,e.beginPath(),e.ellipse(0,13,13,5,0,0,7),e.fill(),e.translate(0,o),e.globalAlpha=a?.75:1,e.strokeStyle=`#0b0c1a`,e.lineWidth=2.5,e.lineJoin=`round`,e.fillStyle=a?`#7fb58a`:`#f4f1e8`,e.beginPath(),e.moveTo(-12,13),e.quadraticCurveTo(-9,-6,0,-9),e.quadraticCurveTo(9,-6,12,13),e.closePath(),e.fill(),e.stroke(),e.fillStyle=r,e.fillRect(-9,1,18,4);for(let t of[-1,1])e.beginPath(),e.arc(t*13,-8+o,4,0,7),e.fill(),e.stroke();e.fillStyle=a?`#4c7a58`:`#2c2e57`,e.beginPath(),e.moveTo(-10,-9),e.quadraticCurveTo(-11,-28,0,-30),e.quadraticCurveTo(11,-28,10,-9),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#0b0c1a`,e.beginPath(),e.ellipse(0,-15,6.5,6,0,0,7),e.fill(),e.fillStyle=r;for(let t of[-1,1])e.beginPath(),e.arc(t*2.6,-15,1.5,0,7),e.fill();e.restore()}foe(e,t,n,r){let i=t.stun>0?0:n*(r?4:9)+t.phase,a=t.r*2.5;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(0,0,0,.4)`,e.beginPath(),e.ellipse(0,t.r*1.15,t.r*.95,t.r*.32,0,0,7),e.fill(),e.fillStyle=`#0b0c1a`;for(let n of[-1,1])e.beginPath(),e.ellipse(n*t.r*.42,t.r*1.05-Math.max(0,Math.sin(i)*n)*t.r*.3,t.r*.27,t.r*.2,0,0,7),e.fill();e.rotate(Math.sin(i)*.09);let o=this.sprites[t.kind];e.drawImage(o,-a/2,-a/2-Math.abs(Math.sin(i))*2,a,a),t.flash>0&&(e.globalCompositeOperation=`lighter`,e.drawImage(o,-a/2,-a/2,a,a),e.drawImage(o,-a/2,-a/2,a,a)),e.restore(),t.hp<t.max&&!t.boss&&(e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(t.x-12,t.y-t.r*1.45,24,3.5),e.fillStyle=n_(yg[t.kind]),e.fillRect(t.x-12,t.y-t.r*1.45,24*Math.max(0,t.hp/t.max),3.5))}frame(e,t,n,r){let{c:i}=this,a=this.scale;i.setTransform(1,0,0,1,0,0),this.ground&&i.drawImage(this.ground,0,0),this.shake=Math.max(0,this.shake-t*2.6);let o=this.calm?0:this.shake*6*a;i.setTransform(a,0,0,a,this.canvas.width/2+r_(-o,o),this.canvas.height/2+r_(-o,o)),i.lineCap=`round`;for(let t of e.fires){let e=Math.min(1,t.left)*.4,r=t.r*(.94+.05*Math.sin(n*9)),a=i.createRadialGradient(t.x,t.y,0,t.x,t.y,r);a.addColorStop(0,`rgba(255,140,40,${e})`),a.addColorStop(1,`rgba(200,40,0,0)`),i.fillStyle=a,i.beginPath(),i.arc(t.x,t.y,r,0,7),i.fill()}i.lineWidth=4,i.strokeStyle=`rgba(255,255,255,.14)`,i.beginPath(),i.arc(0,4,27,0,7),i.stroke(),i.strokeStyle=e.charged?n_(o_,.75+.25*Math.sin(n*7)):n_(o_,.8),i.beginPath(),i.arc(0,4,27,-Math.PI/2,-Math.PI/2+e.chargeLevel*Math.PI*2),i.stroke();let s=r?n_(yg[r]):`#ff7a2f`,c=[{y:0,draw:()=>this.person(i,0,0,s,n)},...e.decoys.map(e=>({y:e.y,draw:()=>this.person(i,e.x,e.y,`#c5ff9a`,n,!0)})),...e.foes.map(t=>({y:t.y,draw:()=>this.foe(i,t,n,e.slow>0)}))].sort((e,t)=>e.y-t.y);for(let e of c)e.draw();e.shield>0&&(i.strokeStyle=`rgba(150,255,140,${.5+.2*Math.sin(n*6)})`,i.fillStyle=`rgba(150,255,140,.1)`,i.lineWidth=3,i.beginPath(),i.arc(0,-6,33,0,7),i.fill(),i.stroke()),i.globalCompositeOperation=`lighter`;for(let e of this.fx)e.t+=t,e.t<e.end&&e.draw(i,e.t/e.end);if(this.fx=this.fx.filter(e=>e.t<e.end),i.globalCompositeOperation=`source-over`,e.boss){let t=-(this.h/this.w)*360/2;i.fillStyle=`rgba(0,0,0,.6)`,i.fillRect(-90,t+50,180,8),i.fillStyle=`#ff5a3c`,i.fillRect(-90,t+50,180*Math.max(0,e.boss.hp/e.boss.max),8)}}},l_=class{canvas;changed;get recording(){return this.live!==null}best=null;live=null;stream=null;type;constructor(e,t){this.canvas=e,this.changed=t,typeof MediaRecorder<`u`&&`captureStream`in e&&(this.type=[`video/mp4`,`video/webm`].find(e=>MediaRecorder.isTypeSupported(e)))}clear(){this.drop(),this.best=null,this.changed()}begin(){if(this.type){this.live&&this.end();try{this.stream??=this.canvas.captureStream(30);let e={rec:new MediaRecorder(this.stream,{mimeType:this.type,videoBitsPerSecond:5e6}),parts:[],seconds:null};e.rec.ondataavailable=t=>{t.data.size&&e.parts.push(t.data)},e.rec.onstop=()=>{e.seconds===null||!e.parts.length||this.best&&this.best.seconds<=e.seconds||(this.best={blob:new Blob(e.parts,{type:this.type}),seconds:e.seconds},this.changed())},e.rec.start(),this.live=e}catch{this.type=void 0}}}keep(e){this.live&&(this.live.seconds=e)}end(){this.live?.rec.state===`recording`&&this.live.rec.stop(),this.live=null}drop(){this.live&&(this.live.seconds=null),this.end()}},u_={fire:{name:`Furnace Breath`,signs:[`fist`,`horns`,`two`],release:`blow`,call:`Blow!`},storm:{name:`Skybreaker`,signs:[`palm`,`two`,`horns`],release:`fist`,call:`Punch!`},crowd:{name:`Mirror Crowd`,signs:[`palm`,`circle`,`fist`],release:`two`,call:`Two fingers!`}},d_=Object.keys(u_),f_=(e,t,n)=>{let r=t.filter(t=>u_[t].signs[0]===e);return r.find(e=>e===n)??r[0]??null},p_=(e,t,n,r)=>t!==1||u_[e].signs[1]===n?e:r.find(t=>u_[t].signs[0]===u_[e].signs[0]&&u_[t].signs[1]===n)??e,m_=150,h_=550,g_=120,__=8e3,v_=class{technique=null;step=0;prefer=null;allowed;forgiving;current=null;since=0;seen=0;used=!1;began=0;lastLock=0;constructor(e,t=!1){this.allowed=e,this.forgiving=t}get ready(){return this.technique!==null&&this.step===3}reset(){this.technique=null,this.step=0,this.used=!0}update(e,t,n){e?(e!==this.current&&(this.current=e,this.since=n,this.used=!1),this.seen=n):n-this.seen>g_&&(this.current=null);let r=this.technique;if(r&&!this.forgiving&&n-this.lastLock>__)return this.reset(),[{type:`expired`,technique:r}];if(r&&this.ready&&u_[r].release===`blow`&&t)return this.finish(r,n);if(!e||this.used||n-this.since<m_)return[];if(!r){let t=f_(e,this.allowed,this.prefer);return t?(this.technique=t,this.began=n,this.lock(t,e,n)):[]}r=this.technique=p_(r,this.step,e,this.allowed);let{signs:i,release:a}=u_[r];if(this.step<3){if(i[this.step]===e)return this.lock(r,e,n)}else if(a===e||a===`blow`&&e===`palm`)return this.finish(r,n);return n-this.since<h_?[]:(this.used=!0,this.forgiving||this.reset(),[{type:`wrong`,sign:e,technique:r}])}lock(e,t,n){this.used=!0,this.lastLock=n,this.step++;let r=[{type:`lock`,sign:t,step:this.step,technique:e}];return this.step===3&&r.push({type:`ready`,technique:e}),r}finish(e,t){let n=(t-this.began)/1e3;return this.reset(),[{type:`cast`,technique:e,seconds:n}]}},y_=class{left=60;broken=0;fastest=1/0;mask=null;wait=1;bag=[];side=1;random;constructor(e=Math.random){this.random=e}tick(e){if(this.left<=0)return[];this.left=Math.max(0,this.left-e);let t=[];return this.mask?(this.mask.age+=e,this.mask.age>=this.mask.life&&(t.push({type:`hit`,mask:this.mask}),this.mask=null,this.wait=1.2)):(this.wait-=e)<=0&&(this.bag.length||(this.bag=[...d_].sort(()=>this.random()-.5)),this.side=-this.side,this.mask={weakness:this.bag.pop(),age:0,life:Math.max(7,14-this.broken*.8),side:this.side},t.push({type:`spawn`,mask:this.mask})),this.left===0&&(this.mask=null,t.push({type:`end`})),t}cast(e,t){let n=this.mask;return!n||n.weakness!==e?null:(this.mask=null,this.broken++,this.fastest=Math.min(this.fastest,t),this.wait=1.6,n)}},b_=class{technique=null;step=0;current=null;since=0;seen=-1e9;used=!1;stray=!1;other=null;began=0;last=0;get ready(){return this.step===3}update(e,t,n){if(e?(e!==this.current&&(this.current=e,this.since=n,this.used=this.stray=!1),this.seen=n):n-this.seen>120&&(this.current=null),this.technique&&n-this.last>7e3&&(this.technique=null,this.step=0),this.technique&&this.ready&&t&&u_[this.technique].release===`blow`)return[this.finish(n)];if(!e||n-this.since<140)return[];if(this.stray&&n-this.since>450)return this.stray=!1,this.begin(e,n);if(this.used)return[];this.used=!0;let r=this.technique&&p_(this.technique,this.step,e,d_);if(r&&this.ready&&(u_[r].release===e||u_[r].release===`blow`&&e===`palm`))return[this.finish(n)];let i=[{type:`quick`,sign:e}];if(!r)return[...i,...this.begin(e,n)];if(this.ready||u_[r].signs[this.step]!==e){let t=this.other&&p_(this.other.technique,1,e,d_);if(t&&u_[t].signs[1]===e)return this.technique=t,this.step=2,this.began=this.other.at,this.last=n,this.other=null,[...i,{type:`step`,technique:t,step:2}];let r=f_(e,d_);return this.other=r&&{technique:r,at:n},this.stray=!0,i}return this.technique=r,this.step++,this.other=null,this.last=n,[...i,{type:`step`,technique:r,step:this.step}]}fits(e){return this.technique===e||this.step===1&&u_[e].signs[0]===u_[this.technique].signs[0]}begin(e,t){let n=f_(e,d_);return n?(this.technique=n,this.other=null,this.step=1,this.began=this.last=t,[{type:`step`,technique:n,step:1}]):[]}finish(e){let t=this.technique;return this.technique=this.other=null,this.step=0,this.used=!0,{type:`cast`,technique:t,seconds:(e-this.began)/1e3}}},x_={sunfall:{name:`Sunfall`,sign:`palm`},stormline:{name:`Stormline`,sign:`two`}},S_=class{kind=null;energy=0;start=0;last=0;seen=0;reset(){this.kind=null,this.energy=0}update(e,t){let n=Math.min(.1,(t-this.last)/1e3);if(this.last=t,e.length<2)return t-this.seen>600&&this.reset(),null;this.seen=t;let[r,i]=e,a=Math.hypot(r.x-i.x,r.y-i.y)/Math.max(1,(r.palm+i.palm)/2);if(!this.kind){let e=Object.keys(x_).find(e=>r.sign===x_[e].sign&&i.sign===x_[e].sign);return e&&a<4&&(this.kind=e,this.energy=0,this.start=a),null}if(this.start=Math.min(this.start,a),a<this.start+1.8)this.energy=Math.min(1,this.energy+n/.9);else{let e=this.kind,t=this.energy>=1;if(this.reset(),t)return e}return null}},C_=500,w_=160,T_=900,E_=220,e1=class{over=-1;pull=0;began=-1;open=null;held=null;see(e,t,n){this.began<0&&(this.began=n);let r=e=>e<-.12||e>1.12?-1:Math.max(0,Math.min(t-1,Math.floor(e*t)));if(this.held){let t=this.held,r=e.find(e=>e.fist&&Math.abs(e.x-t.x)<.3);return r&&(t.last=n,t.x=r.x),this.over=t.card,this.pull=Math.min(1,(t.last-t.since)/650),this.pull>=1?t.card:(n-t.last>E_&&(this.held=null,this.open=null,this.pull=0),-1)}this.pull=0;let i=e.find(e=>e.open&&r(e.x)>=0),a=e.find(e=>e.fist&&r(e.x)>=0);if(this.over=i?r(i.x):a?r(a.x):-1,n-this.began<C_)return-1;if(i){let e=r(i.x);this.open?.card===e?this.open.last=n:this.open={card:e,since:n,last:n}}let o=this.open;return o&&n-o.last>T_?this.open=null:o&&a&&o.last-o.since>=w_&&Math.abs(a.x*t-(o.card+.5))<.9&&(this.held={card:o.card,since:n,last:n,x:a.x}),-1}},t1=[`fist`,`two`,`horns`,`shaka`,`circle`,`palm`],n1={fist:`Fist`,two:`Two fingers`,horns:`Horns`,shaka:`Thumb and little finger`,circle:`Circle`,palm:`Open hand`},r1=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),i1=[5,9,13,17],a1={one:[1,0,0,0],three:[1,1,1,0],fist:[0,0,0,0],two:[1,1,0,0],horns:[1,0,0,1],shaka:[0,0,0,1],circle:[-1,1,1,1],palm:[1,1,1,1]},o1=e=>Math.max(0,Math.min(1,e));function s1(e,t){return(e===`circle`?t[4]>.36:e===`palm`&&t[4]<.42)||e===`shaka`&&t[5]<.5?1:Math.max(...a1[e].map((e,n)=>e<0?0:Math.abs(e-o1(t[n]))))}function c1(e,t){let n=[0,1,2,3].map(n=>Math.abs(Math.max(-.4,Math.min(1.2,e[n]))-Math.max(-.4,Math.min(1.2,t[n]))));return Math.max(...n,Math.abs(e[4]-t[4])*.7,Math.abs(e[5]-t[5])*.6)}function l1(e,t={}){if(!e)return null;let n=t1.map(n=>{let r=t[n];return{sign:n,off:r?Math.min(c1(e,r)*1.1,s1(n,e)+.12):s1(n,e)}}).sort((e,t)=>e.off-t.off);return n[0].off<.48&&n[1].off-n[0].off>.06?n[0].sign:null}function u1(e,t,n={}){let r=n.fist?.[t]??0,i=n.palm?.[t]??1;return i-r>.25?(e[t]-r)/(i-r):e[t]}var d1=[`index`,`middle`,`ring`,`little`];function f1(e,t){if(e===`circle`&&t[4]>.36)return`Touch your thumb to your index finger`;let n=a1[e].map((e,n)=>e<0?0:Math.abs(e-o1(t[n]))),r=n.indexOf(Math.max(...n));return n[r]>.4?`${a1[e][r]?`Straighten`:`Bend`} your ${d1[r]} finger`:e===`shaka`&&t[5]<.5?`Stick your thumb out`:e===`palm`&&t[4]<.42?`Spread your thumb away`:``}var p1=class{profile={};step=0;recent=[];get want(){return t1[this.step]??null}skip(){this.step++,this.recent=[]}update(e,t){let n=this.want;if(!n)return 1;let r=e&&s1(n,e)<.8&&t1.every(t=>!this.profile[t]||c1(e,this.profile[t])>.3);if((!r||this.recent[0]&&c1(e,this.recent[0].m)>.3)&&(this.recent=[],!r))return 0;this.recent.push({m:e,t});let i=(t-this.recent[0].t)/900;return i<1||this.recent.length<6?Math.min(i,.99):(this.profile[n]=e.map((e,t)=>this.recent.map(e=>e.m[t]).sort((e,t)=>e-t)[this.recent.length>>1]),this.skip(),1)}},m1=[[-.28,.93],[-.05,1],[.17,.94],[.36,.8]],h1=[[.42,.26,.22],[.47,.3,.23],[.43,.28,.22],[.33,.2,.19]],g1=[-.17,-.03,.11,.3];function _1(e){let t=function(e){let t=(e,t,n=0)=>({x:e,y:t,z:n}),n=Array.from({length:21},()=>t(0,0));return i1.forEach((r,i)=>{let[a,o]=m1[i],[s,c,l]=h1[i];if(n[r]=t(a,o),a1[e][i]===1){let e=Math.sin(g1[i]),u=Math.cos(g1[i]);n[r+1]=t(a+e*s,o+u*s),n[r+2]=t(a+e*(s+c),o+u*(s+c)),n[r+3]=t(a+e*(s+c+l),o+u*(s+c+l))}else n[r+1]=t(a,o+.16,-s*.9),n[r+2]=t(a,o-.08,-s*.95),n[r+3]=t(a,o-.24,-s*.6)}),n[1]=t(-.28,.2),n[2]=t(-.5,.46),e===`shaka`?(n[3]=t(-.8,.66),n[4]=t(-1.04,.8)):e===`palm`?(n[3]=t(-.72,.72),n[4]=t(-.86,.95)):e===`circle`?(n[3]=t(-.72,.8),n[4]=t(-.68,1.08),n[6]=t(-.4,1.32),n[7]=t(-.56,1.34),n[8]=t(-.67,1.18)):(n[3]=t(-.4,.68,-.25),n[4]=t(-.1,.68,-.4)),n}(e),n=e=>`${(t[e].x*100).toFixed(0)} ${(-t[e].y*100).toFixed(0)}`,r=e=>`M`+e.map(n).join(`L`),i=(e,t)=>`<path d="${e}" fill="none" stroke="var(--edge)" stroke-width="${t+9}"/><path d="${e}" fill="none" stroke="currentColor" stroke-width="${t}"/>`,a=i1.map((e,t)=>({k:e,i:t})),o=a.filter(({i:t})=>a1[e][t]!==0).map(({k:e,i:t})=>i(r([e,e+1,e+2,e+3]),t===3?19:23)),s=a.filter(({i:t})=>a1[e][t]===0).map(({k:e,i:t})=>i(r([e+1,e+3]),t===3?21:25)),c=i(r([1,2,3,4]),25);return`<svg viewBox="-125 ${e===`fist`?-172:e===`shaka`?-186:-222} 200 250" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M0 0L0 22" stroke="currentColor" stroke-width="42" stroke-linecap="butt"/>${o.join(``)}<path d="M-14 4L-34 -34L-32 -88L-5 -96L18 -90L36 -74L26 -20L14 4Z" fill="currentColor" stroke="currentColor" stroke-width="14"/>${s.join(``)}${c}</svg>`}var v1=[`sword`,`wand`,`armour`,`charm`],y1={sword:`Sword`,wand:`Wand`,armour:`Armour`,charm:`Charm`},b1={heart:{name:`Tougher`,text:`+1 heart`,most:5,cost:60,icon:`plate`},sword:{name:`Sword training`,text:`+10% sword damage`,most:10,cost:40,icon:`cleaver`},wand:{name:`Spell study`,text:`+10% spell damage`,most:10,cost:40,icon:`frost`},dash:{name:`Longer blade`,text:`+20% sword size`,most:2,cost:150,icon:`echo`},start:{name:`Head start`,text:`Begin each night with a power`,most:3,cost:120,icon:`forked`},greed:{name:`Grave robber`,text:`+20% gold`,most:5,cost:50,icon:`coin`},wind:{name:`Second wind`,text:`Get back up once a night`,most:1,cost:400,icon:`ember`}},x1={rusty:{slot:`sword`,name:`Rusty sword`,trait:`plain`,text:``,color:`#c9ccd8`},cleaver:{slot:`sword`,name:`Long cleaver`,trait:`long`,text:`A 35% bigger sword`,color:`#e6e9f5`},ember:{slot:`sword`,name:`Ember blade`,trait:`burn`,text:`Cuts set zombies on fire`,color:`#ff8a4a`},echo:{slot:`sword`,name:`Echo sword`,trait:`echo`,text:`Every cut strikes again`,color:`#b99bff`},leech:{slot:`sword`,name:`Leech sword`,trait:`leech`,text:`20 sword kills heal a heart`,color:`#ff6b86`},twig:{slot:`wand`,name:`Twig wand`,trait:`plain`,text:``,color:`#ffd98a`},forked:{slot:`wand`,name:`Forked wand`,trait:`fork`,text:`Lightning jumps 3 more times`,color:`#7cc4ff`},cinder:{slot:`wand`,name:`Cinder wand`,trait:`split`,text:`Fires 2 extra fireballs`,color:`#ff7a3a`},frost:{slot:`wand`,name:`Frost wand`,trait:`frost`,text:`Spells slow zombies`,color:`#a8f0ff`},coat:{slot:`armour`,name:`Patched coat`,trait:`plain`,text:``,color:`#a9a4c4`},thorn:{slot:`armour`,name:`Thorn mail`,trait:`thorns`,text:`Getting hit blasts zombies`,color:`#8fd06a`},plate:{slot:`armour`,name:`Iron plate`,trait:`guard`,text:`Blocks the first hit each wave`,color:`#cfd6e8`},string:{slot:`charm`,name:`Lucky string`,trait:`plain`,text:``,color:`#d8b98a`},jar:{slot:`charm`,name:`Storm jar`,trait:`battery`,text:`Ultimate needs 4 fewer kills`,color:`#ff7aa8`},coin:{slot:`charm`,name:`Grave coin`,trait:`luck`,text:`Better finds in boxes`,color:`#ffd34a`}},S1=[{name:`Common`,color:`#b9b8c8`},{name:`Fine`,color:`#6fd08c`},{name:`Rare`,color:`#69a8ff`},{name:`Epic`,color:`#d08bff`}],C1=e=>x1[e.base].slot,w1=e=>x1[e.base].name+(e.plus?` +${e.plus}`:``),T1=e=>Math.min(10,5+Math.floor((e.power-1)*3+.01));function E1(e){let t=C1(e);return t===`armour`?`${T1(e)} hearts`:`${Math.round(e.power*100)}% ${t===`sword`?`sword damage`:t===`wand`?`spell damage`:`XP`}`}var e0=e=>({base:e,rarity:0,power:1,plus:0}),t0=()=>({night:1,gear:{sword:e0(`rusty`),wand:e0(`twig`),armour:e0(`coat`),charm:e0(`string`)},bag:[],gold:0,perks:{},box:0,find:null});function n0(e,t){let n=e.perks[t]??0;return n>=b1[t].most?null:Math.round(b1[t].cost*1.5**n/5)*5}function r0(e,t,n,r=Math.random){return e.box+=t,e.box<6?!1:(e.box-=6,e.find&&s0(e,e.find),e.find=i0(n,e.gear,r),!0)}function i0(e,t,n=Math.random){let r=v1[Math.floor(n()*v1.length)],i=Object.keys(x1).filter(e=>x1[e].slot===r&&x1[e].trait!==`plain`),a=n()+(x1[t.charm.base].trait===`luck`?.12:0),o=a>.97?3:a>.84?2:+(a>.52),s=r===`armour`?1+(Math.min(4,e-1)+o+1)/3:1+.2*(e-1)+[.1,.2,.36,.6][o];return{base:i[Math.floor(n()*i.length)],rarity:o,plus:0,power:s}}function a0(e,t){return{...e,power:e.power+(C1(e)===`armour`?1/3:[.14,.22,.34,.5][t.rarity]),plus:e.plus+1}}function o0(e,t){let n=e.find;if(!n)return;let r=C1(n);e.find=null,t===`upgrade`?e.gear[r]=a0(e.gear[r],n):(s0(e,t===`equip`?e.gear[r]:n),t===`equip`&&(e.gear[r]=n))}function s0(e,t){e.bag.unshift(t),e.bag.length>12&&e.bag.splice(e.bag.reduce((e,t,n,r)=>t.power<r[e].power?n:e,0),1)}var c0=e=>`<svg viewBox="-60 -72 120 124" stroke="#0b0c1a" stroke-width="4" stroke-linejoin="round" aria-hidden="true">${e?`<path d="M-46 -20L-40 -62Q0 -78 40 -62L46 -20Z" fill="#4a3322"/><path d="M-46 -20H46V-8H-46Z" fill="#fff3b8"/>`:`<path d="M-48 -8V-22Q-44 -48 0 -48Q44 -48 48 -22V-8Z" fill="#8a5a34"/><path d="M-32 -43Q-30 -45 -20 -47V-8H-32ZM32 -43Q30 -45 20 -47V-8H32Z" fill="#c9a24a"/>`}<path d="M-48 -8H48V44H-48Z" fill="#744a2a"/><path d="M-32 -8H-20V44H-32ZM20 -8H32V44H20Z" fill="#c9a24a"/><path d="M-10 -16H10V10L0 18L-10 10Z" fill="#ffd34a"/><circle cx="0" cy="-1" r="3.5" fill="#0b0c1a" stroke="none"/></svg>`,l0=`M-4 0H4V18H-4ZM-5 18H5V24H-5Z`,u0=`M-17 -7H17V1H-17Z`,d0=`M-3.5 22L-2.5 -62H2.5L3.5 22Z`,f0={rusty:[[`M-7 -6L-7 -84L0 -98L7 -84L7 -6Z`,``],[u0,`#8a6a4a`],[l0,`#6b4a33`]],cleaver:[[`M-8 -6V-104L17 -92V-22L8 -6Z`,``],[u0,`#5a6080`],[l0,`#3f4468`]],ember:[[`M-7 -6L-10 -28L-5 -46L-10 -66L0 -104L10 -70L5 -50L10 -30L7 -6Z`,``],[u0,`#7a2a1a`],[l0,`#4a1f1a`]],echo:[[`M-5 -6Q-10 -60 8 -106Q14 -60 6 -6Z`,``],[u0,`#f4f1e8`],[l0,`#4a3a86`]],leech:[[`M-6 -6L-9 -30L-4 -34L-9 -56L-4 -60L-7 -84L0 -102L9 -80L7 -6Z`,``],[u0,`#5a1f33`],[l0,`#3a1424`]],twig:[[d0,`#9a6b40`],[`M0 -62L-8 -72L0 -86L8 -72Z`,``]],forked:[[d0,`#4a5a8a`],[`M-3 -58L-18 -76L-12 -94L-9 -76L0 -66L9 -76L12 -94L18 -76L3 -58Z`,``]],cinder:[[d0,`#5a2a22`],[`M0 -58Q-17 -66 -10 -82Q-6 -78 -5 -84Q-4 -96 4 -102Q3 -90 10 -84Q17 -68 0 -58Z`,``]],frost:[[d0,`#5f86a8`],[`M0 -56L-7 -68L-20 -76L-7 -80L0 -100L7 -80L20 -76L7 -68Z`,``]],coat:[[`M-14 -80H14L34 -62L26 -42L20 -46V18H-20V-46L-26 -42L-34 -62Z`,``],[`M-3 -80H3V18H-3Z`,`#5d5880`]],thorn:[[`M-14 -80H14L40 -70L26 -42L20 -46L28 -20L20 -14L24 18H-24L-20 -14L-28 -20L-20 -46L-26 -42L-40 -70Z`,``],[`M0 -64L12 -36L0 -8L-12 -36Z`,`#3f6b35`]],plate:[[`M-16 -80Q0 -64 16 -80L34 -66L28 -44L20 -48V0L0 20L-20 0V-48L-28 -44L-34 -66Z`,``],[`M-3 -58H3V4H-3ZM-14 -34H14V-28H-14Z`,`#6f7a9c`]],string:[[`M0 -84Q-30 -60 0 -30Q30 -60 0 -84ZM0 -74Q18 -58 0 -40Q-18 -58 0 -74Z`,``],[`M-9 -30H9V-12L0 0L-9 -12Z`,`#a8483d`]],jar:[[`M-18 -56H18V4Q18 16 6 16H-6Q-18 16 -18 4Z`,``],[`M-12 -70H12V-56H-12Z`,`#8a6a4a`],[`M4 -46L-9 -18H0L-4 6L10 -24H1Z`,`#fff`]],coin:[[`M0 -64A32 32 0 1 0 0 0A32 32 0 1 0 0 -64Z`,``],[`M0 -50L6 -37L20 -36L9 -27L13 -13L0 -21L-13 -13L-9 -27L-20 -36L-6 -37Z`,`#8a5f10`]]};function p0(e){return`<svg viewBox="-48 -112 96 142" stroke="#0b0c1a" stroke-width="4" stroke-linejoin="round" aria-hidden="true">${f0[e.base].map(([t,n])=>`<path fill-rule="evenodd" d="${t}" fill="${n||x1[e.base].color}"/>`).join(``)}</svg>`}var m0=new Map;function h0(e,t){e.lineWidth=5,e.strokeStyle=`#0b0c1a`,e.lineJoin=`round`;for(let[n,r]of f0[t.base]){let i=m0.get(n);i||m0.set(n,i=new Path2D(n)),e.stroke(i),e.fillStyle=r||x1[t.base].color,e.fill(i,`evenodd`)}}var g0={walker:{hp:6,speed:19,r:14,xp:1,cost:1},runner:{hp:4,speed:37,r:12,xp:1,cost:1},brute:{hp:26,speed:13,r:23,xp:4,cost:4},spitter:{hp:9,speed:22,r:14,xp:2,cost:2},bloater:{hp:11,speed:16,r:18,xp:2,cost:2},king:{hp:360,speed:9,r:40,xp:20,cost:0}},_0=1.7,v0=1e6,y0={edge:{name:`Sharp edge`,text:`+50% sword damage`,most:4,of:`blade`},blades:{name:`Extra sword`,text:`One more sword in each hand`,most:2,of:`blade`},reach:{name:`Long reach`,text:`Swords 25% bigger`,most:3,of:`blade`},echo:{name:`Second cut`,text:`Cuts strike again`,most:1,of:`blade`},wave:{name:`Flying cut`,text:`Fast cuts fly onward`,most:2,of:`blade`},cross:{name:`Cross cut`,text:`X cuts 40% bigger`,most:2,of:`blade`},orbit:{name:`Guard sword`,text:`A sword circles you`,most:4,of:`blade`},heat:{name:`Hotter fire`,text:`+50% fireball damage`,most:4,of:`fire`},quick:{name:`Quick cast`,text:`Fireballs load 30% faster`,most:3,of:`fire`},blast:{name:`Big blast`,text:`Explosions 25% wider`,most:3,of:`fire`},split:{name:`Split shot`,text:`+2 fireballs`,most:2,of:`fire`},again:{name:`Aftershock`,text:`Fireballs explode twice`,most:1,of:`fire`},ground:{name:`Scorch`,text:`Fire on the ground burns longer`,most:2,of:`fire`},freeze:{name:`Cold fire`,text:`Fireballs freeze zombies`,most:1,of:`fire`},jump:{name:`Long chain`,text:`Lightning jumps 2 more times`,most:3,of:`bolt`},volts:{name:`More volts`,text:`+50% lightning damage`,most:4,of:`bolt`},drain:{name:`Deep battery`,text:`Lightning lasts 40% longer`,most:3,of:`bolt`},beam:{name:`Hot blood`,text:`Ultimate needs 5 fewer kills`,most:3,of:`punch`},fury:{name:`Fury`,text:`Each kill in a row: +1% damage, up to 40%`,most:2,of:`you`},ward:{name:`Ward`,text:`Blocks one hit each wave`,most:2,of:`you`},heart:{name:`Mend`,text:`Heal 3 hearts`,most:99,of:`you`}},b0=class{zombies=[];balls=[];globs=[];orbs=[];fires=[];pops=[];me={x:0,y:0};practice=!1;combo=0;comboLeft=0;bestCombo=0;kills=0;time=0;energy=0;best=0;wave=0;hearts;xp=0;level=1;skills={};choice=null;cleared=0;over=!1;won=!1;spin=0;busy=!1;width=360;height;night;gear;perks;gold=0;revived=!1;random;queue=[];wait=2;rest=!1;safe=0;guard=0;later=[];swords=[];flying=[];clock=0;crossed=-9;sips=0;pending=0;nextId=1;news=[];echoes=[];constructor(e=360,{night:t=1,gear:n=t0().gear,perks:r={},random:i=Math.random}={}){this.height=e,this.night=t,this.gear=n,this.perks=r,this.random=i,this.pending=this.perk(`start`),this.hearts=this.maxHearts}perk(e){return this.perks[e]??0}get grown(){return(1+.04*(this.level-1))*(1+.01*this.has(`fury`)*Math.min(40,this.combo))}get swordPower(){return this.gear.sword.power*(1+.1*this.perk(`sword`))*this.grown}get wandPower(){return this.gear.wand.power*(1+.1*this.perk(`wand`))*this.grown}get blade(){return 74*(this.trait(`sword`)===`long`?1.35:1)*(1+.25*this.has(`reach`))*this.longer}has(e){return this.skills[e]??0}trait(e){return x1[this.gear[e].base].trait}get maxHearts(){return T1(this.gear.armour)+this.perk(`heart`)}get longer(){return 1+.2*this.perk(`dash`)}get need(){return 12+6*(this.level-1)}get beamKills(){return Math.max(4,26-5*this.has(`beam`)-(this.trait(`charm`)===`battery`?4:0))}get full(){return this.energy>=this.beamKills}get loadTime(){return .7*.77**this.has(`quick`)}get boltTime(){return 3.4*(1+.4*this.has(`drain`))}get king(){return this.zombies.find(e=>e.kind===`king`)??null}spawn(e,t){let n=Math.cos(t),r=Math.sin(t),i=g0[e],a=Math.min((this.width/2+26)/Math.max(1e-6,Math.abs(n)),(this.height/2+26)/Math.max(1e-6,Math.abs(r))),o=Math.min(a,205+this.random()*40),s=i.hp*_0**(this.night-1)*(1+.15*(Math.max(1,this.wave)-1));this.zombies.push({id:this.nextId++,kind:e,x:n*o,y:r*o,hp:s,max:s,speed:i.speed*(.9+this.random()*.2)*Math.min(1.5,1+.04*(this.night-1)),r:i.r,shock:0,slow:0,burn:0,stun:0,flash:0,phase:this.random()*6,act:1.5+this.random()*1.5,rise:o<a?.8:0,volt:0,wind:null,rush:null})}nextWave(){this.wave++,this.rest=!1,this.guard=+(this.trait(`armour`)===`guard`)+this.has(`ward`);let e=this.wave,t=[`walker`,`walker`,`walker`];(e>1||this.night>1)&&t.push(`runner`,`runner`),(e>2||this.night>1)&&t.push(`spitter`),(e>3||e>2&&this.night>1)&&t.push(`brute`),(e>4||this.night>2)&&t.push(`bloater`);let n=11+e*7+Math.min(24,(this.night-1)*5);for(this.queue=[];n>0;){let e=t[Math.floor(this.random()*t.length)];this.queue.push(e),n-=g0[e].cost}return this.wait=1.2,e<6?[{type:`wave`}]:(this.spawn(`king`,-Math.PI/2),[{type:`wave`},{type:`king`}])}tick(e,t=1){if(this.choice||this.over)return[];let n=[];if(this.time+=e,this.safe-=e,this.comboLeft>0&&(this.comboLeft-=e)<=0&&(this.combo=0),this.wait-=e,this.pending&&!this.practice)return this.offerSkill();if(this.practice)this.wait<=0&&this.zombies.length<2&&this.dummy();else if(this.queue.length){if(this.wait<=0&&this.zombies.length<18){this.wait=Math.max(1.7,3.2-this.wave*.2);let e=Math.min(this.queue.length,18-this.zombies.length,2+Math.floor(this.wave/2)),t=this.random()*6.283;for(let n=0;n<e;n++)this.spawn(this.queue.pop(),t+(n-(e-1)/2)*.24)}}else if(!this.zombies.length&&!this.balls.length&&!this.busy&&!this.orbs.length){if(!this.wave||this.rest&&this.wait<=0)n.push(...this.nextWave());else if(!this.rest)return this.rest=!0,this.wait=1.4,this.globs=[],this.cleared++,this.wave>=6?(this.won=this.over=!0,[...n,{type:`end`}]):(this.pending++,[...n,...this.offerSkill()])}this.fires=this.fires.filter(t=>(t.left-=e)>0);for(let r of this.zombies){if(r.flash=Math.max(0,r.flash-e),r.shock=Math.max(0,r.shock-e),r.slow=Math.max(0,r.slow-e),r.burn>0&&(r.burn-=e,r.hp-=4*this.swordPower*e),this.fires.some(e=>Math.hypot(r.x-e.x,r.y-e.y)<e.r+r.r*.5)&&(r.hp-=10*this.wandPower*e),r.rise>0){r.rise-=e;continue}if(r.stun>0){r.stun-=e,r.kind!==`king`&&r.kind!==`brute`&&(r.wind=null,r.rush=null);continue}let i=this.me.x-r.x,a=this.me.y-r.y,o=Math.hypot(i,a)||1,s=t*(r.shock>0?.55:1)*(r.slow>0?.5:1),c=Math.abs(r.x)<this.width/2-8&&Math.abs(r.y)<this.height/2-8;if(r.rush)r.x+=r.rush.dx*r.rush.speed*t*e,r.y+=r.rush.dy*r.rush.speed*t*e,(r.rush.t-=e*t)<=0&&(r.rush=null);else if(r.wind){if((r.wind.t-=e*t)<=0){let e=r.wind;r.wind=null,e.move===`lunge`?r.rush={t:r.kind===`king`?.55:.38,dx:e.dx,dy:e.dy,speed:r.kind===`king`?430:340}:(n.push({type:`slam`,x:r.x,y:r.y,r:e.r}),o<e.r+8&&this.bitten(n))}}else r.kind===`spitter`&&o<150&&c||(r.x+=i/o*r.speed*s*e,r.y+=a/o*r.speed*s*e),r.kind!==`walker`&&r.kind!==`bloater`&&c&&(r.act-=e*s),r.act<=0&&this.attack(r,i/o,a/o,o);o<r.r+14&&(r.rush&&(r.rush=null,r.x-=i/o*70,r.y-=a/o*70),this.bitten(n))}this.part(e);for(let n of this.globs){let r=n.yours?260:66*t;n.x+=n.dx*r*e,n.y+=n.dy*r*e}this.globs=this.globs.filter(e=>{if(e.yours){let t=this.zombies.find(t=>Math.hypot(t.x-e.x,t.y-e.y)<t.r+8);if(t)return this.hurt(t,14*this.swordPower,!0),n.push({type:`splat`,x:e.x,y:e.y}),!1}else if(Math.hypot(e.x-this.me.x,e.y-this.me.y)<17)return n.push({type:`splat`,x:e.x,y:e.y}),this.bitten(n),!1;return Math.abs(e.x)<this.width&&Math.abs(e.y)<this.height});for(let t of this.balls){let r=Math.min(380*e,t.left);for(let e=0;e<r&&t.left>0;e+=8){let i=Math.min(8,r-e);t.x+=t.dx*i,t.y+=t.dy*i,t.left-=i,this.struck(t.x,t.y,t.r)&&(t.left=0,n.push(...this.explode(t)))}}this.balls=this.balls.filter(e=>e.left>.01);for(let e of this.later)e.at<=this.time&&n.push(...this.explode(e.ball,!0));this.later=this.later.filter(e=>e.at>this.time);for(let e of this.echoes)e.at<=this.time&&e.z.hp>0&&(this.hurt(e.z,e.n,!0),n.push({type:`pierce`,x:e.z.x,y:e.z.y,dx:e.dx,dy:e.dy,hard:!1,run:1},...this.sweep(!0,e.dx,e.dy)));this.fly(e,n),this.echoes=this.echoes.filter(e=>e.at>this.time),this.gather(e,n),this.spin+=e*3;for(let t of this.guards)for(let n of this.zombies)Math.hypot(n.x-t.x,n.y-t.y)<n.r+11&&(this.hurt(n,11*this.swordPower*e),n.slow=Math.max(n.slow,.15));return n.push(...this.sweep()),n}get guards(){let e=this.has(`orbit`);return Array.from({length:e},(t,n)=>{let r=this.spin+n*6.283/e;return{x:this.me.x+Math.cos(r)*52,y:this.me.y+Math.sin(r)*52,a:r}})}dummy(){let e=this.zombies.some(e=>e.x>0)?-1:1;this.spawn(`walker`,0);let t=this.zombies.at(-1);Object.assign(t,{x:e*95,y:50+this.random()*70,speed:0,rise:.8}),this.wait=.4}attack(e,t,n,r){let i=e.max*(e.kind===`king`?.05:e.kind===`brute`?.3:.1),a=r=>{e.wind={move:`lunge`,t:r,of:r,dx:t,dy:n,r:e.r,left:i}},o=(r,a)=>{e.wind={move:`slam`,t:r,of:r,dx:t,dy:n,r:a,left:i}},s=r=>{let i=Math.atan2(n,t);for(let t of r)this.globs.push({x:e.x,y:e.y,dx:Math.cos(i+t),dy:Math.sin(i+t),yours:!1})};e.kind===`spitter`?(s([0]),e.act=3.6):e.kind===`runner`&&r<135?(a(.9),e.act=3.6):e.kind===`brute`&&r<85?(o(1.4,90),e.act=3):e.kind===`king`&&(e.act=2.8,r<105?o(1.7,124):this.random()<.5?a(1.5):(s([-.5,-.17,.17,.5]),this.queue.push(`walker`,`runner`)))}part(e){let t=this.zombies;for(let n=0;n<t.length;n++)for(let r=n+1;r<t.length;r++){let i=t[n],a=t[r],o=a.x-i.x,s=a.y-i.y,c=Math.hypot(o,s)||1,l=(i.r+a.r)*.8-c;if(l<=0)continue;let u=Math.min(l/2,60*e),d=i.r/(i.r+a.r);i.x-=o/c*u*2*(1-d),i.y-=s/c*u*2*(1-d),a.x+=o/c*u*2*d,a.y+=s/c*u*2*d}}gather(e,t){for(this.orbs=this.orbs.filter(n=>{n.age+=e;let r=this.me.x-n.x,i=this.me.y-n.y,a=Math.hypot(r,i)||1;if(a<20)return n.gold?(this.gold+=n.gold,t.push({type:`gold`,n:n.gold})):n.heart?this.heal(1)&&t.push({type:`heal`}):this.xp+=n.xp,!1;if(n.age>.5){let t=Math.min(a,330*e);n.x+=r/a*t,n.y+=i/a*t}return!0});this.xp>=this.need;)this.xp-=this.need,this.level++,t.push({type:`level`,n:this.level})}wield(e,t){if(this.choice||this.over)return this.swords=[],[];let n=e.flatMap(e=>Array.from({length:1+this.has(`blades`)},(t,n)=>{let r=n?n%2?.55:-.55:0,i=Math.cos(r),a=Math.sin(r);return{...e,id:e.id+n*v0,dx:e.dx*i-e.dy*a,dy:e.dx*a+e.dy*i}})),r=[];this.clock+=t,this.swords=this.swords.filter(e=>n.some(t=>t.id===e.id));for(let e of n){let n=this.swords.find(t=>t.id===e.id);n||this.swords.push(n={...e,...e.from,mx:0,my:-1,speed:0,peak:0,run:0,cutting:!1,back:0,struckAt:-9,trail:[],struck:new Map});let i={x:n.x,y:n.y,dx:n.dx,dy:n.dy},a=1-Math.exp(-t*48);n.x+=(e.x-n.x)*a,n.y+=(e.y-n.y)*a;let o=n.dx+(e.dx-n.dx)*a,s=n.dy+(e.dy-n.dy)*a,c=Math.hypot(o,s)||1;n.dx=o/c,n.dy=s/c;let l=this.blade/2,u=n.x+n.dx*l-i.x-i.dx*l,d=n.y+n.dy*l-i.y-i.dy*l,f=Math.hypot(u,d),p=u*n.mx+d*n.my;n.back=p<0?n.back-p:0;let m=n.back>26,h=n.cutting;n.speed+=(f/Math.max(t,.001)-n.speed)*Math.min(1,t*22),this.has(`wave`)&&n.id<v0&&n.peak>255&&(m||n.speed<n.peak*.75)&&(this.flying.push({x:i.x+i.dx*l,y:i.y+i.dy*l,dx:n.mx,dy:n.my,left:170+90*this.has(`wave`),struck:new Set}),n.peak=0),n.cutting=n.speed>(h?85:170),n.cutting&&(!h||m)?(n.peak=n.speed,n.id<v0&&this.clock-n.struckAt>.15&&(n.struckAt=this.clock,r.push({type:`stroke`}))):n.peak&&(n.peak=n.cutting?Math.max(n.peak,n.speed):0),(!n.cutting||m)&&(n.run=0),f>2&&(p>=0||m||!n.cutting)&&(n.mx=u/f,n.my=d/f,n.back=0),n.trail=[...n.trail.filter(e=>this.clock-e.at<.15),{x:n.x,y:n.y,tx:n.x+n.dx*this.blade,ty:n.y+n.dy*this.blade,at:this.clock}];let g=Math.max(1,Math.ceil(f/12));for(let e=1;e<=g;e++){let t=e/g,a=i.x+(n.x-i.x)*t,o=i.y+(n.y-i.y)*t,s=i.dx+(n.dx-i.dx)*t,c=i.dy+(n.dy-i.dy)*t;this.touch(n,a,o,s,c,r)}}return[...r,...this.sweep(!0,this.swords[0]?.mx??0,this.swords[0]?.my??0)]}touch(e,t,n,r,i,a){let o=e=>{let a=Math.max(-10,Math.min(this.blade,(e.x-t)*r+(e.y-n)*i));return Math.hypot(t+r*a-e.x,n+i*a-e.y)},s=e.cutting;for(let t of this.globs)if(!t.yours&&o(t)<18){let n=this.nearest(t.x,t.y,400),r=n&&Math.hypot(n.x-t.x,n.y-t.y)||1;Object.assign(t,n?{dx:(n.x-t.x)/r,dy:(n.y-t.y)/r}:{dx:e.mx,dy:e.my},{yours:!0}),a.push({type:`return`,x:t.x,y:t.y})}for(let t of this.zombies){if(t.hp<=0||o(t)>t.r+9||this.clock-(e.struck.get(t.id)??-9)<(s?.24:.4))continue;e.struck.set(t.id,this.clock);let n=this.swords.find(n=>n.id%v0!==e.id%v0&&this.clock-(n.struck.get(t.id)??-9)<.3);if(this.strike(t,e.mx,e.my,(s?1+.12*Math.min(5,e.run):.4)*(e.id<v0?1:.6),s,a),s&&e.run++,this.best=Math.max(this.best,e.run),a.push({type:`pierce`,x:t.x,y:t.y,dx:e.mx,dy:e.my,hard:s,run:e.run}),s&&n&&this.clock-this.crossed>.6){let e=74*(1+.4*this.has(`cross`));this.crossed=this.clock,a.push({type:`cross`,x:t.x,y:t.y,r:e}),this.area(t.x,t.y,e,10*this.swordPower*(1+.5*this.has(`edge`)),!0)}}}strike(e,t,n,r,i,a){let o=7*this.swordPower*(1+.5*this.has(`edge`))*r;if(this.hurt(e,o,!0),i&&e.kind!==`king`){e.stun=Math.max(e.stun,.3);let r=e.kind===`brute`?3:8;e.x+=t*r,e.y+=n*r}this.trait(`sword`)===`burn`&&(e.burn=2.5),(this.has(`echo`)||this.trait(`sword`)===`echo`)&&this.echoes.push({at:this.time+.2,z:e,n:o*.5,dx:t,dy:n}),this.trait(`sword`)===`leech`&&e.hp<=0&&++this.sips>=20&&(this.sips=0,this.heal(1)&&a.push({type:`heal`})),e.shock>0&&(e.shock=0,a.push({type:`burst`,x:e.x,y:e.y,r:52}),this.area(e.x,e.y,52,5*this.wandPower))}fly(e,t){for(let n of this.flying){let r=Math.min(n.left,520*e);n.x+=n.dx*r,n.y+=n.dy*r,n.left-=r;for(let e of this.zombies)!n.struck.has(e.id)&&Math.abs((e.x-n.x)*n.dx+(e.y-n.y)*n.dy)<e.r+12&&Math.abs((e.x-n.x)*-n.dy+(e.y-n.y)*n.dx)<e.r+this.blade/2&&(n.struck.add(e.id),this.strike(e,n.dx,n.dy,.6,!0,t),t.push({type:`pierce`,x:e.x,y:e.y,dx:n.dx,dy:n.dy,hard:!0,run:1}))}this.flying=this.flying.filter(e=>e.left>0)}toward(e,t){let n=this.nearest(e,t,38)??{x:e,y:t},r=n.x-this.me.x,i=n.y-this.me.y+8;return Math.hypot(r,i)<4?-Math.PI/2:Math.atan2(i,r)}room(e,t,n,r){return Math.max(0,Math.min((Math.sign(n)*this.width/2-e)/(n||1e-9),(Math.sign(r)*this.height/2-t)/(r||1e-9)))}struck(e,t,n){return this.zombies.find(r=>Math.hypot(r.x-e,r.y-t)<r.r+n*.6)}flight(e,t){let n=this.toward(e,t),r=Math.cos(n),i=Math.sin(n),a={x:this.me.x+r*18,y:this.me.y+i*18-8};for(let e=this.room(a.x,a.y,r,i);e>0;e-=8){if(this.struck(a.x,a.y,14))return{...a,hit:!0};a.x+=r*8,a.y+=i*8}return{...a,hit:!1}}fireball(e,t,n,r,i=!1){if(this.choice||this.over)return[];let{me:a}=this,o=this.toward(e,t),s=2*this.has(`split`)+(this.trait(`wand`)===`split`?2:0);for(let e=0;e<=s;e++){let t=o+Math.ceil(e/2)*(e%2?1:-1)*.3,s=Math.cos(t),c=Math.sin(t),l=e?n*.5:n,u={x:a.x+s*18,y:a.y+c*18-8};this.balls.push({...u,dx:s,dy:c,left:this.room(u.x,u.y,s,c),charge:l,big:r&&!e,perfect:i&&!e,r:(r&&!e?12:7)+7*l})}return[{type:`launch`,x:a.x+Math.cos(o)*18,y:a.y+Math.sin(o)*18-8}]}explode(e,t=!1){let n=(e.big?70+55*e.charge:38+42*e.charge)*(1+.25*this.has(`blast`))*(e.perfect?1.25:1),r=[{type:`blast`,x:e.x,y:e.y,r:n}];this.globs=this.globs.filter(t=>t.yours||Math.hypot(t.x-e.x,t.y-e.y)>n),this.area(e.x,e.y,n,(e.big?16+44*e.charge:8+24*e.charge)*this.wandPower*(1+.5*this.has(`heat`))*(e.perfect?1.4:1)*(t?.5:1),!0),this.has(`again`)&&!t&&this.later.push({at:this.time+.35,ball:e}),e.charge>=1&&!t&&this.fires.push({x:e.x,y:e.y,r:n*.7,left:2.2*(1+.6*this.has(`ground`))}),this.shove(e.x,e.y,n,22);let i=this.trait(`wand`)===`frost`,a=this.has(`freeze`);if(i||a)for(let t of this.zombies)Math.hypot(t.x-e.x,t.y-e.y)<n+t.r&&(t.slow=3,a&&t.kind!==`king`&&(t.stun=Math.max(t.stun,1.4)));return r}zap(e,t,n,r){let i=[{x:this.me.x,y:this.me.y-8}],a=this.nearest(e,t,n?140:110);if(!a||this.choice||this.over)return{path:[...i,{x:e,y:t}],events:[]};let o=this.zombies.filter(e=>e!==a),s=(n?32:18)*this.wandPower*(1+.5*this.has(`volts`)),c=(n?6:4)+2*this.has(`jump`)+(this.trait(`wand`)===`fork`?3:0),l=a;for(let e=0;l&&e<c;e++){i.push({x:l.x,y:l.y}),this.hurt(l,s*(e?.6:1)*r),l.shock=2.2,l.volt+=r,this.trait(`wand`)===`frost`&&(l.slow=2);let t=l;o.sort((e,n)=>Math.hypot(e.x-t.x,e.y-t.y)-Math.hypot(n.x-t.x,n.y-t.y)),l=o[0]&&Math.hypot(o[0].x-t.x,o[0].y-t.y)<85?o.shift():void 0}let u=[];for(let e of this.zombies)e.volt>=1.1&&(e.volt=0,u.push({type:`burst`,x:e.x,y:e.y,r:50}),this.area(e.x,e.y,50,9*this.wandPower,!0));return{path:i,events:[...u,...this.sweep()]}}beam(e,t,n){let r=(n,r)=>n.x*e+n.y*t>-10&&Math.abs(n.x*-t+n.y*e)<34+r;for(let i of this.zombies)r(i,i.r)&&(this.hurt(i,48*this.wandPower*n),i.kind!==`king`&&(i.x+=e*60*n,i.y+=t*60*n));return this.globs=this.globs.filter(e=>e.yours||!r(e,8)),this.sweep(!1)}choose(e){let t=this.choice?.[e];return t?(this.choice=null,this.skills[t]=this.has(t)+1,t===`heart`&&this.heal(3),this.offerSkill()):[]}offerSkill(){if(!this.pending||this.choice||this.busy)return[];this.pending--;let e=Object.keys(y0).filter(e=>this.has(e)<y0[e].most&&(e!==`heart`||this.hearts<this.maxHearts)),t=[e=>y0[e].of===`blade`,e=>y0[e].of===`fire`||y0[e].of===`bolt`,()=>!0].flatMap(t=>{let n=e.filter(t),r=n[Math.floor(this.random()*n.length)];return r?e.splice(e.indexOf(r),1):[]});return t.length?(this.choice=t,[{type:`choose`}]):[]}heal(e){let t=this.hearts;return this.hearts=Math.min(this.maxHearts,t+e),this.hearts>t}bitten(e){this.over||this.practice||(this.shove(this.me.x,this.me.y,70,46),this.safe>0||(this.safe=2.2,this.trait(`armour`)===`thorns`&&(this.area(this.me.x,this.me.y,95,14*_0**(this.night-1)),e.push({type:`burst`,...this.me,r:95})),this.guard?(this.guard--,e.push({type:`block`})):(this.hearts--,this.combo=0,e.push({type:`bite`}),this.hearts<=0&&this.perk(`wind`)&&!this.revived&&(this.revived=!0,this.hearts=Math.min(3,this.maxHearts),this.safe=3,this.area(this.me.x,this.me.y,170,30*_0**(this.night-1),!0),e.push({type:`revive`},{type:`burst`,...this.me,r:170})),this.hearts<=0&&(this.over=!0,e.push({type:`end`})))))}nearest(e,t,n){let r=null,i=n;for(let n of this.zombies){let a=Math.hypot(n.x-e,n.y-t)-n.r*.5;a<i&&(i=a,r=n)}return r}hurt(e,t,n=!1){e.hp-=t,e.flash=.1,e.wind&&(e.wind.left-=t)<=0&&(e.wind=null,e.stun=Math.max(e.stun,.7),e.hp>0&&this.news.push({type:`broke`,x:e.x,y:e.y})),n&&this.pops.push({x:e.x,y:e.y-e.r,n:Math.round(t),big:t>=18})}area(e,t,n,r,i=!1){for(let a of this.zombies)Math.hypot(a.x-e,a.y-t)<n+a.r&&this.hurt(a,r,i)}shove(e,t,n,r){for(let i of this.zombies){let a=i.x-e,o=i.y-t,s=Math.hypot(a,o)||1;if(s>n+i.r)continue;let c=i.kind===`king`&&s>i.r+16?.15:1;i.x+=a/s*r*c,i.y+=o/s*r*c,i.stun=Math.max(i.stun,.3*c)}}sweep(e=!0,t=0,n=0){let r=this.news.splice(0),i=this.full;for(let i=this.zombies.filter(e=>e.hp<=0);i.length;i=this.zombies.filter(e=>e.hp<=0)){this.zombies=this.zombies.filter(e=>e.hp>0);for(let a of i){if(this.kills++,e&&(this.energy=Math.min(this.beamKills,this.energy+1)),this.combo++,this.comboLeft=3,this.bestCombo=Math.max(this.bestCombo,this.combo),this.combo%10==0&&r.push({type:`combo`,n:this.combo}),this.practice){r.push({type:`kill`,zombie:a,dx:t,dy:n});continue}this.orbs.push({x:a.x,y:a.y,xp:g0[a.kind].xp*this.gear.charm.power*(1+Math.min(50,this.combo)*.01),gold:0,heart:!1,age:0});let i=a.kind===`king`?40:a.kind===`brute`?5:+(this.random()<.28);if(i&&this.orbs.push({x:a.x-9,y:a.y+4,xp:0,gold:Math.round(i*(1+.3*(this.night-1))*(1+.2*this.perk(`greed`))),heart:!1,age:0}),this.hearts<this.maxHearts&&this.random()<(a.kind===`brute`?.3:.035)&&this.orbs.push({x:a.x+8,y:a.y+6,xp:0,gold:0,heart:!0,age:0}),r.push({type:`kill`,zombie:a,dx:t,dy:n}),a.kind===`bloater`&&(r.push({type:`blast`,x:a.x,y:a.y,r:62}),this.area(a.x,a.y,62,15*_0**(this.night-1),!0)),a.kind===`king`){this.queue=[],this.globs=[];for(let e of this.zombies)e.hp=0}}}return this.full&&!i&&r.push({type:`full`}),r}},x0=class{ctx=null;out;noise;unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor(),n=e.createGain();t.threshold.value=-12,t.ratio.value=12,n.gain.value=.7,n.connect(t).connect(e.destination),this.out=n,this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1}resume(){this.ctx&&this.ctx.resume()}env(e,t,n,r){let i=this.ctx.createGain(),a=this.ctx.currentTime+r;return i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(e,a+t),i.gain.exponentialRampToValueAtTime(1e-4,a+n),i.connect(this.out),{g:i,t:a}}tone(e,t,n,r,i,a=0){if(!this.ctx)return;let{g:o,t:s}=this.env(r,.008,i,a),c=this.ctx.createOscillator();c.type=e,c.frequency.setValueAtTime(t,s),c.frequency.exponentialRampToValueAtTime(n,s+i),c.connect(o),c.start(s),c.stop(s+i)}hiss(e,t,n,r,i,a=0,o=.01){if(!this.ctx)return;let{g:s,t:c}=this.env(r,o,i,a),l=this.ctx.createBufferSource(),u=this.ctx.createBiquadFilter();l.buffer=this.noise,l.loop=!0,u.type=e,u.Q.value=1.1,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(n,c+i),l.connect(u).connect(s),l.start(c,Math.random()),l.stop(c+i)}lock(e){let t=[294,392,587][e-1]??587;this.hiss(`bandpass`,2400,900,.5,.07),this.tone(`triangle`,t,t,.5,.5),this.tone(`sine`,t*2.76,t*2.76,.14,.7)}ready(){this.tone(`sawtooth`,70,260,.13,.8),this.hiss(`bandpass`,300,2600,.2,.8,0,.5)}cast(e){if(e===`fire`)this.hiss(`bandpass`,500,1700,.35,.32,0,.2),this.hiss(`lowpass`,380,1500,1,1.3,.28,.3),this.tone(`sine`,110,30,.9,1,.93),this.hiss(`lowpass`,1900,120,.9,1.1,.93);else if(e===`storm`){for(let e=0;e<13;e++)this.hiss(`highpass`,1500+Math.random()*3e3,900,.3+Math.random()*.4,.05+Math.random()*.06,e*.07);this.tone(`sawtooth`,1300,60,.4,.45),this.hiss(`lowpass`,900,60,1,1.7,.3)}else{for(let e of[0,.08,.16,.24])this.hiss(`bandpass`,1300,350,.55,.28,e),this.tone(`sine`,240,90,.3,.16,e);this.hiss(`bandpass`,1100,300,.4,.3,3)}}quick(e){e===`fist`?(this.tone(`sine`,150,45,.7,.2),this.hiss(`lowpass`,900,200,.4,.12)):e===`two`?(this.tone(`square`,900,260,.13,.13),this.hiss(`highpass`,3e3,1500,.2,.08)):e===`horns`?(this.tone(`sawtooth`,320,520,.12,.14),this.tone(`sawtooth`,480,760,.08,.14,.04)):e===`palm`?this.hiss(`bandpass`,400,1600,.6,.25):e===`shaka`?this.tone(`sine`,420,140,.35,.5):(this.tone(`sine`,660,660,.3,.4),this.tone(`sine`,990,990,.18,.5))}punch(){this.hiss(`lowpass`,1400,200,1,.16),this.tone(`sine`,190,42,1,.3)}stuck=0;pierce(e){if(!this.ctx||this.ctx.currentTime-this.stuck<.035)return;this.stuck=this.ctx.currentTime;let t=520*2**(Math.min(7,e)/12);this.tone(`triangle`,t,t*.55,.26,.09),this.hiss(`bandpass`,2600,900,.4,.07)}slash(){this.hiss(`bandpass`,1800,6e3,.6,.17),this.tone(`triangle`,1300,700,.14,.14)}cross(){this.hiss(`bandpass`,1200,7e3,.9,.3),this.tone(`triangle`,900,1500,.25,.3),this.tone(`sine`,130,40,.7,.35)}parry(){this.tone(`triangle`,1400,1900,.3,.2),this.hiss(`highpass`,4e3,6e3,.25,.08)}clinked=0;coin(){!this.ctx||this.ctx.currentTime-this.clinked<.05||(this.clinked=this.ctx.currentTime,this.tone(`triangle`,1320,1320,.16,.12),this.tone(`triangle`,1760,1760,.16,.22,.05))}combo(e){let t=392*2**(Math.min(24,e/5)/12);this.tone(`triangle`,t,t,.3,.3),this.tone(`triangle`,t*1.5,t*1.5,.2,.4,.08)}launch(e){this.hiss(`bandpass`,400,e?1500:2200,e?.9:.6,.35,0,.05),this.tone(`sawtooth`,e?110:170,60,.2,.25)}boomed=0;blast(e){if(!this.ctx||this.ctx.currentTime-this.boomed<.06)return;this.boomed=this.ctx.currentTime;let t=Math.min(1,e/100);this.tone(`sine`,120,32,.9*t,.6),this.hiss(`lowpass`,1900,130,.8*t,.6)}crackled=0;crackle(e){!this.ctx||this.ctx.currentTime-this.crackled<.07||(this.crackled=this.ctx.currentTime,this.hiss(`highpass`,1800+Math.random()*3e3,1400,e?.22:.13,.08),this.tone(`sawtooth`,90+Math.random()*60,70,e?.14:.08,.09))}hummed=0;beam(e,t){if(!(!this.ctx||this.ctx.currentTime-this.hummed<.09)){if(this.hummed=this.ctx.currentTime,t)this.hiss(`lowpass`,1600,900,.5,.16),this.tone(`sawtooth`,70,66,.4,.16),this.tone(`sawtooth`,141,138,.2,.16);else{let t=160+520*e;this.tone(`triangle`,t,t*1.06,.16+.12*e,.14)}}}popped=0;kill(){!this.ctx||this.ctx.currentTime-this.popped<.05||(this.popped=this.ctx.currentTime,this.tone(`triangle`,260+Math.random()*160,90,.28,.12))}chime(){[392,494,587,784].forEach((e,t)=>this.tone(`triangle`,e,e,.3,.45,t*.07))}boss(){this.tone(`sawtooth`,58,41,.6,1.8),this.tone(`sawtooth`,61,43,.5,1.8)}ultimate(e){this.cast(e===`sunfall`?`fire`:`storm`),this.tone(`sine`,70,24,1,1.6,.4)}fizzle(){this.tone(`sawtooth`,230,62,.2,.4),this.hiss(`bandpass`,900,250,.35,.45)}spawn(){this.tone(`triangle`,130,82,.4,.6),this.tone(`triangle`,138,87,.3,.6)}hit(){this.tone(`sine`,120,35,1,.5),this.hiss(`lowpass`,1400,200,.8,.35)}gong(){for(let[e,t]of[[1,.5],[2.1,.24],[2.9,.16],[4.2,.1]])this.tone(`sine`,98*e,97*e,t,2.4)}},S0=typeof self<`u`?self:{};function C0(e,t){e:{for(var n=[`CLOSURE_FLAGS`],r=S0,i=0;i<n.length;i++)if((r=r[n[i]])==null){n=null;break e}n=r}return(e=n&&n[e])??t}function w0(e,t){e=e.split(`.`);for(var n,r=S0;e.length&&(n=e.shift());)e.length||t===void 0?r=r[n]&&r[n]!==Object.prototype[n]?r[n]:r[n]={}:r[n]=t}function T0(){throw Error(`Invalid UTF8`)}function E0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var ev,tv,nv=void 0,rv=typeof TextDecoder<`u`,iv=typeof TextEncoder<`u`;function av(e){if(iv)e=(tv||=new TextEncoder).encode(e);else{let n=0,r=new Uint8Array(3*e.length);for(let i=0;i<e.length;i++){var t=e.charCodeAt(i);if(t<128)r[n++]=t;else{if(t<2048)r[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&i<e.length){let a=e.charCodeAt(++i);if(a>=56320&&a<=57343){t=1024*(t-55296)+a-56320+65536,r[n++]=t>>18|240,r[n++]=t>>12&63|128,r[n++]=t>>6&63|128,r[n++]=63&t|128;continue}i--}t=65533}r[n++]=t>>12|224,r[n++]=t>>6&63|128}r[n++]=63&t|128}}e=n===r.length?r:r.subarray(0,n)}return e}var ov=C0(748402147,!0),sv=C0(0x7182d199,!1);function cv(){var e=S0.navigator;return(e&&=e.userAgent)?e:``}function lv(e){return lv[` `](e),e}lv[` `]=function(){};var uv={},dv=null;function fv(){if(!dv){dv={};var e=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.split(``),t=[`+/=`,`+/`,`-_=`,`-_.`,`-_`];for(let n=0;n<5;n++){let r=e.concat(t[n].split(``));uv[n]=r;for(let e=0;e<r.length;e++){let t=r[e];dv[t]===void 0&&(dv[t]=e)}}}}var pv=typeof Uint8Array<`u`,mv=cv().indexOf(`Trident`)==-1&&cv().indexOf(`MSIE`)==-1&&typeof btoa==`function`,hv=/[-_.]/g,gv={"-":`+`,_:`/`,".":`=`};function _v(e){return gv[e]||``}function vv(e){if(!mv)return function(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):`=.`.indexOf(e[t-1])!=-1&&(n=`=.`.indexOf(e[t-2])==-1?n-1:n-2);var r=new Uint8Array(n),i=0;return function(e,t){function n(t){for(;r<e.length;){let t=e.charAt(r++),n=dv[t];if(n!=null)return n;if(!/^[\s\xa0]*$/.test(t))throw Error(`Unknown base64 encoding at char: `+t)}return t}fv();for(var r=0;;){let e=n(-1),r=n(0),i=n(64),a=n(64);if(a===64&&e===-1)break;t(e<<2|r>>4),i!=64&&(t(r<<4&240|i>>2),a!=64&&t(i<<6&192|a))}}(e,function(e){r[i++]=e}),i===n?r:r.subarray(0,i)}(e);e=hv.test(e)?e.replace(hv,_v):e,e=atob(e);var t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function yv(e){return pv&&e!=null&&e instanceof Uint8Array}var bv={};function xv(e){Tv(bv);var t=e.h;return(t=t==null||yv(t)?t:typeof t==`string`?vv(t):null)==null?t:e.h=t}var Sv,Cv=class{j(){return new Uint8Array(xv(this)||0)}constructor(e,t){if(Tv(t),this.h=e,e!=null&&e.length===0)throw Error(`ByteString should be constructed with non-empty values`)}};function wv(){return Sv||=new Cv(null,bv)}function Tv(e){if(e!==bv)throw Error(`illegal external caller`)}function Ev(e,t){e.__closure__error__context__984382||={},e.__closure__error__context__984382.severity=t}var ey=void 0;function ty(e){return Ev(e=Error(e),`warning`),e}function ny(e,t){if(e!=null){var n=ey??={},r=n[e]||0;r>=t||(n[e]=r+1,Ev(e=Error(),`incident`),function(e){S0.setTimeout(()=>{throw e},0)}(e))}}function ry(){return typeof BigInt==`function`}var iy=typeof Symbol==`function`&&typeof Symbol()==`symbol`;function ay(e,t,n=!1){return typeof Symbol==`function`&&typeof Symbol()==`symbol`?n&&Symbol.for&&e?Symbol.for(e):e==null?Symbol():Symbol(e):t}var oy,sy=ay(`jas`,void 0,!0),cy=ay(void 0,`0di`),ly=ay(void 0,`1oa`),uy=ay(void 0,Symbol()),dy=ay(void 0,`0ub`),fy=ay(void 0,`0ubs`),py=ay(void 0,`0ubsb`),my=ay(void 0,`0actk`),hy=ay(`m_m`,`Oa`,!0),gy={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},_y=Object.defineProperties,B=iy?sy:`Fa`,vy=[];function yy(e,t){iy||B in e||_y(e,gy),e[B]|=t}function by(e,t){iy||B in e||_y(e,gy),e[B]=t}function xy(e){return yy(e,34),e}function Sy(e){return yy(e,8192),e}function Cy(e,t){return 2&t&&(e|=2),1|e}by(vy,7),oy=Object.freeze(vy);var wy={};function Ty(e){return e!=null&&e[hy]===wy}function Ey(e,t){return t===void 0?e.j!==e2&&!!(2&e.B[B]):!!(2&t)&&e.j!==e2}var e2={};function t2(e,t){if(e!=null){if(typeof e==`string`)e=e?new Cv(e,bv):wv();else if(!(e instanceof Cv)){if(yv(e))e=e.length?new Cv(new Uint8Array(e),bv):wv();else{if(!t)throw Error();e=void 0}}}return e}var n2=class{constructor(e,t,n){this.h=e,this.j=t,this.i=n}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function r2(e,t,n){var r,i=128&t?0:-1,a=e.length;(r=!!a)&&(r=(r=e[a-1])!=null&&typeof r==`object`&&r.constructor===Object);var o=a+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[a-1];for(let t in e)!isNaN(t)&&n(+t,e[t])}}Object.freeze({});var i2={};function a2(e){return 128&e?i2:void 0}function o2(e){return e.Na=!0,e}var s2=o2(e=>typeof e==`number`),c2=o2(e=>typeof e==`string`),l2=o2(e=>typeof e==`boolean`),u2=typeof S0.BigInt==`function`&&typeof S0.BigInt(0)==`bigint`;function d2(e){var t=e;if(c2(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(s2(t)&&!Number.isSafeInteger(t))throw Error(String(t));return u2?BigInt(e):e=l2(e)?e?`1`:`0`:c2(e)?e.trim()||`0`:String(e)}var f2=o2(e=>u2?e>=m2&&e<=g2:e[0]===`-`?_2(e,p2):_2(e,h2)),p2=(-(2**53-1)).toString(),m2=u2?BigInt(-(2**53-1)):void 0,h2=(2**53-1).toString(),g2=u2?BigInt(2**53-1):void 0;function _2(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(r>i)return!1;if(r<i)return!0}}var v2,y2=typeof Uint8Array.prototype.slice==`function`;function b2(e,t,n){var r=e<0;r&&(e=0-e);var i=e>>>0;return e=(e-i)/4294967296>>>0,r?r4(i,e,t,n):t.call(n,i,e)}function x2(e){var t=v2||=new DataView(new ArrayBuffer(8));return t.setFloat32(0,+e,!0),t.getUint32(0,!0)}function S2(e,t){var n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:E2(e,t)}function C2(e,t){return d2(ry()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):E2(e,t))}function w2(e,t){var n=0x80000000&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=S2(e,t))==`number`?n?-e:e:n?`-`+e:e}function T2(e,t){return ry()?d2(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):d2(t4(e,t))}function E2(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=``+(4294967296*t+e);else ry()?n=``+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(0xffffff&e)+6777216*(n=0xffffff&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+e4(n)+e4(e));return n}function e4(e){return e=String(e),`0000000`.slice(e.length)+e}function t4(e,t){return 0x80000000&t?ry()?``+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0)):`-`+r4(e,t,E2):E2(e,t)}function n4(e,t,n){if(e.length<16)return b2(Number(e),t,n);if(ry())return e=BigInt(e),t.call(n,Number(e&BigInt(0xffffffff))>>>0,Number(e>>BigInt(32)&BigInt(0xffffffff)));var r=+(e[0]===`-`),i=0,a=0,o=e.length;for(let t=0+r,n=(o-r)%6+r;n<=o;t=n,n+=6)a*=1e6,(i=1e6*i+Number(e.slice(t,n)))>=4294967296&&(a+=Math.trunc(i/4294967296),i>>>=0),a>>>=0;return r?r4(i,a,t,n):t.call(n,i,a)}function r4(e,t,n,r){return t=~t,e?e=1+~e:t+=1,n.call(r,e>>>0,t>>>0)}function i4(e){return Array.prototype.slice.call(e)}function a4(e){return function(e,t=`unexpected value ${e}!`){throw Error(t)}(e,`Unknown format requested type for int64`)}var o4=typeof BigInt==`function`?BigInt.asIntN:void 0,s4=typeof BigInt==`function`?BigInt.asUintN:void 0,c4=Number.isSafeInteger,l4=Number.isFinite,u4=Math.trunc,d4=d2(0);function f4(e){if(typeof e!=`number`)throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function p4(e){return e==null||typeof e==`number`?e:e===`NaN`||e===`Infinity`||e===`-Infinity`?Number(e):void 0}function m4(e){if(e!=null&&typeof e!=`boolean`){var t=typeof e;throw Error(`Expected boolean but got ${t==`object`?e?Array.isArray(e)?`array`:t:`null`:t}: ${e}`)}return e}var h4=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function g4(e){switch(typeof e){case`bigint`:return!0;case`number`:return l4(e);case`string`:return h4.test(e);default:return!1}}function _4(e){if(e!=null){if(!l4(e))throw ty(`enum`);e|=0}return e}function v4(e){if(e==null)return e;if(typeof e==`string`&&e)e=+e;else if(typeof e!=`number`)return;return l4(e)?0|e:void 0}function y4(e){if(e==null)return e;if(typeof e==`string`&&e)e=+e;else if(typeof e!=`number`)return;return l4(e)?e>>>0:void 0}function b4(e,t){if(t??=1024,!g4(e))throw ty(`int64`);var n=typeof e;switch(t){case 512:switch(n){case`string`:return t3(e);case`bigint`:return String(o4(64,e));default:return E4(e)}case 1024:switch(n){case`string`:return n3(e);case`bigint`:return d2(o4(64,e));default:return d2(c4(e)?e:E4(e))}case 0:switch(n){case`string`:return t3(e);case`bigint`:return d2(o4(64,e));default:return w4(e)}default:return a4(t)}}function x4(e){return e==null?e:b4(e)}function S4(e){if(e[0]===`-`)return!1;var t=e.length;return t<20||t===20&&e<=`18446744073709551615`}function C4(e){var t=e.length;return e[0]===`-`?t<20||t===20&&e<=`-9223372036854775808`:t<19||t===19&&e<=`9223372036854775807`}function w4(e){return e=u4(e),c4(e)?e:b2(e,w2)}function T4(e){return(e=u4(e))>=0&&c4(e)?e:b2(e,S2)}function E4(e){return e=u4(e),c4(e)?String(e):b2(e,t4)}function e3(e){return(e=u4(e))>=0&&c4(e)?String(e):b2(e,E2)}function t3(e){var t=u4(Number(e));return c4(t)?String(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),C4(e)?e:n4(e,t4))}function n3(e){var t=u4(Number(e));return c4(t)?d2(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),ry()?d2(o4(64,BigInt(e))):d2(C4(e)?e:n4(e,t4)))}function r3(e){var t=u4(Number(e));return c4(t)&&t>=0?String(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),S4(e)?e:n4(e,E2))}function i3(e){var t=typeof e;return e==null?e:t===`bigint`?d2(o4(64,e)):g4(e)?t===`string`?n3(e):d2(c4(e)?e:E4(e)):void 0}function a3(e){if(e==null)return e;var t=typeof e;if(t===`bigint`)return d2(o4(64,e));if(g4(e)){if(t===`string`)return t3(e);if(t===`number`)return w4(e)}}function o3(e){if(e==null||typeof e==`string`||e instanceof Cv)return e}function s3(e){if(typeof e!=`string`)throw Error();return e}function c3(e){if(e!=null&&typeof e!=`string`)throw Error();return e}function l3(e){return e==null||typeof e==`string`?e:void 0}function u3(e,t,n,r){return Ty(e)?e:Array.isArray(e)?((r=(n=0|e[B])|32&r|2&r)!==n&&by(e,r),new t(e)):(n?2&r?((e=t[cy])||(xy((e=new t).B),e=t[cy]=e),t=e):t=new t:t=void 0,t)}function d3(e,t,n){return t?b4(e,1024):i3(e)??(n?d4:void 0)}var f3={},p3=function(){try{return lv(new class extends Map{constructor(){super()}}),!1}catch{return!0}}(),m3=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,t){return this.h.set(e,t),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,t){return this.h.forEach(e,t)}[Symbol.iterator](){return this.entries()}},h3=p3?(Object.setPrototypeOf(m3.prototype,Map.prototype),Object.defineProperties(m3.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),m3):class extends Map{constructor(){super()}};function g3(e){return e}function _3(e){if(2&e.N)throw Error(`Cannot mutate an immutable Map`)}var v3,y3=class extends h3{constructor(e,t,n=g3,r=g3){super(),this.N=0|e[B],this.P=t,this.aa=n,this.pa=this.P?b3:r;for(let i=0;i<e.length;i++){let a=e[i],o=n(a[0],!1,!0),s=a[1];t?s===void 0&&(s=null):s=r(a[1],!1,!0,void 0,void 0,this.N),super.set(o,s)}}da(e){return Sy(Array.from(super.entries(),e))}clear(){_3(this),super.clear()}delete(e){return _3(this),super.delete(this.aa(e,!0,!1))}entries(){if(this.P){var e=super.keys();e=new n2(e,x3,this)}else e=super.entries();return e}values(){if(this.P){var e=super.keys();e=new n2(e,y3.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.P?super.forEach((n,r,i)=>{e.call(t,i.get(r),r,i)}):super.forEach(e,t)}set(e,t){return _3(this),(e=this.aa(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.pa(t,!0,!0,this.P,!1,this.N))}Ka(e){var t=this.aa(e[0],!1,!0);e=e[1],e=this.P?e===void 0?null:e:this.pa(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.aa(e,!1,!1))}get(e){e=this.aa(e,!1,!1);var t=super.get(e);if(t!==void 0){var n=this.P;return n?((n=this.pa(t,!1,!0,n,this.Da,this.N))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function b3(e,t,n,r,i,a){return e=u3(e,r,n,a),i&&(e=m6(e)),e}function x3(e){return[e,this.get(e)]}function S3(){return v3||=new y3(xy([]),void 0,void 0,void 0,f3)}function C3(e){return uy?e[uy]:void 0}function w3(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}y3.prototype.toJSON=void 0;var T3,E3,e6=class{};function t6(e,t){t<100||ny(fy,1)}function n6(e,t,n,r){var i=r!==void 0;r=!!r;var a,o=uy;!i&&iy&&o&&(a=e[o])&&w3(a,t6),o=[];var s=e.length;a=0xffffffff;var c=!1,l=!!(64&t),u=l?128&t?0:-1:void 0;if(!(1&t)){var d=s&&e[s-1];typeof d==`object`&&d&&d.constructor===Object?a=--s:d=void 0,!l||128&t||i||(c=!0,a=function(e){return e}(a-u,u,e,d,void 0)+u)}t=void 0;for(var f=0;f<s;f++){let i=e[f];if(i!=null&&(i=n(i,r))!=null){if(l&&f>=a){let e=f-u;(t??={})[e]=i}else o[f]=i}}if(d)for(let e in d){if((s=d[e])==null||(s=n(s,r))==null)continue;let i;f=+e,l&&!Number.isNaN(f)&&(i=f+u)<a?o[i]=s:(t??={})[e]=s}return t&&(c?o.push(t):o[a]=t),i&&(n=uy)&&(e=C3(e))&&e instanceof e6&&(o[n]=function(e){var t=new e6;return w3(e,(e,n,r)=>{t[n]=i4(r)}),t.h=e.h,t}(e)),o}function r6(e){return e[0]=i6(e[0]),e[1]=i6(e[1]),e}function i6(e){switch(typeof e){case`number`:return Number.isFinite(e)?e:``+e;case`bigint`:return f2(e)?Number(e):``+e;case`boolean`:return+!!e;case`object`:if(Array.isArray(e)){var t=0|e[B];return e.length===0&&1&t?void 0:n6(e,t,i6)}if(Ty(e))return a6(e);if(e instanceof Cv){if((t=e.h)==null)e=``;else if(typeof t==`string`)e=t;else{if(mv){for(var n=``,r=0,i=t.length-10240;r<i;)n+=String.fromCharCode.apply(null,t.subarray(r,r+=10240));n+=String.fromCharCode.apply(null,r?t.subarray(r):t),t=btoa(n)}else{n===void 0&&(n=0),fv(),n=uv[n],r=Array(Math.floor(t.length/3)),i=n[64]||``;let e=0,l=0;for(;e<t.length-2;e+=3){var a=t[e],o=t[e+1],s=t[e+2],c=n[a>>2];a=n[(3&a)<<4|o>>4],o=n[(15&o)<<2|s>>6],s=n[63&s],r[l++]=c+a+o+s}switch(c=0,s=i,t.length-e){case 2:s=n[(15&(c=t[e+1]))<<2]||i;case 1:t=t[e],r[l]=n[t>>2]+n[(3&t)<<4|c>>4]+s+i}t=r.join(``)}e=e.h=t}return e}return e instanceof y3?e=e.size===0?void 0:e.da(r6):void 0}return e}function a6(e){return n6(e=e.B,0|e[B],i6)}function o6(e,t){return s6(e,t[0],t[1])}function s6(e,t,n,r=0){if(e==null){var i=32;n?(e=[n],i|=128):e=[],t&&(i=-0xffc001&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error(`narr`);if(i=0|e[B],ov&&1&i)throw Error(`rfarr`);if(2048&i&&!(2&i)&&function(){if(ov)throw Error(`carr`);ny(my,5)}(),256&i)throw Error(`farr`);if(64&i)return(i|r)!==i&&by(e,i|r),e;if(n&&(i|=128,n!==e[0]))throw Error(`mid`);e:{i|=64;var a=(n=e).length;if(a){var o=a-1;let e=n[o];if(typeof e==`object`&&e&&e.constructor===Object){if((o-=t=128&i?0:-1)>=1024)throw Error(`pvtlmt`);for(var s in e)(a=+s)<o&&(n[a+t]=e[s],delete e[s]);i=-0xffc001&i|(1023&o)<<14;break e}}if(t){if((s=Math.max(t,a-(128&i?0:-1)))>1024)throw Error(`spvt`);i=-0xffc001&i|(1023&s)<<14}}}return by(e,64|i|r),e}function c6(e,t){if(typeof e!=`object`)return e;if(Array.isArray(e)){var n=0|e[B];return e.length===0&&1&n?void 0:l6(e,n,t)}if(Ty(e))return d6(e);if(e instanceof y3){if(2&(t=e.N))return e;if(!e.size)return;if(n=xy(e.da()),e.P)for(e=0;e<n.length;e++){let r=n[e],i=r[1];i=typeof i!=`object`||!i?void 0:Ty(i)?d6(i):Array.isArray(i)?l6(i,0|i[B],!!(32&t)):void 0,r[1]=i}return n}return e instanceof Cv?e:void 0}function l6(e,t,n){return 2&t||(!n||4096&t||16&t?e=p6(e,t,!1,n&&!(16&t)):(yy(e,34),4&t&&Object.freeze(e))),e}function u6(e,t,n){return e=new e.constructor(t),n&&(e.j=e2),e.o=e2,e}function d6(e){var t=e.B,n=0|t[B];return Ey(e,n)?e:v6(e,t,n)?u6(e,t):p6(t,n)}function f6(e){var t=e.B,n=0|t[B];return v6(e,t,n)?u6(e,t,!0):new e.constructor(p6(t,n,!1))}function p6(e,t,n,r){return r??=!!(34&t),e=n6(e,t,c6,r),r=32,n&&(r|=2),by(e,t=0xffe0c1&t|r),e}function m6(e){var t=e.B,n=0|t[B];return Ey(e,n)?v6(e,t,n)?u6(e,t,!0):new e.constructor(p6(t,n,!1)):e}function h6(e){if(e.j!==e2)return!1;var t=e.B;return yy(t=p6(t,0|t[B]),2048),e.B=t,e.j=void 0,e.o=void 0,!0}function g6(e){if(!h6(e)&&Ey(e,0|e.B[B]))throw Error()}function _6(e,t){t===void 0&&(t=0|e[B]),32&t&&!(4096&t)&&by(e,4096|t)}function v6(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(by(t,2|n),e.j=e2,!0)}var y6=d2(0),b6={};function x6(e,t,n,r){if((t=S6(e.B,t,void 0,r))!==null||n&&e.o!==e2)return t}function S6(e,t,n,r){if(t===-1)return null;var i=t+(n?0:-1),a=e.length-1;if(!(a<1+(n?0:-1))){if(i>=a){var o=e[a];if(typeof o==`object`&&o&&o.constructor===Object){n=o[t];var s=!0}else{if(i!==a)return;n=o}}else n=e[i];if(r&&n!=null){if((r=r(n))==null)return r;if(!Object.is(r,n))return s?o[t]=r:e[i]=r,r}return n}}function V(e,t,n,r){g6(e);var i=e.B;return C6(i,0|i[B],t,n,r),e}function C6(e,t,n,r,i){var a=n+(i?0:-1),o=e.length-1;if(o>=1+(i?0:-1)&&a>=o){let i=e[o];if(typeof i==`object`&&i&&i.constructor===Object)return i[n]=r,t}return a<=o?e[a]=r:r!==void 0&&(n>=(o=(t??=0|e[B])>>14&1023||536870912)?r!=null&&(e[o+(i?0:-1)]={[n]:r}):e[a]=r),t}function w6(e,t){return Ty(e=S6(e.B,t))||Array.isArray(e)}function T6(e,t,n){return w6(e,t=sb(e,n)===t?t:-1)}function E6(e,t,n,r,i){var a=e.B,o=0|a[B];r=r&&r!==4?r!==1&&(e?Ey(e,o):2&o)?1:r:4,i=!!i||r===3,r===2&&h6(e)&&(o=0|(a=e.B)[B]);var s=(e=tb(a,t))===oy?7:0|e[B],c=Cy(s,o),l=!(4&c);if(l){let t=0,r=0;for(;t<e.length;t++){let i=n(e[t]);i!=null&&(e[r++]=i)}r<t&&(e.length=r),n=-513&c|4,c=n&=-1025,c&=-4097}return c!==s&&(by(e,c),2&c&&Object.freeze(e)),eb(e,c,a,o,t,r,l,i)}function eb(e,t,n,r,i,a,o,s){var c=t,l=nb(t);return l&&a===2&&(e=i4(e),c=0,t=vb(t,r),r=C6(n,r,i,e),l=!1),l||(a===1||a===4&&(2&t||!(16&t)&&32&r)?((t|=!e.length||o&&!(4096&t)||32&r&&!(4096&t||16&t)?2:256)!==c&&by(e,t),Object.freeze(e)):(s||(t|=16),t!==c&&by(e,t))),2&t||!(4096&t||16&t)||_6(n,r),e}function tb(e,t,n){return e=S6(e,t,n),Array.isArray(e)?e:oy}function nb(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function rb(e){return t2(e,!0)}function ib(e){e=i4(e);for(let t=0;t<e.length;t++){let n=e[t]=i4(e[t]);Array.isArray(n[1])&&(n[1]=xy(n[1]))}return Sy(e)}function ab(e,t,n,r){g6(e),C6(e=e.B,0|e[B],t,(r===`0`?Number(n)===0:n===r)?void 0:n)}function ob(e,t,n){if(2&t)throw Error();var r=a2(t),i=tb(e,n,r),a=i===oy?7:0|i[B],o=Cy(a,t);return(2&o||nb(o)||16&o)&&(o===a||nb(o)||by(i,o),i=i4(i),a=0,o=vb(o,t),C6(e,t,n,i,r)),(o&=-1549)!==a&&by(i,o),i}function sb(e,t){return ub(cb(e=e.B),e,void 0,t)}function cb(e){if(iy)return e[ly]??(e[ly]=new Map);if(ly in e)return e[ly];var t=new Map;return Object.defineProperty(e,ly,{value:t}),t}function lb(e,t,n,r,i){var a=cb(e),o=ub(a,e,t,n,i);return o!==r&&(o&&(t=C6(e,t,o,void 0,i)),a.set(n,r)),t}function ub(e,t,n,r,i){var a=e.get(r);if(a!=null)return a;a=0;for(let e=0;e<r.length;e++){let o=r[e];S6(t,o,i)!=null&&(a!==0&&(n=C6(t,n,a,void 0,i)),a=o)}return e.set(r,a),a}function db(e,t,n){var r=0|e[B],i=a2(r),a=S6(e,n,i);if(Ty(a)){if(!Ey(a))return h6(a),a.B;var o=a.B}else Array.isArray(a)&&(o=a,2&r&&xy(o));if(o){let e=0|o[B];2&e&&(o=p6(o,e))}return(o=o6(o,t))!==a&&C6(e,r,n,o,i),o}function fb(e,t,n,r){var i=e.B,a=0|i[B];if((t=function(e,t,n,r,i){var a=!1;if((r=function(e,t,n,r){return S6(e,t,n,r)}(e,r,i,e=>{var r=u3(e,n,!1,t);return a=r!==e&&r!=null,r}))!=null)return a&&!Ey(r)&&_6(e,t),r}(i,a,t,n,r))==null)return t;if(!Ey(e,a=0|i[B])){let o=m6(t);o!==t&&(h6(e)&&(a=0|(i=e.B)[B]),_6(i,a=C6(i,a,n,t=o,r)))}return t}function pb(e,t,n,r,i,a,o,s){a=a&&a!==4?a!==1&&(e?Ey(e,n):2&n)?1:a:4,o=!!o||a===3;var c=!!s&&!(e?Ey(e,n):2&n);(a===2||c)&&e&&h6(e)&&(n=0|(t=e.B)[B]);var l=(e=tb(t,i))===oy?7:0|e[B],u=Cy(l,n);if(s=!(4&u)){var d=e,f=n;let t=!!(2&u);t&&(f|=2);let i=!t,a=!0,o=0,s=0;for(;o<d.length;o++){let e=u3(d[o],r,!1,f);if(e instanceof r){if(!t){let t=Ey(e);i&&=!t,a&&=t}d[s++]=e}}s<o&&(d.length=s),u|=4,u=a?-4097&u:4096|u,u=i?8|u:-9&u}if(u!==l&&(by(e,u),2&u&&Object.freeze(e)),c&&!(8&u||!e.length&&(a===1||a===4&&(2&u||!(16&u)&&32&n)))){for(nb(u)&&(e=i4(e),u=vb(u,n),n=C6(t,n,i,e)),r=e,c=u,l=0;l<r.length;l++)(d=r[l])!==(u=m6(d))&&(r[l]=u);c|=8,by(e,u=c=r.length?4096|c:-4097&c)}return eb(e,u,t,n,i,a,s,o)}function mb(e,t,n){var r=e.B;return pb(e,r,0|r[B],t,n,void 0,!1,!0)}function hb(e){return e??=void 0}function H(e,t,n,r,i){return V(e,n,r=hb(r),i),r&&!Ey(r)&&_6(e.B),e}function gb(e,t,n,r){e:{var i=r=hb(r);g6(e);let a=e.B,o=0|a[B];if(i==null){let e=cb(a);if(ub(e,a,o,n)!==t)break e;e.set(n,0)}else o=lb(a,o,n,t);C6(a,o,t,i)}return r&&!Ey(r)&&_6(e.B),e}function _b(e,t,n){g6(e);var r=e.B,i=0|r[B];if(n==null)C6(r,i,t);else{var a=n===oy?7:0|n[B],o=a,s=nb(a),c=s||Object.isFrozen(n),l=!0,u=!0;for(let e=0;e<n.length;e++){var d=n[e];s||(d=Ey(d),l&&=!d,u&&=d)}s||(a=l?13:5,a=u?-4097&a:4096|a),c&&a===o||(n=i4(n),o=0,a=vb(a,i)),a!==o&&by(n,a),i=C6(r,i,t,n),2&a||!(4096&a||16&a)||_6(r,i)}return e}function vb(e,t){return-273&(2&t?2|e:-3&e)}function yb(e,t,n,r){g6(e);var i=e.B;e=pb(e,i,0|i[B],n,t,2,!0),r??=new n,e.push(r),t=n=e===oy?7:0|e[B],(r=Ey(r))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&by(e,n),r||_6(i)}function bb(e,t,n){return v4(x6(e,t,n))}function xb(e,t){return x6(e,t,void 0,p4)??0}function Sb(e,t,n,r){return fb(e,t,n=sb(e,r)===n?n:-1,void 0)}function Cb(e,t,n){if(n!=null){if(typeof n!=`number`||!l4(n))throw ty(`int32`);n|=0}V(e,t,n)}function wb(e,t,n){return V(e,t,n==null?n:function(e){if(n??=1024,!g4(e))throw ty(`uint64`);var t=typeof e;switch(n){case 512:switch(t){case`string`:return r3(e);case`bigint`:return String(s4(64,e));default:return e3(e)}case 1024:switch(t){case`string`:var n=u4(Number(e));return c4(n)&&n>=0?e=d2(n):((n=e.indexOf(`.`))!==-1&&(e=e.substring(0,n)),e=ry()?d2(s4(64,BigInt(e))):d2(S4(e)?e:n4(e,E2))),e;case`bigint`:return d2(s4(64,e));default:return d2(e>=0&&c4(e)?e:e3(e))}case 0:switch(t){case`string`:return r3(e);case`bigint`:return d2(s4(64,e));default:return T4(e)}default:return a4(n)}}(n))}function U(e,t,n){V(e,t,n==null?n:f4(n))}function Tb(e,t,n){ab(e,t,c3(n),``)}function Eb(e,t,n){{g6(e);let o=e.B,s=0|o[B];if(n==null)C6(o,s,t);else{var r=e=n===oy?7:0|n[B],i=nb(e),a=i||Object.isFrozen(n);for(i||(e=0),a||=(n=i4(n),r=0,e=vb(e,s),!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,i=0;i<n.length;i++){let t=n[i],o=s3(t);Object.is(t,o)||(a&&=(n=i4(n),r=0,e=vb(e,s),!1),n[i]=o)}e!==r&&(a&&(n=i4(n),e=vb(e,s)),by(n,e)),C6(o,s,t,n)}}}function e8(e,t,n){g6(e),E6(e,t,l3,2,!0).push(s3(n))}var t8=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.h=t}};function n8(e,t){if(typeof e==`string`)return new t8(vv(e),t);if(Array.isArray(e))return new t8(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new t8(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new t8(e,!1);if(e.constructor===Cv)return t=xv(e)||new Uint8Array,new t8(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new t8(e,!1);throw Error()}function r8(e,t){var n=0,r=0,i=0,a=e.j,o=e.h;do{var s=a[o++];n|=(127&s)<<i,i+=7}while(i<32&&128&s);if(i>32)for(r|=(127&s)>>4,i=3;i<32&&128&s;i+=7)r|=(127&(s=a[o++]))<<i;if(f8(e,o),!(128&s))return t(n>>>0,r>>>0);throw Error()}function i8(e){for(var t=0,n=e.h,r=n+10,i=e.j;n<r;){let r=i[n++];if(t|=r,!(128&r))return f8(e,n),!!(127&t)}throw Error()}function a8(e){return o8(e,!1)}function o8(e,t){var n=e.j,r=e.h,i=n[r++],a=127&i;if(128&i&&(a|=(127&(i=n[r++]))<<7,128&i&&(a|=(127&(i=n[r++]))<<14,128&i&&(a|=(127&(i=n[r++]))<<21,128&i)))){if(a|=(i=n[r++])<<28,t){if(240&i)throw Error()}else if(128&i&&128&n[r++]&&128&n[r++]&&128&n[r++]&&128&n[r++]&&128&n[r++])throw Error()}return f8(e,r),a}function s8(e){return a8(e)>>>0}function c8(e){return r8(e,T2)}function l8(e){var t=e.j,n=e.h,r=t[n+0],i=t[n+1],a=t[n+2];return t=t[n+3],f8(e,e.h+4),(r|i<<8|a<<16|t<<24)>>>0}function u8(e){var t=l8(e);e=2*(t>>31)+1;var n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?1401298464324817e-60*e*t:e*2**(n-150)*(t+8388608)}function d8(e){return a8(e)}function f8(e,t){if(e.h=t,t>e.i)throw Error()}function p8(e,t){if(t<0)throw Error();var n=e.h;if((t=n+t)>e.i)throw Error();return e.h=t,n}function m8(e,t){if(t==0)return wv();var n=p8(e,t);return e.fa&&e.v?n=e.j.subarray(n,n+t):(e=e.j,n=n===(t=n+t)?new Uint8Array:y2?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?wv():new Cv(n,bv)}var h8=class{constructor(e,t,n,r){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(e,t,n,r)}init(e,t,n,{fa:r=!1,oa:i=!1}={}){this.fa=r,this.oa=i,e&&(e=n8(e,this.oa),this.j=e.buffer,this.v=e.h,this.o=t||0,this.i=n===void 0?this.j.length:this.o+n,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},g8=[],_8=0;function v8(e,t,n,r){if(tx.length){let i=tx.pop();return i.C(r),i.h.init(e,t,n,r),i}return new ex(e,t,n,r)}function y8(e){e.h.clear(),e.i=-1,e.j=-1,tx.length<100&&tx.push(e)}function b8(e){var t=e.h;if(t.h==t.i)return!1;e.o=e.h.h;var n=sv?o8(e.h,!0)>>>0:s8(e.h);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.i=t,e.j=n,!0}function x8(e){try{switch(e.j){case 0:e.j==0?i8(e.h):x8(e);break;case 1:var t=e.h;f8(t,t.h+8);break;case 2:if(e.j!=2)x8(e);else{var n=s8(e.h),r=e.h;f8(r,r.h+n)}break;case 5:var i=e.h;f8(i,i.h+4);break;case 3:S8();let a=e.i;try{for(;;){if(!b8(e))throw Error();if(e.j==4){if(e.i!=a)throw Error();break}x8(e)}}catch(e){throw e instanceof RangeError?SyntaxError():e}finally{_8>0&&_8--}break;default:throw Error()}}catch(e){throw e instanceof RangeError?SyntaxError():e}}function S8(){if(_8>=100)throw SyntaxError();_8++}function C8(e,t,n){var r=e.h.i,i=s8(e.h),a=(i=e.h.h+i)-r;if(a<=0&&(e.h.i=i,n(t,e,void 0,void 0,void 0),a=i-e.h.h),a)throw Error();return e.h.h=i,e.h.i=r,t}function w8(e){var t=s8(e.h),n=p8(e=e.h,t);if(e=e.j,rv){var r,i=e;(r=ev)||(r=ev=new TextDecoder(`utf-8`,{fatal:!0})),t=n+t,i=n===0&&t===i.length?i:i.subarray(n,t);try{var a=r.decode(i)}catch(e){if(nv===void 0){try{r.decode(new Uint8Array([128]))}catch{}try{r.decode(new Uint8Array([97])),nv=!0}catch{nv=!1}}throw!nv&&(ev=void 0),e}}else{t=(a=n)+t,n=[];let s,c=null;for(;a<t;){var o=e[a++];o<128?n.push(o):o<224?a>=t?T0():(s=e[a++],o<194||(192&s)!=128?(a--,T0()):n.push((31&o)<<6|63&s)):o<240?a>=t-1?T0():(s=e[a++],(192&s)!=128||o===224&&s<160||o===237&&s>=160||(192&(r=e[a++]))!=128?(a--,T0()):n.push((15&o)<<12|(63&s)<<6|63&r)):o<=244?a>=t-2?T0():(s=e[a++],(192&s)!=128||s-144+(o<<28)>>30||(192&(r=e[a++]))!=128||(192&(i=e[a++]))!=128?(a--,T0()):(o=(7&o)<<18|(63&s)<<12|(63&r)<<6|63&i,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):T0(),n.length>=8192&&(c=E0(c,n),n.length=0)}a=E0(c,n)}return a}function T8(e){var t=s8(e.h);return m8(e.h,t)}function E8(e,t,n){var r=s8(e.h);for(r=e.h.h+r;e.h.h<r;)n.push(t(e.h))}var ex=class{constructor(e,t,n,r){if(g8.length){let i=g8.pop();i.init(e,t,n,r),e=i}else e=new h8(e,t,n,r);this.h=e,this.o=this.h.h,this.j=this.i=-1,this.C(r)}C({ua:e=!1}={}){this.ua=e}},tx=[];function nx(e,t){return new ox(e,t)}function rx(e,t){return new gx(e,t)}function ix(e){return new ox(0|e,Math.floor(e/4294967296))}var ax,ox=class{constructor(e,t){this.j=e>>>0,this.h=t>>>0}};function sx(e){return new gx(0|e,Math.floor(e/4294967296))}var cx,lx,ux,dx,fx,px,mx,hx,gx=class{constructor(e,t){this.j=e>>>0,this.h=t>>>0}};function _x(e,t,n){return typeof BigInt64Array<`u`?(mx||(mx=new BigInt64Array(1),hx=new Uint32Array(mx.buffer),mx[0]=BigInt(1),px=hx[0]===1),mx[0]=e,new t(hx[e=+!px],hx[1-e])):(fx||=(lx=BigInt(-(2**53-1)),ux=BigInt(2**53-1),dx=BigInt(0xffffffff),BigInt(32)),e>=lx&&e<=ux?n(Number(e)):(e=BigInt.asUintN(64,e),new t(Number(e&dx),Number(e>>fx))))}function vx(e,t,n){for(;n>0||t>127;)e.h.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.h.push(t)}function yx(e,t){e.h.push(t>>>0&255),e.h.push(t>>>8&255),e.h.push(t>>>16&255),e.h.push(t>>>24&255)}function bx(e,t){for(;t>127;)e.h.push(127&t|128),t>>>=7;e.h.push(t)}function xx(e,t){if(t>=0)bx(e,t);else{for(let n=0;n<9;n++)e.h.push(127&t|128),t>>=7;e.h.push(1)}}var Sx=class{constructor(){this.h=[]}length(){return this.h.length}end(){var e=this.h;return this.h=[],e}};function Cx(e,t){vx(this,e,t)}function wx(e,t){var n=t>>31;vx(this,(e<<1^n)>>>0,t=((t<<1|e>>>31)^n)>>>0)}function Tx(e,t){t.length!==0&&(e.i.push(t),e.j+=t.length)}function Ex(e,t,n){bx(e.h,8*t+n)}function e5(e,t){return Ex(e,t,2),t=e.h.end(),Tx(e,t),t.push(e.j),t}function t5(e,t){var n=t.pop();for(n=e.j+e.h.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.j++;t.push(n),e.j++}function n5(e,t,n){if(n!=null)switch(Ex(e,t,0),typeof n){case`number`:b2(n,Cx,e.h);break;case`bigint`:t=_x(n,gx,sx),vx(e.h,t.j,t.h);break;default:t=n?/^-?\d+$/.test(n)?n4(n,rx):null:cx||=new gx(0,0),vx(e.h,t.j,t.h)}}function r5(e,t,n){Ex(e,t,2),bx(e.h,n.length),Tx(e,e.h.end()),Tx(e,n)}function i5(e,t,n,r){n!=null&&(t=e5(e,t),r(n,e),t5(e,t))}var a5=class{constructor(){this.i=[],this.j=0,this.h=new Sx}};function o5(){var e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var s5=o5(),c5=o5(),l5=o5(),u5=o5(),d5=o5(),f5=o5(),p5=o5(),m5=o5(),h5=o5(),g5=o5(),_5=o5(),v5=o5();function y5(e,t,n){var r=e.B;uy&&uy in r&&(r=r[uy])&&delete r[t.h],r=a2(0|e.B[B]),t.j?t.o(e,t.j,t.h,n,r):t.o(e,t.h,n,r)}var W=class{constructor(e,t){this.B=s6(e,t,void 0,2048)}toJSON(){return a6(this)}v(){var e=oE,t=this.B,n=e.h,r=uy;return iy&&r&&t[r]?.[n]!=null&&ny(dy,3),t=a2(0|this.B[B]),e.j?e.i(this,e.j,e.h,t):e.i(this,e.h,e.defaultValue,t)}};W.prototype[hy]=wy,W.prototype.toString=function(){return this.B.toString()};var b5=class{constructor(e,t,n){this.h=e,this.j=t,e=s5,this.i=!!e&&n===e}};function x5(e,t){return new b5(e,t,s5)}function S5(e,t,n,r,i){i5(e,n,s7(t,r),i)}var C5,w5,T5=x5(function(e,t,n,r,i){return e.j===2&&(C8(e,db(t,r,n),i),!0)},S5),E5=x5(function(e,t,n,r,i){return e.j===2&&(C8(e,db(t,r,n),i),!0)},S5),e7=Symbol(),t7=Symbol(),n7=Symbol(),r7=Symbol(),i7=Symbol();function a7(e,t,n,r){var i=r[e];if(i)return i;(i={}).Ca=r,i.ba=function(e){switch(typeof e){case`boolean`:return T3||=[0,void 0,!0];case`number`:return e>0?void 0:e===0?E3||=[0,void 0]:[-e,void 0];case`string`:return[0,e];case`object`:return e}}(r[0]);var a=r[1],o=1;a&&a.constructor===Object&&(i.extensions=a,typeof(a=r[++o])==`function`&&a.length>0&&(i.va=!0,C5??=a,w5??=r[o+1],a=r[o+=2]));for(var s={};a&&Array.isArray(a)&&a.length&&typeof a[0]==`number`&&a[0]>0;){for(var c=0;c<a.length;c++)s[a[c]]=a;a=r[++o]}for(c=1;a!==void 0;){let e;typeof a==`number`&&(c+=a,a=r[++o]);var l=void 0;if(a instanceof b5?e=a:(e=T5,o--),e?.i){a=r[++o],l=r;var u=o;typeof a==`function`&&(a=a(),l[u]=a),l=a}for(u=c+1,typeof(a=r[++o])==`number`&&a<0&&(u-=a,a=r[++o]);c<u;c++){let r=s[c];l?n(i,c,e,l,r):t(i,c,e,r)}}return r[e]=i}function o7(e){return Array.isArray(e)?e[0]instanceof b5?e:[E5,e]:[e,void 0]}function s7(e,t){return e instanceof W?e.B:Array.isArray(e)?o6(e,t):void 0}function c7(e,t,n,r){var i=n.h;e[t]=r?(e,t,n)=>i(e,t,n,r):i}function l7(e,t,n,r,i){var a,o,s=n.h;e[t]=(e,t,n)=>s(e,t,n,o||=a7(t7,c7,l7,r).ba,a||=u7(r),i)}function u7(e){var t=e[n7];if(t!=null)return t;var n=a7(t7,c7,l7,e);return t=n.va?(e,t)=>C5(e,t,n):(e,t)=>{e:{S8();try{for(;b8(t)&&t.j!=4;){let c=t.i,l=n[c];if(l==null){let e=n.extensions;if(e){let t=e[c];if(t){let e=f7(t);e!=null&&(l=n[c]=e)}}}if(l==null||!l(t,e,c)){var r=t;let n=r.o;if(x8(r),r.ua)var i=void 0;else{let e=r.h.h-n;r.h.h=n,i=m8(r.h,e)}r=void 0;var a=e,o=c,s=i;s&&((r=a[uy]??(a[uy]=new e6))[o]??(r[o]=[])).push(s)}}let l=C3(e);l&&(l.h=n.Ca[i7]);var c=!0;break e}catch(e){throw e instanceof RangeError?SyntaxError():e}finally{_8>0&&_8--}}return c},e[n7]=t,e[i7]=d7.bind(e),t}function d7(e,t,n,r){var i=this[t7],a=this[n7],o=o6(void 0,i.ba),s=C3(e);if(s){var c=!1,l=i.extensions;if(l){if(i=(t,n,i)=>{if(i.length!==0){if(l[n])for(let e of i){t=v8(e);try{c=!0,a(o,t)}finally{y8(t)}}else r?.(e,n,i)}},t==null)w3(s,i);else if(s!=null){let e=s[t];e&&i(s,t,e)}if(c){let r=0|e[B];if(2&r&&2048&r&&!n?.Qa)throw Error();let i=a2(r),a=(t,a)=>{if(S6(e,t,i)!=null){if(n?.Pa===1)return;throw Error()}a!=null&&(r=C6(e,r,t,a,i)),delete s[t]};t==null?r2(o,0|o[B],(e,t)=>{a(e,t)}):a(t,S6(o,t,i))}}}}function f7(e){var t=(e=o7(e))[0].h;if(e=e[1]){let n=u7(e),r=a7(t7,c7,l7,e).ba;return(e,i,a)=>t(e,i,a,r,n)}return t}function p7(e,t,n){e[t]=n.j}function m7(e,t,n,r){var i,a,o=n.j;e[t]=(e,t,n)=>o(e,t,n,a||=a7(e7,p7,m7,r).ba,i||=h7(r))}function h7(e){var t=e[r7];if(!t){let n=a7(e7,p7,m7,e);t=(e,t)=>g7(e,t,n),e[r7]=t}return t}function g7(e,t,n){r2(e,0|e[B],(e,r)=>{if(r!=null){var i=function(e,t){var n=e[t];if(n)return n;if((n=e.extensions)&&(n=n[t])){var r=(n=o7(n))[0].j;if(n=n[1]){let t=h7(n),i=a7(e7,p7,m7,n).ba;n=e.va?w5(i,t):(e,n,a)=>r(e,n,a,i,t)}else n=r;return e[t]=n}}(n,e);i?i(t,r,e):e<500||ny(py,3)}}),(e=C3(e))&&w3(e,(e,n,r)=>{for(Tx(t,t.h.end()),e=0;e<r.length;e++)Tx(t,xv(r[e])||new Uint8Array)})}var _7=d2(0);function v7(e,t,n){if(Array.isArray(t)){var r=0|t[B];if(4&r)return t;for(var i=0,a=0;i<t.length;i++){let n=e(t[i]);n!=null&&(t[a++]=n)}return a<i&&(t.length=a),e=1|r,n&&(e=-1537&e|4),e!==r&&by(t,e),n&&2&e&&Object.freeze(t),t}}var y7=(e,t)=>{var n=new a5;g7(e.B,n,a7(e7,p7,m7,t)),Tx(n,n.h.end()),e=new Uint8Array(n.j);var r=(t=n.i).length,i=0;for(let n=0;n<r;n++){let r=t[n];e.set(r,i),i+=r.length}return n.i=[e],e};function b7(e,t,n){return new b5(e,t,n)}function x7(e,t,n){return new b5(e,t,n)}function S7(e,t,n){C6(e,0|e[B],t,n,a2(0|e[B]))}var C7=x5(function(e,t,n,r,i){if(e.j!==2)return!1;if(e=i4(e=C8(e,o6([void 0,void 0],r),i)),i=a2(r=0|t[B]),2&r)throw Error();var a=S6(t,n,i);if(a instanceof y3)2&a.N?((a=a.da()).push(e),C6(t,r,n,a,i)):a.Ka(e);else if(Array.isArray(a)){var o=0|a[B];8192&o||by(a,o|=8192),2&o&&C6(t,r,n,a=ib(a),i),a.push(e)}else C6(t,r,n,Sy([e]),i);return!0},function(e,t,n,r,i){if(t instanceof y3)t.forEach((t,a)=>{i5(e,n,o6([a,t],r),i)});else if(Array.isArray(t)){for(let a=0;a<t.length;a++){let o=t[a];Array.isArray(o)&&i5(e,n,o6(o,r),i)}Sy(t)}});function w7(e,t,n){(t=p4(t))!=null&&(Ex(e,n,5),yx(e.h,x2(t)))}function T7(e,t,n){(t=a3(t))!=null&&n5(e,n,t)}function E7(e,t,n){(t=v4(t))!=null&&t!=null&&(Ex(e,n,0),xx(e.h,t))}function e9(e,t,n){(t=t==null||typeof t==`boolean`?t:typeof t==`number`?!!t:void 0)!=null&&(Ex(e,n,0),e.h.h.push(+!!t))}function t9(e,t,n){(t=l3(t))!=null&&r5(e,n,av(t))}function n9(e,t,n,r,i){i5(e,n,s7(t,r),i)}function r9(e,t,n){(t=o3(t))!=null&&r5(e,n,n8(t,!0).buffer)}function i9(e,t,n){(t=y4(t))!=null&&t!=null&&(Ex(e,n,0),bx(e.h,t))}function a9(e,t,n){(t=v4(t))!=null&&(t=parseInt(t,10),Ex(e,n,0),xx(e.h,t))}function o9(e,t,n){return(e.j===5||e.j===2)&&(t=ob(t,0|t[B],n),e.j==2?E8(e,u8,t):t.push(u8(e.h)),!0)}function s9(e,t,n){return e.j===0&&(S7(t,n,c8(e.h)),!0)}function c9(e,t,n){return(e.j===0||e.j===2)&&(t=ob(t,0|t[B],n),e.j==2?E8(e,a8,t):t.push(a8(e.h)),!0)}function l9(e,t,n){return e.j===2&&(S7(t,n,(e=T8(e))===wv()?void 0:e),!0)}var u9=b7(function(e,t,n){if(e.j!==1)return!1;var r=e.h;e=l8(r);var i=l8(r);r=2*(i>>31)+1;var a=i>>>20&2047;return e=4294967296*(0xfffff&i)+e,S7(t,n,a==2047?e?NaN:1/0*r:a==0?5e-324*r*e:r*2**(a-1075)*(e+0x10000000000000)),!0},function(e,t,n){(t=p4(t))!=null&&(Ex(e,n,1),e=e.h,(n=v2||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),t=n.getUint32(0,!0),n=n.getUint32(4,!0),yx(e,t),yx(e,n))},g5),d9=b7(function(e,t,n){return e.j===5&&(S7(t,n,u8(e.h)),!0)},w7,h5),f9=x7(o9,function(e,t,n){if((t=v7(p4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(Ex(r,i,5),yx(r.h,x2(a)))}},h5),p9=x7(o9,function(e,t,n){if((t=v7(p4,t,!0))!=null&&t.length)for(Ex(e,n,2),bx(e.h,4*t.length),n=0;n<t.length;n++)yx(e.h,x2(t[n]))},h5),m9=b7(function(e,t,n){return e.j===5&&(S7(t,n,(e=u8(e.h))===0?void 0:e),!0)},w7,h5),h9=b7(function(e,t,n){return s9(e,t,n)},T7,f5),g9=b7(function(e,t,n){return s9(e,t,n)},T7,f5),_9=x7(function(e,t,n){return e.j!==0&&e.j!==2?e=!1:(t=ob(t,0|t[B],n),e.j==2?E8(e,c8,t):t.push(c8(e.h)),e=!0),e},function(e,t,n){if((t=v7(a3,t,!1))!=null)for(let r=0;r<t.length;r++)n5(e,n,t[r])},f5),v9=b7(function(e,t,n){return e.j===0?(S7(t,n,(e=c8(e.h))===_7?void 0:e),t=!0):t=!1,t},T7,f5),y9=b7(function(e,t,n){return e.j===0?(S7(t,n,r8(e.h,C2)),e=!0):e=!1,e},function(e,t,n){if((t=function(e){if(e==null)return e;var t=typeof e;if(t===`bigint`)return d2(s4(64,e));if(g4(e)){if(t===`string`)return r3(e);if(t===`number`)return T4(e)}}(t))!=null&&t!=null)switch(Ex(e,n,0),typeof t){case`number`:b2(t,Cx,e.h);break;case`bigint`:n=_x(t,ox,ix),vx(e.h,n.j,n.h);break;default:n=t?/^\d+$/.test(t)?n4(t,nx):null:ax||=new ox(0,0),vx(e.h,n.j,n.h)}},p5),b9=b7(function(e,t,n){return e.j===0&&(S7(t,n,a8(e.h)),!0)},E7,u5),x9=x7(c9,function(e,t,n){if((t=v7(v4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(Ex(r,i,0),xx(r.h,a))}},u5),S9=x7(c9,function(e,t,n){if((t=v7(v4,t,!0))!=null&&t.length){n=e5(e,n);for(let n=0;n<t.length;n++)xx(e.h,t[n]);t5(e,n)}},u5),C9=b7(function(e,t,n){return e.j===0&&(S7(t,n,(e=a8(e.h))===0?void 0:e),!0)},E7,u5),G=b7(function(e,t,n){return e.j===0&&(S7(t,n,i8(e.h)),!0)},e9,c5),w9=b7(function(e,t,n){return e.j===0&&(S7(t,n,!1===(e=i8(e.h))?void 0:e),!0)},e9,c5),T9=x7(function(e,t,n){return e.j===2&&(e=w8(e),ob(t,0|t[B],n).push(e),!0)},function(e,t,n){if((t=v7(l3,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&r5(r,i,av(a))}},l5),E9=b7(function(e,t,n){return e.j===2&&(S7(t,n,(e=w8(e))===``?void 0:e),!0)},t9,l5),K=b7(function(e,t,n){return e.j===2&&(S7(t,n,w8(e)),!0)},t9,l5),eS=function(e,t,n=s5){return new b5(e,t,n)}(function(e,t,n,r,i){return e.j===2&&(r=o6(void 0,r),ob(t,0|t[B],n).push(r),C8(e,r,i),!0)},function(e,t,n,r,i){if(Array.isArray(t)){for(let a=0;a<t.length;a++)n9(e,t[a],n,r,i);1&(e=0|t[B])||by(t,1|e)}}),tS=x5(function(e,t,n,r,i,a){if(e.j!==2)return!1;var o=0|t[B];return lb(t,o,a,n,a2(o)),C8(e,t=db(t,r,n),i),!0},n9),nS=b7(function(e,t,n){return e.j===2&&(S7(t,n,T8(e)),!0)},r9,_5),rS=x7(function(e,t,n){return e.j===2&&(e=T8(e),ob(t,0|t[B],n).push(e),!0)},function(e,t,n){if((t=v7(o3,t,!1))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&r5(r,i,n8(a,!0).buffer)}},_5),iS=b7(function(e,t,n){return e.j===0&&(S7(t,n,s8(e.h)),!0)},i9,d5),aS=x7(function(e,t,n){return(e.j===0||e.j===2)&&(t=ob(t,0|t[B],n),e.j==2?E8(e,s8,t):t.push(s8(e.h)),!0)},function(e,t,n){if((t=v7(y4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(Ex(r,i,0),bx(r.h,a))}},d5),oS=b7(function(e,t,n){return e.j===0&&(S7(t,n,(e=s8(e.h))===0?void 0:e),!0)},i9,d5),q=b7(function(e,t,n){return e.j===0&&(S7(t,n,a8(e.h)),!0)},a9,v5),sS=b7(function(e,t,n){return e.j===0&&(S7(t,n,(e=a8(e.h))===0?void 0:e),!0)},a9,v5),cS=b7(function(e,t,n){return e.j===0?(S7(t,n,function(e){return r8(e,(e,t)=>{var n=-(1&e);return T2(e=(e>>>1|t<<31)^n,t>>>1^n)})}(e.h)),e=!0):e=!1,e},function(e,t,n){if((t=a3(t))!=null&&t!=null)switch(Ex(e,n,0),typeof t){case`number`:var r=t;n=r<0,r=((r=2*Math.abs(r))-(t=r>>>0))/4294967296>>>0,n&&(t==0?r==0?r=t=0xffffffff:(r--,t=0xffffffff):t--),vx(e.h,t,r);break;case`bigint`:n=t<<BigInt(1)^t>>BigInt(63),vx(e.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:n4(t,wx,e.h)}},m5),lS=class{constructor(e,t){this.h=e,this.j=t,this.i=fb,this.o=H,this.defaultValue=void 0}register(){lv(this)}};function uS(e,t){return new lS(e,t)}function dS(e,t){return(n,r)=>{e:{let a={oa:!0};r&&Object.assign(a,r),n=v8(n,void 0,void 0,a);try{let r=new e,a=r.B;u7(t)(a,n);var i=r;break e}catch(e){throw e instanceof RangeError?SyntaxError():e}finally{y8(n)}}return i}}function fS(e){return t=>y7(t,e)}function pS(e){return function(){return y7(this,e)}}var mS=[0,nS,rS,G,K],hS=[0,E9,[0,sS,[0,v9,C9],sS,-1,[0,q],sS,-1],b7(l9,r9,_5)],gS=class extends W{constructor(e){super(e)}},_S=[0,E9,b7(l9,function(e,t,n){if(t!=null){if(t instanceof W){let r=t.Ra;r?(t=r(t))!=null&&r5(e,n,n8(t,!0).buffer):ny(py,3);return}if(Array.isArray(t))return void ny(py,3)}r9(e,t,n)},_5)],vS=[0,1,[0,12,b9,10,G],[0,7,[0,b9,-1]]];globalThis.trustedTypes;var yS=[0,b9,q,G,-1,S9,q,-1,G,-1],bS=[0,q,-1,G],xS=class extends W{constructor(e){super(e)}},SS=[0,G,K,G,q,-1,x7(function(e,t,n){return(e.j===0||e.j===2)&&(t=ob(t,0|t[B],n),e.j==2?E8(e,d8,t):t.push(a8(e.h)),!0)},function(e,t,n){if((t=v7(v4,t,!0))!=null&&t.length){n=e5(e,n);for(let n=0;n<t.length;n++)xx(e.h,t[n]);t5(e,n)}},v5),K,-1,[0,G,-1],q,G,-1,bS],CS=class extends W{constructor(e){super(e)}},wS=class extends W{constructor(e){super(e)}},TS=class extends W{constructor(e){super(e)}h(){return w6(this,9)}},ES=[0,3,G,-1,2,[0,[2],b9,tS,[0,iS]],[0,q,G,q,G,q,4,[0,G,K,-1,G,b9,-1,G],q,G,-4,q,T9,G,T9,G,-1,b9,G,-3,[0,G,b9],[0,K,b9,-1],[0,G],[0,G,-1],[0,G,b9,-1]],[0,[3,4],K,-1,tS,[0,b9,q],tS,[0,q,-2]],[0],K,G],eC=[0,K,-2],tC=class extends W{constructor(e){super(e)}},nC=[0],rC=class extends W{constructor(e){super(e)}},iC=[0,b9,G,1,G,-4],aC=class extends W{constructor(e){super(e,2)}},oC={};oC[336783863]=[0,K,G,-1,b9,[0,[1,2,3,4,5,6,7,8,9],tS,nC,tS,SS,tS,eC,tS,iC,tS,yS,tS,[0,K,-2],tS,[0,K,q],tS,ES,tS,bS],[0,K],G,[0,[1,3],[2,4],tS,[0,S9],-1,tS,[0,T9],-1,eS,[0,K,-1]],K];var sC=[0,v9,-1,w9,-3,v9,S9,E9,C9,v9,-1,w9,C9,w9,-2,E9];function cC(e,t){e8(e,3,t)}function lC(e,t){e8(e,4,t)}var uC=class extends W{constructor(e){super(e,500)}C(e){return H(this,0,7,e)}},dC=[-1,{}],fC=[0,K,1,dC],pC=[0,K,T9,dC];function mC(e,t){yb(e,1,uC,t)}function hC(e,t){e8(e,10,t)}function gC(e,t){e8(e,15,t)}var _C=class extends W{constructor(e){super(e,500)}C(e){return H(this,0,1001,e)}},vC=[-500,eS,[-500,E9,-1,T9,-3,[-2,oC,G],eS,_S,C9,-1,fC,pC,eS,[0,E9,w9],E9,sC,C9,T9,987,T9],4,eS,[-500,K,-1,[-1,{}],998,K],eS,[-500,K,T9,-1,[-2,{},G],997,T9,-1],C9,eS,[-500,K,T9,dC,998,T9],T9,C9,fC,pC,eS,[0,E9,-1,dC],T9,-2,sC,E9,-1,w9,[0,w9,oS],978,dC,eS,_S];_C.prototype.h=pS(vC);var yC=dS(_C,vC),bC=class extends W{constructor(e){super(e)}},xC=class extends W{constructor(e){super(e)}h(){return mb(this,bC,1)}},SC=[0,eS,[0,b9,d9,K,-1]],CC=dS(xC,SC),wC=class extends W{constructor(e){super(e)}},TC=class extends W{constructor(e){super(e)}},EC=class extends W{constructor(e){super(e)}i(){return fb(this,wC,2)}h(){return mb(this,TC,5)}},ew=dS(class extends W{constructor(e){super(e)}},[0,T9,S9,p9,[0,q,[0,b9,-3],[0,d9,-3],[0,b9,-1,[0,eS,[0,b9,-2]]],eS,[0,d9,-1,K,d9]],K,-1,g9,eS,[0,b9,d9],T9,g9]),tw=class extends W{constructor(e){super(e)}},nw=dS(class extends W{constructor(e){super(e)}},[0,eS,[0,d9,-4]]),rw=class extends W{constructor(e){super(e)}},iw=dS(class extends W{constructor(e){super(e)}},[0,eS,[0,d9,-4]]),aw=class extends W{constructor(e){super(e)}},ow=[0,b9,-1,p9,q],sw=class extends W{constructor(e){super(e)}};sw.prototype.h=pS([0,d9,-4,g9]);var cw=class extends W{constructor(e){super(e)}},lw=dS(class extends W{constructor(e){super(e)}},[0,eS,[0,1,b9,K,SC],g9]),uw=class extends W{constructor(e){super(e)}},dw=class extends W{constructor(e){super(e)}h(){return x6(this,1,void 0,rb)??wv()}},fw=class extends W{constructor(e){super(e)}},pw=[1,2],mw=dS(class extends W{constructor(e){super(e)}},[0,eS,[0,pw,tS,[0,p9],tS,[0,nS],b9,K],g9]),hw=class extends W{constructor(e){super(e)}},gw=[0,K,b9,d9,T9,-1],_w=class extends W{constructor(e){super(e)}},vw=[0,G,-1],yw=class extends W{constructor(e){super(e)}h(){return T6(this,2,bw)}i(){return Sb(this,TS,6,bw)}},bw=[1,2,3,4,5,6],xw=class extends W{constructor(e){super(e)}h(){return x6(this,1,void 0,rb)!=null}i(){return l3(x6(this,2))!=null}},Sw=class extends W{constructor(e){super(e)}},Cw=[0,nS,K,[0,b9,g9,-1],[0,y9,g9]],ww=[0,Cw,G,[0,bw,tS,iC,tS,SS,tS,yS,tS,nC,tS,eC,tS,ES],q],Tw=fS(ww),Ew=class extends W{constructor(e){super(e)}},eT=[0,ww,d9,-1,b9],tT=uS(502141897,Ew);oC[502141897]=eT;var nT=dS(class extends W{constructor(e){super(e)}},[0,[0,q,-1,f9,aS],ow]),rT=class extends W{constructor(e){super(e)}},iT=class extends W{constructor(e){super(e)}},aT=[0,ww,d9,[0,ww],G],oT=uS(508968150,iT);oC[508968150]=[0,ww,eT,aT,d9,[0,[0,Cw]]],oC[508968149]=aT;var sT=class extends W{constructor(e){super(e)}i(){return fb(this,hw,2)}h(){V(this,2)}},cT=[0,ww,gw];oC[478825465]=cT;var lT=class extends W{constructor(e){super(e)}},uT=class extends W{constructor(e){super(e)}},dT=class extends W{constructor(e){super(e)}},fT=class extends W{constructor(e){super(e)}},pT=class extends W{constructor(e){super(e)}},mT=[0,ww,[0,ww],cT,-1],hT=[0,ww,d9,b9],gT=[0,ww,d9],_T=[0,ww,hT,gT,d9],vT=uS(479097054,pT);oC[479097054]=[0,ww,_T,mT],oC[463370452]=mT,oC[464864288]=hT;var yT=uS(462713202,fT);oC[462713202]=_T,oC[474472470]=gT;var bT=class extends W{constructor(e){super(e)}},xT=class extends W{constructor(e){super(e)}},ST=class extends W{constructor(e){super(e)}},CT=class extends W{constructor(e){super(e)}},wT=[0,ww,d9,-1,b9],TT=[0,ww,d9,G];CT.prototype.h=pS([0,ww,gT,[0,ww],eT,aT,wT,TT]);var ET=class extends W{constructor(e){super(e)}},eE=uS(456383383,ET);oC[456383383]=[0,ww,gw];var tE=class extends W{constructor(e){super(e)}},nE=uS(476348187,tE);oC[476348187]=[0,ww,vw];var rE=class extends W{constructor(e){super(e)}},iE=class extends W{constructor(e){super(e)}},aE=[0,q,-1],oE=uS(458105876,class extends W{constructor(e){super(e)}h(){var e=this.B,t=0|e[B],n=Ey(this,t);return e=function(e,t,n,r){var i=iE;!r&&h6(e)&&(n=0|(t=e.B)[B]);var a=S6(t,2);if(e=!1,a==null){if(r)return S3();a=[]}else if(a.constructor===y3){if(!(2&a.N)||r)return a;a=a.da()}else Array.isArray(a)?e=!!(2&a[B]):a=[];if(r){if(!a.length)return S3();e||(e=!0,xy(a))}else e&&(e=!1,Sy(a),a=ib(a));return!e&&32&n&&yy(a,32),n=C6(t,n,2,r=new y3(a,i,d3,void 0)),e||_6(t,n),r}(this,e,t,n),!n&&iE&&(e.Da=!0),e}});oC[458105876]=[0,aE,C7,[!0,g9,[0,K,-1,T9]],[0,S9,G,q],G];var sE=class extends W{constructor(e){super(e)}},cE=uS(458105758,sE);oC[458105758]=[0,ww,K,aE];var lE=class extends W{constructor(e){super(e)}},uE=class extends W{constructor(e){super(e)}},dE=class extends W{constructor(e){super(e)}},fE=fS([0,eS,[0,sS,eS,[0,m9,-1],w9]]),pE=class extends W{constructor(e){super(e)}},mE=uS(443442058,pE);oC[443442058]=[0,ww,K,b9,d9,T9,-1,G,d9],oC[514774813]=wT;var hE=class extends W{constructor(e){super(e)}},gE=uS(516587230,hE);function _E(e,t){return t=t?f6(t):new hw,e.displayNamesLocale===void 0?e.displayNamesLocale===void 0&&V(t,1):V(t,1,c3(e.displayNamesLocale)),e.maxResults===void 0?`maxResults`in e&&V(t,2):Cb(t,2,e.maxResults),e.scoreThreshold===void 0?`scoreThreshold`in e&&V(t,3):U(t,3,e.scoreThreshold),e.categoryAllowlist===void 0?`categoryAllowlist`in e&&V(t,4):Eb(t,4,e.categoryAllowlist),e.categoryDenylist===void 0?`categoryDenylist`in e&&V(t,5):Eb(t,5,e.categoryDenylist),t}function vE(e){var t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function yE(e,t=-1,n=``){return{categories:e.map(e=>({index:bb(e,1)??0,score:xb(e,2)??0,categoryName:l3(x6(e,3))??``,displayName:l3(x6(e,4))??``})),headIndex:t,headName:n}}function bE(e){var t=E6(e,3,p4),n=E6(e,2,v4),r=E6(e,1,l3),i=E6(e,9,l3),a={categories:[],keypoints:[]};for(let e=0;e<t.length;e++)a.categories.push({score:t[e],index:n[e]??-1,categoryName:r[e]??``,displayName:i[e]??``});if((t=fb(e,EC,4)?.i())&&(a.boundingBox={originX:bb(t,1,b6)??0,originY:bb(t,2,b6)??0,width:bb(t,3,b6)??0,height:bb(t,4,b6)??0,angle:0}),fb(e,EC,4)?.h().length)for(let t of fb(e,EC,4).h())a.keypoints.push({x:x6(t,1,b6,p4)??0,y:x6(t,2,b6,p4)??0,score:x6(t,4,b6,p4)??0,label:l3(x6(t,3,b6))??``});return a}function xE(e){var t=[];for(let n of mb(e,rw,1))e={x:xb(n,1)??0,y:xb(n,2)??0,z:xb(n,3)??0,visibility:xb(n,4)??0},x6(n,5,void 0,p4)!=null&&(e.presence=xb(n,5)??0),t.push(e);return t}function SE(e){var t=[];for(let n of mb(e,tw,1))e={x:xb(n,1)??0,y:xb(n,2)??0,z:xb(n,3)??0,visibility:xb(n,4)??0},x6(n,5,void 0,p4)!=null&&(e.presence=xb(n,5)??0),t.push(e);return t}function CE(e){return Array.from(e,e=>e>127?e-256:e)}function wE(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);var n=0,r=0,i=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a],r+=e[a]*e[a],i+=t[a]*t[a];if(r<=0||i<=0)throw Error(`Cannot compute cosine similarity on embedding with 0 norm.`);return n/Math.sqrt(r*i)}function TE(e){!e.h&&e.j.length>0&&(e.h=!0,e.j.shift()())}oC[516587230]=[0,ww,wT,TT,d9],oC[518928384]=TT;var EE=class{constructor(){this.h=!1,this.j=[]}};function eD(e,t=!1){return function(e,t,n){n=`wasm${n?`_module`:``}_internal`;var r=t==null;return t=r?`https://www.gstatic.com/mediapipe/tasks-vision/1.5.0`:t,Promise.resolve({wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`,...r?{crossOriginStorage:`*`}:{}})}(`vision`,e,t)}async function tD(e,t,n){if(t!==void 0)e={O:e,value:t};else{if(typeof e==`object`&&e&&`wasmLoaderPath`in e&&`wasmBinaryPath`in e)throw Error(`Missing required argument after WasmFileset.`);e={value:e}}var{O:r,value:i}=e;return{O:r??await n(),value:i}}function nD(e){return V(new rD,1,_4(e))}var rD=class extends W{constructor(e){super(e)}},iD=class extends W{constructor(e){super(e)}},aD=[0,q,2,y9,-2,g9,eS,[0,q,g9]],oD=class extends W{constructor(e){super(e)}},sD=class extends W{constructor(e){super(e)}};function cD(e,t){return V(e,1,_4(t))}function lD(e,t){return V(e,2,_4(t))}var uD=class extends W{constructor(e){super(e)}},dD=[3,4,5,6,7],fD=class extends W{constructor(e){super(e)}},pD=class extends W{constructor(e){super(e)}};pD.prototype.h=pS([0,[0,q,K,-3,q],[0,dD,q,-1,tS,[0,q,K,y9],tS,aD,tS,[0,1,aD],tS,[0,q],tS,[0,q,K,y9]]]);var mD=class{constructor(){this.h=typeof AbortController<`u`}async send(e,t,n){var r,i=!!e.keepalive&&((r=e.body)?typeof r==`string`?new TextEncoder().encode(r).length:r.byteLength:0)<=61440,a=this.h&&!i?new AbortController:void 0,o=a&&e.na>0?setTimeout(()=>{a.abort()},e.na):void 0;try{let r=await fetch(e.url,{method:e.Ja,headers:{...e.Ia},...e.body&&{body:e.body},...e.withCredentials&&{credentials:`include`},...i&&{keepalive:!0},signal:e.na&&a?a.signal:null});r.ok?t?.(await r.text()):n?.(r.status)}catch(e){e?.name===`AbortError`?n?.(408):n?.(0)}finally{clearTimeout(o)}}},hD=class extends W{constructor(e){super(e,38)}},gD=[-4,{},vS,q,hS],_D=[0,K,q,1,K,-1,q,1,q,1,g9],vD=[0,q,K,-2],yD=[0,K,q],bD=[0,K,q],xD=[0,G,-3],SD=[0,q,K,-1,g9,b9,-1,K,-5,eS,[0,K,-4],-1,G,[0,G,-3],q],CD=class extends W{constructor(e){super(e,19)}},wD=fS([-19,{},[0,q,1,[0,K,-6,g9,b9,K,-1,g9],1,[0,K,1,K,-5],K,-1,[0,q,K,-8],[0,K,-3],[0,K,q,K,-2],[0,K,-1,q,K,-1,q,K,-1,[0,eS,[0,K,-1],G,K,-5],[0,q,G,b9,-2]],g9,[0,K,-3,g9,b9,K,-1],[0,q,K,-1],[0,K,-9],[0,K,-6,q,K,1,K,G,q,-1,G,K,-2,q,K,q,K,b9,-1],1,[0,q],1,[0,K,-4],1,_D,[0,[1,2,3,4,5,6],tS,_D,tS,yD,tS,bD,tS,[0,q],tS,SD,tS,vD],yD,bD,SD,[0,[0,q,K,-1,g9,b9,-1,K,-4,eS,[0,K,-4],-1,1,xD],[0,q,K,-1,g9,b9,-1,K,-4,xD]],vD,[0,K,[0,b9,-3,q],q,-2,[0,b9,-1],G],4,[0,K,q,K,-1,g9,q,K,-1,q,b9,-1]],q,eS,[-38,{},h9,K,eS,[0,K,-1],nS,1,nS,[0,T9,-1,x9,_9,-1],K,[0,b9,K,-1],G,b9,g9,K,-1,cS,mS,h9,nS,q,x9,g9,-1,[0,q,-1],K,G,K,S9,K,-1,u9,1,u9,gD,G,[0,q,[0,d9,b9,-2],[0,d9]],[0,q,g9],K],h9,rS,K,-1,h9,q,-1,[0,G,-1,q,G],[0,g9,-1,K],[0,h9,G,g9],g9,1,iS,1,gD]),TD=class{constructor(e){this.j=[],this.o=new mD,this.i=e??``,this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(e,t){if(this.error)t?.(`net-send-failed`);else if(this.j.length===0)e?.();else{var n=this.j;this.j=[],n=function(e){var t=new CD;return _b(t=V(t,2,_4(1786)),3,e)}(n),n=wD(n),this.o.send({url:`https://odml.pa.googleapis.com/v1/log`,Ja:`POST`,na:1e4,body:n,Ma:2,Ia:{"Content-Type":`application/x-protobuf`,"x-goog-api-key":this.i},withCredentials:!1},()=>{e?.()},e=>{this.error=Error(`Logging failed with HTTP error: ${e}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),t?.(`net-send-failed`,e)})}}},ED=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function eO(e,t){var n=new pD;n=H(n,0,1,e.A),n=H(n,0,2,t),t=V(t=new hD,6,t2(n=n.h(),!1)),(e=e.m).error||e.j.push(t)}function tO(e,t){var n={V:t.V-e.i.V,X:t.X-e.i.X,W:t.W-e.i.W,S:t.S-e.i.S,Y:t.Y-e.i.Y,T:t.T,Z:t.Z},r=lD(cD(new uD,e.D),1);n=nO(e,n),eO(e,r=gb(r,4,dD,n)),e.i=t}function nO(e,t){var n=new iD;return e=V(n,1,_4(e.F)),e=wb(e=V(e,7,x4(t.S)),5,t.T),e=wb(e,6,t.Z),t.W>0&&wb(e,4,t.Y/t.W),t.V!==0&&(n=V(n=nD(3),2,x4(t.V)),yb(e,8,rD,n)),t.X!==0&&(t=V(n=nD(4),2,x4(t.X)),yb(e,8,rD,t)),e}var rO=class{constructor(e,t,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new ED,this.i=new ED,this.m=new TD(n),this.D=function(e){switch(e){case`AudioClassifier`:return 4;case`AudioEmbedder`:return 5;case`TextClassifier`:return 6;case`TextEmbedder`:return 7;case`GestureRecognizer`:return 8;case`HandDetector`:return 9;case`HandLandmarker`:return 10;case`ImageClassifier`:return 11;case`ImageEmbedder`:return 12;case`ImageSegmenter`:return 13;case`ObjectDetector`:return 14;case`FaceDetector`:return 15;case`FaceLandmarker`:return 16;case`InteractiveSegmenter`:return 18;case`HolisticLandmarker`:return 20;case`LlmInference`:return 21;case`LanguageDetector`:return 22;case`PoseLandmarker`:return 23;case`UniversalEmbedder`:return 28;case`SemanticRetriever`:return 29;case`DecisionMaker`:return 30;case`TextSummarizer`:return 26;case`TextProofreader`:return 27;case`AudioTranscriber`:return 31;case`TextToSpeech`:return 32;case`AudioDictation`:return 33;case`MaskTracker`:return 35;default:return 0}}(e),this.F=function(e){switch(e){case`IMAGE`:return 11;case`VIDEO`:return 12;case`LIVE_STREAM`:return 13;case`AUDIO_CLIPS`:return 14;case`AUDIO_STREAM`:return 15;default:return 10}}(t),e=new fD,typeof navigator>`u`?t=0:(t=navigator.userAgent,t=/Android/i.test(t)?1:/iPhone|iPad|iPod/i.test(t)?2:/Windows/i.test(t)?5:/Macintosh/i.test(t)?4:/Linux/i.test(t)?3:0),e=V(e,1,_4(t)),e=V(e,2,c3(``)),e=V(e,3,c3(``)),e=V(e,4,c3(`1.5.0`)),e=V(e,5,c3(``)),this.A=V(e,6,_4(function(){var e=globalThis.__HOST_ENVIRONMENT__;if(typeof e==`string`)switch(e){case`ANDROID`:return 1;case`IOS`:return 2;case`PYTHON`:return 3;case`WEB`:break;case`FLUTTER`:return 5;case`FLUTTER_WEB`:return 6;default:return 0}return 4}()))}ja(){var e=new sD;e=wb(e=V(e,1,_4(this.F)),3,performance.now()-this.u),eO(this,e=gb(lD(cD(new uD,this.D),0),3,dD,e)),this.o=performance.now()}ka(e){++this.h.V,this.j.set(e,performance.now())}la(e){++this.h.X,this.j.set(e,performance.now())}ma(e){var t=this.j.get(e);if(t!==void 0&&(this.j.delete(e),e=performance.now()-t,++this.h.W,this.h.Y+=e,this.h.T=Math.max(this.h.T,e),this.v=Math.max(this.v,e),performance.now()>this.o+3e4)){for(let[n,r]of this.j.entries())e=n,r<t&&(this.h.S++,this.j.delete(e));t={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),tO(this,t)}}ia(){var e={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};tO(this,e);var t=new oD;t=H(t,0,2,e=nO(this,e)),eO(this,t=gb(e=lD(cD(new uD,this.D),2),5,dD,t))}close(){var e=this.m;typeof e.close==`function`?e.close():e.flush()}};function iO(e,t,n){return new rO(e,t,n)}function aO(){try{let e=globalThis.navigator?.crossOriginStorage;if(e&&typeof e.getFileHandle==`function`)return e}catch{}}function oO(e){if(typeof e==`object`&&e&&`name`in e&&typeof(e=e.name)==`string`)return e}function sO(e){if(e.buffer instanceof ArrayBuffer&&e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer;var t=new Uint8Array(e.byteLength);return t.set(e),t.buffer}async function cO(e,t){var n=await fetch(e);if(!n.ok)throw Error(`${t} ${e} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function lO(e,t,n,r,i){if(e=await async function(e,t,n,r){try{var i=await e.getFileHandle({algorithm:`SHA-256`,value:n},r===`same-site`?{create:!0}:Array.isArray(r)?{create:!0,origins:[...r]}:{create:!0,origins:r})}catch(r){if((e=oO(r))===`TypeError`||e===`SyntaxError`)throw r;e!==`QuotaExceededError`&&console.warn(`Cross-Origin Storage write could not start for ${t} (sha256: ${n}); continuing without verification:`,r);return}if(i&&typeof i.createWritable==`function`)try{return await i.createWritable()}catch(e){oO(e)!==`QuotaExceededError`&&console.warn(`Cross-Origin Storage write could not start for ${t} (sha256: ${n}); continuing without verification:`,e)}}(e,t,n,r)){r=!1;try{await e.write(sO(i)),r=!0,await e.close()}catch(a){if(r||typeof e.abort!=`function`||await e.abort(a).catch(()=>{}),(i=oO(a))===`DataError`)throw Error(`SHA-256 mismatch for ${t}: downloaded bytes did not match expected hash ${n}.`);i!==`QuotaExceededError`&&console.warn(`Cross-Origin Storage write failed for ${t} (sha256: ${n}); continuing without verification:`,a)}}}async function uO(e,t,n,r=`Failed to fetch:`){t=t.toLowerCase();var i=aO();if(!i)return cO(e,r);var a=await async function(e,t){try{var n=await e.getFileHandle({algorithm:`SHA-256`,value:t})}catch(n){if((e=oO(n))===`NotFoundError`)return{status:`miss`};if(e===`TypeError`||e===`SyntaxError`)throw n;return e===`SecurityError`||e===`NotAllowedError`||console.warn(`Cross-Origin Storage lookup failed for sha256 ${t}; falling back to network:`,n),{status:`unavailable`}}if(!n||typeof n.getFile!=`function`)return{status:`unavailable`};try{return{status:`hit`,file:await n.getFile()}}catch(n){return(e=oO(n))===`NotFoundError`?{status:`miss`}:(e===`SecurityError`||e===`NotAllowedError`||console.warn(`Cross-Origin Storage lookup failed for sha256 ${t}; falling back to network:`,n),{status:`unavailable`})}}(i,t);return a.status===`unavailable`?cO(e,r):a.status===`hit`?new Uint8Array(await a.file.arrayBuffer()):(r=await cO(e,r),await lO(i,e,t,n,r),r)}function dO(){var e=navigator;return typeof OffscreenCanvas<`u`&&(!function(e=navigator){return(e=e.userAgent).includes(`Safari`)&&!e.includes(`Chrome`)}(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function fO(e){if(typeof importScripts!=`function`){let t=document.createElement(`script`);return t.src=e.toString(),t.crossOrigin=`anonymous`,new Promise((e,n)=>{t.addEventListener(`load`,()=>{e()},!1),t.addEventListener(`error`,e=>{n(e)},!1),document.body.appendChild(t)})}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let t=self.import;t?await t(e.toString()):await import(e.toString())}}}function pO(e){return e.videoWidth===void 0?e.naturalWidth===void 0?e.displayWidth===void 0?[e.width,e.height]:[e.displayWidth,e.displayHeight]:[e.naturalWidth,e.naturalHeight]:[e.videoWidth,e.videoHeight]}function J(e,t,n){e.o||console.error(`No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target`),n(t=e.l.stringToNewUTF8(t)),e.l._free(t)}function mO(e,t,n){if(!e.l.canvas)throw Error(`No OpenGL canvas configured.`);if(n?e.l._bindTextureToStream(n):e.l._bindTextureToCanvas(),!(n=e.l.canvas.getContext(`webgl2`)||e.l.canvas.getContext(`webgl`)))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[r,i]=pO(t);return!e.i||r===e.l.canvas.width&&i===e.l.canvas.height||(e.l.canvas.width=r,e.l.canvas.height=i),[r,i]}function hO(e,t,n){e.o||console.error(`No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target`);var r=new Uint32Array(t.length);for(let n=0;n<t.length;n++)r[n]=e.l.stringToNewUTF8(t[n]);t=e.l._malloc(4*r.length),e.l.HEAPU32.set(r,t>>2),n(t);for(let t of r)e.l._free(t);e.l._free(t)}function gO(e,t,n){e.l.simpleListeners=e.l.simpleListeners||{},e.l.simpleListeners[t]=n}function _O(e,t,n){var r=[];e.l.simpleListeners=e.l.simpleListeners||{},e.l.simpleListeners[t]=(e,t,i)=>{t?(n(r,i),r=[]):r.push(e)}}var vO=class{constructor(e,t){this.i=!0,this.l=e,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream==`function`,t===void 0?dO()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn(`OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas.`),this.l.canvas=document.createElement(`canvas`)):this.l.canvas=t}async initializeGraph(e){var t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(`.pbtxt`)||e.endsWith(`.textproto`)),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){var n=e.length,r=this.l._malloc(n);this.l.HEAPU8.set(e,r),t?this.l._changeBinaryGraph(n,r):this.l._changeTextGraph(n,r),this.l._free(r)}configureAudio(e,t,n,r,i){this.l._configureAudio||console.warn(`Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?`),J(this,r||`input_audio`,r=>{J(this,i||=`audio_header`,i=>{this.l._configureAudio(r,i,e,t??0,n)})})}setAutoResizeCanvas(e){this.i=e}setAutoRenderToScreen(e){this.l._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.l.gpuOriginForWebTexturesIsBottomLeft=e}ga(e){gO(this,`__graph_config__`,t=>{e(t)}),J(this,`__graph_config__`,e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(e){this.l.errorListener=e}attachEmptyPacketListener(e,t){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,r,i){var a=4*e.length;this.j!==a&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(a),this.j=a),this.l.HEAPF32.set(e,this.h/4),J(this,r,e=>{this.l._addAudioToInputStream(this.h,t,n,e,i)})}addGpuBufferToStream(e,t,n){J(this,t,t=>{var[r,i]=mO(this,e,t);this.l._addBoundTextureToStream(t,r,i,n)})}addBoolToStream(e,t,n){J(this,t,t=>{this.l._addBoolToInputStream(e,t,n)})}addDoubleToStream(e,t,n){J(this,t,t=>{this.l._addDoubleToInputStream(e,t,n)})}addFloatToStream(e,t,n){J(this,t,t=>{this.l._addFloatToInputStream(e,t,n)})}addIntToStream(e,t,n){J(this,t,t=>{this.l._addIntToInputStream(e,t,n)})}addUintToStream(e,t,n){J(this,t,t=>{this.l._addUintToInputStream(e,t,n)})}addStringToStream(e,t,n){J(this,t,t=>{J(this,e,e=>{this.l._addStringToInputStream(e,t,n)})})}addStringRecordToStream(e,t,n){J(this,t,t=>{hO(this,Object.keys(e),r=>{hO(this,Object.values(e),i=>{this.l._addFlatHashMapToInputStream(r,i,Object.keys(e).length,t,n)})})})}addProtoToStream(e,t,n,r){J(this,n,n=>{J(this,t,t=>{var i=this.l._malloc(e.length);this.l.HEAPU8.set(e,i),this.l._addProtoToInputStream(i,e.length,t,n,r),this.l._free(i)})})}addEmptyPacketToStream(e,t){J(this,e,e=>{this.l._addEmptyPacketToInputStream(e,t)})}addBoolVectorToStream(e,t,n){J(this,t,t=>{var r=this.l._allocateBoolVector(e.length);if(!r)throw Error(`Unable to allocate new bool vector on heap.`);for(let t of e)this.l._addBoolVectorEntry(r,t);this.l._addBoolVectorToInputStream(r,t,n)})}addDoubleVectorToStream(e,t,n){J(this,t,t=>{var r=this.l._allocateDoubleVector(e.length);if(!r)throw Error(`Unable to allocate new double vector on heap.`);for(let t of e)this.l._addDoubleVectorEntry(r,t);this.l._addDoubleVectorToInputStream(r,t,n)})}addFloatVectorToStream(e,t,n){J(this,t,t=>{var r=this.l._allocateFloatVector(e.length);if(!r)throw Error(`Unable to allocate new float vector on heap.`);for(let t of e)this.l._addFloatVectorEntry(r,t);this.l._addFloatVectorToInputStream(r,t,n)})}addIntVectorToStream(e,t,n){J(this,t,t=>{var r=this.l._allocateIntVector(e.length);if(!r)throw Error(`Unable to allocate new int vector on heap.`);for(let t of e)this.l._addIntVectorEntry(r,t);this.l._addIntVectorToInputStream(r,t,n)})}addUintVectorToStream(e,t,n){J(this,t,t=>{var r=this.l._allocateUintVector(e.length);if(!r)throw Error(`Unable to allocate new unsigned int vector on heap.`);for(let t of e)this.l._addUintVectorEntry(r,t);this.l._addUintVectorToInputStream(r,t,n)})}addStringVectorToStream(e,t,n){J(this,t,t=>{var r=this.l._allocateStringVector(e.length);if(!r)throw Error(`Unable to allocate new string vector on heap.`);for(let t of e)J(this,t,e=>{this.l._addStringVectorEntry(r,e)});this.l._addStringVectorToInputStream(r,t,n)})}addBoolToInputSidePacket(e,t){J(this,t,t=>{this.l._addBoolToInputSidePacket(e,t)})}addDoubleToInputSidePacket(e,t){J(this,t,t=>{this.l._addDoubleToInputSidePacket(e,t)})}addFloatToInputSidePacket(e,t){J(this,t,t=>{this.l._addFloatToInputSidePacket(e,t)})}addIntToInputSidePacket(e,t){J(this,t,t=>{this.l._addIntToInputSidePacket(e,t)})}addUintToInputSidePacket(e,t){J(this,t,t=>{this.l._addUintToInputSidePacket(e,t)})}addStringToInputSidePacket(e,t){J(this,t,t=>{J(this,e,e=>{this.l._addStringToInputSidePacket(e,t)})})}addProtoToInputSidePacket(e,t,n){J(this,n,n=>{J(this,t,t=>{var r=this.l._malloc(e.length);this.l.HEAPU8.set(e,r),this.l._addProtoToInputSidePacket(r,e.length,t,n),this.l._free(r)})})}addBoolVectorToInputSidePacket(e,t){J(this,t,t=>{var n=this.l._allocateBoolVector(e.length);if(!n)throw Error(`Unable to allocate new bool vector on heap.`);for(let t of e)this.l._addBoolVectorEntry(n,t);this.l._addBoolVectorToInputSidePacket(n,t)})}addDoubleVectorToInputSidePacket(e,t){J(this,t,t=>{var n=this.l._allocateDoubleVector(e.length);if(!n)throw Error(`Unable to allocate new double vector on heap.`);for(let t of e)this.l._addDoubleVectorEntry(n,t);this.l._addDoubleVectorToInputSidePacket(n,t)})}addFloatVectorToInputSidePacket(e,t){J(this,t,t=>{var n=this.l._allocateFloatVector(e.length);if(!n)throw Error(`Unable to allocate new float vector on heap.`);for(let t of e)this.l._addFloatVectorEntry(n,t);this.l._addFloatVectorToInputSidePacket(n,t)})}addIntVectorToInputSidePacket(e,t){J(this,t,t=>{var n=this.l._allocateIntVector(e.length);if(!n)throw Error(`Unable to allocate new int vector on heap.`);for(let t of e)this.l._addIntVectorEntry(n,t);this.l._addIntVectorToInputSidePacket(n,t)})}addUintVectorToInputSidePacket(e,t){J(this,t,t=>{var n=this.l._allocateUintVector(e.length);if(!n)throw Error(`Unable to allocate new unsigned int vector on heap.`);for(let t of e)this.l._addUintVectorEntry(n,t);this.l._addUintVectorToInputSidePacket(n,t)})}addStringVectorToInputSidePacket(e,t){J(this,t,t=>{var n=this.l._allocateStringVector(e.length);if(!n)throw Error(`Unable to allocate new string vector on heap.`);for(let t of e)J(this,t,e=>{this.l._addStringVectorEntry(n,e)});this.l._addStringVectorToInputSidePacket(n,t)})}attachBoolListener(e,t){gO(this,e,t),J(this,e,e=>{this.l._attachBoolListener(e)})}attachBoolVectorListener(e,t){_O(this,e,t),J(this,e,e=>{this.l._attachBoolVectorListener(e)})}attachIntListener(e,t){gO(this,e,t),J(this,e,e=>{this.l._attachIntListener(e)})}attachIntVectorListener(e,t){_O(this,e,t),J(this,e,e=>{this.l._attachIntVectorListener(e)})}attachUintListener(e,t){gO(this,e,t),J(this,e,e=>{this.l._attachUintListener(e)})}attachUintVectorListener(e,t){_O(this,e,t),J(this,e,e=>{this.l._attachUintVectorListener(e)})}attachDoubleListener(e,t){gO(this,e,t),J(this,e,e=>{this.l._attachDoubleListener(e)})}attachDoubleVectorListener(e,t){_O(this,e,t),J(this,e,e=>{this.l._attachDoubleVectorListener(e)})}attachFloatListener(e,t){gO(this,e,t),J(this,e,e=>{this.l._attachFloatListener(e)})}attachFloatVectorListener(e,t){_O(this,e,t),J(this,e,e=>{this.l._attachFloatVectorListener(e)})}attachStringListener(e,t){gO(this,e,t),J(this,e,e=>{this.l._attachStringListener(e)})}attachStringVectorListener(e,t){_O(this,e,t),J(this,e,e=>{this.l._attachStringVectorListener(e)})}attachProtoListener(e,t,n){gO(this,e,t),J(this,e,e=>{this.l._attachProtoListener(e,n||!1)})}attachProtoVectorListener(e,t,n){_O(this,e,t),J(this,e,e=>{this.l._attachProtoVectorListener(e,n||!1)})}attachAudioListener(e,t,n){this.l._attachAudioListener||console.warn(`Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?`),gO(this,e,(e,n)=>{e=new Float32Array(e.buffer,e.byteOffset,e.length/4),t(e,n)}),J(this,e,e=>{this.l._attachAudioListener(e,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},yO=async(e,t,n,r,i)=>{if(t&&await fO(t),!self.ModuleFactory)throw Error(`ModuleFactory not set.`);var a,o=!1,s=!1;try{let e=self.ModuleFactory.wasmHash;if(n&&(await fO(n),!self.ModuleFactory))throw Error(`ModuleFactory not set.`);let r=self.ModuleFactory;var c=self.Module;if(s=!0,self.ModuleFactory=void 0,o=!0,i&&i.crossOriginStorage!==void 0&&!1!==i.crossOriginStorage&&!i.instantiateWasm&&!c?.instantiateWasm){let n=i,r=typeof n.locateFile==`function`?e=>n.locateFile(e):void 0;(a=await async function(e){var t=!1===e.scope?void 0:e.scope;if(t!==void 0&&aO()){if(e.wasmHash){e=await uO(function(e,t){var n=e?.split(/[?#]/)[0],r=n?.slice(n.lastIndexOf(`/`)+1),i=r&&/\.m?js$/.test(r)?r.replace(/\.m?js$/,`.wasm`):`module.wasm`;return t?t(i):e&&n!==void 0?(e=e.slice(n.length),r&&/\.m?js$/.test(r)?`${n.replace(/\.m?js$/,`.wasm`)}${e}`:`${n.slice(0,n.lastIndexOf(`/`)+1)}${i}${e}`):i}(e.La,e.locateFile),e.wasmHash,t,`Failed to fetch Wasm binary:`);var n,r=await WebAssembly.compile(sO(e)),i=!1;return(e=new Promise((e,t)=>{n=t})).catch(()=>{}),{instantiateWasm:(e,t)=>{var a=r;return i||!a||(async()=>{try{let n=await WebAssembly.instantiate(a,e);i||t(n,a)}catch(e){i||n?.(e)}finally{r=n=void 0}})(),{}},Ea:e,cancel(){i=!0,r=n=void 0}}}console.warn(`crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.`)}}({scope:i.crossOriginStorage,wasmHash:e,La:t?.toString(),locateFile:r}))&&(i={...n,...r?{locateFile:r}:{},instantiateWasm:a.instantiateWasm})}c&&i&&(c.locateFile=i.locateFile,i.mainScriptUrlOrBlob&&(c.mainScriptUrlOrBlob=i.mainScriptUrlOrBlob),i.instantiateWasm&&(c.instantiateWasm=i.instantiateWasm));let u=r(c??i);var l=a?await Promise.race([u,a.Ea]):await u}finally{a?.cancel(),o||(self.ModuleFactory=void 0),(!s||c!==void 0&&self.Module===c)&&(self.Module=void 0)}return new e(l,r)};function bO(e){return class extends e{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey==`function`){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function xO(e){return class extends e{Ha(){this.l._registerModelResourcesGraphService()}}}var SO=bO(xO(vO)),CO=class extends SO{};async function wO(e,t,n,r){return function(e,t){t=t.runningMode??``;var n=e.h.ha();e.j=iO(e.D(),t,n)}(e=await yO(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:e=>e.endsWith(`.wasm`)?n.wasmBinaryPath.toString():n.assetBinaryPath&&e.endsWith(`.data`)?n.assetBinaryPath.toString():e,...n.crossOriginStorage===void 0?{}:{crossOriginStorage:n.crossOriginStorage}}),r),await e.C(r),e}async function TO(e,t,n,r){return wO(e,t,n,r)}function EO(e,t,n){try{e.h.l.FS_unlink(`/${n}`)}catch{}e.h.l.FS_createDataFile(`/`,n,t,!0,!1,!0),ek(e,`/${n}`)}function ek(e,t){var n=fb(e.baseOptions,xw,1)||new xw;typeof t==`string`?(V(n,2,c3(t)),V(n,1)):t instanceof Uint8Array&&(V(n,1,t2(t,!1)),V(n,2)),H(e.baseOptions,0,1,n)}function tk(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(t>1)throw Error(`Encountered multiple errors: `+e.K.map(e=>e.message).join(`, `))}finally{e.K=[]}}function Y(e,t){e.H=Math.max(e.H,t)}function nk(e,t){e.F=new uC,Tb(e.F,2,`PassThroughCalculator`),cC(e.F,`free_memory`),lC(e.F,`free_memory_unused_out`),hC(t,`free_memory`),mC(t,e.F)}function rk(e,t){cC(e.F,t),lC(e.F,t+`_unused_out`)}function ik(e){e.h.addBoolToStream(!0,`free_memory`,e.H)}var ak=class{constructor(e){this.h=e,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(e,t=!0,n=!1,r=!1){if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error(`Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer`);var i=e.baseOptions?function(e){var t=!1===e.crossOriginStorage?void 0:e.crossOriginStorage;if(e.modelAssetSha256!==void 0){if(typeof e.modelAssetSha256!=`string`||e.modelAssetSha256.length===0)throw Error(`baseOptions.modelAssetSha256 must be a non-empty string.`);var n=e.modelAssetSha256.toLowerCase()}var r=!!e.modelAssetPath;if(e=!!e.modelAssetBuffer,n!==void 0&&!r)throw Error(`baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.`);if(t!==void 0){if(e)throw Error(`baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.`);if(!r)throw Error(`baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.`);if(n===void 0)throw Error(`baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.`)}return{wa:n,scope:t}}(e.baseOptions):{};if(t){let t=e.baseOptions||{};if(!(fb(this.baseOptions,xw,1)?.h()||fb(this.baseOptions,xw,1)?.i()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error(`Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set`);(function(e,t,n=!1){var r=fb(e.baseOptions,yw,3);if(!r){var i=r=new yw,a=new tC;gb(i,4,bw,a)}`delegate`in t&&(t.delegate===`GPU`?(t=r,i=new xS,gb(t,2,bw,i)):(t=r,i=new tC,gb(t,4,bw,i))),n&&(n=r.i(),t=r.h()||!0===n?.h(),n=new TS,t?H(n,0,9,t=new wS):H(n,0,8,t=new CS),gb(r,6,bw,n)),H(e.baseOptions,0,3,r)})(this,t,r);let a=n?`model.litertlm`:`model.dat`;if(t.modelAssetPath)return i.scope!==void 0&&i.wa!==void 0?uO(t.modelAssetPath.toString(),i.wa,i.scope).then(e=>{EO(this,e,a),this.o(),this.J()}):fetch(t.modelAssetPath.toString()).then(e=>{if(e.ok)return e.arrayBuffer();throw Error(`Failed to fetch model: ${t.modelAssetPath} (${e.status})`)}).then(e=>{EO(this,new Uint8Array(e),a),this.o(),this.J()});if(t.modelAssetBuffer instanceof Uint8Array)n?EO(this,t.modelAssetBuffer,a):ek(this,t.modelAssetBuffer);else if(t.modelAssetBuffer)return async function(e){for(var t=[],n=0;;){let{done:r,value:i}=await e.read();if(r)break;t.push(i),n+=i.length}if(t.length===0)return new Uint8Array;if(t.length===1)return t[0];e=new Uint8Array(n),n=0;for(let r of t)e.set(r,n),n+=r.length;return e}(t.modelAssetBuffer).then(e=>{n?EO(this,e,a):ek(this,e),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var e;if(this.h.ga(t=>{e=yC(t)}),!e)throw Error(`Failed to retrieve CalculatorGraphConfig`);return e}setGraph(e,t){this.h.attachErrorListener((e,t)=>{this.K.push(Error(t))}),this.h.Ha(),this.h.setGraph(e,t),this.j?.ja(),this.F=void 0,this.H=0,tk(this)}finishProcessing(e){this.h.finishProcessing(),tk(this),this.j&&e!==void 0&&this.j.ma(e)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};ak.prototype.close=ak.prototype.close;var ok=[`shader-f16`,`subgroups`],sk=[`maxBufferSize`,`maxStorageBufferBindingSize`,`maxStorageBuffersPerShaderStage`,`maxComputeWorkgroupStorageSize`,`maxTextureDimension2D`];async function ck(e){var t=typeof navigator<`u`?navigator.gpu:void 0;e=function(e){e=[e];var t=globalThis.Module;return typeof t==`object`&&t&&e.push(t),e}(e);var n=e[0].preinitializedWebGPUDevice;if(!n){if(!t)return!1;try{let e=await t.requestAdapter({powerPreference:`high-performance`});if(!e||function(e){return!!e.isFallbackAdapter||(e=e.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${e?.vendor??``} ${e?.architecture??``} ${e?.description??``}`))}(e))return!1;t={};let r=e.limits;for(let e of sk){let n=r[e];typeof n==`number`&&(t[e]=n)}if(!(n=await e.requestDevice({requiredFeatures:ok.filter(t=>e.features.has(t)),requiredLimits:t})).adapterInfo&&e.info)try{Object.defineProperty(n,"adapterInfo",{value:e.info,writable:!0,configurable:!0})}catch{}}catch(e){return console.warn(`WebGPU device initialization failed:`,e),!1}}for(let t of e)t.preinitializedWebGPUDevice=n;return!0}function lk(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}var uk=class{constructor(e,t,n,r){this.h=e,this.j=t,this.o=n,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function dk(e,t,n){var r=e.h;if(n=lk(r.createShader(n),`Failed to create WebGL shader`),r.shaderSource(n,t),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${r.getShaderInfoLog(n)}`);return r.attachShader(e.j,n),n}function fk(e,t){var n=e.h,r=lk(n.createVertexArray(),`Failed to create vertex array`);n.bindVertexArray(r);var i=lk(n.createBuffer(),`Failed to create buffer`);n.bindBuffer(n.ARRAY_BUFFER,i),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var a=lk(n.createBuffer(),`Failed to create buffer`);return n.bindBuffer(n.ARRAY_BUFFER,a),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new uk(n,r,i,a)}function pk(e,t){if(e.h){if(t!==e.h)throw Error(`Cannot change GL context once initialized`)}else e.h=t}function mk(e,t,n,r){return pk(e,t),e.j||(e.o(),e.H()),n?(e.m||(e.m=fk(e,!0)),n=e.m):(e.F||(e.F=fk(e,!1)),n=e.F),t.useProgram(e.j),n.bind(),e.i(),e=r(),n.h.bindVertexArray(null),e}function hk(e,t,n){return pk(e,t),e=lk(t.createTexture(),`Failed to create texture`),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function gk(e,t,n){pk(e,t),e.D||=lk(t.createFramebuffer(),`Failed to create framebuffe.`),t.bindFramebuffer(t.FRAMEBUFFER,e.D),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function _k(e){e.h?.bindFramebuffer(e.h.FRAMEBUFFER,null)}var vk=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var e=this.h;if(this.j=lk(e.createProgram(),`Failed to create WebGL program`),this.U=dk(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.R=dk(this,this.A(),e.FRAGMENT_SHADER),e.linkProgram(this.j),!e.getProgramParameter(this.j,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.j)}`);this.K=e.getAttribLocation(this.j,`aVertex`),this.J=e.getAttribLocation(this.j,`aTex`)}H(){}i(){}close(){if(this.j){let e=this.h;e.deleteProgram(this.j),e.deleteShader(this.U),e.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},yk=class extends vk{A(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}H(){var e=this.h;e.activeTexture(e.TEXTURE1),this.u=hk(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.v=hk(this,e,e.NEAREST)}o(){super.o();var e=this.h;this.I=lk(e.getUniformLocation(this.j,`backgroundTexture`),`Uniform location`),this.M=lk(e.getUniformLocation(this.j,`colorMappingTexture`),`Uniform location`),this.L=lk(e.getUniformLocation(this.j,`maskTexture`),`Uniform location`)}i(){super.i();var e=this.h;e.uniform1i(this.L,0),e.uniform1i(this.I,1),e.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},bk=class extends vk{A(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}H(){var e=this.h;e.activeTexture(e.TEXTURE1),this.v=hk(this,e),e.activeTexture(e.TEXTURE2),this.u=hk(this,e)}o(){super.o();var e=this.h;this.L=lk(e.getUniformLocation(this.j,`defaultTexture`),`Uniform location`),this.I=lk(e.getUniformLocation(this.j,`overlayTexture`),`Uniform location`),this.G=lk(e.getUniformLocation(this.j,`maskTexture`),`Uniform location`)}i(){super.i();var e=this.h;e.uniform1i(this.G,0),e.uniform1i(this.L,1),e.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function xk(e,t){switch(t){case 0:return e.h.find(e=>e instanceof Uint8Array);case 1:return e.h.find(e=>e instanceof Float32Array);case 2:return e.h.find(e=>typeof WebGLTexture<`u`&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function Sk(e){var t=xk(e,1);if(!t){if(t=xk(e,0))t=new Float32Array(t).map(e=>e/255);else{t=new Float32Array(e.width*e.height);let r=wk(e);var n=Ek(e);if(gk(n,r,Ck(e)),`iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod`.split(`;`).includes(navigator.platform)||navigator.userAgent.includes(`Mac`)&&`document`in self&&`ontouchend`in self.document){n=new Float32Array(e.width*e.height*4),r.readPixels(0,0,e.width,e.height,r.RGBA,r.FLOAT,n);for(let e=0,r=0;e<t.length;++e,r+=4)t[e]=n[r]}else r.readPixels(0,0,e.width,e.height,r.RED,r.FLOAT,t)}e.h.push(t)}return t}function Ck(e){var t=xk(e,2);if(!t){let n=wk(e);t=eA(e);let r=Sk(e),i=Tk(e);n.texImage2D(n.TEXTURE_2D,0,i,e.width,e.height,0,n.RED,n.FLOAT,r),tA(e)}return t}function wk(e){if(!e.canvas)throw Error(`Conversion to different image formats require that a canvas is passed when initializing the image.`);return e.i||=lk(e.canvas.getContext(`webgl2`),`You cannot use a canvas that is already bound to a different type of rendering context.`),e.i}function Tk(e){if(e=wk(e),!nA){if(e.getExtension(`EXT_color_buffer_float`)&&e.getExtension(`OES_texture_float_linear`)&&e.getExtension(`EXT_float_blend`))nA=e.R32F;else{if(!e.getExtension(`EXT_color_buffer_half_float`))throw Error(`GPU does not fully support 4-channel float32 or float16 formats`);nA=e.R16F}}return nA}function Ek(e){return e.o||=new vk,e.o}function eA(e){var t=wk(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=xk(e,2);return n||(n=hk(Ek(e),t,e.v?t.LINEAR:t.NEAREST),e.h.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function tA(e){e.i.bindTexture(e.i.TEXTURE_2D,null)}var nA,rA=class{constructor(e,t,n,r,i,a,o){this.h=e,this.v=t,this.m=n,this.canvas=r,this.o=i,this.width=a,this.height=o,this.m&&--iA===0&&console.error(`You seem to be creating MPMask instances without invoking .close(). This leaks resources.`)}J(){return!!xk(this,0)}H(){return!!xk(this,1)}D(){return!!xk(this,2)}A(){return(t=xk(e=this,0))||(t=Sk(e),t=new Uint8Array(t.map(e=>Math.round(255*e))),e.h.push(t)),t;var e,t}u(){return Sk(this)}j(){return Ck(this)}F(){var e=[];for(let t of this.h){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let e=wk(this),t=Ek(this);e.activeTexture(e.TEXTURE1),n=hk(t,e,this.v?e.LINEAR:e.NEAREST),e.bindTexture(e.TEXTURE_2D,n);let r=Tk(this);e.texImage2D(e.TEXTURE_2D,0,r,this.width,this.height,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),gk(t,e,n),mk(t,e,!1,()=>{eA(this),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),tA(this)}),_k(t),tA(this)}}e.push(n)}return new rA(e,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&wk(this).deleteTexture(xk(this,2)),iA=-1}};rA.prototype.close=rA.prototype.close,rA.prototype.clone=rA.prototype.F,rA.prototype.getAsWebGLTexture=rA.prototype.j,rA.prototype.getAsFloat32Array=rA.prototype.u,rA.prototype.getAsUint8Array=rA.prototype.A,rA.prototype.hasWebGLTexture=rA.prototype.D,rA.prototype.hasFloat32Array=rA.prototype.H,rA.prototype.hasUint8Array=rA.prototype.J;var iA=250,aA={color:`white`,lineWidth:4,radius:6};function oA(e){return{...aA,fillColor:(e||={}).color,...e}}function sA(e,t){return e instanceof Function?e(t):e}function cA(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function lA(e){if(!e.i)throw Error(`CPU rendering requested but CanvasRenderingContext2D not provided.`);return e.i}function uA(e){if(!e.v)throw Error(`GPU rendering requested but WebGL2RenderingContext not provided.`);return e.v}function dA(e,t,n){if(t.D())n(t.j());else{let r=t.H()?t.u():t.A();e.o=e.o??new vk;let i=uA(e);n((e=new rA([r],t.v,!1,i.canvas,e.o,t.width,t.height)).j()),e.close()}}function fA(e,t,n,r){var i=(e.h||=new yk,e.h),a=uA(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;mk(i,a,!0,()=>{(function(e,t,n,r){var i=e.h;if(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,e.u),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n),e.G&&function(e,t){if(e!==t)return!1;e=e.entries(),t=t.entries();for(let[n,r]of e){e=n;let i=r,a=t.next();if(a.done)return!1;let[o,s]=a.value;if(e!==o||i[0]!==s[0]||i[1]!==s[1]||i[2]!==s[2]||i[3]!==s[3])return!1}return!!t.next().done}(e.G,r))i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,e.v);else{e.G=r;let t=Array(1024).fill(0);r.forEach((e,n)=>{if(e.length!==4)throw Error(`Color at index ${n} is not a four-channel value.`);t[4*n]=e[0],t[4*n+1]=e[1],t[4*n+2]=e[2],t[4*n+3]=e[3]}),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,e.v),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,256,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(t))}})(i,t,o,r),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLE_FAN,0,4);var e=i.h;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null)})}function pA(e,t,n,r){var i,a=uA(e),o=((i=e).j||(i.j=new bk),i.j),s=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,c=Array.isArray(r)?new ImageData(new Uint8ClampedArray(r),1,1):r;mk(o,a,!0,()=>{var e=o.h;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,o.v),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,o.u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLE_FAN,0,4),a.bindTexture(a.TEXTURE_2D,null),(e=o.h).activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null)})}var mA=class{constructor(e,t){typeof CanvasRenderingContext2D<`u`&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.i=e,this.v=t):this.v=e}A(e,t){if(e){var n=lA(this);t=oA(t),n.save();var r=n.canvas,i=0;for(let a of e)n.fillStyle=sA(t.fillColor,{index:i,from:a}),n.strokeStyle=sA(t.color,{index:i,from:a}),n.lineWidth=sA(t.lineWidth,{index:i,from:a}),(e=new Path2D).arc(a.x*r.width,a.y*r.height,sA(t.radius,{index:i,from:a}),0,2*Math.PI),n.fill(e),n.stroke(e),++i;n.restore()}}u(e,t,n){if(e&&t){var r=lA(this);n=oA(n),r.save();var i=r.canvas,a=0;for(let o of t){r.beginPath(),t=e[o.start];let s=e[o.end];t&&s&&(r.strokeStyle=sA(n.color,{index:a,from:t,to:s}),r.lineWidth=sA(n.lineWidth,{index:a,from:t,to:s}),r.moveTo(t.x*i.width,t.y*i.height),r.lineTo(s.x*i.width,s.y*i.height)),++a,r.stroke()}r.restore()}}D(e,t){var n=lA(this);t=oA(t),n.save(),n.beginPath(),n.lineWidth=sA(t.lineWidth,{}),n.strokeStyle=sA(t.color,{}),n.fillStyle=sA(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}m(e,t,n=[0,0,0,255]){this.i?function(e,t,n,r){var i=uA(e);dA(e,t,t=>{fA(e,t,n,r),(t=lA(e)).drawImage(i.canvas,0,0,t.canvas.width,t.canvas.height)})}(this,e,n,t):fA(this,e.j(),n,t)}F(e,t,n){this.i?function(e,t,n,r){var i=uA(e);dA(e,t,t=>{pA(e,t,n,r),(t=lA(e)).drawImage(i.canvas,0,0,t.canvas.width,t.canvas.height)})}(this,e,t,n):pA(this,e.j(),t,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function hA(e,t){switch(t){case 0:return e.h.find(e=>e instanceof ImageData);case 1:return e.h.find(e=>typeof ImageBitmap<`u`&&e instanceof ImageBitmap);case 2:return e.h.find(e=>typeof WebGLTexture<`u`&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function gA(e){var t=hA(e,0);if(!t){t=vA(e);let n=yA(e),r=new Uint8Array(e.width*e.height*4);gk(n,t,_A(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,r),_k(n),t=new ImageData(new Uint8ClampedArray(r.buffer),e.width,e.height),e.h.push(t)}return t}function _A(e){var t=hA(e,2);if(!t){let n=vA(e);t=bA(e);let r=hA(e,1)||gA(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r),xA(e)}return t}function vA(e){if(!e.canvas)throw Error(`Conversion to different image formats require that a canvas is passed when initializing the image.`);return e.j||=lk(e.canvas.getContext(`webgl2`),`You cannot use a canvas that is already bound to a different type of rendering context.`),e.j}function yA(e){return e.i||=new vk,e.i}function bA(e){var t=vA(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=hA(e,2);return n||(n=hk(yA(e),t),e.h.push(n),e.o=!0),t.bindTexture(t.TEXTURE_2D,n),n}function xA(e){e.j.bindTexture(e.j.TEXTURE_2D,null)}function SA(e){var t=vA(e);return mk(yA(e),t,!0,()=>function(e,t){var n=e.canvas;if(n.width===e.width&&n.height===e.height)return t();var r=n.width,i=n.height;return n.width=e.width,n.height=e.height,e=t(),n.width=r,n.height=i,e}(e,()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error(`Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas`);return e.canvas.transferToImageBitmap()}))}mA.prototype.close=mA.prototype.close,mA.prototype.drawConfidenceMask=mA.prototype.F,mA.prototype.drawCategoryMask=mA.prototype.m,mA.prototype.drawBoundingBox=mA.prototype.D,mA.prototype.drawConnectors=mA.prototype.u,mA.prototype.drawLandmarks=mA.prototype.A,mA.lerp=function(e,t,n,r,i){return cA(r*(1-(e-t)/(n-t))+i*(1-(n-e)/(n-t)),r,i)},mA.clamp=cA;var CA=class{constructor(e,t,n,r,i,a,o){this.h=e,this.v=t,this.o=n,this.canvas=r,this.i=i,this.width=a,this.height=o,(this.v||this.o)&&--wA===0&&console.error(`You seem to be creating MPImage instances without invoking .close(). This leaks resources.`)}J(){return!!hA(this,0)}m(){return!!hA(this,1)}D(){return!!hA(this,2)}H(){return gA(this)}A(){var e=hA(this,1);return e||(_A(this),bA(this),e=SA(this),xA(this),this.h.push(e),this.v=!0),e}u(){return _A(this)}F(){var e=[];for(let t of this.h){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let e=vA(this),t=yA(this);e.activeTexture(e.TEXTURE1),n=hk(t,e),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this.width,this.height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),gk(t,e,n),mk(t,e,!1,()=>{bA(this),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),xA(this)}),_k(t),xA(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);_A(this),bA(this),n=SA(this),xA(this)}e.push(n)}return new CA(e,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&hA(this,1).close(),this.o&&vA(this).deleteTexture(hA(this,2)),wA=-1}};CA.prototype.close=CA.prototype.close,CA.prototype.clone=CA.prototype.F,CA.prototype.getAsWebGLTexture=CA.prototype.u,CA.prototype.getAsImageBitmap=CA.prototype.A,CA.prototype.getAsImageData=CA.prototype.H,CA.prototype.hasWebGLTexture=CA.prototype.D,CA.prototype.hasImageBitmap=CA.prototype.m,CA.prototype.hasImageData=CA.prototype.J;var wA=250;function TA(...e){return e.map(([e,t])=>({start:e,end:t}))}var EA,ej=xO((EA=bO(vO),class extends EA{get qa(){return this.l}Ba(e,t,n){J(this,t,t=>{var[r,i]=mO(this,e,t);this.qa._addBoundTextureAsImageToStream(t,r,i,n)})}sa(e,t){gO(this,e,t),J(this,e,e=>{this.qa._attachImageListener(e)})}ta(e,t){_O(this,e,t),J(this,e,e=>{this.qa._attachImageVectorListener(e)})}})),tj=class extends ej{};async function nj(e,t,n){return TO(e,n.canvas??(dO()?void 0:document.createElement(`canvas`)),t,n)}async function rj(e,t,n){var{O:r,value:i}=await tD(t,n,()=>eD());return nj(e,r,i)}async function ij(e,t,n){var{O:r,value:i}=await tD(t,n,()=>eD());return nj(e,r,{baseOptions:{modelAssetBuffer:i}})}async function aj(e,t,n){var{O:r,value:i}=await tD(t,n,()=>eD());return nj(e,r,{baseOptions:{modelAssetPath:i}})}function oj(e,t,n,r){if(e.j&&r!==void 0){var i=fb(e.baseOptions,yw,3);i?.h()||i?.i()?.h()?e.j.la(r):e.j.ka(r)}if(e.ca){if(i=new sw,n?.regionOfInterest){if(!e.Aa)throw Error(`This task doesn't support region-of-interest.`);let t=n.regionOfInterest;if(t.left>=t.right||t.top>=t.bottom)throw Error(`Expected RectF with left < right and top < bottom.`);if(t.left<0||t.top<0||t.right>1||t.bottom>1)throw Error(`Expected RectF values to be in [0,1].`);U(i,1,(t.left+t.right)/2),U(i,2,(t.top+t.bottom)/2),U(i,4,t.right-t.left),U(i,3,t.bottom-t.top)}else U(i,1,.5),U(i,2,.5),U(i,4,1),U(i,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error(`Expected rotation to be a multiple of 90°.`);if(U(i,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[e,r]=pO(t);n=xb(i,4)*e/r,U(i,4,xb(i,3)*r/e),U(i,3,n)}}e.h.addProtoToStream(i.h(),`mediapipe.NormalizedRect`,e.ca,r)}e.h.Ba(t,e.za,r??performance.now()),e.finishProcessing(r)}function sj(e,t,n){if(e.L)throw Error(`Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.`);oj(e,t,n,e.H+1)}function cj(e,t,n,r){if(!e.L)throw Error(`Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.`);oj(e,t,n,r)}function lj(e,t,n,r){var i=t.data,a=t.width,o=a*(t=t.height);if((i instanceof Uint8Array||i instanceof Float32Array)&&i.length!==o)throw Error(`Unsupported channel count: `+i.length/o);return e=new rA([i],n,!1,e.h.l.canvas,e.U,a,t),r?e.F():e}var uj=class extends ak{constructor(e,t,n,r){super(e),this.h=e,this.za=t,this.ca=n,this.Aa=r,this.U=new vk,this.L=!1}v(e,t=!0,n=!1,r=!1){if(`runningMode`in e&&(this.L=!!e.runningMode&&e.runningMode!==`IMAGE`,V(this.baseOptions,2,m4(this.L))),e.canvas!==void 0&&this.h.l.canvas!==e.canvas)throw Error(`You must create a new task to reset the canvas.`);return super.v(e,t,n,r)}close(){this.U.close(),super.close()}};uj.prototype.close=uj.prototype.close;var dj=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect_in`,!1),this.m={detections:[]},H(e=this.i=new Ew,0,1,t=new Sw),U(this.i,2,.5),U(this.i,3,.3)}D(){return`FaceDetector`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return`minDetectionConfidence`in e&&U(this.i,2,e.minDetectionConfidence??.5),`minSuppressionThreshold`in e&&U(this.i,3,e.minSuppressionThreshold??.3),this.v(e)}u(e,t){return this.m={detections:[]},sj(this,e,t),this.m}A(e,t,n){return this.m={detections:[]},cj(this,e,n,t),this.m}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect_in`),gC(e,`detections`);var t=new aC;y5(t,tT,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.face_detector.FaceDetectorGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect_in`),lC(n,`DETECTIONS:detections`),n.C(t),mC(e,n),this.h.attachProtoVectorListener(`detections`,(e,t)=>{for(let t of e)e=ew(t),this.m.detections.push(bE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`detections`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};dj.prototype.detectForVideo=dj.prototype.A,dj.prototype.detect=dj.prototype.u,dj.prototype.setOptions=dj.prototype.C,dj.createFromModelPath=function(e,t){return aj(dj,e,t)},dj.createFromModelBuffer=function(e,t){return ij(dj,e,t)},dj.createFromOptions=function(e,t){return rj(dj,e,t)};var fj=TA([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),pj=TA([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),mj=TA([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),hj=TA([474,475],[475,476],[476,477],[477,474]),gj=TA([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),_j=TA([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),vj=TA([469,470],[470,471],[471,472],[472,469]),yj=TA([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),bj=[...fj,...pj,...mj,...gj,..._j,...yj],xj=TA([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Sj(e){e.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Cj=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect`,!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,H(e=this.i=new iT,0,1,t=new Sw),this.A=new rT,H(this.i,0,3,this.A),this.u=new Ew,H(this.i,0,2,this.u),Cb(this.u,4,1),U(this.u,2,.5),U(this.A,2,.5),U(this.i,4,.5)}D(){return`FaceLandmarker`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return`numFaces`in e&&Cb(this.u,4,e.numFaces??1),`minFaceDetectionConfidence`in e&&U(this.u,2,e.minFaceDetectionConfidence??.5),`minTrackingConfidence`in e&&U(this.i,4,e.minTrackingConfidence??.5),`minFacePresenceConfidence`in e&&U(this.A,2,e.minFacePresenceConfidence??.5),`outputFaceBlendshapes`in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),`outputFacialTransformationMatrixes`in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.v(e)}G(e,t){return Sj(this),sj(this,e,t),this.m}I(e,t,n){return Sj(this),cj(this,e,n,t),this.m}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect`),gC(e,`face_landmarks`);var t=new aC;y5(t,oT,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect`),lC(n,`NORM_LANDMARKS:face_landmarks`),n.C(t),mC(e,n),this.h.attachProtoVectorListener(`face_landmarks`,(e,t)=>{for(let t of e)e=iw(t),this.m.faceLandmarks.push(xE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`face_landmarks`,e=>{Y(this,e)}),this.outputFaceBlendshapes&&(gC(e,`blendshapes`),lC(n,`BLENDSHAPES:blendshapes`),this.h.attachProtoVectorListener(`blendshapes`,(e,t)=>{if(this.outputFaceBlendshapes)for(let t of e)e=CC(t),this.m.faceBlendshapes.push(yE(e.h()??[]));Y(this,t)}),this.h.attachEmptyPacketListener(`blendshapes`,e=>{Y(this,e)})),this.outputFacialTransformationMatrixes&&(gC(e,`face_geometry`),lC(n,`FACE_GEOMETRY:face_geometry`),this.h.attachProtoVectorListener(`face_geometry`,(e,t)=>{if(this.outputFacialTransformationMatrixes)for(let t of e)(e=fb(e=nT(t),aw,2))&&this.m.facialTransformationMatrixes.push({rows:bb(e,1)??0,columns:bb(e,2)??0,data:E6(e,3,p4).slice()??[]});Y(this,t)}),this.h.attachEmptyPacketListener(`face_geometry`,e=>{Y(this,e)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};Cj.prototype.detectForVideo=Cj.prototype.I,Cj.prototype.detect=Cj.prototype.G,Cj.prototype.setOptions=Cj.prototype.C,Cj.createFromModelPath=function(e,t){return aj(Cj,e,t)},Cj.createFromModelBuffer=function(e,t){return ij(Cj,e,t)},Cj.createFromOptions=function(e,t){return rj(Cj,e,t)},Cj.FACE_LANDMARKS_LIPS=fj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS`,Cj.FACE_LANDMARKS_LIPS),Cj.FACE_LANDMARKS_LEFT_EYE=pj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE`,Cj.FACE_LANDMARKS_LEFT_EYE),Cj.FACE_LANDMARKS_LEFT_EYEBROW=mj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW`,Cj.FACE_LANDMARKS_LEFT_EYEBROW),Cj.FACE_LANDMARKS_LEFT_IRIS=hj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS`,Cj.FACE_LANDMARKS_LEFT_IRIS),Cj.FACE_LANDMARKS_RIGHT_EYE=gj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE`,Cj.FACE_LANDMARKS_RIGHT_EYE),Cj.FACE_LANDMARKS_RIGHT_EYEBROW=_j,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW`,Cj.FACE_LANDMARKS_RIGHT_EYEBROW),Cj.FACE_LANDMARKS_RIGHT_IRIS=vj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS`,Cj.FACE_LANDMARKS_RIGHT_IRIS),Cj.FACE_LANDMARKS_FACE_OVAL=yj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL`,Cj.FACE_LANDMARKS_FACE_OVAL),Cj.FACE_LANDMARKS_CONTOURS=bj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS`,Cj.FACE_LANDMARKS_CONTOURS),Cj.FACE_LANDMARKS_TESSELATION=xj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION`,Cj.FACE_LANDMARKS_TESSELATION);var wj=TA([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Tj(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Ej(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function eM(e,t=!0){var n=[];for(let i of e){var r=CC(i);e=[];for(let n of r.h())r=t&&bb(n,1)!=null?bb(n,1)??0:-1,e.push({score:xb(n,2)??0,index:r,categoryName:l3(x6(n,3))??``,displayName:l3(x6(n,4))??``});n.push(e)}return n}var tM=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect`,!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],H(e=this.m=new pT,0,1,t=new Sw),this.A=new fT,H(this.m,0,2,this.A),this.G=new dT,H(this.A,0,3,this.G),this.u=new uT,H(this.A,0,2,this.u),this.i=new lT,H(this.m,0,3,this.i),Cb(this.u,3,1),U(this.u,2,.5),U(this.A,4,.5),U(this.G,2,.5)}D(){return`GestureRecognizer`}get baseOptions(){return fb(this.m,Sw,1)}set baseOptions(e){H(this.m,0,1,e)}C(e){if(`numHands`in e&&Cb(this.u,3,e.numHands??1),`minHandDetectionConfidence`in e&&U(this.u,2,e.minHandDetectionConfidence??.5),`minTrackingConfidence`in e&&U(this.A,4,e.minTrackingConfidence??.5),`minHandPresenceConfidence`in e&&U(this.G,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new sT,n=t,r=_E(e.cannedGesturesClassifierOptions,fb(this.i,sT,3)?.i());H(n,0,2,r),H(this.i,0,3,t)}else`cannedGesturesClassifierOptions`in e&&fb(this.i,sT,3)?.h();return e.customGesturesClassifierOptions?(H(n=t=new sT,0,2,r=_E(e.customGesturesClassifierOptions,fb(this.i,sT,4)?.i())),H(this.i,0,4,t)):`customGesturesClassifierOptions`in e&&fb(this.i,sT,4)?.h(),this.v(e)}I(e,t){return Tj(this),sj(this,e,t),Ej(this)}M(e,t,n){return Tj(this),cj(this,e,n,t),Ej(this)}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect`),gC(e,`hand_gestures`),gC(e,`hand_landmarks`),gC(e,`world_hand_landmarks`),gC(e,`handedness`);var t=new aC;y5(t,vT,this.m);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect`),lC(n,`HAND_GESTURES:hand_gestures`),lC(n,`LANDMARKS:hand_landmarks`),lC(n,`WORLD_LANDMARKS:world_hand_landmarks`),lC(n,`HANDEDNESS:handedness`),n.C(t),mC(e,n),this.h.attachProtoVectorListener(`hand_landmarks`,(e,t)=>{for(let t of e)e=iw(t),this.landmarks.push(xE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`hand_landmarks`,e=>{Y(this,e)}),this.h.attachProtoVectorListener(`world_hand_landmarks`,(e,t)=>{for(let t of e)e=nw(t),this.worldLandmarks.push(SE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`world_hand_landmarks`,e=>{Y(this,e)}),this.h.attachProtoVectorListener(`hand_gestures`,(e,t)=>{this.gestures.push(...eM(e,!1)),Y(this,t)}),this.h.attachEmptyPacketListener(`hand_gestures`,e=>{Y(this,e)}),this.h.attachProtoVectorListener(`handedness`,(e,t)=>{this.handedness.push(...eM(e)),Y(this,t)}),this.h.attachEmptyPacketListener(`handedness`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};function nM(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}tM.prototype.recognizeForVideo=tM.prototype.M,tM.prototype.recognize=tM.prototype.I,tM.prototype.setOptions=tM.prototype.C,tM.createFromModelPath=function(e,t){return aj(tM,e,t)},tM.createFromModelBuffer=function(e,t){return ij(tM,e,t)},tM.createFromOptions=function(e,t){return rj(tM,e,t)},tM.HAND_CONNECTIONS=wj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS`,tM.HAND_CONNECTIONS);var rM=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect`,!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],H(e=this.i=new fT,0,1,t=new Sw),this.u=new dT,H(this.i,0,3,this.u),this.m=new uT,H(this.i,0,2,this.m),Cb(this.m,3,1),U(this.m,2,.5),U(this.u,2,.5),U(this.i,4,.5)}D(){return`HandLandmarker`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return`numHands`in e&&Cb(this.m,3,e.numHands??1),`minHandDetectionConfidence`in e&&U(this.m,2,e.minHandDetectionConfidence??.5),`minTrackingConfidence`in e&&U(this.i,4,e.minTrackingConfidence??.5),`minHandPresenceConfidence`in e&&U(this.u,2,e.minHandPresenceConfidence??.5),this.v(e)}A(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],sj(this,e,t),nM(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],cj(this,e,n,t),nM(this)}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect`),gC(e,`hand_landmarks`),gC(e,`world_hand_landmarks`),gC(e,`handedness`);var t=new aC;y5(t,yT,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect`),lC(n,`LANDMARKS:hand_landmarks`),lC(n,`WORLD_LANDMARKS:world_hand_landmarks`),lC(n,`HANDEDNESS:handedness`),n.C(t),mC(e,n),this.h.attachProtoVectorListener(`hand_landmarks`,(e,t)=>{for(let t of e)e=iw(t),this.landmarks.push(xE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`hand_landmarks`,e=>{Y(this,e)}),this.h.attachProtoVectorListener(`world_hand_landmarks`,(e,t)=>{for(let t of e)e=nw(t),this.worldLandmarks.push(SE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`world_hand_landmarks`,e=>{Y(this,e)}),this.h.attachProtoVectorListener(`handedness`,(e,t)=>{var n=this.handedness,r=n.push,i=[];for(let t of e){e=CC(t);let n=[];for(let t of e.h())n.push({score:xb(t,2)??0,index:bb(t,1)??0,categoryName:l3(x6(t,3))??``,displayName:l3(x6(t,4))??``});i.push(n)}r.call(n,...i),Y(this,t)}),this.h.attachEmptyPacketListener(`handedness`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};rM.prototype.detectForVideo=rM.prototype.G,rM.prototype.detect=rM.prototype.A,rM.prototype.setOptions=rM.prototype.C,rM.createFromModelPath=function(e,t){return aj(rM,e,t)},rM.createFromModelBuffer=function(e,t){return ij(rM,e,t)},rM.createFromOptions=function(e,t){return rj(rM,e,t)},rM.HAND_CONNECTIONS=wj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS`,rM.HAND_CONNECTIONS);var iM=TA([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function aM(e){e.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function oM(e){try{if(!e.G)return e.i;e.G(e.i)}finally{ik(e)}}function sM(e,t){e=iw(e),t.push(xE(e))}var cM=class extends uj{constructor(e,t){super(new tj(e,t),`input_frames_image`,null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,H(e=this.m=new CT,0,1,t=new Sw),this.M=new dT,H(this.m,0,2,this.M),this.ya=new bT,H(this.m,0,3,this.ya),this.u=new Ew,H(this.m,0,4,this.u),this.I=new rT,H(this.m,0,5,this.I),this.A=new xT,H(this.m,0,6,this.A),this.R=new ST,H(this.m,0,7,this.R),U(this.u,2,.5),U(this.u,3,.3),U(this.I,2,.5),U(this.A,2,.5),U(this.A,3,.3),U(this.R,2,.5),U(this.M,2,.5)}D(){return`HolisticLandmarker`}get baseOptions(){return fb(this.m,Sw,1)}set baseOptions(e){H(this.m,0,1,e)}C(e){return`minFaceDetectionConfidence`in e&&U(this.u,2,e.minFaceDetectionConfidence??.5),`minFaceSuppressionThreshold`in e&&U(this.u,3,e.minFaceSuppressionThreshold??.3),`minFacePresenceConfidence`in e&&U(this.I,2,e.minFacePresenceConfidence??.5),`outputFaceBlendshapes`in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),`minPoseDetectionConfidence`in e&&U(this.A,2,e.minPoseDetectionConfidence??.5),`minPoseSuppressionThreshold`in e&&U(this.A,3,e.minPoseSuppressionThreshold??.3),`minPosePresenceConfidence`in e&&U(this.R,2,e.minPosePresenceConfidence??.5),`outputPoseSegmentationMasks`in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),`minHandLandmarksConfidence`in e&&U(this.M,2,e.minHandLandmarksConfidence??.5),this.v(e)}ea(e,t,n){var r=typeof t==`function`?{}:t;return this.G=typeof t==`function`?t:n,aM(this),sj(this,e,r),oM(this)}xa(e,t,n,r){var i=typeof n==`function`?{}:n;return this.G=typeof n==`function`?n:r,aM(this),cj(this,e,i,t),oM(this)}o(){var e=new _C;hC(e,`input_frames_image`),gC(e,`pose_landmarks`),gC(e,`pose_world_landmarks`),gC(e,`face_landmarks`),gC(e,`left_hand_landmarks`),gC(e,`left_hand_world_landmarks`),gC(e,`right_hand_landmarks`),gC(e,`right_hand_world_landmarks`);var t=new aC,n=new gS;Tb(n,1,`type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions`),function(e,t){if(t!=null){if(Array.isArray(t))V(e,2,n6(t,0,i6));else{if(!(typeof t==`string`||t instanceof Cv||yv(t)))throw Error(`invalid value in Any.value field: `+t+` expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array`);ab(e,2,t2(t,!1),wv())}}}(n,this.m.h());var r=new uC;Tb(r,2,`mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph`),yb(r,8,gS,n),cC(r,`IMAGE:input_frames_image`),lC(r,`POSE_LANDMARKS:pose_landmarks`),lC(r,`POSE_WORLD_LANDMARKS:pose_world_landmarks`),lC(r,`FACE_LANDMARKS:face_landmarks`),lC(r,`LEFT_HAND_LANDMARKS:left_hand_landmarks`),lC(r,`LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks`),lC(r,`RIGHT_HAND_LANDMARKS:right_hand_landmarks`),lC(r,`RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks`),r.C(t),mC(e,r),nk(this,e),this.h.attachProtoListener(`pose_landmarks`,(e,t)=>{sM(e,this.i.poseLandmarks),Y(this,t)}),this.h.attachEmptyPacketListener(`pose_landmarks`,e=>{Y(this,e)}),this.h.attachProtoListener(`pose_world_landmarks`,(e,t)=>{var n=this.i.poseWorldLandmarks;e=nw(e),n.push(SE(e)),Y(this,t)}),this.h.attachEmptyPacketListener(`pose_world_landmarks`,e=>{Y(this,e)}),this.outputPoseSegmentationMasks&&(lC(r,`POSE_SEGMENTATION_MASK:pose_segmentation_mask`),rk(this,`pose_segmentation_mask`),this.h.sa(`pose_segmentation_mask`,(e,t)=>{this.i.poseSegmentationMasks=[lj(this,e,!0,!this.G)],Y(this,t)}),this.h.attachEmptyPacketListener(`pose_segmentation_mask`,e=>{this.i.poseSegmentationMasks=[],Y(this,e)})),this.h.attachProtoListener(`face_landmarks`,(e,t)=>{sM(e,this.i.faceLandmarks),Y(this,t)}),this.h.attachEmptyPacketListener(`face_landmarks`,e=>{Y(this,e)}),this.outputFaceBlendshapes&&(gC(e,`extra_blendshapes`),lC(r,`FACE_BLENDSHAPES:extra_blendshapes`),this.h.attachProtoListener(`extra_blendshapes`,(e,t)=>{var n=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(e=CC(e),n.push(yE(e.h()??[]))),Y(this,t)}),this.h.attachEmptyPacketListener(`extra_blendshapes`,e=>{Y(this,e)})),this.h.attachProtoListener(`left_hand_landmarks`,(e,t)=>{sM(e,this.i.leftHandLandmarks),Y(this,t)}),this.h.attachEmptyPacketListener(`left_hand_landmarks`,e=>{Y(this,e)}),this.h.attachProtoListener(`left_hand_world_landmarks`,(e,t)=>{var n=this.i.leftHandWorldLandmarks;e=nw(e),n.push(SE(e)),Y(this,t)}),this.h.attachEmptyPacketListener(`left_hand_world_landmarks`,e=>{Y(this,e)}),this.h.attachProtoListener(`right_hand_landmarks`,(e,t)=>{sM(e,this.i.rightHandLandmarks),Y(this,t)}),this.h.attachEmptyPacketListener(`right_hand_landmarks`,e=>{Y(this,e)}),this.h.attachProtoListener(`right_hand_world_landmarks`,(e,t)=>{var n=this.i.rightHandWorldLandmarks;e=nw(e),n.push(SE(e)),Y(this,t)}),this.h.attachEmptyPacketListener(`right_hand_world_landmarks`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};cM.prototype.detectForVideo=cM.prototype.xa,cM.prototype.detect=cM.prototype.ea,cM.prototype.setOptions=cM.prototype.C,cM.createFromModelPath=function(e,t){return aj(cM,e,t)},cM.createFromModelBuffer=function(e,t){return ij(cM,e,t)},cM.createFromOptions=function(e,t){return rj(cM,e,t)},cM.HAND_CONNECTIONS=wj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS`,cM.HAND_CONNECTIONS),cM.POSE_CONNECTIONS=iM,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS`,cM.POSE_CONNECTIONS),cM.FACE_LANDMARKS_LIPS=fj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS`,cM.FACE_LANDMARKS_LIPS),cM.FACE_LANDMARKS_LEFT_EYE=pj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE`,cM.FACE_LANDMARKS_LEFT_EYE),cM.FACE_LANDMARKS_LEFT_EYEBROW=mj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW`,cM.FACE_LANDMARKS_LEFT_EYEBROW),cM.FACE_LANDMARKS_LEFT_IRIS=hj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS`,cM.FACE_LANDMARKS_LEFT_IRIS),cM.FACE_LANDMARKS_RIGHT_EYE=gj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE`,cM.FACE_LANDMARKS_RIGHT_EYE),cM.FACE_LANDMARKS_RIGHT_EYEBROW=_j,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW`,cM.FACE_LANDMARKS_RIGHT_EYEBROW),cM.FACE_LANDMARKS_RIGHT_IRIS=vj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS`,cM.FACE_LANDMARKS_RIGHT_IRIS),cM.FACE_LANDMARKS_FACE_OVAL=yj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL`,cM.FACE_LANDMARKS_FACE_OVAL),cM.FACE_LANDMARKS_CONTOURS=bj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS`,cM.FACE_LANDMARKS_CONTOURS),cM.FACE_LANDMARKS_TESSELATION=xj,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION`,cM.FACE_LANDMARKS_TESSELATION);var lM=class extends uj{constructor(e,t){super(new tj(e,t),`input_image`,`norm_rect`,!0),this.m={classifications:[]},H(e=this.i=new ET,0,1,t=new Sw)}D(){return`ImageClassifier`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return H(this.i,0,2,_E(e,fb(this.i,hw,2))),this.v(e)}u(e,t){return this.m={classifications:[]},sj(this,e,t),this.m}A(e,t,n){return this.m={classifications:[]},cj(this,e,n,t),this.m}o(){var e=new _C;hC(e,`input_image`),hC(e,`norm_rect`),gC(e,`classifications`);var t=new aC;y5(t,eE,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.image_classifier.ImageClassifierGraph`),cC(n,`IMAGE:input_image`),cC(n,`NORM_RECT:norm_rect`),lC(n,`CLASSIFICATIONS:classifications`),n.C(t),mC(e,n),this.h.attachProtoListener(`classifications`,(e,t)=>{this.m=function(e){var t={classifications:mb(e,cw,1).map(e=>yE(fb(e,xC,4)?.h()??[],bb(e,2)??0,l3(x6(e,3))??``))};return function(e){return e==null?e:typeof e==`bigint`?(f2(e)?e=Number(e):(e=o4(64,e),e=f2(e)?Number(e):String(e)),e):g4(e)?typeof e==`number`?w4(e):t3(e):void 0}(x6(e,2,void 0,i3))!=null&&(t.timestampMs=vE(x6(e,2,void 0,i3)??y6)),t}(lw(e)),Y(this,t)}),this.h.attachEmptyPacketListener(`classifications`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};lM.prototype.classifyForVideo=lM.prototype.A,lM.prototype.classify=lM.prototype.u,lM.prototype.setOptions=lM.prototype.C,lM.createFromModelPath=function(e,t){return aj(lM,e,t)},lM.createFromModelBuffer=function(e,t){return ij(lM,e,t)},lM.createFromOptions=function(e,t){return rj(lM,e,t)};var uM=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect`,!0),this.i=new tE,this.embeddings={embeddings:[]},H(e=this.i,0,1,t=new Sw)}D(){return`ImageEmbedder`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){var t=this.i,n=fb(this.i,_w,2);return n=n?f6(n):new _w,e.l2Normalize===void 0?`l2Normalize`in e&&V(n,1):V(n,1,m4(e.l2Normalize)),e.quantize===void 0?`quantize`in e&&V(n,2):V(n,2,m4(e.quantize)),H(t,0,2,n),this.v(e)}m(e,t){return sj(this,e,t),this.embeddings}u(e,t,n){return cj(this,e,n,t),this.embeddings}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect`),gC(e,`embeddings_out`);var t=new aC;y5(t,nE,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect`),lC(n,`EMBEDDINGS:embeddings_out`),n.C(t),mC(e,n),this.h.attachProtoListener(`embeddings_out`,(e,t)=>{var n;e=mw(e),this.embeddings=(n=e,{embeddings:mb(n,fw,1).map(e=>{var t={headIndex:bb(e,3)??0,headName:l3(x6(e,4))??``};if(T6(e,1,pw))e=E6(e=Sb(e,uw,1,pw),1,p4),t.floatEmbedding=e.slice();else{let n=new Uint8Array;t.quantizedEmbedding=Sb(e,dw,2,pw)?.h()?.j()??n}return t}),timestampMs:vE(x6(n,2,void 0,i3)??y6)}),Y(this,t)}),this.h.attachEmptyPacketListener(`embeddings_out`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};uM.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=wE(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error(`Cannot compute cosine similarity between quantized and float embeddings.`);e=wE(CE(e.quantizedEmbedding),CE(t.quantizedEmbedding))}return e},uM.prototype.embedForVideo=uM.prototype.u,uM.prototype.embed=uM.prototype.m,uM.prototype.setOptions=uM.prototype.C,uM.createFromModelPath=function(e,t){return aj(uM,e,t)},uM.createFromModelBuffer=function(e,t){return ij(uM,e,t)},uM.createFromOptions=function(e,t){return rj(uM,e,t)};var dM=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};function fM(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function pM(e){try{let t=new dM(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.m)return t;e.m(t)}finally{ik(e)}}dM.prototype.close=dM.prototype.close;var mM=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect`,!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new sE,this.I=new rE,H(this.i,0,3,this.I),H(e=this.i,0,1,t=new Sw)}D(){return`ImageSegmenter`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return e.displayNamesLocale===void 0?`displayNamesLocale`in e&&V(this.i,2):V(this.i,2,c3(e.displayNamesLocale)),`outputCategoryMask`in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),`outputConfidenceMasks`in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.v(e)}J(){(function(e){var t=function(e){return mb(e,uC,1)}(e.ga()).filter(e=>(l3(x6(e,1))??``).includes(`mediapipe.tasks.TensorsToSegmentationCalculator`));if(e.u=[],t.length>1)throw Error(`The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.`);t.length===1&&(fb(t[0],aC,7)?.v()?.h()??new Map).forEach((t,n)=>{e.u[Number(n)]=l3(x6(t,1))??``})})(this)}segment(e,t,n){var r=typeof t==`function`?{}:t;return this.m=typeof t==`function`?t:n,fM(this),sj(this,e,r),pM(this)}G(e,t,n,r){var i=typeof n==`function`?{}:n;return this.m=typeof n==`function`?n:r,fM(this),cj(this,e,i,t),pM(this)}A(){return this.u}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect`);var t=new aC;y5(t,cE,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect`),n.C(t),mC(e,n),nk(this,e),this.outputConfidenceMasks&&(gC(e,`confidence_masks`),lC(n,`CONFIDENCE_MASKS:confidence_masks`),rk(this,`confidence_masks`),this.h.ta(`confidence_masks`,(e,t)=>{this.confidenceMasks=e.map(e=>lj(this,e,!0,!this.m)),Y(this,t)}),this.h.attachEmptyPacketListener(`confidence_masks`,e=>{this.confidenceMasks=[],Y(this,e)})),this.outputCategoryMask&&(gC(e,`category_mask`),lC(n,`CATEGORY_MASK:category_mask`),rk(this,`category_mask`),this.h.sa(`category_mask`,(e,t)=>{this.categoryMask=lj(this,e,!1,!this.m),Y(this,t)}),this.h.attachEmptyPacketListener(`category_mask`,e=>{this.categoryMask=void 0,Y(this,e)})),gC(e,`quality_scores`),lC(n,`QUALITY_SCORES:quality_scores`),this.h.attachFloatVectorListener(`quality_scores`,(e,t)=>{this.qualityScores=e,Y(this,t)}),this.h.attachEmptyPacketListener(`quality_scores`,e=>{this.categoryMask=void 0,Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};mM.prototype.getLabels=mM.prototype.A,mM.prototype.segmentForVideo=mM.prototype.G,mM.prototype.segment=mM.prototype.segment,mM.prototype.setOptions=mM.prototype.C,mM.createFromModelPath=function(e,t){return aj(mM,e,t)},mM.createFromModelBuffer=function(e,t){return ij(mM,e,t)},mM.createFromOptions=function(e,t){return rj(mM,e,t)};var hM={0:0,1:1,2:2,3:3};function gM(){return dO()?void 0:document.createElement(`canvas`)}var _M=class extends ak{constructor(e,t){super(new CO(e,t)),this.u=new vk,this.delegate=`CPU`,this.i=0,this.baseOptions=new Sw,this.A=this.m=0}D(){return`InteractiveSegmenter`}get l(){return this.h.l}C(e){return this.delegate=e.baseOptions?.delegate??`CPU`,super.v(e)}G(e){if(this.i===0)throw Error(`Segmenter is not initialized.`);var t;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(t=typeof ImageData<`u`&&e instanceof ImageData)){if(typeof e!=`object`||!e)t=!1;else{t=e.data;var n=e.width,r=e.height;t=Number.isInteger(n)&&n>0&&Number.isInteger(r)&&r>0&&(t instanceof Uint8ClampedArray||t instanceof Uint8Array)}}if(t)t=e.width,n=e.height,e=e.data;else{if([t,n]=pO(e),typeof OffscreenCanvas<`u`)r=new OffscreenCanvas(t,n);else{if(typeof document>`u`)throw Error(`Canvas is not supported in this environment.`);r=document.createElement(`canvas`)}if(r.width=t,r.height=n,!(r=r.getContext(`2d`)))throw Error(`Canvas 2D context is not supported in this environment.`);r.drawImage(e,0,0),e=r.getImageData(0,0,t,n).data}if(!e)throw Error(`Unsupported image source or failed to extract image pixels.`);r=function({Ga:e,width:t,height:n}){if(t<=0||n<=0)throw Error(`Invalid image dimensions: ${t}x${n}. Dimensions must be positive.`);if(e%(t*n)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${e} is not a multiple of the number of pixels (${t*n}).`);if((e/=t*n)!==4&&e!==3&&e!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${e}. Expected 1, 3, or 4.`);return e}({Ga:e.length,width:t,height:n});var i=this.l._malloc(e.length);if(this.l.HEAPU8.set(e,i),this.m=i,!this.l._interactive_segmenter_set_image(this.i,i,t,n,r))throw Error(`Failed to set image on native engine.`)}segment(e){if(this.i===0)throw Error(`Segmenter is not initialized.`);var t=function(e){e=e.map(({isCompleted:e,brushMode:t,point:n})=>{t=hM[t]??0,n=n.map(({x:e,y:t})=>{var n=new lE;return ab(n,1,e==null?e:f4(e),0),ab(n,2,t==null?t:f4(t),0),n});var r=new uE;return ab(r,3,m4(e),!1),ab(r,1,_4(t),0),_b(r,2,n),r});var t=new dE;return _b(t,1,e),fE(t)}(e);e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e);var n=this.l._malloc(12),r=n+4,i=n+8,a=0,o=this.A++;try{if(this.j&&(this.delegate===`GPU`?this.j.la(o):this.j.ka(o)),(a=this.l._interactive_segmenter_segment(this.i,e,t.length,n,r,i))===0)throw Error(`Segmentation failed.`);this.j?.ma(o);let c=this.l.HEAPU32[n/4],l=this.l.HEAPU32[r/4];var s=new Float32Array(this.l.HEAPU8.buffer,a,this.l.HEAPU32[i/4]/4);let u=new Float32Array(s);if(s=c*l,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==s)throw Error(`Unsupported channel count: `+u.length/s);return new rA([u],!0,!1,this.h.l.canvas??void 0,this.u,c,l)}finally{e!==0&&this.l._free(e),n!==0&&this.l._free(n),a!==0&&this.l._free(a)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var e=new yw;if(this.delegate===`GPU`){var t=new xS;gb(e,2,bw,t)}else Cb(t=new rC,1,4),gb(e,1,bw,t);if(H(this.baseOptions,0,3,e),e=Tw(this.baseOptions),t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t),this.i=this.l._interactive_segmenter_create(t,e.length),this.l._free(t),this.i===0)throw Error(`Failed to create native InteractiveSegmenter engine.`);this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function vM(e){var t=e.modelAssetBuffer;if(e=e.modelAssetPath,t&&e)throw Error(`Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.`);if(t instanceof Uint8Array)return t;if(t)return async function(e){for(var t=[],n=0;;){let{done:r,value:i}=await e.read();if(r)break;t.push(i),n+=i.byteLength}e=new Uint8Array(n),n=0;for(let r of t)e.set(r,n),n+=r.byteLength;return e}(t);if(!e)throw Error(`Specify either baseOptions.modelAssetPath or modelAssetBuffer.`);if(!(t=await fetch(e.toString())).ok)throw Error(`Failed to fetch model (${t.status}): ${e}`);return new Uint8Array(await t.arrayBuffer())}function yM(e,t){if(!Number.isInteger(t)||t<=0||t>2**31-1)throw Error(`Cannot allocate ${t} bytes of Wasm memory.`);if(!(e=e._malloc(t)))throw Error(`Failed to allocate ${t} bytes of Wasm memory.`);return e}function bM(e){if(!Number.isInteger(e)||e<-(2**31)||e>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${e}.`)}async function xM(e,t){var n=t.baseOptions??{},r=function(e){if((e??=`GPU`)!==`CPU`&&e!==`GPU`)throw Error(`Unsupported delegate: ${String(e)}`);return e}(n.delegate),i=t.gpuOptions?.device,a=function(e){switch(e){case`NONE`:return 0;case`OBJECT_MASKS`:return 1;case`CATEGORY_MASK`:return 2;default:throw Error(`Unsupported maskType: ${e}`)}}(t.maskType??`OBJECT_MASKS`),o=t.maskColors??[];for(var s of o)if(s.length!==4)throw Error(`Each maskColors entry must be [r, g, b, a].`);if((n=await vM(n)).byteLength===0)throw Error(`The model asset is empty.`);(s=await yO(nN,e.wasmLoaderPath,null,null,{locateFile:t=>t.endsWith(`.wasm`)?e.wasmBinaryPath.toString():t})).delegate=r,s.i=iO(`MaskTracker`,`VIDEO`,s.ha());var c=s.h,l=0,u=0;try{if(r===`GPU`&&i)c.preinitializedWebGPUDevice=i;else if(r===`GPU`){let e=c.preinitializedWebGPUDevice!==void 0;if(!await ck(c))throw Error(`The GPU delegate needs WebGPU on a hardware GPU, which is not available.`);e||(s.u=c.preinitializedWebGPUDevice??null)}if(l=yM(c,n.byteLength),c.HEAPU8.set(n,l),o.length>0)for(u=yM(c,4*o.length*4),i=0;i<o.length;++i)c.HEAPF32.set(o[i],(u>>2)+4*i);let e=await c.ccall(`mask_tracker_create`,`number`,`number number number number number number number`.split(` `),[l,n.byteLength,+(r===`GPU`),a,!1===t.enableRoiTracking?0:1,u,o.length],{async:!0});if(!e)throw Error(`MaskTracker.create failed: ${SM(s)}`);return s.handle=e,s.i.ja(),s}catch(e){try{s.i.close()}finally{CM(s)}throw e}finally{l&&c._free(l),u&&c._free(u)}}function SM(e,t=0){return e.D.splice(t).join(` `)||`Unknown error`}function CM(e){var t=e.u;t&&(e.u=null,(e=e.h).preinitializedWebGPUDevice===t&&(e.preinitializedWebGPUDevice=void 0),(e=typeof(e=globalThis.Module)==`object`&&e!==null?e:null)?.preinitializedWebGPUDevice===t&&(e.preinitializedWebGPUDevice=void 0),t.destroy())}function wM(e,t,n,r,i){var a=e.D.length;if(n=e.h.ccall(n,`number`,r,i),e=SM(e,a),!n)throw Error(`${t} failed: ${e}`)}function TM(e){if(!e.handle||e.m)throw Error(`MaskTracker is closed.`)}function EM(e,t,n,r,i){var a=i.positivePoints??[],o=i.negativePoints??[],s=a.length+o.length,c=0;try{if(s>0){let t=(c=yM(e.h,3*s*4))>>2;for(let n=0;n<a.length;++n)e.h.HEAPF32[t]=a[n].x,e.h.HEAPF32[t+1]=a[n].y,e.h.HEAPF32[t+2]=1,t+=3;for(a=0;a<o.length;++a)e.h.HEAPF32[t]=o[a].x,e.h.HEAPF32[t+1]=o[a].y,e.h.HEAPF32[t+2]=0,t+=3}let l=i.box;wM(e,t,n,`number number number number number number number number number`.split(` `),[e.handle,r,c,s,+!!l,l?l.left:0,l?l.top:0,l?l.right:0,l?l.bottom:0])}finally{c&&e.h._free(c)}}function eN(e,t,n,r,i){var a=i.positiveStrokes??[];i=i.negativeStrokes??[];var o=[...a,...i],s=0;for(var c of o)s+=c.points.length;var l=c=0;try{o.length>0&&(c=yM(e.h,4*o.length)),s>0&&(l=yM(e.h,2*s*4)),s=l>>2;for(let t=0;t<o.length;++t){let n=o[t].points;e.h.HEAP32[(c>>2)+t]=n.length;for(let t of n)e.h.HEAPF32[s]=t.x,e.h.HEAPF32[s+1]=t.y,s+=2}wM(e,t,n,`number number number number number number`.split(` `),[e.handle,r,l,c,a.length,i.length])}finally{c&&e.h._free(c),l&&e.h._free(l)}}function tN(e){if(!e.H){e.H=!0;try{if(e.j&&(e.h._free(e.j),e.j=0,e.F=0),e.handle){let t=e.handle;e.handle=0,e.h.ccall(`mask_tracker_close`,null,[`number`],[t])}}finally{try{e.i?.ia(),e.i?.close()}finally{CM(e)}}}}_M.prototype.close=_M.prototype.close,_M.prototype.segment=_M.prototype.segment,_M.prototype.setImage=_M.prototype.G,_M.prototype.setOptions=_M.prototype.C,_M.createFromModelPath=async function(e,t){var{O:n,value:r}=await tD(e,t,()=>eD());return TO(_M,gM(),n,{baseOptions:{modelAssetPath:r}})},_M.createFromModelBuffer=async function(e,t){var{O:n,value:r}=await tD(e,t,()=>eD());return TO(_M,gM(),n,{baseOptions:{modelAssetBuffer:r}})},_M.createFromOptions=async function(e,t){var{O:n,value:r}=await tD(e,t,()=>eD());return e=r.canvas??gM(),TO(_M,e,n,r)};var nN=class{constructor(e){this.handle=0,this.delegate=`GPU`,this.J=0,this.u=null,this.U=new EE,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=e,this.h.errorListener=(e,t)=>{this.D.push(t)}}G(e,t){TM(this),bM(e),EM(this,`addObject(${e})`,`mask_tracker_add_object`,e,t)}L(e,t){TM(this),bM(e),eN(this,`addObjectFromStrokes(${e})`,`mask_tracker_add_object_from_strokes`,e,t)}ca(e,t){TM(this),bM(e),EM(this,`updateObject(${e})`,`mask_tracker_update_object`,e,t)}ea(e,t){TM(this),bM(e),eN(this,`updateObjectFromStrokes(${e})`,`mask_tracker_update_object_from_strokes`,e,t)}M(){return TM(this),this.h.ccall(`mask_tracker_supports_strokes`,`number`,[`number`],[this.handle])!==0}I(e){TM(this),bM(e),wM(this,`removeObject(${e})`,`mask_tracker_remove_object`,[`number`,`number`],[this.handle,e])}K(){TM(this),wM(this,`reset()`,`mask_tracker_reset`,[`number`],[this.handle])}async R(e,t){if(TM(this),!Number.isFinite(t)||Math.abs(t)>2**53-1)throw Error(`timestampMs must be a finite number, got ${t}.`);var n=function(e,t){if(typeof ImageData<`u`?t instanceof ImageData:`data`in t)return t;var n=typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?t.videoWidth:t.width,r=typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?t.videoHeight:t.height;if(n<=0||r<=0)throw Error(`Input video/canvas has zero dimensions.`);if(!e.o){if(typeof document<`u`){var i=document.createElement(`canvas`);e.o=i,e.v=i.getContext(`2d`,{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>`u`)throw Error(`Canvas is not supported in this environment.`);i=new OffscreenCanvas(n,r),e.o=i,e.v=i.getContext(`2d`,{willReadFrequently:!0})}}if(e.o.width===n&&e.o.height===r||(e.o.width=n,e.o.height=r),!e.v)throw Error(`Failed to obtain 2D canvas context.`);return e.v.clearRect(0,0,n,r),e.v.drawImage(t,0,0,n,r),e.v.getImageData(0,0,n,r)}(this,e);e=n.width;var r=n.height,i=n.data,a=i.byteLength;if(!(i instanceof Uint8ClampedArray)||e<=0||r<=0||a!==e*r*4)throw Error(`The input image must hold 8-bit RGBA pixels.`);return await async function(e,t){return new Promise((n,r)=>{e.j.push(()=>{t().then(n,r).finally(()=>{e.h=!1,TE(e)})}),TE(e)})}(this.U,()=>async function(e,t,n){TM(e);var r=t.width,i=t.height,a=(t=t.data).byteLength;a>e.F&&(e.j&&(e.h._free(e.j),e.j=0,e.F=0),e.j=yM(e.h,a),e.F=a),e.h.HEAPU8.set(t,e.j),e.A=!0;try{var o=e.J++;e.delegate===`GPU`?e.i?.la(o):e.i?.ka(o);try{var s=await e.h.ccall(`mask_tracker_track_for_video`,`number`,`number number number number number number`.split(` `),[e.handle,e.j,a,r,i,n],{async:!0})}catch(t){throw e.D.length=0,t}if(!s)throw Error(`trackForVideo() failed: ${SM(e)}`);e.D.length=0,e.i?.ma(o);let t=e.h.ccall(`mask_tracker_result_object_count`,`number`,[`number`],[e.handle]),c=e.h.ccall(`mask_tracker_result_mask_width`,`number`,[`number`],[e.handle]),l=e.h.ccall(`mask_tracker_result_mask_height`,`number`,[`number`],[e.handle]),u=yM(e.h,28);r=u+4,i=[];try{for(o=0;o<t;++o){if(!e.h.ccall(`mask_tracker_result_object_meta`,`number`,[`number`,`number`,`number`,`number`],[e.handle,o,u,r]))throw Error(`trackForVideo() failed to read object ${o}.`);s=r>>2;let t,n=e.h.ccall(`mask_tracker_result_object_mask_ptr`,`number`,[`number`,`number`],[e.handle,o]);if(n&&c>0&&l>0){let r=new Uint8ClampedArray(c*l*4);r.set(e.h.HEAPU8.subarray(n,n+r.length)),t=new ImageData(r,c,l)}i.push({id:e.h.HEAP32[u>>2],score:e.h.HEAPF32[s],iouPrediction:e.h.HEAPF32[s+1],boundingBox:{left:e.h.HEAPF32[s+2],top:e.h.HEAPF32[s+3],right:e.h.HEAPF32[s+4],bottom:e.h.HEAPF32[s+5]},mask:t})}}finally{e.h._free(u)}let d,f=e.h.ccall(`mask_tracker_result_category_mask_ptr`,`number`,[`number`],[e.handle]);if(f&&c>0&&l>0){let t=new Uint8ClampedArray(c*l*4);t.set(e.h.HEAPU8.subarray(f,f+t.length)),d=new ImageData(t,c,l)}return{objects:i,categoryMask:d,timestampMs:n}}finally{if(e.A=!1,e.m)try{tN(e)}catch(e){console.error(`MaskTracker.close() failed:`,e)}}}(this,n,t))}close(){this.m||(this.m=!0,this.A||tN(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey==`function`)try{let e=this.h._mediapipeLoggerGetEncodedApiKey();return e?atob(this.h.UTF8ToString(e)):void 0}catch{}}};nN.prototype.close=nN.prototype.close,nN.prototype.trackForVideo=nN.prototype.R,nN.prototype.reset=nN.prototype.K,nN.prototype.removeObject=nN.prototype.I,nN.prototype.supportsStrokes=nN.prototype.M,nN.prototype.updateObjectFromStrokes=nN.prototype.ea,nN.prototype.updateObject=nN.prototype.ca,nN.prototype.addObjectFromStrokes=nN.prototype.L,nN.prototype.addObject=nN.prototype.G,nN.createFromModelBuffer=function(e,t,n=`GPU`){return xM(e,{baseOptions:{modelAssetBuffer:t,delegate:n}})},nN.createFromModelPath=function(e,t,n=`GPU`){return xM(e,{baseOptions:{modelAssetPath:t,delegate:n}})},nN.createFromOptions=xM;var rN=class extends uj{constructor(e,t){super(new tj(e,t),`input_frame_gpu`,`norm_rect`,!1),this.m={detections:[]},H(e=this.i=new pE,0,1,t=new Sw)}D(){return`ObjectDetector`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return e.displayNamesLocale===void 0?`displayNamesLocale`in e&&V(this.i,2):V(this.i,2,c3(e.displayNamesLocale)),e.maxResults===void 0?`maxResults`in e&&V(this.i,3):Cb(this.i,3,e.maxResults),e.scoreThreshold===void 0?`scoreThreshold`in e&&V(this.i,4):U(this.i,4,e.scoreThreshold),e.categoryAllowlist===void 0?`categoryAllowlist`in e&&V(this.i,5):Eb(this.i,5,e.categoryAllowlist),e.categoryDenylist===void 0?`categoryDenylist`in e&&V(this.i,6):Eb(this.i,6,e.categoryDenylist),this.v(e)}u(e,t){return this.m={detections:[]},sj(this,e,t),this.m}A(e,t,n){return this.m={detections:[]},cj(this,e,n,t),this.m}o(){var e=new _C;hC(e,`input_frame_gpu`),hC(e,`norm_rect`),gC(e,`detections`);var t=new aC;y5(t,mE,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.ObjectDetectorGraph`),cC(n,`IMAGE:input_frame_gpu`),cC(n,`NORM_RECT:norm_rect`),lC(n,`DETECTIONS:detections`),n.C(t),mC(e,n),this.h.attachProtoVectorListener(`detections`,(e,t)=>{for(let t of e)e=ew(t),this.m.detections.push(bE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`detections`,e=>{Y(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};rN.prototype.detectForVideo=rN.prototype.A,rN.prototype.detect=rN.prototype.u,rN.prototype.setOptions=rN.prototype.C,rN.createFromModelPath=function(e,t){return aj(rN,e,t)},rN.createFromModelBuffer=function(e,t){return ij(rN,e,t)},rN.createFromOptions=function(e,t){return rj(rN,e,t)};var iN=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(e=>{e.close()})}};function aN(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function oN(e){try{let t=new iN(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{ik(e)}}iN.prototype.close=iN.prototype.close;var sN=class extends uj{constructor(e,t){super(new tj(e,t),`image_in`,`norm_rect`,!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,H(e=this.i=new hE,0,1,t=new Sw),this.A=new ST,H(this.i,0,3,this.A),this.m=new xT,H(this.i,0,2,this.m),Cb(this.m,4,1),U(this.m,2,.5),U(this.A,2,.5),U(this.i,4,.5)}D(){return`PoseLandmarker`}get baseOptions(){return fb(this.i,Sw,1)}set baseOptions(e){H(this.i,0,1,e)}C(e){return`numPoses`in e&&Cb(this.m,4,e.numPoses??1),`minPoseDetectionConfidence`in e&&U(this.m,2,e.minPoseDetectionConfidence??.5),`minTrackingConfidence`in e&&U(this.i,4,e.minTrackingConfidence??.5),`minPosePresenceConfidence`in e&&U(this.A,2,e.minPosePresenceConfidence??.5),`outputSegmentationMasks`in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.v(e)}G(e,t,n){var r=typeof t==`function`?{}:t;return this.u=typeof t==`function`?t:n,aN(this),sj(this,e,r),oN(this)}I(e,t,n,r){var i=typeof n==`function`?{}:n;return this.u=typeof n==`function`?n:r,aN(this),cj(this,e,i,t),oN(this)}o(){var e=new _C;hC(e,`image_in`),hC(e,`norm_rect`),gC(e,`normalized_landmarks`),gC(e,`world_landmarks`),gC(e,`segmentation_masks`);var t=new aC;y5(t,gE,this.i);var n=new uC;Tb(n,2,`mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph`),cC(n,`IMAGE:image_in`),cC(n,`NORM_RECT:norm_rect`),lC(n,`NORM_LANDMARKS:normalized_landmarks`),lC(n,`WORLD_LANDMARKS:world_landmarks`),n.C(t),mC(e,n),nk(this,e),this.h.attachProtoVectorListener(`normalized_landmarks`,(e,t)=>{this.landmarks=[];for(let t of e)e=iw(t),this.landmarks.push(xE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`normalized_landmarks`,e=>{this.landmarks=[],Y(this,e)}),this.h.attachProtoVectorListener(`world_landmarks`,(e,t)=>{this.worldLandmarks=[];for(let t of e)e=nw(t),this.worldLandmarks.push(SE(e));Y(this,t)}),this.h.attachEmptyPacketListener(`world_landmarks`,e=>{this.worldLandmarks=[],Y(this,e)}),this.outputSegmentationMasks&&(lC(n,`SEGMENTATION_MASK:segmentation_masks`),rk(this,`segmentation_masks`),this.h.ta(`segmentation_masks`,(e,t)=>{this.segmentationMasks=e.map(e=>lj(this,e,!0,!this.u)),Y(this,t)}),this.h.attachEmptyPacketListener(`segmentation_masks`,e=>{this.segmentationMasks=[],Y(this,e)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};sN.prototype.detectForVideo=sN.prototype.I,sN.prototype.detect=sN.prototype.G,sN.prototype.setOptions=sN.prototype.C,sN.createFromModelPath=function(e,t){return aj(sN,e,t)},sN.createFromModelBuffer=function(e,t){return ij(sN,e,t)},sN.createFromOptions=function(e,t){return rj(sN,e,t)},sN.POSE_CONNECTIONS=iM,w0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS`,sN.POSE_CONNECTIONS);var cN=class extends Error{},lN=`./`,uN=e=>new Promise(t=>setTimeout(t,e)),dN=(e,t,n)=>Promise.race([e,uN(t).then(()=>{throw Error(n)})]),fN={"wasm/vision_wasm_internal.wasm":0xd27a86,"models/hand_landmarker.task":7819105},pN={},mN=()=>Math.min(1,Object.keys(fN).reduce((e,t)=>e+(pN[t]??0),0)/Object.values(fN).reduce((e,t)=>e+t));async function hN(e){for(let t=1;;t++){let n=new AbortController,r=setTimeout(()=>n.abort(),12e3);try{let t=await fetch(lN+e,{signal:n.signal});if(!t.ok||!t.body)throw Error(`${e}: ${t.status}`);let i=[],a=t.body.getReader();pN[e]=0;for(let t=await a.read();!t.done;t=await a.read())clearTimeout(r),r=setTimeout(()=>n.abort(),12e3),i.push(t.value),pN[e]+=t.value.length;let o=new Uint8Array(pN[e]),s=0;for(let e of i)o.set(e,s),s+=e.length;return o}catch(e){if(t>=3)throw new DOMException(String(e),`NetworkError`);await uN(400)}finally{clearTimeout(r)}}}var gN=null,_N,vN=e=>e(`GPU`).catch(()=>e(`CPU`));function yN(){return(gN??=(async()=>{let[e,t]=await Promise.all(Object.keys(fN).map(hN));return _N={wasmLoaderPath:`${lN}wasm/vision_wasm_internal.js`,wasmBinaryPath:URL.createObjectURL(new Blob([e],{type:`application/wasm`}))},{hand:await dN(vN(e=>rM.createFromOptions(_N,{baseOptions:{modelAssetBuffer:t,delegate:e},runningMode:`VIDEO`,numHands:2,minHandDetectionConfidence:.4,minHandPresenceConfidence:.4,minTrackingConfidence:.4})),3e4,`hand tracker`)}})()).catch(()=>{gN=null}),gN}async function bN(e){e.face??=await vN(e=>Cj.createFromOptions(_N,{baseOptions:{modelAssetPath:`${lN}models/face_landmarker.task`,delegate:e},runningMode:`VIDEO`,numFaces:1,outputFaceBlendshapes:!0})),e.person??=await vN(e=>mM.createFromOptions(_N,{baseOptions:{modelAssetPath:`${lN}models/selfie_segmenter.tflite`,delegate:e},runningMode:`VIDEO`,outputConfidenceMasks:!0,outputCategoryMask:!1}))}var xN=class{video;onLost;trackers=null;stream=null;lastFrame=-1;notBefore=0;turn=0;count=2;run=0;asked=0;moved=0;nudges=0;constructor(e,t){this.video=e,this.onLost=t}get open(){return this.stream!==null&&this.trackers!==null}async start(e,t=!1){if(!navigator.mediaDevices)throw new DOMException(``,`SecurityError`);let n=++this.run,r=()=>{if(n!==this.run)throw new cN},i=yN();i.catch(()=>{});let a=!1,o=!1,s=performance.now(),c=()=>{if(n!==this.run)return;let t=performance.now()-s>6e3;a?o||e(mN()<1?`Getting hand tracking ready: ${Math.floor(mN()*100)}%`:`Almost ready…`,mN()):e(t?`Still waiting for your camera. Look for a message asking to use it.`:`Allow your camera to start`,mN())};c();let l=setInterval(c,150);try{await this.connect(n);for(let e=1;!await this.picture(n);e++){if(e>=3)throw new DOMException(`no picture`,`NotReadableError`);await this.connect(n)}a=!0;let e=await i;r(),t&&(await bN(e),r()),await uN(30),e.hand.detectForVideo(this.video,performance.now()),r(),o=!0,this.trackers=e,this.moved=this.asked=performance.now(),this.nudges=0}catch(e){throw r(),e}finally{clearInterval(l)}}async connect(e){let t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:`user`,width:{ideal:960},height:{ideal:720},frameRate:{ideal:30}}});if(e!==this.run)throw t.getTracks().forEach(e=>e.stop()),new cN;let n=this.stream;this.stream=t,n?.getTracks().forEach(e=>e.stop()),t.getVideoTracks()[0].addEventListener(`ended`,()=>{this.stream===t&&(this.stop(),this.onLost())}),this.show()}show(){this.video.srcObject=this.stream,this.video.play().catch(()=>{})}async picture(e){for(let t=0;t<50;t++){if(e!==this.run)throw new cN;if(this.video.readyState>=2&&this.video.videoWidth)return!0;t===25&&this.show(),await uN(100)}return!1}watch(e){this.trackers&&e!==this.count&&(this.count=e,this.trackers.hand.setOptions({numHands:e}))}stop(){this.run++,this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.trackers=null,this.video.srcObject=null}unfreeze(e){(e-this.asked>1e3||this.video.currentTime!==this.lastFrame)&&(this.moved=e),this.video.currentTime!==this.lastFrame&&(this.nudges=0),this.asked=e,e-this.moved<2500||(this.moved=e,this.nudges++%2?this.connect(this.run).catch(()=>{}):this.show())}poll(e,t){let n=this.video,r=this.trackers;if(!r||!this.stream||(this.unfreeze(e),n.readyState<2||n.currentTime===this.lastFrame||e<this.notBefore))return null;this.lastFrame=n.currentTime;let i=performance.now(),a={};if(this.turn++,t.person&&r.person&&this.turn%2)r.person.segmentForVideo(n,i,e=>{let t=e.confidenceMasks?.at(-1);t&&(a.person={data:t.getAsFloat32Array().slice(),width:t.width,height:t.height})});else if(t.mouth&&r.face&&this.turn%2){let e=r.face.detectForVideo(n,i),t=e.faceLandmarks[0],o=Object.fromEntries((e.faceBlendshapes[0]?.categories??[]).map(e=>[e.categoryName,e.score]));a.mouth=t?{x:(t[13].x+t[14].x)/2,y:(t[13].y+t[14].y)/2,blowing:Math.max(o.mouthPucker??0,o.mouthFunnel??0)>.6||(o.jawOpen??0)>.35}:null}else{let e=r.hand.detectForVideo(n,i);a.hands=e.landmarks.map((t,n)=>({points:t,shape:function(e){if(e.length<21)return null;let t=r1(e[0],e[9]);return t>0?[...i1.map(t=>{let n=r1(e[t],e[t+1])+r1(e[t+1],e[t+2])+r1(e[t+2],e[t+3]);return(r1(e[t],e[t+3])/n-.68)/.24}),r1(e[4],e[8])/t,r1(e[4],e[5])/t]:null}(e.worldLandmarks[n]),facing:function(e){if(e.length<21)return 1;let t=[e[5].x-e[0].x,e[5].y-e[0].y,e[5].z-e[0].z],n=[e[17].x-e[0].x,e[17].y-e[0].y,e[17].z-e[0].z],r=[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]];return Math.abs(r[2])/(Math.hypot(...r)||1)}(e.worldLandmarks[n])}))}let o=performance.now()-i;return this.notBefore=o>20?e+Math.min(250,o*1.6):0,a}},SN={blade:[.74,.56,1],bolt:[.45,.75,1],fire:[1,.45,.12],punch:[1,.32,.55],none:[.6,.62,.8]},CN=([e,t,n],r)=>`rgba(${Math.round(e*255)},${Math.round(t*255)},${Math.round(n*255)},${Math.max(0,r)})`,wN=(e,t)=>e+Math.random()*(t-e);function TN(e,t,n,r){e.beginPath(),t.forEach((i,a)=>{if(!a){e.moveTo(i.x,i.y);return}let o=t[a-1],s=Math.max(2,Math.round(Math.hypot(i.x-o.x,i.y-o.y)/r));for(let t=1;t<=s;t++){let r=t/s,a=t<s?n:0;e.lineTo(o.x+(i.x-o.x)*r+wN(-a,a),o.y+(i.y-o.y)*r+wN(-a,a))}})}function EN(e,t,n,r,i=1){for(let a=0;a<2;a++)TN(e,t,n*1.7,n*4),e.strokeStyle=CN(r,.35*i),e.lineWidth=n*3,e.stroke(),e.strokeStyle=`rgba(255,255,255,${.9*i})`,e.lineWidth=n*(a?.45:.9),e.stroke()}function eP(e,t,n,r,i,a,o=1){let s=e.createRadialGradient(t,n,0,t,n,r*1.7);s.addColorStop(0,`rgba(255,250,215,${o})`),s.addColorStop(.32,CN(a,.9*o)),s.addColorStop(1,CN(a,0)),e.fillStyle=s,e.beginPath(),e.arc(t,n,r*1.7,0,7),e.fill();for(let s=0;s<9;s++){let c=s*.698+i*(s%2?2.3:-1.7),l=r*(.62+.2*Math.sin(i*9+s*2)),u=r*.42,d=t+Math.cos(c)*l,f=n+Math.sin(c)*l-r*.1,p=e.createRadialGradient(d,f,0,d,f,u);p.addColorStop(0,CN(a,.6*o)),p.addColorStop(1,CN(a,0)),e.fillStyle=p,e.beginPath(),e.arc(d,f,u,0,7),e.fill()}}var tP=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]],nP=class{canvas;c;ratio=1;constructor(e){this.canvas=e,this.c=e.getContext(`2d`)}resize(){this.ratio=Math.min(devicePixelRatio,1.5),this.canvas.width=Math.round(innerWidth*this.ratio),this.canvas.height=Math.round(innerHeight*this.ratio)}frame(e,t,n,r=!1){let{c:i}=this;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.canvas.width,this.canvas.height),i.setTransform(this.ratio,0,0,this.ratio,0,0),i.lineCap=i.lineJoin=`round`;for(let a of e){let{track:e,from:o}=a,s=t/Math.max(1,e.usual),c=r&&e.fist,l=c?SN.punch:SN[e.weapon],u=e.points.map(e=>({x:a.x+(e.x-o.x)*s,y:a.y+(e.y-o.y)*s})),d=e.weapon===`fire`&&e.charge>=1;i.beginPath();for(let e of tP)e.forEach((e,t)=>t?i.lineTo(u[e].x,u[e].y):i.moveTo(u[e].x,u[e].y));i.strokeStyle=`rgba(8,8,20,.55)`,i.lineWidth=t*.3,i.stroke(),i.strokeStyle=CN(l,d?.75+.25*Math.sin(n*30):.6),i.lineWidth=t*.19,i.stroke(),i.strokeStyle=e.weapon===`none`?`rgba(225,228,245,.75)`:`rgba(255,255,255,.95)`,i.lineWidth=t*.065,i.stroke(),i.fillStyle=`#fff`;for(let e of[4,8,12,16,20])i.beginPath(),i.arc(u[e].x,u[e].y,t*.075,0,7),i.fill();c&&(i.globalCompositeOperation=`lighter`,eP(i,u[9].x,u[9].y,t*(.6+.1*Math.sin(n*22)),n*3,SN.punch),i.globalCompositeOperation=`source-over`);let f=e.weapon===`fire`?e.charge:e.weapon===`bolt`?e.juice:0;f>.01&&(i.lineWidth=t*(d?.16:.1),i.strokeStyle=`rgba(8,8,20,.5)`,i.beginPath(),i.arc(u[9].x,u[9].y,t*1.35,0,7),i.stroke(),i.strokeStyle=d?`#fff2c4`:CN(l,1),i.beginPath(),i.arc(u[9].x,u[9].y,t*1.35,-Math.PI/2,-Math.PI/2+f*Math.PI*2),i.stroke())}}},rP=class extends c_{zombies=Object.fromEntries([`walker`,`runner`,`brute`,`spitter`,`bloater`,`king`].map(e=>[e,function(e){let t=document.createElement(`canvas`);t.width=t.height=200;let n=t.getContext(`2d`),[r,i,a,o]={walker:[`#8fbf63`,`#5f8a42`,`#6b4a63`,`#4c3347`],runner:[`#c3c96a`,`#8d9343`,`#a8483d`,`#74302a`],brute:[`#6fa58a`,`#467561`,`#4a5a7d`,`#333f5a`],spitter:[`#b7e04a`,`#7fa327`,`#3f6b4a`,`#2a4a33`],bloater:[`#d08a9c`,`#96566a`,`#7a5a35`,`#553d22`],king:[`#9a86c9`,`#65538f`,`#7a1f3a`,`#4d1226`]}[e];n.translate(100,100),n.lineWidth=6,n.strokeStyle=`#0b0c1a`,n.lineJoin=n.lineCap=`round`;let s=e=>{n.fillStyle=e,n.fill(),n.stroke()},c=(e,t)=>{n.beginPath(),n.moveTo(4,e-8),n.lineTo(56,e-14),n.lineTo(76,e-20),n.lineTo(80,e-8),n.lineTo(72,e),n.lineTo(80,e+6),n.lineTo(56,e+5),n.lineTo(4,e+12),n.closePath(),s(t)},l=e===`bloater`?1.65:e===`king`?1.3:e===`brute`?1.25:e===`runner`?.85:1;c(6,i),n.beginPath(),n.moveTo(-26*l,-6),n.lineTo(22*l,-6),n.lineTo(28*l,54),n.lineTo(16*l,46),n.lineTo(6*l,60),n.lineTo(-6*l,47),n.lineTo(-18*l,60),n.lineTo(-30*l,50),n.closePath(),s(a),n.fillStyle=o,n.beginPath(),n.moveTo(-14*l,14),n.lineTo(4,20),n.lineTo(-8,32),n.closePath(),n.fill(),n.beginPath(),n.moveTo(-30,-36),n.quadraticCurveTo(-30,-78,6,-78),n.quadraticCurveTo(38,-76,36,-42),n.lineTo(34,-14),n.quadraticCurveTo(10,0,-20,-10),n.closePath(),s(r),n.fillStyle=i,n.beginPath(),n.ellipse(-14,-56,11,8,-.4,0,7),n.fill();for(let[e,t,r]of[[8,-46,11],[29,-48,7]])n.beginPath(),n.arc(e,t,r,0,7),n.lineWidth=4,s(`#fdf6d8`),n.fillStyle=`#c22f2f`,n.beginPath(),n.arc(e+3,t+1,r*.38,0,7),n.fill();if(n.lineWidth=4,n.beginPath(),n.moveTo(2,-25),n.lineTo(32,-28),n.lineTo(29,-13),n.lineTo(8,-10),n.closePath(),s(`#3a1420`),n.fillStyle=`#fdf6d8`,n.fillRect(9,-25,5,6),n.fillRect(21,-26,5,6),n.fillRect(15,-16,5,5),n.lineWidth=6,e===`runner`){n.strokeStyle=`#3b2b22`;for(let e of[-14,-2,10])n.beginPath(),n.moveTo(e,-76),n.lineTo(e-10,-92),n.stroke()}if(e===`brute`&&(n.strokeStyle=`#c9ccd8`,n.beginPath(),n.moveTo(-30,-58),n.lineTo(-44,-60),n.moveTo(-28,-36),n.lineTo(-42,-34),n.stroke()),n.strokeStyle=`#0b0c1a`,e===`king`&&(n.beginPath(),n.moveTo(-28,-68),n.lineTo(-34,-97),n.lineTo(-14,-82),n.lineTo(3,-99),n.lineTo(18,-82),n.lineTo(38,-96),n.lineTo(34,-66),n.closePath(),s(`#ffd34a`)),e===`spitter`&&(n.beginPath(),n.ellipse(20,-18,13,9,0,0,7),s(`#d8ff5a`)),e===`bloater`)for(let[e,t]of[[-20,20],[14,36],[26,12]])n.beginPath(),n.arc(e,t,7,0,7),n.lineWidth=4,s(`#ffd34a`),n.lineWidth=6;return c(24,r),t}(e)]));held=[{kind:`sword`,angle:-.5},{kind:`wand`,angle:.5}];bodies=[];pops=[];words=[];at={x:0,y:0};clear(){super.clear(),this.bodies=[],this.pops=[],this.words=[]}fit(){return Math.min(this.canvas.width/360,this.canvas.height/440)}get size(){let e=this.scale/(this.canvas.width/(this.w||1));return{width:this.w/e,height:this.h/e,k:e}}stain(e,t,n){let r=this.ground?.getContext(`2d`);if(!r)return;let i=this.scale;r.save(),r.setTransform(i,0,0,i,this.canvas.width/2,this.canvas.height/2),r.fillStyle=`rgba(${70+wN(0,30)},${105+wN(0,30)},50,.2)`;for(let i=0;i<6;i++){let i=wN(0,6.28),a=wN(0,n);r.beginPath(),r.ellipse(e+Math.cos(i)*a,t+n*.8+Math.sin(i)*a*.6,wN(2,n*.5),wN(1.5,n*.32),i,0,7),r.fill()}r.restore()}show(e){if(e.type===`pierce`){let{x:t,y:n,dx:r,dy:i,hard:a}=e,o=a?34:14;this.add(a?.2:.14,(e,s)=>{for(let[c,l]of[[a?9:4,CN(SN.blade,.8*(1-s))],[a?3.5:1.8,`rgba(255,255,255,${1-s})`]])e.strokeStyle=l,e.lineWidth=c*(1-s),e.beginPath(),e.moveTo(t-r*o*(1-s*1.6),n-i*o*(1-s*1.6)),e.lineTo(t+r*o,n+i*o),e.stroke()}),a&&(this.sparks(t,n,5,30,SN.blade,4,.25),this.shake=Math.max(this.shake,.22))}else if(e.type===`blast`)this.blast(e.x,e.y,e.r),this.shake=Math.max(this.shake,e.r/130);else if(e.type===`burst`)this.ring(e.x,e.y,e.r,SN.bolt,10,.35),this.sparks(e.x,e.y,20,e.r*1.2,SN.bolt,6,.5),this.shake=Math.max(this.shake,.5);else if(e.type===`cross`){let{x:t,y:n,r}=e;this.shake=Math.max(this.shake,.8),this.ring(t,n,r,SN.blade,9,.4),this.add(.4,(e,i)=>{for(let a of[.785,-.785])for(let[o,s]of[[15,CN(SN.blade,.8*(1-i))],[5,`rgba(255,255,255,${1-i})`]]){let c=r*1.25*Math.min(1,i*4);e.strokeStyle=s,e.lineWidth=o*(1-i),e.beginPath(),e.moveTo(t-Math.cos(a)*c,n-Math.sin(a)*c),e.lineTo(t+Math.cos(a)*c,n+Math.sin(a)*c),e.stroke()}})}else if(e.type===`slam`)this.ring(e.x,e.y,e.r,[1,.5,.35],14,.45),this.sparks(e.x,e.y,22,e.r,[.6,.55,.75],7,.5),this.shake=Math.max(this.shake,.7);else if(e.type===`broke`)this.ring(e.x,e.y,46,[1,1,1],9,.3),this.sparks(e.x,e.y,18,60,[1,.85,.5],6,.4),this.words.push({x:e.x,y:e.y-34,text:`Stopped!`,t:0});else if(e.type===`level`){let{x:t,y:n}=this.at;this.ring(t,n,46,[.45,.9,1],7,.5),this.words.push({x:t,y:n-44,text:`Level ${e.n}`,t:0})}else if(e.type===`return`)this.ring(e.x,e.y,22,SN.blade,6,.25),this.sparks(e.x,e.y,8,34,SN.blade,4,.25);else if(e.type===`launch`)this.sparks(e.x,e.y,10,30,SN.fire,5,.3);else if(e.type===`splat`)this.sparks(e.x,e.y,10,26,[.6,1,.3],5,.35);else if(e.type===`heal`){let{x:e,y:t}=this.at;this.ring(e,t,40,[.5,1,.6],7,.5),this.sparks(e,t,16,44,[.5,1,.6],6,.6)}else if(e.type===`revive`)this.ring(this.at.x,this.at.y,170,[1,.85,.4],18,.8),this.sparks(this.at.x,this.at.y,60,180,[1,.8,.3],9,1),this.shake=1.2;else if(e.type===`block`)this.ring(this.at.x,this.at.y,70,[.8,.85,1],10,.4),this.shake=.5;else if(e.type===`kill`){let{x:t,y:n,r,kind:i}=e.zombie,a=i===`king`;this.sparks(t,n,a?90:i===`brute`?26:12,r*3,[.55,.9,.3],a?11:6,a?1.4:.55),a&&(this.blast(t,n,130),this.shake=1.4),this.stain(t,n,r),(e.dx||e.dy)&&!a&&this.bodies.push({x:t,y:n,dx:e.dx,dy:e.dy,t:0,kind:i,r,flip:t>this.at.x})}else e.type===`bite`&&(this.shake=1.1,this.ring(this.at.x,this.at.y,90,[1,.3,.3],8,.4),this.add(.4,(e,t)=>{e.fillStyle=`rgba(210,20,40,${.35*(1-t)})`,e.fillRect(-900,-900,1800,1800)}))}draw(e,t,n,r){let{c:i}=this,a=this.scale;i.setTransform(1,0,0,1,0,0),this.ground&&i.drawImage(this.ground,0,0),this.shake=Math.max(0,this.shake-n*2.6),t.beam&&(this.shake=Math.max(this.shake,.35));let o=this.calm?0:this.shake*6*a;i.setTransform(a,0,0,a,this.canvas.width/2+wN(-o,o),this.canvas.height/2+wN(-o,o)),i.lineCap=i.lineJoin=`round`;let s=t.cursors.find(e=>e.weapon!==`none`)?.weapon??`none`;this.at=e.me,this.floor(e,r),this.equip(t,e);for(let n of t.cursors)if(n.weapon===`fire`){i.setLineDash([5,7]),i.strokeStyle=CN(SN.fire,.55),i.lineWidth=2;let t=e.flight(n.x,n.y);i.beginPath(),i.moveTo(e.me.x,e.me.y-4),i.lineTo(t.x,t.y),i.stroke(),i.setLineDash([]),t.hit&&(i.lineWidth=2.5,i.beginPath(),i.arc(t.x,t.y,9,0,6.3),i.stroke())}let c=[{y:this.at.y,draw:()=>this.hero(e.gear,CN(SN[s],1),r,e.swords.filter(e=>e.id<1e6).length)},...e.zombies.map(e=>({y:e.y,draw:()=>this.zombie(i,e,r)}))];this.fallen(n);for(let e of c.sort((e,t)=>e.y-t.y))e.draw();for(let t of e.guards)i.save(),i.translate(t.x,t.y),i.rotate(t.a+Math.PI),i.scale(.34,.34),i.translate(0,45),h0(i,e.gear.sword),i.restore();this.blades(e),i.globalCompositeOperation=`lighter`;for(let t of e.globs){let e=i.createRadialGradient(t.x,t.y,0,t.x,t.y,13);e.addColorStop(0,`rgba(250,255,220,1)`),e.addColorStop(.45,t.yours?CN(SN.blade,.95):`rgba(120,220,40,.9)`),e.addColorStop(1,`rgba(60,60,60,0)`),i.fillStyle=e,i.beginPath(),i.arc(t.x,t.y,13,0,7),i.fill()}for(let t of e.balls){for(let e=1;e<6;e++)i.fillStyle=CN(SN.fire,.3-e*.045),i.beginPath(),i.arc(t.x-t.dx*e*t.r*.8,t.y-t.dy*e*t.r*.8,t.r*(1.1-e*.14),0,7),i.fill();eP(i,t.x,t.y,t.r,r*2,SN.fire)}for(let e of t.zaps)EN(i,[this.wandTip(e.path[1]),...e.path.slice(1)],e.big?5:2.8,SN.bolt);if(t.beam){let{dx:n,dy:a,level:o}=t.beam,s=34*Math.min(1,o*8)*(1+.06*Math.sin(r*60));for(let[t,r]of[[1.5,CN(SN.punch,.3)],[1,CN(SN.punch,.75)],[.5,`rgba(255,255,255,.95)`]])i.strokeStyle=r,i.lineWidth=s*2*t,i.beginPath(),i.moveTo(e.me.x+n*20,e.me.y+a*20-6),i.lineTo(e.me.x+n*1100,e.me.y+a*1100),i.stroke()}for(let e of this.fx)e.t+=n,e.t<e.end&&e.draw(i,e.t/e.end);if(this.fx=this.fx.filter(e=>e.t<e.end),i.globalCompositeOperation=`source-over`,e.king){let t=-e.height/2+74;i.fillStyle=`rgba(0,0,0,.6)`,i.fillRect(-90,t,180,8),i.fillStyle=`#ff5a3c`,i.fillRect(-90,t,180*Math.max(0,e.king.hp/e.king.max),8)}this.numbers(e,n);for(let e of t.cursors)e.weapon!==`none`&&e.weapon!==`blade`&&(i.fillStyle=CN(SN[e.weapon],.95),i.beginPath(),i.arc(e.x,e.y,3.5,0,7),i.fill())}floor(e,t){let{c:n}=this;for(let r of e.fires){let e=Math.min(1,r.left)*.55,i=n.createRadialGradient(r.x,r.y,0,r.x,r.y,r.r);i.addColorStop(0,`rgba(255,150,40,${e})`),i.addColorStop(.7,`rgba(220,60,10,${e*.6})`),i.addColorStop(1,`rgba(200,40,0,0)`),n.fillStyle=i,n.beginPath(),n.arc(r.x,r.y,r.r*(.95+.05*Math.sin(t*11+r.x)),0,7),n.fill()}for(let t of e.zombies)if(t.wind){let{move:e,t:r,of:i,dx:a,dy:o,r:s}=t.wind,c=1-r/i;if(n.fillStyle=`rgba(255,60,50,${.14+.2*c})`,n.strokeStyle=`rgba(255,110,90,.9)`,n.lineWidth=2,e===`slam`)n.beginPath(),n.arc(t.x,t.y,s,0,7),n.stroke(),n.beginPath(),n.arc(t.x,t.y,s*c,0,7),n.fill();else{let e=t.kind===`king`?236:130;n.save(),n.translate(t.x,t.y),n.rotate(Math.atan2(o,a)),n.strokeRect(0,-s,e,s*2),n.fillRect(0,-s,e*c,s*2),n.restore()}}for(let r of e.orbs){let e=r.y+Math.sin(t*5+r.x)*2;if(r.heart){n.font=`22px system-ui`,n.textAlign=`center`,n.fillStyle=`#ff5a5f`,n.fillText(`♥`,r.x,e+7);continue}if(r.gold){let i=Math.abs(Math.cos(t*5+r.x))*.75+.25,a=r.gold>=5?7.5:5.5;n.fillStyle=`#ffd34a`,n.strokeStyle=`#7a5200`,n.lineWidth=1.6,n.beginPath(),n.ellipse(r.x,e,a*i,a,0,0,7),n.fill(),n.stroke();continue}let i=3+Math.min(4,r.xp*.8);n.fillStyle=`rgba(80,220,255,.25)`,n.beginPath(),n.arc(r.x,e,i*2,0,7),n.fill(),n.fillStyle=`#9af0ff`,n.beginPath(),n.moveTo(r.x,e-i*1.4),n.lineTo(r.x+i,e),n.lineTo(r.x,e+i*1.4),n.lineTo(r.x-i,e),n.closePath(),n.fill()}}fallen(e){let{c:t}=this;for(let n of this.bodies){n.t+=e/.6;let r=n.r*3.5,i=Math.atan2(n.dy,n.dx),a=1-n.t;if(!(a<=0))for(let e of[-1,1]){t.save(),t.globalAlpha=Math.min(1,a*1.6);let o=e*20*n.t;t.translate(n.x-n.dy*o+n.dx*16*n.t,n.y+n.dx*o+n.dy*16*n.t),t.rotate(e*n.t*.7),t.beginPath(),t.save(),t.rotate(i),t.rect(-r,e>0?0:-r,r*2,r),t.restore(),t.clip(),t.scale(n.flip?-1:1,1),t.drawImage(this.zombies[n.kind],-r/2,-r/2,r,r),t.restore()}}this.bodies=this.bodies.filter(e=>e.t<1)}numbers(e,t){let{c:n}=this;for(let t of e.pops.splice(0))this.pops.push({...t,x:t.x+wN(-7,7),t:0});this.pops.length>40&&this.pops.splice(0,this.pops.length-40),n.textAlign=`center`,n.lineJoin=`round`,n.lineWidth=3,n.strokeStyle=`rgba(8,8,20,.85)`;for(let e of this.pops){if(e.t+=t/.6,e.t>=1)continue;n.globalAlpha=Math.min(1,(1-e.t)*2),n.font=`800 ${e.big?19:13}px system-ui`,n.fillStyle=e.big?`#ffd34a`:`#fff`;let r=e.y-6-22*(1-(1-e.t)**2);n.strokeText(String(e.n),e.x,r),n.fillText(String(e.n),e.x,r)}for(let e of this.words)e.t+=t/.9,n.globalAlpha=Math.max(0,Math.min(1,(1-e.t)*2)),n.font=`800 17px system-ui`,n.fillStyle=`#fff`,n.strokeText(e.text,e.x,e.y-20*e.t),n.fillText(e.text,e.x,e.y-20*e.t);this.words=this.words.filter(e=>e.t<1),n.globalAlpha=1,this.pops=this.pops.filter(e=>e.t<1)}equip(e,t){let n=e.cursors.filter(e=>e.weapon!==`none`),r=e=>e.weapon===`blade`?`sword`:`wand`,i=e=>Math.atan2(e.x-t.me.x,-(e.y-t.me.y||1e-6));if(n.length>1)[...n].sort((e,t)=>e.x-t.x).forEach((e,t)=>{this.held[t]={kind:r(e),angle:i(e)}});else if(n.length===1){let e=n[0],a=e.x<t.me.x?0:1,o=this.held.findIndex(t=>t.kind===r(e)),s=o>=0?o:a;this.held[s]={kind:r(e),angle:i(e)},this.held[1-s].angle=s?-.5:.5}e.beam&&(this.held=[0,1].map(()=>({kind:`wand`,angle:Math.atan2(e.beam.dx,-e.beam.dy)})))}hand(e){return{x:this.at.x+(e?14:-14),y:this.at.y-7}}wandTip(e){let t=this.held.findIndex(e=>e.kind===`wand`),n=this.hand(Math.max(0,t)),r=Math.hypot(e.x-n.x,e.y-n.y)||1;return{x:n.x+(e.x-n.x)/r*31,y:n.y+(e.y-n.y)/r*31}}blades(e){let{c:t}=this,n=e.blade;t.globalCompositeOperation=`lighter`;for(let n of e.swords){let e=n.trail.length,r=Math.min(1,Math.max(0,(n.speed-60)/260));for(let i=1;i<e;i++){let a=n.trail[i-1],o=n.trail[i],s=i/e;t.fillStyle=CN(SN.blade,.6*s*r),t.beginPath(),t.moveTo(a.x+(a.tx-a.x)*.2,a.y+(a.ty-a.y)*.2),t.lineTo(a.tx,a.ty),t.lineTo(o.tx,o.ty),t.lineTo(o.x+(o.tx-o.x)*.2,o.y+(o.ty-o.y)*.2),t.closePath(),t.fill(),t.strokeStyle=`rgba(255,255,255,${.85*s*r})`,t.lineWidth=3.5*s,t.beginPath(),t.moveTo(a.tx,a.ty),t.lineTo(o.tx,o.ty),t.stroke()}}for(let r of e.flying){let e=Math.min(1,r.left/90),i=n/2;for(let[n,a]of[[11,CN(SN.blade,.6*e)],[4,`rgba(255,255,255,${.9*e})`]])t.strokeStyle=a,t.lineWidth=n,t.beginPath(),t.moveTo(r.x-r.dy*i-r.dx*16,r.y+r.dx*i-r.dy*16),t.quadraticCurveTo(r.x+r.dx*16,r.y+r.dy*16,r.x+r.dy*i-r.dx*16,r.y-r.dx*i-r.dy*16),t.stroke()}t.globalCompositeOperation=`source-over`;for(let r of e.swords)t.save(),t.translate(r.x,r.y),t.rotate(Math.atan2(r.dx,-r.dy)),t.scale(n/106,n/106),h0(t,e.gear.sword),t.restore()}hero(e,t,n,r){let{c:i,at:a}=this;this.person(i,a.x,a.y,t,n),i.save(),i.translate(a.x,a.y+6),i.scale(.26,.24),i.translate(0,30),(x1[e.armour.base].trait!==`plain`||e.armour.plus)&&h0(i,e.armour),i.restore(),this.held.forEach((n,a)=>{let o=this.hand(a);(n.kind===`wand`||r--<=0)&&(i.save(),i.translate(o.x,o.y),i.rotate(n.angle),i.scale(.4,.4),h0(i,e[n.kind]),i.restore()),i.fillStyle=t,i.strokeStyle=`#0b0c1a`,i.lineWidth=2,i.beginPath(),i.arc(o.x,o.y,4,0,7),i.fill(),i.stroke()})}zombie(e,t,n){let r=t.stun>0?0:n*(t.kind===`runner`?13:6)+t.phase,i=t.r*3.5;if(t.rise>0){let n=t.rise/.8;e.fillStyle=`rgba(0,0,0,.6)`,e.beginPath(),e.ellipse(t.x,t.y+t.r*1.2,t.r*1.3,t.r*.5,0,0,7),e.fill(),e.save(),e.beginPath(),e.rect(t.x-i,t.y-i,i*2,i+t.r*1.3),e.clip(),e.drawImage(this.zombies[t.kind],t.x-i/2,t.y-i/2+t.r*2.8*n,i,i),e.restore();return}e.save(),e.translate(t.x+(t.wind?wN(-1.5,1.5):0),t.y),e.fillStyle=`rgba(0,0,0,.4)`,e.beginPath(),e.ellipse(0,t.r*1.2,t.r*.95,t.r*.32,0,0,7),e.fill(),e.fillStyle=`#23263f`;for(let n of[-1,1])e.beginPath(),e.ellipse(n*t.r*.38,t.r*1.1-Math.max(0,Math.sin(r)*n)*t.r*.35,t.r*.28,t.r*.22,0,0,7),e.fill();e.scale(t.x>this.at.x?-1:1,1),e.rotate(Math.sin(r)*.1);let a=this.zombies[t.kind];e.drawImage(a,-i/2,-i/2,i,i),t.flash>0&&(e.globalCompositeOperation=`lighter`,e.globalAlpha=.7,e.drawImage(a,-i/2,-i/2,i,i)),e.restore(),t.slow>.2&&(e.fillStyle=`rgba(150,225,255,.28)`,e.beginPath(),e.arc(t.x,t.y,t.r*1.15,0,7),e.fill()),t.burn>0&&(e.globalCompositeOperation=`lighter`,eP(e,t.x,t.y-t.r*.6,t.r*.5,n*2+t.phase,SN.fire,.6),e.globalCompositeOperation=`source-over`),t.shock>0&&Math.random()<.5&&(e.globalCompositeOperation=`lighter`,EN(e,[{x:t.x+wN(-t.r,t.r),y:t.y-t.r},{x:t.x+wN(-t.r,t.r),y:t.y+t.r}],1.4,SN.bolt,.8),e.globalCompositeOperation=`source-over`),t.hp<t.max&&t.kind!==`king`&&(e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(t.x-13,t.y-t.r*1.75,26,3.5),e.fillStyle=`#a6e05a`,e.fillRect(t.x-13,t.y-t.r*1.75,26*Math.max(0,t.hp/t.max),3.5))}},iP=5.5,aP=110,oP=260,sP=4e3,cP=480,lP=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function uP({shape:e,facing:t},n={}){if(!e)return null;let r=[0,1,2,3].map(t=>u1(e,t,n));if(r[0]>.6&&r[1]<.4&&r[2]<.4&&r[3]<.4)return`blade`;if(r[0]>.6&&r[1]>.6&&r[2]<.45&&r[3]<.45)return`bolt`;let i=r.filter(e=>e>.62).length;return i===4||i===3&&t<.6?t>.72?`fire`:t<.52?`blade`:null:`none`}var dP=class{profile={};loadTime=.7;boltTime=3.4;beam=null;beamReady=!1;list=[];nextId=1;last=0;beamEnd=0;steer=-1;get tracks(){return this.list}get twinBolt(){let[e,t]=this.list;return!!e&&!!t&&e.weapon===`bolt`&&t.weapon===`bolt`&&lP(e,t)<1.8*Math.max(e.size,t.size)}get twinFire(){let[e,t]=this.list;return!!e&&!!t&&e.weapon===`fire`&&t.weapon===`fire`}get zaps(){if(this.beam)return[];let e=this.list.filter(e=>e.weapon===`bolt`&&!e.dry);return this.twinBolt&&e.length===2?[{x:(mP(e[0]).x+mP(e[1]).x)/2,y:(mP(e[0]).y+mP(e[1]).y)/2,big:!0}]:e.map(e=>({...mP(e),big:!1}))}see(e,t){let n=Math.min(.12,Math.max(.001,(t-this.last)/1e3));this.last=t;let r=[];if(this.follow(e,t,n),this.handleBeam(t,r))return r;for(let e of this.list)e.weapon===`bolt`&&!e.dry?(e.juice-=n/this.boltTime,e.juice<=0&&(e.juice=0,e.dry=!0)):(e.juice=Math.min(1,e.juice+n/2.2),e.juice>.35&&(e.dry=!1)),e.weapon===`fire`?t>e.rest&&(e.charge=Math.min(1,e.charge+n/this.loadTime)):e.charge=0,e.charge<1&&(e.full=t);return this.push(t,r),r}follow(e,t,n){let r=e.filter(e=>e.points.length>=21).slice(0,2),i=e=>({x:e.points[9].x,y:e.points[9].y}),a=(e,t)=>lP({x:e.x+e.vx*n*.8,y:e.y+e.vy*n*.8},i(t))/e.size,o=[];if(this.list.length===2&&r.length===2){let[e,t]=this.list,[n,i]=r;o.push(...a(e,n)+a(t,i)<=a(e,i)+a(t,n)?[[e,n],[t,i]]:[[e,i],[t,n]])}else{let e=[...this.list];for(let t of r)e.sort((e,n)=>a(e,t)-a(n,t)),e[0]&&a(e[0],t)<5&&o.push([e.shift(),t])}for(let e of this.list)e.shown=!1;for(let[e,r]of o)this.move(e,r,t,n);this.list=this.list.filter(e=>t-e.seen<=(e.fist?cP:oP));for(let e of r)if(!o.some(([,t])=>t===e)&&this.list.length<2){let n={...i(e),id:this.nextId++,vx:0,vy:0,lead:{x:0,y:0},size:fP(e),usual:fP(e),weapon:`none`,want:`none`,since:t,points:e.points,shape:e.shape,fist:!1,hold:null,raw:fP(e),dir:pP(e),charge:0,juice:1,dry:!1,rest:0,full:t,seen:t,shown:!0,slicing:0};this.list.push(n)}}move(e,t,n,r){let{x:i,y:a}=t.points[9],o=Math.max(r,(n-e.seen)/1e3),s={x:e.vx,y:e.vy};e.vx=(i-e.x)/o,e.vy=(a-e.y)/o;let c=Math.hypot(s.x,s.y),l=Math.hypot(e.vx,e.vy),u=c&&l?Math.max(0,(s.x*e.vx+s.y*e.vy)/(c*l)):0,d=l?u*Math.min(c,l)/l:0;e.lead={x:e.vx*d,y:e.vy*d},e.x=i,e.y=a,e.raw=fP(t),e.size+=(e.raw-e.size)*.55,e.usual+=(e.size-e.usual)*(1-Math.exp(-r/.6)),e.points=t.points,e.shape=t.shape;let f=pP(t),p=Math.hypot(e.dir.x+f.x,e.dir.y+f.y)||1;e.dir={x:(e.dir.x+f.x)/p,y:(e.dir.y+f.y)/p},e.seen=n,e.shown=!0;let m=uP(t,this.profile)??e.weapon;if(m!==e.want&&(e.want=m,e.since=n),m!==`bolt`&&e.weapon!==`bolt`&&this.speed(e)>(e.charge>.4?iP*1.35:iP)&&this.open(t)&&(e.weapon=`blade`,e.slicing=n+240),n<e.slicing)return;let h=m===`blade`?50:this.speed(e)>5&&e.weapon!==`none`?260:aP;e.want!==e.weapon&&n-e.since>=h&&(e.weapon=e.want)}open({shape:e}){return!!e&&[0,1,2,3].filter(t=>u1(e,t,this.profile)>.5).length>=3}speed(e){return Math.hypot(e.vx,e.vy)/e.size}pushed(e){return e.shown&&e.size>e.usual*1.15}push(e,t){let n=this.list.filter(e=>e.weapon===`fire`&&e.shown&&e.charge>.2),r=t=>this.pushed(t)&&this.speed(t)<7||t.charge>=1&&e-t.full>350;if(!n.some(r))return;let i=this.twinFire&&n.length===2?n:n.filter(r),a=i.length;t.push({type:`throw`,big:a===2,perfect:i.every(e=>e.charge>=1)&&i.some(e=>this.pushed(e)),charge:i.reduce((e,t)=>e+t.charge,0)/a,x:i.reduce((e,t)=>e+t.x,0)/a,y:i.reduce((e,t)=>e+t.y,0)/a});for(let t of i)t.charge=0,t.rest=e+250,t.usual=t.size}punched(e,t){if(!e.shown||!e.shape)return!1;let n=[0,1,2,3].map(t=>u1(e.shape,t,this.profile)),r=e.hold&&t-e.hold.at<cP?e.hold:null;if(!n.every(e=>e<(r?.65:.4)))return(!r||n.filter(e=>e>.7).length>1)&&(e.hold=null,e.fist=!1),!1;let i=e.hold=r??{from:t,at:t,sizes:[]};return i.at=t,i.sizes=[...i.sizes.filter(e=>t-e.t<650),{t,s:e.raw}],e.fist=t-i.from>=90,!e.fist||e.raw<1.28*Math.min(...i.sizes.map(e=>e.s))?!1:(e.hold=null,!0)}fire(e,t,n){this.beam={level:1,x:t,y:n},this.beamEnd=e+sP,this.beamReady=!1}handleBeam(e,t){let n=this.list.filter(t=>this.punched(t,e))[0];if(!this.beam&&n&&this.beamReady&&(this.fire(e,n.x,n.y),this.steer=n.id,t.push({type:`beam`})),!this.beam)return!1;let r=this.list.filter(e=>e.shown),i=r.find(e=>e.id===this.steer)??r[0];i&&(this.beam.x=i.x,this.beam.y=i.y),this.beam.level=Math.max(0,(this.beamEnd-e)/sP),e>this.beamEnd&&(this.beam=null);for(let t of this.list)t.charge=0,t.rest=e+400;return!0}},fP=({points:e})=>Math.max(1,lP(e[0],e[9]),lP(e[5],e[17])*1.25),pP=({points:e})=>{let t=lP(e[0],e[12])||1;return{x:(e[12].x-e[0].x)/t,y:(e[12].y-e[0].y)/t}},mP=e=>({x:(e.points[8].x+e.points[12].x)/2,y:(e.points[8].y+e.points[12].y)/2}),X=e=>document.getElementById(e),hP=X(`video`),gP=X(`replay`),_P=X(`big`),vP=X(`hint`),yP=X(`chain`),bP=X(`name`),xP=X(`clock`),SP=X(`count`),CP=X(`pop`),wP=[X(`save`),X(`save-now`)],TP=window.claude,EP=null;TP?.use(`downloads`).then(e=>{EP=e,tL()}).catch(()=>{});var eF=new e_(X(`stage`),hP),Z=new x0,tF=new l_(eF.canvas,()=>tL()),nF=new c_(X(`arena`)),rF=new nP(X(`arms`)),iF=new rP(X(`yard`)),aF=new xN(hP,()=>nL(`The camera stopped. Tap to start again.`)),oF=`title`,Q=`train`,sF=`fire`,cF=new v_(d_),lF=new y_,uF=new Set,dF=[],fF=null,pF={};try{pF=JSON.parse(localStorage.getItem(`six-signs-hand`)??`{}`)}catch{}var mF=null,hF=new S_,gF=new b_,_F=new _l,vF=!1,yF=new p1,bF=new dP,$=new b0,xF=!1,SF={dx:0,dy:-1},CF=null;try{CF=localStorage.getItem(`six-signs-gear`)}catch{}var wF=function(e){let t=t0();try{let n=JSON.parse(e??`null`),r=(e,t)=>!!e&&!!x1[e.base]&&(!t||C1(e)===t)&&!!S1[e.rarity]&&Number.isFinite(e.power)&&Number.isFinite(e.plus);if(!n||!Number.isInteger(n.night)||n.night<1||!v1.every(e=>r(n.gear?.[e],e)))return t;let i={};for(let e of Object.keys(b1)){let t=n.perks?.[e];Number.isInteger(t)&&t>0&&(i[e]=Math.min(b1[e].most,t))}return{night:n.night,gear:n.gear,bag:(n.bag??[]).filter(e=>r(e)).slice(0,12),gold:Number.isFinite(n.gold)?Math.max(0,Math.floor(n.gold)):0,perks:i,box:Number.isInteger(n.box)&&n.box>=0?n.box%6:0,find:n.find&&r(n.find)?n.find:null}}catch{return t}}(CF),TF=null,EF=wF.night,eI=`sword`,tI=!1,nI=new e1,rI={w:640,h:480},iI=null,aI=``,oI=new Map,sI=0,cI=0,lI=!1,uI=0,dI={palm:{x:0,y:0},tips:[],mouth:{x:0,y:0}},fI=0,pI=0,mI=0,hI=0,gI=0,_I=performance.now(),vI=0,yI=``,bI=``,xI=([e,t,n])=>`rgb(${e*255} ${t*255} ${n*255})`,SI=`<svg viewBox="0 0 100 125" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" aria-hidden="true"><ellipse cx="24" cy="62" rx="13" ry="18"/><path d="M52 46C64 36 78 40 90 30M54 62H92M52 78C64 88 78 84 90 94"/></svg>`,CI=e=>e in x_,wI=e=>e===`blow`?SI:_1(e);function TI(e){oF=e,document.body.dataset.screen=e}function EI(e,t){_P.textContent=e,mI=performance.now()+t}function eL(e){document.documentElement.style.setProperty(`--tech`,xI(yg[e]))}function tL(){let e=tF.best!==null&&(!TP||EP!==null);for(let t of wP)t.hidden=!e}function nL(e=``){tF.drop(),eF.charge={...eF.charge,level:0,technique:null},rL(),X(`error`).textContent=e,TI(`title`)}function rL(){dF=[],mF=fF=null,hF.reset(),eF.hands=[],eF.power=null,eF.glow=null,iL(!1)}function iL(e){eF.split=e&&Q===`survive`,eF.resize(),e&&Q===`survive`&&(_F.height=nF.resize()),e&&Q===`blades`&&(iF.resize(),rF.resize(),$.width=iF.size.width,$.height=iF.size.height)}function aL(e){let t=e instanceof DOMException?e.name:``;return t===`NotAllowedError`&&TP?`The camera isn't available yet. If you just allowed it, tap again. In the Claude app, open this link in Safari or Chrome instead.`:t===`NotAllowedError`?`The game needs your camera to see your hand. Allow it in your browser settings, then try again.`:t===`NotFoundError`?`No camera found on this device.`:t===`NotReadableError`?`Your camera isn't sending a picture. Close any other app that's using it, then try again.`:t===`SecurityError`?`This link needs to be https for the camera to work.`:(console.error(e),t===`NetworkError`?`The hand tracking didn't finish downloading. Check your connection, then tap Play again.`:`The game couldn't start. Reload the page and try again.`)}async function oL(e,t=!1){if(oF!==`loading`){if(Z.unlock(),gP.pause(),Q=e,!aF.open){X(`error`).textContent=``,X(`loading-kit`).innerHTML=`<p>Night ${EF}<span class="gold">${wF.gold}</span></p><div>${v1.map(e=>`<i class="slot-tile" style="--r:${S1[wF.gear[e].rarity].color}">${p0(wF.gear[e])}</i>`).join(``)}</div><div class="next-box">${cR()}</div>`,TI(`loading`);try{await aF.start((e,t)=>{X(`loading-text`).textContent!==e&&(X(`loading-text`).textContent=e),X(`loading-bar`).style.setProperty(`--p`,String(t))},Q!==`blades`)}catch(e){if(e instanceof cN)return;aF.stop(),nL(aL(e));return}}navigator.wakeLock?.request(`screen`).catch(()=>{}),document.body.dataset.mode=Q,fI=performance.now(),tF.clear(),gI=hI=0,fL=null,_P.textContent=``,rL(),X(`skip`).hidden=Q!==`setup`,vP.textContent=``,Q===`train`?sL(sF):Q===`setup`?(yF=new p1,EI(`Copy each sign once`,2200)):Q===`blades`?(bF=new dP,bF.profile=pF,TF=null,wF.find&&(o0(wF,`keep`),nR()),$=new b0(void 0,{night:EF,gear:{...wF.gear},perks:{...wF.perks}}),iI=t?{step:0,done:0,wait:0}:null,$.practice=t,document.body.toggleAttribute(`data-coach`,t),aI=``,iF.clear(),X(`slots`).replaceChildren(...v1.map(e=>{let t=document.createElement(`div`);return t.className=`slot-tile`,t.style.setProperty(`--r`,S1[$.gear[e].rarity].color),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,`${y1[e]}: ${w1($.gear[e])}`),t.innerHTML=p0($.gear[e]),t})),oI.clear(),sI=0,X(`call`).textContent=``,X(`picks`).hidden=!0,t||Z.gong()):Q===`survive`?(_F=new _l,gF=new b_,vF=!1,X(`picks`).hidden=!0,X(`call`).textContent=``,nF.clear(),cL()):(lF=new y_,uF=new Set,cF=new v_(d_),Z.gong(),EI(`Break the masks`,1800)),xP.textContent=SP.textContent=``,TI(`play`),(Q===`survive`||Q===`blades`)&&iL(!0)}}function sL(e){sF=e,hF.reset(),cF=new v_(CI(e)?[]:[e],!0);for(let t of X(`techs`).children)t.setAttribute(`aria-pressed`,String(t.dataset.tech===e))}function cL(){let e=X(`strip`);if(!e.children.length)for(let t of d_){let n=document.createElement(`div`);n.className=`recipe`,n.style.setProperty(`--c`,xI(yg[t])),n.innerHTML=[...u_[t].signs,u_[t].release].map(e=>`<i>${wI(e)}</i>`).join(``),e.append(n)}d_.forEach((t,n)=>{let r=e.children[n],i=gF.fits(t);r.classList.toggle(`on`,i),[...r.children].forEach((e,t)=>e.classList.toggle(`done`,i&&t<gF.step))})}function lL(e,t){e.person&&eF.setPerson(e.person),e.mouth?(dI.mouth=eF.toScreen(e.mouth),e.mouth.blowing?uI||=t:uI=0):e.mouth===null&&(uI=0),Q===`blades`&&(rI={w:hP.videoWidth||640,h:hP.videoHeight||480});let n=e=>Q===`blades`?{x:(1-e.x)*rI.w,y:e.y*rI.h}:eF.toScreen(e);e.hands&&function(e,t){xF=!0,dF=e.map(e=>({...e,sign:l1(e.shape,pF)})),eF.hands=dF.map(e=>e.points),dF.length&&(fI=t);let n=fF?.points[9],r=e=>n?Math.hypot(e.points[9].x-n.x,e.points[9].y-n.y):0,i=[...dF].sort((e,t)=>r(e)-r(t));if(fF=i.find(e=>e.sign)??i[0]??null,mF=fF?.sign??null,!fF)return;let a=fF.points;dI.palm={x:(a[0].x+a[9].x)/2,y:(a[0].y+a[9].y)/2},dI.tips=[4,8,12,16,20].map(e=>a[e])}(e.hands.map(e=>({shape:e.shape,facing:e.facing,points:e.points.map(n)})),t)}function uL(){let e={palm:{...dI.palm},tips:dI.tips.map(e=>({...e})),mouth:{...dI.mouth}};return!e.mouth.x&&!e.mouth.y&&(e.mouth=e.palm),e}function dL(e,t,n){let r=uL(),i=Q===`trial`?lF.mask:null,a=i?eF.maskAt(i):null,o=!i||i.weakness===e;Z.cast(e),tF.keep(t),hI=n+(e===`crowd`?3500:1900),Q===`train`&&EI(`${u_[e].name}! ${t.toFixed(1)}s`,2200),i&&o?(lF.cast(e,t),uF.add(e),fL={mask:i,until:1/0},EI(`${t.toFixed(1)}s`,1200)):i&&EI(`It shrugs that off`,1400),eF.cast(e,r,a,()=>{fL=null})}var fL=null,pL={fist:`Punch`,two:`Bolt`,horns:`Spikes`,shaka:`Slow`,circle:`Shield`,palm:`Push`};function mL(e,t){navigator.vibrate?.(20),t&&eL(t),eF.burst(dI.palm,26,eF.w*.6,24,t?yg[t]:[.8,.8,.9],.5),CP.innerHTML=_1(e),CP.style.translate=`${dI.palm.x}px ${dI.palm.y}px`,CP.classList.remove(`go`),CP.offsetWidth,CP.classList.add(`go`)}function hL(e){let t=dF.map(e=>({sign:e.sign,x:e.points[9].x,y:e.points[9].y,palm:Math.hypot(e.points[9].x-e.points[0].x,e.points[9].y-e.points[0].y)})),n=hF.update(t,e);return eF.power=hF.kind?{kind:hF.kind,energy:hF.energy}:null,n}function gL(e,t,n){X(`call`).textContent=e,cI=n+t}function _L(e,t){for(let n of e)nF.play(n,_F),n.type===`kill`?Z.kill():n.type===`hurt`?(Z.hit(),navigator.vibrate?.(160)):n.type===`blocked`?Z.lock(3):n.type===`wave`?gL(n.wave===1?`Here they come`:`Wave ${n.wave}`,1800,t):n.type===`boss`?(Z.boss(),gL(`Break the big one`,2600,t)):n.type===`charged`?(Z.chime(),gL(`Charged! Chains hit twice as hard`,2600,t)):n.type===`choose`?(Z.chime(),xL()):n.type===`end`&&(gI=t+1900,Z.gong(),gL(n.won?`You survived!`:`They got you`,1900,t))}function vL(e,t,n){X(`call`).textContent=e,cI=1/0,nI=new e1;let r=X(`picks`);r.replaceChildren(...t.map(({html:e,color:t},r)=>{let i=document.createElement(`button`);return i.innerHTML=e,i.style.setProperty(`--r`,t??`inherit`),i.addEventListener(`click`,()=>n(r)),i})),r.hidden=!1}var yL=`Open hand over a card, then close your fist`;function bL(e,t,n){let r=X(`picks`),i=nI.pull,a=nI.see(dF.map(t=>({x:e(t),open:t.sign===`palm`,fist:t.sign===`fist`})),r.children.length,t);nI.pull>0&&!i&&(Z.lock(1),navigator.vibrate?.(20)),[...r.children].forEach((e,t)=>{let n=t===nI.over;e.classList.toggle(`over`,n),e.classList.toggle(`held`,n&&nI.pull>0),e.style.setProperty(`--p`,n?String(nI.pull):`0`)}),a>=0&&n(a)}function xL(){vL(`Grab an upgrade`,_F.choices.map(e=>({html:`${xc[e].name}<span>${xc[e].text}</span>`})),SL)}function SL(e){_F.choices?.[e]&&(Z.lock(3),X(`picks`).hidden=!0,gF=new b_,_L(_F.choose(e),performance.now()))}var CL=_1(`fist`).replace(/viewBox="[^"]*"/,`viewBox="-125 -235 250 262"`).replace(`</svg>`,`<path d="M-84 -158L-108 -184M-42 -186L-54 -218M42 -186L54 -218M84 -158L108 -184" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/></svg>`),wL=[{weapon:`blade`,name:`Slash`,icon:`<svg viewBox="0 0 60 100" stroke="var(--edge)" stroke-width="4" stroke-linejoin="round" fill="currentColor" aria-hidden="true"><path d="M24 98V62Q19 50 21 34L25 9Q28 1 33 8L38 36Q41 52 38 64V98Z"/><path d="M23 62Q10 52 13 38Q18 33 21 40L27 54Z"/></svg>`,how:`Slice with a flat hand`},{weapon:`bolt`,name:`Lightning`,icon:_1(`two`),how:`Hold it on them until they burst`},{weapon:`fire`,name:`Fireball`,icon:_1(`palm`),how:`Aim, then push when the ring is full`},{weapon:`punch`,name:`Punch`,icon:CL,how:`Kills charge it`}];for(let e of wL){let t=document.createElement(`div`);t.className=`move`,t.style.setProperty(`--c`,xI([...SN[e.weapon]])),t.innerHTML=`<i>${e.icon}</i>${e.name}`,X(`moves`).append(t)}var TL=[{title:`Slash`,text:`Slice through a zombie with a flat hand. The sword is in your hand and cuts whatever it goes through.`,need:3},{title:`Lightning`,text:`Hold up two fingers and point them at a zombie.`,need:3},{title:`Fireball`,text:`Hold your palm still and aim. When the ring fills, push your hand forward.`,need:2},{title:`Ultimate`,text:`When the bar at the top is full, make a fist and punch at the camera. Then steer the beam with that hand.`,need:1}];function EL(e,t,n){iI&&!iI.wait&&iI.step===e&&t&&(iI.done+=t,iI.done<TL[e].need?Z.lock(Math.min(2,iI.done)):(Z.chime(),iI.wait=n+(e===3?4200:1e3)))}function eR(e){let t=e=>Math.max(-.5,Math.min(.5,e*1.5));return{x:t(e.x/rI.w-.5)*$.width,y:t(e.y/rI.h-.5)*$.height}}function tR(e,t){for(let n of e)iF.show(n),n.type===`kill`?(Z.kill(),n.zombie.kind===`king`&&(sI=t+900)):n.type===`stroke`?Z.slash():n.type===`pierce`?(n.hard&&(Z.pierce(n.run),navigator.vibrate?.(12)),n.run>=4&&gL(`${n.run} in one cut`,900,t)):n.type===`burst`?Z.quick(`horns`):n.type===`bite`?(Z.hit(),navigator.vibrate?.(120)):n.type===`full`?(Z.chime(),gL(`Ultimate ready`,1500,t)):n.type===`cross`?(Z.cross(),navigator.vibrate?.(50),sI=t+90,gL(`X cut`,700,t)):n.type===`return`||n.type===`broke`?Z.parry():n.type===`level`?Z.lock(2):n.type===`slam`?Z.blast(70):n.type===`combo`?(Z.combo(n.n),gL(`${n.n} in a row`,900,t)):n.type===`blast`?Z.blast(n.r):n.type===`gold`?(Z.coin(),wF.gold+=n.n,nR()):n.type===`revive`?(Z.ultimate(`sunfall`),navigator.vibrate?.([80,40,200]),sI=t+500,gL(`Second wind`,1500,t)):n.type===`heal`?(Z.quick(`circle`),gL(`Healed`,900,t)):n.type===`block`?(Z.lock(3),gL(`Blocked`,900,t)):n.type===`wave`?gL($.wave===1?`Night ${$.night}`:`Wave ${$.wave}`,1800,t):n.type===`king`?(Z.boss(),gL(`The Grave King`,2600,t)):n.type===`choose`?(Z.chime(),iR()):n.type===`end`&&(gI=t+1700,Z.gong(),gL($.won?`You made it to morning`:`They got you`,1700,t),r0(wF,$.cleared,$.night),$.won&&(wF.night=Math.max(wF.night,$.night+1)),nR())}function nR(){try{localStorage.setItem(`six-signs-gear`,JSON.stringify(wF))}catch{}}var rR=`<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 88L14 52Q2 36 14 22Q32 6 50 28Q68 6 86 22Q98 36 86 52Z"/></svg>`;function iR(){let e=$.choice;e&&vL(`Pick a power for tonight`,e.map(e=>{let{name:t,text:n,of:r}=y0[e],i=wL.find(e=>e.weapon===r);return{color:r===`you`?`#ff6b86`:xI([...SN[r]]),html:`<div class="find power"><i>${i?.icon??rR}</i></div>${t}<span>${n}</span>${$.has(e)&&e!==`heart`?`<span>Have ${$.has(e)}</span>`:``}`}}),aR)}function aR(e){$.choice?.[e]&&(Z.lock(3),X(`picks`).hidden=!0,X(`call`).textContent=``,cI=0,bF=new dP,bF.profile=pF,tR($.choose(e),performance.now()))}function oR(e){let t=wF.find;if(!t)return;TF=e;let n=C1(t),r=wF.gear[n],{color:i,name:a}=S1[t.rarity],o=a0(r,t),s=`${a} ${y1[n].toLowerCase()}`;if(e===`shut`)vL(`You filled a box`,[{color:`#ffd34a`,html:`<div class="find box"><i>${c0(!1)}</i></div>Open it`}],()=>{Z.gong(),navigator.vibrate?.([30,60,120]),oR(`open`)});else if(e===`open`)vL(s,[{color:i,html:`<div class="find box pop"><i>${c0(!0)}</i><i>${p0(t)}</i></div>${w1(t)}<small>${E1(t)}</small><span>${x1[t.base].text}</span>`}],()=>{}),Z.chime(),setTimeout(()=>{TF===`open`&&oR(`decide`)},1500);else{let e=e=>`<small>${E1(r).replace(/ .*/,``)} → ${E1(e)}</small>`,n=e=>{o0(wF,e),nR(),Z.lock(3),e!==`keep`&&Z.chime(),X(`picks`).hidden=!0,X(`call`).textContent=``,cI=0,TF=null,pR()};vL(s,[{color:i,html:`<div class="find"><i>${p0(t)}</i></div><em>Equip it</em>${w1(t)}${e(t)}<span>${x1[t.base].text}</span>`},{color:S1[r.rarity].color,html:`<div class="find"><i>${p0(r)}</i></div><em>Upgrade yours</em>${w1(o)}${e(o)}<span>Uses up the new one</span>`},{color:`#b9b8c8`,html:`<div class="find"><i>${c0(!1)}</i></div><em>Keep for later</em>Put it in your bag`}],e=>n([`equip`,`upgrade`,`keep`][e]))}}function sR(e,t){let n=document.createElement(`button`);return n.className=`gear`,n.style.setProperty(`--r`,S1[e.rarity].color),n.innerHTML=`<i>${p0(e)}</i>${w1(e)}<small>${E1(e)}</small><span>${x1[e.base].text||t}</span>`,n}var cR=()=>`<b>${c0(!1)}</b>${Array.from({length:6},(e,t)=>`<i class="${t<wF.box?`on`:``}"></i>`).join(``)}<span>${6-wF.box} more wave${6-wF.box==1?``:`s`} to fill your box</span>`;function lR(){Q=`blades`,document.body.dataset.mode=Q,TI(`camp`);let e=Math.max(1,wF.night-3);if(X(`path`).replaceChildren(...Array.from({length:5},(t,n)=>{let r=e+n,i=document.createElement(`button`);return i.className=r<wF.night?`won`:``,i.textContent=String(r),i.disabled=r>wF.night,i.setAttribute(`aria-label`,`Night ${r}${r<wF.night?`, survived`:r>wF.night?`, locked`:``}`),i.setAttribute(`aria-pressed`,String(r===EF)),i.addEventListener(`click`,()=>{EF=r,lR()}),i})),X(`camp-box`).innerHTML=cR(),X(`go-blades`).textContent=`Start night ${EF}`,X(`worn`).replaceChildren(...v1.map(e=>{let t=sR(wF.gear[e],y1[e]);return t.setAttribute(`aria-pressed`,String(e===eI)),t.addEventListener(`click`,()=>{eI=e,lR()}),t})),X(`purse`).textContent=String(wF.gold),X(`tab-gear`).setAttribute(`aria-pressed`,String(!tI)),X(`tab-shop`).setAttribute(`aria-pressed`,String(tI)),X(`worn`).hidden=tI,tI){X(`bag`).replaceChildren(...Object.keys(b1).map(e=>{let{name:t,text:n,most:r,icon:i}=b1[e],a=n0(wF,e),o=document.createElement(`button`);return o.className=`gear perk`,o.disabled=a===null||a>wF.gold,o.innerHTML=`<i>${p0({base:i,rarity:0,power:1,plus:0})}</i>${t}<span>${n}</span><small>Level ${wF.perks[e]??0} of ${r}</small>${a===null?`<b class="most">Done</b>`:`<b class="gold">${a}</b>`}`,o.setAttribute(`aria-label`,`${t}, ${n}, ${a===null?`fully upgraded`:`${a} gold`}`),o.addEventListener(`click`,()=>{if(!function(e,t){let n=n0(e,t);return n===null||n>e.gold?!1:(e.gold-=n,e.perks[t]=(e.perks[t]??0)+1,!0)}(wF,e))return;Z.unlock(),Z.chime(),nR();let{scrollTop:t}=X(`bag`);lR(),X(`bag`).scrollTop=t}),o}));return}let t=wF.bag.map((e,t)=>({item:e,i:t})).filter(({item:e})=>C1(e)===eI),n=document.createElement(`h2`),r=document.createElement(`p`);n.textContent=`Swap your ${y1[eI].toLowerCase()}`,r.textContent=`Nothing spare yet. Gear comes from boxes, and clearing six waves fills one.`,X(`bag`).replaceChildren(n,...t.length?t.map(({item:e,i:t})=>{let n=sR(e,S1[e.rarity].name);return n.addEventListener(`click`,()=>{(function(e,t){let n=e.bag[t];n&&(e.bag.splice(t,1),s0(e,e.gear[C1(n)]),e.gear[C1(n)]=n)})(wF,t),nR(),lR()}),n}):[r])}var uR=e=>e.filter(e=>e.type===`kill`).length;function dR(){$.energy=0,cI=0;let e=[...$.zombies].sort((e,t)=>Math.hypot(e.x,e.y)-Math.hypot(t.x,t.y))[0],t=e&&Math.hypot(e.x,e.y)||1;SF=e?{dx:e.x/t,dy:e.y/t}:{dx:0,dy:-1},Z.punch(),Z.ultimate(`sunfall`),navigator.vibrate?.([60,40,300]),EL(3,1,performance.now())}function fR(e,t){Z.fizzle(),eF.fizzle(dI.palm),uF.delete(e),tF.drop(),EI(t,1100)}function pR(){tF.end(),eF.charge={...eF.charge,level:0,technique:null},rL(),X(`again`).textContent=`Go again`,Q===`survive`?function(){let e=0;try{e=Number(localStorage.getItem(`six-signs-survive`))||0,localStorage.setItem(`six-signs-survive`,String(Math.max(e,_F.kills)))}catch{}let t=Math.floor(_F.time/60),n=String(Math.floor(_F.time%60)).padStart(2,`0`);X(`score`).textContent=_F.won?`You survived`:`Wave ${_F.wave}`,X(`score-note`).textContent=`${_F.kills} monsters down in ${t}:${n}. ${_F.kills>e?`New best.`:`Best ${e}.`}`}():Q===`blades`?function(){let e=Math.floor($.time/60),t=String(Math.floor($.time%60)).padStart(2,`0`);X(`score`).textContent=$.won?`Night ${$.night} survived`:`Wave ${$.wave} of 6`,X(`score-note`).textContent=`${$.kills} zombies down in ${e}:${t}, level ${$.level}, best combo ${$.bestCombo}. ${$.gold} gold earned.`,X(`next-box`).innerHTML=cR(),$.won&&(EF=$.night+1),X(`again`).textContent=$.won?`Start night ${EF}`:`Try again`}():function(){let e=0;try{e=Number(localStorage.getItem(`six-signs-best`))||0,localStorage.setItem(`six-signs-best`,String(Math.max(e,lF.broken)))}catch{}X(`score`).textContent=`${lF.broken} mask${lF.broken===1?``:`s`} broken`,X(`score-note`).textContent=[lF.broken?`Fastest chain ${lF.fastest.toFixed(1)}s.`:`Practise a chain, then try again.`,lF.broken>e?`New best.`:e?`Best ${e}.`:``].join(` `)}(),setTimeout(()=>{gP.hidden=!tF.best,tF.best&&oF===`over`&&(URL.revokeObjectURL(bI),gP.src=bI=URL.createObjectURL(tF.best.blob),gP.play().catch(()=>{}))},250),TI(`over`)}async function mR(){if(!tF.best)return;let{blob:e}=tF.best,t=new File([e],`six-signs.${e.type.includes(`mp4`)?`mp4`:`webm`}`,{type:e.type});if(TP){try{await EP?.save({filename:t.name,data:t})}catch{}return}if(matchMedia(`(pointer: coarse)`).matches&&navigator.canShare?.({files:[t]})){try{await navigator.share({files:[t]})}catch{}return}let n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=t.name,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4)}var hR=0,gR=0;function _R(e){requestAnimationFrame(_R);let t=Math.min(.1,(e-_I)/1e3);if(_I=e,(oF===`title`||oF===`loading`||oF===`camp`)&&(eF.idle(),e>hR)){hR=e+1100;let t=_1(t1[gR++%t1.length]);X(`hero`).innerHTML=t,X(`loading-hand`).innerHTML=t}if(oF===`play`){try{let t=aF.poll(e,{mouth:Q===`blades`?!1:Q===`survive`?gF.step>=2&&gF.technique===`fire`:cF.step>=2&&cF.technique===`fire`,person:eF.personWanted});aF.watch(Q===`blades`?2:Q===`survive`?_F.charged?2:1:Q===`train`&&CI(sF)?2:1),t&&lL(t,e)}catch(e){aF.stop(),nL(aL(e))}(function(e,t){if(lI=uI>0&&t-uI>90,Q===`survive`){if(!vF)_P.textContent=`Raise your hand to start`,mF&&(vF=!0,_P.textContent=``,Z.gong());else if(_F.choices)bL(e=>(e.points[9].x/eF.w-.5)*1.3+.5,t,SL);else if(!_F.over){let e=_F.charged?hL(t):null;_F.charged||(hF.reset(),eF.power=null),e&&(Z.ultimate(e),EI(`${x_[e].name}!`,1500),navigator.vibrate?.([60,40,250]),eF.ultimate(e,()=>_L(_F.ultimate(e),performance.now())),gF=new b_);for(let e of gF.update(hF.kind?null:mF,lI&&!hF.kind,t))e.type===`quick`?(mL(e.sign,gF.technique),Z.quick(e.sign),!gF.ready&&t>mI&&EI(pL[e.sign],600),_L(_F.quick(e.sign),t)):e.type===`step`?(Z.lock(e.step),e.step===2&&(tF.begin(),hI=0),e.step===3&&(pI=t,EI(u_[e.technique].call,7e3))):(Z.cast(e.technique),EI(`${u_[e.technique].name}!`,1300),tF.keep(e.seconds),hI=t+(e.technique===`crowd`?3500:1900),eF.cast(e.technique,uL(),eF.exit,()=>_L(_F.cast(e.technique),performance.now())));t>mI&&!gF.ready&&(_P.textContent=``)}vF&&_L(_F.tick(e),t),hI&&t>hI&&(tF.end(),hI=0),cL(),eF.charge={level:gF.step/3,technique:gF.technique,at:dI.palm},vP.textContent=_F.choices?yL:t-fI>1500&&!_F.over?`Raise your hand where the camera can see it`:_F.charged&&!hF.kind&&!_F.choices?`Two hands? Open palms together, then pull apart`:hF.kind?hF.energy<1?`Hold them together…`:`Pull apart!`:``,t>cI&&(X(`call`).textContent=``),X(`hearts`).innerHTML=`♥`.repeat(Math.max(0,_F.hearts))+`<b>${`♥`.repeat(_F.maxHearts-Math.max(0,_F.hearts))}</b>`,X(`hearts`).setAttribute(`aria-label`,`${_F.hearts} hearts left`),X(`wave`).textContent=_F.wave?`Wave ${_F.wave}`:``,X(`kills`).textContent=`${_F.kills} down`,nF.frame(_F,e,t/1e3,gF.technique),gI&&t>gI&&(gI=0,pR());return}if(Q===`blades`){{let n=e,r=t;{(function(e){if(!iI)return;if(iI.wait&&e>iI.wait){if(++iI.step>=TL.length){iI=null,oL(`blades`);return}iI.done=iI.wait=0}$.energy=iI.step===3&&!iI.wait?$.beamKills:0;let{title:t,text:n,need:r}=TL[iI.step],i=`${iI.step} ${iI.done}`;if(i===aI)return;aI=i;let{icon:a,weapon:o}=wL[iI.step];X(`coach`).style.setProperty(`--c`,xI([...SN[o]])),X(`coach-icon`).innerHTML=a,X(`coach-title`).textContent=iI.done>=r?iI.step===3?`That's everything`:`Got it`:t,X(`coach-text`).textContent=n,X(`coach-dots`).innerHTML=Array.from({length:r},(e,t)=>`<i class="${t<iI.done?`on`:``}"></i>`).join(``)})(r);let e=r<sI?n*.2:n,t=!!$.choice||$.over;bF.beamReady=$.full&&!t,bF.loadTime=$.loadTime,bF.boltTime=$.boltTime;let i=xF?bF.see(dF,r):[];xF=!1;let a=e=>e.weapon===`bolt`?mP(e):e,o=1-Math.exp(-n*26),s=bF.tracks.filter(e=>e.shown||r-e.seen<(e.weapon===`blade`?260:120));for(let e of[...oI.keys()])s.some(t=>t.id===e)||oI.delete(e);let c=e=>oI.get(e.id)??eR(a(e));for(let e of s){let t=eR(a(e)),n=oI.get(e.id)??t;oI.set(e.id,{x:n.x+(t.x-n.x)*o,y:n.y+(t.y-n.y)*o})}let l=()=>({x:(c(s[0]).x+c(s[1]).x)/2,y:(c(s[0]).y+c(s[1]).y)/2});for(let e of t?[]:i){if($.choice||$.over)break;if(e.type===`throw`){let t=s.filter(e=>e.weapon===`fire`),n=t.length>1&&e.big?l():t.length===1?c(t[0]):eR(e);Z.launch(e.big),navigator.vibrate?.(40),e.perfect&&(Z.ready(),gL(`Perfect`,700,r)),tR($.fireball(n.x,n.y,e.charge,e.big,e.perfect),r)}else dR()}let u=t||bF.beam?[]:s.filter(e=>e.weapon===`blade`),d=$.wield(u.map(e=>{let t=Math.min(.05,(r-e.seen)/1e3+.015),n=eR({x:e.x+e.lead.x*t,y:e.y+e.lead.y*t});return{id:e.id,...n,from:c(e),dx:e.dir.x,dy:e.dir.y}}),n);EL(0,uR(d),r),tR(d,r);let f=t?null:bF.beam,p={cursors:[],zaps:[],beam:null};$.busy=!!f;for(let n of t?[]:bF.zaps){let t=eR(n),i=$.zap(t.x,t.y,n.big,e);p.zaps.push({path:i.path,big:n.big}),Z.crackle(n.big),EL(1,uR(i.events),r),tR(i.events,r)}if(f){Z.beam(1,!0);let t=eR(f),n=Math.hypot(t.x,t.y);n>18&&(SF={dx:t.x/n,dy:t.y/n}),p.beam={...SF,level:f.level},tR($.beam(SF.dx,SF.dy,e),r)}let m=$.tick(e);m.some(e=>e.type===`blast`)&&EL(2,uR(m),r),tR(m,r),t||(p.cursors=f?[{...eR(f),weapon:`punch`}]:s.map(e=>({...c(e),weapon:e.weapon}))),!t&&!f&&bF.twinFire&&s.length===2&&(p.cursors=[{...l(),weapon:`fire`}]),iF.draw($,p,e,r/1e3);let{width:h,height:g,k:_}=iF.size,v=e=>({x:(e.x+h/2)*_,y:(e.y+g/2)*_});if(rF.frame(s.map(e=>({...v($.swords.find(t=>t.id===e.id)??c(e)),track:t?{...e,weapon:`none`}:e,from:a(e)})),34*_,r/1e3,$.full&&!t),$.choice||TF){let e=X(`picks`).getBoundingClientRect();bL(t=>(v(eR(t.points[9])).x-e.left)/Math.max(1,e.width),r,e=>X(`picks`).children[e].click())}let y=t?void 0:s.find(e=>e.weapon!==`none`);[...X(`moves`).children].forEach((e,n)=>{let{weapon:r}=wL[n];e.classList.toggle(`on`,r===`punch`?!!f||$.full&&!t:!t&&!f&&s.some(e=>e.weapon===r)),e.classList.toggle(`off`,r===`punch`&&!$.full&&!f)});let{energy:b,beamKills:x,need:S}=$,C=e=>p.cursors.some(t=>e.includes(t.weapon));X(`slots`).children[0]?.classList.toggle(`on`,C([`blade`])),X(`slots`).children[1]?.classList.toggle(`on`,C([`bolt`,`fire`,`punch`]));let w=f?f.level:Math.min(1,b/x),T=$.full&&!f;X(`moves`).lastElementChild.style.setProperty(`--p`,String(w)),X(`ult`).style.setProperty(`--p`,String(w)),X(`ult`).classList.toggle(`ready`,T&&!t),X(`ult`).hidden=$.over||!!iI&&iI.step!==3;let ee=f?`Sweep it around!`:T?`Punch!`:`Ultimate ${Math.floor(w*100)}%`;X(`ult`).textContent!==ee&&(X(`ult`).lastElementChild.textContent=ee),X(`combo`).classList.toggle(`on`,$.combo>=3&&!t),X(`combo`).style.setProperty(`--p`,String(Math.max(0,$.comboLeft/3))),X(`combo`).firstElementChild.textContent=`${$.combo} combo`;let E=Math.max(0,$.maxHearts-Math.max(0,$.hearts));X(`hearts`).innerHTML=$.maxHearts>7?`♥ ${Math.max(0,$.hearts)}/${$.maxHearts}`:`♥`.repeat(Math.max(0,$.hearts))+`<b>${`♥`.repeat(E)}</b>`,X(`gold`).textContent=String(wF.gold),X(`hearts`).setAttribute(`aria-label`,`${$.hearts} hearts left`),X(`wave`).textContent=$.wave?`Wave ${$.wave}/6`:``,X(`xp`).style.setProperty(`--p`,String(Math.min(1,$.xp/S))),X(`xp`).lastElementChild.textContent=`Level ${$.level}`,X(`kills`).textContent=`${$.kills} down`,_P.textContent=``;let D=dF.some(e=>{let t=e.points[9];return t.x<rI.w*.07||t.x>rI.w*.93||t.y<rI.h*.07||t.y>rI.h*.95}),te=s.some(e=>e.weapon===`fire`&&e.charge>=1),O=$.choice||TF===`shut`||TF===`decide`;X(`tip`).textContent=$.over&&!O?``:r-fI>1500?`Raise your hands where the camera can see them`:O?nI.pull>0?`Keep hold…`:TF===`shut`?`Open hand over the box, then close your fist`:yL:f?`Steer it with your hand`:te?`Push now!`:D?`Your hand is at the edge of the camera`:$.full?s.some(e=>e.fist)?`Now punch at the camera!`:`Ultimate ready: make a fist and punch`:wL.find(e=>e.weapon===y?.weapon)?.how??`Chop, two fingers, or open palm`,r>cI&&(X(`call`).textContent=``),gI&&r>gI&&(gI=0,wF.find?oR(`shut`):pR())}}return}if(Q===`setup`){{let e=yF.want;if(e){let n=`setup ${e}`;yI!==n&&(yI=n,eL(`fire`),bP.textContent=`${n1[e]} (${yF.step+1} of ${t1.length})`,yP.innerHTML=`<div class="slot now">${_1(e)}</div>`);let r=fF?.shape??null,i=yF.update(r,t);yP.firstElementChild.style.background=`linear-gradient(to top, var(--tech) ${i*100}%, #1e1e38 0)`,vP.textContent=r?i>0?`Hold it…`:f1(e,r)||`Make this sign and hold still`:`Raise your hand where the camera can see it`,i===1&&(Z.lock(3),mL(e,`fire`)),t>mI&&(_P.textContent=``)}else{pF=yF.profile;try{localStorage.setItem(`six-signs-hand`,JSON.stringify(pF))}catch{}Z.chime(),oL(`train`),EI(Object.keys(pF).length?`Got it. Your hand is saved.`:`Using the standard hand`,2200)}}return}if(Q===`train`&&CI(sF)){{let e=sF,n=hL(t);eF.charge={...eF.charge,level:0,technique:null},function(e,t){let n=+(t>=1),r=`${e} ${n}`;if(r===yI)return;yI=r,bP.textContent=x_[e].name,eL(e===`sunfall`?`fire`:`storm`);let i=_1(x_[e].sign),a=e=>`<div style="display:flex;justify-content:center;gap:${e}px"><i style="width:56px">${i}</i><i style="width:56px;transform:scaleX(-1)">${i}</i></div>`;yP.innerHTML=`<div class="slot wide ${n?`done`:`now`}">${a(0)}Together</div><div class="slot wide ${n?`now`:``}">${a(44)}Apart</div>`}(e,hF.energy),n&&(Z.ultimate(n),EI(`${x_[n].name}!`,1800),eF.ultimate(n,()=>{})),t>mI&&(_P.textContent=``),vP.textContent=hF.kind?hF.energy<1?`Hold them together…`:`Pull apart!`:dF.length<2?`Prop your phone up and show both hands`:e===`sunfall`?`Open both hands and bring them together`:`Two fingers up on both hands, close together`}return}eF.power=null;let n=cF.ready;cF.prefer=Q===`trial`?lF.mask?.weakness??null:null;for(let e of cF.update(mF,lI,t))e.type===`lock`?(e.step===1&&(tF.begin(),hI=0),Z.lock(e.step),mL(e.sign,e.technique)):e.type===`ready`?(Z.ready(),pI=t,EI(u_[e.technique].call,9e3)):e.type===`wrong`?Q===`train`?EI(`That's ${n1[e.sign].toLowerCase()}`,1100):fR(e.technique,`Fizzled`):e.type===`expired`?fR(e.technique,`Too slow`):dL(e.technique,e.seconds,t);hI&&t>hI&&(tF.end(),hI=0);let r=cF.technique??(Q===`train`?sF:lF.mask?.weakness??null);if(function(e,t,n){let r=`${e} ${t} ${n}`;if(r===yI||(yI=r,yP.replaceChildren(),bP.textContent=e?u_[e].name:``,!e))return;eL(e);let{signs:i,release:a}=u_[e];[...i,a].forEach((e,r)=>{let i=document.createElement(`div`),a=n&&r>=t;i.className=`slot${r<t?` done`:r===t?` now`:``}${a?` secret`:``}`,a?i.textContent=`?`:i.innerHTML=wI(e),yP.append(i)})}(r,cF.step,Q===`trial`&&r!==null&&uF.has(r)),eF.charge={level:cF.step/3,technique:cF.technique,at:dI.palm},t>mI&&!cF.ready&&(_P.textContent=``),t-fI>1200)vP.textContent=`Raise your hand where the camera can see it`;else if(n&&cF.technique===`fire`&&t-pI>2500)vP.textContent=`Or open your hand`;else if(cF.ready)vP.textContent=``;else if(Q===`train`){let e=u_[sF].signs[cF.step];fF?.shape&&mF!==e?vI||=t:vI=0,vP.textContent=(vI&&t-vI>700?f1(e,fF.shape):``)||`Make: ${n1[e].toLowerCase()}`}else vP.textContent=``;if(Q===`trial`){for(let n of lF.tick(e))n.type===`spawn`&&Z.spawn(),n.type===`hit`&&(Z.hit(),eF.hitPlayer(),uF.delete(n.mask.weakness),navigator.vibrate?.(180),EI(`It got through`,1200)),n.type===`end`&&(gI=t+1700,Z.gong(),EI(`Time!`,1700),cF.reset());xP.textContent=String(Math.ceil(lF.left)),SP.textContent=`${lF.broken} broken`,gI&&t>gI&&(gI=0,pR())}})(t,e)}oF!==`over`&&(oF!==`play`||Q!==`blades`)&&(eF.recording=tF.recording,eF.showCamera=Q!==`blades`&&oF===`play`,eF.frame(t,e/1e3,oF===`play`&&Q===`trial`?fL?.mask??lF.mask:null))}for(let e of d_){let t=document.createElement(`button`);t.dataset.tech=e,t.style.setProperty(`--c`,xI(yg[e])),t.setAttribute(`aria-label`,u_[e].name),t.innerHTML=_1(u_[e].signs[+(e===`crowd`)]),t.addEventListener(`click`,()=>sL(e)),X(`techs`).append(t)}for(let e of Object.keys(x_)){let t=document.createElement(`button`),n=_1(x_[e].sign);t.dataset.tech=e,t.style.setProperty(`--c`,xI(yg[e===`sunfall`?`fire`:`storm`])),t.setAttribute(`aria-label`,`${x_[e].name}, two hands`),t.innerHTML=`<div style="display:flex;height:100%"><i style="flex:1">${n}</i><i style="flex:1;transform:scaleX(-1)">${n}</i></div>`,t.addEventListener(`click`,()=>sL(e)),X(`techs`).append(t)}X(`go-blades`).addEventListener(`click`,()=>oL(`blades`)),X(`ult`).addEventListener(`click`,()=>X(`moves`).lastElementChild.click()),X(`go-play`).addEventListener(`click`,()=>{Z.unlock(),tI=!1,lR()}),X(`go-learn`).addEventListener(`click`,()=>oL(`blades`,!0)),X(`to-camp`).addEventListener(`click`,lR);for(let e of[`tab-gear`,`tab-shop`])X(e).addEventListener(`click`,()=>{tI=e===`tab-shop`,lR()});X(`camp-back`).addEventListener(`click`,()=>{aF.stop(),nL()}),X(`skip`).addEventListener(`click`,()=>yF.skip()),addEventListener(`resize`,()=>{oF===`play`&&(Q===`survive`||Q===`blades`)&&iL(!0)}),X(`coach-skip`).addEventListener(`click`,()=>{iI&&(iI.wait=1)}),X(`moves`).lastElementChild.addEventListener(`click`,()=>{bF.beamReady&&!bF.beam&&(bF.fire(performance.now(),rI.w/2,rI.h/2),dR())}),X(`again`).addEventListener(`click`,()=>oL(Q));for(let e of[`back`,`loading-back`])X(e).addEventListener(`click`,()=>{aF.stop(),nL()});for(let e of wP)e.addEventListener(`click`,mR);document.addEventListener(`visibilitychange`,()=>{document.hidden||(Z.resume(),aF.open&&hP.play().catch(()=>{}))}),yN().catch(()=>{}),requestAnimationFrame(_R);