(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=26,is=30,xc={furnace:{name:`Bigger furnace`,text:`Fireballs hit a wider area`},embers:{name:`Embers`,text:`Fireballs leave the ground burning`},arcs:{name:`Long arcs`,text:`Lightning jumps to 3 more`},burst:{name:`Bad company`,text:`Copies explode harder and wider`},fist:{name:`Heavy fist`,text:`Fist hits harder and further`},bolts:{name:`Split bolt`,text:`Two fingers fires at 1 more`},heart:{name:`Second wind`,text:`Get 2 hearts back`},focus:{name:`Focus`,text:`Ultimate charges faster`}},_l=[`one`,`two`,`three`],i=class{hearts=5;maxHearts=5;wave=0;time=0;kills=0;charge=0;shield=0;slow=0;foes=[];decoys=[];fires=[];choices=null;over=!1;won=!1;owned={};height;random;waveLeft=0;spawnIn=0;safe=0;nextId=1;bossOut=!1;constructor(e=360,t=Math.random){this.height=e,this.random=t}get charged(){return this.charge>=is}get chargeLevel(){return Math.min(1,this.charge/is)}get boss(){return this.foes.find(e=>e.boss)??null}get inView(){return this.foes.filter(e=>Math.abs(e.x)<176&&Math.abs(e.y)<this.height/2-4)}has(e){return this.owned[e]??0}spawn(e,t,n=!1){let r=this.height/2+24,i=Math.min(204/Math.max(1e-6,Math.abs(Math.cos(t))),r/Math.max(1e-6,Math.abs(Math.sin(t)))),a=n?95:3+Math.floor(this.wave/2)+(e===`storm`?2:0);this.foes.push({id:this.nextId++,kind:e,x:Math.cos(t)*i,y:Math.sin(t)*i,hp:a,max:a,boss:n,speed:n?7:(e===`crowd`?21:e===`storm`?13:17)+this.wave*.8,r:n?40:15,stun:0,flash:0,phase:this.random()*6})}tick(e){if(this.over||this.choices)return[];let t=[];this.time+=e,this.wave===0&&(this.wave=1,this.waveLeft=lr,this.spawnIn=1,t.push({type:`wave`,wave:1})),this.shield=Math.max(0,this.shield-e),this.slow=Math.max(0,this.slow-e),this.safe=Math.max(0,this.safe-e);let n=this.wave===6;if(this.waveLeft-=e,n&&!this.bossOut&&(this.bossOut=!0,this.spawn(`fire`,-Math.PI/2,!0),t.push({type:`boss`})),this.spawnIn-=e,this.spawnIn<=0&&(n||this.waveLeft>3)){let e=this.random()*Math.PI*2,t=[`fire`,`storm`,`crowd`][Math.floor(this.random()*3)],r=n?3:2+Math.floor((this.wave+1)/2);for(let n=0;n<r;n++)this.spawn(t,e+(n-(r-1)/2)*.2);this.spawnIn=n?6:Math.max(3,5.4-this.wave*.42)}for(let n of this.foes){if(n.flash=Math.max(0,n.flash-e),n.stun>0){n.stun-=e;continue}let r={x:0,y:0},i=Math.hypot(n.x,n.y);for(let e of this.decoys){let t=Math.hypot(e.x-n.x,e.y-n.y);t<i+60&&t<160&&(i=t,r=e)}let a=r.x-n.x,o=r.y-n.y,s=Math.hypot(a,o)||1,c=n.speed*(this.slow>0?.35:1)*e;if(s>n.r+(r.x||r.y?6:0)&&(n.x+=a/s*c,n.y+=o/s*c),Math.hypot(n.x,n.y)<n.r+13){if(this.shield>0)this.shield=0,t.push({type:`blocked`}),this.shove(150,90);else if(this.safe<=0&&(this.hearts--,this.safe=1.4,t.push({type:`hurt`}),this.shove(130,80),this.hearts<=0))return[...t,...this.finish(!1)]}}for(let t of this.fires){t.left-=e;for(let n of this.foes)Math.hypot(n.x-t.x,n.y-t.y)<t.r+n.r&&this.hurt(n,2.2*e,null)}this.fires=this.fires.filter(e=>e.left>0);for(let n of this.decoys){if(n.left-=e,n.left>0)continue;let r=58+20*this.has(`burst`);t.push({type:`pop`,x:n.x,y:n.y,r}),this.area(n.x,n.y,r,(5+3*this.has(`burst`))*n.power,`crowd`)}if(this.decoys=this.decoys.filter(e=>e.left>0),t.push(...this.sweep()),this.over)return t;if(!n&&this.waveLeft<=0){this.wave++,this.waveLeft=lr,this.spawnIn=1.5;let e=Object.keys(xc).filter(e=>e===`heart`?this.hearts<this.maxHearts:this.has(e)<3);this.choices=e.map(e=>({u:e,k:this.random()})).sort((e,t)=>e.k-t.k).slice(0,3).map(e=>e.u),t.push({type:`choose`})}return t}choose(e){let t=this.choices?.[e];return t?(this.owned[t]=this.has(t)+1,t===`heart`&&(this.hearts=Math.min(this.maxHearts,this.hearts+2)),this.choices=null,[{type:`wave`,wave:this.wave}]):[]}quick(e){if(this.over||this.choices)return[];let t=this.inView.sort((e,t)=>Math.hypot(e.x,e.y)-Math.hypot(t.x,t.y)),n=[];if(e===`fist`){let e=80+14*this.has(`fist`);this.area(0,0,e,2+this.has(`fist`),null),n.push({type:`smash`,r:e})}else if(e===`two`){let e=t.slice(0,1+this.has(`bolts`));e.forEach(e=>this.hurt(e,3,null)),n.push({type:`bolt`,to:e.map(({x:e,y:t})=>({x:e,y:t}))})}else if(e===`horns`){let e=t.slice(0,4);e.forEach(e=>this.hurt(e,1.2,null)),n.push({type:`spikes`,to:e.map(({x:e,y:t})=>({x:e,y:t}))})}else e===`palm`?(this.shove(125,60),n.push({type:`push`,r:125})):e===`shaka`?(this.slow=2,n.push({type:`slow`,r:210})):(this.shield=5,n.push({type:`shield`,r:30}));return[...n,...this.sweep()]}cast(e){if(this.over||this.choices)return[];let t=this.charged?2:1,n=[];if(e===`fire`){let e=82+18*this.has(`furnace`),r={x:0,y:-70},i=-1;for(let t of this.inView){let n=this.foes.reduce((n,r)=>n+ +(Math.hypot(t.x-r.x,t.y-r.y)<e),0)+60/(60+Math.hypot(t.x,t.y));n>i&&(i=n,r={x:t.x,y:t.y})}this.area(r.x,r.y,e,8*t,`fire`),this.has(`embers`)&&this.fires.push({...r,r:e*.8,left:2+2*this.has(`embers`)}),n.push({type:`fire`,...r,r:e})}else if(e===`storm`){let e=[{x:0,y:0}],r=this.inView;for(let n=0;n<6+3*this.has(`arcs`)&&r.length;n++){let n=e[e.length-1];r.sort((e,t)=>Math.hypot(e.x-n.x,e.y-n.y)-Math.hypot(t.x-n.x,t.y-n.y));let i=r.shift();e.push({x:i.x,y:i.y}),i.stun=Math.max(i.stun,.8),this.hurt(i,6*t,`storm`)}n.push({type:`storm`,path:e})}else{let e=this.random()*6;this.decoys.push(...[0,1,2].map(n=>({x:Math.cos(e+n*2.094)*85,y:Math.sin(e+n*2.094)*85,left:4.5,power:t}))),n.push({type:`crowd`})}return[...n,...this.sweep()]}ultimate(e){if(this.over||this.choices||!this.charged)return[];this.charge=0;for(let t of this.foes)this.hurt(t,e===`sunfall`?30:16,null),e===`stormline`&&(t.stun=5);return[{type:`ultimate`,kind:e},...this.sweep()]}hurt(e,t,n){e.hp-=t*(n===e.kind&&!e.boss?2:1),e.flash=.12}area(e,t,n,r,i){for(let a of this.foes)Math.hypot(a.x-e,a.y-t)<n+a.r&&this.hurt(a,r,i)}shove(e,t){for(let n of this.foes){let r=Math.hypot(n.x,n.y)||1;if(r>e+n.r)continue;let i=t*(n.boss?.3:1);n.x+=n.x/r*i,n.y+=n.y/r*i,n.stun=Math.max(n.stun,.3)}}sweep(){let e=[],t=this.charged,n=!1;for(let t of this.foes)t.hp<=0&&(this.kills++,this.charge+=1+.35*this.has(`focus`),e.push({type:`kill`,foe:t}),n||=t.boss);return this.foes=this.foes.filter(e=>e.hp>0),this.charged&&!t&&e.push({type:`charged`}),n&&e.push(...this.finish(!0)),e}finish(e){return this.over=!0,this.won=e,[{type:`end`,won:e}]}},a=1e3,o=1001,s=1002,c=1003,l=1004,u=1005,d=1006,f=1007,p=1008,m=1009,h=1010,g=1011,_=1012,v=1013,y=1014,b=1015,x=1016,S=1017,C=1018,ee=1020,w=35902,te=35899,T=1021,E=1022,ne=1023,D=1026,O=1027,k=1028,re=1029,A=1030,ie=1031,ae=1033,oe=33776,se=33777,j=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37488,_e=37489,ve=37490,ye=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,et=37815,tt=37816,nt=37817,rt=37818,it=37819,at=37820,ot=37821,st=36492,ct=36494,lt=36495,ut=36283,dt=36284,ft=36285,pt=36286,M=2300,mt=2301,ht=2302,gt=2303,N=2400,_t=2401,vt=2402,yt=3200,bt=`srgb`,xt=`srgb-linear`,St=`linear`,Ct=`srgb`,wt=7680,Tt=35044,Et=2e3;function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var tn={};function nn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=rn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function an(...e){let t=e.join(` `);t in tn||(tn[t]=!0,P(...e))}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new R,_n=new hn,z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return an(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return an(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return an(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new z,yn=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:xt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?St:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=en(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new R,ir=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=o,i=o,a=d,s=p,c=ne,l=m,u=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=dn(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case a:e.x-=Math.floor(e.x);break;case o:e.x=e.x<0?0:1;break;case s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case a:e.y-=Math.floor(e.y);break;case o:e.y=e.y<0?0:1;break;case s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=I(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:d,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:d,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ur=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],ee=r[12],w=r[1],te=r[5],T=r[9],E=r[13],ne=r[2],D=r[6],O=r[10],k=r[14],re=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*w+s*ne+c*re,i[4]=a*S+o*te+s*D+c*A,i[8]=a*C+o*T+s*O+c*ie,i[12]=a*ee+o*E+s*k+c*ae,i[1]=l*x+u*w+d*ne+f*re,i[5]=l*S+u*te+d*D+f*A,i[9]=l*C+u*T+d*O+f*ie,i[13]=l*ee+u*E+d*k+f*ae,i[2]=p*x+m*w+h*ne+g*re,i[6]=p*S+m*te+h*D+g*A,i[10]=p*C+m*T+h*O+g*ie,i[14]=p*ee+m*E+h*k+g*ae,i[3]=_*x+v*w+y*ne+b*re,i[7]=_*S+v*te+y*D+b*A,i[11]=_*C+v*T+y*O+b*ie,i[15]=_*ee+v*E+y*k+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,ee=l*h-d*p,w=l*g-f*p,te=u*h-d*m,T=u*g-f*m,E=d*g-f*h,ne=_*E-v*T+y*te+b*w-x*ee+S*C;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/ne;return e[0]=(o*E-s*T+c*te)*D,e[1]=(r*T-n*E-i*te)*D,e[2]=(m*S-h*x+g*b)*D,e[3]=(d*x-u*S-f*b)*D,e[4]=(s*w-a*E-c*ee)*D,e[5]=(t*E-r*w+i*ee)*D,e[6]=(h*y-p*S-g*v)*D,e[7]=(l*S-d*y+f*v)*D,e[8]=(a*T-o*w+c*C)*D,e[9]=(n*w-t*T-i*C)*D,e[10]=(p*x-m*y+g*_)*D,e[11]=(u*y-l*x-f*_)*D,e[12]=(o*ee-a*te-s*C)*D,e[13]=(t*te-n*ee+r*C)*D,e[14]=(m*v-p*b-h*_)*D,e[15]=(l*b-u*v+d*_)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new R,fr=new ur,pr=new R(0,0,0),mr=new R(1,1,1),hr=new R,gr=new R,_r=new R,vr=new ur,yr=new hn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new R,wr=new hn,Tr=new ur,Er=new R,ei=new R,ti=new R,ni=new hn,ri=new R(1,0,0),ii=new R(0,1,0),ai=new R(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new br,r=new hn,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ur},normalMatrix:{value:new z}}),this.matrix=new ur,this.matrixWorld=new ur,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?F(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new R(0,1,0);var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=gi[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return xn.workingToColorSpace(xi.copy(this),e),Math.round(I(xi.r*255,0,255))*65536+Math.round(I(xi.g*255,0,255))*256+Math.round(I(xi.b*255,0,255))}getHexString(e=bt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=bt){xn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=fn(_i.h,vi.h,t),r=fn(_i.s,vi.s,t),i=fn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new bi;bi.NAMES=gi;var Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new R,wi=new R,Ti=new R,Ei=new R,ea=new R,ta=new R,na=new R,ra=new R,ia=new R,aa=new R,oa=new ar,sa=new ar,ca=new ar,la=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new R,new R,new R,new R,new R,new R,new R,new R],fa=new R,pa=new ua,ma=new R,ha=new R,ga=new R,_a=new R,va=new R,ya=new R,ba=new R,xa=new R,Sa=new R,Ca=new R,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new R,eo=new L,to=0,no=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tt,this.updateRanges=[],this.gpuType=b,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new ua,so=new R,co=new R,lo=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new ur,po=new fi,mo=new R,ho=new ua,go=new ua,_o=new R,vo=new R,yo=new R,bo=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=new R,So=new R,Co=new z,wo=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wt,this.stencilZFail=wt,this.stencilZPass=wt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new R,ts=new R,ns=new R,rs=new R,t=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=rs.dot(this.direction),s=-rs.dot(ns),c=rs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ts).addScaledVector(ns,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),r=es.dot(es)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,ee,w,te,T,E,ne,D,O,k,re;if(y>=b&&y>=x?(ee=s,T=u,D=p,re=g,s>=0?(S=c,C=l,w=d,te=f,E=m,ne=h,O=_,k=v):(S=l,C=c,w=f,te=d,E=h,ne=m,O=v,k=_)):b>=x?(ee=c,T=d,D=m,re=_,c>=0?(S=l,C=s,w=f,te=u,E=h,ne=p,O=v,k=g):(S=s,C=l,w=u,te=f,E=p,ne=h,O=g,k=v)):(ee=l,T=f,D=h,re=v,l>=0?(S=s,C=c,w=u,te=d,E=p,ne=m,O=g,k=_):(S=c,C=s,w=d,te=u,E=m,ne=p,O=_,k=g)),ee===0)return null;let A=S/ee,ie=C/ee,ae=1/ee,oe=w-A*T,se=te-ie*T,j=E-A*D,ce=ne-ie*D,le=O-A*re,ue=k-ie*re,de=le*ce-ue*j,fe=oe*ue-se*le,pe=j*se-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*T+fe*D+pe*re);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},os=new ur,ss=new t,cs=new lo,ls=new R,us=new R,ds=new R,fs=new R,ps=new R,ms=new R,hs=new R,gs=new L,_s=new L,vs=new L,ys=new ar,bs=new ar,xs=new R,Ss=new R,Cs=class extends fi{constructor(e=new bo,t=new as){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ys.fromBufferAttribute(a[e],t),o?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(n),r))}n.add(bs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),ss.copy(e.ray).recast(e.near),cs.containsPoint(ss.origin)===!1&&(ss.intersectSphere(cs,ls)===null||ss.origin.distanceToSquared(ls)>(e.far-e.near)**2)||(os.copy(i).invert(),ss.copy(e.ray).applyMatrix4(os),(n.boundingBox===null||ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ws(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ws(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ws(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ws(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ws(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,us),e.getVertexAttribute(`position`,c,ds),e.getVertexAttribute(`position`,l,fs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,us,ds,fs,xs);if(u){let t=new R;la.getBarycoord(xs,us,ds,fs,t),i&&(e.getVertexAttribute(`uv`,s,gs),e.getVertexAttribute(`uv`,c,_s),e.getVertexAttribute(`uv`,l,vs),u.uv=new L().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gs),e.getVertexAttribute(`uv1`,c,_s),e.getVertexAttribute(`uv1`,l,vs),u.uv1=new L().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ps),e.getVertexAttribute(`normal`,c,ms),e.getVertexAttribute(`normal`,l,hs),u.normal=new R().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};la.getNormal(us,ds,fs,n.normal),u.face=n,u.barycoord=t}return u}var Ts=class extends ir{constructor(e=null,t=1,n=1,r,i,a,o,s,l=c,u=c,d,f){super(null,a,o,s,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Es=new lo,ec=new L(.5,.5),tc=new R,nc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476+ec.distanceTo(e.center),Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new ur,ic=class e{constructor(){this.coordinateSystem=Et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nc),n[e].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ac=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new bi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oc=new ur,sc=new t,cc=new lo,lc=new R,uc=class extends fi{constructor(e=new bo,t=new ac){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),cc.radius+=i,e.ray.intersectsSphere(cc)===!1)return;oc.copy(r).invert(),sc.copy(e.ray).applyMatrix4(oc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);lc.fromBufferAttribute(l,n),dc(lc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)lc.fromBufferAttribute(l,a),dc(lc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dc(e,t,n,r,i,a,o){let s=sc.distanceSqToPoint(e);if(s<n){let n=new R;sc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fc=class extends ir{constructor(e,t,n,r,i=d,a=d,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},pc=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hc=class extends ir{constructor(e,t,n=y,r,i,a,o=c,s=c,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gc=class extends hc{constructor(e,t=y,n=301,r,i,a=c,o=c,s,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_c=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vc=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,ee=g+1,w=0,te=0,T=new R;for(let a=0;a<ee;a++){let o=a*y-x;for(let s=0;s<C;s++)T[e]=(s*v-b)*r,T[t]=o*i,T[n]=S,c.push(T.x,T.y,T.z),T[e]=0,T[t]=0,T[n]=m>0?1:-1,l.push(T.x,T.y,T.z),u.push(s/h),u.push(1-a/g),w+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),te+=6}o.addGroup(f,te,_),f+=te,d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yc=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function bc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sc(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=bc(e[n]);for(let e in r)t[e]=r[e]}return t}function Sc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var wc={clone:bc,merge:n},Tc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ec=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,el=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tc,this.fragmentShader=Ec,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ur().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends el{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nl=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function al(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ol=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sl=class extends ol{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _t:i=e,o=2*t-n;break;case vt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _t:a=e,s=2*n-t;break;case vt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cl=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ll=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends ol{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pl(n,t,g,y,r);i[p]=dl(x,o,_,b,m)}return i}};function dl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ml=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),al(e.settings)&&(n.settings={inTangents:il(e.settings.inTangents,Array),outTangents:il(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case M:t=this.InterpolantFactoryMethodDiscrete;break;case mt:t=this.InterpolantFactoryMethodLinear;break;case ht:t=this.InterpolantFactoryMethodSmooth;break;case gt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return M;case this.InterpolantFactoryMethodLinear:return mt;case this.InterpolantFactoryMethodSmooth:return ht;case this.InterpolantFactoryMethodBezier:return gt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;al(this.settings)&&(hl(this.settings.inTangents,e),hl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;al(this.settings)&&(gl(this.settings.inTangents,e),gl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ht,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,al(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ml.prototype.ValueTypeName=``,ml.prototype.TimeBufferType=Float32Array,ml.prototype.ValueBufferType=Float32Array,ml.prototype.DefaultInterpolation=mt;var r=class extends ml{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=M,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};vl.prototype.ValueTypeName=`color`;var yl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};yl.prototype.ValueTypeName=`number`;var bl=class extends ol{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};xl.prototype.ValueTypeName=`quaternion`,xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends ml{constructor(e,t,n){super(e,t,n)}};Sl.prototype.ValueTypeName=`string`,Sl.prototype.ValueBufferType=Array,Sl.prototype.DefaultInterpolation=M,Sl.prototype.InterpolantFactoryMethodLinear=void 0,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends ml{constructor(e,t,n,r){super(e,t,n,r)}};Cl.prototype.ValueTypeName=`vector`;var wl=new R,Tl=new hn,El=new R,eu=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ur,this.projectionMatrix=new ur,this.projectionMatrixInverse=new ur,this.coordinateSystem=Et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wl,Tl,El),El.x===1&&El.y===1&&El.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,El.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tu=new R,nu=new L,ru=new L,iu=class extends eu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tu.x,tu.y).multiplyScalar(-e/tu.z),tu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tu.x,tu.y).multiplyScalar(-e/tu.z)}getViewSize(e,t){return this.getViewBounds(e,nu,ru),t.subVectors(ru,nu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},au=class extends eu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=-90,su=1,cu=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new iu(ou,su,e,t);r.layers=this.layers,this.add(r);let i=new iu(ou,su,e,t);i.layers=this.layers,this.add(i);let a=new iu(ou,su,e,t);a.layers=this.layers,this.add(a);let o=new iu(ou,su,e,t);o.layers=this.layers,this.add(o);let s=new iu(ou,su,e,t);s.layers=this.layers,this.add(s);let c=new iu(ou,su,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lu=class extends iu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uu=RegExp(`[\\[\\]\\.:\\/]`,`g`),du=`[^\\[\\]\\.:\\/]`,fu=`((?:WC+[\\/:])*)`.replace(`WC`,du),pu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,du),mu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,du),hu=RegExp(`^`+fu+`([^\\[\\]:\\/]+)?`+pu+mu+`$`),gu=[`material`,`materials`,`bones`,`map`],_u=[`__proto__`,`constructor`,`prototype`],vu=class{constructor(e,t,n){let r=n||yu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(uu,``)}static parseTrackName(e){let t=hu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_u.includes(r)||_u.includes(n.objectIndex)||_u.includes(i)||_u.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function bu(e,t,n,r){let i=function(e){switch(e){case m:case h:return{byteLength:1,components:1};case _:case g:case x:return{byteLength:2,components:1};case S:case C:return{byteLength:2,components:4};case y:case v:case b:return{byteLength:4,components:1};case w:case te:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case k:case re:return e*t/i.components*i.byteLength;case A:case ie:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case ne:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ve:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}yu.Composite=vu,yu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yu.prototype.GetterByBindingType=[yu.prototype._getValue_direct,yu.prototype._getValue_array,yu.prototype._getValue_arrayElement,yu.prototype._getValue_toArray],yu.prototype.SetterByBindingTypeAndVersioning=[[yu.prototype._setValue_direct,yu.prototype._setValue_direct_setNeedsUpdate,yu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_array,yu.prototype._setValue_array_setNeedsUpdate,yu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_arrayElement,yu.prototype._setValue_arrayElement_setNeedsUpdate,yu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_fromArray,yu.prototype._setValue_fromArray_setNeedsUpdate,yu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function xu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Su(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Cu={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
			`},r=new vc(5,5,5),i=new el({name:`CubemapFromEquirect`,uniforms:bc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=d),new cu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cu(1,10,null),this._boxMesh=new Cs(new vc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eu(e,t,n){return new wu(e,{minFilter:p,generateMipmaps:t,type:x,colorSpace:xt,depthBuffer:n})}function ed(e,t,n){return new el({name:e,uniforms:t,vertexShader:Cu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function td(e){return ed(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}var rd=256,id=256,ad=512,od=class{constructor(e){this._cubeMapGenerator=new Tu(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),rd),o=Math.min(2*a,id),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eu(a,!1,!1),n.texture.minFilter=d);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ed(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),id),ad);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},B={common:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},sd={basic:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Cu.meshbasic_vert,fragmentShader:Cu.meshbasic_frag},lambert:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new bi(0)},envMapIntensity:{value:1}}]),vertexShader:Cu.meshlambert_vert,fragmentShader:Cu.meshlambert_frag},phong:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new bi(0)},specular:{value:new bi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cu.meshphong_vert,fragmentShader:Cu.meshphong_frag},standard:{uniforms:n([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new bi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cu.meshphysical_vert,fragmentShader:Cu.meshphysical_frag},toon:{uniforms:n([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new bi(0)}}]),vertexShader:Cu.meshtoon_vert,fragmentShader:Cu.meshtoon_frag},matcap:{uniforms:n([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Cu.meshmatcap_vert,fragmentShader:Cu.meshmatcap_frag},points:{uniforms:n([B.points,B.fog]),vertexShader:Cu.points_vert,fragmentShader:Cu.points_frag},dashed:{uniforms:n([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cu.linedashed_vert,fragmentShader:Cu.linedashed_frag},depth:{uniforms:n([B.common,B.displacementmap]),vertexShader:Cu.depth_vert,fragmentShader:Cu.depth_frag},normal:{uniforms:n([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Cu.meshnormal_vert,fragmentShader:Cu.meshnormal_frag},sprite:{uniforms:n([B.sprite,B.fog]),vertexShader:Cu.sprite_vert,fragmentShader:Cu.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cu.background_vert,fragmentShader:Cu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:Cu.backgroundCube_vert,fragmentShader:Cu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cu.cube_vert,fragmentShader:Cu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cu.equirect_vert,fragmentShader:Cu.equirect_frag},distance:{uniforms:n([B.common,B.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cu.distance_vert,fragmentShader:Cu.distance_frag},shadow:{uniforms:n([B.lights,B.fog,{color:{value:new bi(0)},opacity:{value:1}}]),vertexShader:Cu.shadow_vert,fragmentShader:Cu.shadow_frag}};sd.physical={uniforms:n([sd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new bi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new bi(0)},specularColor:{value:new bi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:Cu.meshphysical_vert,fragmentShader:Cu.meshphysical_frag};var cd={r:0,b:0,g:0},ld=new ur,ud=new z;ud.set(-1,0,0,0,1,0,0,0,1);function dd(e,t,n,r,i,a){let o=new bi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new od(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(cd,Cc(e)),n.buffers.color.setClear(cd.r,cd.g,cd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cs(new vc(1,1,1),new el({name:`BackgroundCubeMaterial`,uniforms:bc(sd.backgroundCube.uniforms),vertexShader:sd.backgroundCube.vertexShader,fragmentShader:sd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ld.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ud),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==Ct,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cs(new yc(2,2),new el({name:`BackgroundMaterial`,uniforms:bc(sd.background.uniforms),vertexShader:sd.background.vertexShader,fragmentShader:sd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==Ct,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function md(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gd=256,_d=3,vd=20,yd=256,bd=16,xd=3,Sd=new R,Cd=new bi,wd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cd));let h=new cu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),n=Math.log2(e)-_d;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ed(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Td(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wu(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ed(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ef(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function rf(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cr(h,p,m,u);g.type=b,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new L(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function af(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var of={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sf(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ao([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cs(u,d),p=new au(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sr(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hc(t,n),a===!0&&(l.format=O,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=of[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var cf=new ir,lf=new hc(1,1),uf=new gc(1),df=new cr,ff=new e,pf=new pc,mf=[],hf=[],gf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function yf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mf[i];if(a===void 0&&(a=new Float32Array(i),mf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sf(e,t){let n=hf[t];n===void 0&&(n=new Int32Array(t),hf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2fv(this.addr,t),xf(n,t)}}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bf(n,t))return;e.uniform3fv(this.addr,t),xf(n,t)}}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4fv(this.addr,t),xf(n,t)}}function ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;vf.set(r),e.uniformMatrix2fv(this.addr,!1,vf),xf(n,r)}}function tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;_f.set(r),e.uniformMatrix3fv(this.addr,!1,_f),xf(n,r)}}function np(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;gf.set(r),e.uniformMatrix4fv(this.addr,!1,gf),xf(n,r)}}function rp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2iv(this.addr,t),xf(n,t)}}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bf(n,t))return;e.uniform3iv(this.addr,t),xf(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4iv(this.addr,t),xf(n,t)}}function sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2uiv(this.addr,t),xf(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bf(n,t))return;e.uniform3uiv(this.addr,t),xf(n,t)}}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4uiv(this.addr,t),xf(n,t)}}function dp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dp(lf):cf,n.setTexture2D(t||a,i)}function pp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ff,i)}function mp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dp(uf):pf,n.setTextureCube(t||a,i)}function hp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||df,i)}function gp(e,t){e.uniform1fv(this.addr,t)}function _p(e,t){let n=yf(t,this.size,2);e.uniform2fv(this.addr,n)}function vp(e,t){let n=yf(t,this.size,3);e.uniform3fv(this.addr,n)}function yp(e,t){let n=yf(t,this.size,4);e.uniform4fv(this.addr,n)}function bp(e,t){let n=yf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xp(e,t){let n=yf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sp(e,t){let n=yf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Cp(e,t){e.uniform1iv(this.addr,t)}function wp(e,t){e.uniform2iv(this.addr,t)}function Tp(e,t){e.uniform3iv(this.addr,t)}function Ep(e,t){e.uniform4iv(this.addr,t)}function em(e,t){e.uniform1uiv(this.addr,t)}function tm(e,t){e.uniform2uiv(this.addr,t)}function nm(e,t){e.uniform3uiv(this.addr,t)}function rm(e,t){e.uniform4uiv(this.addr,t)}function im(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i),o;bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dp(lf):cf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function am(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i);bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ff,a[e])}function om(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i),o;bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dp(uf):pf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sm(e,t,n){let r=this.cache,i=t.length,a=Sf(n,i);bf(r,a)||(e.uniform1iv(this.addr,a),xf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||df,a[e])}var cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Cf;case 35664:return wf;case 35665:return Tf;case 35666:return Ef;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return rp;case 35667:case 35671:return ip;case 35668:case 35672:return ap;case 35669:case 35673:return op;case 5125:return sp;case 36294:return cp;case 36295:return lp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return fp;case 35679:case 36299:case 36307:return pp;case 35680:case 36300:case 36308:case 36293:return mp;case 36289:case 36303:case 36311:case 36292:return hp}}(t.type)}},lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return gp;case 35664:return _p;case 35665:return vp;case 35666:return yp;case 35674:return bp;case 35675:return xp;case 35676:return Sp;case 5124:case 35670:return Cp;case 35667:case 35671:return wp;case 35668:case 35672:return Tp;case 35669:case 35673:return Ep;case 5125:return em;case 36294:return tm;case 36295:return nm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return sm}}(t.type)}},um=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dm=/(\w+)(\])?(\[|\.)?/g;function fm(e,t){e.seq.push(t),e.map[t.id]=t}function pm(e,t,n){let r=e.name,i=r.length;for(dm.lastIndex=0;;){let a=dm.exec(r),o=dm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fm(n,l===void 0?new cm(s,e,t):new lm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new um(s),fm(n,e)),n=e}}}var mm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gm=37297,_m=0,vm=new z;function ym(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var bm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},xm=new R;function Sm(e){return e!==``}function Cm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Em(e){return e.replace(Tm,eh)}function eh(e,t){let n=Cu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Em(n)}var th=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(e){return e.replace(th,rh)}function rh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ih(e){let t=`precision ${e.precision} float;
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
`),g=[ih(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cu.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=bm[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cu.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(vm,xn.workingColorSpace,e);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case Ct:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(xm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xm.x.toFixed(4)}, ${xm.y.toFixed(4)}, ${xm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sm).join(`
`)),o=Em(o),o=Cm(o,n),o=wm(o,n),s=Em(s),s=Cm(s,n),s=wm(s,n),o=nh(o),s=nh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hm(i,i.VERTEX_SHADER,v),x=hm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ym(i,b,`vertex`),n=ym(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mm(i,m),ee=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let ee;this.getAttributes=function(){return ee===void 0&&S(this),ee};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(m,gm)),w},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lh=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dh(e),t.set(e,n)),n}},dh=class{constructor(e){this.id=lh++,this.code=e,this.usedTimes=0}};function fh(e,t,n,r,i,a){let o=new xr,s=new uh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let ee=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,w=ee===void 0?0:ee.length,te=0,T,E,ne,D;if(v.morphAttributes.position!==void 0&&(te=1),v.morphAttributes.normal!==void 0&&(te=2),v.morphAttributes.color!==void 0&&(te=3),S){let e=sd[S];T=e.vertexShader,E=e.fragmentShader}else{T=i.vertexShader,E=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,D=t.id}let O=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,j=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,M=!!i.extensions,mt=0;i.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:T,fragmentShader:E,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?ht.length-1:null,envMapSize:se?ht[0].width:null,aoMap:j,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:j&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:te,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:M&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(M&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sd[t];n=wc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ch(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ph(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function mh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||mh),r.length>1&&r.sort(t||hh),i.length>1&&i.sort(t||hh)}}}function _h(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new gh,e.set(t,[i])):n>=r.length?(i=new gh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function vh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new bi};break;case`SpotLight`:n={position:new R,direction:new R,color:new bi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new bi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new bi,groundColor:new bi};break;case`RectAreaLight`:n={color:new bi,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var yh=0;function bh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xh(e){let t=new vh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new ur,o=new ur;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(bh);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,ee=x.distance,w=null;if(x.shadow&&x.shadow.map&&(w=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=w;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=w,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=ee,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=w,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=w,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Sh(e){let t=new xh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ch(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sh(e),t.set(n,[a])):r>=i.length?(a=new Sh(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var wh=`void main() {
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
}`,Eh=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],eg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],tg=new ur,ng=new R,rg=new R;function ig(e,t,n){let r=new nc,i=new L,a=new L,o=new ar,s=new nl,l=new rl,u={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new el({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:wh,fragmentShader:Th}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new bo;g.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Cs(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],p=u.shadow;if(p===void 0){P(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new sr(i.x,i.y,{format:A,type:x,minFilter:d,magFilter:d,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new hc(i.x,i.y,b),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c}else u.isPointLight?(p.map=new wu(i.x),p.map.depthTexture=new gc(i.x,y)):(p.map=new sr(i.x,i.y),p.map.depthTexture=new hc(i.x,i.y,y)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=d,p.map.depthTexture.magFilter=d):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,s);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ng.setFromMatrixPosition(u.matrixWorld),e.position.copy(ng),rg.copy(e.position),rg.add(Eh[t]),e.up.copy(eg[t]),e.lookAt(rg),e.updateMatrixWorld(),n.makeTranslation(-ng.x,-ng.y,-ng.z),tg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(tg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),w(n,s,i,u,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}S=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(i.x,i.y,{format:A,type:x}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function ee(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,te)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=ee(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=ee(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function te(e){e.target.removeEventListener(`dispose`,te);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ag(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,ee=null,w=null,te=null,T=null,E=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,k=e.getParameter(e.VERSION);k.indexOf(`WebGL`)===-1?k.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ar().fromArray(ie),se=new ar().fromArray(ae);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(T!==n||E!==i)&&(T=n,E=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==te&&(D&&e.lineWidth(t),te=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ne-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ne-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,ee=null,w=null,te=null,T=null,E=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function og(e,t,n,r,i,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,ee=new FinalizationRegistry(e=>C.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function te(e,t){return w?new OffscreenCanvas(e,t):en(`canvas`)}function T(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=te(n,a));let o=t?te(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ne(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?St:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),ee.register(e,t,t)}function ae(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),ee.unregister(t))}function oe(e){j(e.target)}function se(e){ce(e.target)}function j(e){e.removeEventListener(`dispose`,oe),ae(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ce(t){t.removeEventListener(`dispose`,se),ae(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}let ue=0;function de(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,a){let o=r.get(t);t.version>0&&o.__version!==t.version?function(t,a,o){if(a.image.length!==6)return;let s=_e(t,a),c=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let l=r.get(c);if(c.version!==l.__version||s===!0){n.activeTexture(e.TEXTURE0+o);let t=xn.getPrimaries(xn.workingColorSpace),r=a.colorSpace===``?null:xn.getPrimaries(a.colorSpace),u=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=a.isCompressedTexture||a.image[0].isCompressedTexture,f=a.image[0]&&a.image[0].isDataTexture,p=[];for(let e=0;e<6;e++)!d&&!f?p[e]=T(a.image[e],!0,i.maxCubemapSize):p[e]=f?a.image[e].image:a.image[e],p[e]=et(a,p[e]);let h=p[0],g=m.convert(a.format,a.colorSpace),_=m.convert(a.type),v=k(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,b=l.__version===void 0||s===!0,x=c.dataReady,S=A(a,h),C;if(ge(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(v=re(a.format===O,a.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(d){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=p[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=a.mipmaps,y&&b){C.length>0&&S++;let t=tt(p[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(f){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,p[t].width,p[t].height,g,_,p[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,p[t].width,p[t].height,0,g,_,p[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,p[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,p[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(a)&&a.mipmapsAutoUpdate===!0&&ne(e.TEXTURE_CUBE_MAP),l.__version=c.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}(o,t,a):n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture,e.TEXTURE0+a)}let pe={[a]:e.REPEAT,[o]:e.CLAMP_TO_EDGE,[s]:e.MIRRORED_REPEAT},me={[c]:e.NEAREST,[l]:e.NEAREST_MIPMAP_NEAREST,[u]:e.NEAREST_MIPMAP_LINEAR,[d]:e.LINEAR,[f]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&an(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=c,s=s!==1003&&s!==1006&&a.mipmaps.length>0?l:c),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,a,o){let s=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(s=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(s=e.TEXTURE_3D);let c=_e(t,a),l=a.source;n.bindTexture(s,t.__webglTexture,e.TEXTURE0+o);let u=r.get(l);if(l.version!==u.__version||c===!0){if(n.activeTexture(e.TEXTURE0+o),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=a.colorSpace===``?null:xn.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let r=T(a.image,!1,i.maxTextureSize);r=et(a,r);let d=m.convert(a.format,a.colorSpace),f=m.convert(a.type),p=k(a.internalFormat,d,f,a.normalized,a.colorSpace,a.isVideoTexture);ge(s,a);let h,g=a.mipmaps,_=a.isVideoTexture!==!0,v=u.__version===void 0||c===!0,y=l.dataReady,x=A(a,r);if(a.isDepthTexture)p=re(a.format===O,a.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,p,r.width,r.height,0,d,f,null));else if(a.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,f,h.data):n.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,d,f,h.data);a.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,p,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(a,r,d,f)):n.texImage2D(e.TEXTURE_2D,0,p,r.width,r.height,0,d,f,r.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],a.format!==1023){if(d!==null){if(_){if(y){if(a.layerUpdates.size>0){let r=bu(h.width,h.height,a.format,a.type);for(let i of a.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,d,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,d,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,p,h.width,h.height,r.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,d,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,p,h.width,h.height,r.depth,0,d,f,h.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],a.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,f,h.data):n.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,d,f,h.data):d===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,h.data)}}else if(a.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,r.width,r.height,r.depth),y){if(a.layerUpdates.size>0){let t=bu(r.width,r.height,a.format,a.type);for(let i of a.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,d,f,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,d,f,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,r.width,r.height,r.depth,0,d,f,r.data)}else if(a.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,p,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,d,f,r.data)):n.texImage3D(e.TEXTURE_3D,0,p,r.width,r.height,r.depth,0,d,f,r.data);else if(a.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,p,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,p,t,i,0,d,f,null),t>>=1,i>>=1}}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,o;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(a),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{o=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=tt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,d,f,h):n.texImage2D(e.TEXTURE_2D,t,p,d,f,h);a.generateMipmaps=!1}else if(_){if(v){let t=tt(r);n.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,d,f,r)}else n.texImage2D(e.TEXTURE_2D,0,p,d,f,r);E(a)&&a.mipmapsAutoUpdate===!0&&ne(s),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function be(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=k(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,Te(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let l=s.__webglTexture,u=Te(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Ee(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=i.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,se),ie(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ee(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?ne(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ge(l,o),be(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&ne(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?ne(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ne(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):j(t))}C.clear(),b.clear()}}function sg(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cg=`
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

}`,ug=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new el({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cs(new yc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dg=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,h=typeof XRWebGLBinding<`u`,g=new ug,_={},v=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new L,te=null,T=null,E=new iu;E.viewport=new ar;let k=new iu;k.viewport=new ar;let re=[E,k],A=new lu,ie=null,ae=null;function oe(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ie=null,ae=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(w.width,w.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new hi,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,j),v.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?O:D,a=v.stencil?ee:y);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new sr(d.textureWidth,d.textureHeight,{format:ne,type:m,depthTexture:new hc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new sr(f.framebufferWidth,f.framebufferHeight,{format:ne,type:m,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=k.near=E.near=t,A.far=k.far=E.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let le=null,ue=new xu;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=re[n];o===void 0&&(o=new iu,o.layers.enable(n),o.viewport=new ar,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new _c,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},fg=new ur,pg=new z;pg.set(-1,0,0,0,1,0,0,0,1);function mg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(pg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function hg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_g=null,vg=class{constructor(e={}){let{canvas:t=function(){let e=en(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=m}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let b=g,w=new Set([ae,ie,re]),te=new Set([m,y,_,ee,S,C]),T=new Uint32Array(4),E=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,O=null,k=[],oe=[],se=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ce=!1,le=null,ue=null,de=null,fe=null;this._outputColorSpace=bt;let pe=0,me=0,he=null,ge=-1,_e=null,ve=new ar,ye=new ar,be=null,xe=new bi(0),Se=0,Ce=t.width,we=t.height,Te=1,Ee=null,et=null,tt=new ar(0,0,Ce,we),nt=new ar(0,0,Ce,we),rt=!1,it=new nc,at=new ic,ot=!1,st=!1,ct=new ur,lt=new R,ut=new ar,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return he===null?Te:1}let M=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,N,_t,vt,yt,xt,St,Ct,wt,Tt,tn,rn,an,on,sn,cn,ln,un,dn,I,fn,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),M===null){let t=`webgl2`;if((M=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),F(`WebGLRenderer: `+e.message),e}function mn(){ht=new Ed(M),ht.init(),I=new sg(M,ht),gt=new md(M,ht,e,I),N=new ag(M,ht),gt.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),ue=M.createFramebuffer(),de=M.createFramebuffer(),fe=M.createFramebuffer(),_t=new nf(M),vt=new ph,yt=new og(M,ht,N,vt,gt,I,_t),xt=new Td(j),St=new Su(M),fn=new fd(M,St),Ct=new ef(M,St,_t,fn),wt=new af(M,Ct,St,fn,_t),ln=new rf(M,gt,yt),on=new hd(vt),Tt=new fh(j,xt,ht,gt,fn,on),tn=new mg(j,vt),rn=new _h,an=new Ch(ht),cn=new dd(j,xt,N,wt,v,c),sn=new ig(j,wt,gt),pn=new hg(M,_t,gt,N),un=new pd(M,ht,_t),dn=new tf(M,ht,_t),_t.programs=Tt.programs,j.capabilities=gt,j.extensions=ht,j.properties=vt,j.renderLists=rn,j.shadowMap=sn,j.state=N,j.info=_t}b!==1009&&(se=new sf(b,t.width,t.height,s,r,i));let L=new dg(j,M);function hn(e){e.preventDefault(),nn(`WebGLRenderer: Context Lost.`),ce=!0}function gn(){nn(`WebGLRenderer: Context Restored.`),ce=!1;let e=_t.autoReset,t=sn.enabled,n=sn.autoUpdate,r=sn.needsUpdate,i=sn.type;mn(),_t.autoReset=e,sn.enabled=t,sn.autoUpdate=n,sn.needsUpdate=r,sn.type=i}function _n(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function z(e){let t=e.target;t.removeEventListener(`dispose`,z),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),vt.remove(e)}(t)}function vn(e,t,n,r){le!==null&&e.isNodeMaterial&&le.setObject(r,e),ot===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=L,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&e!==Te&&(Te=e,this.setSize(Ce,we,!1))},this.getSize=function(e){return e.set(Ce,we)},this.setSize=function(e,n,r=!0){L.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Ce=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Ce*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Ce=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}se.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ve)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.viewport(ve.copy(tt).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(nt)},this.setScissor=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),N.scissor(ye.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(e){N.setScissorTest(rt=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){et=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(he!==null){let t=he.texture.format;e=w.has(t)}if(e){let e=he.texture.type,t=te.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,M.clearBufferuiv(M.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferiv(M.COLOR,0,E))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),le=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),se!==null&&se.dispose(),cn.dispose(),rn.dispose(),an.dispose(),yt.dispose(),vt.dispose(),xt.dispose(),wt.dispose(),Ct.dispose(),fn.dispose(),pn.dispose(),Tt.dispose(),L.dispose(),L.removeEventListener(`sessionstart`,bn),L.removeEventListener(`sessionend`,Sn),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=dt),yt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=he===null?j.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=xt.get(r.envMap||s,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=vt.get(r),S=O.state.lights;if(ot===!0&&(st===!0||e!==_e)){let t=e===_e&&r.id===ge;on.setState(r,e,t)}let C=!1,ee=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==S.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?C=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==on.numPlanes||b.numIntersection!==on.numIntersection)?C=!0:b.vertexAlphas===f&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===nr(O.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(ee=!0):C=!0:C=!0:(C=!0,b.__version=r.version);let w=b.currentProgram;(C===!0||ee===!0)&&(w=ee===!0?function(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):rr(r,t,i),le&&r.isNodeMaterial&&le.onUpdateProgram(r,w,b));let te=!1,T=!1,E=!1,D=w.getUniforms(),k=b.uniforms;if(N.useProgram(w.program)&&(E=T=te=!0),r.id!==ge&&(ge=r.id,T=!0),te||_e!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(M,`projectionMatrix`,e.projectionMatrix),D.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(M,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&D.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,E=T=!0)}if(b.needsLights&&(S.state.sunShadowMap.length>0&&D.setValue(M,`sunShadowMap`,S.state.sunShadowMap,yt),S.state.directionalShadowMap.length>0&&D.setValue(M,`directionalShadowMap`,S.state.directionalShadowMap,yt),S.state.spotShadowMap.length>0&&D.setValue(M,`spotShadowMap`,S.state.spotShadowMap,yt),S.state.pointShadowMap.length>0&&D.setValue(M,`pointShadowMap`,S.state.pointShadowMap,yt)),i.isSkinnedMesh){D.setOptional(M,i,`bindMatrix`),D.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(M,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(D.setOptional(M,i,`batchingTexture`),D.setValue(M,`batchingTexture`,i._matricesTexture,yt),D.setOptional(M,i,`batchingIdTexture`),D.setValue(M,`batchingIdTexture`,i._indirectTexture,yt),D.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(M,`batchingColorTexture`,i._colorsTexture,yt));let re=n.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&ln.update(i,n,w),(T||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(_g===null&&(_g=new Ts(gg,16,16,A,x),_g.name=`DFG_LUT`,_g.minFilter=d,_g.magFilter=d,_g.wrapS=o,_g.wrapT=o,_g.generateMipmaps=!1,_g.needsUpdate=!0),_g)),T){if(D.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,E),a&&r.fog===!0&&tn.refreshFogUniforms(k,a),tn.refreshMaterialUniforms(k,r,Te,we,O.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}mm.upload(M,ir(b),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mm.upload(M,ir(b),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(M,`center`,i.center),D.setValue(M,`modelViewMatrix`,i.modelViewMatrix),D.setValue(M,`normalMatrix`,i.normalMatrix),D.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,w),pn.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=Ct.getWireframeAttribute(n))===void 0)return;u=2}let f=n.drawRange,p=n.attributes.position,m=f.start*u,h=(f.start+f.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;fn.setup(i,r,c,n,l);let _,v=un;if(l!==null&&(_=St.get(l),(v=dn).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*pt()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*pt()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?St.get(l).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),le!==null&&le.renderStart(e,t,n),O=an.get(n),O.init(t),oe.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),le!==null&&le.updateLights(O.state.lightsArray),st=this.localClippingEnabled,(ot=on.init(this.clippingPlanes,st))===!0&&on.setGlobalState(this.clippingPlanes,t),le!==null&&sn.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),O=oe.pop(),le!==null&&le.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new xu;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=wt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?at:it;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,ut.z,s,t)}}else a.visible&&D.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),ot===!0&&on.setGlobalState(j.clippingPlanes,n),r&&N.viewport(ve.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?x:m,minFilter:p,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||ve;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(xe),(Se=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ft&&cn.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),ot===!0&&on.setGlobalState(j.clippingPlanes,r),er(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(xe,Se),d!==void 0&&(r.viewport=d),j.toneMapping=u}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){le!==null&&i.isNodeMaterial&&le.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=dt);let r=vt.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=xt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Tt.getUniforms(e),le!==null&&e.isNodeMaterial&&le.build(e,n,s),e.onBeforeCompile(s,j),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){yn=e,L.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},L.addEventListener(`sessionstart`,bn),L.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;le!==null&&le.renderStart(e,t);let n=L.enabled===!0&&L.isPresenting===!0,r=se!==null&&(he===null||n)&&se.begin(j,he);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(se===null||se.isCompositing()===!1)&&(L.cameraAutoUpdate===!0&&L.updateCamera(t),t=L.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,he),O=an.get(e,oe.length),O.init(t),O.state.textureUnits=yt.getTextureUnits(),oe.push(O),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?at.setFromArrayCamera(t):it.setFromProjectionMatrix(ct,Et,t.reversedDepth),st=this.localClippingEnabled,ot=on.init(this.clippingPlanes,st),D=rn.get(e,k.length),D.init(),k.push(D),this.info.render.frame++,L.enabled===!0&&L.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,j.sortObjects)}wn(e,t,0,j.sortObjects),D.finish(),le!==null&&le.updateLights(O.state.lightsArray),j.sortObjects===!0&&D.sort(Ee,et),(ft=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1)&&cn.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&on.beginShadows();let i=O.state.shadowsArray;if(sn.render(i,e,t),ot===!0&&on.endShadows(),(r&&se.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);ft&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(D,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),ft&&cn.render(e),Tn(D,e,t)}he!==null&&me===0&&(yt.updateMultisampleRenderTarget(he),yt.updateRenderTargetMipmap(he)),r&&se.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),fn.resetDefaultState(),ge=-1,_e=null,oe.pop(),oe.length>0?(O=oe[oe.length-1],yt.setTextureUnits(O.state.textureUnits),ot===!0&&on.setGlobalState(j.clippingPlanes,O.state.camera)):O=null,k.pop(),D=k.length>0?k[k.length-1]:null,le!==null&&le.renderEnd()},this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){he=e,pe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest,N.viewport(ve),N.scissor(ye),N.setScissorTest(be),ge=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ve.copy(e.viewport),ye.copy(e.scissor),be=e.scissorTest}else ve.copy(tt).multiplyScalar(Te).round(),ye.copy(nt).multiplyScalar(Te).round(),be=rt;if(n!==0&&(r=ue),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(ve),N.scissor(ye),N.setScissorTest(be),i){let r=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=vt.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}ge=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,I.convert(c),I.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=cr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,I.convert(u),I.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=I.convert(t.format),_=I.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let ee=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)ee&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,de),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,fe);for(let e=0;e<c;e++)ee?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),w?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?w?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){pe=0,me=0,he=null,N.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},yg={fire:[1,.45,.12],storm:[.45,.75,1],crowd:[.6,1,.55]},bg=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,xg=`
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
}`,wg=1400,Tg=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Eg=(e,t)=>e+Math.random()*(t-e),e_=class{video;canvas;w=1;h=1;personWanted=!1;recording=!1;gl;scene=new Si;camera=new au(0,1,0,1,-10,10);mirror;quad;ball;fire;bolts;points;parts=Array.from({length:wg},()=>({x:0,y:0,vx:0,vy:0,life:0,max:1,size:1,r:1,g:1,b:1,drag:0,lift:0}));next=0;fx=[];boltPaths=[];boltPower=0;boltAt=0;light={x:0,y:0,r:1,c:[0,0,0],power:0};shake=0;dim=1;faces;ratio=Math.min(devicePixelRatio,1.5);slow=0;now=0;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;charge={level:0,technique:null,at:{x:0,y:0}};hands=[];power=null;split=!1;shown=[];glow=null;lines;constructor(e,t){this.video=t,this.canvas=e,this.gl=new vg({canvas:e,powerPreference:`high-performance`}),this.gl.outputColorSpace=xt;let n=new fc(t),r=new Ts(new Uint8Array([0]),1,1,k);r.needsUpdate=!0,this.mirror=new el({vertexShader:bg,fragmentShader:Sg,depthTest:!1,depthWrite:!1,side:2,uniforms:{video:{value:n},person:{value:r},res:{value:new L(1,1)},vid:{value:new L(4,3)},lightPos:{value:new L},lightCol:{value:new R},lightR:{value:1},shake:{value:new L},dim:{value:1},clones:{value:0},on:{value:0},time:{value:0}}});let i=e=>{let t=new yc(1,1);return e||t.translate(.5,.5,0),t};this.quad=new Cs(i(!1),this.mirror),this.quad.renderOrder=0;let a={transparent:!0,blending:2,depthTest:!1,depthWrite:!1,side:2};this.fire=new el({vertexShader:bg,fragmentShader:Cg,uniforms:{t:{value:0},heat:{value:1}},...a}),this.ball=new Cs(i(!0),this.fire),this.ball.visible=!1,this.ball.renderOrder=3;let o=new bo;o.setAttribute(`position`,new no(new Float32Array(wg*3),3)),o.setAttribute(`color`,new no(new Float32Array(wg*3),3)),o.setAttribute(`size`,new no(new Float32Array(wg),1)),this.points=new uc(o,new el({vertexShader:`attribute vec3 color; attribute float size; varying vec3 c; uniform float ratio;
        void main(){ c = color; gl_PointSize = size * ratio; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 1.8); gl_FragColor = vec4(c * a, 1.); }`,uniforms:{ratio:{value:this.ratio}},...a})),this.points.frustumCulled=!1,this.points.renderOrder=4;let s=new bo;s.setAttribute(`position`,new no(new Float32Array(5184),3)),s.setAttribute(`uv`,new no(new Float32Array(3456),2)),this.bolts=new Cs(s,new el({vertexShader:bg,uniforms:{power:{value:0}},...a,fragmentShader:`varying vec2 vUv; uniform float power; void main(){ float d = abs(vUv.x - .5) * 2.;
        float core = smoothstep(.16, .04, d), halo = pow(1. - d, 3.);
        gl_FragColor = vec4((vec3(1.) * core + vec3(.25, .5, 1.) * halo * .75) * power, 1.); }`})),this.bolts.frustumCulled=!1,this.bolts.renderOrder=3;let c=new bo;c.setAttribute(`position`,new no(new Float32Array(2*Tg.length*6*3),3)),c.setAttribute(`uv`,new no(new Float32Array(2*Tg.length*6*2),2)),this.lines=new Cs(c,new el({vertexShader:bg,uniforms:{tint:{value:new R(1,1,1)}},...a,fragmentShader:`varying vec2 vUv; uniform vec3 tint; void main(){ float d = abs(vUv.x - .5) * 2.;
        gl_FragColor = vec4(mix(tint, vec3(1.), .35) * smoothstep(.3, .12, d) * .8 + tint * pow(1. - d, 2.5) * .45, 1.); }`})),this.lines.frustumCulled=!1,this.lines.renderOrder=2;let l=e=>{let t=new Cs(i(!0),new as({map:function(e){let t=new mc(t_(e));return t.flipY=!1,t.anisotropy=4,t}(e),transparent:!0,depthTest:!1,depthWrite:!1,side:2}));return t.visible=!1,t.renderOrder=2,t};this.faces={fire:l(`fire`),storm:l(`storm`),crowd:l(`crowd`)},this.scene.add(this.quad,this.ball,this.points,this.bolts,this.lines,...Object.values(this.faces)),this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=innerHeight>=innerWidth;this.w=this.split&&!e?Math.round(innerWidth/2):innerWidth,this.h=this.split&&e?Math.round(innerHeight*.46):innerHeight,this.canvas.style.width=`${this.w}px`,this.canvas.style.height=`${this.h}px`;let t=e=>Math.round(e*this.ratio/2)*2;this.gl.setSize(t(this.w),t(this.h),!1),this.camera.right=this.w,this.camera.bottom=this.h,this.camera.updateProjectionMatrix(),this.quad.scale.set(this.w,this.h,1),this.mirror.uniforms.res.value.set(this.w,this.h),this.points.material.uniforms.ratio.value=this.ratio}toScreen(e){let t=this.video.videoWidth||4,n=this.video.videoHeight||3,r=Math.max(this.w/t,this.h/n);return{x:this.w-((this.w-t*r)/2+e.x*t*r),y:(this.h-n*r)/2+e.y*n*r}}setPerson(e){let t=new Uint8Array(e.data.length);for(let n=0;n<t.length;n++)t[n]=e.data[n]*255;let n=this.mirror.uniforms.person.value;if(n.image.width===e.width&&n.image.height===e.height)n.image.data=t;else{n.dispose();let r=new Ts(t,e.width,e.height,k);r.minFilter=r.magFilter=d,r.unpackAlignment=1,this.mirror.uniforms.person.value=r}this.mirror.uniforms.person.value.needsUpdate=!0}spark(e,t,n,r,i,a,o,s=1.5,c=0){Object.assign(this.parts[this.next=(this.next+1)%wg],{x:e,y:t,vx:n,vy:r,life:i,max:i,size:a,r:o[0],g:o[1],b:o[2],drag:s,lift:c})}burst(e,t,n,r,i,a=.8,o=0){for(let s=0;s<t;s++){let t=Math.random()*Math.PI*2,s=n*Math.sqrt(Math.random());this.spark(e.x,e.y,Math.cos(t)*s,Math.sin(t)*s,Eg(.4,1)*a,r*Eg(.4,1),i,2.2,o)}}lit(e,t,n,r){r>=this.light.power&&(this.light={x:e.x,y:e.y,r:t,c:[...n],power:r})}cast(e,t,n,r){let{w:i}=this,a=n??{x:this.w/2,y:this.h*.45},o=!1,s=()=>{o||(o=!0,r())};if(e===`fire`)this.fx.push({t:0,end:1.55,step:(e,r)=>{let c=Math.min(1,e/.3),l=Math.max(0,Math.min(1,(e-.3)/.65)),u=l*l,d={x:t.mouth.x+(a.x-t.mouth.x)*u,y:t.mouth.y+(a.y-t.mouth.y)*u},f=i*(.12*c+(n?.75:1.9)*u),p=Math.max(0,1-Math.max(0,e-.95)/.5);if(this.ball.visible=!0,this.ball.position.set(d.x,d.y,0),this.ball.scale.set(f*1.5,f*1.5,1),this.fire.uniforms.t.value=e*1.6,this.fire.uniforms.heat.value=p,this.lit(d,i*(.5+u*.9),yg.fire,(.6+u)*p),e<.3)for(let e=0;e<3;e++){let e=Math.random()*6.28,t=i*.3;this.spark(d.x+Math.cos(e)*t,d.y+Math.sin(e)*t,-Math.cos(e)*t*3.2,-Math.sin(e)*t*3.2,.3,16,[1,.5,.15],0)}else if(e<1)for(let e=0;e<9;e++){let e=Math.random()*u;this.spark(t.mouth.x+(a.x-t.mouth.x)*e+Eg(-1,1)*f*.25*e,t.mouth.y+(a.y-t.mouth.y)*e+Eg(-1,1)*f*.25*e,Eg(-60,60),Eg(-160,-20),Eg(.25,.7),(18+90*e)*Eg(.5,1),[.55,.17,.03],1,-120)}l>=1&&!o&&(this.burst(d,170,i*1.7,i*.1,[.9,.33,.06],1,-90),this.shake=1,s())}});else if(e===`storm`)this.fx.push({t:0,end:1.35,step:e=>{let r=Math.min(1,e/.08)*Math.max(0,1-Math.max(0,e-.85)/.5);if(this.boltPower=r,e-this.boltAt>.07||e<this.boltAt){this.boltAt=e,this.boltPaths=t.tips.flatMap((e,r)=>{let o=n?i*.09:i*.7,s=n?{x:a.x+Eg(-1,1)*o,y:a.y+Eg(-1,1)*o}:{x:t.palm.x+Math.sin((r-2)*.62)*this.h,y:t.palm.y-Math.cos((r-2)*.62)*this.h},c={x:e.x+(s.x-e.x)*Eg(.3,.6),y:e.y+(s.y-e.y)*Eg(.3,.6)};return[{from:e,to:s,width:34},{from:c,to:{x:c.x+Eg(-1,1)*i*.35,y:c.y+Eg(-1,.4)*i*.35},width:15}]});for(let e of t.tips)this.burst(e,3,i*.5,14,[.5,.75,1],.4)}this.lit(n&&e>.3?a:t.palm,i*1.1,yg.storm,r*1.1),e>.35&&!o&&(this.burst(a,n?130:60,i*1.5,i*.06,[.35,.6,1],.8),this.shake=.8,s())}});else{let e=[-.24,.24,-.46,.46].map(e=>this.w*(.5+e)),r=()=>e.forEach(e=>{for(let t=0;t<26;t++)this.spark(e+Eg(-1,1)*i*.12,this.h*Eg(.3,.95),Eg(-70,70),Eg(-90,10),Eg(.4,1),i*Eg(.1,.24),[.2,.25,.21],1.5)});this.personWanted=!0;let c=!1,l=!1;this.fx.push({t:0,end:3.4,step:e=>{c||(c=!0,r()),this.mirror.uniforms.clones.value=Math.min(1,e/.35)*Math.max(0,1-Math.max(0,e-3.05)/.3),this.lit(t.palm,i*.9,yg.crowd,.5*Math.max(0,1-e/.9)),e>1.1&&!o&&(this.burst(a,n?110:0,i*1.2,i*.07,[.35,.6,.32],.9),s()),e>3&&!l&&(l=!0,r())}})}}get exit(){return innerHeight>=innerWidth?{x:this.w/2,y:this.h*1.2}:{x:this.w*1.2,y:this.h*.55}}middle(){let[e,t]=this.shown;return e&&t?{x:(e[9].x+t[9].x)/2,y:(e[9].y+t[9].y)/2}:null}ultimate(e,t){let n=this.middle()??{x:this.w/2,y:this.h/2},r=!1;this.shake=1.4,this.burst(n,200,this.w*1.9,this.w*.1,e===`sunfall`?[.9,.4,.08]:[.35,.6,1],1.1),this.fx.push({t:0,end:1.5,step:i=>{let a=Math.max(0,1-Math.max(0,i-.6)/.8);if(e===`sunfall`){let e=Math.max(this.w,this.h)*(.5+2.4*Math.min(1,i/.6));this.ball.visible=!0,this.ball.position.set(n.x,n.y,0),this.ball.scale.set(e,e,1),this.fire.uniforms.t.value=i*1.6,this.fire.uniforms.heat.value=a,this.lit(n,this.w*1.6,yg.fire,1.6*a)}else this.boltPower=a,(i-this.boltAt>.07||i<this.boltAt)&&(this.boltAt=i,this.boltPaths=Array.from({length:14},(e,t)=>{let r=t/14*6.28+Eg(-.2,.2),i=this.w+this.h;return{from:n,to:{x:n.x+Math.cos(r)*i,y:n.y+Math.sin(r)*i},width:36}})),this.lit(n,this.w*1.6,yg.storm,1.4*a);i>.45&&!r&&(r=!0,t())}})}get busy(){return this.fx.length>0}fizzle(e){this.burst(e,40,this.w*.5,40,[.22,.21,.24],.9,-60)}hitPlayer(){this.shake=1.2,this.burst({x:this.w/2,y:this.h*.45},60,this.w,this.w*.12,[.5,.05,.08],.7)}maskAt(e){let t=(e.age/e.life)**2.2,n=Math.min(this.w,this.h)*(.24+.2*Math.min(1,e.age/.4)+.75*t),r=e.side*Math.min(this.w*.24,260)*(1-t);return{x:this.w/2+r+Math.sin(e.age*1.7)*10,y:this.h*(.24+.16*t)+Math.sin(e.age*2.3)*8,size:n}}idle(){Math.random()<.25&&this.spark(Eg(0,this.w),this.h+10,Eg(-14,14),Eg(-110,-50),Eg(3,6),Eg(5,15),[.9,.4,.13],0)}frame(e,t,n){this.now=t;let r=this.mirror.uniforms;this.light.power=0,this.boltPower=0,this.ball.visible=!1,r.clones.value=0;for(let t of this.fx)t.t+=e,t.step(t.t,e);this.fx=this.fx.filter(e=>e.t<e.end),this.fx.length||(this.personWanted=!1);let{level:i,technique:a,at:o}=this.charge;if(a&&i>0){let e=yg[a];for(let t=0;t<1+i*3;t++){let t=Math.random()*6.28,n=this.w*(.16+.1*Math.random());this.spark(o.x+Math.cos(t)*n,o.y+Math.sin(t)*n,-Math.sin(t)*210-Math.cos(t)*n*1.4,Math.cos(t)*210-Math.sin(t)*n*1.4,.55,9+15*i,e.map(e=>e*.75),.5)}this.lit(o,this.w*(.35+.35*i),e,.25+.45*i+.06*Math.sin(t*9))}this.gather(t);let s=this.power?.4:this.personWanted?.9:this.fx.length?.42:1-.5*i;this.dim+=(s-this.dim)*Math.min(1,e*5);for(let[e,t]of Object.entries(this.faces)){if(t.visible=n?.weakness===e,!t.visible||!n)continue;let r=this.maskAt(n),i=n.age/n.life;t.position.set(r.x+(i>.75&&!this.calm?Eg(-4,4):0),r.y,0),t.scale.set(r.size,r.size,1),t.rotation.z=Math.sin(n.age*1.3)*.09}r.lightPos.value.set(this.light.x,this.light.y),r.lightCol.value.set(this.light.c[0],this.light.c[1],this.light.c[2]).multiplyScalar(this.light.power),r.lightR.value=this.light.r,this.shake=Math.max(0,this.shake-e*2.2);let c=this.calm?0:this.shake*14;r.shake.value.set(Math.sin(t*71)*c,Math.sin(t*57)*c),r.dim.value=this.dim,r.time.value=t,r.on.value=+!!this.video.videoWidth,r.vid.value.set(this.video.videoWidth||4,this.video.videoHeight||3),this.moveParts(e),this.drawBolts(),this.drawHands(e),this.glow&&this.lit(this.glow.at,this.w*.9,this.glow.color,this.glow.power),this.gl.render(this.scene,this.camera),this.slow=this.slow*.97+(e>.03?.03:0),this.slow>.6&&this.ratio>.8&&!this.recording&&(this.ratio=Math.max(.8,this.ratio-.35),this.slow=0,this.resize())}gather(e){let t=this.middle(),[n,r]=this.shown;if(!this.power||!t)return;let{kind:i,energy:a}=this.power,o=i===`sunfall`,s=o?yg.fire:yg.storm;if(o){let n=this.w*(.12+.62*a);this.ball.visible=!0,this.ball.position.set(t.x,t.y,0),this.ball.scale.set(n,n,1),this.fire.uniforms.t.value=e*1.3,this.fire.uniforms.heat.value=.75+.25*a}else{this.boltPower=.45+.55*a;let t=e%1e3;Math.abs(t-this.boltAt)>.07&&(this.boltAt=t,this.boltPaths=[4,8,12,16,20].map(e=>({from:n[e],to:r[e],width:14+22*a})))}for(let e of[n,r])for(let n of[4,8,12,16,20])Math.random()<.3+a*.5&&this.spark(e[n].x,e[n].y,(t.x-e[n].x)*2.6,(t.y-e[n].y)*2.6,.38,10+16*a,s,0);this.lit(t,this.w*(.4+.6*a),s,.5+.8*a)}drawHands(e){let t=1-Math.exp(-e/.028);this.shown=this.hands.slice(0,2).map((e,n)=>{let r=this.shown[n];return!r||Math.hypot(r[0].x-e[0].x,r[0].y-e[0].y)>this.w*.35?e.map(e=>({...e})):e.map((e,n)=>({x:r[n].x+(e.x-r[n].x)*t,y:r[n].y+(e.y-r[n].y)*t}))});let n=this.lines.geometry,r=n.attributes.position.array,i=n.attributes.uv.array,a=0,o=(e,t,n)=>{r[a*3]=e,r[a*3+1]=t,i[a*2]=n,a++};for(let e of this.shown)for(let[t,n]of Tg){let r=e[t],i=e[n],a=Math.hypot(i.x-r.x,i.y-r.y)||1,s=-(i.y-r.y)/a*9,c=(i.x-r.x)/a*9;o(r.x-s,r.y-c,0),o(r.x+s,r.y+c,1),o(i.x+s,i.y+c,1),o(r.x-s,r.y-c,0),o(i.x+s,i.y+c,1),o(i.x-s,i.y-c,0)}this.lines.visible=a>0,n.setDrawRange(0,a),n.attributes.position.needsUpdate=n.attributes.uv.needsUpdate=!0;let s=this.charge.technique,c=s?yg[s]:[.55,.62,.85];this.lines.material.uniforms.tint.value.set(c[0],c[1],c[2]);let l=s?this.charge.level:0;for(let e of this.shown)for(let t of[4,8,12,16,20])this.spark(e[t].x,e[t].y,0,0,.05,20,c,0),l&&Math.random()<l*.6&&this.spark(e[t].x,e[t].y,Eg(-25,25),Eg(-150,-70),Eg(.2,.45),12+16*l,c.map(e=>e*.8),.5)}moveParts(e){let t=this.points.geometry,n=t.attributes.position.array,r=t.attributes.color.array,i=t.attributes.size.array;this.parts.forEach((t,a)=>{if(t.life<=0){i[a]=0,n[a*3]=-999;return}t.life-=e;let o=Math.exp(-t.drag*e);t.vx*=o,t.vy=t.vy*o+t.lift*e,t.x+=t.vx*e,t.y+=t.vy*e;let s=Math.max(0,t.life/t.max),c=Math.min(1,s*2);n[a*3]=t.x,n[a*3+1]=t.y,r[a*3]=t.r*c,r[a*3+1]=t.g*c*c,r[a*3+2]=t.b*c*c,i[a]=t.size*(.6+.4*s)});for(let e of[`position`,`color`,`size`])t.attributes[e].needsUpdate=!0}drawBolts(){if(this.bolts.material.uniforms.power.value=this.boltPower,this.bolts.visible=this.boltPower>.01,!this.bolts.visible)return;let e=this.bolts.geometry,t=e.attributes.position.array,n=e.attributes.uv.array,r=0,i=(e,i,a)=>{t[r*3]=e,t[r*3+1]=i,n[r*2]=a,r++},a=Math.floor(this.boltAt*1e3)+1,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff*2-1;for(let{from:e,to:t,width:n}of this.boltPaths.slice(0,16)){let r=t.x-e.x,a=t.y-e.y,s=Math.hypot(r,a)||1,c=-a/s,l=r/s,u=e.x,d=e.y;for(let t=1;t<=18;t++){let f=t/18,p=t===18?0:o()*Math.min(46,s*.07),m=e.x+r*f+c*p,h=e.y+a*f+l*p,g=n/2;i(u-c*g,d-l*g,0),i(u+c*g,d+l*g,1),i(m+c*g,h+l*g,1),i(u-c*g,d-l*g,0),i(m+c*g,h+l*g,1),i(m-c*g,h-l*g,0),u=m,d=h}}e.setDrawRange(0,r),e.attributes.position.needsUpdate=e.attributes.uv.needsUpdate=!0}};function t_(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=(e,t,r=`#120d10`,i=12)=>{let a=new Path2D(e);n.fillStyle=t,n.fill(a),i&&(n.strokeStyle=r,n.lineWidth=i,n.lineJoin=`round`,n.stroke(a))},i=(e,t,r,i)=>{n.save(),n.shadowColor=i,n.shadowBlur=26,n.fillStyle=i,n.beginPath(),n.ellipse(e,t,r,r*.72,0,0,7),n.fill(),n.restore(),n.fillStyle=`#120d10`,n.beginPath(),n.ellipse(e,t,r*.24,r*.62,0,0,7),n.fill()};if(e===`fire`){r(`M120 190C90 120 50 90 44 24C110 50 170 90 196 140Z`,`#d8b98a`),r(`M392 190C422 120 462 90 468 24C402 50 342 90 316 140Z`,`#d8b98a`),r(`M256 104C360 104 424 170 420 268C418 372 340 482 256 488C172 482 94 372 92 268C88 170 152 104 256 104Z`,`#a8683a`),n.strokeStyle=`rgba(60,28,12,.55)`,n.lineWidth=5;for(let e of[150,196,256,316,362])n.beginPath(),n.moveTo(e,130),n.bezierCurveTo(e-14,230,e+16,330,e+(256-e)*.4,460),n.stroke();r(`M110 214L236 262L226 292L118 256Z`,`#4a2413`),r(`M402 214L276 262L286 292L394 256Z`,`#4a2413`),i(178,296,32,`#ffd76a`),i(334,296,32,`#ffd76a`),r(`M236 300L276 300L292 356L220 356Z`,`#8d5229`),r(`M160 384C210 364 302 364 352 384C340 440 172 440 160 384Z`,`#2a0f0c`),r(`M178 384L196 436L214 380Z`,`#f3e6c8`,`#120d10`,6),r(`M334 384L316 436L298 380Z`,`#f3e6c8`,`#120d10`,6)}else if(e===`storm`){r(`M256 40C392 40 440 150 436 300L450 420L366 452L352 482L160 482L146 452L62 420L76 300C72 150 120 40 256 40Z`,`#75808f`),r(`M256 40C392 40 440 150 436 300L256 330L76 300C72 150 120 40 256 40Z`,`#96a3b3`),r(`M232 24L280 24L290 330L222 330Z`,`#4d5663`),r(`M104 262L238 288L238 330L112 312Z`,`#14161c`),r(`M408 262L274 288L274 330L400 312Z`,`#14161c`),i(184,300,22,`#9fe0ff`),i(328,300,22,`#9fe0ff`);for(let e of[176,216,256,296,336])r(`M${e-9} 372L${e+9} 372L${e+9} 452L${e-9} 452Z`,`#14161c`,`#14161c`,2);n.fillStyle=`#d5dde6`;for(let[e,t]of[[104,232],[408,232],[132,136],[380,136],[94,398],[418,398]])n.beginPath(),n.arc(e,t,11,0,7),n.fill()}else{r(`M256 22C350 60 456 130 462 262C470 380 420 430 432 492C390 462 372 500 340 482C312 504 290 470 256 496C222 470 200 504 172 482C140 500 122 462 80 492C92 430 42 380 50 262C56 130 162 60 256 22Z`,`#3b2a55`),r(`M256 92C330 116 396 170 398 266C400 366 340 424 256 428C172 424 112 366 114 266C116 170 182 116 256 92Z`,`#1c1230`,`#120d10`,8);for(let[e,t,n]of[[256,270,54],[176,218,28],[336,218,28],[166,314,24],[346,314,24],[256,164,24],[218,374,20],[298,374,20]])i(e,t,n,`#c5ff9a`)}return t}var n_=([e,t,n],r=1)=>`rgba(${e*255},${t*255},${n*255},${r})`,r_=(e,t)=>e+Math.random()*(t-e),i_=[1,.45,.12],a_=[.5,.78,1],o_=[1,.85,.45],s_=[.95,.94,.9],c_=class{canvas;c;scale=1;w=0;h=0;fx=[];ground=null;sprites;shake=0;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e){this.canvas=e,this.c=e.getContext(`2d`);let t=e=>{let t=document.createElement(`canvas`);return t.width=t.height=160,t.getContext(`2d`).drawImage(t_(e),0,0,160,160),t};this.sprites={fire:t(`fire`),storm:t(`storm`),crowd:t(`crowd`)}}resize(){let{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return 360;let n=Math.min(devicePixelRatio,1.5);return this.w=e,this.h=t,this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.scale=this.canvas.width/360,this.ground=this.paintGround(),t/e*360}clear(){this.fx=[],this.shake=0}paintGround(){let e=document.createElement(`canvas`);e.width=this.canvas.width,e.height=this.canvas.height;let t=e.getContext(`2d`),n=this.scale;t.fillStyle=`#1a1b33`,t.fillRect(0,0,e.width,e.height);let r=45*n;for(let i=-1;i<e.height/r+1;i++)for(let a=-1;a<e.width/r+1;a++){let e=12.5+Math.random()*4;t.fillStyle=`hsl(${236+Math.random()*14} 30% ${e}%)`,t.beginPath(),t.roundRect((a+(i%2?.5:0))*r+1.5*n,i*r+1.5*n,r-3*n,r-3*n,5*n),t.fill()}let i=t.createRadialGradient(e.width/2,e.height/2,60*n,e.width/2,e.height/2,Math.max(e.width,e.height)*.62);return i.addColorStop(0,`rgba(120,110,190,.16)`),i.addColorStop(.4,`rgba(10,10,26,.1)`),i.addColorStop(1,`rgba(6,6,18,.82)`),t.fillStyle=i,t.fillRect(0,0,e.width,e.height),e}add(e,t){this.fx.push({t:0,end:e,draw:t})}ring(e,t,n,r,i=6,a=.35){this.add(a,(a,o)=>{a.strokeStyle=n_(r,1-o),a.lineWidth=i*(1-o)+1,a.beginPath(),a.arc(e,t,n*(.25+.75*Math.sqrt(o)),0,7),a.stroke()})}sparks(e,t,n,r,i,a=4,o=.5){let s=Array.from({length:n},()=>({a:r_(0,6.28),v:r*r_(.3,1),s:a*r_(.5,1)}));this.add(o,(n,r)=>{n.fillStyle=n_(i,1-r);for(let i of s){let a=i.v*(1-(1-r)**2),o=i.s*(1-r);n.fillRect(e+Math.cos(i.a)*a-o/2,t+Math.sin(i.a)*a-o/2,o,o)}})}zap(e,t,n,r,i){let a=Math.max(3,Math.round(Math.hypot(t.x-e.x,t.y-e.y)/14)),o=Array.from({length:a+1},(n,r)=>{let i=r/a,o=r&&r<a?9:0;return{x:e.x+(t.x-e.x)*i+r_(-o,o),y:e.y+(t.y-e.y)*i+r_(-o,o)}});this.add(i,(e,t)=>{for(let[i,a]of[[r*3,n_(n,.35*(1-t))],[r,`rgba(255,255,255,${1-t})`]])e.strokeStyle=a,e.lineWidth=i,e.beginPath(),o.forEach((t,n)=>n?e.lineTo(t.x,t.y):e.moveTo(t.x,t.y)),e.stroke()})}blast(e,t,n){let r=Array.from({length:16},()=>({a:r_(0,6.28),d:r_(0,.75),r:r_(.3,.6)}));this.add(.7,(i,a)=>{for(let o of r){let r=n*o.d*Math.sqrt(a),s=n*o.r*(.5+.7*Math.sqrt(a))*(1-a*.4),c=e+Math.cos(o.a)*r,l=t+Math.sin(o.a)*r-14*a,u=i.createRadialGradient(c,l,0,c,l,s);u.addColorStop(0,`rgba(255,${230-140*a},${150-140*a},${.75*(1-a)})`),u.addColorStop(.5,`rgba(255,${120-60*a},20,${.45*(1-a)})`),u.addColorStop(1,`rgba(160,20,0,0)`),i.fillStyle=u,i.beginPath(),i.arc(c,l,s,0,7),i.fill()}}),this.ring(e,t,n*1.1,o_,9,.4),this.sparks(e,t,34,n*1.5,i_,6,.8)}play(e,t){let n={x:0,y:-14};if(e.type===`smash`)this.ring(0,0,e.r,o_,10),this.sparks(0,0,18,e.r,o_,5),this.shake=Math.max(this.shake,.3);else if(e.type===`push`)this.ring(0,0,e.r,s_,5),this.ring(0,0,e.r*.75,s_,3);else if(e.type===`slow`)this.ring(0,0,e.r,a_,14,.8);else if(e.type===`shield`)this.ring(0,0,36,[.6,1,.55],6);else if(e.type===`bolt`)for(let t of e.to)this.zap(n,t,o_,3,.2),this.sparks(t.x,t.y,9,34,o_);else if(e.type===`spikes`)for(let t of e.to)this.zap({x:t.x,y:t.y+14},{x:t.x,y:t.y-26},[1,.4,.5],4,.25);else if(e.type===`fire`)this.blast(e.x,e.y,e.r),this.shake=.8;else if(e.type===`storm`)e.path.slice(1).forEach((t,n)=>{this.zap(e.path[n],t,a_,4,.45),this.sparks(t.x,t.y,10,40,a_)}),this.shake=.5;else if(e.type===`pop`)this.ring(e.x,e.y,e.r,[.6,1,.55],9,.4),this.sparks(e.x,e.y,22,e.r*1.2,[.6,1,.55],6);else if(e.type===`crowd`)for(let e of t.decoys)this.sparks(e.x,e.y,18,34,s_,8,.5);else if(e.type===`ultimate`){if(this.shake=1.4,e.kind===`sunfall`)this.blast(0,0,270),this.ring(0,0,360,o_,26,.9);else for(let e=0;e<12;e++)this.zap({x:Math.cos(e*.52)*24,y:Math.sin(e*.52)*24},{x:Math.cos(e*.52)*360,y:Math.sin(e*.52)*360},a_,6,.8)}else if(e.type===`kill`){let t=e.foe;this.sparks(t.x,t.y,t.boss?90:12,t.boss?190:42,yg[t.kind],t.boss?11:6,t.boss?1.4:.55),t.boss&&(this.blast(t.x,t.y,130),this.shake=1.4)}else e.type===`hurt`?(this.shake=1,this.add(.45,(e,t)=>{e.fillStyle=`rgba(200,20,40,${.4*(1-t)})`,e.fillRect(-360,-720,720,1440)})):e.type===`blocked`&&(this.ring(0,0,70,[.6,1,.55],12),this.sparks(0,0,20,70,[.6,1,.55]))}person(e,t,n,r,i,a=!1){let o=Math.sin(i*3+t)*1.2;e.save(),e.translate(t,n),e.fillStyle=`rgba(0,0,0,.4)`,e.beginPath(),e.ellipse(0,13,13,5,0,0,7),e.fill(),e.translate(0,o),e.globalAlpha=a?.75:1,e.strokeStyle=`#0b0c1a`,e.lineWidth=2.5,e.lineJoin=`round`,e.fillStyle=a?`#7fb58a`:`#f4f1e8`,e.beginPath(),e.moveTo(-12,13),e.quadraticCurveTo(-9,-6,0,-9),e.quadraticCurveTo(9,-6,12,13),e.closePath(),e.fill(),e.stroke(),e.fillStyle=r,e.fillRect(-9,1,18,4);for(let t of[-1,1])e.beginPath(),e.arc(t*13,-8+o,4,0,7),e.fill(),e.stroke();e.fillStyle=a?`#4c7a58`:`#2c2e57`,e.beginPath(),e.moveTo(-10,-9),e.quadraticCurveTo(-11,-28,0,-30),e.quadraticCurveTo(11,-28,10,-9),e.closePath(),e.fill(),e.stroke(),e.fillStyle=`#0b0c1a`,e.beginPath(),e.ellipse(0,-15,6.5,6,0,0,7),e.fill(),e.fillStyle=r;for(let t of[-1,1])e.beginPath(),e.arc(t*2.6,-15,1.5,0,7),e.fill();e.restore()}foe(e,t,n,r){let i=t.stun>0?0:n*(r?4:9)+t.phase,a=t.r*2.5;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(0,0,0,.4)`,e.beginPath(),e.ellipse(0,t.r*1.15,t.r*.95,t.r*.32,0,0,7),e.fill(),e.fillStyle=`#0b0c1a`;for(let n of[-1,1])e.beginPath(),e.ellipse(n*t.r*.42,t.r*1.05-Math.max(0,Math.sin(i)*n)*t.r*.3,t.r*.27,t.r*.2,0,0,7),e.fill();e.rotate(Math.sin(i)*.09);let o=this.sprites[t.kind];e.drawImage(o,-a/2,-a/2-Math.abs(Math.sin(i))*2,a,a),t.flash>0&&(e.globalCompositeOperation=`lighter`,e.drawImage(o,-a/2,-a/2,a,a),e.drawImage(o,-a/2,-a/2,a,a)),e.restore(),t.hp<t.max&&!t.boss&&(e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(t.x-12,t.y-t.r*1.45,24,3.5),e.fillStyle=n_(yg[t.kind]),e.fillRect(t.x-12,t.y-t.r*1.45,24*Math.max(0,t.hp/t.max),3.5))}frame(e,t,n,r){let{c:i}=this,a=this.scale;i.setTransform(1,0,0,1,0,0),this.ground&&i.drawImage(this.ground,0,0),this.shake=Math.max(0,this.shake-t*2.6);let o=this.calm?0:this.shake*6*a;i.setTransform(a,0,0,a,this.canvas.width/2+r_(-o,o),this.canvas.height/2+r_(-o,o)),i.lineCap=`round`;for(let t of e.fires){let e=Math.min(1,t.left)*.4,r=t.r*(.94+.05*Math.sin(n*9)),a=i.createRadialGradient(t.x,t.y,0,t.x,t.y,r);a.addColorStop(0,`rgba(255,140,40,${e})`),a.addColorStop(1,`rgba(200,40,0,0)`),i.fillStyle=a,i.beginPath(),i.arc(t.x,t.y,r,0,7),i.fill()}i.lineWidth=4,i.strokeStyle=`rgba(255,255,255,.14)`,i.beginPath(),i.arc(0,4,27,0,7),i.stroke(),i.strokeStyle=e.charged?n_(o_,.75+.25*Math.sin(n*7)):n_(o_,.8),i.beginPath(),i.arc(0,4,27,-Math.PI/2,-Math.PI/2+e.chargeLevel*Math.PI*2),i.stroke();let s=r?n_(yg[r]):`#ff7a2f`,c=[{y:0,draw:()=>this.person(i,0,0,s,n)},...e.decoys.map(e=>({y:e.y,draw:()=>this.person(i,e.x,e.y,`#c5ff9a`,n,!0)})),...e.foes.map(t=>({y:t.y,draw:()=>this.foe(i,t,n,e.slow>0)}))].sort((e,t)=>e.y-t.y);for(let e of c)e.draw();e.shield>0&&(i.strokeStyle=`rgba(150,255,140,${.5+.2*Math.sin(n*6)})`,i.fillStyle=`rgba(150,255,140,.1)`,i.lineWidth=3,i.beginPath(),i.arc(0,-6,33,0,7),i.fill(),i.stroke()),i.globalCompositeOperation=`lighter`;for(let e of this.fx)e.t+=t,e.t<e.end&&e.draw(i,e.t/e.end);if(this.fx=this.fx.filter(e=>e.t<e.end),i.globalCompositeOperation=`source-over`,e.boss){let t=-(this.h/this.w)*360/2;i.fillStyle=`rgba(0,0,0,.6)`,i.fillRect(-90,t+50,180,8),i.fillStyle=`#ff5a3c`,i.fillRect(-90,t+50,180*Math.max(0,e.boss.hp/e.boss.max),8)}}},l_=class{canvas;changed;get recording(){return this.live!==null}best=null;live=null;stream=null;type;constructor(e,t){this.canvas=e,this.changed=t,typeof MediaRecorder<`u`&&`captureStream`in e&&(this.type=[`video/mp4`,`video/webm`].find(e=>MediaRecorder.isTypeSupported(e)))}clear(){this.drop(),this.best=null,this.changed()}begin(){if(this.type){this.live&&this.end();try{this.stream??=this.canvas.captureStream(30);let e={rec:new MediaRecorder(this.stream,{mimeType:this.type,videoBitsPerSecond:5e6}),parts:[],seconds:null};e.rec.ondataavailable=t=>{t.data.size&&e.parts.push(t.data)},e.rec.onstop=()=>{e.seconds===null||!e.parts.length||this.best&&this.best.seconds<=e.seconds||(this.best={blob:new Blob(e.parts,{type:this.type}),seconds:e.seconds},this.changed())},e.rec.start(),this.live=e}catch{this.type=void 0}}}keep(e){this.live&&(this.live.seconds=e)}end(){this.live?.rec.state===`recording`&&this.live.rec.stop(),this.live=null}drop(){this.live&&(this.live.seconds=null),this.end()}},u_={fire:{name:`Furnace Breath`,signs:[`fist`,`horns`,`two`],release:`blow`,call:`Blow!`},storm:{name:`Skybreaker`,signs:[`palm`,`two`,`horns`],release:`fist`,call:`Punch!`},crowd:{name:`Mirror Crowd`,signs:[`palm`,`circle`,`fist`],release:`two`,call:`Two fingers!`}},d_=Object.keys(u_),f_=(e,t,n)=>{let r=t.filter(t=>u_[t].signs[0]===e);return r.find(e=>e===n)??r[0]??null},p_=(e,t,n,r)=>t!==1||u_[e].signs[1]===n?e:r.find(t=>u_[t].signs[0]===u_[e].signs[0]&&u_[t].signs[1]===n)??e,m_=150,h_=550,g_=120,__=8e3,v_=class{technique=null;step=0;prefer=null;allowed;forgiving;current=null;since=0;seen=0;used=!1;began=0;lastLock=0;constructor(e,t=!1){this.allowed=e,this.forgiving=t}get ready(){return this.technique!==null&&this.step===3}reset(){this.technique=null,this.step=0,this.used=!0}update(e,t,n){e?(e!==this.current&&(this.current=e,this.since=n,this.used=!1),this.seen=n):n-this.seen>g_&&(this.current=null);let r=this.technique;if(r&&!this.forgiving&&n-this.lastLock>__)return this.reset(),[{type:`expired`,technique:r}];if(r&&this.ready&&u_[r].release===`blow`&&t)return this.finish(r,n);if(!e||this.used||n-this.since<m_)return[];if(!r){let t=f_(e,this.allowed,this.prefer);return t?(this.technique=t,this.began=n,this.lock(t,e,n)):[]}r=this.technique=p_(r,this.step,e,this.allowed);let{signs:i,release:a}=u_[r];if(this.step<3){if(i[this.step]===e)return this.lock(r,e,n)}else if(a===e||a===`blow`&&e===`palm`)return this.finish(r,n);return n-this.since<h_?[]:(this.used=!0,this.forgiving||this.reset(),[{type:`wrong`,sign:e,technique:r}])}lock(e,t,n){this.used=!0,this.lastLock=n,this.step++;let r=[{type:`lock`,sign:t,step:this.step,technique:e}];return this.step===3&&r.push({type:`ready`,technique:e}),r}finish(e,t){let n=(t-this.began)/1e3;return this.reset(),[{type:`cast`,technique:e,seconds:n}]}},y_=class{left=60;broken=0;fastest=1/0;mask=null;wait=1;bag=[];side=1;random;constructor(e=Math.random){this.random=e}tick(e){if(this.left<=0)return[];this.left=Math.max(0,this.left-e);let t=[];return this.mask?(this.mask.age+=e,this.mask.age>=this.mask.life&&(t.push({type:`hit`,mask:this.mask}),this.mask=null,this.wait=1.2)):(this.wait-=e)<=0&&(this.bag.length||(this.bag=[...d_].sort(()=>this.random()-.5)),this.side=-this.side,this.mask={weakness:this.bag.pop(),age:0,life:Math.max(7,14-this.broken*.8),side:this.side},t.push({type:`spawn`,mask:this.mask})),this.left===0&&(this.mask=null,t.push({type:`end`})),t}cast(e,t){let n=this.mask;return!n||n.weakness!==e?null:(this.mask=null,this.broken++,this.fastest=Math.min(this.fastest,t),this.wait=1.6,n)}},b_=class{technique=null;step=0;current=null;since=0;seen=-1e9;used=!1;stray=!1;other=null;began=0;last=0;get ready(){return this.step===3}update(e,t,n){if(e?(e!==this.current&&(this.current=e,this.since=n,this.used=this.stray=!1),this.seen=n):n-this.seen>120&&(this.current=null),this.technique&&n-this.last>7e3&&(this.technique=null,this.step=0),this.technique&&this.ready&&t&&u_[this.technique].release===`blow`)return[this.finish(n)];if(!e||n-this.since<140)return[];if(this.stray&&n-this.since>450)return this.stray=!1,this.begin(e,n);if(this.used)return[];this.used=!0;let r=this.technique&&p_(this.technique,this.step,e,d_);if(r&&this.ready&&(u_[r].release===e||u_[r].release===`blow`&&e===`palm`))return[this.finish(n)];let i=[{type:`quick`,sign:e}];if(!r)return[...i,...this.begin(e,n)];if(this.ready||u_[r].signs[this.step]!==e){let t=this.other&&p_(this.other.technique,1,e,d_);if(t&&u_[t].signs[1]===e)return this.technique=t,this.step=2,this.began=this.other.at,this.last=n,this.other=null,[...i,{type:`step`,technique:t,step:2}];let r=f_(e,d_);return this.other=r&&{technique:r,at:n},this.stray=!0,i}return this.technique=r,this.step++,this.other=null,this.last=n,[...i,{type:`step`,technique:r,step:this.step}]}fits(e){return this.technique===e||this.step===1&&u_[e].signs[0]===u_[this.technique].signs[0]}begin(e,t){let n=f_(e,d_);return n?(this.technique=n,this.other=null,this.step=1,this.began=this.last=t,[{type:`step`,technique:n,step:1}]):[]}finish(e){let t=this.technique;return this.technique=this.other=null,this.step=0,this.used=!0,{type:`cast`,technique:t,seconds:(e-this.began)/1e3}}},x_={sunfall:{name:`Sunfall`,sign:`palm`},stormline:{name:`Stormline`,sign:`two`}},S_=class{kind=null;energy=0;start=0;last=0;seen=0;reset(){this.kind=null,this.energy=0}update(e,t){let n=Math.min(.1,(t-this.last)/1e3);if(this.last=t,e.length<2)return t-this.seen>600&&this.reset(),null;this.seen=t;let[r,i]=e,a=Math.hypot(r.x-i.x,r.y-i.y)/Math.max(1,(r.palm+i.palm)/2);if(!this.kind){let e=Object.keys(x_).find(e=>r.sign===x_[e].sign&&i.sign===x_[e].sign);return e&&a<4&&(this.kind=e,this.energy=0,this.start=a),null}if(this.start=Math.min(this.start,a),a<this.start+1.8)this.energy=Math.min(1,this.energy+n/.9);else{let e=this.kind,t=this.energy>=1;if(this.reset(),t)return e}return null}},C_=[`fist`,`two`,`horns`,`shaka`,`circle`,`palm`],w_={fist:`Fist`,two:`Two fingers`,horns:`Horns`,shaka:`Thumb and little finger`,circle:`Circle`,palm:`Open hand`},T_=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),E_=[5,9,13,17],e1={one:[1,0,0,0],three:[1,1,1,0],fist:[0,0,0,0],two:[1,1,0,0],horns:[1,0,0,1],shaka:[0,0,0,1],circle:[-1,1,1,1],palm:[1,1,1,1]},t1=e=>Math.max(0,Math.min(1,e));function n1(e,t){return(e===`circle`?t[4]>.36:e===`palm`&&t[4]<.42)||e===`shaka`&&t[5]<.5?1:Math.max(...e1[e].map((e,n)=>e<0?0:Math.abs(e-t1(t[n]))))}function r1(e,t){let n=[0,1,2,3].map(n=>Math.abs(Math.max(-.4,Math.min(1.2,e[n]))-Math.max(-.4,Math.min(1.2,t[n]))));return Math.max(...n,Math.abs(e[4]-t[4])*.7,Math.abs(e[5]-t[5])*.6)}function i1(e,t={}){if(!e)return null;let n=C_.map(n=>{let r=t[n];return{sign:n,off:r?Math.min(r1(e,r)*1.1,n1(n,e)+.12):n1(n,e)}}).sort((e,t)=>e.off-t.off);return n[0].off<.48&&n[1].off-n[0].off>.06?n[0].sign:null}function a1(e,t,n={}){let r=n.fist?.[t]??0,i=n.palm?.[t]??1;return i-r>.25?(e[t]-r)/(i-r):e[t]}function o1(e,t={}){if(!e)return null;let n=0;for(let r=0;r<4;r++){let i=a1(e,r,t);if(!(r===0&&e[4]<.4)){if(i>.6)n++;else if(i>.4)return null}}return n}var s1=[`index`,`middle`,`ring`,`little`];function c1(e,t){if(e===`circle`&&t[4]>.36)return`Touch your thumb to your index finger`;let n=e1[e].map((e,n)=>e<0?0:Math.abs(e-t1(t[n]))),r=n.indexOf(Math.max(...n));return n[r]>.4?`${e1[e][r]?`Straighten`:`Bend`} your ${s1[r]} finger`:e===`shaka`&&t[5]<.5?`Stick your thumb out`:e===`palm`&&t[4]<.42?`Spread your thumb away`:``}var l1=class{profile={};step=0;recent=[];get want(){return C_[this.step]??null}skip(){this.step++,this.recent=[]}update(e,t){let n=this.want;if(!n)return 1;let r=e&&n1(n,e)<.8&&C_.every(t=>!this.profile[t]||r1(e,this.profile[t])>.3);if((!r||this.recent[0]&&r1(e,this.recent[0].m)>.3)&&(this.recent=[],!r))return 0;this.recent.push({m:e,t});let i=(t-this.recent[0].t)/900;return i<1||this.recent.length<6?Math.min(i,.99):(this.profile[n]=e.map((e,t)=>this.recent.map(e=>e.m[t]).sort((e,t)=>e-t)[this.recent.length>>1]),this.skip(),1)}},u1=[[-.28,.93],[-.05,1],[.17,.94],[.36,.8]],d1=[[.42,.26,.22],[.47,.3,.23],[.43,.28,.22],[.33,.2,.19]],f1=[-.17,-.03,.11,.3];function p1(e){let t=function(e){let t=(e,t,n=0)=>({x:e,y:t,z:n}),n=Array.from({length:21},()=>t(0,0));return E_.forEach((r,i)=>{let[a,o]=u1[i],[s,c,l]=d1[i];if(n[r]=t(a,o),e1[e][i]===1){let e=Math.sin(f1[i]),u=Math.cos(f1[i]);n[r+1]=t(a+e*s,o+u*s),n[r+2]=t(a+e*(s+c),o+u*(s+c)),n[r+3]=t(a+e*(s+c+l),o+u*(s+c+l))}else n[r+1]=t(a,o+.16,-s*.9),n[r+2]=t(a,o-.08,-s*.95),n[r+3]=t(a,o-.24,-s*.6)}),n[1]=t(-.28,.2),n[2]=t(-.5,.46),e===`shaka`?(n[3]=t(-.8,.66),n[4]=t(-1.04,.8)):e===`palm`?(n[3]=t(-.72,.72),n[4]=t(-.86,.95)):e===`circle`?(n[3]=t(-.72,.8),n[4]=t(-.68,1.08),n[6]=t(-.4,1.32),n[7]=t(-.56,1.34),n[8]=t(-.67,1.18)):(n[3]=t(-.4,.68,-.25),n[4]=t(-.1,.68,-.4)),n}(e),n=e=>`${(t[e].x*100).toFixed(0)} ${(-t[e].y*100).toFixed(0)}`,r=e=>`M`+e.map(n).join(`L`),i=(e,t)=>`<path d="${e}" fill="none" stroke="var(--edge)" stroke-width="${t+9}"/><path d="${e}" fill="none" stroke="currentColor" stroke-width="${t}"/>`,a=E_.map((e,t)=>({k:e,i:t})),o=a.filter(({i:t})=>e1[e][t]!==0).map(({k:e,i:t})=>i(r([e,e+1,e+2,e+3]),t===3?19:23)),s=a.filter(({i:t})=>e1[e][t]===0).map(({k:e,i:t})=>i(r([e+1,e+3]),t===3?21:25)),c=i(r([1,2,3,4]),25);return`<svg viewBox="-125 ${e===`fist`?-172:e===`shaka`?-186:-222} 200 250" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M0 0L0 22" stroke="currentColor" stroke-width="42" stroke-linecap="butt"/>${o.join(``)}<path d="M-14 4L-34 -34L-32 -88L-5 -96L18 -90L36 -74L26 -20L14 4Z" fill="currentColor" stroke="currentColor" stroke-width="14"/>${s.join(``)}${c}</svg>`}var m1=[`sword`,`wand`,`armour`,`charm`],h1={sword:`Sword`,wand:`Wand`,armour:`Armour`,charm:`Charm`},g1={rusty:{slot:`sword`,name:`Rusty sword`,trait:`plain`,text:``,color:`#c9ccd8`},cleaver:{slot:`sword`,name:`Long cleaver`,trait:`long`,text:`Cuts reach 35% further`,color:`#e6e9f5`},ember:{slot:`sword`,name:`Ember blade`,trait:`burn`,text:`Cuts set zombies on fire`,color:`#ff8a4a`},echo:{slot:`sword`,name:`Echo sword`,trait:`echo`,text:`Every cut strikes again`,color:`#b99bff`},leech:{slot:`sword`,name:`Leech sword`,trait:`leech`,text:`20 sword kills heal a heart`,color:`#ff6b86`},twig:{slot:`wand`,name:`Twig wand`,trait:`plain`,text:``,color:`#ffd98a`},forked:{slot:`wand`,name:`Forked wand`,trait:`fork`,text:`Lightning jumps 3 more times`,color:`#7cc4ff`},cinder:{slot:`wand`,name:`Cinder wand`,trait:`split`,text:`Fires 2 extra fireballs`,color:`#ff7a3a`},frost:{slot:`wand`,name:`Frost wand`,trait:`frost`,text:`Spells slow zombies`,color:`#a8f0ff`},coat:{slot:`armour`,name:`Patched coat`,trait:`plain`,text:``,color:`#a9a4c4`},thorn:{slot:`armour`,name:`Thorn mail`,trait:`thorns`,text:`Getting hit blasts zombies`,color:`#8fd06a`},plate:{slot:`armour`,name:`Iron plate`,trait:`guard`,text:`Blocks the first hit each wave`,color:`#cfd6e8`},string:{slot:`charm`,name:`Lucky string`,trait:`plain`,text:``,color:`#d8b98a`},jar:{slot:`charm`,name:`Storm jar`,trait:`battery`,text:`Beam needs 4 fewer kills`,color:`#ff7aa8`},coin:{slot:`charm`,name:`Grave coin`,trait:`luck`,text:`Rarer gear turns up`,color:`#ffd34a`}},_1=[{name:`Common`,color:`#b9b8c8`},{name:`Fine`,color:`#6fd08c`},{name:`Rare`,color:`#69a8ff`},{name:`Epic`,color:`#d08bff`}],v1=e=>g1[e.base].slot,y1=e=>g1[e.base].name+(e.plus?` +${e.plus}`:``),b1=e=>Math.min(10,3+Math.floor((e.power-1)*3+.01));function x1(e){let t=v1(e);return t===`armour`?`${b1(e)} hearts`:`${Math.round(e.power*100)}% ${t===`sword`?`sword damage`:t===`wand`?`spell damage`:`XP`}`}var S1=e=>({base:e,rarity:0,power:1,plus:0}),C1=()=>({night:1,gear:{sword:S1(`rusty`),wand:S1(`twig`),armour:S1(`coat`),charm:S1(`string`)},bag:[]});function w1(e,t,n=Math.random){let r=m1.filter(e=>e!==`armour`||b1(t.armour)<10);for(;r.length>3;)r.splice(Math.floor(n()*r.length),1);let i=g1[t.charm.base].trait===`luck`?.18:0;return r.map(r=>{let a=n()+i+Math.min(.15,e*.015),o=a>1?3:a>.78?2:+(a>.42),s=Object.keys(g1).filter(e=>g1[e].slot===r&&g1[e].trait!==`plain`),c={base:s[Math.floor(n()*s.length)],rarity:o,plus:0,power:1+.2*(e-1)+[.1,.2,.36,.6][o]};r===`armour`&&(c.power=1+(Math.min(4,e-1)+o+1)/3);let l=t[r];return c.power>l.power+.01?{slot:r,item:c,forge:!1}:{slot:r,item:{...l,power:l.power+(r===`armour`?1/3:.1),plus:l.plus+1},forge:!0}})}function T1(e,{slot:t,item:n,forge:r}){r||E1(e,e.gear[t]),e.gear[t]=n}function E1(e,t){e.bag.unshift(t),e.bag.length>12&&e.bag.splice(e.bag.reduce((e,t,n,r)=>t.power<r[e].power?n:e,0),1)}var e0=`M-4 0H4V18H-4ZM-5 18H5V24H-5Z`,t0=`M-17 -7H17V1H-17Z`,n0=`M-3.5 22L-2.5 -62H2.5L3.5 22Z`,r0={rusty:[[`M-7 -6L-7 -84L0 -98L7 -84L7 -6Z`,``],[t0,`#8a6a4a`],[e0,`#6b4a33`]],cleaver:[[`M-8 -6V-104L17 -92V-22L8 -6Z`,``],[t0,`#5a6080`],[e0,`#3f4468`]],ember:[[`M-7 -6L-10 -28L-5 -46L-10 -66L0 -104L10 -70L5 -50L10 -30L7 -6Z`,``],[t0,`#7a2a1a`],[e0,`#4a1f1a`]],echo:[[`M-5 -6Q-10 -60 8 -106Q14 -60 6 -6Z`,``],[t0,`#f4f1e8`],[e0,`#4a3a86`]],leech:[[`M-6 -6L-9 -30L-4 -34L-9 -56L-4 -60L-7 -84L0 -102L9 -80L7 -6Z`,``],[t0,`#5a1f33`],[e0,`#3a1424`]],twig:[[n0,`#9a6b40`],[`M0 -62L-8 -72L0 -86L8 -72Z`,``]],forked:[[n0,`#4a5a8a`],[`M-3 -58L-18 -76L-12 -94L-9 -76L0 -66L9 -76L12 -94L18 -76L3 -58Z`,``]],cinder:[[n0,`#5a2a22`],[`M0 -58Q-17 -66 -10 -82Q-6 -78 -5 -84Q-4 -96 4 -102Q3 -90 10 -84Q17 -68 0 -58Z`,``]],frost:[[n0,`#5f86a8`],[`M0 -56L-7 -68L-20 -76L-7 -80L0 -100L7 -80L20 -76L7 -68Z`,``]],coat:[[`M-14 -80H14L34 -62L26 -42L20 -46V18H-20V-46L-26 -42L-34 -62Z`,``],[`M-3 -80H3V18H-3Z`,`#5d5880`]],thorn:[[`M-14 -80H14L40 -70L26 -42L20 -46L28 -20L20 -14L24 18H-24L-20 -14L-28 -20L-20 -46L-26 -42L-40 -70Z`,``],[`M0 -64L12 -36L0 -8L-12 -36Z`,`#3f6b35`]],plate:[[`M-16 -80Q0 -64 16 -80L34 -66L28 -44L20 -48V0L0 20L-20 0V-48L-28 -44L-34 -66Z`,``],[`M-3 -58H3V4H-3ZM-14 -34H14V-28H-14Z`,`#6f7a9c`]],string:[[`M0 -84Q-30 -60 0 -30Q30 -60 0 -84ZM0 -74Q18 -58 0 -40Q-18 -58 0 -74Z`,``],[`M-9 -30H9V-12L0 0L-9 -12Z`,`#a8483d`]],jar:[[`M-18 -56H18V4Q18 16 6 16H-6Q-18 16 -18 4Z`,``],[`M-12 -70H12V-56H-12Z`,`#8a6a4a`],[`M4 -46L-9 -18H0L-4 6L10 -24H1Z`,`#fff`]],coin:[[`M0 -64A32 32 0 1 0 0 0A32 32 0 1 0 0 -64Z`,``],[`M0 -50L6 -37L20 -36L9 -27L13 -13L0 -21L-13 -13L-9 -27L-20 -36L-6 -37Z`,`#8a5f10`]]};function i0(e){return`<svg viewBox="-48 -112 96 142" stroke="#0b0c1a" stroke-width="4" stroke-linejoin="round" aria-hidden="true">${r0[e.base].map(([t,n])=>`<path fill-rule="evenodd" d="${t}" fill="${n||g1[e.base].color}"/>`).join(``)}</svg>`}var a0=new Map;function o0(e,t){e.lineWidth=5,e.strokeStyle=`#0b0c1a`,e.lineJoin=`round`;for(let[n,r]of r0[t.base]){let i=a0.get(n);i||a0.set(n,i=new Path2D(n)),e.stroke(i),e.fillStyle=r||g1[t.base].color,e.fill(i,`evenodd`)}}var s0={walker:{hp:6,speed:19,r:14,xp:1,cost:1},runner:{hp:4,speed:37,r:12,xp:1,cost:1},brute:{hp:26,speed:13,r:23,xp:4,cost:4},spitter:{hp:9,speed:22,r:14,xp:2,cost:2},bloater:{hp:11,speed:16,r:18,xp:2,cost:2},king:{hp:400,speed:9,r:40,xp:20,cost:0}},c0=1.42,l0={edge:{name:`Sharp edge`,text:`+35% sword damage`,most:4,slot:`sword`},reach:{name:`Long reach`,text:`Cuts reach 25% further`,most:3,slot:`sword`},echo:{name:`Second cut`,text:`Cuts strike again`,most:1,slot:`sword`},heat:{name:`Hotter fire`,text:`+35% fireball damage`,most:4,slot:`wand`},quick:{name:`Quick cast`,text:`Fireballs load 30% faster`,most:3,slot:`wand`},blast:{name:`Big blast`,text:`Explosions 25% wider`,most:3,slot:`wand`},split:{name:`Split shot`,text:`+2 fireballs`,most:2,slot:`wand`},jump:{name:`Long chain`,text:`Lightning jumps 2 more times`,most:3,slot:`wand`},volts:{name:`More volts`,text:`+35% lightning damage`,most:4,slot:`wand`},drain:{name:`Deep battery`,text:`Lightning lasts 40% longer`,most:3,slot:`wand`},orbit:{name:`Guard blades`,text:`A sword circles you`,most:3,slot:`sword`},beam:{name:`Fast beam`,text:`Beam needs 3 fewer kills`,most:3,slot:`charm`},heart:{name:`Mend`,text:`Heal 2 hearts`,most:99,slot:`armour`}},u0=class{zombies=[];balls=[];globs=[];kills=0;time=0;energy=0;best=0;wave=0;hearts;xp=0;level=1;skills={};choice=null;found=[];over=!1;won=!1;spin=0;busy=!1;height;night;gear;random;queue=[];wait=2;rest=!1;safe=0;guard=!1;sips=0;pending=0;nextId=1;echoes=[];constructor(e=360,{night:t=1,gear:n=C1().gear,random:r=Math.random}={}){this.height=e,this.night=t,this.gear=n,this.random=r,this.hearts=this.maxHearts}has(e){return this.skills[e]??0}trait(e){return g1[this.gear[e].base].trait}get maxHearts(){return b1(this.gear.armour)}get need(){return 8+5*(this.level-1)}get beamKills(){return Math.max(4,15-3*this.has(`beam`)-(this.trait(`charm`)===`battery`?4:0))}get full(){return this.energy>=this.beamKills}get loadTime(){return .95*.77**this.has(`quick`)}get boltTime(){return 3.4*(1+.4*this.has(`drain`))}get king(){return this.zombies.find(e=>e.kind===`king`)??null}spawn(e,t){let n=Math.cos(t),r=Math.sin(t),i=s0[e],a=Math.min(206/Math.max(1e-6,Math.abs(n)),(this.height/2+26)/Math.max(1e-6,Math.abs(r))),o=i.hp*c0**(this.night-1)*(1+.1*(Math.max(1,this.wave)-1));this.zombies.push({id:this.nextId++,kind:e,x:n*a,y:r*a,hp:o,max:o,speed:i.speed*(.9+this.random()*.2)*Math.min(1.5,1+.04*(this.night-1)),r:i.r,shock:0,slow:0,burn:0,stun:0,flash:0,phase:this.random()*6,act:2+this.random()})}nextWave(){this.wave++,this.rest=!1,this.guard=this.trait(`armour`)===`guard`;let e=this.wave,t=[`walker`,`walker`,`walker`];(e>1||this.night>1)&&t.push(`runner`,`runner`),(e>2||this.night>1)&&t.push(`spitter`),e>2&&t.push(`brute`),(e>3||this.night>2)&&t.push(`bloater`);let n=9+e*7+Math.min(24,(this.night-1)*5);for(this.queue=[];n>0;){let e=t[Math.floor(this.random()*t.length)];this.queue.push(e),n-=s0[e].cost}return this.wait=1.2,e<6?[{type:`wave`}]:(this.spawn(`king`,-Math.PI/2),[{type:`wave`},{type:`king`}])}tick(e,t=1){if(this.choice||this.over)return[];let n=[];if(this.time+=e,this.safe-=e,this.wait-=e,this.queue.length){if(this.wait<=0&&this.zombies.length<18){this.wait=Math.max(1.1,2.5-this.wave*.18);let e=Math.min(this.queue.length,18-this.zombies.length,2+Math.floor(this.wave/2)),t=this.random()*6.283;for(let n=0;n<e;n++)this.spawn(this.queue.pop(),t+(n-(e-1)/2)*.24)}}else if(!this.zombies.length&&!this.balls.length&&!this.busy){if(!this.wave||this.rest&&this.wait<=0)n.push(...this.nextWave());else if(!this.rest)return this.wave>=6&&(this.won=!0),this.rest=!0,this.wait=1.4,this.globs=[],this.choice={kind:`loot`,list:w1(this.night+ +!!this.won,this.gear,this.random)},n.push({type:`choose`}),n}for(let r of this.zombies){if(r.flash=Math.max(0,r.flash-e),r.shock=Math.max(0,r.shock-e),r.slow=Math.max(0,r.slow-e),r.burn>0&&(r.burn-=e,r.hp-=4*this.gear.sword.power*e),r.stun>0){r.stun-=e;continue}let i=Math.hypot(r.x,r.y)||1,a=t*(r.shock>0?.55:1)*(r.slow>0?.5:1),o=Math.abs(r.x)<172&&Math.abs(r.y)<this.height/2-8;if(r.kind===`spitter`&&i<140&&o||(r.x-=r.x/i*r.speed*a*e,r.y-=r.y/i*r.speed*a*e),(r.kind===`spitter`||r.kind===`king`)&&o&&(r.act-=e*a)<=0){r.act=r.kind===`king`?3.6:3.8;let e=Math.atan2(-r.y,-r.x);for(let t of r.kind===`king`?[-.55,0,.55]:[0])this.globs.push({x:r.x,y:r.y,dx:Math.cos(e+t),dy:Math.sin(e+t)});if(r.kind===`king`)for(let e of[-.5,.5])this.queue.push(e>0?`walker`:`runner`)}i<r.r+14&&this.bitten(n)}for(let n of this.globs)n.x+=n.dx*62*t*e,n.y+=n.dy*62*t*e;this.globs=this.globs.filter(e=>Math.hypot(e.x,e.y)<17?(n.push({type:`splat`,x:e.x,y:e.y}),this.bitten(n),!1):Math.abs(e.x)<360&&Math.abs(e.y)<this.height);for(let t of this.balls){let r=Math.min(330*e,t.left);for(let e=0;e<r&&t.left>0;e+=8){let n=Math.min(8,r-e);t.x+=t.dx*n,t.y+=t.dy*n,t.left-=n,this.zombies.some(e=>Math.hypot(e.x-t.x,e.y-t.y)<e.r+t.r*.6)&&(t.left=0)}t.left<=.01&&n.push(...this.explode(t))}this.balls=this.balls.filter(e=>e.left>.01);for(let e of this.echoes.filter(e=>e.at<=this.time))n.push(...this.cut(e.x,e.y,e.dx,e.dy,!0));this.echoes=this.echoes.filter(e=>e.at>this.time),this.spin+=e*3;for(let t of this.guards)for(let n of this.zombies)Math.hypot(n.x-t.x,n.y-t.y)<n.r+11&&(this.hurt(n,11*this.gear.sword.power*e),n.slow=Math.max(n.slow,.15));return n.push(...this.sweep()),n}get guards(){let e=this.has(`orbit`);return Array.from({length:e},(t,n)=>{let r=this.spin+n*6.283/e;return{x:Math.cos(r)*52,y:Math.sin(r)*52,a:r}})}slash(e,t,n,r){return this.choice||this.over?[]:((this.has(`echo`)||this.trait(`sword`)===`echo`)&&this.echoes.push({at:this.time+.22,x:e,y:t,dx:n,dy:r}),this.cut(e,t,n,r,!1))}cut(e,t,n,r,i){let a=120*(this.trait(`sword`)===`long`?1.35:1)*(1+.25*this.has(`reach`)),o=(e,t,i,o)=>Math.abs((e.x-i)*n+(e.y-o)*r)<a+t&&Math.abs((e.x-i)*-r+(e.y-o)*n)<24+t,s=(e,t)=>this.zombies.filter(n=>o(n,n.r,e,t)),c={x:e,y:t},l=s(e,t);for(let i of[-24,24,-48,48]){let a={x:e-r*i,y:t+n*i},o=s(a.x,a.y);o.length>l.length&&(l=o,c=a)}let u=[{type:`cut`,...c,dx:n,dy:r,reach:a,echo:i,hits:l.length}];this.globs=this.globs.filter(e=>{let t=o(e,10,c.x,c.y);return t&&u.push({type:`splat`,x:e.x,y:e.y}),!t});let d=7*this.gear.sword.power*(1+.35*this.has(`edge`))*(i?.5:1),f=l.filter(e=>e.shock>0);for(let e of l)this.hurt(e,d),e.kind!==`king`&&(e.stun=Math.max(e.stun,.25)),this.trait(`sword`)===`burn`&&(e.burn=2.5);this.trait(`sword`)===`leech`&&(this.sips+=l.filter(e=>e.hp<=0).length,this.sips>=20&&(this.sips-=20,this.heal(1)&&u.push({type:`heal`})));for(let e of f)u.push({type:`burst`,x:e.x,y:e.y,r:52}),this.area(e.x,e.y,52,5*this.gear.wand.power),e.shock=0;return this.best=Math.max(this.best,l.length),[...u,...this.sweep()]}fireball(e,t,n,r){if(this.choice||this.over)return[];let i=this.nearest(e,t,38),a=i?{x:i.x,y:i.y}:{x:e,y:t},o=Math.max(40,Math.hypot(a.x,a.y)),s=Math.hypot(a.x,a.y)<4?-Math.PI/2:Math.atan2(a.y,a.x),c=2*this.has(`split`)+(this.trait(`wand`)===`split`?2:0);for(let e=0;e<=c;e++){let t=s+Math.ceil(e/2)*(e%2?1:-1)*.3,i=Math.cos(t),a=Math.sin(t),c=e?n*.5:n;this.balls.push({x:i*18,y:a*18-8,dx:i,dy:a,left:o-18,charge:c,big:r&&!e,r:(r&&!e?12:7)+7*c})}return[{type:`launch`,x:Math.cos(s)*18,y:Math.sin(s)*18-8}]}explode(e){let t=(e.big?62+42*e.charge:36+26*e.charge)*(1+.25*this.has(`blast`)),n=[{type:`blast`,x:e.x,y:e.y,r:t}];if(this.globs=this.globs.filter(n=>Math.hypot(n.x-e.x,n.y-e.y)>t),this.area(e.x,e.y,t,(e.big?9+15*e.charge:4+8*e.charge)*this.gear.wand.power*(1+.35*this.has(`heat`))),this.shove(e.x,e.y,t,22),this.trait(`wand`)===`frost`)for(let n of this.zombies)Math.hypot(n.x-e.x,n.y-e.y)<t+n.r&&(n.slow=3);return n}zap(e,t,n,r){let i=[{x:0,y:-8}],a=this.nearest(e,t,n?140:110);if(!a||this.choice||this.over)return{path:[...i,{x:e,y:t}],events:[]};let o=this.zombies.filter(e=>e!==a),s=(n?28:15)*this.gear.wand.power*(1+.35*this.has(`volts`)),c=(n?6:4)+2*this.has(`jump`)+(this.trait(`wand`)===`fork`?3:0),l=a;for(let e=0;l&&e<c;e++){i.push({x:l.x,y:l.y}),this.hurt(l,s*(e?.6:1)*r),l.shock=2.2,this.trait(`wand`)===`frost`&&(l.slow=2);let t=l;o.sort((e,n)=>Math.hypot(e.x-t.x,e.y-t.y)-Math.hypot(n.x-t.x,n.y-t.y)),l=o[0]&&Math.hypot(o[0].x-t.x,o[0].y-t.y)<85?o.shift():void 0}return{path:i,events:this.sweep()}}beam(e,t,n,r){let i=n?40:20,a=(n,r)=>n.x*e+n.y*t>-10&&Math.abs(n.x*-t+n.y*e)<i+r;for(let n of this.zombies)a(n,n.r)&&(this.hurt(n,48*this.gear.wand.power*r),n.kind!==`king`&&(n.x+=e*60*r,n.y+=t*60*r));return this.globs=this.globs.filter(e=>!a(e,8)),this.sweep(!1)}choose(e){let t=this.choice;if(!t||e<0||e>=t.list.length)return[];if(this.choice=null,t.kind===`skill`){let n=t.list[e];this.skills[n]=this.has(n)+1,n===`heart`&&this.heal(2)}else{let n=t.list[e],r=this.maxHearts;if(this.gear={...this.gear,[n.slot]:n.item},this.found.push(n),this.hearts=Math.min(this.maxHearts,Math.max(1,this.hearts+Math.max(0,this.maxHearts-r))),this.heal(1),this.won)return this.over=!0,[{type:`end`}]}return this.offerSkill()}offerSkill(){if(!this.pending||this.choice||this.won||this.busy)return[];this.pending--;let e=Object.keys(l0).filter(e=>this.has(e)<l0[e].most&&(e!==`heart`||this.hearts<this.maxHearts)),t=[];for(;t.length<3&&e.length;)t.push(...e.splice(Math.floor(this.random()*e.length),1));return this.choice={kind:`skill`,list:t},[{type:`choose`}]}heal(e){let t=this.hearts;return this.hearts=Math.min(this.maxHearts,t+e),this.hearts>t}bitten(e){this.over||(this.shove(0,0,90,70),this.safe>0||(this.safe=1.3,this.trait(`armour`)===`thorns`&&(this.area(0,0,95,14*c0**(this.night-1)),e.push({type:`burst`,x:0,y:0,r:95})),this.guard?(this.guard=!1,e.push({type:`block`})):(this.hearts--,e.push({type:`bite`}),this.hearts<=0&&(this.over=!0,e.push({type:`end`})))))}nearest(e,t,n){let r=null,i=n;for(let n of this.zombies){let a=Math.hypot(n.x-e,n.y-t)-n.r*.5;a<i&&(i=a,r=n)}return r}hurt(e,t){e.hp-=t,e.flash=.1}area(e,t,n,r){for(let i of this.zombies)Math.hypot(i.x-e,i.y-t)<n+i.r&&this.hurt(i,r)}shove(e,t,n,r){for(let i of this.zombies){let a=i.x-e,o=i.y-t,s=Math.hypot(a,o)||1;if(s>n+i.r)continue;let c=i.kind===`king`&&s>i.r+16?.15:1;i.x+=a/s*r*c,i.y+=o/s*r*c,i.stun=Math.max(i.stun,.3*c)}}sweep(e=!0){let t=[],n=this.full;for(let n=this.zombies.filter(e=>e.hp<=0);n.length;n=this.zombies.filter(e=>e.hp<=0)){this.zombies=this.zombies.filter(e=>e.hp>0);for(let r of n)if(this.kills++,e&&(this.energy=Math.min(this.beamKills,this.energy+1)),this.xp+=s0[r.kind].xp*this.gear.charm.power,t.push({type:`kill`,zombie:r}),r.kind===`bloater`&&(t.push({type:`blast`,x:r.x,y:r.y,r:62}),this.area(r.x,r.y,62,15*c0**(this.night-1))),r.kind===`king`){this.queue=[],this.globs=[];for(let e of this.zombies)e.hp=0}}for(this.full&&!n&&t.push({type:`full`});this.xp>=this.need;)this.xp-=this.need,this.level++,this.pending++;return this.pending&&!this.over&&t.push(...this.offerSkill()),t}},d0=class{ctx=null;out;noise;unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor(),n=e.createGain();t.threshold.value=-12,t.ratio.value=12,n.gain.value=.7,n.connect(t).connect(e.destination),this.out=n,this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1}resume(){this.ctx&&this.ctx.resume()}env(e,t,n,r){let i=this.ctx.createGain(),a=this.ctx.currentTime+r;return i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(e,a+t),i.gain.exponentialRampToValueAtTime(1e-4,a+n),i.connect(this.out),{g:i,t:a}}tone(e,t,n,r,i,a=0){if(!this.ctx)return;let{g:o,t:s}=this.env(r,.008,i,a),c=this.ctx.createOscillator();c.type=e,c.frequency.setValueAtTime(t,s),c.frequency.exponentialRampToValueAtTime(n,s+i),c.connect(o),c.start(s),c.stop(s+i)}hiss(e,t,n,r,i,a=0,o=.01){if(!this.ctx)return;let{g:s,t:c}=this.env(r,o,i,a),l=this.ctx.createBufferSource(),u=this.ctx.createBiquadFilter();l.buffer=this.noise,l.loop=!0,u.type=e,u.Q.value=1.1,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(n,c+i),l.connect(u).connect(s),l.start(c,Math.random()),l.stop(c+i)}lock(e){let t=[294,392,587][e-1]??587;this.hiss(`bandpass`,2400,900,.5,.07),this.tone(`triangle`,t,t,.5,.5),this.tone(`sine`,t*2.76,t*2.76,.14,.7)}ready(){this.tone(`sawtooth`,70,260,.13,.8),this.hiss(`bandpass`,300,2600,.2,.8,0,.5)}cast(e){if(e===`fire`)this.hiss(`bandpass`,500,1700,.35,.32,0,.2),this.hiss(`lowpass`,380,1500,1,1.3,.28,.3),this.tone(`sine`,110,30,.9,1,.93),this.hiss(`lowpass`,1900,120,.9,1.1,.93);else if(e===`storm`){for(let e=0;e<13;e++)this.hiss(`highpass`,1500+Math.random()*3e3,900,.3+Math.random()*.4,.05+Math.random()*.06,e*.07);this.tone(`sawtooth`,1300,60,.4,.45),this.hiss(`lowpass`,900,60,1,1.7,.3)}else{for(let e of[0,.08,.16,.24])this.hiss(`bandpass`,1300,350,.55,.28,e),this.tone(`sine`,240,90,.3,.16,e);this.hiss(`bandpass`,1100,300,.4,.3,3)}}quick(e){e===`fist`?(this.tone(`sine`,150,45,.7,.2),this.hiss(`lowpass`,900,200,.4,.12)):e===`two`?(this.tone(`square`,900,260,.13,.13),this.hiss(`highpass`,3e3,1500,.2,.08)):e===`horns`?(this.tone(`sawtooth`,320,520,.12,.14),this.tone(`sawtooth`,480,760,.08,.14,.04)):e===`palm`?this.hiss(`bandpass`,400,1600,.6,.25):e===`shaka`?this.tone(`sine`,420,140,.35,.5):(this.tone(`sine`,660,660,.3,.4),this.tone(`sine`,990,990,.18,.5))}slash(){this.hiss(`bandpass`,1800,6e3,.6,.17),this.tone(`triangle`,1300,700,.14,.14)}launch(e){this.hiss(`bandpass`,400,e?1500:2200,e?.9:.6,.35,0,.05),this.tone(`sawtooth`,e?110:170,60,.2,.25)}boomed=0;blast(e){if(!this.ctx||this.ctx.currentTime-this.boomed<.06)return;this.boomed=this.ctx.currentTime;let t=Math.min(1,e/100);this.tone(`sine`,120,32,.9*t,.6),this.hiss(`lowpass`,1900,130,.8*t,.6)}crackled=0;crackle(e){!this.ctx||this.ctx.currentTime-this.crackled<.07||(this.crackled=this.ctx.currentTime,this.hiss(`highpass`,1800+Math.random()*3e3,1400,e?.22:.13,.08),this.tone(`sawtooth`,90+Math.random()*60,70,e?.14:.08,.09))}hummed=0;beam(e,t){if(!(!this.ctx||this.ctx.currentTime-this.hummed<.09)){if(this.hummed=this.ctx.currentTime,t)this.hiss(`lowpass`,1600,900,.5,.16),this.tone(`sawtooth`,70,66,.4,.16),this.tone(`sawtooth`,141,138,.2,.16);else{let t=160+520*e;this.tone(`triangle`,t,t*1.06,.16+.12*e,.14)}}}popped=0;kill(){!this.ctx||this.ctx.currentTime-this.popped<.05||(this.popped=this.ctx.currentTime,this.tone(`triangle`,260+Math.random()*160,90,.28,.12))}chime(){[392,494,587,784].forEach((e,t)=>this.tone(`triangle`,e,e,.3,.45,t*.07))}boss(){this.tone(`sawtooth`,58,41,.6,1.8),this.tone(`sawtooth`,61,43,.5,1.8)}ultimate(e){this.cast(e===`sunfall`?`fire`:`storm`),this.tone(`sine`,70,24,1,1.6,.4)}fizzle(){this.tone(`sawtooth`,230,62,.2,.4),this.hiss(`bandpass`,900,250,.35,.45)}spawn(){this.tone(`triangle`,130,82,.4,.6),this.tone(`triangle`,138,87,.3,.6)}hit(){this.tone(`sine`,120,35,1,.5),this.hiss(`lowpass`,1400,200,.8,.35)}gong(){for(let[e,t]of[[1,.5],[2.1,.24],[2.9,.16],[4.2,.1]])this.tone(`sine`,98*e,97*e,t,2.4)}},f0=typeof self<`u`?self:{};function p0(e,t){e:{for(var n=[`CLOSURE_FLAGS`],r=f0,i=0;i<n.length;i++)if((r=r[n[i]])==null){n=null;break e}n=r}return(e=n&&n[e])??t}function m0(e,t){e=e.split(`.`);for(var n,r=f0;e.length&&(n=e.shift());)e.length||t===void 0?r=r[n]&&r[n]!==Object.prototype[n]?r[n]:r[n]={}:r[n]=t}function h0(){throw Error(`Invalid UTF8`)}function g0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var _0,v0,y0=void 0,b0=typeof TextDecoder<`u`,x0=typeof TextEncoder<`u`;function S0(e){if(x0)e=(v0||=new TextEncoder).encode(e);else{let n=0,r=new Uint8Array(3*e.length);for(let i=0;i<e.length;i++){var t=e.charCodeAt(i);if(t<128)r[n++]=t;else{if(t<2048)r[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&i<e.length){let a=e.charCodeAt(++i);if(a>=56320&&a<=57343){t=1024*(t-55296)+a-56320+65536,r[n++]=t>>18|240,r[n++]=t>>12&63|128,r[n++]=t>>6&63|128,r[n++]=63&t|128;continue}i--}t=65533}r[n++]=t>>12|224,r[n++]=t>>6&63|128}r[n++]=63&t|128}}e=n===r.length?r:r.subarray(0,n)}return e}var C0=p0(748402147,!0),w0=p0(0x7182d199,!1);function T0(){var e=f0.navigator;return(e&&=e.userAgent)?e:``}function E0(e){return E0[` `](e),e}E0[` `]=function(){};var ev={},tv=null;function nv(){if(!tv){tv={};var e=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.split(``),t=[`+/=`,`+/`,`-_=`,`-_.`,`-_`];for(let n=0;n<5;n++){let r=e.concat(t[n].split(``));ev[n]=r;for(let e=0;e<r.length;e++){let t=r[e];tv[t]===void 0&&(tv[t]=e)}}}}var rv=typeof Uint8Array<`u`,iv=T0().indexOf(`Trident`)==-1&&T0().indexOf(`MSIE`)==-1&&typeof btoa==`function`,av=/[-_.]/g,ov={"-":`+`,_:`/`,".":`=`};function sv(e){return ov[e]||``}function cv(e){if(!iv)return function(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):`=.`.indexOf(e[t-1])!=-1&&(n=`=.`.indexOf(e[t-2])==-1?n-1:n-2);var r=new Uint8Array(n),i=0;return function(e,t){function n(t){for(;r<e.length;){let t=e.charAt(r++),n=tv[t];if(n!=null)return n;if(!/^[\s\xa0]*$/.test(t))throw Error(`Unknown base64 encoding at char: `+t)}return t}nv();for(var r=0;;){let e=n(-1),r=n(0),i=n(64),a=n(64);if(a===64&&e===-1)break;t(e<<2|r>>4),i!=64&&(t(r<<4&240|i>>2),a!=64&&t(i<<6&192|a))}}(e,function(e){r[i++]=e}),i===n?r:r.subarray(0,i)}(e);e=av.test(e)?e.replace(av,sv):e,e=atob(e);var t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function lv(e){return rv&&e!=null&&e instanceof Uint8Array}var uv={};function dv(e){hv(uv);var t=e.h;return(t=t==null||lv(t)?t:typeof t==`string`?cv(t):null)==null?t:e.h=t}var fv,pv=class{j(){return new Uint8Array(dv(this)||0)}constructor(e,t){if(hv(t),this.h=e,e!=null&&e.length===0)throw Error(`ByteString should be constructed with non-empty values`)}};function mv(){return fv||=new pv(null,uv)}function hv(e){if(e!==uv)throw Error(`illegal external caller`)}function gv(e,t){e.__closure__error__context__984382||={},e.__closure__error__context__984382.severity=t}var _v=void 0;function vv(e){return gv(e=Error(e),`warning`),e}function yv(e,t){if(e!=null){var n=_v??={},r=n[e]||0;r>=t||(n[e]=r+1,gv(e=Error(),`incident`),function(e){f0.setTimeout(()=>{throw e},0)}(e))}}function bv(){return typeof BigInt==`function`}var xv=typeof Symbol==`function`&&typeof Symbol()==`symbol`;function Sv(e,t,n=!1){return typeof Symbol==`function`&&typeof Symbol()==`symbol`?n&&Symbol.for&&e?Symbol.for(e):e==null?Symbol():Symbol(e):t}var Cv,wv=Sv(`jas`,void 0,!0),Tv=Sv(void 0,`0di`),Ev=Sv(void 0,`1oa`),ey=Sv(void 0,Symbol()),ty=Sv(void 0,`0ub`),ny=Sv(void 0,`0ubs`),ry=Sv(void 0,`0ubsb`),iy=Sv(void 0,`0actk`),ay=Sv(`m_m`,`Oa`,!0),oy={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},sy=Object.defineProperties,V=xv?wv:`Fa`,cy=[];function ly(e,t){xv||V in e||sy(e,oy),e[V]|=t}function uy(e,t){xv||V in e||sy(e,oy),e[V]=t}function dy(e){return ly(e,34),e}function fy(e){return ly(e,8192),e}function py(e,t){return 2&t&&(e|=2),1|e}uy(cy,7),Cv=Object.freeze(cy);var my={};function hy(e){return e!=null&&e[ay]===my}function gy(e,t){return t===void 0?e.j!==_y&&!!(2&e.B[V]):!!(2&t)&&e.j!==_y}var _y={};function vy(e,t){if(e!=null){if(typeof e==`string`)e=e?new pv(e,uv):mv();else if(!(e instanceof pv)){if(lv(e))e=e.length?new pv(new Uint8Array(e),uv):mv();else{if(!t)throw Error();e=void 0}}}return e}var yy=class{constructor(e,t,n){this.h=e,this.j=t,this.i=n}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function by(e,t,n){var r,i=128&t?0:-1,a=e.length;(r=!!a)&&(r=(r=e[a-1])!=null&&typeof r==`object`&&r.constructor===Object);var o=a+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[a-1];for(let t in e)!isNaN(t)&&n(+t,e[t])}}Object.freeze({});var xy={};function Sy(e){return 128&e?xy:void 0}function Cy(e){return e.Na=!0,e}var wy=Cy(e=>typeof e==`number`),Ty=Cy(e=>typeof e==`string`),Ey=Cy(e=>typeof e==`boolean`),e2=typeof f0.BigInt==`function`&&typeof f0.BigInt(0)==`bigint`;function t2(e){var t=e;if(Ty(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(wy(t)&&!Number.isSafeInteger(t))throw Error(String(t));return e2?BigInt(e):e=Ey(e)?e?`1`:`0`:Ty(e)?e.trim()||`0`:String(e)}var n2=Cy(e=>e2?e>=i2&&e<=o2:e[0]===`-`?s2(e,r2):s2(e,a2)),r2=(-(2**53-1)).toString(),i2=e2?BigInt(-(2**53-1)):void 0,a2=(2**53-1).toString(),o2=e2?BigInt(2**53-1):void 0;function s2(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(r>i)return!1;if(r<i)return!0}}var c2,l2=typeof Uint8Array.prototype.slice==`function`;function u2(e,t,n){var r=e<0;r&&(e=0-e);var i=e>>>0;return e=(e-i)/4294967296>>>0,r?b2(i,e,t,n):t.call(n,i,e)}function d2(e){var t=c2||=new DataView(new ArrayBuffer(8));return t.setFloat32(0,+e,!0),t.getUint32(0,!0)}function f2(e,t){var n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:g2(e,t)}function p2(e,t){return t2(bv()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):g2(e,t))}function m2(e,t){var n=0x80000000&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=f2(e,t))==`number`?n?-e:e:n?`-`+e:e}function h2(e,t){return bv()?t2(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):t2(v2(e,t))}function g2(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=``+(4294967296*t+e);else bv()?n=``+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(0xffffff&e)+6777216*(n=0xffffff&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+_2(n)+_2(e));return n}function _2(e){return e=String(e),`0000000`.slice(e.length)+e}function v2(e,t){return 0x80000000&t?bv()?``+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0)):`-`+b2(e,t,g2):g2(e,t)}function y2(e,t,n){if(e.length<16)return u2(Number(e),t,n);if(bv())return e=BigInt(e),t.call(n,Number(e&BigInt(0xffffffff))>>>0,Number(e>>BigInt(32)&BigInt(0xffffffff)));var r=+(e[0]===`-`),i=0,a=0,o=e.length;for(let t=0+r,n=(o-r)%6+r;n<=o;t=n,n+=6)a*=1e6,(i=1e6*i+Number(e.slice(t,n)))>=4294967296&&(a+=Math.trunc(i/4294967296),i>>>=0),a>>>=0;return r?b2(i,a,t,n):t.call(n,i,a)}function b2(e,t,n,r){return t=~t,e?e=1+~e:t+=1,n.call(r,e>>>0,t>>>0)}function x2(e){return Array.prototype.slice.call(e)}function S2(e){return function(e,t=`unexpected value ${e}!`){throw Error(t)}(e,`Unknown format requested type for int64`)}var C2=typeof BigInt==`function`?BigInt.asIntN:void 0,w2=typeof BigInt==`function`?BigInt.asUintN:void 0,T2=Number.isSafeInteger,E2=Number.isFinite,e4=Math.trunc,t4=t2(0);function n4(e){if(typeof e!=`number`)throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function r4(e){return e==null||typeof e==`number`?e:e===`NaN`||e===`Infinity`||e===`-Infinity`?Number(e):void 0}function i4(e){if(e!=null&&typeof e!=`boolean`){var t=typeof e;throw Error(`Expected boolean but got ${t==`object`?e?Array.isArray(e)?`array`:t:`null`:t}: ${e}`)}return e}var a4=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function o4(e){switch(typeof e){case`bigint`:return!0;case`number`:return E2(e);case`string`:return a4.test(e);default:return!1}}function s4(e){if(e!=null){if(!E2(e))throw vv(`enum`);e|=0}return e}function c4(e){if(e==null)return e;if(typeof e==`string`&&e)e=+e;else if(typeof e!=`number`)return;return E2(e)?0|e:void 0}function l4(e){if(e==null)return e;if(typeof e==`string`&&e)e=+e;else if(typeof e!=`number`)return;return E2(e)?e>>>0:void 0}function u4(e,t){if(t??=1024,!o4(e))throw vv(`int64`);var n=typeof e;switch(t){case 512:switch(n){case`string`:return v4(e);case`bigint`:return String(C2(64,e));default:return g4(e)}case 1024:switch(n){case`string`:return y4(e);case`bigint`:return t2(C2(64,e));default:return t2(T2(e)?e:g4(e))}case 0:switch(n){case`string`:return v4(e);case`bigint`:return t2(C2(64,e));default:return m4(e)}default:return S2(t)}}function d4(e){return e==null?e:u4(e)}function f4(e){if(e[0]===`-`)return!1;var t=e.length;return t<20||t===20&&e<=`18446744073709551615`}function p4(e){var t=e.length;return e[0]===`-`?t<20||t===20&&e<=`-9223372036854775808`:t<19||t===19&&e<=`9223372036854775807`}function m4(e){return e=e4(e),T2(e)?e:u2(e,m2)}function h4(e){return(e=e4(e))>=0&&T2(e)?e:u2(e,f2)}function g4(e){return e=e4(e),T2(e)?String(e):u2(e,v2)}function _4(e){return(e=e4(e))>=0&&T2(e)?String(e):u2(e,g2)}function v4(e){var t=e4(Number(e));return T2(t)?String(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),p4(e)?e:y2(e,v2))}function y4(e){var t=e4(Number(e));return T2(t)?t2(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),bv()?t2(C2(64,BigInt(e))):t2(p4(e)?e:y2(e,v2)))}function b4(e){var t=e4(Number(e));return T2(t)&&t>=0?String(t):((t=e.indexOf(`.`))!==-1&&(e=e.substring(0,t)),f4(e)?e:y2(e,g2))}function x4(e){var t=typeof e;return e==null?e:t===`bigint`?t2(C2(64,e)):o4(e)?t===`string`?y4(e):t2(T2(e)?e:g4(e)):void 0}function S4(e){if(e==null)return e;var t=typeof e;if(t===`bigint`)return t2(C2(64,e));if(o4(e)){if(t===`string`)return v4(e);if(t===`number`)return m4(e)}}function C4(e){if(e==null||typeof e==`string`||e instanceof pv)return e}function w4(e){if(typeof e!=`string`)throw Error();return e}function T4(e){if(e!=null&&typeof e!=`string`)throw Error();return e}function E4(e){return e==null||typeof e==`string`?e:void 0}function e3(e,t,n,r){return hy(e)?e:Array.isArray(e)?((r=(n=0|e[V])|32&r|2&r)!==n&&uy(e,r),new t(e)):(n?2&r?((e=t[Tv])||(dy((e=new t).B),e=t[Tv]=e),t=e):t=new t:t=void 0,t)}function t3(e,t,n){return t?u4(e,1024):x4(e)??(n?t4:void 0)}var n3={},r3=function(){try{return E0(new class extends Map{constructor(){super()}}),!1}catch{return!0}}(),i3=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,t){return this.h.set(e,t),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,t){return this.h.forEach(e,t)}[Symbol.iterator](){return this.entries()}},a3=r3?(Object.setPrototypeOf(i3.prototype,Map.prototype),Object.defineProperties(i3.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),i3):class extends Map{constructor(){super()}};function o3(e){return e}function s3(e){if(2&e.N)throw Error(`Cannot mutate an immutable Map`)}var c3,l3=class extends a3{constructor(e,t,n=o3,r=o3){super(),this.N=0|e[V],this.P=t,this.aa=n,this.pa=this.P?u3:r;for(let i=0;i<e.length;i++){let a=e[i],o=n(a[0],!1,!0),s=a[1];t?s===void 0&&(s=null):s=r(a[1],!1,!0,void 0,void 0,this.N),super.set(o,s)}}da(e){return fy(Array.from(super.entries(),e))}clear(){s3(this),super.clear()}delete(e){return s3(this),super.delete(this.aa(e,!0,!1))}entries(){if(this.P){var e=super.keys();e=new yy(e,d3,this)}else e=super.entries();return e}values(){if(this.P){var e=super.keys();e=new yy(e,l3.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.P?super.forEach((n,r,i)=>{e.call(t,i.get(r),r,i)}):super.forEach(e,t)}set(e,t){return s3(this),(e=this.aa(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.pa(t,!0,!0,this.P,!1,this.N))}Ka(e){var t=this.aa(e[0],!1,!0);e=e[1],e=this.P?e===void 0?null:e:this.pa(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.aa(e,!1,!1))}get(e){e=this.aa(e,!1,!1);var t=super.get(e);if(t!==void 0){var n=this.P;return n?((n=this.pa(t,!1,!0,n,this.Da,this.N))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function u3(e,t,n,r,i,a){return e=e3(e,r,n,a),i&&(e=i6(e)),e}function d3(e){return[e,this.get(e)]}function f3(){return c3||=new l3(dy([]),void 0,void 0,void 0,n3)}function p3(e){return ey?e[ey]:void 0}function m3(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}l3.prototype.toJSON=void 0;var h3,g3,_3=class{};function v3(e,t){t<100||yv(ny,1)}function y3(e,t,n,r){var i=r!==void 0;r=!!r;var a,o=ey;!i&&xv&&o&&(a=e[o])&&m3(a,v3),o=[];var s=e.length;a=0xffffffff;var c=!1,l=!!(64&t),u=l?128&t?0:-1:void 0;if(!(1&t)){var d=s&&e[s-1];typeof d==`object`&&d&&d.constructor===Object?a=--s:d=void 0,!l||128&t||i||(c=!0,a=function(e){return e}(a-u,u,e,d,void 0)+u)}t=void 0;for(var f=0;f<s;f++){let i=e[f];if(i!=null&&(i=n(i,r))!=null){if(l&&f>=a){let e=f-u;(t??={})[e]=i}else o[f]=i}}if(d)for(let e in d){if((s=d[e])==null||(s=n(s,r))==null)continue;let i;f=+e,l&&!Number.isNaN(f)&&(i=f+u)<a?o[i]=s:(t??={})[e]=s}return t&&(c?o.push(t):o[a]=t),i&&(n=ey)&&(e=p3(e))&&e instanceof _3&&(o[n]=function(e){var t=new _3;return m3(e,(e,n,r)=>{t[n]=x2(r)}),t.h=e.h,t}(e)),o}function b3(e){return e[0]=x3(e[0]),e[1]=x3(e[1]),e}function x3(e){switch(typeof e){case`number`:return Number.isFinite(e)?e:``+e;case`bigint`:return n2(e)?Number(e):``+e;case`boolean`:return+!!e;case`object`:if(Array.isArray(e)){var t=0|e[V];return e.length===0&&1&t?void 0:y3(e,t,x3)}if(hy(e))return S3(e);if(e instanceof pv){if((t=e.h)==null)e=``;else if(typeof t==`string`)e=t;else{if(iv){for(var n=``,r=0,i=t.length-10240;r<i;)n+=String.fromCharCode.apply(null,t.subarray(r,r+=10240));n+=String.fromCharCode.apply(null,r?t.subarray(r):t),t=btoa(n)}else{n===void 0&&(n=0),nv(),n=ev[n],r=Array(Math.floor(t.length/3)),i=n[64]||``;let e=0,l=0;for(;e<t.length-2;e+=3){var a=t[e],o=t[e+1],s=t[e+2],c=n[a>>2];a=n[(3&a)<<4|o>>4],o=n[(15&o)<<2|s>>6],s=n[63&s],r[l++]=c+a+o+s}switch(c=0,s=i,t.length-e){case 2:s=n[(15&(c=t[e+1]))<<2]||i;case 1:t=t[e],r[l]=n[t>>2]+n[(3&t)<<4|c>>4]+s+i}t=r.join(``)}e=e.h=t}return e}return e instanceof l3?e=e.size===0?void 0:e.da(b3):void 0}return e}function S3(e){return y3(e=e.B,0|e[V],x3)}function C3(e,t){return w3(e,t[0],t[1])}function w3(e,t,n,r=0){if(e==null){var i=32;n?(e=[n],i|=128):e=[],t&&(i=-0xffc001&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error(`narr`);if(i=0|e[V],C0&&1&i)throw Error(`rfarr`);if(2048&i&&!(2&i)&&function(){if(C0)throw Error(`carr`);yv(iy,5)}(),256&i)throw Error(`farr`);if(64&i)return(i|r)!==i&&uy(e,i|r),e;if(n&&(i|=128,n!==e[0]))throw Error(`mid`);e:{i|=64;var a=(n=e).length;if(a){var o=a-1;let e=n[o];if(typeof e==`object`&&e&&e.constructor===Object){if((o-=t=128&i?0:-1)>=1024)throw Error(`pvtlmt`);for(var s in e)(a=+s)<o&&(n[a+t]=e[s],delete e[s]);i=-0xffc001&i|(1023&o)<<14;break e}}if(t){if((s=Math.max(t,a-(128&i?0:-1)))>1024)throw Error(`spvt`);i=-0xffc001&i|(1023&s)<<14}}}return uy(e,64|i|r),e}function T3(e,t){if(typeof e!=`object`)return e;if(Array.isArray(e)){var n=0|e[V];return e.length===0&&1&n?void 0:E3(e,n,t)}if(hy(e))return t6(e);if(e instanceof l3){if(2&(t=e.N))return e;if(!e.size)return;if(n=dy(e.da()),e.P)for(e=0;e<n.length;e++){let r=n[e],i=r[1];i=typeof i!=`object`||!i?void 0:hy(i)?t6(i):Array.isArray(i)?E3(i,0|i[V],!!(32&t)):void 0,r[1]=i}return n}return e instanceof pv?e:void 0}function E3(e,t,n){return 2&t||(!n||4096&t||16&t?e=r6(e,t,!1,n&&!(16&t)):(ly(e,34),4&t&&Object.freeze(e))),e}function e6(e,t,n){return e=new e.constructor(t),n&&(e.j=_y),e.o=_y,e}function t6(e){var t=e.B,n=0|t[V];return gy(e,n)?e:c6(e,t,n)?e6(e,t):r6(t,n)}function n6(e){var t=e.B,n=0|t[V];return c6(e,t,n)?e6(e,t,!0):new e.constructor(r6(t,n,!1))}function r6(e,t,n,r){return r??=!!(34&t),e=y3(e,t,T3,r),r=32,n&&(r|=2),uy(e,t=0xffe0c1&t|r),e}function i6(e){var t=e.B,n=0|t[V];return gy(e,n)?c6(e,t,n)?e6(e,t,!0):new e.constructor(r6(t,n,!1)):e}function a6(e){if(e.j!==_y)return!1;var t=e.B;return ly(t=r6(t,0|t[V]),2048),e.B=t,e.j=void 0,e.o=void 0,!0}function o6(e){if(!a6(e)&&gy(e,0|e.B[V]))throw Error()}function s6(e,t){t===void 0&&(t=0|e[V]),32&t&&!(4096&t)&&uy(e,4096|t)}function c6(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(uy(t,2|n),e.j=_y,!0)}var l6=t2(0),u6={};function d6(e,t,n,r){if((t=f6(e.B,t,void 0,r))!==null||n&&e.o!==_y)return t}function f6(e,t,n,r){if(t===-1)return null;var i=t+(n?0:-1),a=e.length-1;if(!(a<1+(n?0:-1))){if(i>=a){var o=e[a];if(typeof o==`object`&&o&&o.constructor===Object){n=o[t];var s=!0}else{if(i!==a)return;n=o}}else n=e[i];if(r&&n!=null){if((r=r(n))==null)return r;if(!Object.is(r,n))return s?o[t]=r:e[i]=r,r}return n}}function H(e,t,n,r){o6(e);var i=e.B;return p6(i,0|i[V],t,n,r),e}function p6(e,t,n,r,i){var a=n+(i?0:-1),o=e.length-1;if(o>=1+(i?0:-1)&&a>=o){let i=e[o];if(typeof i==`object`&&i&&i.constructor===Object)return i[n]=r,t}return a<=o?e[a]=r:r!==void 0&&(n>=(o=(t??=0|e[V])>>14&1023||536870912)?r!=null&&(e[o+(i?0:-1)]={[n]:r}):e[a]=r),t}function m6(e,t){return hy(e=f6(e.B,t))||Array.isArray(e)}function h6(e,t,n){return m6(e,t=w6(e,n)===t?t:-1)}function g6(e,t,n,r,i){var a=e.B,o=0|a[V];r=r&&r!==4?r!==1&&(e?gy(e,o):2&o)?1:r:4,i=!!i||r===3,r===2&&a6(e)&&(o=0|(a=e.B)[V]);var s=(e=v6(a,t))===Cv?7:0|e[V],c=py(s,o),l=!(4&c);if(l){let t=0,r=0;for(;t<e.length;t++){let i=n(e[t]);i!=null&&(e[r++]=i)}r<t&&(e.length=r),n=-513&c|4,c=n&=-1025,c&=-4097}return c!==s&&(uy(e,c),2&c&&Object.freeze(e)),_6(e,c,a,o,t,r,l,i)}function _6(e,t,n,r,i,a,o,s){var c=t,l=y6(t);return l&&a===2&&(e=x2(e),c=0,t=cb(t,r),r=p6(n,r,i,e),l=!1),l||(a===1||a===4&&(2&t||!(16&t)&&32&r)?((t|=!e.length||o&&!(4096&t)||32&r&&!(4096&t||16&t)?2:256)!==c&&uy(e,t),Object.freeze(e)):(s||(t|=16),t!==c&&uy(e,t))),2&t||!(4096&t||16&t)||s6(n,r),e}function v6(e,t,n){return e=f6(e,t,n),Array.isArray(e)?e:Cv}function y6(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function b6(e){return vy(e,!0)}function x6(e){e=x2(e);for(let t=0;t<e.length;t++){let n=e[t]=x2(e[t]);Array.isArray(n[1])&&(n[1]=dy(n[1]))}return fy(e)}function S6(e,t,n,r){o6(e),p6(e=e.B,0|e[V],t,(r===`0`?Number(n)===0:n===r)?void 0:n)}function C6(e,t,n){if(2&t)throw Error();var r=Sy(t),i=v6(e,n,r),a=i===Cv?7:0|i[V],o=py(a,t);return(2&o||y6(o)||16&o)&&(o===a||y6(o)||uy(i,o),i=x2(i),a=0,o=cb(o,t),p6(e,t,n,i,r)),(o&=-1549)!==a&&uy(i,o),i}function w6(e,t){return eb(T6(e=e.B),e,void 0,t)}function T6(e){if(xv)return e[Ev]??(e[Ev]=new Map);if(Ev in e)return e[Ev];var t=new Map;return Object.defineProperty(e,Ev,{value:t}),t}function E6(e,t,n,r,i){var a=T6(e),o=eb(a,e,t,n,i);return o!==r&&(o&&(t=p6(e,t,o,void 0,i)),a.set(n,r)),t}function eb(e,t,n,r,i){var a=e.get(r);if(a!=null)return a;a=0;for(let e=0;e<r.length;e++){let o=r[e];f6(t,o,i)!=null&&(a!==0&&(n=p6(t,n,a,void 0,i)),a=o)}return e.set(r,a),a}function tb(e,t,n){var r=0|e[V],i=Sy(r),a=f6(e,n,i);if(hy(a)){if(!gy(a))return a6(a),a.B;var o=a.B}else Array.isArray(a)&&(o=a,2&r&&dy(o));if(o){let e=0|o[V];2&e&&(o=r6(o,e))}return(o=C3(o,t))!==a&&p6(e,r,n,o,i),o}function nb(e,t,n,r){var i=e.B,a=0|i[V];if((t=function(e,t,n,r,i){var a=!1;if((r=function(e,t,n,r){return f6(e,t,n,r)}(e,r,i,e=>{var r=e3(e,n,!1,t);return a=r!==e&&r!=null,r}))!=null)return a&&!gy(r)&&s6(e,t),r}(i,a,t,n,r))==null)return t;if(!gy(e,a=0|i[V])){let o=i6(t);o!==t&&(a6(e)&&(a=0|(i=e.B)[V]),s6(i,a=p6(i,a,n,t=o,r)))}return t}function rb(e,t,n,r,i,a,o,s){a=a&&a!==4?a!==1&&(e?gy(e,n):2&n)?1:a:4,o=!!o||a===3;var c=!!s&&!(e?gy(e,n):2&n);(a===2||c)&&e&&a6(e)&&(n=0|(t=e.B)[V]);var l=(e=v6(t,i))===Cv?7:0|e[V],u=py(l,n);if(s=!(4&u)){var d=e,f=n;let t=!!(2&u);t&&(f|=2);let i=!t,a=!0,o=0,s=0;for(;o<d.length;o++){let e=e3(d[o],r,!1,f);if(e instanceof r){if(!t){let t=gy(e);i&&=!t,a&&=t}d[s++]=e}}s<o&&(d.length=s),u|=4,u=a?-4097&u:4096|u,u=i?8|u:-9&u}if(u!==l&&(uy(e,u),2&u&&Object.freeze(e)),c&&!(8&u||!e.length&&(a===1||a===4&&(2&u||!(16&u)&&32&n)))){for(y6(u)&&(e=x2(e),u=cb(u,n),n=p6(t,n,i,e)),r=e,c=u,l=0;l<r.length;l++)(d=r[l])!==(u=i6(d))&&(r[l]=u);c|=8,uy(e,u=c=r.length?4096|c:-4097&c)}return _6(e,u,t,n,i,a,s,o)}function ib(e,t,n){var r=e.B;return rb(e,r,0|r[V],t,n,void 0,!1,!0)}function ab(e){return e??=void 0}function U(e,t,n,r,i){return H(e,n,r=ab(r),i),r&&!gy(r)&&s6(e.B),e}function ob(e,t,n,r){e:{var i=r=ab(r);o6(e);let a=e.B,o=0|a[V];if(i==null){let e=T6(a);if(eb(e,a,o,n)!==t)break e;e.set(n,0)}else o=E6(a,o,n,t);p6(a,o,t,i)}return r&&!gy(r)&&s6(e.B),e}function sb(e,t,n){o6(e);var r=e.B,i=0|r[V];if(n==null)p6(r,i,t);else{var a=n===Cv?7:0|n[V],o=a,s=y6(a),c=s||Object.isFrozen(n),l=!0,u=!0;for(let e=0;e<n.length;e++){var d=n[e];s||(d=gy(d),l&&=!d,u&&=d)}s||(a=l?13:5,a=u?-4097&a:4096|a),c&&a===o||(n=x2(n),o=0,a=cb(a,i)),a!==o&&uy(n,a),i=p6(r,i,t,n),2&a||!(4096&a||16&a)||s6(r,i)}return e}function cb(e,t){return-273&(2&t?2|e:-3&e)}function lb(e,t,n,r){o6(e);var i=e.B;e=rb(e,i,0|i[V],n,t,2,!0),r??=new n,e.push(r),t=n=e===Cv?7:0|e[V],(r=gy(r))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&uy(e,n),r||s6(i)}function ub(e,t,n){return c4(d6(e,t,n))}function db(e,t){return d6(e,t,void 0,r4)??0}function fb(e,t,n,r){return nb(e,t,n=w6(e,r)===n?n:-1,void 0)}function pb(e,t,n){if(n!=null){if(typeof n!=`number`||!E2(n))throw vv(`int32`);n|=0}H(e,t,n)}function mb(e,t,n){return H(e,t,n==null?n:function(e){if(n??=1024,!o4(e))throw vv(`uint64`);var t=typeof e;switch(n){case 512:switch(t){case`string`:return b4(e);case`bigint`:return String(w2(64,e));default:return _4(e)}case 1024:switch(t){case`string`:var n=e4(Number(e));return T2(n)&&n>=0?e=t2(n):((n=e.indexOf(`.`))!==-1&&(e=e.substring(0,n)),e=bv()?t2(w2(64,BigInt(e))):t2(f4(e)?e:y2(e,g2))),e;case`bigint`:return t2(w2(64,e));default:return t2(e>=0&&T2(e)?e:_4(e))}case 0:switch(t){case`string`:return b4(e);case`bigint`:return t2(w2(64,e));default:return h4(e)}default:return S2(n)}}(n))}function W(e,t,n){H(e,t,n==null?n:n4(n))}function hb(e,t,n){S6(e,t,T4(n),``)}function gb(e,t,n){{o6(e);let o=e.B,s=0|o[V];if(n==null)p6(o,s,t);else{var r=e=n===Cv?7:0|n[V],i=y6(e),a=i||Object.isFrozen(n);for(i||(e=0),a||=(n=x2(n),r=0,e=cb(e,s),!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,i=0;i<n.length;i++){let t=n[i],o=w4(t);Object.is(t,o)||(a&&=(n=x2(n),r=0,e=cb(e,s),!1),n[i]=o)}e!==r&&(a&&(n=x2(n),e=cb(e,s)),uy(n,e)),p6(o,s,t,n)}}}function _b(e,t,n){o6(e),g6(e,t,E4,2,!0).push(w4(n))}var vb=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.h=t}};function yb(e,t){if(typeof e==`string`)return new vb(cv(e),t);if(Array.isArray(e))return new vb(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new vb(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new vb(e,!1);if(e.constructor===pv)return t=dv(e)||new Uint8Array,new vb(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new vb(e,!1);throw Error()}function bb(e,t){var n=0,r=0,i=0,a=e.j,o=e.h;do{var s=a[o++];n|=(127&s)<<i,i+=7}while(i<32&&128&s);if(i>32)for(r|=(127&s)>>4,i=3;i<32&&128&s;i+=7)r|=(127&(s=a[o++]))<<i;if(n8(e,o),!(128&s))return t(n>>>0,r>>>0);throw Error()}function xb(e){for(var t=0,n=e.h,r=n+10,i=e.j;n<r;){let r=i[n++];if(t|=r,!(128&r))return n8(e,n),!!(127&t)}throw Error()}function Sb(e){return Cb(e,!1)}function Cb(e,t){var n=e.j,r=e.h,i=n[r++],a=127&i;if(128&i&&(a|=(127&(i=n[r++]))<<7,128&i&&(a|=(127&(i=n[r++]))<<14,128&i&&(a|=(127&(i=n[r++]))<<21,128&i)))){if(a|=(i=n[r++])<<28,t){if(240&i)throw Error()}else if(128&i&&128&n[r++]&&128&n[r++]&&128&n[r++]&&128&n[r++]&&128&n[r++])throw Error()}return n8(e,r),a}function wb(e){return Sb(e)>>>0}function Tb(e){return bb(e,h2)}function Eb(e){var t=e.j,n=e.h,r=t[n+0],i=t[n+1],a=t[n+2];return t=t[n+3],n8(e,e.h+4),(r|i<<8|a<<16|t<<24)>>>0}function e8(e){var t=Eb(e);e=2*(t>>31)+1;var n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?1401298464324817e-60*e*t:e*2**(n-150)*(t+8388608)}function t8(e){return Sb(e)}function n8(e,t){if(e.h=t,t>e.i)throw Error()}function r8(e,t){if(t<0)throw Error();var n=e.h;if((t=n+t)>e.i)throw Error();return e.h=t,n}function i8(e,t){if(t==0)return mv();var n=r8(e,t);return e.fa&&e.v?n=e.j.subarray(n,n+t):(e=e.j,n=n===(t=n+t)?new Uint8Array:l2?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?mv():new pv(n,uv)}var a8=class{constructor(e,t,n,r){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(e,t,n,r)}init(e,t,n,{fa:r=!1,oa:i=!1}={}){this.fa=r,this.oa=i,e&&(e=yb(e,this.oa),this.j=e.buffer,this.v=e.h,this.o=t||0,this.i=n===void 0?this.j.length:this.o+n,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},o8=[],s8=0;function c8(e,t,n,r){if(v8.length){let i=v8.pop();return i.C(r),i.h.init(e,t,n,r),i}return new _8(e,t,n,r)}function l8(e){e.h.clear(),e.i=-1,e.j=-1,v8.length<100&&v8.push(e)}function u8(e){var t=e.h;if(t.h==t.i)return!1;e.o=e.h.h;var n=w0?Cb(e.h,!0)>>>0:wb(e.h);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.i=t,e.j=n,!0}function d8(e){try{switch(e.j){case 0:e.j==0?xb(e.h):d8(e);break;case 1:var t=e.h;n8(t,t.h+8);break;case 2:if(e.j!=2)d8(e);else{var n=wb(e.h),r=e.h;n8(r,r.h+n)}break;case 5:var i=e.h;n8(i,i.h+4);break;case 3:f8();let a=e.i;try{for(;;){if(!u8(e))throw Error();if(e.j==4){if(e.i!=a)throw Error();break}d8(e)}}catch(e){throw e instanceof RangeError?SyntaxError():e}finally{s8>0&&s8--}break;default:throw Error()}}catch(e){throw e instanceof RangeError?SyntaxError():e}}function f8(){if(s8>=100)throw SyntaxError();s8++}function p8(e,t,n){var r=e.h.i,i=wb(e.h),a=(i=e.h.h+i)-r;if(a<=0&&(e.h.i=i,n(t,e,void 0,void 0,void 0),a=i-e.h.h),a)throw Error();return e.h.h=i,e.h.i=r,t}function m8(e){var t=wb(e.h),n=r8(e=e.h,t);if(e=e.j,b0){var r,i=e;(r=_0)||(r=_0=new TextDecoder(`utf-8`,{fatal:!0})),t=n+t,i=n===0&&t===i.length?i:i.subarray(n,t);try{var a=r.decode(i)}catch(e){if(y0===void 0){try{r.decode(new Uint8Array([128]))}catch{}try{r.decode(new Uint8Array([97])),y0=!0}catch{y0=!1}}throw!y0&&(_0=void 0),e}}else{t=(a=n)+t,n=[];let s,c=null;for(;a<t;){var o=e[a++];o<128?n.push(o):o<224?a>=t?h0():(s=e[a++],o<194||(192&s)!=128?(a--,h0()):n.push((31&o)<<6|63&s)):o<240?a>=t-1?h0():(s=e[a++],(192&s)!=128||o===224&&s<160||o===237&&s>=160||(192&(r=e[a++]))!=128?(a--,h0()):n.push((15&o)<<12|(63&s)<<6|63&r)):o<=244?a>=t-2?h0():(s=e[a++],(192&s)!=128||s-144+(o<<28)>>30||(192&(r=e[a++]))!=128||(192&(i=e[a++]))!=128?(a--,h0()):(o=(7&o)<<18|(63&s)<<12|(63&r)<<6|63&i,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):h0(),n.length>=8192&&(c=g0(c,n),n.length=0)}a=g0(c,n)}return a}function h8(e){var t=wb(e.h);return i8(e.h,t)}function g8(e,t,n){var r=wb(e.h);for(r=e.h.h+r;e.h.h<r;)n.push(t(e.h))}var _8=class{constructor(e,t,n,r){if(o8.length){let i=o8.pop();i.init(e,t,n,r),e=i}else e=new a8(e,t,n,r);this.h=e,this.o=this.h.h,this.j=this.i=-1,this.C(r)}C({ua:e=!1}={}){this.ua=e}},v8=[];function y8(e,t){return new C8(e,t)}function b8(e,t){return new ox(e,t)}function x8(e){return new C8(0|e,Math.floor(e/4294967296))}var S8,C8=class{constructor(e,t){this.j=e>>>0,this.h=t>>>0}};function w8(e){return new ox(0|e,Math.floor(e/4294967296))}var T8,E8,ex,tx,nx,rx,ix,ax,ox=class{constructor(e,t){this.j=e>>>0,this.h=t>>>0}};function sx(e,t,n){return typeof BigInt64Array<`u`?(ix||(ix=new BigInt64Array(1),ax=new Uint32Array(ix.buffer),ix[0]=BigInt(1),rx=ax[0]===1),ix[0]=e,new t(ax[e=+!rx],ax[1-e])):(nx||=(E8=BigInt(-(2**53-1)),ex=BigInt(2**53-1),tx=BigInt(0xffffffff),BigInt(32)),e>=E8&&e<=ex?n(Number(e)):(e=BigInt.asUintN(64,e),new t(Number(e&tx),Number(e>>nx))))}function cx(e,t,n){for(;n>0||t>127;)e.h.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.h.push(t)}function lx(e,t){e.h.push(t>>>0&255),e.h.push(t>>>8&255),e.h.push(t>>>16&255),e.h.push(t>>>24&255)}function ux(e,t){for(;t>127;)e.h.push(127&t|128),t>>>=7;e.h.push(t)}function dx(e,t){if(t>=0)ux(e,t);else{for(let n=0;n<9;n++)e.h.push(127&t|128),t>>=7;e.h.push(1)}}var fx=class{constructor(){this.h=[]}length(){return this.h.length}end(){var e=this.h;return this.h=[],e}};function px(e,t){cx(this,e,t)}function mx(e,t){var n=t>>31;cx(this,(e<<1^n)>>>0,t=((t<<1|e>>>31)^n)>>>0)}function hx(e,t){t.length!==0&&(e.i.push(t),e.j+=t.length)}function gx(e,t,n){ux(e.h,8*t+n)}function _x(e,t){return gx(e,t,2),t=e.h.end(),hx(e,t),t.push(e.j),t}function vx(e,t){var n=t.pop();for(n=e.j+e.h.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.j++;t.push(n),e.j++}function yx(e,t,n){if(n!=null)switch(gx(e,t,0),typeof n){case`number`:u2(n,px,e.h);break;case`bigint`:t=sx(n,ox,w8),cx(e.h,t.j,t.h);break;default:t=n?/^-?\d+$/.test(n)?y2(n,b8):null:T8||=new ox(0,0),cx(e.h,t.j,t.h)}}function bx(e,t,n){gx(e,t,2),ux(e.h,n.length),hx(e,e.h.end()),hx(e,n)}function xx(e,t,n,r){n!=null&&(t=_x(e,t),r(n,e),vx(e,t))}var Sx=class{constructor(){this.i=[],this.j=0,this.h=new fx}};function Cx(){var e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var wx=Cx(),Tx=Cx(),Ex=Cx(),e5=Cx(),t5=Cx(),n5=Cx(),r5=Cx(),i5=Cx(),a5=Cx(),o5=Cx(),s5=Cx(),c5=Cx();function l5(e,t,n){var r=e.B;ey&&ey in r&&(r=r[ey])&&delete r[t.h],r=Sy(0|e.B[V]),t.j?t.o(e,t.j,t.h,n,r):t.o(e,t.h,n,r)}var G=class{constructor(e,t){this.B=w3(e,t,void 0,2048)}toJSON(){return S3(this)}v(){var e=tE,t=this.B,n=e.h,r=ey;return xv&&r&&t[r]?.[n]!=null&&yv(ty,3),t=Sy(0|this.B[V]),e.j?e.i(this,e.j,e.h,t):e.i(this,e.h,e.defaultValue,t)}};G.prototype[ay]=my,G.prototype.toString=function(){return this.B.toString()};var u5=class{constructor(e,t,n){this.h=e,this.j=t,e=wx,this.i=!!e&&n===e}};function d5(e,t){return new u5(e,t,wx)}function f5(e,t,n,r,i){xx(e,n,w5(t,r),i)}var p5,m5,h5=d5(function(e,t,n,r,i){return e.j===2&&(p8(e,tb(t,r,n),i),!0)},f5),g5=d5(function(e,t,n,r,i){return e.j===2&&(p8(e,tb(t,r,n),i),!0)},f5),_5=Symbol(),v5=Symbol(),y5=Symbol(),b5=Symbol(),x5=Symbol();function S5(e,t,n,r){var i=r[e];if(i)return i;(i={}).Ca=r,i.ba=function(e){switch(typeof e){case`boolean`:return h3||=[0,void 0,!0];case`number`:return e>0?void 0:e===0?g3||=[0,void 0]:[-e,void 0];case`string`:return[0,e];case`object`:return e}}(r[0]);var a=r[1],o=1;a&&a.constructor===Object&&(i.extensions=a,typeof(a=r[++o])==`function`&&a.length>0&&(i.va=!0,p5??=a,m5??=r[o+1],a=r[o+=2]));for(var s={};a&&Array.isArray(a)&&a.length&&typeof a[0]==`number`&&a[0]>0;){for(var c=0;c<a.length;c++)s[a[c]]=a;a=r[++o]}for(c=1;a!==void 0;){let e;typeof a==`number`&&(c+=a,a=r[++o]);var l=void 0;if(a instanceof u5?e=a:(e=h5,o--),e?.i){a=r[++o],l=r;var u=o;typeof a==`function`&&(a=a(),l[u]=a),l=a}for(u=c+1,typeof(a=r[++o])==`number`&&a<0&&(u-=a,a=r[++o]);c<u;c++){let r=s[c];l?n(i,c,e,l,r):t(i,c,e,r)}}return r[e]=i}function C5(e){return Array.isArray(e)?e[0]instanceof u5?e:[g5,e]:[e,void 0]}function w5(e,t){return e instanceof G?e.B:Array.isArray(e)?C3(e,t):void 0}function T5(e,t,n,r){var i=n.h;e[t]=r?(e,t,n)=>i(e,t,n,r):i}function E5(e,t,n,r,i){var a,o,s=n.h;e[t]=(e,t,n)=>s(e,t,n,o||=S5(v5,T5,E5,r).ba,a||=e7(r),i)}function e7(e){var t=e[y5];if(t!=null)return t;var n=S5(v5,T5,E5,e);return t=n.va?(e,t)=>p5(e,t,n):(e,t)=>{e:{f8();try{for(;u8(t)&&t.j!=4;){let c=t.i,l=n[c];if(l==null){let e=n.extensions;if(e){let t=e[c];if(t){let e=n7(t);e!=null&&(l=n[c]=e)}}}if(l==null||!l(t,e,c)){var r=t;let n=r.o;if(d8(r),r.ua)var i=void 0;else{let e=r.h.h-n;r.h.h=n,i=i8(r.h,e)}r=void 0;var a=e,o=c,s=i;s&&((r=a[ey]??(a[ey]=new _3))[o]??(r[o]=[])).push(s)}}let l=p3(e);l&&(l.h=n.Ca[x5]);var c=!0;break e}catch(e){throw e instanceof RangeError?SyntaxError():e}finally{s8>0&&s8--}}return c},e[y5]=t,e[x5]=t7.bind(e),t}function t7(e,t,n,r){var i=this[v5],a=this[y5],o=C3(void 0,i.ba),s=p3(e);if(s){var c=!1,l=i.extensions;if(l){if(i=(t,n,i)=>{if(i.length!==0){if(l[n])for(let e of i){t=c8(e);try{c=!0,a(o,t)}finally{l8(t)}}else r?.(e,n,i)}},t==null)m3(s,i);else if(s!=null){let e=s[t];e&&i(s,t,e)}if(c){let r=0|e[V];if(2&r&&2048&r&&!n?.Qa)throw Error();let i=Sy(r),a=(t,a)=>{if(f6(e,t,i)!=null){if(n?.Pa===1)return;throw Error()}a!=null&&(r=p6(e,r,t,a,i)),delete s[t]};t==null?by(o,0|o[V],(e,t)=>{a(e,t)}):a(t,f6(o,t,i))}}}}function n7(e){var t=(e=C5(e))[0].h;if(e=e[1]){let n=e7(e),r=S5(v5,T5,E5,e).ba;return(e,i,a)=>t(e,i,a,r,n)}return t}function r7(e,t,n){e[t]=n.j}function i7(e,t,n,r){var i,a,o=n.j;e[t]=(e,t,n)=>o(e,t,n,a||=S5(_5,r7,i7,r).ba,i||=a7(r))}function a7(e){var t=e[b5];if(!t){let n=S5(_5,r7,i7,e);t=(e,t)=>o7(e,t,n),e[b5]=t}return t}function o7(e,t,n){by(e,0|e[V],(e,r)=>{if(r!=null){var i=function(e,t){var n=e[t];if(n)return n;if((n=e.extensions)&&(n=n[t])){var r=(n=C5(n))[0].j;if(n=n[1]){let t=a7(n),i=S5(_5,r7,i7,n).ba;n=e.va?m5(i,t):(e,n,a)=>r(e,n,a,i,t)}else n=r;return e[t]=n}}(n,e);i?i(t,r,e):e<500||yv(ry,3)}}),(e=p3(e))&&m3(e,(e,n,r)=>{for(hx(t,t.h.end()),e=0;e<r.length;e++)hx(t,dv(r[e])||new Uint8Array)})}var s7=t2(0);function c7(e,t,n){if(Array.isArray(t)){var r=0|t[V];if(4&r)return t;for(var i=0,a=0;i<t.length;i++){let n=e(t[i]);n!=null&&(t[a++]=n)}return a<i&&(t.length=a),e=1|r,n&&(e=-1537&e|4),e!==r&&uy(t,e),n&&2&e&&Object.freeze(t),t}}var l7=(e,t)=>{var n=new Sx;o7(e.B,n,S5(_5,r7,i7,t)),hx(n,n.h.end()),e=new Uint8Array(n.j);var r=(t=n.i).length,i=0;for(let n=0;n<r;n++){let r=t[n];e.set(r,i),i+=r.length}return n.i=[e],e};function u7(e,t,n){return new u5(e,t,n)}function d7(e,t,n){return new u5(e,t,n)}function f7(e,t,n){p6(e,0|e[V],t,n,Sy(0|e[V]))}var p7=d5(function(e,t,n,r,i){if(e.j!==2)return!1;if(e=x2(e=p8(e,C3([void 0,void 0],r),i)),i=Sy(r=0|t[V]),2&r)throw Error();var a=f6(t,n,i);if(a instanceof l3)2&a.N?((a=a.da()).push(e),p6(t,r,n,a,i)):a.Ka(e);else if(Array.isArray(a)){var o=0|a[V];8192&o||uy(a,o|=8192),2&o&&p6(t,r,n,a=x6(a),i),a.push(e)}else p6(t,r,n,fy([e]),i);return!0},function(e,t,n,r,i){if(t instanceof l3)t.forEach((t,a)=>{xx(e,n,C3([a,t],r),i)});else if(Array.isArray(t)){for(let a=0;a<t.length;a++){let o=t[a];Array.isArray(o)&&xx(e,n,C3(o,r),i)}fy(t)}});function m7(e,t,n){(t=r4(t))!=null&&(gx(e,n,5),lx(e.h,d2(t)))}function h7(e,t,n){(t=S4(t))!=null&&yx(e,n,t)}function g7(e,t,n){(t=c4(t))!=null&&t!=null&&(gx(e,n,0),dx(e.h,t))}function _7(e,t,n){(t=t==null||typeof t==`boolean`?t:typeof t==`number`?!!t:void 0)!=null&&(gx(e,n,0),e.h.h.push(+!!t))}function v7(e,t,n){(t=E4(t))!=null&&bx(e,n,S0(t))}function y7(e,t,n,r,i){xx(e,n,w5(t,r),i)}function b7(e,t,n){(t=C4(t))!=null&&bx(e,n,yb(t,!0).buffer)}function x7(e,t,n){(t=l4(t))!=null&&t!=null&&(gx(e,n,0),ux(e.h,t))}function S7(e,t,n){(t=c4(t))!=null&&(t=parseInt(t,10),gx(e,n,0),dx(e.h,t))}function C7(e,t,n){return(e.j===5||e.j===2)&&(t=C6(t,0|t[V],n),e.j==2?g8(e,e8,t):t.push(e8(e.h)),!0)}function w7(e,t,n){return e.j===0&&(f7(t,n,Tb(e.h)),!0)}function T7(e,t,n){return(e.j===0||e.j===2)&&(t=C6(t,0|t[V],n),e.j==2?g8(e,Sb,t):t.push(Sb(e.h)),!0)}function E7(e,t,n){return e.j===2&&(f7(t,n,(e=h8(e))===mv()?void 0:e),!0)}var e9=u7(function(e,t,n){if(e.j!==1)return!1;var r=e.h;e=Eb(r);var i=Eb(r);r=2*(i>>31)+1;var a=i>>>20&2047;return e=4294967296*(0xfffff&i)+e,f7(t,n,a==2047?e?NaN:1/0*r:a==0?5e-324*r*e:r*2**(a-1075)*(e+0x10000000000000)),!0},function(e,t,n){(t=r4(t))!=null&&(gx(e,n,1),e=e.h,(n=c2||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),t=n.getUint32(0,!0),n=n.getUint32(4,!0),lx(e,t),lx(e,n))},o5),t9=u7(function(e,t,n){return e.j===5&&(f7(t,n,e8(e.h)),!0)},m7,a5),n9=d7(C7,function(e,t,n){if((t=c7(r4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(gx(r,i,5),lx(r.h,d2(a)))}},a5),r9=d7(C7,function(e,t,n){if((t=c7(r4,t,!0))!=null&&t.length)for(gx(e,n,2),ux(e.h,4*t.length),n=0;n<t.length;n++)lx(e.h,d2(t[n]))},a5),i9=u7(function(e,t,n){return e.j===5&&(f7(t,n,(e=e8(e.h))===0?void 0:e),!0)},m7,a5),a9=u7(function(e,t,n){return w7(e,t,n)},h7,n5),o9=u7(function(e,t,n){return w7(e,t,n)},h7,n5),s9=d7(function(e,t,n){return e.j!==0&&e.j!==2?e=!1:(t=C6(t,0|t[V],n),e.j==2?g8(e,Tb,t):t.push(Tb(e.h)),e=!0),e},function(e,t,n){if((t=c7(S4,t,!1))!=null)for(let r=0;r<t.length;r++)yx(e,n,t[r])},n5),c9=u7(function(e,t,n){return e.j===0?(f7(t,n,(e=Tb(e.h))===s7?void 0:e),t=!0):t=!1,t},h7,n5),l9=u7(function(e,t,n){return e.j===0?(f7(t,n,bb(e.h,p2)),e=!0):e=!1,e},function(e,t,n){if((t=function(e){if(e==null)return e;var t=typeof e;if(t===`bigint`)return t2(w2(64,e));if(o4(e)){if(t===`string`)return b4(e);if(t===`number`)return h4(e)}}(t))!=null&&t!=null)switch(gx(e,n,0),typeof t){case`number`:u2(t,px,e.h);break;case`bigint`:n=sx(t,C8,x8),cx(e.h,n.j,n.h);break;default:n=t?/^\d+$/.test(t)?y2(t,y8):null:S8||=new C8(0,0),cx(e.h,n.j,n.h)}},r5),u9=u7(function(e,t,n){return e.j===0&&(f7(t,n,Sb(e.h)),!0)},g7,e5),d9=d7(T7,function(e,t,n){if((t=c7(c4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(gx(r,i,0),dx(r.h,a))}},e5),f9=d7(T7,function(e,t,n){if((t=c7(c4,t,!0))!=null&&t.length){n=_x(e,n);for(let n=0;n<t.length;n++)dx(e.h,t[n]);vx(e,n)}},e5),p9=u7(function(e,t,n){return e.j===0&&(f7(t,n,(e=Sb(e.h))===0?void 0:e),!0)},g7,e5),K=u7(function(e,t,n){return e.j===0&&(f7(t,n,xb(e.h)),!0)},_7,Tx),m9=u7(function(e,t,n){return e.j===0&&(f7(t,n,!1===(e=xb(e.h))?void 0:e),!0)},_7,Tx),h9=d7(function(e,t,n){return e.j===2&&(e=m8(e),C6(t,0|t[V],n).push(e),!0)},function(e,t,n){if((t=c7(E4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&bx(r,i,S0(a))}},Ex),g9=u7(function(e,t,n){return e.j===2&&(f7(t,n,(e=m8(e))===``?void 0:e),!0)},v7,Ex),q=u7(function(e,t,n){return e.j===2&&(f7(t,n,m8(e)),!0)},v7,Ex),_9=function(e,t,n=wx){return new u5(e,t,n)}(function(e,t,n,r,i){return e.j===2&&(r=C3(void 0,r),C6(t,0|t[V],n).push(r),p8(e,r,i),!0)},function(e,t,n,r,i){if(Array.isArray(t)){for(let a=0;a<t.length;a++)y7(e,t[a],n,r,i);1&(e=0|t[V])||uy(t,1|e)}}),v9=d5(function(e,t,n,r,i,a){if(e.j!==2)return!1;var o=0|t[V];return E6(t,o,a,n,Sy(o)),p8(e,t=tb(t,r,n),i),!0},y7),y9=u7(function(e,t,n){return e.j===2&&(f7(t,n,h8(e)),!0)},b7,s5),b9=d7(function(e,t,n){return e.j===2&&(e=h8(e),C6(t,0|t[V],n).push(e),!0)},function(e,t,n){if((t=c7(C4,t,!1))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&bx(r,i,yb(a,!0).buffer)}},s5),x9=u7(function(e,t,n){return e.j===0&&(f7(t,n,wb(e.h)),!0)},x7,t5),S9=d7(function(e,t,n){return(e.j===0||e.j===2)&&(t=C6(t,0|t[V],n),e.j==2?g8(e,wb,t):t.push(wb(e.h)),!0)},function(e,t,n){if((t=c7(l4,t,!0))!=null)for(let o=0;o<t.length;o++){var r=e,i=n,a=t[o];a!=null&&(gx(r,i,0),ux(r.h,a))}},t5),C9=u7(function(e,t,n){return e.j===0&&(f7(t,n,(e=wb(e.h))===0?void 0:e),!0)},x7,t5),J=u7(function(e,t,n){return e.j===0&&(f7(t,n,Sb(e.h)),!0)},S7,c5),w9=u7(function(e,t,n){return e.j===0&&(f7(t,n,(e=Sb(e.h))===0?void 0:e),!0)},S7,c5),T9=u7(function(e,t,n){return e.j===0?(f7(t,n,function(e){return bb(e,(e,t)=>{var n=-(1&e);return h2(e=(e>>>1|t<<31)^n,t>>>1^n)})}(e.h)),e=!0):e=!1,e},function(e,t,n){if((t=S4(t))!=null&&t!=null)switch(gx(e,n,0),typeof t){case`number`:var r=t;n=r<0,r=((r=2*Math.abs(r))-(t=r>>>0))/4294967296>>>0,n&&(t==0?r==0?r=t=0xffffffff:(r--,t=0xffffffff):t--),cx(e.h,t,r);break;case`bigint`:n=t<<BigInt(1)^t>>BigInt(63),cx(e.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:y2(t,mx,e.h)}},i5),E9=class{constructor(e,t){this.h=e,this.j=t,this.i=nb,this.o=U,this.defaultValue=void 0}register(){E0(this)}};function eS(e,t){return new E9(e,t)}function tS(e,t){return(n,r)=>{e:{let a={oa:!0};r&&Object.assign(a,r),n=c8(n,void 0,void 0,a);try{let r=new e,a=r.B;e7(t)(a,n);var i=r;break e}catch(e){throw e instanceof RangeError?SyntaxError():e}finally{l8(n)}}return i}}function nS(e){return t=>l7(t,e)}function rS(e){return function(){return l7(this,e)}}var iS=[0,y9,b9,K,q],aS=[0,g9,[0,w9,[0,c9,p9],w9,-1,[0,J],w9,-1],u7(E7,b7,s5)],oS,sS=class extends G{constructor(e){super(e)}},cS=[0,g9,u7(E7,function(e,t,n){if(t!=null){if(t instanceof G){let r=t.Ra;r?(t=r(t))!=null&&bx(e,n,yb(t,!0).buffer):yv(ry,3);return}if(Array.isArray(t))return void yv(ry,3)}b7(e,t,n)},s5)],lS=[0,1,[0,12,u9,10,K],[0,7,[0,u9,-1]]],uS=globalThis.trustedTypes,dS=class{constructor(e){this.h=e}toString(){return this.h+``}};function fS(e){var t;return oS===void 0&&(oS=function(){var e=null;if(!uS)return e;try{let t=e=>e;e=uS.createPolicy(`goog#html`,{createHTML:t,createScript:t,createScriptURL:t})}catch{}return e}()),e=(t=oS)?t.createScriptURL(e):e,new dS(e)}function pS(e,...t){if(t.length===0)return fS(e[0]);var n=e[0];for(let r=0;r<t.length;r++)n+=encodeURIComponent(t[r])+e[r+1];return fS(n)}var mS=[0,u9,J,K,-1,f9,J,-1,K,-1],hS=[0,J,-1,K],gS=class extends G{constructor(e){super(e)}},_S=[0,K,q,K,J,-1,d7(function(e,t,n){return(e.j===0||e.j===2)&&(t=C6(t,0|t[V],n),e.j==2?g8(e,t8,t):t.push(Sb(e.h)),!0)},function(e,t,n){if((t=c7(c4,t,!0))!=null&&t.length){n=_x(e,n);for(let n=0;n<t.length;n++)dx(e.h,t[n]);vx(e,n)}},c5),q,-1,[0,K,-1],J,K,-1,hS],vS=class extends G{constructor(e){super(e)}},yS=class extends G{constructor(e){super(e)}},bS=class extends G{constructor(e){super(e)}h(){return m6(this,9)}},xS=[0,3,K,-1,2,[0,[2],u9,v9,[0,x9]],[0,J,K,J,K,J,4,[0,K,q,-1,K,u9,-1,K],J,K,-4,J,h9,K,h9,K,-1,u9,K,-3,[0,K,u9],[0,q,u9,-1],[0,K],[0,K,-1],[0,K,u9,-1]],[0,[3,4],q,-1,v9,[0,u9,J],v9,[0,J,-2]],[0],q,K],SS=[0,q,-2],CS=class extends G{constructor(e){super(e)}},wS=[0],TS=class extends G{constructor(e){super(e)}},ES=[0,u9,K,1,K,-4],eC=class extends G{constructor(e){super(e,2)}},tC={};tC[336783863]=[0,q,K,-1,u9,[0,[1,2,3,4,5,6,7,8,9],v9,wS,v9,_S,v9,SS,v9,ES,v9,mS,v9,[0,q,-2],v9,[0,q,J],v9,xS,v9,hS],[0,q],K,[0,[1,3],[2,4],v9,[0,f9],-1,v9,[0,h9],-1,_9,[0,q,-1]],q];var nC=[0,c9,-1,m9,-3,c9,f9,g9,p9,c9,-1,m9,p9,m9,-2,g9];function rC(e,t){_b(e,3,t)}function iC(e,t){_b(e,4,t)}var aC=class extends G{constructor(e){super(e,500)}C(e){return U(this,0,7,e)}},oC=[-1,{}],sC=[0,q,1,oC],cC=[0,q,h9,oC];function lC(e,t){lb(e,1,aC,t)}function uC(e,t){_b(e,10,t)}function dC(e,t){_b(e,15,t)}var fC=class extends G{constructor(e){super(e,500)}C(e){return U(this,0,1001,e)}},pC=[-500,_9,[-500,g9,-1,h9,-3,[-2,tC,K],_9,cS,p9,-1,sC,cC,_9,[0,g9,m9],g9,nC,p9,h9,987,h9],4,_9,[-500,q,-1,[-1,{}],998,q],_9,[-500,q,h9,-1,[-2,{},K],997,h9,-1],p9,_9,[-500,q,h9,oC,998,h9],h9,p9,sC,cC,_9,[0,g9,-1,oC],h9,-2,nC,g9,-1,m9,[0,m9,C9],978,oC,_9,cS];fC.prototype.h=rS(pC);var mC=tS(fC,pC),hC=class extends G{constructor(e){super(e)}},gC=class extends G{constructor(e){super(e)}h(){return ib(this,hC,1)}},_C=[0,_9,[0,u9,t9,q,-1]],vC=tS(gC,_C),yC=class extends G{constructor(e){super(e)}},bC=class extends G{constructor(e){super(e)}},xC=class extends G{constructor(e){super(e)}i(){return nb(this,yC,2)}h(){return ib(this,bC,5)}},SC=tS(class extends G{constructor(e){super(e)}},[0,h9,f9,r9,[0,J,[0,u9,-3],[0,t9,-3],[0,u9,-1,[0,_9,[0,u9,-2]]],_9,[0,t9,-1,q,t9]],q,-1,o9,_9,[0,u9,t9],h9,o9]),CC=class extends G{constructor(e){super(e)}},wC=tS(class extends G{constructor(e){super(e)}},[0,_9,[0,t9,-4]]),TC=class extends G{constructor(e){super(e)}},EC=tS(class extends G{constructor(e){super(e)}},[0,_9,[0,t9,-4]]),ew=class extends G{constructor(e){super(e)}},tw=[0,u9,-1,r9,J],nw=class extends G{constructor(e){super(e)}};nw.prototype.h=rS([0,t9,-4,o9]);var rw=class extends G{constructor(e){super(e)}},iw=tS(class extends G{constructor(e){super(e)}},[0,_9,[0,1,u9,q,_C],o9]),aw=class extends G{constructor(e){super(e)}},ow=class extends G{constructor(e){super(e)}h(){return d6(this,1,void 0,b6)??mv()}},sw=class extends G{constructor(e){super(e)}},cw=[1,2],lw=tS(class extends G{constructor(e){super(e)}},[0,_9,[0,cw,v9,[0,r9],v9,[0,y9],u9,q],o9]),uw=class extends G{constructor(e){super(e)}},dw=[0,q,u9,t9,h9,-1],fw=class extends G{constructor(e){super(e)}},pw=[0,K,-1],mw=class extends G{constructor(e){super(e)}h(){return h6(this,2,hw)}i(){return fb(this,bS,6,hw)}},hw=[1,2,3,4,5,6],gw=class extends G{constructor(e){super(e)}h(){return d6(this,1,void 0,b6)!=null}i(){return E4(d6(this,2))!=null}},_w=class extends G{constructor(e){super(e)}},vw=[0,y9,q,[0,u9,o9,-1],[0,l9,o9]],yw=[0,vw,K,[0,hw,v9,ES,v9,_S,v9,mS,v9,wS,v9,SS,v9,xS],J],bw=nS(yw),xw=class extends G{constructor(e){super(e)}},Sw=[0,yw,t9,-1,u9],Cw=eS(502141897,xw);tC[502141897]=Sw;var ww=tS(class extends G{constructor(e){super(e)}},[0,[0,J,-1,n9,S9],tw]),Tw=class extends G{constructor(e){super(e)}},Ew=class extends G{constructor(e){super(e)}},eT=[0,yw,t9,[0,yw],K],tT=eS(508968150,Ew);tC[508968150]=[0,yw,Sw,eT,t9,[0,[0,vw]]],tC[508968149]=eT;var nT=class extends G{constructor(e){super(e)}i(){return nb(this,uw,2)}h(){H(this,2)}},rT=[0,yw,dw];tC[478825465]=rT;var iT=class extends G{constructor(e){super(e)}},aT=class extends G{constructor(e){super(e)}},oT=class extends G{constructor(e){super(e)}},sT=class extends G{constructor(e){super(e)}},cT=class extends G{constructor(e){super(e)}},lT=[0,yw,[0,yw],rT,-1],uT=[0,yw,t9,u9],dT=[0,yw,t9],fT=[0,yw,uT,dT,t9],pT=eS(479097054,cT);tC[479097054]=[0,yw,fT,lT],tC[463370452]=lT,tC[464864288]=uT;var mT=eS(462713202,sT);tC[462713202]=fT,tC[474472470]=dT;var hT=class extends G{constructor(e){super(e)}},gT=class extends G{constructor(e){super(e)}},_T=class extends G{constructor(e){super(e)}},vT=class extends G{constructor(e){super(e)}},yT=[0,yw,t9,-1,u9],bT=[0,yw,t9,K];vT.prototype.h=rS([0,yw,dT,[0,yw],Sw,eT,yT,bT]);var xT=class extends G{constructor(e){super(e)}},ST=eS(456383383,xT);tC[456383383]=[0,yw,dw];var CT=class extends G{constructor(e){super(e)}},wT=eS(476348187,CT);tC[476348187]=[0,yw,pw];var TT=class extends G{constructor(e){super(e)}},ET=class extends G{constructor(e){super(e)}},eE=[0,J,-1],tE=eS(458105876,class extends G{constructor(e){super(e)}h(){var e=this.B,t=0|e[V],n=gy(this,t);return e=function(e,t,n,r){var i=ET;!r&&a6(e)&&(n=0|(t=e.B)[V]);var a=f6(t,2);if(e=!1,a==null){if(r)return f3();a=[]}else if(a.constructor===l3){if(!(2&a.N)||r)return a;a=a.da()}else Array.isArray(a)?e=!!(2&a[V]):a=[];if(r){if(!a.length)return f3();e||(e=!0,dy(a))}else e&&(e=!1,fy(a),a=x6(a));return!e&&32&n&&ly(a,32),n=p6(t,n,2,r=new l3(a,i,t3,void 0)),e||s6(t,n),r}(this,e,t,n),!n&&ET&&(e.Da=!0),e}});tC[458105876]=[0,eE,p7,[!0,o9,[0,q,-1,h9]],[0,f9,K,J],K];var nE=class extends G{constructor(e){super(e)}},rE=eS(458105758,nE);tC[458105758]=[0,yw,q,eE];var iE=class extends G{constructor(e){super(e)}},aE=class extends G{constructor(e){super(e)}},oE=class extends G{constructor(e){super(e)}},sE=nS([0,_9,[0,w9,_9,[0,i9,-1],m9]]),cE=class extends G{constructor(e){super(e)}},lE=eS(443442058,cE);tC[443442058]=[0,yw,q,u9,t9,h9,-1,K,t9],tC[514774813]=yT;var uE=class extends G{constructor(e){super(e)}},dE=eS(516587230,uE);function fE(e,t){return t=t?n6(t):new uw,e.displayNamesLocale===void 0?e.displayNamesLocale===void 0&&H(t,1):H(t,1,T4(e.displayNamesLocale)),e.maxResults===void 0?`maxResults`in e&&H(t,2):pb(t,2,e.maxResults),e.scoreThreshold===void 0?`scoreThreshold`in e&&H(t,3):W(t,3,e.scoreThreshold),e.categoryAllowlist===void 0?`categoryAllowlist`in e&&H(t,4):gb(t,4,e.categoryAllowlist),e.categoryDenylist===void 0?`categoryDenylist`in e&&H(t,5):gb(t,5,e.categoryDenylist),t}function pE(e){var t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function mE(e,t=-1,n=``){return{categories:e.map(e=>({index:ub(e,1)??0,score:db(e,2)??0,categoryName:E4(d6(e,3))??``,displayName:E4(d6(e,4))??``})),headIndex:t,headName:n}}function hE(e){var t=g6(e,3,r4),n=g6(e,2,c4),r=g6(e,1,E4),i=g6(e,9,E4),a={categories:[],keypoints:[]};for(let e=0;e<t.length;e++)a.categories.push({score:t[e],index:n[e]??-1,categoryName:r[e]??``,displayName:i[e]??``});if((t=nb(e,xC,4)?.i())&&(a.boundingBox={originX:ub(t,1,u6)??0,originY:ub(t,2,u6)??0,width:ub(t,3,u6)??0,height:ub(t,4,u6)??0,angle:0}),nb(e,xC,4)?.h().length)for(let t of nb(e,xC,4).h())a.keypoints.push({x:d6(t,1,u6,r4)??0,y:d6(t,2,u6,r4)??0,score:d6(t,4,u6,r4)??0,label:E4(d6(t,3,u6))??``});return a}function gE(e){var t=[];for(let n of ib(e,TC,1))e={x:db(n,1)??0,y:db(n,2)??0,z:db(n,3)??0,visibility:db(n,4)??0},d6(n,5,void 0,r4)!=null&&(e.presence=db(n,5)??0),t.push(e);return t}function _E(e){var t=[];for(let n of ib(e,CC,1))e={x:db(n,1)??0,y:db(n,2)??0,z:db(n,3)??0,visibility:db(n,4)??0},d6(n,5,void 0,r4)!=null&&(e.presence=db(n,5)??0),t.push(e);return t}function vE(e){return Array.from(e,e=>e>127?e-256:e)}function yE(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);var n=0,r=0,i=0;for(let a=0;a<e.length;a++)n+=e[a]*t[a],r+=e[a]*e[a],i+=t[a]*t[a];if(r<=0||i<=0)throw Error(`Cannot compute cosine similarity on embedding with 0 norm.`);return n/Math.sqrt(r*i)}function bE(e){!e.h&&e.j.length>0&&(e.h=!0,e.j.shift()())}tC[516587230]=[0,yw,yT,bT,t9],tC[518928384]=bT;var xE=class{constructor(){this.h=!1,this.j=[]}};function SE(e,t,n){n=`wasm${n?`_module`:``}_internal`;var r=`https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0`.replace(`{task}`,e),i=t==null;return t=i?r:t,Promise.resolve({wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`,...i?{crossOriginStorage:`*`}:{}})}function CE(e,t=!1){return SE(`vision`,e,t)}var wE=class{};async function TE(e,t,n){if(t!==void 0)e={O:e,value:t};else{if(typeof e==`object`&&e&&`wasmLoaderPath`in e&&`wasmBinaryPath`in e)throw Error(`Missing required argument after WasmFileset.`);e={value:e}}var{O:r,value:i}=e;return{O:r??await n(),value:i}}function EE(e){return H(new eD,1,s4(e))}wE.forMaskTracker=function(e,t=!1){return SE(`mask_tracker`,e??pS``,t)},wE.forVisionTasks=CE,wE.forTextTasks=function(e,t=!1){return SE(`text`,e,t)},wE.forRetrievalTasks=function(e,t=!1){return SE(`retrieval`,e,t)},wE.forDecisionTasks=function(e,t=!1){return SE(`decision`,e,t)},wE.forAudioTasks=function(e,t=!1){return SE(`audio`,e,t)};var eD=class extends G{constructor(e){super(e)}},tD=class extends G{constructor(e){super(e)}},nD=[0,J,2,l9,-2,o9,_9,[0,J,o9]],rD=class extends G{constructor(e){super(e)}},iD=class extends G{constructor(e){super(e)}};function aD(e,t){return H(e,1,s4(t))}function oD(e,t){return H(e,2,s4(t))}var sD=class extends G{constructor(e){super(e)}},cD=[3,4,5,6,7],lD=class extends G{constructor(e){super(e)}},uD=class extends G{constructor(e){super(e)}};uD.prototype.h=rS([0,[0,J,q,-3,J],[0,cD,J,-1,v9,[0,J,q,l9],v9,nD,v9,[0,1,nD],v9,[0,J],v9,[0,J,q,l9]]]);var dD=class{constructor(){this.h=typeof AbortController<`u`}async send(e,t,n){var r,i=!!e.keepalive&&((r=e.body)?typeof r==`string`?new TextEncoder().encode(r).length:r.byteLength:0)<=61440,a=this.h&&!i?new AbortController:void 0,o=a&&e.na>0?setTimeout(()=>{a.abort()},e.na):void 0;try{let r=await fetch(e.url,{method:e.Ja,headers:{...e.Ia},...e.body&&{body:e.body},...e.withCredentials&&{credentials:`include`},...i&&{keepalive:!0},signal:e.na&&a?a.signal:null});r.ok?t?.(await r.text()):n?.(r.status)}catch(e){e?.name===`AbortError`?n?.(408):n?.(0)}finally{clearTimeout(o)}}},fD=class extends G{constructor(e){super(e,38)}},pD=[-4,{},lS,J,aS],mD=[0,q,J,1,q,-1,J,1,J,1,o9],hD=[0,J,q,-2],gD=[0,q,J],_D=[0,q,J],vD=[0,K,-3],yD=[0,J,q,-1,o9,u9,-1,q,-5,_9,[0,q,-4],-1,K,[0,K,-3],J],bD=class extends G{constructor(e){super(e,19)}},xD=nS([-19,{},[0,J,1,[0,q,-6,o9,u9,q,-1,o9],1,[0,q,1,q,-5],q,-1,[0,J,q,-8],[0,q,-3],[0,q,J,q,-2],[0,q,-1,J,q,-1,J,q,-1,[0,_9,[0,q,-1],K,q,-5],[0,J,K,u9,-2]],o9,[0,q,-3,o9,u9,q,-1],[0,J,q,-1],[0,q,-9],[0,q,-6,J,q,1,q,K,J,-1,K,q,-2,J,q,J,q,u9,-1],1,[0,J],1,[0,q,-4],1,mD,[0,[1,2,3,4,5,6],v9,mD,v9,gD,v9,_D,v9,[0,J],v9,yD,v9,hD],gD,_D,yD,[0,[0,J,q,-1,o9,u9,-1,q,-4,_9,[0,q,-4],-1,1,vD],[0,J,q,-1,o9,u9,-1,q,-4,vD]],hD,[0,q,[0,u9,-3,J],J,-2,[0,u9,-1],K],4,[0,q,J,q,-1,o9,J,q,-1,J,u9,-1]],J,_9,[-38,{},a9,q,_9,[0,q,-1],y9,1,y9,[0,h9,-1,d9,s9,-1],q,[0,u9,q,-1],K,u9,o9,q,-1,T9,iS,a9,y9,J,d9,o9,-1,[0,J,-1],q,K,q,f9,q,-1,e9,1,e9,pD,K,[0,J,[0,t9,u9,-2],[0,t9]],[0,J,o9],q],a9,b9,q,-1,a9,J,-1,[0,K,-1,J,K],[0,o9,-1,q],[0,a9,K,o9],o9,1,x9,1,pD]),SD=class{constructor(e){this.j=[],this.o=new dD,this.i=e??``,this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(e,t){if(this.error)t?.(`net-send-failed`);else if(this.j.length===0)e?.();else{var n=this.j;this.j=[],n=function(e){var t=new bD;return sb(t=H(t,2,s4(1786)),3,e)}(n),n=xD(n),this.o.send({url:`https://odml.pa.googleapis.com/v1/log`,Ja:`POST`,na:1e4,body:n,Ma:2,Ia:{"Content-Type":`application/x-protobuf`,"x-goog-api-key":this.i},withCredentials:!1},()=>{e?.()},e=>{this.error=Error(`Logging failed with HTTP error: ${e}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),t?.(`net-send-failed`,e)})}}},CD=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function wD(e,t){var n=new uD;n=U(n,0,1,e.A),n=U(n,0,2,t),t=H(t=new fD,6,vy(n=n.h(),!1)),(e=e.m).error||e.j.push(t)}function TD(e,t){var n={V:t.V-e.i.V,X:t.X-e.i.X,W:t.W-e.i.W,S:t.S-e.i.S,Y:t.Y-e.i.Y,T:t.T,Z:t.Z},r=oD(aD(new sD,e.D),1);n=ED(e,n),wD(e,r=ob(r,4,cD,n)),e.i=t}function ED(e,t){var n=new tD;return e=H(n,1,s4(e.F)),e=mb(e=H(e,7,d4(t.S)),5,t.T),e=mb(e,6,t.Z),t.W>0&&mb(e,4,t.Y/t.W),t.V!==0&&(n=H(n=EE(3),2,d4(t.V)),lb(e,8,eD,n)),t.X!==0&&(t=H(n=EE(4),2,d4(t.X)),lb(e,8,eD,t)),e}var eO=class{constructor(e,t,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new CD,this.i=new CD,this.m=new SD(n),this.D=function(e){switch(e){case`AudioClassifier`:return 4;case`AudioEmbedder`:return 5;case`TextClassifier`:return 6;case`TextEmbedder`:return 7;case`GestureRecognizer`:return 8;case`HandDetector`:return 9;case`HandLandmarker`:return 10;case`ImageClassifier`:return 11;case`ImageEmbedder`:return 12;case`ImageSegmenter`:return 13;case`ObjectDetector`:return 14;case`FaceDetector`:return 15;case`FaceLandmarker`:return 16;case`InteractiveSegmenter`:return 18;case`HolisticLandmarker`:return 20;case`LlmInference`:return 21;case`LanguageDetector`:return 22;case`PoseLandmarker`:return 23;case`UniversalEmbedder`:return 28;case`SemanticRetriever`:return 29;case`DecisionMaker`:return 30;case`TextSummarizer`:return 26;case`TextProofreader`:return 27;case`AudioTranscriber`:return 31;case`TextToSpeech`:return 32;case`AudioDictation`:return 33;case`MaskTracker`:return 35;default:return 0}}(e),this.F=function(e){switch(e){case`IMAGE`:return 11;case`VIDEO`:return 12;case`LIVE_STREAM`:return 13;case`AUDIO_CLIPS`:return 14;case`AUDIO_STREAM`:return 15;default:return 10}}(t),e=new lD,typeof navigator>`u`?t=0:(t=navigator.userAgent,t=/Android/i.test(t)?1:/iPhone|iPad|iPod/i.test(t)?2:/Windows/i.test(t)?5:/Macintosh/i.test(t)?4:/Linux/i.test(t)?3:0),e=H(e,1,s4(t)),e=H(e,2,T4(``)),e=H(e,3,T4(``)),e=H(e,4,T4(`1.5.0`)),e=H(e,5,T4(``)),this.A=H(e,6,s4(function(){var e=globalThis.__HOST_ENVIRONMENT__;if(typeof e==`string`)switch(e){case`ANDROID`:return 1;case`IOS`:return 2;case`PYTHON`:return 3;case`WEB`:break;case`FLUTTER`:return 5;case`FLUTTER_WEB`:return 6;default:return 0}return 4}()))}ja(){var e=new iD;e=mb(e=H(e,1,s4(this.F)),3,performance.now()-this.u),wD(this,e=ob(oD(aD(new sD,this.D),0),3,cD,e)),this.o=performance.now()}ka(e){++this.h.V,this.j.set(e,performance.now())}la(e){++this.h.X,this.j.set(e,performance.now())}ma(e){var t=this.j.get(e);if(t!==void 0&&(this.j.delete(e),e=performance.now()-t,++this.h.W,this.h.Y+=e,this.h.T=Math.max(this.h.T,e),this.v=Math.max(this.v,e),performance.now()>this.o+3e4)){for(let[n,r]of this.j.entries())e=n,r<t&&(this.h.S++,this.j.delete(e));t={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),TD(this,t)}}ia(){var e={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};TD(this,e);var t=new rD;t=U(t,0,2,e=ED(this,e)),wD(this,t=ob(e=oD(aD(new sD,this.D),2),5,cD,t))}close(){var e=this.m;typeof e.close==`function`?e.close():e.flush()}};function tO(e,t,n){return new eO(e,t,n)}function nO(){try{let e=globalThis.navigator?.crossOriginStorage;if(e&&typeof e.getFileHandle==`function`)return e}catch{}}function rO(e){if(typeof e==`object`&&e&&`name`in e&&typeof(e=e.name)==`string`)return e}function iO(e){if(e.buffer instanceof ArrayBuffer&&e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer;var t=new Uint8Array(e.byteLength);return t.set(e),t.buffer}async function aO(e,t){var n=await fetch(e);if(!n.ok)throw Error(`${t} ${e} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function oO(e,t,n,r,i){if(e=await async function(e,t,n,r){try{var i=await e.getFileHandle({algorithm:`SHA-256`,value:n},r===`same-site`?{create:!0}:Array.isArray(r)?{create:!0,origins:[...r]}:{create:!0,origins:r})}catch(r){if((e=rO(r))===`TypeError`||e===`SyntaxError`)throw r;e!==`QuotaExceededError`&&console.warn(`Cross-Origin Storage write could not start for ${t} (sha256: ${n}); continuing without verification:`,r);return}if(i&&typeof i.createWritable==`function`)try{return await i.createWritable()}catch(e){rO(e)!==`QuotaExceededError`&&console.warn(`Cross-Origin Storage write could not start for ${t} (sha256: ${n}); continuing without verification:`,e)}}(e,t,n,r)){r=!1;try{await e.write(iO(i)),r=!0,await e.close()}catch(a){if(r||typeof e.abort!=`function`||await e.abort(a).catch(()=>{}),(i=rO(a))===`DataError`)throw Error(`SHA-256 mismatch for ${t}: downloaded bytes did not match expected hash ${n}.`);i!==`QuotaExceededError`&&console.warn(`Cross-Origin Storage write failed for ${t} (sha256: ${n}); continuing without verification:`,a)}}}async function sO(e,t,n,r=`Failed to fetch:`){t=t.toLowerCase();var i=nO();if(!i)return aO(e,r);var a=await async function(e,t){try{var n=await e.getFileHandle({algorithm:`SHA-256`,value:t})}catch(n){if((e=rO(n))===`NotFoundError`)return{status:`miss`};if(e===`TypeError`||e===`SyntaxError`)throw n;return e===`SecurityError`||e===`NotAllowedError`||console.warn(`Cross-Origin Storage lookup failed for sha256 ${t}; falling back to network:`,n),{status:`unavailable`}}if(!n||typeof n.getFile!=`function`)return{status:`unavailable`};try{return{status:`hit`,file:await n.getFile()}}catch(n){return(e=rO(n))===`NotFoundError`?{status:`miss`}:(e===`SecurityError`||e===`NotAllowedError`||console.warn(`Cross-Origin Storage lookup failed for sha256 ${t}; falling back to network:`,n),{status:`unavailable`})}}(i,t);return a.status===`unavailable`?aO(e,r):a.status===`hit`?new Uint8Array(await a.file.arrayBuffer()):(r=await aO(e,r),await oO(i,e,t,n,r),r)}function cO(){var e=navigator;return typeof OffscreenCanvas<`u`&&(!function(e=navigator){return(e=e.userAgent).includes(`Safari`)&&!e.includes(`Chrome`)}(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function lO(e){if(typeof importScripts!=`function`){let t=document.createElement(`script`);return t.src=e.toString(),t.crossOrigin=`anonymous`,new Promise((e,n)=>{t.addEventListener(`load`,()=>{e()},!1),t.addEventListener(`error`,e=>{n(e)},!1),document.body.appendChild(t)})}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{let t=self.import;t?await t(e.toString()):await import(e.toString())}}}function uO(e){return e.videoWidth===void 0?e.naturalWidth===void 0?e.displayWidth===void 0?[e.width,e.height]:[e.displayWidth,e.displayHeight]:[e.naturalWidth,e.naturalHeight]:[e.videoWidth,e.videoHeight]}function Y(e,t,n){e.o||console.error(`No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target`),n(t=e.l.stringToNewUTF8(t)),e.l._free(t)}function dO(e,t,n){if(!e.l.canvas)throw Error(`No OpenGL canvas configured.`);if(n?e.l._bindTextureToStream(n):e.l._bindTextureToCanvas(),!(n=e.l.canvas.getContext(`webgl2`)||e.l.canvas.getContext(`webgl`)))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[r,i]=uO(t);return!e.i||r===e.l.canvas.width&&i===e.l.canvas.height||(e.l.canvas.width=r,e.l.canvas.height=i),[r,i]}function fO(e,t,n){e.o||console.error(`No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target`);var r=new Uint32Array(t.length);for(let n=0;n<t.length;n++)r[n]=e.l.stringToNewUTF8(t[n]);t=e.l._malloc(4*r.length),e.l.HEAPU32.set(r,t>>2),n(t);for(let t of r)e.l._free(t);e.l._free(t)}function pO(e,t,n){e.l.simpleListeners=e.l.simpleListeners||{},e.l.simpleListeners[t]=n}function mO(e,t,n){var r=[];e.l.simpleListeners=e.l.simpleListeners||{},e.l.simpleListeners[t]=(e,t,i)=>{t?(n(r,i),r=[]):r.push(e)}}var hO=class{constructor(e,t){this.i=!0,this.l=e,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream==`function`,t===void 0?cO()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn(`OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas.`),this.l.canvas=document.createElement(`canvas`)):this.l.canvas=t}async initializeGraph(e){var t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(`.pbtxt`)||e.endsWith(`.textproto`)),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){var n=e.length,r=this.l._malloc(n);this.l.HEAPU8.set(e,r),t?this.l._changeBinaryGraph(n,r):this.l._changeTextGraph(n,r),this.l._free(r)}configureAudio(e,t,n,r,i){this.l._configureAudio||console.warn(`Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?`),Y(this,r||`input_audio`,r=>{Y(this,i||=`audio_header`,i=>{this.l._configureAudio(r,i,e,t??0,n)})})}setAutoResizeCanvas(e){this.i=e}setAutoRenderToScreen(e){this.l._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.l.gpuOriginForWebTexturesIsBottomLeft=e}ga(e){pO(this,`__graph_config__`,t=>{e(t)}),Y(this,`__graph_config__`,e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(e){this.l.errorListener=e}attachEmptyPacketListener(e,t){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,r,i){var a=4*e.length;this.j!==a&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(a),this.j=a),this.l.HEAPF32.set(e,this.h/4),Y(this,r,e=>{this.l._addAudioToInputStream(this.h,t,n,e,i)})}addGpuBufferToStream(e,t,n){Y(this,t,t=>{var[r,i]=dO(this,e,t);this.l._addBoundTextureToStream(t,r,i,n)})}addBoolToStream(e,t,n){Y(this,t,t=>{this.l._addBoolToInputStream(e,t,n)})}addDoubleToStream(e,t,n){Y(this,t,t=>{this.l._addDoubleToInputStream(e,t,n)})}addFloatToStream(e,t,n){Y(this,t,t=>{this.l._addFloatToInputStream(e,t,n)})}addIntToStream(e,t,n){Y(this,t,t=>{this.l._addIntToInputStream(e,t,n)})}addUintToStream(e,t,n){Y(this,t,t=>{this.l._addUintToInputStream(e,t,n)})}addStringToStream(e,t,n){Y(this,t,t=>{Y(this,e,e=>{this.l._addStringToInputStream(e,t,n)})})}addStringRecordToStream(e,t,n){Y(this,t,t=>{fO(this,Object.keys(e),r=>{fO(this,Object.values(e),i=>{this.l._addFlatHashMapToInputStream(r,i,Object.keys(e).length,t,n)})})})}addProtoToStream(e,t,n,r){Y(this,n,n=>{Y(this,t,t=>{var i=this.l._malloc(e.length);this.l.HEAPU8.set(e,i),this.l._addProtoToInputStream(i,e.length,t,n,r),this.l._free(i)})})}addEmptyPacketToStream(e,t){Y(this,e,e=>{this.l._addEmptyPacketToInputStream(e,t)})}addBoolVectorToStream(e,t,n){Y(this,t,t=>{var r=this.l._allocateBoolVector(e.length);if(!r)throw Error(`Unable to allocate new bool vector on heap.`);for(let t of e)this.l._addBoolVectorEntry(r,t);this.l._addBoolVectorToInputStream(r,t,n)})}addDoubleVectorToStream(e,t,n){Y(this,t,t=>{var r=this.l._allocateDoubleVector(e.length);if(!r)throw Error(`Unable to allocate new double vector on heap.`);for(let t of e)this.l._addDoubleVectorEntry(r,t);this.l._addDoubleVectorToInputStream(r,t,n)})}addFloatVectorToStream(e,t,n){Y(this,t,t=>{var r=this.l._allocateFloatVector(e.length);if(!r)throw Error(`Unable to allocate new float vector on heap.`);for(let t of e)this.l._addFloatVectorEntry(r,t);this.l._addFloatVectorToInputStream(r,t,n)})}addIntVectorToStream(e,t,n){Y(this,t,t=>{var r=this.l._allocateIntVector(e.length);if(!r)throw Error(`Unable to allocate new int vector on heap.`);for(let t of e)this.l._addIntVectorEntry(r,t);this.l._addIntVectorToInputStream(r,t,n)})}addUintVectorToStream(e,t,n){Y(this,t,t=>{var r=this.l._allocateUintVector(e.length);if(!r)throw Error(`Unable to allocate new unsigned int vector on heap.`);for(let t of e)this.l._addUintVectorEntry(r,t);this.l._addUintVectorToInputStream(r,t,n)})}addStringVectorToStream(e,t,n){Y(this,t,t=>{var r=this.l._allocateStringVector(e.length);if(!r)throw Error(`Unable to allocate new string vector on heap.`);for(let t of e)Y(this,t,e=>{this.l._addStringVectorEntry(r,e)});this.l._addStringVectorToInputStream(r,t,n)})}addBoolToInputSidePacket(e,t){Y(this,t,t=>{this.l._addBoolToInputSidePacket(e,t)})}addDoubleToInputSidePacket(e,t){Y(this,t,t=>{this.l._addDoubleToInputSidePacket(e,t)})}addFloatToInputSidePacket(e,t){Y(this,t,t=>{this.l._addFloatToInputSidePacket(e,t)})}addIntToInputSidePacket(e,t){Y(this,t,t=>{this.l._addIntToInputSidePacket(e,t)})}addUintToInputSidePacket(e,t){Y(this,t,t=>{this.l._addUintToInputSidePacket(e,t)})}addStringToInputSidePacket(e,t){Y(this,t,t=>{Y(this,e,e=>{this.l._addStringToInputSidePacket(e,t)})})}addProtoToInputSidePacket(e,t,n){Y(this,n,n=>{Y(this,t,t=>{var r=this.l._malloc(e.length);this.l.HEAPU8.set(e,r),this.l._addProtoToInputSidePacket(r,e.length,t,n),this.l._free(r)})})}addBoolVectorToInputSidePacket(e,t){Y(this,t,t=>{var n=this.l._allocateBoolVector(e.length);if(!n)throw Error(`Unable to allocate new bool vector on heap.`);for(let t of e)this.l._addBoolVectorEntry(n,t);this.l._addBoolVectorToInputSidePacket(n,t)})}addDoubleVectorToInputSidePacket(e,t){Y(this,t,t=>{var n=this.l._allocateDoubleVector(e.length);if(!n)throw Error(`Unable to allocate new double vector on heap.`);for(let t of e)this.l._addDoubleVectorEntry(n,t);this.l._addDoubleVectorToInputSidePacket(n,t)})}addFloatVectorToInputSidePacket(e,t){Y(this,t,t=>{var n=this.l._allocateFloatVector(e.length);if(!n)throw Error(`Unable to allocate new float vector on heap.`);for(let t of e)this.l._addFloatVectorEntry(n,t);this.l._addFloatVectorToInputSidePacket(n,t)})}addIntVectorToInputSidePacket(e,t){Y(this,t,t=>{var n=this.l._allocateIntVector(e.length);if(!n)throw Error(`Unable to allocate new int vector on heap.`);for(let t of e)this.l._addIntVectorEntry(n,t);this.l._addIntVectorToInputSidePacket(n,t)})}addUintVectorToInputSidePacket(e,t){Y(this,t,t=>{var n=this.l._allocateUintVector(e.length);if(!n)throw Error(`Unable to allocate new unsigned int vector on heap.`);for(let t of e)this.l._addUintVectorEntry(n,t);this.l._addUintVectorToInputSidePacket(n,t)})}addStringVectorToInputSidePacket(e,t){Y(this,t,t=>{var n=this.l._allocateStringVector(e.length);if(!n)throw Error(`Unable to allocate new string vector on heap.`);for(let t of e)Y(this,t,e=>{this.l._addStringVectorEntry(n,e)});this.l._addStringVectorToInputSidePacket(n,t)})}attachBoolListener(e,t){pO(this,e,t),Y(this,e,e=>{this.l._attachBoolListener(e)})}attachBoolVectorListener(e,t){mO(this,e,t),Y(this,e,e=>{this.l._attachBoolVectorListener(e)})}attachIntListener(e,t){pO(this,e,t),Y(this,e,e=>{this.l._attachIntListener(e)})}attachIntVectorListener(e,t){mO(this,e,t),Y(this,e,e=>{this.l._attachIntVectorListener(e)})}attachUintListener(e,t){pO(this,e,t),Y(this,e,e=>{this.l._attachUintListener(e)})}attachUintVectorListener(e,t){mO(this,e,t),Y(this,e,e=>{this.l._attachUintVectorListener(e)})}attachDoubleListener(e,t){pO(this,e,t),Y(this,e,e=>{this.l._attachDoubleListener(e)})}attachDoubleVectorListener(e,t){mO(this,e,t),Y(this,e,e=>{this.l._attachDoubleVectorListener(e)})}attachFloatListener(e,t){pO(this,e,t),Y(this,e,e=>{this.l._attachFloatListener(e)})}attachFloatVectorListener(e,t){mO(this,e,t),Y(this,e,e=>{this.l._attachFloatVectorListener(e)})}attachStringListener(e,t){pO(this,e,t),Y(this,e,e=>{this.l._attachStringListener(e)})}attachStringVectorListener(e,t){mO(this,e,t),Y(this,e,e=>{this.l._attachStringVectorListener(e)})}attachProtoListener(e,t,n){pO(this,e,t),Y(this,e,e=>{this.l._attachProtoListener(e,n||!1)})}attachProtoVectorListener(e,t,n){mO(this,e,t),Y(this,e,e=>{this.l._attachProtoVectorListener(e,n||!1)})}attachAudioListener(e,t,n){this.l._attachAudioListener||console.warn(`Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?`),pO(this,e,(e,n)=>{e=new Float32Array(e.buffer,e.byteOffset,e.length/4),t(e,n)}),Y(this,e,e=>{this.l._attachAudioListener(e,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},gO=async(e,t,n,r,i)=>{if(t&&await lO(t),!self.ModuleFactory)throw Error(`ModuleFactory not set.`);var a,o=!1,s=!1;try{let e=self.ModuleFactory.wasmHash;if(n&&(await lO(n),!self.ModuleFactory))throw Error(`ModuleFactory not set.`);let r=self.ModuleFactory;var c=self.Module;if(s=!0,self.ModuleFactory=void 0,o=!0,i&&i.crossOriginStorage!==void 0&&!1!==i.crossOriginStorage&&!i.instantiateWasm&&!c?.instantiateWasm){let n=i,r=typeof n.locateFile==`function`?e=>n.locateFile(e):void 0;(a=await async function(e){var t=!1===e.scope?void 0:e.scope;if(t!==void 0&&nO()){if(e.wasmHash){e=await sO(function(e,t){var n=e?.split(/[?#]/)[0],r=n?.slice(n.lastIndexOf(`/`)+1),i=r&&/\.m?js$/.test(r)?r.replace(/\.m?js$/,`.wasm`):`module.wasm`;return t?t(i):e&&n!==void 0?(e=e.slice(n.length),r&&/\.m?js$/.test(r)?`${n.replace(/\.m?js$/,`.wasm`)}${e}`:`${n.slice(0,n.lastIndexOf(`/`)+1)}${i}${e}`):i}(e.La,e.locateFile),e.wasmHash,t,`Failed to fetch Wasm binary:`);var n,r=await WebAssembly.compile(iO(e)),i=!1;return(e=new Promise((e,t)=>{n=t})).catch(()=>{}),{instantiateWasm:(e,t)=>{var a=r;return i||!a||(async()=>{try{let n=await WebAssembly.instantiate(a,e);i||t(n,a)}catch(e){i||n?.(e)}finally{r=n=void 0}})(),{}},Ea:e,cancel(){i=!0,r=n=void 0}}}console.warn(`crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.`)}}({scope:i.crossOriginStorage,wasmHash:e,La:t?.toString(),locateFile:r}))&&(i={...n,...r?{locateFile:r}:{},instantiateWasm:a.instantiateWasm})}c&&i&&(c.locateFile=i.locateFile,i.mainScriptUrlOrBlob&&(c.mainScriptUrlOrBlob=i.mainScriptUrlOrBlob),i.instantiateWasm&&(c.instantiateWasm=i.instantiateWasm));let u=r(c??i);var l=a?await Promise.race([u,a.Ea]):await u}finally{a?.cancel(),o||(self.ModuleFactory=void 0),(!s||c!==void 0&&self.Module===c)&&(self.Module=void 0)}return new e(l,r)};function _O(e){return class extends e{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey==`function`){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function vO(e){return class extends e{Ha(){this.l._registerModelResourcesGraphService()}}}var yO=_O(vO(hO)),bO=class extends yO{};async function xO(e,t,n,r){return function(e,t){t=t.runningMode??``;var n=e.h.ha();e.j=tO(e.D(),t,n)}(e=await gO(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:e=>e.endsWith(`.wasm`)?n.wasmBinaryPath.toString():n.assetBinaryPath&&e.endsWith(`.data`)?n.assetBinaryPath.toString():e,...n.crossOriginStorage===void 0?{}:{crossOriginStorage:n.crossOriginStorage}}),r),await e.C(r),e}async function SO(e,t,n,r){return xO(e,t,n,r)}function CO(e,t,n){try{e.h.l.FS_unlink(`/${n}`)}catch{}e.h.l.FS_createDataFile(`/`,n,t,!0,!1,!0),wO(e,`/${n}`)}function wO(e,t){var n=nb(e.baseOptions,gw,1)||new gw;typeof t==`string`?(H(n,2,T4(t)),H(n,1)):t instanceof Uint8Array&&(H(n,1,vy(t,!1)),H(n,2)),U(e.baseOptions,0,1,n)}function TO(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(t>1)throw Error(`Encountered multiple errors: `+e.K.map(e=>e.message).join(`, `))}finally{e.K=[]}}function X(e,t){e.H=Math.max(e.H,t)}function EO(e,t){e.F=new aC,hb(e.F,2,`PassThroughCalculator`),rC(e.F,`free_memory`),iC(e.F,`free_memory_unused_out`),uC(t,`free_memory`),lC(t,e.F)}function ek(e,t){rC(e.F,t),iC(e.F,t+`_unused_out`)}function tk(e){e.h.addBoolToStream(!0,`free_memory`,e.H)}var nk=class{constructor(e){this.h=e,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(e,t=!0,n=!1,r=!1){if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error(`Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer`);var i=e.baseOptions?function(e){var t=!1===e.crossOriginStorage?void 0:e.crossOriginStorage;if(e.modelAssetSha256!==void 0){if(typeof e.modelAssetSha256!=`string`||e.modelAssetSha256.length===0)throw Error(`baseOptions.modelAssetSha256 must be a non-empty string.`);var n=e.modelAssetSha256.toLowerCase()}var r=!!e.modelAssetPath;if(e=!!e.modelAssetBuffer,n!==void 0&&!r)throw Error(`baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.`);if(t!==void 0){if(e)throw Error(`baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.`);if(!r)throw Error(`baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.`);if(n===void 0)throw Error(`baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.`)}return{wa:n,scope:t}}(e.baseOptions):{};if(t){let t=e.baseOptions||{};if(!(nb(this.baseOptions,gw,1)?.h()||nb(this.baseOptions,gw,1)?.i()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error(`Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set`);(function(e,t,n=!1){var r=nb(e.baseOptions,mw,3);if(!r){var i=r=new mw,a=new CS;ob(i,4,hw,a)}`delegate`in t&&(t.delegate===`GPU`?(t=r,i=new gS,ob(t,2,hw,i)):(t=r,i=new CS,ob(t,4,hw,i))),n&&(n=r.i(),t=r.h()||!0===n?.h(),n=new bS,t?U(n,0,9,t=new yS):U(n,0,8,t=new vS),ob(r,6,hw,n)),U(e.baseOptions,0,3,r)})(this,t,r);let a=n?`model.litertlm`:`model.dat`;if(t.modelAssetPath)return i.scope!==void 0&&i.wa!==void 0?sO(t.modelAssetPath.toString(),i.wa,i.scope).then(e=>{CO(this,e,a),this.o(),this.J()}):fetch(t.modelAssetPath.toString()).then(e=>{if(e.ok)return e.arrayBuffer();throw Error(`Failed to fetch model: ${t.modelAssetPath} (${e.status})`)}).then(e=>{CO(this,new Uint8Array(e),a),this.o(),this.J()});if(t.modelAssetBuffer instanceof Uint8Array)n?CO(this,t.modelAssetBuffer,a):wO(this,t.modelAssetBuffer);else if(t.modelAssetBuffer)return async function(e){for(var t=[],n=0;;){let{done:r,value:i}=await e.read();if(r)break;t.push(i),n+=i.length}if(t.length===0)return new Uint8Array;if(t.length===1)return t[0];e=new Uint8Array(n),n=0;for(let r of t)e.set(r,n),n+=r.length;return e}(t.modelAssetBuffer).then(e=>{n?CO(this,e,a):wO(this,e),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var e;if(this.h.ga(t=>{e=mC(t)}),!e)throw Error(`Failed to retrieve CalculatorGraphConfig`);return e}setGraph(e,t){this.h.attachErrorListener((e,t)=>{this.K.push(Error(t))}),this.h.Ha(),this.h.setGraph(e,t),this.j?.ja(),this.F=void 0,this.H=0,TO(this)}finishProcessing(e){this.h.finishProcessing(),TO(this),this.j&&e!==void 0&&this.j.ma(e)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};nk.prototype.close=nk.prototype.close;var rk=[`shader-f16`,`subgroups`],ik=[`maxBufferSize`,`maxStorageBufferBindingSize`,`maxStorageBuffersPerShaderStage`,`maxComputeWorkgroupStorageSize`,`maxTextureDimension2D`];async function ak(e){var t=typeof navigator<`u`?navigator.gpu:void 0;e=function(e){e=[e];var t=globalThis.Module;return typeof t==`object`&&t&&e.push(t),e}(e);var n=e[0].preinitializedWebGPUDevice;if(!n){if(!t)return!1;try{let e=await t.requestAdapter({powerPreference:`high-performance`});if(!e||function(e){return!!e.isFallbackAdapter||(e=e.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${e?.vendor??``} ${e?.architecture??``} ${e?.description??``}`))}(e))return!1;t={};let r=e.limits;for(let e of ik){let n=r[e];typeof n==`number`&&(t[e]=n)}if(!(n=await e.requestDevice({requiredFeatures:rk.filter(t=>e.features.has(t)),requiredLimits:t})).adapterInfo&&e.info)try{Object.defineProperty(n,"adapterInfo",{value:e.info,writable:!0,configurable:!0})}catch{}}catch(e){return console.warn(`WebGPU device initialization failed:`,e),!1}}for(let t of e)t.preinitializedWebGPUDevice=n;return!0}function ok(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}var sk=class{constructor(e,t,n,r){this.h=e,this.j=t,this.o=n,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function ck(e,t,n){var r=e.h;if(n=ok(r.createShader(n),`Failed to create WebGL shader`),r.shaderSource(n,t),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${r.getShaderInfoLog(n)}`);return r.attachShader(e.j,n),n}function lk(e,t){var n=e.h,r=ok(n.createVertexArray(),`Failed to create vertex array`);n.bindVertexArray(r);var i=ok(n.createBuffer(),`Failed to create buffer`);n.bindBuffer(n.ARRAY_BUFFER,i),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var a=ok(n.createBuffer(),`Failed to create buffer`);return n.bindBuffer(n.ARRAY_BUFFER,a),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new sk(n,r,i,a)}function uk(e,t){if(e.h){if(t!==e.h)throw Error(`Cannot change GL context once initialized`)}else e.h=t}function dk(e,t,n,r){return uk(e,t),e.j||(e.o(),e.H()),n?(e.m||(e.m=lk(e,!0)),n=e.m):(e.F||(e.F=lk(e,!1)),n=e.F),t.useProgram(e.j),n.bind(),e.i(),e=r(),n.h.bindVertexArray(null),e}function fk(e,t,n){return uk(e,t),e=ok(t.createTexture(),`Failed to create texture`),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function pk(e,t,n){uk(e,t),e.D||=ok(t.createFramebuffer(),`Failed to create framebuffe.`),t.bindFramebuffer(t.FRAMEBUFFER,e.D),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function mk(e){e.h?.bindFramebuffer(e.h.FRAMEBUFFER,null)}var hk=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var e=this.h;if(this.j=ok(e.createProgram(),`Failed to create WebGL program`),this.U=ck(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.R=ck(this,this.A(),e.FRAGMENT_SHADER),e.linkProgram(this.j),!e.getProgramParameter(this.j,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.j)}`);this.K=e.getAttribLocation(this.j,`aVertex`),this.J=e.getAttribLocation(this.j,`aTex`)}H(){}i(){}close(){if(this.j){let e=this.h;e.deleteProgram(this.j),e.deleteShader(this.U),e.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},gk=class extends hk{A(){return`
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
 `}H(){var e=this.h;e.activeTexture(e.TEXTURE1),this.u=fk(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.v=fk(this,e,e.NEAREST)}o(){super.o();var e=this.h;this.I=ok(e.getUniformLocation(this.j,`backgroundTexture`),`Uniform location`),this.M=ok(e.getUniformLocation(this.j,`colorMappingTexture`),`Uniform location`),this.L=ok(e.getUniformLocation(this.j,`maskTexture`),`Uniform location`)}i(){super.i();var e=this.h;e.uniform1i(this.L,0),e.uniform1i(this.I,1),e.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},_k=class extends hk{A(){return`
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
 `}H(){var e=this.h;e.activeTexture(e.TEXTURE1),this.v=fk(this,e),e.activeTexture(e.TEXTURE2),this.u=fk(this,e)}o(){super.o();var e=this.h;this.L=ok(e.getUniformLocation(this.j,`defaultTexture`),`Uniform location`),this.I=ok(e.getUniformLocation(this.j,`overlayTexture`),`Uniform location`),this.G=ok(e.getUniformLocation(this.j,`maskTexture`),`Uniform location`)}i(){super.i();var e=this.h;e.uniform1i(this.G,0),e.uniform1i(this.L,1),e.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function vk(e,t){switch(t){case 0:return e.h.find(e=>e instanceof Uint8Array);case 1:return e.h.find(e=>e instanceof Float32Array);case 2:return e.h.find(e=>typeof WebGLTexture<`u`&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function yk(e){var t=vk(e,1);if(!t){if(t=vk(e,0))t=new Float32Array(t).map(e=>e/255);else{t=new Float32Array(e.width*e.height);let r=xk(e);var n=Ck(e);if(pk(n,r,bk(e)),`iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod`.split(`;`).includes(navigator.platform)||navigator.userAgent.includes(`Mac`)&&`document`in self&&`ontouchend`in self.document){n=new Float32Array(e.width*e.height*4),r.readPixels(0,0,e.width,e.height,r.RGBA,r.FLOAT,n);for(let e=0,r=0;e<t.length;++e,r+=4)t[e]=n[r]}else r.readPixels(0,0,e.width,e.height,r.RED,r.FLOAT,t)}e.h.push(t)}return t}function bk(e){var t=vk(e,2);if(!t){let n=xk(e);t=wk(e);let r=yk(e),i=Sk(e);n.texImage2D(n.TEXTURE_2D,0,i,e.width,e.height,0,n.RED,n.FLOAT,r),Tk(e)}return t}function xk(e){if(!e.canvas)throw Error(`Conversion to different image formats require that a canvas is passed when initializing the image.`);return e.i||=ok(e.canvas.getContext(`webgl2`),`You cannot use a canvas that is already bound to a different type of rendering context.`),e.i}function Sk(e){if(e=xk(e),!Ek){if(e.getExtension(`EXT_color_buffer_float`)&&e.getExtension(`OES_texture_float_linear`)&&e.getExtension(`EXT_float_blend`))Ek=e.R32F;else{if(!e.getExtension(`EXT_color_buffer_half_float`))throw Error(`GPU does not fully support 4-channel float32 or float16 formats`);Ek=e.R16F}}return Ek}function Ck(e){return e.o||=new hk,e.o}function wk(e){var t=xk(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=vk(e,2);return n||(n=fk(Ck(e),t,e.v?t.LINEAR:t.NEAREST),e.h.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Tk(e){e.i.bindTexture(e.i.TEXTURE_2D,null)}var Ek,eA=class{constructor(e,t,n,r,i,a,o){this.h=e,this.v=t,this.m=n,this.canvas=r,this.o=i,this.width=a,this.height=o,this.m&&--tA===0&&console.error(`You seem to be creating MPMask instances without invoking .close(). This leaks resources.`)}J(){return!!vk(this,0)}H(){return!!vk(this,1)}D(){return!!vk(this,2)}A(){return(t=vk(e=this,0))||(t=yk(e),t=new Uint8Array(t.map(e=>Math.round(255*e))),e.h.push(t)),t;var e,t}u(){return yk(this)}j(){return bk(this)}F(){var e=[];for(let t of this.h){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let e=xk(this),t=Ck(this);e.activeTexture(e.TEXTURE1),n=fk(t,e,this.v?e.LINEAR:e.NEAREST),e.bindTexture(e.TEXTURE_2D,n);let r=Sk(this);e.texImage2D(e.TEXTURE_2D,0,r,this.width,this.height,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),pk(t,e,n),dk(t,e,!1,()=>{wk(this),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),Tk(this)}),mk(t),Tk(this)}}e.push(n)}return new eA(e,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&xk(this).deleteTexture(vk(this,2)),tA=-1}};eA.prototype.close=eA.prototype.close,eA.prototype.clone=eA.prototype.F,eA.prototype.getAsWebGLTexture=eA.prototype.j,eA.prototype.getAsFloat32Array=eA.prototype.u,eA.prototype.getAsUint8Array=eA.prototype.A,eA.prototype.hasWebGLTexture=eA.prototype.D,eA.prototype.hasFloat32Array=eA.prototype.H,eA.prototype.hasUint8Array=eA.prototype.J;var tA=250,nA={color:`white`,lineWidth:4,radius:6};function rA(e){return{...nA,fillColor:(e||={}).color,...e}}function iA(e,t){return e instanceof Function?e(t):e}function aA(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function oA(e){if(!e.i)throw Error(`CPU rendering requested but CanvasRenderingContext2D not provided.`);return e.i}function sA(e){if(!e.v)throw Error(`GPU rendering requested but WebGL2RenderingContext not provided.`);return e.v}function cA(e,t,n){if(t.D())n(t.j());else{let r=t.H()?t.u():t.A();e.o=e.o??new hk;let i=sA(e);n((e=new eA([r],t.v,!1,i.canvas,e.o,t.width,t.height)).j()),e.close()}}function lA(e,t,n,r){var i=(e.h||=new gk,e.h),a=sA(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;dk(i,a,!0,()=>{(function(e,t,n,r){var i=e.h;if(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,t),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,e.u),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n),e.G&&function(e,t){if(e!==t)return!1;e=e.entries(),t=t.entries();for(let[n,r]of e){e=n;let i=r,a=t.next();if(a.done)return!1;let[o,s]=a.value;if(e!==o||i[0]!==s[0]||i[1]!==s[1]||i[2]!==s[2]||i[3]!==s[3])return!1}return!!t.next().done}(e.G,r))i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,e.v);else{e.G=r;let t=Array(1024).fill(0);r.forEach((e,n)=>{if(e.length!==4)throw Error(`Color at index ${n} is not a four-channel value.`);t[4*n]=e[0],t[4*n+1]=e[1],t[4*n+2]=e[2],t[4*n+3]=e[3]}),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,e.v),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,256,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(t))}})(i,t,o,r),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLE_FAN,0,4);var e=i.h;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null)})}function uA(e,t,n,r){var i,a=sA(e),o=((i=e).j||(i.j=new _k),i.j),s=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,c=Array.isArray(r)?new ImageData(new Uint8ClampedArray(r),1,1):r;dk(o,a,!0,()=>{var e=o.h;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,o.v),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,o.u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLE_FAN,0,4),a.bindTexture(a.TEXTURE_2D,null),(e=o.h).activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null)})}var dA=class{constructor(e,t){typeof CanvasRenderingContext2D<`u`&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.i=e,this.v=t):this.v=e}A(e,t){if(e){var n=oA(this);t=rA(t),n.save();var r=n.canvas,i=0;for(let a of e)n.fillStyle=iA(t.fillColor,{index:i,from:a}),n.strokeStyle=iA(t.color,{index:i,from:a}),n.lineWidth=iA(t.lineWidth,{index:i,from:a}),(e=new Path2D).arc(a.x*r.width,a.y*r.height,iA(t.radius,{index:i,from:a}),0,2*Math.PI),n.fill(e),n.stroke(e),++i;n.restore()}}u(e,t,n){if(e&&t){var r=oA(this);n=rA(n),r.save();var i=r.canvas,a=0;for(let o of t){r.beginPath(),t=e[o.start];let s=e[o.end];t&&s&&(r.strokeStyle=iA(n.color,{index:a,from:t,to:s}),r.lineWidth=iA(n.lineWidth,{index:a,from:t,to:s}),r.moveTo(t.x*i.width,t.y*i.height),r.lineTo(s.x*i.width,s.y*i.height)),++a,r.stroke()}r.restore()}}D(e,t){var n=oA(this);t=rA(t),n.save(),n.beginPath(),n.lineWidth=iA(t.lineWidth,{}),n.strokeStyle=iA(t.color,{}),n.fillStyle=iA(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}m(e,t,n=[0,0,0,255]){this.i?function(e,t,n,r){var i=sA(e);cA(e,t,t=>{lA(e,t,n,r),(t=oA(e)).drawImage(i.canvas,0,0,t.canvas.width,t.canvas.height)})}(this,e,n,t):lA(this,e.j(),n,t)}F(e,t,n){this.i?function(e,t,n,r){var i=sA(e);cA(e,t,t=>{uA(e,t,n,r),(t=oA(e)).drawImage(i.canvas,0,0,t.canvas.width,t.canvas.height)})}(this,e,t,n):uA(this,e.j(),t,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function fA(e,t){switch(t){case 0:return e.h.find(e=>e instanceof ImageData);case 1:return e.h.find(e=>typeof ImageBitmap<`u`&&e instanceof ImageBitmap);case 2:return e.h.find(e=>typeof WebGLTexture<`u`&&e instanceof WebGLTexture);default:throw Error(`Type is not supported: ${t}`)}}function pA(e){var t=fA(e,0);if(!t){t=hA(e);let n=gA(e),r=new Uint8Array(e.width*e.height*4);pk(n,t,mA(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,r),mk(n),t=new ImageData(new Uint8ClampedArray(r.buffer),e.width,e.height),e.h.push(t)}return t}function mA(e){var t=fA(e,2);if(!t){let n=hA(e);t=_A(e);let r=fA(e,1)||pA(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r),vA(e)}return t}function hA(e){if(!e.canvas)throw Error(`Conversion to different image formats require that a canvas is passed when initializing the image.`);return e.j||=ok(e.canvas.getContext(`webgl2`),`You cannot use a canvas that is already bound to a different type of rendering context.`),e.j}function gA(e){return e.i||=new hk,e.i}function _A(e){var t=hA(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);var n=fA(e,2);return n||(n=fk(gA(e),t),e.h.push(n),e.o=!0),t.bindTexture(t.TEXTURE_2D,n),n}function vA(e){e.j.bindTexture(e.j.TEXTURE_2D,null)}function yA(e){var t=hA(e);return dk(gA(e),t,!0,()=>function(e,t){var n=e.canvas;if(n.width===e.width&&n.height===e.height)return t();var r=n.width,i=n.height;return n.width=e.width,n.height=e.height,e=t(),n.width=r,n.height=i,e}(e,()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error(`Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas`);return e.canvas.transferToImageBitmap()}))}dA.prototype.close=dA.prototype.close,dA.prototype.drawConfidenceMask=dA.prototype.F,dA.prototype.drawCategoryMask=dA.prototype.m,dA.prototype.drawBoundingBox=dA.prototype.D,dA.prototype.drawConnectors=dA.prototype.u,dA.prototype.drawLandmarks=dA.prototype.A,dA.lerp=function(e,t,n,r,i){return aA(r*(1-(e-t)/(n-t))+i*(1-(n-e)/(n-t)),r,i)},dA.clamp=aA;var bA=class{constructor(e,t,n,r,i,a,o){this.h=e,this.v=t,this.o=n,this.canvas=r,this.i=i,this.width=a,this.height=o,(this.v||this.o)&&--xA===0&&console.error(`You seem to be creating MPImage instances without invoking .close(). This leaks resources.`)}J(){return!!fA(this,0)}m(){return!!fA(this,1)}D(){return!!fA(this,2)}H(){return pA(this)}A(){var e=fA(this,1);return e||(mA(this),_A(this),e=yA(this),vA(this),this.h.push(e),this.v=!0),e}u(){return mA(this)}F(){var e=[];for(let t of this.h){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let e=hA(this),t=gA(this);e.activeTexture(e.TEXTURE1),n=fk(t,e),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,this.width,this.height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),pk(t,e,n),dk(t,e,!1,()=>{_A(this),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),vA(this)}),mk(t),vA(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);mA(this),_A(this),n=yA(this),vA(this)}e.push(n)}return new bA(e,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&fA(this,1).close(),this.o&&hA(this).deleteTexture(fA(this,2)),xA=-1}};bA.prototype.close=bA.prototype.close,bA.prototype.clone=bA.prototype.F,bA.prototype.getAsWebGLTexture=bA.prototype.u,bA.prototype.getAsImageBitmap=bA.prototype.A,bA.prototype.getAsImageData=bA.prototype.H,bA.prototype.hasWebGLTexture=bA.prototype.D,bA.prototype.hasImageBitmap=bA.prototype.m,bA.prototype.hasImageData=bA.prototype.J;var xA=250;function SA(...e){return e.map(([e,t])=>({start:e,end:t}))}var CA,wA=vO((CA=_O(hO),class extends CA{get qa(){return this.l}Ba(e,t,n){Y(this,t,t=>{var[r,i]=dO(this,e,t);this.qa._addBoundTextureAsImageToStream(t,r,i,n)})}sa(e,t){pO(this,e,t),Y(this,e,e=>{this.qa._attachImageListener(e)})}ta(e,t){mO(this,e,t),Y(this,e,e=>{this.qa._attachImageVectorListener(e)})}})),TA=class extends wA{};async function EA(e,t,n){return SO(e,n.canvas??(cO()?void 0:document.createElement(`canvas`)),t,n)}async function ej(e,t,n){var{O:r,value:i}=await TE(t,n,()=>CE());return EA(e,r,i)}async function tj(e,t,n){var{O:r,value:i}=await TE(t,n,()=>CE());return EA(e,r,{baseOptions:{modelAssetBuffer:i}})}async function nj(e,t,n){var{O:r,value:i}=await TE(t,n,()=>CE());return EA(e,r,{baseOptions:{modelAssetPath:i}})}function rj(e,t,n,r){if(e.j&&r!==void 0){var i=nb(e.baseOptions,mw,3);i?.h()||i?.i()?.h()?e.j.la(r):e.j.ka(r)}if(e.ca){if(i=new nw,n?.regionOfInterest){if(!e.Aa)throw Error(`This task doesn't support region-of-interest.`);let t=n.regionOfInterest;if(t.left>=t.right||t.top>=t.bottom)throw Error(`Expected RectF with left < right and top < bottom.`);if(t.left<0||t.top<0||t.right>1||t.bottom>1)throw Error(`Expected RectF values to be in [0,1].`);W(i,1,(t.left+t.right)/2),W(i,2,(t.top+t.bottom)/2),W(i,4,t.right-t.left),W(i,3,t.bottom-t.top)}else W(i,1,.5),W(i,2,.5),W(i,4,1),W(i,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error(`Expected rotation to be a multiple of 90°.`);if(W(i,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[e,r]=uO(t);n=db(i,4)*e/r,W(i,4,db(i,3)*r/e),W(i,3,n)}}e.h.addProtoToStream(i.h(),`mediapipe.NormalizedRect`,e.ca,r)}e.h.Ba(t,e.za,r??performance.now()),e.finishProcessing(r)}function ij(e,t,n){if(e.L)throw Error(`Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.`);rj(e,t,n,e.H+1)}function aj(e,t,n,r){if(!e.L)throw Error(`Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.`);rj(e,t,n,r)}function oj(e,t,n,r){var i=t.data,a=t.width,o=a*(t=t.height);if((i instanceof Uint8Array||i instanceof Float32Array)&&i.length!==o)throw Error(`Unsupported channel count: `+i.length/o);return e=new eA([i],n,!1,e.h.l.canvas,e.U,a,t),r?e.F():e}var sj=class extends nk{constructor(e,t,n,r){super(e),this.h=e,this.za=t,this.ca=n,this.Aa=r,this.U=new hk,this.L=!1}v(e,t=!0,n=!1,r=!1){if(`runningMode`in e&&(this.L=!!e.runningMode&&e.runningMode!==`IMAGE`,H(this.baseOptions,2,i4(this.L))),e.canvas!==void 0&&this.h.l.canvas!==e.canvas)throw Error(`You must create a new task to reset the canvas.`);return super.v(e,t,n,r)}close(){this.U.close(),super.close()}};sj.prototype.close=sj.prototype.close;var cj=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect_in`,!1),this.m={detections:[]},U(e=this.i=new xw,0,1,t=new _w),W(this.i,2,.5),W(this.i,3,.3)}D(){return`FaceDetector`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return`minDetectionConfidence`in e&&W(this.i,2,e.minDetectionConfidence??.5),`minSuppressionThreshold`in e&&W(this.i,3,e.minSuppressionThreshold??.3),this.v(e)}u(e,t){return this.m={detections:[]},ij(this,e,t),this.m}A(e,t,n){return this.m={detections:[]},aj(this,e,n,t),this.m}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect_in`),dC(e,`detections`);var t=new eC;l5(t,Cw,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.face_detector.FaceDetectorGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect_in`),iC(n,`DETECTIONS:detections`),n.C(t),lC(e,n),this.h.attachProtoVectorListener(`detections`,(e,t)=>{for(let t of e)e=SC(t),this.m.detections.push(hE(e));X(this,t)}),this.h.attachEmptyPacketListener(`detections`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};cj.prototype.detectForVideo=cj.prototype.A,cj.prototype.detect=cj.prototype.u,cj.prototype.setOptions=cj.prototype.C,cj.createFromModelPath=function(e,t){return nj(cj,e,t)},cj.createFromModelBuffer=function(e,t){return tj(cj,e,t)},cj.createFromOptions=function(e,t){return ej(cj,e,t)};var lj=SA([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),uj=SA([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),dj=SA([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),fj=SA([474,475],[475,476],[476,477],[477,474]),pj=SA([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),mj=SA([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),hj=SA([469,470],[470,471],[471,472],[472,469]),gj=SA([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),_j=[...lj,...uj,...dj,...pj,...mj,...gj],vj=SA([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function yj(e){e.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var bj=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect`,!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,U(e=this.i=new Ew,0,1,t=new _w),this.A=new Tw,U(this.i,0,3,this.A),this.u=new xw,U(this.i,0,2,this.u),pb(this.u,4,1),W(this.u,2,.5),W(this.A,2,.5),W(this.i,4,.5)}D(){return`FaceLandmarker`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return`numFaces`in e&&pb(this.u,4,e.numFaces??1),`minFaceDetectionConfidence`in e&&W(this.u,2,e.minFaceDetectionConfidence??.5),`minTrackingConfidence`in e&&W(this.i,4,e.minTrackingConfidence??.5),`minFacePresenceConfidence`in e&&W(this.A,2,e.minFacePresenceConfidence??.5),`outputFaceBlendshapes`in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),`outputFacialTransformationMatrixes`in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.v(e)}G(e,t){return yj(this),ij(this,e,t),this.m}I(e,t,n){return yj(this),aj(this,e,n,t),this.m}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect`),dC(e,`face_landmarks`);var t=new eC;l5(t,tT,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect`),iC(n,`NORM_LANDMARKS:face_landmarks`),n.C(t),lC(e,n),this.h.attachProtoVectorListener(`face_landmarks`,(e,t)=>{for(let t of e)e=EC(t),this.m.faceLandmarks.push(gE(e));X(this,t)}),this.h.attachEmptyPacketListener(`face_landmarks`,e=>{X(this,e)}),this.outputFaceBlendshapes&&(dC(e,`blendshapes`),iC(n,`BLENDSHAPES:blendshapes`),this.h.attachProtoVectorListener(`blendshapes`,(e,t)=>{if(this.outputFaceBlendshapes)for(let t of e)e=vC(t),this.m.faceBlendshapes.push(mE(e.h()??[]));X(this,t)}),this.h.attachEmptyPacketListener(`blendshapes`,e=>{X(this,e)})),this.outputFacialTransformationMatrixes&&(dC(e,`face_geometry`),iC(n,`FACE_GEOMETRY:face_geometry`),this.h.attachProtoVectorListener(`face_geometry`,(e,t)=>{if(this.outputFacialTransformationMatrixes)for(let t of e)(e=nb(e=ww(t),ew,2))&&this.m.facialTransformationMatrixes.push({rows:ub(e,1)??0,columns:ub(e,2)??0,data:g6(e,3,r4).slice()??[]});X(this,t)}),this.h.attachEmptyPacketListener(`face_geometry`,e=>{X(this,e)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};bj.prototype.detectForVideo=bj.prototype.I,bj.prototype.detect=bj.prototype.G,bj.prototype.setOptions=bj.prototype.C,bj.createFromModelPath=function(e,t){return nj(bj,e,t)},bj.createFromModelBuffer=function(e,t){return tj(bj,e,t)},bj.createFromOptions=function(e,t){return ej(bj,e,t)},bj.FACE_LANDMARKS_LIPS=lj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS`,bj.FACE_LANDMARKS_LIPS),bj.FACE_LANDMARKS_LEFT_EYE=uj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE`,bj.FACE_LANDMARKS_LEFT_EYE),bj.FACE_LANDMARKS_LEFT_EYEBROW=dj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW`,bj.FACE_LANDMARKS_LEFT_EYEBROW),bj.FACE_LANDMARKS_LEFT_IRIS=fj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS`,bj.FACE_LANDMARKS_LEFT_IRIS),bj.FACE_LANDMARKS_RIGHT_EYE=pj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE`,bj.FACE_LANDMARKS_RIGHT_EYE),bj.FACE_LANDMARKS_RIGHT_EYEBROW=mj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW`,bj.FACE_LANDMARKS_RIGHT_EYEBROW),bj.FACE_LANDMARKS_RIGHT_IRIS=hj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS`,bj.FACE_LANDMARKS_RIGHT_IRIS),bj.FACE_LANDMARKS_FACE_OVAL=gj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL`,bj.FACE_LANDMARKS_FACE_OVAL),bj.FACE_LANDMARKS_CONTOURS=_j,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS`,bj.FACE_LANDMARKS_CONTOURS),bj.FACE_LANDMARKS_TESSELATION=vj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION`,bj.FACE_LANDMARKS_TESSELATION);var xj=SA([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Sj(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Cj(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function wj(e,t=!0){var n=[];for(let i of e){var r=vC(i);e=[];for(let n of r.h())r=t&&ub(n,1)!=null?ub(n,1)??0:-1,e.push({score:db(n,2)??0,index:r,categoryName:E4(d6(n,3))??``,displayName:E4(d6(n,4))??``});n.push(e)}return n}var Tj=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect`,!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],U(e=this.m=new cT,0,1,t=new _w),this.A=new sT,U(this.m,0,2,this.A),this.G=new oT,U(this.A,0,3,this.G),this.u=new aT,U(this.A,0,2,this.u),this.i=new iT,U(this.m,0,3,this.i),pb(this.u,3,1),W(this.u,2,.5),W(this.A,4,.5),W(this.G,2,.5)}D(){return`GestureRecognizer`}get baseOptions(){return nb(this.m,_w,1)}set baseOptions(e){U(this.m,0,1,e)}C(e){if(`numHands`in e&&pb(this.u,3,e.numHands??1),`minHandDetectionConfidence`in e&&W(this.u,2,e.minHandDetectionConfidence??.5),`minTrackingConfidence`in e&&W(this.A,4,e.minTrackingConfidence??.5),`minHandPresenceConfidence`in e&&W(this.G,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new nT,n=t,r=fE(e.cannedGesturesClassifierOptions,nb(this.i,nT,3)?.i());U(n,0,2,r),U(this.i,0,3,t)}else`cannedGesturesClassifierOptions`in e&&nb(this.i,nT,3)?.h();return e.customGesturesClassifierOptions?(U(n=t=new nT,0,2,r=fE(e.customGesturesClassifierOptions,nb(this.i,nT,4)?.i())),U(this.i,0,4,t)):`customGesturesClassifierOptions`in e&&nb(this.i,nT,4)?.h(),this.v(e)}I(e,t){return Sj(this),ij(this,e,t),Cj(this)}M(e,t,n){return Sj(this),aj(this,e,n,t),Cj(this)}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect`),dC(e,`hand_gestures`),dC(e,`hand_landmarks`),dC(e,`world_hand_landmarks`),dC(e,`handedness`);var t=new eC;l5(t,pT,this.m);var n=new aC;hb(n,2,`mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect`),iC(n,`HAND_GESTURES:hand_gestures`),iC(n,`LANDMARKS:hand_landmarks`),iC(n,`WORLD_LANDMARKS:world_hand_landmarks`),iC(n,`HANDEDNESS:handedness`),n.C(t),lC(e,n),this.h.attachProtoVectorListener(`hand_landmarks`,(e,t)=>{for(let t of e)e=EC(t),this.landmarks.push(gE(e));X(this,t)}),this.h.attachEmptyPacketListener(`hand_landmarks`,e=>{X(this,e)}),this.h.attachProtoVectorListener(`world_hand_landmarks`,(e,t)=>{for(let t of e)e=wC(t),this.worldLandmarks.push(_E(e));X(this,t)}),this.h.attachEmptyPacketListener(`world_hand_landmarks`,e=>{X(this,e)}),this.h.attachProtoVectorListener(`hand_gestures`,(e,t)=>{this.gestures.push(...wj(e,!1)),X(this,t)}),this.h.attachEmptyPacketListener(`hand_gestures`,e=>{X(this,e)}),this.h.attachProtoVectorListener(`handedness`,(e,t)=>{this.handedness.push(...wj(e)),X(this,t)}),this.h.attachEmptyPacketListener(`handedness`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};function Ej(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Tj.prototype.recognizeForVideo=Tj.prototype.M,Tj.prototype.recognize=Tj.prototype.I,Tj.prototype.setOptions=Tj.prototype.C,Tj.createFromModelPath=function(e,t){return nj(Tj,e,t)},Tj.createFromModelBuffer=function(e,t){return tj(Tj,e,t)},Tj.createFromOptions=function(e,t){return ej(Tj,e,t)},Tj.HAND_CONNECTIONS=xj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS`,Tj.HAND_CONNECTIONS);var eM=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect`,!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],U(e=this.i=new sT,0,1,t=new _w),this.u=new oT,U(this.i,0,3,this.u),this.m=new aT,U(this.i,0,2,this.m),pb(this.m,3,1),W(this.m,2,.5),W(this.u,2,.5),W(this.i,4,.5)}D(){return`HandLandmarker`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return`numHands`in e&&pb(this.m,3,e.numHands??1),`minHandDetectionConfidence`in e&&W(this.m,2,e.minHandDetectionConfidence??.5),`minTrackingConfidence`in e&&W(this.i,4,e.minTrackingConfidence??.5),`minHandPresenceConfidence`in e&&W(this.u,2,e.minHandPresenceConfidence??.5),this.v(e)}A(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ij(this,e,t),Ej(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],aj(this,e,n,t),Ej(this)}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect`),dC(e,`hand_landmarks`),dC(e,`world_hand_landmarks`),dC(e,`handedness`);var t=new eC;l5(t,mT,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect`),iC(n,`LANDMARKS:hand_landmarks`),iC(n,`WORLD_LANDMARKS:world_hand_landmarks`),iC(n,`HANDEDNESS:handedness`),n.C(t),lC(e,n),this.h.attachProtoVectorListener(`hand_landmarks`,(e,t)=>{for(let t of e)e=EC(t),this.landmarks.push(gE(e));X(this,t)}),this.h.attachEmptyPacketListener(`hand_landmarks`,e=>{X(this,e)}),this.h.attachProtoVectorListener(`world_hand_landmarks`,(e,t)=>{for(let t of e)e=wC(t),this.worldLandmarks.push(_E(e));X(this,t)}),this.h.attachEmptyPacketListener(`world_hand_landmarks`,e=>{X(this,e)}),this.h.attachProtoVectorListener(`handedness`,(e,t)=>{var n=this.handedness,r=n.push,i=[];for(let t of e){e=vC(t);let n=[];for(let t of e.h())n.push({score:db(t,2)??0,index:ub(t,1)??0,categoryName:E4(d6(t,3))??``,displayName:E4(d6(t,4))??``});i.push(n)}r.call(n,...i),X(this,t)}),this.h.attachEmptyPacketListener(`handedness`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};eM.prototype.detectForVideo=eM.prototype.G,eM.prototype.detect=eM.prototype.A,eM.prototype.setOptions=eM.prototype.C,eM.createFromModelPath=function(e,t){return nj(eM,e,t)},eM.createFromModelBuffer=function(e,t){return tj(eM,e,t)},eM.createFromOptions=function(e,t){return ej(eM,e,t)},eM.HAND_CONNECTIONS=xj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS`,eM.HAND_CONNECTIONS);var tM=SA([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function nM(e){e.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function rM(e){try{if(!e.G)return e.i;e.G(e.i)}finally{tk(e)}}function iM(e,t){e=EC(e),t.push(gE(e))}var aM=class extends sj{constructor(e,t){super(new TA(e,t),`input_frames_image`,null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,U(e=this.m=new vT,0,1,t=new _w),this.M=new oT,U(this.m,0,2,this.M),this.ya=new hT,U(this.m,0,3,this.ya),this.u=new xw,U(this.m,0,4,this.u),this.I=new Tw,U(this.m,0,5,this.I),this.A=new gT,U(this.m,0,6,this.A),this.R=new _T,U(this.m,0,7,this.R),W(this.u,2,.5),W(this.u,3,.3),W(this.I,2,.5),W(this.A,2,.5),W(this.A,3,.3),W(this.R,2,.5),W(this.M,2,.5)}D(){return`HolisticLandmarker`}get baseOptions(){return nb(this.m,_w,1)}set baseOptions(e){U(this.m,0,1,e)}C(e){return`minFaceDetectionConfidence`in e&&W(this.u,2,e.minFaceDetectionConfidence??.5),`minFaceSuppressionThreshold`in e&&W(this.u,3,e.minFaceSuppressionThreshold??.3),`minFacePresenceConfidence`in e&&W(this.I,2,e.minFacePresenceConfidence??.5),`outputFaceBlendshapes`in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),`minPoseDetectionConfidence`in e&&W(this.A,2,e.minPoseDetectionConfidence??.5),`minPoseSuppressionThreshold`in e&&W(this.A,3,e.minPoseSuppressionThreshold??.3),`minPosePresenceConfidence`in e&&W(this.R,2,e.minPosePresenceConfidence??.5),`outputPoseSegmentationMasks`in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),`minHandLandmarksConfidence`in e&&W(this.M,2,e.minHandLandmarksConfidence??.5),this.v(e)}ea(e,t,n){var r=typeof t==`function`?{}:t;return this.G=typeof t==`function`?t:n,nM(this),ij(this,e,r),rM(this)}xa(e,t,n,r){var i=typeof n==`function`?{}:n;return this.G=typeof n==`function`?n:r,nM(this),aj(this,e,i,t),rM(this)}o(){var e=new fC;uC(e,`input_frames_image`),dC(e,`pose_landmarks`),dC(e,`pose_world_landmarks`),dC(e,`face_landmarks`),dC(e,`left_hand_landmarks`),dC(e,`left_hand_world_landmarks`),dC(e,`right_hand_landmarks`),dC(e,`right_hand_world_landmarks`);var t=new eC,n=new sS;hb(n,1,`type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions`),function(e,t){if(t!=null){if(Array.isArray(t))H(e,2,y3(t,0,x3));else{if(!(typeof t==`string`||t instanceof pv||lv(t)))throw Error(`invalid value in Any.value field: `+t+` expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array`);S6(e,2,vy(t,!1),mv())}}}(n,this.m.h());var r=new aC;hb(r,2,`mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph`),lb(r,8,sS,n),rC(r,`IMAGE:input_frames_image`),iC(r,`POSE_LANDMARKS:pose_landmarks`),iC(r,`POSE_WORLD_LANDMARKS:pose_world_landmarks`),iC(r,`FACE_LANDMARKS:face_landmarks`),iC(r,`LEFT_HAND_LANDMARKS:left_hand_landmarks`),iC(r,`LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks`),iC(r,`RIGHT_HAND_LANDMARKS:right_hand_landmarks`),iC(r,`RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks`),r.C(t),lC(e,r),EO(this,e),this.h.attachProtoListener(`pose_landmarks`,(e,t)=>{iM(e,this.i.poseLandmarks),X(this,t)}),this.h.attachEmptyPacketListener(`pose_landmarks`,e=>{X(this,e)}),this.h.attachProtoListener(`pose_world_landmarks`,(e,t)=>{var n=this.i.poseWorldLandmarks;e=wC(e),n.push(_E(e)),X(this,t)}),this.h.attachEmptyPacketListener(`pose_world_landmarks`,e=>{X(this,e)}),this.outputPoseSegmentationMasks&&(iC(r,`POSE_SEGMENTATION_MASK:pose_segmentation_mask`),ek(this,`pose_segmentation_mask`),this.h.sa(`pose_segmentation_mask`,(e,t)=>{this.i.poseSegmentationMasks=[oj(this,e,!0,!this.G)],X(this,t)}),this.h.attachEmptyPacketListener(`pose_segmentation_mask`,e=>{this.i.poseSegmentationMasks=[],X(this,e)})),this.h.attachProtoListener(`face_landmarks`,(e,t)=>{iM(e,this.i.faceLandmarks),X(this,t)}),this.h.attachEmptyPacketListener(`face_landmarks`,e=>{X(this,e)}),this.outputFaceBlendshapes&&(dC(e,`extra_blendshapes`),iC(r,`FACE_BLENDSHAPES:extra_blendshapes`),this.h.attachProtoListener(`extra_blendshapes`,(e,t)=>{var n=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(e=vC(e),n.push(mE(e.h()??[]))),X(this,t)}),this.h.attachEmptyPacketListener(`extra_blendshapes`,e=>{X(this,e)})),this.h.attachProtoListener(`left_hand_landmarks`,(e,t)=>{iM(e,this.i.leftHandLandmarks),X(this,t)}),this.h.attachEmptyPacketListener(`left_hand_landmarks`,e=>{X(this,e)}),this.h.attachProtoListener(`left_hand_world_landmarks`,(e,t)=>{var n=this.i.leftHandWorldLandmarks;e=wC(e),n.push(_E(e)),X(this,t)}),this.h.attachEmptyPacketListener(`left_hand_world_landmarks`,e=>{X(this,e)}),this.h.attachProtoListener(`right_hand_landmarks`,(e,t)=>{iM(e,this.i.rightHandLandmarks),X(this,t)}),this.h.attachEmptyPacketListener(`right_hand_landmarks`,e=>{X(this,e)}),this.h.attachProtoListener(`right_hand_world_landmarks`,(e,t)=>{var n=this.i.rightHandWorldLandmarks;e=wC(e),n.push(_E(e)),X(this,t)}),this.h.attachEmptyPacketListener(`right_hand_world_landmarks`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};aM.prototype.detectForVideo=aM.prototype.xa,aM.prototype.detect=aM.prototype.ea,aM.prototype.setOptions=aM.prototype.C,aM.createFromModelPath=function(e,t){return nj(aM,e,t)},aM.createFromModelBuffer=function(e,t){return tj(aM,e,t)},aM.createFromOptions=function(e,t){return ej(aM,e,t)},aM.HAND_CONNECTIONS=xj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS`,aM.HAND_CONNECTIONS),aM.POSE_CONNECTIONS=tM,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS`,aM.POSE_CONNECTIONS),aM.FACE_LANDMARKS_LIPS=lj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS`,aM.FACE_LANDMARKS_LIPS),aM.FACE_LANDMARKS_LEFT_EYE=uj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE`,aM.FACE_LANDMARKS_LEFT_EYE),aM.FACE_LANDMARKS_LEFT_EYEBROW=dj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW`,aM.FACE_LANDMARKS_LEFT_EYEBROW),aM.FACE_LANDMARKS_LEFT_IRIS=fj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS`,aM.FACE_LANDMARKS_LEFT_IRIS),aM.FACE_LANDMARKS_RIGHT_EYE=pj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE`,aM.FACE_LANDMARKS_RIGHT_EYE),aM.FACE_LANDMARKS_RIGHT_EYEBROW=mj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW`,aM.FACE_LANDMARKS_RIGHT_EYEBROW),aM.FACE_LANDMARKS_RIGHT_IRIS=hj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS`,aM.FACE_LANDMARKS_RIGHT_IRIS),aM.FACE_LANDMARKS_FACE_OVAL=gj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL`,aM.FACE_LANDMARKS_FACE_OVAL),aM.FACE_LANDMARKS_CONTOURS=_j,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS`,aM.FACE_LANDMARKS_CONTOURS),aM.FACE_LANDMARKS_TESSELATION=vj,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION`,aM.FACE_LANDMARKS_TESSELATION);var oM=class extends sj{constructor(e,t){super(new TA(e,t),`input_image`,`norm_rect`,!0),this.m={classifications:[]},U(e=this.i=new xT,0,1,t=new _w)}D(){return`ImageClassifier`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return U(this.i,0,2,fE(e,nb(this.i,uw,2))),this.v(e)}u(e,t){return this.m={classifications:[]},ij(this,e,t),this.m}A(e,t,n){return this.m={classifications:[]},aj(this,e,n,t),this.m}o(){var e=new fC;uC(e,`input_image`),uC(e,`norm_rect`),dC(e,`classifications`);var t=new eC;l5(t,ST,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.image_classifier.ImageClassifierGraph`),rC(n,`IMAGE:input_image`),rC(n,`NORM_RECT:norm_rect`),iC(n,`CLASSIFICATIONS:classifications`),n.C(t),lC(e,n),this.h.attachProtoListener(`classifications`,(e,t)=>{this.m=function(e){var t={classifications:ib(e,rw,1).map(e=>mE(nb(e,gC,4)?.h()??[],ub(e,2)??0,E4(d6(e,3))??``))};return function(e){return e==null?e:typeof e==`bigint`?(n2(e)?e=Number(e):(e=C2(64,e),e=n2(e)?Number(e):String(e)),e):o4(e)?typeof e==`number`?m4(e):v4(e):void 0}(d6(e,2,void 0,x4))!=null&&(t.timestampMs=pE(d6(e,2,void 0,x4)??l6)),t}(iw(e)),X(this,t)}),this.h.attachEmptyPacketListener(`classifications`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};oM.prototype.classifyForVideo=oM.prototype.A,oM.prototype.classify=oM.prototype.u,oM.prototype.setOptions=oM.prototype.C,oM.createFromModelPath=function(e,t){return nj(oM,e,t)},oM.createFromModelBuffer=function(e,t){return tj(oM,e,t)},oM.createFromOptions=function(e,t){return ej(oM,e,t)};var sM=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect`,!0),this.i=new CT,this.embeddings={embeddings:[]},U(e=this.i,0,1,t=new _w)}D(){return`ImageEmbedder`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){var t=this.i,n=nb(this.i,fw,2);return n=n?n6(n):new fw,e.l2Normalize===void 0?`l2Normalize`in e&&H(n,1):H(n,1,i4(e.l2Normalize)),e.quantize===void 0?`quantize`in e&&H(n,2):H(n,2,i4(e.quantize)),U(t,0,2,n),this.v(e)}m(e,t){return ij(this,e,t),this.embeddings}u(e,t,n){return aj(this,e,n,t),this.embeddings}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect`),dC(e,`embeddings_out`);var t=new eC;l5(t,wT,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect`),iC(n,`EMBEDDINGS:embeddings_out`),n.C(t),lC(e,n),this.h.attachProtoListener(`embeddings_out`,(e,t)=>{var n;e=lw(e),this.embeddings=(n=e,{embeddings:ib(n,sw,1).map(e=>{var t={headIndex:ub(e,3)??0,headName:E4(d6(e,4))??``};if(h6(e,1,cw))e=g6(e=fb(e,aw,1,cw),1,r4),t.floatEmbedding=e.slice();else{let n=new Uint8Array;t.quantizedEmbedding=fb(e,ow,2,cw)?.h()?.j()??n}return t}),timestampMs:pE(d6(n,2,void 0,x4)??l6)}),X(this,t)}),this.h.attachEmptyPacketListener(`embeddings_out`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};sM.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=yE(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error(`Cannot compute cosine similarity between quantized and float embeddings.`);e=yE(vE(e.quantizedEmbedding),vE(t.quantizedEmbedding))}return e},sM.prototype.embedForVideo=sM.prototype.u,sM.prototype.embed=sM.prototype.m,sM.prototype.setOptions=sM.prototype.C,sM.createFromModelPath=function(e,t){return nj(sM,e,t)},sM.createFromModelBuffer=function(e,t){return tj(sM,e,t)},sM.createFromOptions=function(e,t){return ej(sM,e,t)};var cM=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach(e=>{e.close()}),this.categoryMask?.close()}};function lM(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function uM(e){try{let t=new cM(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.m)return t;e.m(t)}finally{tk(e)}}cM.prototype.close=cM.prototype.close;var dM=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect`,!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new nE,this.I=new TT,U(this.i,0,3,this.I),U(e=this.i,0,1,t=new _w)}D(){return`ImageSegmenter`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return e.displayNamesLocale===void 0?`displayNamesLocale`in e&&H(this.i,2):H(this.i,2,T4(e.displayNamesLocale)),`outputCategoryMask`in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),`outputConfidenceMasks`in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.v(e)}J(){(function(e){var t=function(e){return ib(e,aC,1)}(e.ga()).filter(e=>(E4(d6(e,1))??``).includes(`mediapipe.tasks.TensorsToSegmentationCalculator`));if(e.u=[],t.length>1)throw Error(`The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.`);t.length===1&&(nb(t[0],eC,7)?.v()?.h()??new Map).forEach((t,n)=>{e.u[Number(n)]=E4(d6(t,1))??``})})(this)}segment(e,t,n){var r=typeof t==`function`?{}:t;return this.m=typeof t==`function`?t:n,lM(this),ij(this,e,r),uM(this)}G(e,t,n,r){var i=typeof n==`function`?{}:n;return this.m=typeof n==`function`?n:r,lM(this),aj(this,e,i,t),uM(this)}A(){return this.u}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect`);var t=new eC;l5(t,rE,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect`),n.C(t),lC(e,n),EO(this,e),this.outputConfidenceMasks&&(dC(e,`confidence_masks`),iC(n,`CONFIDENCE_MASKS:confidence_masks`),ek(this,`confidence_masks`),this.h.ta(`confidence_masks`,(e,t)=>{this.confidenceMasks=e.map(e=>oj(this,e,!0,!this.m)),X(this,t)}),this.h.attachEmptyPacketListener(`confidence_masks`,e=>{this.confidenceMasks=[],X(this,e)})),this.outputCategoryMask&&(dC(e,`category_mask`),iC(n,`CATEGORY_MASK:category_mask`),ek(this,`category_mask`),this.h.sa(`category_mask`,(e,t)=>{this.categoryMask=oj(this,e,!1,!this.m),X(this,t)}),this.h.attachEmptyPacketListener(`category_mask`,e=>{this.categoryMask=void 0,X(this,e)})),dC(e,`quality_scores`),iC(n,`QUALITY_SCORES:quality_scores`),this.h.attachFloatVectorListener(`quality_scores`,(e,t)=>{this.qualityScores=e,X(this,t)}),this.h.attachEmptyPacketListener(`quality_scores`,e=>{this.categoryMask=void 0,X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};dM.prototype.getLabels=dM.prototype.A,dM.prototype.segmentForVideo=dM.prototype.G,dM.prototype.segment=dM.prototype.segment,dM.prototype.setOptions=dM.prototype.C,dM.createFromModelPath=function(e,t){return nj(dM,e,t)},dM.createFromModelBuffer=function(e,t){return tj(dM,e,t)},dM.createFromOptions=function(e,t){return ej(dM,e,t)};var fM={0:0,1:1,2:2,3:3};function pM(){return cO()?void 0:document.createElement(`canvas`)}var mM=class extends nk{constructor(e,t){super(new bO(e,t)),this.u=new hk,this.delegate=`CPU`,this.i=0,this.baseOptions=new _w,this.A=this.m=0}D(){return`InteractiveSegmenter`}get l(){return this.h.l}C(e){return this.delegate=e.baseOptions?.delegate??`CPU`,super.v(e)}G(e){if(this.i===0)throw Error(`Segmenter is not initialized.`);var t;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(t=typeof ImageData<`u`&&e instanceof ImageData)){if(typeof e!=`object`||!e)t=!1;else{t=e.data;var n=e.width,r=e.height;t=Number.isInteger(n)&&n>0&&Number.isInteger(r)&&r>0&&(t instanceof Uint8ClampedArray||t instanceof Uint8Array)}}if(t)t=e.width,n=e.height,e=e.data;else{if([t,n]=uO(e),typeof OffscreenCanvas<`u`)r=new OffscreenCanvas(t,n);else{if(typeof document>`u`)throw Error(`Canvas is not supported in this environment.`);r=document.createElement(`canvas`)}if(r.width=t,r.height=n,!(r=r.getContext(`2d`)))throw Error(`Canvas 2D context is not supported in this environment.`);r.drawImage(e,0,0),e=r.getImageData(0,0,t,n).data}if(!e)throw Error(`Unsupported image source or failed to extract image pixels.`);r=function({Ga:e,width:t,height:n}){if(t<=0||n<=0)throw Error(`Invalid image dimensions: ${t}x${n}. Dimensions must be positive.`);if(e%(t*n)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${e} is not a multiple of the number of pixels (${t*n}).`);if((e/=t*n)!==4&&e!==3&&e!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${e}. Expected 1, 3, or 4.`);return e}({Ga:e.length,width:t,height:n});var i=this.l._malloc(e.length);if(this.l.HEAPU8.set(e,i),this.m=i,!this.l._interactive_segmenter_set_image(this.i,i,t,n,r))throw Error(`Failed to set image on native engine.`)}segment(e){if(this.i===0)throw Error(`Segmenter is not initialized.`);var t=function(e){e=e.map(({isCompleted:e,brushMode:t,point:n})=>{t=fM[t]??0,n=n.map(({x:e,y:t})=>{var n=new iE;return S6(n,1,e==null?e:n4(e),0),S6(n,2,t==null?t:n4(t),0),n});var r=new aE;return S6(r,3,i4(e),!1),S6(r,1,s4(t),0),sb(r,2,n),r});var t=new oE;return sb(t,1,e),sE(t)}(e);e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e);var n=this.l._malloc(12),r=n+4,i=n+8,a=0,o=this.A++;try{if(this.j&&(this.delegate===`GPU`?this.j.la(o):this.j.ka(o)),(a=this.l._interactive_segmenter_segment(this.i,e,t.length,n,r,i))===0)throw Error(`Segmentation failed.`);this.j?.ma(o);let c=this.l.HEAPU32[n/4],l=this.l.HEAPU32[r/4];var s=new Float32Array(this.l.HEAPU8.buffer,a,this.l.HEAPU32[i/4]/4);let u=new Float32Array(s);if(s=c*l,(u instanceof Uint8Array||u instanceof Float32Array)&&u.length!==s)throw Error(`Unsupported channel count: `+u.length/s);return new eA([u],!0,!1,this.h.l.canvas??void 0,this.u,c,l)}finally{e!==0&&this.l._free(e),n!==0&&this.l._free(n),a!==0&&this.l._free(a)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var e=new mw;if(this.delegate===`GPU`){var t=new gS;ob(e,2,hw,t)}else pb(t=new TS,1,4),ob(e,1,hw,t);if(U(this.baseOptions,0,3,e),e=bw(this.baseOptions),t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t),this.i=this.l._interactive_segmenter_create(t,e.length),this.l._free(t),this.i===0)throw Error(`Failed to create native InteractiveSegmenter engine.`);this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function hM(e){var t=e.modelAssetBuffer;if(e=e.modelAssetPath,t&&e)throw Error(`Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.`);if(t instanceof Uint8Array)return t;if(t)return async function(e){for(var t=[],n=0;;){let{done:r,value:i}=await e.read();if(r)break;t.push(i),n+=i.byteLength}e=new Uint8Array(n),n=0;for(let r of t)e.set(r,n),n+=r.byteLength;return e}(t);if(!e)throw Error(`Specify either baseOptions.modelAssetPath or modelAssetBuffer.`);if(!(t=await fetch(e.toString())).ok)throw Error(`Failed to fetch model (${t.status}): ${e}`);return new Uint8Array(await t.arrayBuffer())}function gM(e,t){if(!Number.isInteger(t)||t<=0||t>2**31-1)throw Error(`Cannot allocate ${t} bytes of Wasm memory.`);if(!(e=e._malloc(t)))throw Error(`Failed to allocate ${t} bytes of Wasm memory.`);return e}function _M(e){if(!Number.isInteger(e)||e<-(2**31)||e>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${e}.`)}async function vM(e,t){var n=t.baseOptions??{},r=function(e){if((e??=`GPU`)!==`CPU`&&e!==`GPU`)throw Error(`Unsupported delegate: ${String(e)}`);return e}(n.delegate),i=t.gpuOptions?.device,a=function(e){switch(e){case`NONE`:return 0;case`OBJECT_MASKS`:return 1;case`CATEGORY_MASK`:return 2;default:throw Error(`Unsupported maskType: ${e}`)}}(t.maskType??`OBJECT_MASKS`),o=t.maskColors??[];for(var s of o)if(s.length!==4)throw Error(`Each maskColors entry must be [r, g, b, a].`);if((n=await hM(n)).byteLength===0)throw Error(`The model asset is empty.`);(s=await gO(EM,e.wasmLoaderPath,null,null,{locateFile:t=>t.endsWith(`.wasm`)?e.wasmBinaryPath.toString():t})).delegate=r,s.i=tO(`MaskTracker`,`VIDEO`,s.ha());var c=s.h,l=0,u=0;try{if(r===`GPU`&&i)c.preinitializedWebGPUDevice=i;else if(r===`GPU`){let e=c.preinitializedWebGPUDevice!==void 0;if(!await ak(c))throw Error(`The GPU delegate needs WebGPU on a hardware GPU, which is not available.`);e||(s.u=c.preinitializedWebGPUDevice??null)}if(l=gM(c,n.byteLength),c.HEAPU8.set(n,l),o.length>0)for(u=gM(c,4*o.length*4),i=0;i<o.length;++i)c.HEAPF32.set(o[i],(u>>2)+4*i);let e=await c.ccall(`mask_tracker_create`,`number`,`number number number number number number number`.split(` `),[l,n.byteLength,+(r===`GPU`),a,!1===t.enableRoiTracking?0:1,u,o.length],{async:!0});if(!e)throw Error(`MaskTracker.create failed: ${yM(s)}`);return s.handle=e,s.i.ja(),s}catch(e){try{s.i.close()}finally{bM(s)}throw e}finally{l&&c._free(l),u&&c._free(u)}}function yM(e,t=0){return e.D.splice(t).join(` `)||`Unknown error`}function bM(e){var t=e.u;t&&(e.u=null,(e=e.h).preinitializedWebGPUDevice===t&&(e.preinitializedWebGPUDevice=void 0),(e=typeof(e=globalThis.Module)==`object`&&e!==null?e:null)?.preinitializedWebGPUDevice===t&&(e.preinitializedWebGPUDevice=void 0),t.destroy())}function xM(e,t,n,r,i){var a=e.D.length;if(n=e.h.ccall(n,`number`,r,i),e=yM(e,a),!n)throw Error(`${t} failed: ${e}`)}function SM(e){if(!e.handle||e.m)throw Error(`MaskTracker is closed.`)}function CM(e,t,n,r,i){var a=i.positivePoints??[],o=i.negativePoints??[],s=a.length+o.length,c=0;try{if(s>0){let t=(c=gM(e.h,3*s*4))>>2;for(let n=0;n<a.length;++n)e.h.HEAPF32[t]=a[n].x,e.h.HEAPF32[t+1]=a[n].y,e.h.HEAPF32[t+2]=1,t+=3;for(a=0;a<o.length;++a)e.h.HEAPF32[t]=o[a].x,e.h.HEAPF32[t+1]=o[a].y,e.h.HEAPF32[t+2]=0,t+=3}let l=i.box;xM(e,t,n,`number number number number number number number number number`.split(` `),[e.handle,r,c,s,+!!l,l?l.left:0,l?l.top:0,l?l.right:0,l?l.bottom:0])}finally{c&&e.h._free(c)}}function wM(e,t,n,r,i){var a=i.positiveStrokes??[];i=i.negativeStrokes??[];var o=[...a,...i],s=0;for(var c of o)s+=c.points.length;var l=c=0;try{o.length>0&&(c=gM(e.h,4*o.length)),s>0&&(l=gM(e.h,2*s*4)),s=l>>2;for(let t=0;t<o.length;++t){let n=o[t].points;e.h.HEAP32[(c>>2)+t]=n.length;for(let t of n)e.h.HEAPF32[s]=t.x,e.h.HEAPF32[s+1]=t.y,s+=2}xM(e,t,n,`number number number number number number`.split(` `),[e.handle,r,l,c,a.length,i.length])}finally{c&&e.h._free(c),l&&e.h._free(l)}}function TM(e){if(!e.H){e.H=!0;try{if(e.j&&(e.h._free(e.j),e.j=0,e.F=0),e.handle){let t=e.handle;e.handle=0,e.h.ccall(`mask_tracker_close`,null,[`number`],[t])}}finally{try{e.i?.ia(),e.i?.close()}finally{bM(e)}}}}mM.prototype.close=mM.prototype.close,mM.prototype.segment=mM.prototype.segment,mM.prototype.setImage=mM.prototype.G,mM.prototype.setOptions=mM.prototype.C,mM.createFromModelPath=async function(e,t){var{O:n,value:r}=await TE(e,t,()=>CE());return SO(mM,pM(),n,{baseOptions:{modelAssetPath:r}})},mM.createFromModelBuffer=async function(e,t){var{O:n,value:r}=await TE(e,t,()=>CE());return SO(mM,pM(),n,{baseOptions:{modelAssetBuffer:r}})},mM.createFromOptions=async function(e,t){var{O:n,value:r}=await TE(e,t,()=>CE());return e=r.canvas??pM(),SO(mM,e,n,r)};var EM=class{constructor(e){this.handle=0,this.delegate=`GPU`,this.J=0,this.u=null,this.U=new xE,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=e,this.h.errorListener=(e,t)=>{this.D.push(t)}}G(e,t){SM(this),_M(e),CM(this,`addObject(${e})`,`mask_tracker_add_object`,e,t)}L(e,t){SM(this),_M(e),wM(this,`addObjectFromStrokes(${e})`,`mask_tracker_add_object_from_strokes`,e,t)}ca(e,t){SM(this),_M(e),CM(this,`updateObject(${e})`,`mask_tracker_update_object`,e,t)}ea(e,t){SM(this),_M(e),wM(this,`updateObjectFromStrokes(${e})`,`mask_tracker_update_object_from_strokes`,e,t)}M(){return SM(this),this.h.ccall(`mask_tracker_supports_strokes`,`number`,[`number`],[this.handle])!==0}I(e){SM(this),_M(e),xM(this,`removeObject(${e})`,`mask_tracker_remove_object`,[`number`,`number`],[this.handle,e])}K(){SM(this),xM(this,`reset()`,`mask_tracker_reset`,[`number`],[this.handle])}async R(e,t){if(SM(this),!Number.isFinite(t)||Math.abs(t)>2**53-1)throw Error(`timestampMs must be a finite number, got ${t}.`);var n=function(e,t){if(typeof ImageData<`u`?t instanceof ImageData:`data`in t)return t;var n=typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?t.videoWidth:t.width,r=typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?t.videoHeight:t.height;if(n<=0||r<=0)throw Error(`Input video/canvas has zero dimensions.`);if(!e.o){if(typeof document<`u`){var i=document.createElement(`canvas`);e.o=i,e.v=i.getContext(`2d`,{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>`u`)throw Error(`Canvas is not supported in this environment.`);i=new OffscreenCanvas(n,r),e.o=i,e.v=i.getContext(`2d`,{willReadFrequently:!0})}}if(e.o.width===n&&e.o.height===r||(e.o.width=n,e.o.height=r),!e.v)throw Error(`Failed to obtain 2D canvas context.`);return e.v.clearRect(0,0,n,r),e.v.drawImage(t,0,0,n,r),e.v.getImageData(0,0,n,r)}(this,e);e=n.width;var r=n.height,i=n.data,a=i.byteLength;if(!(i instanceof Uint8ClampedArray)||e<=0||r<=0||a!==e*r*4)throw Error(`The input image must hold 8-bit RGBA pixels.`);return await async function(e,t){return new Promise((n,r)=>{e.j.push(()=>{t().then(n,r).finally(()=>{e.h=!1,bE(e)})}),bE(e)})}(this.U,()=>async function(e,t,n){SM(e);var r=t.width,i=t.height,a=(t=t.data).byteLength;a>e.F&&(e.j&&(e.h._free(e.j),e.j=0,e.F=0),e.j=gM(e.h,a),e.F=a),e.h.HEAPU8.set(t,e.j),e.A=!0;try{var o=e.J++;e.delegate===`GPU`?e.i?.la(o):e.i?.ka(o);try{var s=await e.h.ccall(`mask_tracker_track_for_video`,`number`,`number number number number number number`.split(` `),[e.handle,e.j,a,r,i,n],{async:!0})}catch(t){throw e.D.length=0,t}if(!s)throw Error(`trackForVideo() failed: ${yM(e)}`);e.D.length=0,e.i?.ma(o);let t=e.h.ccall(`mask_tracker_result_object_count`,`number`,[`number`],[e.handle]),c=e.h.ccall(`mask_tracker_result_mask_width`,`number`,[`number`],[e.handle]),l=e.h.ccall(`mask_tracker_result_mask_height`,`number`,[`number`],[e.handle]),u=gM(e.h,28);r=u+4,i=[];try{for(o=0;o<t;++o){if(!e.h.ccall(`mask_tracker_result_object_meta`,`number`,[`number`,`number`,`number`,`number`],[e.handle,o,u,r]))throw Error(`trackForVideo() failed to read object ${o}.`);s=r>>2;let t,n=e.h.ccall(`mask_tracker_result_object_mask_ptr`,`number`,[`number`,`number`],[e.handle,o]);if(n&&c>0&&l>0){let r=new Uint8ClampedArray(c*l*4);r.set(e.h.HEAPU8.subarray(n,n+r.length)),t=new ImageData(r,c,l)}i.push({id:e.h.HEAP32[u>>2],score:e.h.HEAPF32[s],iouPrediction:e.h.HEAPF32[s+1],boundingBox:{left:e.h.HEAPF32[s+2],top:e.h.HEAPF32[s+3],right:e.h.HEAPF32[s+4],bottom:e.h.HEAPF32[s+5]},mask:t})}}finally{e.h._free(u)}let d,f=e.h.ccall(`mask_tracker_result_category_mask_ptr`,`number`,[`number`],[e.handle]);if(f&&c>0&&l>0){let t=new Uint8ClampedArray(c*l*4);t.set(e.h.HEAPU8.subarray(f,f+t.length)),d=new ImageData(t,c,l)}return{objects:i,categoryMask:d,timestampMs:n}}finally{if(e.A=!1,e.m)try{TM(e)}catch(e){console.error(`MaskTracker.close() failed:`,e)}}}(this,n,t))}close(){this.m||(this.m=!0,this.A||TM(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey==`function`)try{let e=this.h._mediapipeLoggerGetEncodedApiKey();return e?atob(this.h.UTF8ToString(e)):void 0}catch{}}};EM.prototype.close=EM.prototype.close,EM.prototype.trackForVideo=EM.prototype.R,EM.prototype.reset=EM.prototype.K,EM.prototype.removeObject=EM.prototype.I,EM.prototype.supportsStrokes=EM.prototype.M,EM.prototype.updateObjectFromStrokes=EM.prototype.ea,EM.prototype.updateObject=EM.prototype.ca,EM.prototype.addObjectFromStrokes=EM.prototype.L,EM.prototype.addObject=EM.prototype.G,EM.createFromModelBuffer=function(e,t,n=`GPU`){return vM(e,{baseOptions:{modelAssetBuffer:t,delegate:n}})},EM.createFromModelPath=function(e,t,n=`GPU`){return vM(e,{baseOptions:{modelAssetPath:t,delegate:n}})},EM.createFromOptions=vM;var eN=class extends sj{constructor(e,t){super(new TA(e,t),`input_frame_gpu`,`norm_rect`,!1),this.m={detections:[]},U(e=this.i=new cE,0,1,t=new _w)}D(){return`ObjectDetector`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return e.displayNamesLocale===void 0?`displayNamesLocale`in e&&H(this.i,2):H(this.i,2,T4(e.displayNamesLocale)),e.maxResults===void 0?`maxResults`in e&&H(this.i,3):pb(this.i,3,e.maxResults),e.scoreThreshold===void 0?`scoreThreshold`in e&&H(this.i,4):W(this.i,4,e.scoreThreshold),e.categoryAllowlist===void 0?`categoryAllowlist`in e&&H(this.i,5):gb(this.i,5,e.categoryAllowlist),e.categoryDenylist===void 0?`categoryDenylist`in e&&H(this.i,6):gb(this.i,6,e.categoryDenylist),this.v(e)}u(e,t){return this.m={detections:[]},ij(this,e,t),this.m}A(e,t,n){return this.m={detections:[]},aj(this,e,n,t),this.m}o(){var e=new fC;uC(e,`input_frame_gpu`),uC(e,`norm_rect`),dC(e,`detections`);var t=new eC;l5(t,lE,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.ObjectDetectorGraph`),rC(n,`IMAGE:input_frame_gpu`),rC(n,`NORM_RECT:norm_rect`),iC(n,`DETECTIONS:detections`),n.C(t),lC(e,n),this.h.attachProtoVectorListener(`detections`,(e,t)=>{for(let t of e)e=SC(t),this.m.detections.push(hE(e));X(this,t)}),this.h.attachEmptyPacketListener(`detections`,e=>{X(this,e)}),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};eN.prototype.detectForVideo=eN.prototype.A,eN.prototype.detect=eN.prototype.u,eN.prototype.setOptions=eN.prototype.C,eN.createFromModelPath=function(e,t){return nj(eN,e,t)},eN.createFromModelBuffer=function(e,t){return tj(eN,e,t)},eN.createFromOptions=function(e,t){return ej(eN,e,t)};var tN=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(e=>{e.close()})}};function nN(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function rN(e){try{let t=new tN(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{tk(e)}}tN.prototype.close=tN.prototype.close;var iN=class extends sj{constructor(e,t){super(new TA(e,t),`image_in`,`norm_rect`,!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,U(e=this.i=new uE,0,1,t=new _w),this.A=new _T,U(this.i,0,3,this.A),this.m=new gT,U(this.i,0,2,this.m),pb(this.m,4,1),W(this.m,2,.5),W(this.A,2,.5),W(this.i,4,.5)}D(){return`PoseLandmarker`}get baseOptions(){return nb(this.i,_w,1)}set baseOptions(e){U(this.i,0,1,e)}C(e){return`numPoses`in e&&pb(this.m,4,e.numPoses??1),`minPoseDetectionConfidence`in e&&W(this.m,2,e.minPoseDetectionConfidence??.5),`minTrackingConfidence`in e&&W(this.i,4,e.minTrackingConfidence??.5),`minPosePresenceConfidence`in e&&W(this.A,2,e.minPosePresenceConfidence??.5),`outputSegmentationMasks`in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.v(e)}G(e,t,n){var r=typeof t==`function`?{}:t;return this.u=typeof t==`function`?t:n,nN(this),ij(this,e,r),rN(this)}I(e,t,n,r){var i=typeof n==`function`?{}:n;return this.u=typeof n==`function`?n:r,nN(this),aj(this,e,i,t),rN(this)}o(){var e=new fC;uC(e,`image_in`),uC(e,`norm_rect`),dC(e,`normalized_landmarks`),dC(e,`world_landmarks`),dC(e,`segmentation_masks`);var t=new eC;l5(t,dE,this.i);var n=new aC;hb(n,2,`mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph`),rC(n,`IMAGE:image_in`),rC(n,`NORM_RECT:norm_rect`),iC(n,`NORM_LANDMARKS:normalized_landmarks`),iC(n,`WORLD_LANDMARKS:world_landmarks`),n.C(t),lC(e,n),EO(this,e),this.h.attachProtoVectorListener(`normalized_landmarks`,(e,t)=>{this.landmarks=[];for(let t of e)e=EC(t),this.landmarks.push(gE(e));X(this,t)}),this.h.attachEmptyPacketListener(`normalized_landmarks`,e=>{this.landmarks=[],X(this,e)}),this.h.attachProtoVectorListener(`world_landmarks`,(e,t)=>{this.worldLandmarks=[];for(let t of e)e=wC(t),this.worldLandmarks.push(_E(e));X(this,t)}),this.h.attachEmptyPacketListener(`world_landmarks`,e=>{this.worldLandmarks=[],X(this,e)}),this.outputSegmentationMasks&&(iC(n,`SEGMENTATION_MASK:segmentation_masks`),ek(this,`segmentation_masks`),this.h.ta(`segmentation_masks`,(e,t)=>{this.segmentationMasks=e.map(e=>oj(this,e,!0,!this.u)),X(this,t)}),this.h.attachEmptyPacketListener(`segmentation_masks`,e=>{this.segmentationMasks=[],X(this,e)})),e=e.h(),this.setGraph(new Uint8Array(e),!0)}};iN.prototype.detectForVideo=iN.prototype.I,iN.prototype.detect=iN.prototype.G,iN.prototype.setOptions=iN.prototype.C,iN.createFromModelPath=function(e,t){return nj(iN,e,t)},iN.createFromModelBuffer=function(e,t){return tj(iN,e,t)},iN.createFromOptions=function(e,t){return ej(iN,e,t)},iN.POSE_CONNECTIONS=tM,m0(`module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS`,iN.POSE_CONNECTIONS);var aN=e=>`./models/${e}`,oN=null;function sN(){return(oN??=(async()=>{let e=await wE.forVisionTasks(`./wasm`),t=e=>e(`GPU`).catch(()=>e(`CPU`));return{hand:await t(t=>eM.createFromOptions(e,{baseOptions:{modelAssetPath:aN(`hand_landmarker.task`),delegate:t},runningMode:`VIDEO`,numHands:1,minHandDetectionConfidence:.4,minHandPresenceConfidence:.4,minTrackingConfidence:.4})),face:await t(t=>bj.createFromOptions(e,{baseOptions:{modelAssetPath:aN(`face_landmarker.task`),delegate:t},runningMode:`VIDEO`,numFaces:1,outputFaceBlendshapes:!0})),person:await t(t=>dM.createFromOptions(e,{baseOptions:{modelAssetPath:aN(`selfie_segmenter.tflite`),delegate:t},runningMode:`VIDEO`,outputConfidenceMasks:!0,outputCategoryMask:!1}))}})()).catch(()=>{oN=null}),oN}var cN=class{video;onLost;trackers=null;stream=null;lastFrame=-1;notBefore=0;turn=0;count=1;constructor(e,t){this.video=e,this.onLost=t}get open(){return this.stream!==null}async start(){if(!navigator.mediaDevices)throw new DOMException(``,`SecurityError`);let e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:`user`,width:{ideal:960},height:{ideal:720},frameRate:{ideal:30}}});this.stream=e,e.getVideoTracks()[0].addEventListener(`ended`,()=>{this.stream===e&&(this.stop(),this.onLost())}),this.video.srcObject=e,await this.video.play(),this.trackers=await sN()}watch(e){this.trackers&&e!==this.count&&(this.count=e,this.trackers.hand.setOptions({numHands:e}))}stop(){this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.video.srcObject=null}poll(e,t){let n=this.video,r=this.trackers;if(!r||!this.stream||n.readyState<2||n.currentTime===this.lastFrame||e<this.notBefore)return null;this.lastFrame=n.currentTime;let i=performance.now(),a={};if(this.turn++,t.person&&this.turn%2)r.person.segmentForVideo(n,i,e=>{let t=e.confidenceMasks?.at(-1);t&&(a.person={data:t.getAsFloat32Array().slice(),width:t.width,height:t.height})});else if(t.mouth&&this.turn%2){let e=r.face.detectForVideo(n,i),t=e.faceLandmarks[0],o=Object.fromEntries((e.faceBlendshapes[0]?.categories??[]).map(e=>[e.categoryName,e.score]));a.mouth=t?{x:(t[13].x+t[14].x)/2,y:(t[13].y+t[14].y)/2,blowing:Math.max(o.mouthPucker??0,o.mouthFunnel??0)>.6||(o.jawOpen??0)>.35}:null}else{let e=r.hand.detectForVideo(n,i);a.hands=e.landmarks.map((t,n)=>({points:t,shape:function(e){if(e.length<21)return null;let t=T_(e[0],e[9]);return t>0?[...E_.map(t=>{let n=T_(e[t],e[t+1])+T_(e[t+1],e[t+2])+T_(e[t+2],e[t+3]);return(T_(e[t],e[t+3])/n-.68)/.24}),T_(e[4],e[8])/t,T_(e[4],e[5])/t]:null}(e.worldLandmarks[n]),facing:function(e){if(e.length<21)return 1;let t=[e[5].x-e[0].x,e[5].y-e[0].y,e[5].z-e[0].z],n=[e[17].x-e[0].x,e[17].y-e[0].y,e[17].z-e[0].z],r=[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]];return Math.abs(r[2])/(Math.hypot(...r)||1)}(e.worldLandmarks[n])}))}let o=performance.now()-i;return this.notBefore=o>20?e+o*1.6:0,a}},lN=110,uN=260,dN=4e3,fN=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function pN({shape:e,facing:t},n={}){if(!e)return null;let r=[0,1,2,3].map(t=>a1(e,t,n));if(r[0]>.6&&r[1]>.6&&r[2]<.45&&r[3]<.45)return`bolt`;let i=r.filter(e=>e>.62).length;if(i===4||i===3&&t<.6)return t>.72?`fire`:t<.52?`blade`:null;let a=(r[0]+r[1]+r[2]+r[3])/4;return a>.2&&a<.85&&r.filter(e=>e>.05&&e<.95).length>=3?`claw`:`none`}var mN=class{profile={};loadTime=.95;boltTime=3.4;beam=null;beamReady=!1;list=[];nextId=1;last=0;beamSeen=0;beamEnd=0;get tracks(){return this.list}get twinBolt(){let[e,t]=this.list;return!!e&&!!t&&e.weapon===`bolt`&&t.weapon===`bolt`&&fN(e,t)<1.8*Math.max(e.size,t.size)}get twinFire(){let[e,t]=this.list;return!!e&&!!t&&e.weapon===`fire`&&t.weapon===`fire`}get zaps(){if(this.beam?.firing)return[];let e=this.list.filter(e=>e.weapon===`bolt`&&!e.dry);return this.twinBolt&&e.length===2?[{x:(_N(e[0]).x+_N(e[1]).x)/2,y:(_N(e[0]).y+_N(e[1]).y)/2,big:!0}]:e.map(e=>({..._N(e),big:!1}))}see(e,t){let n=Math.min(.12,Math.max(.001,(t-this.last)/1e3));this.last=t;let r=[];if(this.follow(e,t,n,r),this.handleBeam(t,n,r))return r;for(let e of this.list)e.shown&&this.swing(e,t,r),e.weapon===`bolt`&&!e.dry?(e.juice-=n/this.boltTime,e.juice<=0&&(e.juice=0,e.dry=!0)):(e.juice=Math.min(1,e.juice+n/2.2),e.juice>.35&&(e.dry=!1)),e.weapon===`fire`?t>e.rest&&(e.charge=Math.min(1,e.charge+n/this.loadTime)):e.charge=0,e.charge<1&&(e.full=t);return this.push(t,r),r}follow(e,t,n,r){let i=e.filter(e=>e.points.length>=21).slice(0,2),a=e=>({x:e.points[9].x,y:e.points[9].y}),o=(e,t)=>fN({x:e.x+e.vx*n*.8,y:e.y+e.vy*n*.8},a(t))/e.size,s=[];if(this.list.length===2&&i.length===2){let[e,t]=this.list,[n,r]=i;s.push(...o(e,n)+o(t,r)<=o(e,r)+o(t,n)?[[e,n],[t,r]]:[[e,r],[t,n]])}else{let e=[...this.list];for(let t of i)e.sort((e,n)=>o(e,t)-o(n,t)),e[0]&&o(e[0],t)<5&&s.push([e.shift(),t])}for(let e of this.list)e.shown=!1;for(let[e,r]of s)this.move(e,r,t,n);for(let e of this.list)!e.shown&&e.swing&&!e.swing.cut&&e.swing.far>.5&&t>e.cool&&this.cut(e,t,r);this.list=this.list.filter(e=>t-e.seen<=uN);for(let e of i)if(!s.some(([,t])=>t===e)&&this.list.length<2){let n={...a(e),id:this.nextId++,vx:0,vy:0,size:hN(e),usual:hN(e),weapon:`none`,want:`none`,since:t,points:e.points,dir:gN(e),charge:0,juice:1,dry:!1,cool:0,rest:0,full:t,seen:t,shown:!0,swing:null};this.list.push(n)}}move(e,t,n,r){let{x:i,y:a}=t.points[9],o=Math.max(r,(n-e.seen)/1e3);e.vx=(i-e.x)/o,e.vy=(a-e.y)/o,e.x=i,e.y=a,e.size+=(hN(t)-e.size)*.55,e.usual+=(e.size-e.usual)*(1-Math.exp(-r/.6)),e.points=t.points,e.dir=gN(t),e.seen=n,e.shown=!0;let s=pN(t,this.profile)??e.weapon;s!==e.want&&(e.want=s,e.since=n);let c=this.speed(e)>5&&e.weapon!==`none`?260:lN;e.want!==e.weapon&&n-e.since>=c&&(e.weapon=e.want)}speed(e){return Math.hypot(e.vx,e.vy)/e.size}swing(e,t,n){let r=this.speed(e),i=e.weapon===`blade`||e.weapon===`fire`,a=e.weapon===`fire`&&e.charge>.4?10:6;if(!i||r<(e.swing?3.5:a))e.swing=null;else{if(e.swing){let t=e.x-e.swing.x,n=e.y-e.swing.y;t*e.vx+n*e.vy<0&&(e.swing=null)}e.swing??={x:e.x-e.vx/30,y:e.y-e.vy/30,far:0,cut:!1},e.swing.far=Math.hypot(e.x-e.swing.x,e.y-e.swing.y)/e.size,!e.swing.cut&&e.swing.far>1.1&&t>e.cool&&this.cut(e,t,n)}}cut(e,t,n){let r=e.swing,i=e.x-r.x,a=e.y-r.y,o=Math.hypot(i,a)||1;i/=o,a/=o,r.cut=!0,e.cool=t+200,e.charge=0,e.rest=t+250,n.push({type:`slash`,x:e.x+i*e.size*.5,y:e.y+a*e.size*.5,dx:i,dy:a})}pushed(e){return e.shown&&e.size>e.usual*1.15}push(e,t){let n=this.list.filter(e=>e.weapon===`fire`&&e.shown&&e.charge>.2),r=t=>this.pushed(t)&&this.speed(t)<7||t.charge>=1&&e-t.full>350;if(!n.some(r))return;let i=this.twinFire&&n.length===2?n:n.filter(r),a=i.length;t.push({type:`throw`,big:a===2,charge:i.reduce((e,t)=>e+t.charge,0)/a,x:i.reduce((e,t)=>e+t.x,0)/a,y:i.reduce((e,t)=>e+t.y,0)/a});for(let t of i)t.charge=0,t.rest=e+450,t.usual=t.size}handleBeam(e,t,n){let r=this.list.filter(e=>e.shown),i=()=>({x:r.reduce((e,t)=>e+t.x,0)/r.length,y:r.reduce((e,t)=>e+t.y,0)/r.length});if(this.beam?.firing){r.length&&(Object.assign(this.beam,i()),this.beamSeen=e),this.beam.level=Math.max(0,(this.beamEnd-e)/dN),(e>this.beamEnd||e-this.beamSeen>700)&&(this.beam=null);for(let t of this.list)t.charge=0,t.swing=null,t.rest=e+400;return!0}let a=r.filter(e=>e.weapon===`claw`),o=a.length===2&&fN(a[0],a[1])<2.8*Math.max(a[0].size,a[1].size);return this.beamReady&&(o||a.length===1&&r.length===1)&&(this.beam??={level:0,firing:!1,two:o,...i()},Object.assign(this.beam,i()),this.beam.two||=o,this.beam.level=Math.min(1,this.beam.level+t/(this.beam.two?.9:1.3)),this.beamSeen=e),this.beam?(this.beam.level>=1&&r.some(e=>this.pushed(e)||e.weapon===`fire`)?(this.beam.firing=!0,this.beamEnd=e+dN,this.beamSeen=e,this.beamReady=!1,n.push({type:`beam`,big:this.beam.two})):e-this.beamSeen>600&&(this.beam=null),!0):!1}},hN=({points:e})=>Math.max(1,fN(e[0],e[9]),fN(e[5],e[17])*1.25),gN=({points:e})=>{let t=fN(e[0],e[12])||1;return{x:(e[12].x-e[0].x)/t,y:(e[12].y-e[0].y)/t}},_N=e=>({x:(e.points[8].x+e.points[12].x)/2,y:(e.points[8].y+e.points[12].y)/2}),vN={blade:[.74,.56,1],bolt:[.45,.75,1],fire:[1,.45,.12],claw:[1,.32,.55],none:[.6,.62,.8]},yN=([e,t,n],r)=>`rgba(${Math.round(e*255)},${Math.round(t*255)},${Math.round(n*255)},${Math.max(0,r)})`,bN=(e,t)=>e+Math.random()*(t-e);function xN(e,t,n,r){e.beginPath(),t.forEach((i,a)=>{if(!a){e.moveTo(i.x,i.y);return}let o=t[a-1],s=Math.max(2,Math.round(Math.hypot(i.x-o.x,i.y-o.y)/r));for(let t=1;t<=s;t++){let r=t/s,a=t<s?n:0;e.lineTo(o.x+(i.x-o.x)*r+bN(-a,a),o.y+(i.y-o.y)*r+bN(-a,a))}})}function SN(e,t,n,r,i=1){for(let a=0;a<2;a++)xN(e,t,n*1.7,n*4),e.strokeStyle=yN(r,.35*i),e.lineWidth=n*3,e.stroke(),e.strokeStyle=`rgba(255,255,255,${.9*i})`,e.lineWidth=n*(a?.45:.9),e.stroke()}function CN(e,t,n,r,i,a,o=1){let s=e.createRadialGradient(t,n,0,t,n,r*1.7);s.addColorStop(0,`rgba(255,250,215,${o})`),s.addColorStop(.32,yN(a,.9*o)),s.addColorStop(1,yN(a,0)),e.fillStyle=s,e.beginPath(),e.arc(t,n,r*1.7,0,7),e.fill();for(let s=0;s<9;s++){let c=s*.698+i*(s%2?2.3:-1.7),l=r*(.62+.2*Math.sin(i*9+s*2)),u=r*.42,d=t+Math.cos(c)*l,f=n+Math.sin(c)*l-r*.1,p=e.createRadialGradient(d,f,0,d,f,u);p.addColorStop(0,yN(a,.6*o)),p.addColorStop(1,yN(a,0)),e.fillStyle=p,e.beginPath(),e.arc(d,f,u,0,7),e.fill()}}var wN=class{canvas;c;ratio=1;trails=new Map;gear=null;constructor(e){this.canvas=e,this.c=e.getContext(`2d`)}resize(e,t){this.ratio=Math.min(devicePixelRatio,1.5),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.canvas.width=Math.round(e*this.ratio),this.canvas.height=Math.round(t*this.ratio),this.trails.clear()}frame(e,t,n){let{c:r}=this;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,this.canvas.width,this.canvas.height),r.setTransform(this.ratio,0,0,this.ratio,0,0),r.globalCompositeOperation=`lighter`,r.lineCap=r.lineJoin=`round`;let[i,a]=e.tracks;if(e.beam)this.beam(e,n);else{for(let i of e.tracks)if(i.weapon===`blade`&&this.blade(i,t),i.weapon===`bolt`||i.weapon===`fire`){let t=this.wand(i);i.weapon===`bolt`?this.spark(i,t):i.charge>.02&&!e.twinFire&&CN(r,t.x,t.y,i.size*(.18+.5*i.charge),n,vN.fire,.9)}if(e.twinFire){let e=(i.charge+a.charge)/2,t=(i.x+a.x)/2,o=(i.y+a.y)/2-i.size*.9;e>.02&&CN(r,t,o,i.size*(.3+.95*e),n,vN.fire)}e.twinBolt&&e.zaps.length&&SN(r,[_N(i),_N(a)],i.size*.07,vN.bolt)}for(let t of[...this.trails.keys()])e.tracks.some(e=>e.id===t)||this.trails.delete(t);r.globalCompositeOperation=`source-over`}hold(e,t,n,r){let{c:i}=this;i.save(),i.globalCompositeOperation=`source-over`,i.translate(t.x,t.y),i.rotate(Math.atan2(n.x,-n.y)),i.scale(r,r),o0(i,e),i.restore()}blade(e,t){let{c:n}=this,{dir:r,size:i}=e,a=i*2.7,o={x:e.x+r.x*i*.1,y:e.y+r.y*i*.1},s={x:e.x+r.x*a,y:e.y+r.y*a},c=this.trails.get(e.id)??[];for(let e of c)e.age+=t;for(c.push({base:o,end:s,age:0});c.length>1&&c[0].age>.16;)c.shift();this.trails.set(e.id,c);for(let e=1;e<c.length;e++){let t=c[e-1],r=c[e];n.fillStyle=yN(vN.blade,.5*(1-r.age/.16)),n.beginPath(),n.moveTo(t.base.x,t.base.y),n.lineTo(t.end.x,t.end.y),n.lineTo(r.end.x,r.end.y),n.lineTo(r.base.x,r.base.y),n.fill()}n.save(),n.shadowColor=yN(vN.blade,1),n.shadowBlur=i*.3,this.gear&&this.hold(this.gear.sword,o,r,a/100),n.restore()}wand(e){let{dir:t,size:n}=e,r={x:e.x-t.x*n*.1,y:e.y-t.y*n*.1},i=n*.021;return this.gear&&this.hold(this.gear.wand,r,t,i),{x:r.x+t.x*i*88,y:r.y+t.y*i*88}}spark(e,t){let n=e.points,r=.25+.75*e.juice;e.juice>.02&&(SN(this.c,[n[8],t],e.size*.03,vN.bolt,r),SN(this.c,[n[12],t],e.size*.03,vN.bolt,r)),this.c.strokeStyle=yN(vN.bolt,.9),this.c.lineWidth=4,this.c.beginPath(),this.c.arc(t.x,t.y,e.size*.32,-Math.PI/2,-Math.PI/2+e.juice*Math.PI*2),this.c.stroke()}beam(e,t){let{c:n}=this,r=e.beam,i=e.tracks[0]?.size??80,a=r.two?1:.6;if(!r.firing){for(let e=0;e<14;e++){let a=1-(t*1.6+e/14)%1,o=e*2.4+t,s=i*2.4*a;n.strokeStyle=yN(vN.claw,.8*(1-a)),n.lineWidth=3,n.beginPath(),n.moveTo(r.x+Math.cos(o)*s,r.y+Math.sin(o)*s),n.lineTo(r.x+Math.cos(o)*s*.75,r.y+Math.sin(o)*s*.75),n.stroke()}CN(n,r.x,r.y,i*(.2+.6*r.level)*a*(r.level>=1?1+.08*Math.sin(t*40):1),t*1.8,vN.claw);return}let o=Math.min(1,r.level*8);CN(n,r.x,r.y,i*(1.9+.12*Math.sin(t*50))*a,t*3,vN.claw,o);for(let e=0;e<3;e++){let s=(t*2.2+e/3)%1;n.strokeStyle=yN(vN.claw,.7*(1-s)*o),n.lineWidth=14*(1-s)+2,n.beginPath(),n.arc(r.x,r.y,i*a*(1+4*s),0,7),n.stroke()}}},TN=class extends c_{zombies=Object.fromEntries([`walker`,`runner`,`brute`,`spitter`,`bloater`,`king`].map(e=>[e,function(e){let t=document.createElement(`canvas`);t.width=t.height=200;let n=t.getContext(`2d`),[r,i,a,o]={walker:[`#8fbf63`,`#5f8a42`,`#6b4a63`,`#4c3347`],runner:[`#c3c96a`,`#8d9343`,`#a8483d`,`#74302a`],brute:[`#6fa58a`,`#467561`,`#4a5a7d`,`#333f5a`],spitter:[`#b7e04a`,`#7fa327`,`#3f6b4a`,`#2a4a33`],bloater:[`#d08a9c`,`#96566a`,`#7a5a35`,`#553d22`],king:[`#9a86c9`,`#65538f`,`#7a1f3a`,`#4d1226`]}[e];n.translate(100,100),n.lineWidth=6,n.strokeStyle=`#0b0c1a`,n.lineJoin=n.lineCap=`round`;let s=e=>{n.fillStyle=e,n.fill(),n.stroke()},c=(e,t)=>{n.beginPath(),n.moveTo(4,e-8),n.lineTo(56,e-14),n.lineTo(76,e-20),n.lineTo(80,e-8),n.lineTo(72,e),n.lineTo(80,e+6),n.lineTo(56,e+5),n.lineTo(4,e+12),n.closePath(),s(t)},l=e===`bloater`?1.65:e===`king`?1.3:e===`brute`?1.25:e===`runner`?.85:1;c(6,i),n.beginPath(),n.moveTo(-26*l,-6),n.lineTo(22*l,-6),n.lineTo(28*l,54),n.lineTo(16*l,46),n.lineTo(6*l,60),n.lineTo(-6*l,47),n.lineTo(-18*l,60),n.lineTo(-30*l,50),n.closePath(),s(a),n.fillStyle=o,n.beginPath(),n.moveTo(-14*l,14),n.lineTo(4,20),n.lineTo(-8,32),n.closePath(),n.fill(),n.beginPath(),n.moveTo(-30,-36),n.quadraticCurveTo(-30,-78,6,-78),n.quadraticCurveTo(38,-76,36,-42),n.lineTo(34,-14),n.quadraticCurveTo(10,0,-20,-10),n.closePath(),s(r),n.fillStyle=i,n.beginPath(),n.ellipse(-14,-56,11,8,-.4,0,7),n.fill();for(let[e,t,r]of[[8,-46,11],[29,-48,7]])n.beginPath(),n.arc(e,t,r,0,7),n.lineWidth=4,s(`#fdf6d8`),n.fillStyle=`#c22f2f`,n.beginPath(),n.arc(e+3,t+1,r*.38,0,7),n.fill();if(n.lineWidth=4,n.beginPath(),n.moveTo(2,-25),n.lineTo(32,-28),n.lineTo(29,-13),n.lineTo(8,-10),n.closePath(),s(`#3a1420`),n.fillStyle=`#fdf6d8`,n.fillRect(9,-25,5,6),n.fillRect(21,-26,5,6),n.fillRect(15,-16,5,5),n.lineWidth=6,e===`runner`){n.strokeStyle=`#3b2b22`;for(let e of[-14,-2,10])n.beginPath(),n.moveTo(e,-76),n.lineTo(e-10,-92),n.stroke()}if(e===`brute`&&(n.strokeStyle=`#c9ccd8`,n.beginPath(),n.moveTo(-30,-58),n.lineTo(-44,-60),n.moveTo(-28,-36),n.lineTo(-42,-34),n.stroke()),n.strokeStyle=`#0b0c1a`,e===`king`&&(n.beginPath(),n.moveTo(-28,-68),n.lineTo(-34,-97),n.lineTo(-14,-82),n.lineTo(3,-99),n.lineTo(18,-82),n.lineTo(38,-96),n.lineTo(34,-66),n.closePath(),s(`#ffd34a`)),e===`spitter`&&(n.beginPath(),n.ellipse(20,-18,13,9,0,0,7),s(`#d8ff5a`)),e===`bloater`)for(let[e,t]of[[-20,20],[14,36],[26,12]])n.beginPath(),n.arc(e,t,7,0,7),n.lineWidth=4,s(`#ffd34a`),n.lineWidth=6;return c(24,r),t}(e)]));held=[{kind:`sword`,angle:-.5},{kind:`wand`,angle:.5}];swing=null;lunge={x:0,y:0,t:1};at={x:0,y:0};clear(){super.clear(),this.lunge.t=1,this.swing=null}strike(e,t,n,r){let i=Math.hypot(e,t)||1,a=Math.min(i*.6,80),o=this.held.map((e,t)=>e.kind===`sword`?t:-1).filter(e=>e>=0);this.lunge={x:e/i*a,y:t/i*a,t:0};let s=o.length>1?1-(this.swing?.side??0):o[0]??0;this.swing={side:s,angle:Math.atan2(n,-r),t:0};let{x:c,y:l}=this.lunge;this.add(.3,(e,t)=>{e.strokeStyle=yN(vN.blade,.55*(1-t)),e.lineWidth=16*(1-t),e.beginPath(),e.moveTo(0,-4),e.lineTo(c,l-4),e.stroke()})}show(e){if(e.type===`cut`){let t=e.reach,n=e.echo?9:17,{x:r,y:i,dx:a,dy:o}=e;e.echo||this.strike(r,i,a,o),this.add(.28,(e,s)=>{let c=Math.min(1,s*3.2),l=Math.max(0,s*1.5-.5),u=e=>({x:r+a*t*(e*2-1),y:i+o*t*(e*2-1)}),d=u(l),f=u(c),p=u((l+c)/2);for(let[t,r]of[[n,yN(vN.blade,.75*(1-s))],[n*.4,`rgba(255,255,255,${1-s})`]])e.fillStyle=r,e.beginPath(),e.moveTo(d.x,d.y),e.quadraticCurveTo(p.x-o*t,p.y+a*t,f.x,f.y),e.quadraticCurveTo(p.x+o*t,p.y-a*t,d.x,d.y),e.fill()}),e.hits&&(this.shake=Math.max(this.shake,.35))}else if(e.type===`blast`)this.blast(e.x,e.y,e.r),this.shake=Math.max(this.shake,e.r/130);else if(e.type===`burst`)this.ring(e.x,e.y,e.r,vN.bolt,10,.35),this.sparks(e.x,e.y,20,e.r*1.2,vN.bolt,6,.5),this.shake=Math.max(this.shake,.5);else if(e.type===`launch`)this.sparks(e.x,e.y,10,30,vN.fire,5,.3);else if(e.type===`splat`)this.sparks(e.x,e.y,10,26,[.6,1,.3],5,.35);else if(e.type===`heal`)this.ring(0,0,40,[.5,1,.6],7,.5),this.sparks(0,0,16,44,[.5,1,.6],6,.6);else if(e.type===`block`)this.ring(0,0,70,[.8,.85,1],10,.4),this.shake=.5;else if(e.type===`kill`){let{x:t,y:n,r,kind:i}=e.zombie,a=i===`king`;this.sparks(t,n,a?90:i===`brute`?26:12,r*3,[.55,.9,.3],a?11:6,a?1.4:.55),a&&(this.blast(t,n,130),this.shake=1.4);let o=bN(-30,30);this.add(.6,(e,r)=>{let i=r*r,a=Math.sin(r*3.14)*o;e.fillStyle=`rgba(120,235,255,.95)`,e.beginPath(),e.arc(t*(1-i)+a,n*(1-i)+a*.5,3.4,0,7),e.fill()})}else e.type===`bite`&&(this.shake=.9,this.ring(0,0,90,[1,.3,.3],8,.4))}draw(e,t,n,r){let{c:i}=this,a=this.scale;i.setTransform(1,0,0,1,0,0),this.ground&&i.drawImage(this.ground,0,0),this.shake=Math.max(0,this.shake-n*2.6),t.beam&&(this.shake=Math.max(this.shake,.35));let o=this.calm?0:this.shake*6*a;i.setTransform(a,0,0,a,this.canvas.width/2+bN(-o,o),this.canvas.height/2+bN(-o,o)),i.lineCap=i.lineJoin=`round`;let s=t.cursors.find(e=>e.weapon!==`none`)?.weapon??`none`;this.lunge.t=Math.min(1,this.lunge.t+n/.26),this.swing&&(this.swing.t+=n/.2)>=1&&(this.swing.t=1);let c=Math.sin(Math.PI*Math.sqrt(this.lunge.t));this.at={x:this.lunge.x*c,y:this.lunge.y*c},this.equip(t,e);for(let e of t.cursors)e.weapon===`fire`&&(i.setLineDash([5,7]),i.strokeStyle=yN(vN.fire,.55),i.lineWidth=2,i.beginPath(),i.moveTo(0,-4),i.lineTo(e.x,e.y),i.stroke(),i.setLineDash([]));let l=[{y:this.at.y,draw:()=>this.hero(e.gear,yN(vN[s],1),r)},...e.zombies.map(e=>({y:e.y,draw:()=>this.zombie(i,e,r)}))];for(let e of l.sort((e,t)=>e.y-t.y))e.draw();for(let t of e.guards)i.save(),i.translate(t.x,t.y),i.rotate(t.a+Math.PI),i.scale(.34,.34),i.translate(0,45),o0(i,e.gear.sword),i.restore();i.globalCompositeOperation=`lighter`;for(let t of e.globs){let e=i.createRadialGradient(t.x,t.y,0,t.x,t.y,13);e.addColorStop(0,`rgba(240,255,170,1)`),e.addColorStop(.45,`rgba(120,220,40,.9)`),e.addColorStop(1,`rgba(60,160,10,0)`),i.fillStyle=e,i.beginPath(),i.arc(t.x,t.y,13,0,7),i.fill()}for(let t of e.balls){for(let e=1;e<6;e++)i.fillStyle=yN(vN.fire,.3-e*.045),i.beginPath(),i.arc(t.x-t.dx*e*t.r*.8,t.y-t.dy*e*t.r*.8,t.r*(1.1-e*.14),0,7),i.fill();CN(i,t.x,t.y,t.r,r*2,vN.fire)}for(let e of t.zaps)SN(i,[this.wandTip(e.path[1]),...e.path.slice(1)],e.big?5:2.8,vN.bolt);if(t.beam){let{dx:e,dy:n,big:a,level:o}=t.beam,s=(a?40:20)*Math.min(1,o*8)*(1+.06*Math.sin(r*60));for(let[t,r]of[[1.5,yN(vN.claw,.3)],[1,yN(vN.claw,.75)],[.5,`rgba(255,255,255,.95)`]])i.strokeStyle=r,i.lineWidth=s*2*t,i.beginPath(),i.moveTo(e*20,n*20-6),i.lineTo(e*460,n*460),i.stroke()}t.charging&&CN(i,0,-20,8+20*t.charging,r*2,vN.claw);for(let e of this.fx)e.t+=n,e.t<e.end&&e.draw(i,e.t/e.end);if(this.fx=this.fx.filter(e=>e.t<e.end),i.globalCompositeOperation=`source-over`,e.king){let t=-e.height/2+66;i.fillStyle=`rgba(0,0,0,.6)`,i.fillRect(-90,t,180,8),i.fillStyle=`#ff5a3c`,i.fillRect(-90,t,180*Math.max(0,e.king.hp/e.king.max),8)}for(let e of t.cursors){i.strokeStyle=yN(vN[e.weapon],e.weapon===`none`?.35:.95),i.lineWidth=2.5,i.beginPath(),i.arc(e.x,e.y,11,0,7),i.stroke(),i.beginPath();for(let t=0;t<4;t++){let n=t*1.571;i.moveTo(e.x+Math.cos(n)*11,e.y+Math.sin(n)*11),i.lineTo(e.x+Math.cos(n)*16,e.y+Math.sin(n)*16)}i.stroke()}}equip(e,t){let n=e.cursors.filter(e=>e.weapon!==`none`),r=e=>e.weapon===`blade`?`sword`:`wand`,i=e=>Math.atan2(e.x,-(e.y||1e-6));if(n.length>1)[...n].sort((e,t)=>e.x-t.x).forEach((e,t)=>{this.held[t]={kind:r(e),angle:i(e)}});else if(n.length===1){let e=n[0],t=e.x<0?0:1,a=this.held.findIndex(t=>t.kind===r(e)),o=a>=0?a:t;this.held[o]={kind:r(e),angle:i(e)},this.held[1-o].angle=o?-.5:.5}(e.charging||e.beam)&&(this.held=[0,1].map(()=>({kind:`wand`,angle:e.beam?Math.atan2(e.beam.dx,-e.beam.dy):0}))),t.choice&&(this.swing=null)}hand(e){return{x:this.at.x+(e?14:-14),y:this.at.y-7}}wandTip(e){let t=this.held.findIndex(e=>e.kind===`wand`),n=this.hand(Math.max(0,t)),r=Math.hypot(e.x-n.x,e.y-n.y)||1;return{x:n.x+(e.x-n.x)/r*31,y:n.y+(e.y-n.y)/r*31}}hero(e,t,n){let{c:r,at:i}=this;this.person(r,i.x,i.y,t,n),r.save(),r.translate(i.x,i.y+6),r.scale(.26,.24),r.translate(0,30),(g1[e.armour.base].trait!==`plain`||e.armour.plus)&&o0(r,e.armour),r.restore(),this.held.forEach((n,i)=>{let a=this.hand(i),o=this.swing,s=n.kind===`sword`&&o&&o.side===i&&o.t<1?o.angle-2.2+3.2*o.t:n.angle;r.save(),r.translate(a.x,a.y),r.rotate(s),r.scale(.4,.4),o0(r,e[n.kind]),r.restore(),r.fillStyle=t,r.strokeStyle=`#0b0c1a`,r.lineWidth=2,r.beginPath(),r.arc(a.x,a.y,4,0,7),r.fill(),r.stroke()})}zombie(e,t,n){let r=t.stun>0?0:n*(t.kind===`runner`?13:6)+t.phase,i=t.r*3.5;e.save(),e.translate(t.x,t.y),e.fillStyle=`rgba(0,0,0,.4)`,e.beginPath(),e.ellipse(0,t.r*1.2,t.r*.95,t.r*.32,0,0,7),e.fill(),e.fillStyle=`#23263f`;for(let n of[-1,1])e.beginPath(),e.ellipse(n*t.r*.38,t.r*1.1-Math.max(0,Math.sin(r)*n)*t.r*.35,t.r*.28,t.r*.22,0,0,7),e.fill();e.scale(t.x>0?-1:1,1),e.rotate(Math.sin(r)*.1);let a=this.zombies[t.kind];e.drawImage(a,-i/2,-i/2,i,i),t.flash>0&&(e.globalCompositeOperation=`lighter`,e.globalAlpha=.7,e.drawImage(a,-i/2,-i/2,i,i)),e.restore(),t.slow>.2&&(e.fillStyle=`rgba(150,225,255,.28)`,e.beginPath(),e.arc(t.x,t.y,t.r*1.15,0,7),e.fill()),t.burn>0&&(e.globalCompositeOperation=`lighter`,CN(e,t.x,t.y-t.r*.6,t.r*.5,n*2+t.phase,vN.fire,.6),e.globalCompositeOperation=`source-over`),t.shock>0&&Math.random()<.5&&(e.globalCompositeOperation=`lighter`,SN(e,[{x:t.x+bN(-t.r,t.r),y:t.y-t.r},{x:t.x+bN(-t.r,t.r),y:t.y+t.r}],1.4,vN.bolt,.8),e.globalCompositeOperation=`source-over`),t.hp<t.max&&t.kind!==`king`&&(e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(t.x-13,t.y-t.r*1.75,26,3.5),e.fillStyle=`#a6e05a`,e.fillRect(t.x-13,t.y-t.r*1.75,26*Math.max(0,t.hp/t.max),3.5))}},Z=e=>document.getElementById(e),EN=Z(`video`),eP=Z(`replay`),tP=Z(`big`),nP=Z(`hint`),rP=Z(`chain`),iP=Z(`name`),aP=Z(`clock`),oP=Z(`count`),sP=Z(`pop`),cP=[Z(`save`),Z(`save-now`)],lP=window.claude,uP=null;lP?.use(`downloads`).then(e=>{uP=e,cI()}).catch(()=>{});var Q=new e_(Z(`stage`),EN),dP=new d0,fP=new l_(Q.canvas,()=>cI()),pP=new c_(Z(`arena`)),mP=new wN(Z(`arms`)),hP=new TN(Z(`yard`)),gP=new cN(EN,()=>lI(`The camera stopped. Tap to start again.`)),_P=`title`,vP=`train`,yP=`fire`,bP=new v_(d_),xP=new y_,SP=new Set,CP=[],wP=null,TP={};try{TP=JSON.parse(localStorage.getItem(`six-signs-hand`)??`{}`)}catch{}var EP=null,eF=new S_,tF=new b_,nF=new i,rF=!1,iF=new l1,aF=new mN,$=new u0,oF=!1,sF={dx:0,dy:-1},cF=null;try{cF=localStorage.getItem(`six-signs-gear`)}catch{}var lF=function(e){let t=C1();try{let n=JSON.parse(e??`null`),r=(e,t)=>!!e&&!!g1[e.base]&&(!t||v1(e)===t)&&!!_1[e.rarity]&&Number.isFinite(e.power)&&Number.isFinite(e.plus);return!n||!Number.isInteger(n.night)||n.night<1||!m1.every(e=>r(n.gear?.[e],e))?t:{night:n.night,gear:n.gear,bag:(n.bag??[]).filter(e=>r(e)).slice(0,12)}}catch{return t}}(cF),uF=lF.night,dF=`sword`,fF=null,pF=null,mF=0,hF=0,gF=!1,_F=0,vF={palm:{x:0,y:0},tips:[],mouth:{x:0,y:0}},yF=0,bF=0,xF=0,SF=0,CF=0,wF=performance.now(),TF=0,EF=``,eI=``,tI=([e,t,n])=>`rgb(${e*255} ${t*255} ${n*255})`,nI=`<svg viewBox="0 0 100 125" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" aria-hidden="true"><ellipse cx="24" cy="62" rx="13" ry="18"/><path d="M52 46C64 36 78 40 90 30M54 62H92M52 78C64 88 78 84 90 94"/></svg>`,rI=e=>e in x_,iI=e=>e===`blow`?nI:p1(e);function aI(e){_P=e,document.body.dataset.screen=e}function oI(e,t){tP.textContent=e,xF=performance.now()+t}function sI(e){document.documentElement.style.setProperty(`--tech`,tI(yg[e]))}function cI(){let e=fP.best!==null&&(!lP||uP!==null);for(let t of cP)t.hidden=!e}function lI(e=``){fP.drop(),Q.charge={...Q.charge,level:0,technique:null},uI(),Z(`error`).textContent=e,aI(`title`)}function uI(){CP=[],EP=wP=null,eF.reset(),Q.hands=[],Q.power=null,Q.glow=null,dI(!1)}function dI(e){Q.split=e,Q.resize(),e&&vP===`survive`&&(nF.height=pP.resize()),e&&vP===`blades`&&($.height=hP.resize(),mP.resize(Q.w,Q.h))}function fI(e){let t=e instanceof DOMException?e.name:``;return t===`NotAllowedError`&&lP?`The camera isn't available yet. If you just allowed it, tap again. In the Claude app, open this link in Safari or Chrome instead.`:t===`NotAllowedError`?`The game needs your camera to see your hand. Allow it in your browser settings, then try again.`:t===`NotFoundError`?`No camera found on this device.`:t===`NotReadableError`?`Another app is using your camera. Close it and try again.`:t===`SecurityError`?`This link needs to be https for the camera to work.`:(console.error(e),`The game couldn't start. Reload the page and try again.`)}async function pI(e){if(_P!==`loading`){if(dP.unlock(),eP.pause(),vP=e,!gP.open){Z(`loading-text`).textContent=`Starting your camera…`,Z(`error`).textContent=``,aI(`loading`);try{await gP.start()}catch(e){gP.stop(),lI(fI(e));return}}navigator.wakeLock?.request(`screen`).catch(()=>{}),document.body.dataset.mode=vP,yF=performance.now(),fP.clear(),CF=SF=0,yI=null,tP.textContent=``,uI(),Z(`skip`).hidden=vP!==`setup`,nP.textContent=``,vP===`train`?mI(yP):vP===`setup`?(iF=new l1,oI(`Copy each sign once`,2200)):vP===`blades`?(aF=new mN,aF.profile=TP,$=new u0(void 0,{night:uF,gear:{...lF.gear}}),hP.clear(),lL(),Z(`call`).textContent=``,Z(`picks`).hidden=!0,dP.gong()):vP===`survive`?(nF=new i,tF=new b_,rF=!1,Z(`picks`).hidden=!0,Z(`call`).textContent=``,pP.clear(),hI()):(xP=new y_,SP=new Set,bP=new v_(d_),dP.gong(),oI(`Break the masks`,1800)),aP.textContent=oP.textContent=``,aI(`play`),(vP===`survive`||vP===`blades`)&&dI(!0)}}function mI(e){yP=e,eF.reset(),bP=new v_(rI(e)?[]:[e],!0);for(let t of Z(`techs`).children)t.setAttribute(`aria-pressed`,String(t.dataset.tech===e))}function hI(){let e=Z(`strip`);if(!e.children.length)for(let t of d_){let n=document.createElement(`div`);n.className=`recipe`,n.style.setProperty(`--c`,tI(yg[t])),n.innerHTML=[...u_[t].signs,u_[t].release].map(e=>`<i>${iI(e)}</i>`).join(``),e.append(n)}d_.forEach((t,n)=>{let r=e.children[n],i=tF.fits(t);r.classList.toggle(`on`,i),[...r.children].forEach((e,t)=>e.classList.toggle(`done`,i&&t<tF.step))})}function gI(e,t){e.person&&Q.setPerson(e.person),e.mouth?(vF.mouth=Q.toScreen(e.mouth),e.mouth.blowing?_F||=t:_F=0):e.mouth===null&&(_F=0),e.hands&&function(e,t){oF=!0,CP=e.map(e=>({...e,sign:i1(e.shape,TP)})),Q.hands=CP.map(e=>e.points),CP.length&&(yF=t);let n=wP?.points[9],r=e=>n?Math.hypot(e.points[9].x-n.x,e.points[9].y-n.y):0,i=[...CP].sort((e,t)=>r(e)-r(t));if(wP=i.find(e=>e.sign)??i[0]??null,EP=wP?.sign??null,!wP)return;let a=wP.points;vF.palm={x:(a[0].x+a[9].x)/2,y:(a[0].y+a[9].y)/2},vF.tips=[4,8,12,16,20].map(e=>a[e])}(e.hands.map(e=>({shape:e.shape,facing:e.facing,points:e.points.map(e=>Q.toScreen(e))})),t)}function _I(){let e={palm:{...vF.palm},tips:vF.tips.map(e=>({...e})),mouth:{...vF.mouth}};return!e.mouth.x&&!e.mouth.y&&(e.mouth=e.palm),e}function vI(e,t,n){let r=_I(),i=vP===`trial`?xP.mask:null,a=i?Q.maskAt(i):null,o=!i||i.weakness===e;dP.cast(e),fP.keep(t),SF=n+(e===`crowd`?3500:1900),vP===`train`&&oI(`${u_[e].name}! ${t.toFixed(1)}s`,2200),i&&o?(xP.cast(e,t),SP.add(e),yI={mask:i,until:1/0},oI(`${t.toFixed(1)}s`,1200)):i&&oI(`It shrugs that off`,1400),Q.cast(e,r,a,()=>{yI=null})}var yI=null,bI={fist:`Punch`,two:`Bolt`,horns:`Spikes`,shaka:`Slow`,circle:`Shield`,palm:`Push`};function xI(e,t){navigator.vibrate?.(20),t&&sI(t),Q.burst(vF.palm,26,Q.w*.6,24,t?yg[t]:[.8,.8,.9],.5),sP.innerHTML=p1(e),sP.style.translate=`${vF.palm.x}px ${vF.palm.y}px`,sP.classList.remove(`go`),sP.offsetWidth,sP.classList.add(`go`)}function SI(e){let t=CP.map(e=>({sign:e.sign,x:e.points[9].x,y:e.points[9].y,palm:Math.hypot(e.points[9].x-e.points[0].x,e.points[9].y-e.points[0].y)})),n=eF.update(t,e);return Q.power=eF.kind?{kind:eF.kind,energy:eF.energy}:null,n}function CI(e,t,n){Z(`call`).textContent=e,hF=n+t}function wI(e,t){for(let n of e)pP.play(n,nF),n.type===`kill`?dP.kill():n.type===`hurt`?(dP.hit(),navigator.vibrate?.(160)):n.type===`blocked`?dP.lock(3):n.type===`wave`?CI(n.wave===1?`Here they come`:`Wave ${n.wave}`,1800,t):n.type===`boss`?(dP.boss(),CI(`Break the big one`,2600,t)):n.type===`charged`?(dP.chime(),CI(`Charged! Chains hit twice as hard`,2600,t)):n.type===`choose`?(dP.chime(),tL()):n.type===`end`&&(CF=t+1900,dP.gong(),CI(n.won?`You survived!`:`They got you`,1900,t))}function TI(e,t,n){Z(`call`).textContent=e,hF=1/0,pF=null,fF=EI();let r=Z(`picks`);r.replaceChildren(...t.map(({html:e,color:t},r)=>{let i=document.createElement(`button`);return i.innerHTML=e,i.style.setProperty(`--r`,t??`inherit`),i.addEventListener(`click`,()=>n(r)),i})),r.hidden=!1}function EI(){return CP.map(e=>o1(e.shape,TP)).find(e=>e&&e<=3)??null}function eL(e,t,n){let r=EI(),i=r?r-1:-1;r!==fF&&(fF=null),r!==pF&&(pF=r,mF=t);let a=fF?0:t-mF;[...Z(`picks`).children].forEach((e,t)=>e.style.setProperty(`--p`,t===i?String(Math.min(1,a/800)):`0`)),i>=0&&i<e&&a>800&&n(i)}function tL(){TI(`Hold up 1, 2 or 3 fingers`,nF.choices.map((e,t)=>({html:`<i>${p1(_l[t])}</i>${xc[e].name}<span>${xc[e].text}</span>`})),nL)}function nL(e){nF.choices?.[e]&&(dP.lock(3),Z(`picks`).hidden=!0,tF=new b_,wI(nF.choose(e),performance.now()))}var rL=[{weapon:`blade`,name:`Slash`,icon:`<svg viewBox="0 0 60 100" stroke="var(--edge)" stroke-width="4" stroke-linejoin="round" fill="currentColor" aria-hidden="true"><path d="M24 98V62Q19 50 21 34L25 9Q28 1 33 8L38 36Q41 52 38 64V98Z"/><path d="M23 62Q10 52 13 38Q18 33 21 40L27 54Z"/></svg>`,how:`Swing it like a sword`},{weapon:`bolt`,name:`Lightning`,icon:p1(`two`),how:`Sweep the lightning over them`},{weapon:`fire`,name:`Fireball`,icon:p1(`palm`),how:`Aim it, then push or hold to fire`},{weapon:`claw`,name:`Beam`,icon:`<svg viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M52 92Q38 84 34 66M34 66L12 58L8 40M36 58L22 38L30 22M44 56L40 32L51 24M68 92Q82 84 86 66M86 66L108 58L112 40M84 58L98 38L90 22M76 56L80 32L69 24"/><circle cx="60" cy="58" r="5" fill="currentColor"/></svg>`,how:`Kills charge the beam`}];for(let e of rL){let t=document.createElement(`div`);t.className=`move`,t.style.setProperty(`--c`,tI([...vN[e.weapon]])),t.innerHTML=`<i>${e.icon}</i>${e.name}`,Z(`moves`).append(t)}function iL(e){let t=e=>Math.max(-.5,Math.min(.5,e*1.35));return{x:t(e.x/Q.w-.5)*360,y:t(e.y/Q.h-.5)*$.height}}function aL(e,t){for(let n of e)hP.show(n),n.type===`kill`?dP.kill():n.type===`cut`&&n.hits>=3?CI(`${n.hits} in one cut`,900,t):n.type===`burst`?dP.quick(`horns`):n.type===`bite`?(dP.hit(),navigator.vibrate?.(120)):n.type===`full`?(dP.chime(),CI(`Beam ready`,1800,t)):n.type===`blast`?dP.blast(n.r):n.type===`heal`?(dP.quick(`circle`),CI(`Healed`,900,t)):n.type===`block`?(dP.lock(3),CI(`Blocked`,900,t)):n.type===`wave`?CI($.wave===1?`Night ${$.night}`:`Wave ${$.wave}`,1800,t):n.type===`king`?(dP.boss(),CI(`The Grave King`,2600,t)):n.type===`choose`?(dP.chime(),sL()):n.type===`end`&&(CF=t+1700,dP.gong(),CI($.won?`You made it to morning`:`They got you`,1700,t),$.won&&(lF.night=Math.max(lF.night,$.night+1),oL()))}function oL(){try{localStorage.setItem(`six-signs-gear`,JSON.stringify(lF))}catch{}}function sL(){let e=$.choice;if(!e)return;aF=new mN,aF.profile=TP;let t=e=>`<i>${p1(_l[e])}</i>`;e.kind===`skill`?TI(`Level ${$.level}: pick a skill`,e.list.map((e,n)=>({html:`${t(n)}${l0[e].name}<span>${l0[e].text}</span>`})),cL):TI($.won?`The king dropped this`:`Pick your loot`,e.list.map(({slot:e,item:n,forge:r},i)=>({color:_1[n.rarity].color,html:`<div class="find">${t(i)}<i>${i0(n)}</i></div><em>${r?`Improve yours`:`${_1[n.rarity].name} ${h1[e].toLowerCase()}`}</em>${y1(n)}<span>${x1(n)}</span>${g1[n.base].text?`<span>${g1[n.base].text}</span>`:``}`})),cL)}function cL(e){let t=$.choice;!t||e>=t.list.length||(dP.lock(3),Z(`picks`).hidden=!0,Z(`call`).textContent=``,hF=0,t.kind===`loot`&&(T1(lF,t.list[e]),oL()),aL($.choose(e),performance.now()),t.kind===`loot`&&lL())}function lL(){mP.gear=$.gear,Z(`slots`).replaceChildren(...m1.map(e=>{let t=document.createElement(`div`);return t.className=`slot-tile`,t.style.setProperty(`--r`,_1[$.gear[e].rarity].color),t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,`${h1[e]}: ${y1($.gear[e])}`),t.innerHTML=i0($.gear[e]),t}))}function uL(e,t){let n=document.createElement(`button`);return n.className=`gear`,n.style.setProperty(`--r`,_1[e.rarity].color),n.innerHTML=`<i>${i0(e)}</i>${y1(e)}<small>${x1(e)}</small><span>${g1[e.base].text||t}</span>`,n}function dL(){vP=`blades`,document.body.dataset.mode=vP,aI(`camp`),Z(`night`).textContent=`Night ${uF}`,Z(`night-less`).disabled=uF<=1,Z(`night-more`).disabled=uF>=lF.night,Z(`worn`).replaceChildren(...m1.map(e=>{let t=uL(lF.gear[e],h1[e]);return t.setAttribute(`aria-pressed`,String(e===dF)),t.addEventListener(`click`,()=>{dF=e,dL()}),t}));let e=lF.bag.map((e,t)=>({item:e,i:t})).filter(({item:e})=>v1(e)===dF),t=document.createElement(`h2`),n=document.createElement(`p`);t.textContent=`Swap your ${h1[dF].toLowerCase()}`,n.textContent=`Nothing spare yet. You find gear after every wave, and keep it even if you lose.`,Z(`bag`).replaceChildren(t,...e.length?e.map(({item:e,i:t})=>{let n=uL(e,_1[e.rarity].name);return n.addEventListener(`click`,()=>{(function(e,t){let n=e.bag[t];n&&(e.bag.splice(t,1),E1(e,e.gear[v1(n)]),e.gear[v1(n)]=n)})(lF,t),oL(),dL()}),n}):[n])}function fL(e,t){dP.fizzle(),Q.fizzle(vF.palm),SP.delete(e),fP.drop(),oI(t,1100)}function pL(){fP.end(),Q.charge={...Q.charge,level:0,technique:null},uI(),Z(`again`).textContent=`Go again`,vP===`survive`?function(){let e=0;try{e=Number(localStorage.getItem(`six-signs-survive`))||0,localStorage.setItem(`six-signs-survive`,String(Math.max(e,nF.kills)))}catch{}let t=Math.floor(nF.time/60),n=String(Math.floor(nF.time%60)).padStart(2,`0`);Z(`score`).textContent=nF.won?`You survived`:`Wave ${nF.wave}`,Z(`score-note`).textContent=`${nF.kills} monsters down in ${t}:${n}. ${nF.kills>e?`New best.`:`Best ${e}.`}`}():vP===`blades`?function(){let e=Math.floor($.time/60),t=String(Math.floor($.time%60)).padStart(2,`0`),{found:n}=$;Z(`score`).textContent=$.won?`Night ${$.night} survived`:`Wave ${$.wave} of 6`,Z(`score-note`).textContent=`${$.kills} zombies down in ${e}:${t}, level ${$.level}. ${n.length?`You keep your new gear: ${[...new Set(n.map(e=>e.slot))].map(e=>y1($.gear[e])).join(`, `)}.`:`Clear a wave to find gear.`}`,$.won&&(uF=$.night+1),Z(`again`).textContent=$.won?`Start night ${uF}`:`Try again`}():function(){let e=0;try{e=Number(localStorage.getItem(`six-signs-best`))||0,localStorage.setItem(`six-signs-best`,String(Math.max(e,xP.broken)))}catch{}Z(`score`).textContent=`${xP.broken} mask${xP.broken===1?``:`s`} broken`,Z(`score-note`).textContent=[xP.broken?`Fastest chain ${xP.fastest.toFixed(1)}s.`:`Practise a chain, then try again.`,xP.broken>e?`New best.`:e?`Best ${e}.`:``].join(` `)}(),setTimeout(()=>{eP.hidden=!fP.best,fP.best&&_P===`over`&&(URL.revokeObjectURL(eI),eP.src=eI=URL.createObjectURL(fP.best.blob),eP.play().catch(()=>{}))},250),aI(`over`)}async function mL(){if(!fP.best)return;let{blob:e}=fP.best,t=new File([e],`six-signs.${e.type.includes(`mp4`)?`mp4`:`webm`}`,{type:e.type});if(lP){try{await uP?.save({filename:t.name,data:t})}catch{}return}if(matchMedia(`(pointer: coarse)`).matches&&navigator.canShare?.({files:[t]})){try{await navigator.share({files:[t]})}catch{}return}let n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=t.name,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4)}var hL=0,gL=0;function _L(e){requestAnimationFrame(_L);let t=Math.min(.1,(e-wF)/1e3);if(wF=e,(_P===`title`||_P===`loading`||_P===`camp`)&&(Q.idle(),e>hL)){hL=e+1100;let t=p1(C_[gL++%C_.length]);Z(`hero`).innerHTML=t,Z(`loading-hand`).innerHTML=t}if(_P===`play`){try{let t=gP.poll(e,{mouth:vP===`blades`?!1:vP===`survive`?tF.step>=2&&tF.technique===`fire`:bP.step>=2&&bP.technique===`fire`,person:Q.personWanted});gP.watch(vP===`blades`?2:vP===`survive`?nF.charged?2:1:vP===`train`&&rI(yP)?2:1),t&&gI(t,e)}catch(e){gP.stop(),lI(fI(e))}(function(e,t){if(gF=_F>0&&t-_F>90,vP===`survive`){if(!rF)tP.textContent=`Raise your hand to start`,EP&&(rF=!0,tP.textContent=``,dP.gong());else if(nF.choices)eL(nF.choices.length,t,nL);else if(!nF.over){let e=nF.charged?SI(t):null;nF.charged||(eF.reset(),Q.power=null),e&&(dP.ultimate(e),oI(`${x_[e].name}!`,1500),navigator.vibrate?.([60,40,250]),Q.ultimate(e,()=>wI(nF.ultimate(e),performance.now())),tF=new b_);for(let e of tF.update(eF.kind?null:EP,gF&&!eF.kind,t))e.type===`quick`?(xI(e.sign,tF.technique),dP.quick(e.sign),!tF.ready&&t>xF&&oI(bI[e.sign],600),wI(nF.quick(e.sign),t)):e.type===`step`?(dP.lock(e.step),e.step===2&&(fP.begin(),SF=0),e.step===3&&(bF=t,oI(u_[e.technique].call,7e3))):(dP.cast(e.technique),oI(`${u_[e.technique].name}!`,1300),fP.keep(e.seconds),SF=t+(e.technique===`crowd`?3500:1900),Q.cast(e.technique,_I(),Q.exit,()=>wI(nF.cast(e.technique),performance.now())));t>xF&&!tF.ready&&(tP.textContent=``)}rF&&wI(nF.tick(e),t),SF&&t>SF&&(fP.end(),SF=0),hI(),Q.charge={level:tF.step/3,technique:tF.technique,at:vF.palm},nP.textContent=t-yF>1500&&!nF.over?`Raise your hand where the camera can see it`:nF.charged&&!eF.kind&&!nF.choices?`Two hands? Open palms together, then pull apart`:eF.kind?eF.energy<1?`Hold them together…`:`Pull apart!`:``,t>hF&&(Z(`call`).textContent=``),Z(`hearts`).innerHTML=`♥`.repeat(Math.max(0,nF.hearts))+`<b>${`♥`.repeat(nF.maxHearts-Math.max(0,nF.hearts))}</b>`,Z(`hearts`).setAttribute(`aria-label`,`${nF.hearts} hearts left`),Z(`wave`).textContent=nF.wave?`Wave ${nF.wave}`:``,Z(`kills`).textContent=`${nF.kills} down`,pP.frame(nF,e,t/1e3,tF.technique),CF&&t>CF&&(CF=0,pL());return}if(vP===`blades`){{let n=t;if(aF.beamReady=$.full,aF.loadTime=$.loadTime,aF.boltTime=$.boltTime,$.busy=!!aF.beam,$.choice?(oF=!1,eL($.choice.list.length,n,cL)):$.over&&(oF=!1),oF){oF=!1;for(let e of aF.see(CP,n)){let t=`x`in e?iL(e):{x:0,y:0};e.type===`slash`?(dP.slash(),navigator.vibrate?.(15),aL($.slash(t.x,t.y,e.dx,e.dy),n)):e.type===`throw`?(dP.launch(e.big),navigator.vibrate?.(40),Q.burst(e,e.big?120:50,Q.w*(e.big?1.5:.8),Q.w*.08,vN.fire,.7),aL($.fireball(t.x,t.y,e.charge,e.big),n)):($.energy=0,dP.ultimate(`sunfall`),navigator.vibrate?.([60,40,300]))}}let r=!!$.choice||$.over,i=r?null:aF.beam,a={cursors:[],zaps:[],beam:null,charging:i&&!i.firing?i.level:0};for(let t of r?[]:aF.zaps){let r=iL(t),i=$.zap(r.x,r.y,t.big,e);a.zaps.push({path:i.path,big:t.big}),dP.crackle(t.big),aL(i.events,n)}if(i){dP.beam(i.level,i.firing);let t=iL(i),r=Math.hypot(t.x,t.y);r>18&&(sF={dx:t.x/r,dy:t.y/r}),i.firing&&(a.beam={...sF,big:i.two,level:i.level},aL($.beam(sF.dx,sF.dy,i.two,e),n))}aL($.tick(e,i&&!i.firing?.35:1),n);let o=r?[]:aF.tracks.filter(e=>e.shown||n-e.seen<120);a.cursors=i?[{...iL(i),weapon:`claw`}]:o.map(e=>({...iL(e.weapon===`bolt`?_N(e):e),weapon:e.weapon})),!i&&aF.twinFire&&o.length===2&&(a.cursors=[{...iL({x:(o[0].x+o[1].x)/2,y:(o[0].y+o[1].y)/2}),weapon:`fire`}]),hP.draw($,a,e,n/1e3),mP.frame(aF,e,n/1e3);let s=o.find(e=>e.weapon!==`none`);Q.charge={...Q.charge,level:0,technique:null},Q.glow=i?{at:i,color:vN.claw,power:i.firing?1.5:.3+i.level}:s?{at:s,color:vN[s.weapon],power:s.weapon===`fire`?.3+.8*s.charge:.45}:null,[...Z(`moves`).children].forEach((e,t)=>{let{weapon:n}=rL[t];e.classList.toggle(`on`,n===`claw`?!!i:!i&&o.some(e=>e.weapon===n)),e.classList.toggle(`off`,n===`claw`&&!$.full&&!i)});let{energy:c,beamKills:l,need:u}=$,d=e=>a.cursors.some(t=>e.includes(t.weapon));Z(`slots`).children[0]?.classList.toggle(`on`,d([`blade`])),Z(`slots`).children[1]?.classList.toggle(`on`,d([`bolt`,`fire`,`claw`])),Z(`power`).style.setProperty(`--p`,String(i?.firing?i.level:c/l)),Z(`power`).setAttribute(`aria-label`,`Beam ${Math.round(c/l*100)}% charged`),Z(`hearts`).innerHTML=`♥`.repeat(Math.max(0,$.hearts))+`<b>${`♥`.repeat($.maxHearts-Math.max(0,$.hearts))}</b>`,Z(`hearts`).setAttribute(`aria-label`,`${$.hearts} hearts left`),Z(`wave`).textContent=$.wave?`Wave ${$.wave}/6`:``,Z(`xp`).style.setProperty(`--p`,String(Math.min(1,$.xp/u))),Z(`xp`).lastElementChild.textContent=`Level ${$.level}`,Z(`kills`).textContent=`${$.kills} down`,tP.textContent=``,nP.textContent=$.over?``:$.choice?fF&&fF<=3?`Lower your hand, then choose`:`Hold up 1, 2 or 3 fingers`:n-yF>1500?`Raise your hands where the camera can see them`:i?.firing?`Steer it with your hands`:i?i.level<1?`Hold it…`:`Push!`:$.full?`Beam ready: wrists together, fingers like claws`:rL.find(e=>e.weapon===s?.weapon&&e.weapon!==`claw`)?.how??`Chop, two fingers, or open palm`,n>hF&&(Z(`call`).textContent=``),CF&&n>CF&&(CF=0,pL())}return}if(vP===`setup`){{let e=iF.want;if(e){let n=`setup ${e}`;EF!==n&&(EF=n,sI(`fire`),iP.textContent=`${w_[e]} (${iF.step+1} of ${C_.length})`,rP.innerHTML=`<div class="slot now">${p1(e)}</div>`);let r=wP?.shape??null,i=iF.update(r,t);rP.firstElementChild.style.background=`linear-gradient(to top, var(--tech) ${i*100}%, #1e1e38 0)`,nP.textContent=r?i>0?`Hold it…`:c1(e,r)||`Make this sign and hold still`:`Raise your hand where the camera can see it`,i===1&&(dP.lock(3),xI(e,`fire`)),t>xF&&(tP.textContent=``)}else{TP=iF.profile;try{localStorage.setItem(`six-signs-hand`,JSON.stringify(TP))}catch{}dP.chime(),pI(`train`),oI(Object.keys(TP).length?`Got it. Your hand is saved.`:`Using the standard hand`,2200)}}return}if(vP===`train`&&rI(yP)){{let e=yP,n=SI(t);Q.charge={...Q.charge,level:0,technique:null},function(e,t){let n=+(t>=1),r=`${e} ${n}`;if(r===EF)return;EF=r,iP.textContent=x_[e].name,sI(e===`sunfall`?`fire`:`storm`);let i=p1(x_[e].sign),a=e=>`<div style="display:flex;justify-content:center;gap:${e}px"><i style="width:56px">${i}</i><i style="width:56px;transform:scaleX(-1)">${i}</i></div>`;rP.innerHTML=`<div class="slot wide ${n?`done`:`now`}">${a(0)}Together</div><div class="slot wide ${n?`now`:``}">${a(44)}Apart</div>`}(e,eF.energy),n&&(dP.ultimate(n),oI(`${x_[n].name}!`,1800),Q.ultimate(n,()=>{})),t>xF&&(tP.textContent=``),nP.textContent=eF.kind?eF.energy<1?`Hold them together…`:`Pull apart!`:CP.length<2?`Prop your phone up and show both hands`:e===`sunfall`?`Open both hands and bring them together`:`Two fingers up on both hands, close together`}return}Q.power=null;let n=bP.ready;bP.prefer=vP===`trial`?xP.mask?.weakness??null:null;for(let e of bP.update(EP,gF,t))e.type===`lock`?(e.step===1&&(fP.begin(),SF=0),dP.lock(e.step),xI(e.sign,e.technique)):e.type===`ready`?(dP.ready(),bF=t,oI(u_[e.technique].call,9e3)):e.type===`wrong`?vP===`train`?oI(`That's ${w_[e.sign].toLowerCase()}`,1100):fL(e.technique,`Fizzled`):e.type===`expired`?fL(e.technique,`Too slow`):vI(e.technique,e.seconds,t);SF&&t>SF&&(fP.end(),SF=0);let r=bP.technique??(vP===`train`?yP:xP.mask?.weakness??null);if(function(e,t,n){let r=`${e} ${t} ${n}`;if(r===EF||(EF=r,rP.replaceChildren(),iP.textContent=e?u_[e].name:``,!e))return;sI(e);let{signs:i,release:a}=u_[e];[...i,a].forEach((e,r)=>{let i=document.createElement(`div`),a=n&&r>=t;i.className=`slot${r<t?` done`:r===t?` now`:``}${a?` secret`:``}`,a?i.textContent=`?`:i.innerHTML=iI(e),rP.append(i)})}(r,bP.step,vP===`trial`&&r!==null&&SP.has(r)),Q.charge={level:bP.step/3,technique:bP.technique,at:vF.palm},t>xF&&!bP.ready&&(tP.textContent=``),t-yF>1200)nP.textContent=`Raise your hand where the camera can see it`;else if(n&&bP.technique===`fire`&&t-bF>2500)nP.textContent=`Or open your hand`;else if(bP.ready)nP.textContent=``;else if(vP===`train`){let e=u_[yP].signs[bP.step];wP?.shape&&EP!==e?TF||=t:TF=0,nP.textContent=(TF&&t-TF>700?c1(e,wP.shape):``)||`Make: ${w_[e].toLowerCase()}`}else nP.textContent=``;if(vP===`trial`){for(let n of xP.tick(e))n.type===`spawn`&&dP.spawn(),n.type===`hit`&&(dP.hit(),Q.hitPlayer(),SP.delete(n.mask.weakness),navigator.vibrate?.(180),oI(`It got through`,1200)),n.type===`end`&&(CF=t+1700,dP.gong(),oI(`Time!`,1700),bP.reset());aP.textContent=String(Math.ceil(xP.left)),oP.textContent=`${xP.broken} broken`,CF&&t>CF&&(CF=0,pL())}})(t,e)}_P!==`over`&&(Q.recording=fP.recording,Q.frame(t,e/1e3,_P===`play`&&vP===`trial`?yI?.mask??xP.mask:null))}for(let e of d_){let t=document.createElement(`button`);t.dataset.tech=e,t.style.setProperty(`--c`,tI(yg[e])),t.setAttribute(`aria-label`,u_[e].name),t.innerHTML=p1(u_[e].signs[+(e===`crowd`)]),t.addEventListener(`click`,()=>mI(e)),Z(`techs`).append(t)}for(let e of Object.keys(x_)){let t=document.createElement(`button`),n=p1(x_[e].sign);t.dataset.tech=e,t.style.setProperty(`--c`,tI(yg[e===`sunfall`?`fire`:`storm`])),t.setAttribute(`aria-label`,`${x_[e].name}, two hands`),t.innerHTML=`<div style="display:flex;height:100%"><i style="flex:1">${n}</i><i style="flex:1;transform:scaleX(-1)">${n}</i></div>`,t.addEventListener(`click`,()=>mI(e)),Z(`techs`).append(t)}Z(`go-survive`).addEventListener(`click`,()=>pI(`survive`)),Z(`go-blades`).addEventListener(`click`,()=>pI(`blades`));for(let e of[`go-camp`,`to-camp`])Z(e).addEventListener(`click`,dL);Z(`camp-back`).addEventListener(`click`,()=>{gP.stop(),lI()}),Z(`night-less`).addEventListener(`click`,()=>{uF--,dL()}),Z(`night-more`).addEventListener(`click`,()=>{uF++,dL()}),Z(`go-setup`).addEventListener(`click`,()=>pI(`setup`)),Z(`skip`).addEventListener(`click`,()=>iF.skip()),addEventListener(`resize`,()=>{Q.split&&dI(!0)}),Z(`go-train`).addEventListener(`click`,()=>pI(`train`)),Z(`train-more`).addEventListener(`click`,()=>pI(`train`));for(let e of[`go-trial`,`to-trial`])Z(e).addEventListener(`click`,()=>pI(`trial`));Z(`again`).addEventListener(`click`,()=>pI(vP)),Z(`back`).addEventListener(`click`,()=>{gP.stop(),lI()});for(let e of cP)e.addEventListener(`click`,mL);document.addEventListener(`visibilitychange`,()=>{document.hidden||(dP.resume(),gP.open&&EN.play().catch(()=>{}))}),sN().catch(()=>{}),requestAnimationFrame(_L);