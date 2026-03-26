(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
* @vue/shared v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function It(e){const n=Object.create(null);for(const t of e.split(","))n[t]=1;return t=>t in n}const z={},Ge=[],Se=()=>{},Mr=()=>!1,Kn=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Pt=e=>e.startsWith("onUpdate:"),J=Object.assign,Et=(e,n)=>{const t=e.indexOf(n);t>-1&&e.splice(t,1)},ji=Object.prototype.hasOwnProperty,D=(e,n)=>ji.call(e,n),O=Array.isArray,Xe=e=>An(e)==="[object Map]",Rr=e=>An(e)==="[object Set]",nr=e=>An(e)==="[object Date]",F=e=>typeof e=="function",Q=e=>typeof e=="string",Ce=e=>typeof e=="symbol",H=e=>e!==null&&typeof e=="object",kr=e=>(H(e)||F(e))&&F(e.then)&&F(e.catch),Dr=Object.prototype.toString,An=e=>Dr.call(e),Bi=e=>An(e).slice(8,-1),Lr=e=>An(e)==="[object Object]",Ot=e=>Q(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,un=It(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),qn=e=>{const n=Object.create(null);return t=>n[t]||(n[t]=e(t))},Ui=/-\w/g,re=qn(e=>e.replace(Ui,n=>n.slice(1).toUpperCase())),zi=/\B([A-Z])/g,qe=qn(e=>e.replace(zi,"-$1").toLowerCase()),Qn=qn(e=>e.charAt(0).toUpperCase()+e.slice(1)),tt=qn(e=>e?`on${Qn(e)}`:""),_e=(e,n)=>!Object.is(e,n),rt=(e,...n)=>{for(let t=0;t<e.length;t++)e[t](...n)},Nr=(e,n,t,r=!1)=>{Object.defineProperty(e,n,{configurable:!0,enumerable:!1,writable:r,value:t})},$i=e=>{const n=parseFloat(e);return isNaN(n)?e:n};let tr;const Jn=()=>tr||(tr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ft(e){if(O(e)){const n={};for(let t=0;t<e.length;t++){const r=e[t],i=Q(r)?qi(r):Ft(r);if(i)for(const s in i)n[s]=i[s]}return n}else if(Q(e)||H(e))return e}const Vi=/;(?![^(]*\))/g,Wi=/:([^]+)/,Ki=/\/\*[^]*?\*\//g;function qi(e){const n={};return e.replace(Ki,"").split(Vi).forEach(t=>{if(t){const r=t.split(Wi);r.length>1&&(n[r[0].trim()]=r[1].trim())}}),n}function Mt(e){let n="";if(Q(e))n=e;else if(O(e))for(let t=0;t<e.length;t++){const r=Mt(e[t]);r&&(n+=r+" ")}else if(H(e))for(const t in e)e[t]&&(n+=t+" ");return n.trim()}const Qi="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Ji=It(Qi);function Hr(e){return!!e||e===""}function Yi(e,n){if(e.length!==n.length)return!1;let t=!0;for(let r=0;t&&r<e.length;r++)t=Rt(e[r],n[r]);return t}function Rt(e,n){if(e===n)return!0;let t=nr(e),r=nr(n);if(t||r)return t&&r?e.getTime()===n.getTime():!1;if(t=Ce(e),r=Ce(n),t||r)return e===n;if(t=O(e),r=O(n),t||r)return t&&r?Yi(e,n):!1;if(t=H(e),r=H(n),t||r){if(!t||!r)return!1;const i=Object.keys(e).length,s=Object.keys(n).length;if(i!==s)return!1;for(const o in e){const a=e.hasOwnProperty(o),c=n.hasOwnProperty(o);if(a&&!c||!a&&c||!Rt(e[o],n[o]))return!1}}return String(e)===String(n)}const jr=e=>!!(e&&e.__v_isRef===!0),Br=e=>Q(e)?e:e==null?"":O(e)||H(e)&&(e.toString===Dr||!F(e.toString))?jr(e)?Br(e.value):JSON.stringify(e,Ur,2):String(e),Ur=(e,n)=>jr(n)?Ur(e,n.value):Xe(n)?{[`Map(${n.size})`]:[...n.entries()].reduce((t,[r,i],s)=>(t[it(r,s)+" =>"]=i,t),{})}:Rr(n)?{[`Set(${n.size})`]:[...n.values()].map(t=>it(t))}:Ce(n)?it(n):H(n)&&!O(n)&&!Lr(n)?String(n):n,it=(e,n="")=>{var t;return Ce(e)?`Symbol(${(t=e.description)!=null?t:n})`:e};/**
* @vue/reactivity v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let le;class Gi{constructor(n=!1){this.detached=n,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=le,!n&&le&&(this.index=(le.scopes||(le.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].pause();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let n,t;if(this.scopes)for(n=0,t=this.scopes.length;n<t;n++)this.scopes[n].resume();for(n=0,t=this.effects.length;n<t;n++)this.effects[n].resume()}}run(n){if(this._active){const t=le;try{return le=this,n()}finally{le=t}}}on(){++this._on===1&&(this.prevScope=le,le=this)}off(){this._on>0&&--this._on===0&&(le=this.prevScope,this.prevScope=void 0)}stop(n){if(this._active){this._active=!1;let t,r;for(t=0,r=this.effects.length;t<r;t++)this.effects[t].stop();for(this.effects.length=0,t=0,r=this.cleanups.length;t<r;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,r=this.scopes.length;t<r;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!n){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Xi(){return le}let U;const st=new WeakSet;class zr{constructor(n){this.fn=n,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,le&&le.active&&le.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,st.has(this)&&(st.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Vr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,rr(this),Wr(this);const n=U,t=fe;U=this,fe=!0;try{return this.fn()}finally{Kr(this),U=n,fe=t,this.flags&=-3}}stop(){if(this.flags&1){for(let n=this.deps;n;n=n.nextDep)Lt(n);this.deps=this.depsTail=void 0,rr(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?st.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){gt(this)&&this.run()}get dirty(){return gt(this)}}let $r=0,pn,hn;function Vr(e,n=!1){if(e.flags|=8,n){e.next=hn,hn=e;return}e.next=pn,pn=e}function kt(){$r++}function Dt(){if(--$r>0)return;if(hn){let n=hn;for(hn=void 0;n;){const t=n.next;n.next=void 0,n.flags&=-9,n=t}}let e;for(;pn;){let n=pn;for(pn=void 0;n;){const t=n.next;if(n.next=void 0,n.flags&=-9,n.flags&1)try{n.trigger()}catch(r){e||(e=r)}n=t}}if(e)throw e}function Wr(e){for(let n=e.deps;n;n=n.nextDep)n.version=-1,n.prevActiveLink=n.dep.activeLink,n.dep.activeLink=n}function Kr(e){let n,t=e.depsTail,r=t;for(;r;){const i=r.prevDep;r.version===-1?(r===t&&(t=i),Lt(r),Zi(r)):n=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=i}e.deps=n,e.depsTail=t}function gt(e){for(let n=e.deps;n;n=n.nextDep)if(n.dep.version!==n.version||n.dep.computed&&(qr(n.dep.computed)||n.dep.version!==n.version))return!0;return!!e._dirty}function qr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===yn)||(e.globalVersion=yn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!gt(e))))return;e.flags|=2;const n=e.dep,t=U,r=fe;U=e,fe=!0;try{Wr(e);const i=e.fn(e._value);(n.version===0||_e(i,e._value))&&(e.flags|=128,e._value=i,n.version++)}catch(i){throw n.version++,i}finally{U=t,fe=r,Kr(e),e.flags&=-3}}function Lt(e,n=!1){const{dep:t,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),t.subs===e&&(t.subs=r,!r&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)Lt(s,!0)}!n&&!--t.sc&&t.map&&t.map.delete(t.key)}function Zi(e){const{prevDep:n,nextDep:t}=e;n&&(n.nextDep=t,e.prevDep=void 0),t&&(t.prevDep=n,e.nextDep=void 0)}let fe=!0;const Qr=[];function Fe(){Qr.push(fe),fe=!1}function Me(){const e=Qr.pop();fe=e===void 0?!0:e}function rr(e){const{cleanup:n}=e;if(e.cleanup=void 0,n){const t=U;U=void 0;try{n()}finally{U=t}}}let yn=0;class es{constructor(n,t){this.sub=n,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Nt{constructor(n){this.computed=n,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(n){if(!U||!fe||U===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==U)t=this.activeLink=new es(U,this),U.deps?(t.prevDep=U.depsTail,U.depsTail.nextDep=t,U.depsTail=t):U.deps=U.depsTail=t,Jr(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const r=t.nextDep;r.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=r),t.prevDep=U.depsTail,t.nextDep=void 0,U.depsTail.nextDep=t,U.depsTail=t,U.deps===t&&(U.deps=r)}return t}trigger(n){this.version++,yn++,this.notify(n)}notify(n){kt();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Dt()}}}function Jr(e){if(e.dep.sc++,e.sub.flags&4){const n=e.dep.computed;if(n&&!e.dep.subs){n.flags|=20;for(let r=n.deps;r;r=r.nextDep)Jr(r)}const t=e.dep.subs;t!==e&&(e.prevSub=t,t&&(t.nextSub=e)),e.dep.subs=e}}const mt=new WeakMap,Ke=Symbol(""),vt=Symbol(""),xn=Symbol("");function Y(e,n,t){if(fe&&U){let r=mt.get(e);r||mt.set(e,r=new Map);let i=r.get(t);i||(r.set(t,i=new Nt),i.map=r,i.key=t),i.track()}}function Oe(e,n,t,r,i,s){const o=mt.get(e);if(!o){yn++;return}const a=c=>{c&&c.trigger()};if(kt(),n==="clear")o.forEach(a);else{const c=O(e),p=c&&Ot(t);if(c&&t==="length"){const f=Number(r);o.forEach((h,S)=>{(S==="length"||S===xn||!Ce(S)&&S>=f)&&a(h)})}else switch((t!==void 0||o.has(void 0))&&a(o.get(t)),p&&a(o.get(xn)),n){case"add":c?p&&a(o.get("length")):(a(o.get(Ke)),Xe(e)&&a(o.get(vt)));break;case"delete":c||(a(o.get(Ke)),Xe(e)&&a(o.get(vt)));break;case"set":Xe(e)&&a(o.get(Ke));break}}Dt()}function Qe(e){const n=k(e);return n===e?n:(Y(n,"iterate",xn),ue(e)?n:n.map(Re))}function Ht(e){return Y(e=k(e),"iterate",xn),e}function xe(e,n){return je(e)?wn(Ze(e)?Re(n):n):Re(n)}const ns={__proto__:null,[Symbol.iterator](){return ot(this,Symbol.iterator,e=>xe(this,e))},concat(...e){return Qe(this).concat(...e.map(n=>O(n)?Qe(n):n))},entries(){return ot(this,"entries",e=>(e[1]=xe(this,e[1]),e))},every(e,n){return Te(this,"every",e,n,void 0,arguments)},filter(e,n){return Te(this,"filter",e,n,t=>t.map(r=>xe(this,r)),arguments)},find(e,n){return Te(this,"find",e,n,t=>xe(this,t),arguments)},findIndex(e,n){return Te(this,"findIndex",e,n,void 0,arguments)},findLast(e,n){return Te(this,"findLast",e,n,t=>xe(this,t),arguments)},findLastIndex(e,n){return Te(this,"findLastIndex",e,n,void 0,arguments)},forEach(e,n){return Te(this,"forEach",e,n,void 0,arguments)},includes(...e){return lt(this,"includes",e)},indexOf(...e){return lt(this,"indexOf",e)},join(e){return Qe(this).join(e)},lastIndexOf(...e){return lt(this,"lastIndexOf",e)},map(e,n){return Te(this,"map",e,n,void 0,arguments)},pop(){return cn(this,"pop")},push(...e){return cn(this,"push",e)},reduce(e,...n){return ir(this,"reduce",e,n)},reduceRight(e,...n){return ir(this,"reduceRight",e,n)},shift(){return cn(this,"shift")},some(e,n){return Te(this,"some",e,n,void 0,arguments)},splice(...e){return cn(this,"splice",e)},toReversed(){return Qe(this).toReversed()},toSorted(e){return Qe(this).toSorted(e)},toSpliced(...e){return Qe(this).toSpliced(...e)},unshift(...e){return cn(this,"unshift",e)},values(){return ot(this,"values",e=>xe(this,e))}};function ot(e,n,t){const r=Ht(e),i=r[n]();return r!==e&&!ue(e)&&(i._next=i.next,i.next=()=>{const s=i._next();return s.done||(s.value=t(s.value)),s}),i}const ts=Array.prototype;function Te(e,n,t,r,i,s){const o=Ht(e),a=o!==e&&!ue(e),c=o[n];if(c!==ts[n]){const h=c.apply(e,s);return a?Re(h):h}let p=t;o!==e&&(a?p=function(h,S){return t.call(this,xe(e,h),S,e)}:t.length>2&&(p=function(h,S){return t.call(this,h,S,e)}));const f=c.call(o,p,r);return a&&i?i(f):f}function ir(e,n,t,r){const i=Ht(e),s=i!==e&&!ue(e);let o=t,a=!1;i!==e&&(s?(a=r.length===0,o=function(p,f,h){return a&&(a=!1,p=xe(e,p)),t.call(this,p,xe(e,f),h,e)}):t.length>3&&(o=function(p,f,h){return t.call(this,p,f,h,e)}));const c=i[n](o,...r);return a?xe(e,c):c}function lt(e,n,t){const r=k(e);Y(r,"iterate",xn);const i=r[n](...t);return(i===-1||i===!1)&&zt(t[0])?(t[0]=k(t[0]),r[n](...t)):i}function cn(e,n,t=[]){Fe(),kt();const r=k(e)[n].apply(e,t);return Dt(),Me(),r}const rs=It("__proto__,__v_isRef,__isVue"),Yr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ce));function is(e){Ce(e)||(e=String(e));const n=k(this);return Y(n,"has",e),n.hasOwnProperty(e)}class Gr{constructor(n=!1,t=!1){this._isReadonly=n,this._isShallow=t}get(n,t,r){if(t==="__v_skip")return n.__v_skip;const i=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!i;if(t==="__v_isReadonly")return i;if(t==="__v_isShallow")return s;if(t==="__v_raw")return r===(i?s?hs:ni:s?ei:Zr).get(n)||Object.getPrototypeOf(n)===Object.getPrototypeOf(r)?n:void 0;const o=O(n);if(!i){let c;if(o&&(c=ns[t]))return c;if(t==="hasOwnProperty")return is}const a=Reflect.get(n,t,X(n)?n:r);if((Ce(t)?Yr.has(t):rs(t))||(i||Y(n,"get",t),s))return a;if(X(a)){const c=o&&Ot(t)?a:a.value;return i&&H(c)?yt(c):c}return H(a)?i?yt(a):Bt(a):a}}class Xr extends Gr{constructor(n=!1){super(!1,n)}set(n,t,r,i){let s=n[t];const o=O(n)&&Ot(t);if(!this._isShallow){const p=je(s);if(!ue(r)&&!je(r)&&(s=k(s),r=k(r)),!o&&X(s)&&!X(r))return p||(s.value=r),!0}const a=o?Number(t)<n.length:D(n,t),c=Reflect.set(n,t,r,X(n)?n:i);return n===k(i)&&(a?_e(r,s)&&Oe(n,"set",t,r):Oe(n,"add",t,r)),c}deleteProperty(n,t){const r=D(n,t);n[t];const i=Reflect.deleteProperty(n,t);return i&&r&&Oe(n,"delete",t,void 0),i}has(n,t){const r=Reflect.has(n,t);return(!Ce(t)||!Yr.has(t))&&Y(n,"has",t),r}ownKeys(n){return Y(n,"iterate",O(n)?"length":Ke),Reflect.ownKeys(n)}}class ss extends Gr{constructor(n=!1){super(!0,n)}set(n,t){return!0}deleteProperty(n,t){return!0}}const os=new Xr,ls=new ss,as=new Xr(!0);const bt=e=>e,Rn=e=>Reflect.getPrototypeOf(e);function cs(e,n,t){return function(...r){const i=this.__v_raw,s=k(i),o=Xe(s),a=e==="entries"||e===Symbol.iterator&&o,c=e==="keys"&&o,p=i[e](...r),f=t?bt:n?wn:Re;return!n&&Y(s,"iterate",c?vt:Ke),J(Object.create(p),{next(){const{value:h,done:S}=p.next();return S?{value:h,done:S}:{value:a?[f(h[0]),f(h[1])]:f(h),done:S}}})}}function kn(e){return function(...n){return e==="delete"?!1:e==="clear"?void 0:this}}function ds(e,n){const t={get(i){const s=this.__v_raw,o=k(s),a=k(i);e||(_e(i,a)&&Y(o,"get",i),Y(o,"get",a));const{has:c}=Rn(o),p=n?bt:e?wn:Re;if(c.call(o,i))return p(s.get(i));if(c.call(o,a))return p(s.get(a));s!==o&&s.get(i)},get size(){const i=this.__v_raw;return!e&&Y(k(i),"iterate",Ke),i.size},has(i){const s=this.__v_raw,o=k(s),a=k(i);return e||(_e(i,a)&&Y(o,"has",i),Y(o,"has",a)),i===a?s.has(i):s.has(i)||s.has(a)},forEach(i,s){const o=this,a=o.__v_raw,c=k(a),p=n?bt:e?wn:Re;return!e&&Y(c,"iterate",Ke),a.forEach((f,h)=>i.call(s,p(f),p(h),o))}};return J(t,e?{add:kn("add"),set:kn("set"),delete:kn("delete"),clear:kn("clear")}:{add(i){const s=k(this),o=Rn(s),a=k(i),c=!n&&!ue(i)&&!je(i)?a:i;return o.has.call(s,c)||_e(i,c)&&o.has.call(s,i)||_e(a,c)&&o.has.call(s,a)||(s.add(c),Oe(s,"add",c,c)),this},set(i,s){!n&&!ue(s)&&!je(s)&&(s=k(s));const o=k(this),{has:a,get:c}=Rn(o);let p=a.call(o,i);p||(i=k(i),p=a.call(o,i));const f=c.call(o,i);return o.set(i,s),p?_e(s,f)&&Oe(o,"set",i,s):Oe(o,"add",i,s),this},delete(i){const s=k(this),{has:o,get:a}=Rn(s);let c=o.call(s,i);c||(i=k(i),c=o.call(s,i)),a&&a.call(s,i);const p=s.delete(i);return c&&Oe(s,"delete",i,void 0),p},clear(){const i=k(this),s=i.size!==0,o=i.clear();return s&&Oe(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{t[i]=cs(i,e,n)}),t}function jt(e,n){const t=ds(e,n);return(r,i,s)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_raw"?r:Reflect.get(D(t,i)&&i in r?t:r,i,s)}const fs={get:jt(!1,!1)},us={get:jt(!1,!0)},ps={get:jt(!0,!1)};const Zr=new WeakMap,ei=new WeakMap,ni=new WeakMap,hs=new WeakMap;function gs(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ms(e){return e.__v_skip||!Object.isExtensible(e)?0:gs(Bi(e))}function Bt(e){return je(e)?e:Ut(e,!1,os,fs,Zr)}function vs(e){return Ut(e,!1,as,us,ei)}function yt(e){return Ut(e,!0,ls,ps,ni)}function Ut(e,n,t,r,i){if(!H(e)||e.__v_raw&&!(n&&e.__v_isReactive))return e;const s=ms(e);if(s===0)return e;const o=i.get(e);if(o)return o;const a=new Proxy(e,s===2?r:t);return i.set(e,a),a}function Ze(e){return je(e)?Ze(e.__v_raw):!!(e&&e.__v_isReactive)}function je(e){return!!(e&&e.__v_isReadonly)}function ue(e){return!!(e&&e.__v_isShallow)}function zt(e){return e?!!e.__v_raw:!1}function k(e){const n=e&&e.__v_raw;return n?k(n):e}function bs(e){return!D(e,"__v_skip")&&Object.isExtensible(e)&&Nr(e,"__v_skip",!0),e}const Re=e=>H(e)?Bt(e):e,wn=e=>H(e)?yt(e):e;function X(e){return e?e.__v_isRef===!0:!1}function ys(e){return xs(e,!1)}function xs(e,n){return X(e)?e:new ws(e,n)}class ws{constructor(n,t){this.dep=new Nt,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?n:k(n),this._value=t?n:Re(n),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(n){const t=this._rawValue,r=this.__v_isShallow||ue(n)||je(n);n=r?n:k(n),_e(n,t)&&(this._rawValue=n,this._value=r?n:Re(n),this.dep.trigger())}}function _s(e){return X(e)?e.value:e}const Ss={get:(e,n,t)=>n==="__v_raw"?e:_s(Reflect.get(e,n,t)),set:(e,n,t,r)=>{const i=e[n];return X(i)&&!X(t)?(i.value=t,!0):Reflect.set(e,n,t,r)}};function ti(e){return Ze(e)?e:new Proxy(e,Ss)}class Cs{constructor(n,t,r){this.fn=n,this.setter=t,this._value=void 0,this.dep=new Nt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=yn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&U!==this)return Vr(this,!0),!0}get value(){const n=this.dep.track();return qr(this),n&&(n.version=this.dep.version),this._value}set value(n){this.setter&&this.setter(n)}}function As(e,n,t=!1){let r,i;return F(e)?r=e:(r=e.get,i=e.set),new Cs(r,i,t)}const Dn={},jn=new WeakMap;let We;function Ts(e,n=!1,t=We){if(t){let r=jn.get(t);r||jn.set(t,r=[]),r.push(e)}}function Is(e,n,t=z){const{immediate:r,deep:i,once:s,scheduler:o,augmentJob:a,call:c}=t,p=I=>i?I:ue(I)||i===!1||i===0?He(I,1):He(I);let f,h,S,C,N=!1,E=!1;if(X(e)?(h=()=>e.value,N=ue(e)):Ze(e)?(h=()=>p(e),N=!0):O(e)?(E=!0,N=e.some(I=>Ze(I)||ue(I)),h=()=>e.map(I=>{if(X(I))return I.value;if(Ze(I))return p(I);if(F(I))return c?c(I,2):I()})):F(e)?n?h=c?()=>c(e,2):e:h=()=>{if(S){Fe();try{S()}finally{Me()}}const I=We;We=f;try{return c?c(e,3,[C]):e(C)}finally{We=I}}:h=Se,n&&i){const I=h,q=i===!0?1/0:i;h=()=>He(I(),q)}const K=Xi(),V=()=>{f.stop(),K&&K.active&&Et(K.effects,f)};if(s&&n){const I=n;n=(...q)=>{I(...q),V()}}let R=E?new Array(e.length).fill(Dn):Dn;const $=I=>{if(!(!(f.flags&1)||!f.dirty&&!I))if(n){const q=f.run();if(i||N||(E?q.some((De,pe)=>_e(De,R[pe])):_e(q,R))){S&&S();const De=We;We=f;try{const pe=[q,R===Dn?void 0:E&&R[0]===Dn?[]:R,C];R=q,c?c(n,3,pe):n(...pe)}finally{We=De}}}else f.run()};return a&&a($),f=new zr(h),f.scheduler=o?()=>o($,!1):$,C=I=>Ts(I,!1,f),S=f.onStop=()=>{const I=jn.get(f);if(I){if(c)c(I,4);else for(const q of I)q();jn.delete(f)}},n?r?$(!0):R=f.run():o?o($.bind(null,!0),!0):f.run(),V.pause=f.pause.bind(f),V.resume=f.resume.bind(f),V.stop=V,V}function He(e,n=1/0,t){if(n<=0||!H(e)||e.__v_skip||(t=t||new Map,(t.get(e)||0)>=n))return e;if(t.set(e,n),n--,X(e))He(e.value,n,t);else if(O(e))for(let r=0;r<e.length;r++)He(e[r],n,t);else if(Rr(e)||Xe(e))e.forEach(r=>{He(r,n,t)});else if(Lr(e)){for(const r in e)He(e[r],n,t);for(const r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&He(e[r],n,t)}return e}/**
* @vue/runtime-core v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Tn(e,n,t,r){try{return r?e(...r):e()}catch(i){Yn(i,n,t)}}function Ae(e,n,t,r){if(F(e)){const i=Tn(e,n,t,r);return i&&kr(i)&&i.catch(s=>{Yn(s,n,t)}),i}if(O(e)){const i=[];for(let s=0;s<e.length;s++)i.push(Ae(e[s],n,t,r));return i}}function Yn(e,n,t,r=!0){const i=n?n.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:o}=n&&n.appContext.config||z;if(n){let a=n.parent;const c=n.proxy,p=`https://vuejs.org/error-reference/#runtime-${t}`;for(;a;){const f=a.ec;if(f){for(let h=0;h<f.length;h++)if(f[h](e,c,p)===!1)return}a=a.parent}if(s){Fe(),Tn(s,null,10,[e,c,p]),Me();return}}Ps(e,t,i,r,o)}function Ps(e,n,t,r=!0,i=!1){if(i)throw e;console.error(e)}const te=[];let ye=-1;const en=[];let Ne=null,Je=0;const ri=Promise.resolve();let Bn=null;function Es(e){const n=Bn||ri;return e?n.then(this?e.bind(this):e):n}function Os(e){let n=ye+1,t=te.length;for(;n<t;){const r=n+t>>>1,i=te[r],s=_n(i);s<e||s===e&&i.flags&2?n=r+1:t=r}return n}function $t(e){if(!(e.flags&1)){const n=_n(e),t=te[te.length-1];!t||!(e.flags&2)&&n>=_n(t)?te.push(e):te.splice(Os(n),0,e),e.flags|=1,ii()}}function ii(){Bn||(Bn=ri.then(oi))}function Fs(e){O(e)?en.push(...e):Ne&&e.id===-1?Ne.splice(Je+1,0,e):e.flags&1||(en.push(e),e.flags|=1),ii()}function sr(e,n,t=ye+1){for(;t<te.length;t++){const r=te[t];if(r&&r.flags&2){if(e&&r.id!==e.uid)continue;te.splice(t,1),t--,r.flags&4&&(r.flags&=-2),r(),r.flags&4||(r.flags&=-2)}}}function si(e){if(en.length){const n=[...new Set(en)].sort((t,r)=>_n(t)-_n(r));if(en.length=0,Ne){Ne.push(...n);return}for(Ne=n,Je=0;Je<Ne.length;Je++){const t=Ne[Je];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}Ne=null,Je=0}}const _n=e=>e.id==null?e.flags&2?-1:1/0:e.id;function oi(e){try{for(ye=0;ye<te.length;ye++){const n=te[ye];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Tn(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;ye<te.length;ye++){const n=te[ye];n&&(n.flags&=-2)}ye=-1,te.length=0,si(),Bn=null,(te.length||en.length)&&oi()}}let de=null,li=null;function Un(e){const n=de;return de=e,li=e&&e.type.__scopeId||null,n}function Ms(e,n=de,t){if(!n||e._n)return e;const r=(...i)=>{r._d&&vr(-1);const s=Un(n);let o;try{o=e(...i)}finally{Un(s),r._d&&vr(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function $e(e,n,t,r){const i=e.dirs,s=n&&n.dirs;for(let o=0;o<i.length;o++){const a=i[o];s&&(a.oldValue=s[o].value);let c=a.dir[r];c&&(Fe(),Ae(c,t,8,[e.el,a,e,n]),Me())}}function Rs(e,n){if(G){let t=G.provides;const r=G.parent&&G.parent.provides;r===t&&(t=G.provides=Object.create(r)),t[e]=n}}function Ln(e,n,t=!1){const r=Bo();if(r||nn){let i=nn?nn._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return t&&F(n)?n.call(r&&r.proxy):n}}const ks=Symbol.for("v-scx"),Ds=()=>Ln(ks);function at(e,n,t){return ai(e,n,t)}function ai(e,n,t=z){const{immediate:r,deep:i,flush:s,once:o}=t,a=J({},t),c=n&&r||!n&&s!=="post";let p;if(Cn){if(s==="sync"){const C=Ds();p=C.__watcherHandles||(C.__watcherHandles=[])}else if(!c){const C=()=>{};return C.stop=Se,C.resume=Se,C.pause=Se,C}}const f=G;a.call=(C,N,E)=>Ae(C,f,N,E);let h=!1;s==="post"?a.scheduler=C=>{oe(C,f&&f.suspense)}:s!=="sync"&&(h=!0,a.scheduler=(C,N)=>{N?C():$t(C)}),a.augmentJob=C=>{n&&(C.flags|=4),h&&(C.flags|=2,f&&(C.id=f.uid,C.i=f))};const S=Is(e,n,a);return Cn&&(p?p.push(S):c&&S()),S}function Ls(e,n,t){const r=this.proxy,i=Q(e)?e.includes(".")?ci(r,e):()=>r[e]:e.bind(r,r);let s;F(n)?s=n:(s=n.handler,t=n);const o=In(this),a=ai(i,s.bind(r),t);return o(),a}function ci(e,n){const t=n.split(".");return()=>{let r=e;for(let i=0;i<t.length&&r;i++)r=r[t[i]];return r}}const Ns=Symbol("_vte"),Hs=e=>e.__isTeleport,js=Symbol("_leaveCb");function Vt(e,n){e.shapeFlag&6&&e.component?(e.transition=n,Vt(e.component.subTree,n)):e.shapeFlag&128?(e.ssContent.transition=n.clone(e.ssContent),e.ssFallback.transition=n.clone(e.ssFallback)):e.transition=n}function Bs(e,n){return F(e)?J({name:e.name},n,{setup:e}):e}function di(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function or(e,n){let t;return!!((t=Object.getOwnPropertyDescriptor(e,n))&&!t.configurable)}const zn=new WeakMap;function gn(e,n,t,r,i=!1){if(O(e)){e.forEach((E,K)=>gn(E,n&&(O(n)?n[K]:n),t,r,i));return}if(mn(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&gn(e,n,t,r.component.subTree);return}const s=r.shapeFlag&4?Qt(r.component):r.el,o=i?null:s,{i:a,r:c}=e,p=n&&n.r,f=a.refs===z?a.refs={}:a.refs,h=a.setupState,S=k(h),C=h===z?Mr:E=>or(f,E)?!1:D(S,E),N=(E,K)=>!(K&&or(f,K));if(p!=null&&p!==c){if(lr(n),Q(p))f[p]=null,C(p)&&(h[p]=null);else if(X(p)){const E=n;N(p,E.k)&&(p.value=null),E.k&&(f[E.k]=null)}}if(F(c))Tn(c,a,12,[o,f]);else{const E=Q(c),K=X(c);if(E||K){const V=()=>{if(e.f){const R=E?C(c)?h[c]:f[c]:N()||!e.k?c.value:f[e.k];if(i)O(R)&&Et(R,s);else if(O(R))R.includes(s)||R.push(s);else if(E)f[c]=[s],C(c)&&(h[c]=f[c]);else{const $=[s];N(c,e.k)&&(c.value=$),e.k&&(f[e.k]=$)}}else E?(f[c]=o,C(c)&&(h[c]=o)):K&&(N(c,e.k)&&(c.value=o),e.k&&(f[e.k]=o))};if(o){const R=()=>{V(),zn.delete(e)};R.id=-1,zn.set(e,R),oe(R,t)}else lr(e),V()}}}function lr(e){const n=zn.get(e);n&&(n.flags|=8,zn.delete(e))}Jn().requestIdleCallback;Jn().cancelIdleCallback;const mn=e=>!!e.type.__asyncLoader,fi=e=>e.type.__isKeepAlive;function Us(e,n){ui(e,"a",n)}function zs(e,n){ui(e,"da",n)}function ui(e,n,t=G){const r=e.__wdc||(e.__wdc=()=>{let i=t;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(Gn(n,r,t),t){let i=t.parent;for(;i&&i.parent;)fi(i.parent.vnode)&&$s(r,n,t,i),i=i.parent}}function $s(e,n,t,r){const i=Gn(n,e,r,!0);pi(()=>{Et(r[n],i)},t)}function Gn(e,n,t=G,r=!1){if(t){const i=t[e]||(t[e]=[]),s=n.__weh||(n.__weh=(...o)=>{Fe();const a=In(t),c=Ae(n,t,e,o);return a(),Me(),c});return r?i.unshift(s):i.push(s),s}}const ke=e=>(n,t=G)=>{(!Cn||e==="sp")&&Gn(e,(...r)=>n(...r),t)},Vs=ke("bm"),Ws=ke("m"),Ks=ke("bu"),qs=ke("u"),Qs=ke("bum"),pi=ke("um"),Js=ke("sp"),Ys=ke("rtg"),Gs=ke("rtc");function Xs(e,n=G){Gn("ec",e,n)}const Zs="components";function eo(e,n){return to(Zs,e,!0,n)||e}const no=Symbol.for("v-ndc");function to(e,n,t=!0,r=!1){const i=de||G;if(i){const s=i.type;{const a=Wo(s,!1);if(a&&(a===n||a===re(n)||a===Qn(re(n))))return s}const o=ar(i[e]||s[e],n)||ar(i.appContext[e],n);return!o&&r?s:o}}function ar(e,n){return e&&(e[n]||e[re(n)]||e[Qn(re(n))])}const xt=e=>e?Ri(e)?Qt(e):xt(e.parent):null,vn=J(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>xt(e.parent),$root:e=>xt(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>gi(e),$forceUpdate:e=>e.f||(e.f=()=>{$t(e.update)}),$nextTick:e=>e.n||(e.n=Es.bind(e.proxy)),$watch:e=>Ls.bind(e)}),ct=(e,n)=>e!==z&&!e.__isScriptSetup&&D(e,n),ro={get({_:e},n){if(n==="__v_skip")return!0;const{ctx:t,setupState:r,data:i,props:s,accessCache:o,type:a,appContext:c}=e;if(n[0]!=="$"){const S=o[n];if(S!==void 0)switch(S){case 1:return r[n];case 2:return i[n];case 4:return t[n];case 3:return s[n]}else{if(ct(r,n))return o[n]=1,r[n];if(i!==z&&D(i,n))return o[n]=2,i[n];if(D(s,n))return o[n]=3,s[n];if(t!==z&&D(t,n))return o[n]=4,t[n];wt&&(o[n]=0)}}const p=vn[n];let f,h;if(p)return n==="$attrs"&&Y(e.attrs,"get",""),p(e);if((f=a.__cssModules)&&(f=f[n]))return f;if(t!==z&&D(t,n))return o[n]=4,t[n];if(h=c.config.globalProperties,D(h,n))return h[n]},set({_:e},n,t){const{data:r,setupState:i,ctx:s}=e;return ct(i,n)?(i[n]=t,!0):r!==z&&D(r,n)?(r[n]=t,!0):D(e.props,n)||n[0]==="$"&&n.slice(1)in e?!1:(s[n]=t,!0)},has({_:{data:e,setupState:n,accessCache:t,ctx:r,appContext:i,props:s,type:o}},a){let c;return!!(t[a]||e!==z&&a[0]!=="$"&&D(e,a)||ct(n,a)||D(s,a)||D(r,a)||D(vn,a)||D(i.config.globalProperties,a)||(c=o.__cssModules)&&c[a])},defineProperty(e,n,t){return t.get!=null?e._.accessCache[n]=0:D(t,"value")&&this.set(e,n,t.value,null),Reflect.defineProperty(e,n,t)}};function cr(e){return O(e)?e.reduce((n,t)=>(n[t]=null,n),{}):e}let wt=!0;function io(e){const n=gi(e),t=e.proxy,r=e.ctx;wt=!1,n.beforeCreate&&dr(n.beforeCreate,e,"bc");const{data:i,computed:s,methods:o,watch:a,provide:c,inject:p,created:f,beforeMount:h,mounted:S,beforeUpdate:C,updated:N,activated:E,deactivated:K,beforeDestroy:V,beforeUnmount:R,destroyed:$,unmounted:I,render:q,renderTracked:De,renderTriggered:pe,errorCaptured:Le,serverPrefetch:Pn,expose:Be,inheritAttrs:sn,components:En,directives:On,filters:et}=n;if(p&&so(p,r,null),o)for(const W in o){const j=o[W];F(j)&&(r[W]=j.bind(t))}if(i){const W=i.call(t,t);H(W)&&(e.data=Bt(W))}if(wt=!0,s)for(const W in s){const j=s[W],Ue=F(j)?j.bind(t,t):F(j.get)?j.get.bind(t,t):Se,Fn=!F(j)&&F(j.set)?j.set.bind(t):Se,ze=Wn({get:Ue,set:Fn});Object.defineProperty(r,W,{enumerable:!0,configurable:!0,get:()=>ze.value,set:he=>ze.value=he})}if(a)for(const W in a)hi(a[W],r,t,W);if(c){const W=F(c)?c.call(t):c;Reflect.ownKeys(W).forEach(j=>{Rs(j,W[j])})}f&&dr(f,e,"c");function Z(W,j){O(j)?j.forEach(Ue=>W(Ue.bind(t))):j&&W(j.bind(t))}if(Z(Vs,h),Z(Ws,S),Z(Ks,C),Z(qs,N),Z(Us,E),Z(zs,K),Z(Xs,Le),Z(Gs,De),Z(Ys,pe),Z(Qs,R),Z(pi,I),Z(Js,Pn),O(Be))if(Be.length){const W=e.exposed||(e.exposed={});Be.forEach(j=>{Object.defineProperty(W,j,{get:()=>t[j],set:Ue=>t[j]=Ue,enumerable:!0})})}else e.exposed||(e.exposed={});q&&e.render===Se&&(e.render=q),sn!=null&&(e.inheritAttrs=sn),En&&(e.components=En),On&&(e.directives=On),Pn&&di(e)}function so(e,n,t=Se){O(e)&&(e=_t(e));for(const r in e){const i=e[r];let s;H(i)?"default"in i?s=Ln(i.from||r,i.default,!0):s=Ln(i.from||r):s=Ln(i),X(s)?Object.defineProperty(n,r,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):n[r]=s}}function dr(e,n,t){Ae(O(e)?e.map(r=>r.bind(n.proxy)):e.bind(n.proxy),n,t)}function hi(e,n,t,r){let i=r.includes(".")?ci(t,r):()=>t[r];if(Q(e)){const s=n[e];F(s)&&at(i,s)}else if(F(e))at(i,e.bind(t));else if(H(e))if(O(e))e.forEach(s=>hi(s,n,t,r));else{const s=F(e.handler)?e.handler.bind(t):n[e.handler];F(s)&&at(i,s,e)}}function gi(e){const n=e.type,{mixins:t,extends:r}=n,{mixins:i,optionsCache:s,config:{optionMergeStrategies:o}}=e.appContext,a=s.get(n);let c;return a?c=a:!i.length&&!t&&!r?c=n:(c={},i.length&&i.forEach(p=>$n(c,p,o,!0)),$n(c,n,o)),H(n)&&s.set(n,c),c}function $n(e,n,t,r=!1){const{mixins:i,extends:s}=n;s&&$n(e,s,t,!0),i&&i.forEach(o=>$n(e,o,t,!0));for(const o in n)if(!(r&&o==="expose")){const a=oo[o]||t&&t[o];e[o]=a?a(e[o],n[o]):n[o]}return e}const oo={data:fr,props:ur,emits:ur,methods:fn,computed:fn,beforeCreate:ee,created:ee,beforeMount:ee,mounted:ee,beforeUpdate:ee,updated:ee,beforeDestroy:ee,beforeUnmount:ee,destroyed:ee,unmounted:ee,activated:ee,deactivated:ee,errorCaptured:ee,serverPrefetch:ee,components:fn,directives:fn,watch:ao,provide:fr,inject:lo};function fr(e,n){return n?e?function(){return J(F(e)?e.call(this,this):e,F(n)?n.call(this,this):n)}:n:e}function lo(e,n){return fn(_t(e),_t(n))}function _t(e){if(O(e)){const n={};for(let t=0;t<e.length;t++)n[e[t]]=e[t];return n}return e}function ee(e,n){return e?[...new Set([].concat(e,n))]:n}function fn(e,n){return e?J(Object.create(null),e,n):n}function ur(e,n){return e?O(e)&&O(n)?[...new Set([...e,...n])]:J(Object.create(null),cr(e),cr(n??{})):n}function ao(e,n){if(!e)return n;if(!n)return e;const t=J(Object.create(null),e);for(const r in n)t[r]=ee(e[r],n[r]);return t}function mi(){return{app:null,config:{isNativeTag:Mr,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let co=0;function fo(e,n){return function(r,i=null){F(r)||(r=J({},r)),i!=null&&!H(i)&&(i=null);const s=mi(),o=new WeakSet,a=[];let c=!1;const p=s.app={_uid:co++,_component:r,_props:i,_container:null,_context:s,_instance:null,version:qo,get config(){return s.config},set config(f){},use(f,...h){return o.has(f)||(f&&F(f.install)?(o.add(f),f.install(p,...h)):F(f)&&(o.add(f),f(p,...h))),p},mixin(f){return s.mixins.includes(f)||s.mixins.push(f),p},component(f,h){return h?(s.components[f]=h,p):s.components[f]},directive(f,h){return h?(s.directives[f]=h,p):s.directives[f]},mount(f,h,S){if(!c){const C=p._ceVNode||ne(r,i);return C.appContext=s,S===!0?S="svg":S===!1&&(S=void 0),e(C,f,S),c=!0,p._container=f,f.__vue_app__=p,Qt(C.component)}},onUnmount(f){a.push(f)},unmount(){c&&(Ae(a,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(f,h){return s.provides[f]=h,p},runWithContext(f){const h=nn;nn=p;try{return f()}finally{nn=h}}};return p}}let nn=null;const uo=(e,n)=>n==="modelValue"||n==="model-value"?e.modelModifiers:e[`${n}Modifiers`]||e[`${re(n)}Modifiers`]||e[`${qe(n)}Modifiers`];function po(e,n,...t){if(e.isUnmounted)return;const r=e.vnode.props||z;let i=t;const s=n.startsWith("update:"),o=s&&uo(r,n.slice(7));o&&(o.trim&&(i=t.map(f=>Q(f)?f.trim():f)),o.number&&(i=t.map($i)));let a,c=r[a=tt(n)]||r[a=tt(re(n))];!c&&s&&(c=r[a=tt(qe(n))]),c&&Ae(c,e,6,i);const p=r[a+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Ae(p,e,6,i)}}const ho=new WeakMap;function vi(e,n,t=!1){const r=t?ho:n.emitsCache,i=r.get(e);if(i!==void 0)return i;const s=e.emits;let o={},a=!1;if(!F(e)){const c=p=>{const f=vi(p,n,!0);f&&(a=!0,J(o,f))};!t&&n.mixins.length&&n.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}return!s&&!a?(H(e)&&r.set(e,null),null):(O(s)?s.forEach(c=>o[c]=null):J(o,s),H(e)&&r.set(e,o),o)}function Xn(e,n){return!e||!Kn(n)?!1:(n=n.slice(2).replace(/Once$/,""),D(e,n[0].toLowerCase()+n.slice(1))||D(e,qe(n))||D(e,n))}function pr(e){const{type:n,vnode:t,proxy:r,withProxy:i,propsOptions:[s],slots:o,attrs:a,emit:c,render:p,renderCache:f,props:h,data:S,setupState:C,ctx:N,inheritAttrs:E}=e,K=Un(e);let V,R;try{if(t.shapeFlag&4){const I=i||r,q=I;V=we(p.call(q,I,f,h,C,S,N)),R=a}else{const I=n;V=we(I.length>1?I(h,{attrs:a,slots:o,emit:c}):I(h,null)),R=n.props?a:go(a)}}catch(I){bn.length=0,Yn(I,e,1),V=ne(tn)}let $=V;if(R&&E!==!1){const I=Object.keys(R),{shapeFlag:q}=$;I.length&&q&7&&(s&&I.some(Pt)&&(R=mo(R,s)),$=rn($,R,!1,!0))}return t.dirs&&($=rn($,null,!1,!0),$.dirs=$.dirs?$.dirs.concat(t.dirs):t.dirs),t.transition&&Vt($,t.transition),V=$,Un(K),V}const go=e=>{let n;for(const t in e)(t==="class"||t==="style"||Kn(t))&&((n||(n={}))[t]=e[t]);return n},mo=(e,n)=>{const t={};for(const r in e)(!Pt(r)||!(r.slice(9)in n))&&(t[r]=e[r]);return t};function vo(e,n,t){const{props:r,children:i,component:s}=e,{props:o,children:a,patchFlag:c}=n,p=s.emitsOptions;if(n.dirs||n.transition)return!0;if(t&&c>=0){if(c&1024)return!0;if(c&16)return r?hr(r,o,p):!!o;if(c&8){const f=n.dynamicProps;for(let h=0;h<f.length;h++){const S=f[h];if(bi(o,r,S)&&!Xn(p,S))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?hr(r,o,p):!0:!!o;return!1}function hr(e,n,t){const r=Object.keys(n);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){const s=r[i];if(bi(n,e,s)&&!Xn(t,s))return!0}return!1}function bi(e,n,t){const r=e[t],i=n[t];return t==="style"&&H(r)&&H(i)?!Rt(r,i):r!==i}function bo({vnode:e,parent:n},t){for(;n;){const r=n.subTree;if(r.suspense&&r.suspense.activeBranch===e&&(r.el=e.el),r===e)(e=n.vnode).el=t,n=n.parent;else break}}const yi={},xi=()=>Object.create(yi),wi=e=>Object.getPrototypeOf(e)===yi;function yo(e,n,t,r=!1){const i={},s=xi();e.propsDefaults=Object.create(null),_i(e,n,i,s);for(const o in e.propsOptions[0])o in i||(i[o]=void 0);t?e.props=r?i:vs(i):e.type.props?e.props=i:e.props=s,e.attrs=s}function xo(e,n,t,r){const{props:i,attrs:s,vnode:{patchFlag:o}}=e,a=k(i),[c]=e.propsOptions;let p=!1;if((r||o>0)&&!(o&16)){if(o&8){const f=e.vnode.dynamicProps;for(let h=0;h<f.length;h++){let S=f[h];if(Xn(e.emitsOptions,S))continue;const C=n[S];if(c)if(D(s,S))C!==s[S]&&(s[S]=C,p=!0);else{const N=re(S);i[N]=St(c,a,N,C,e,!1)}else C!==s[S]&&(s[S]=C,p=!0)}}}else{_i(e,n,i,s)&&(p=!0);let f;for(const h in a)(!n||!D(n,h)&&((f=qe(h))===h||!D(n,f)))&&(c?t&&(t[h]!==void 0||t[f]!==void 0)&&(i[h]=St(c,a,h,void 0,e,!0)):delete i[h]);if(s!==a)for(const h in s)(!n||!D(n,h))&&(delete s[h],p=!0)}p&&Oe(e.attrs,"set","")}function _i(e,n,t,r){const[i,s]=e.propsOptions;let o=!1,a;if(n)for(let c in n){if(un(c))continue;const p=n[c];let f;i&&D(i,f=re(c))?!s||!s.includes(f)?t[f]=p:(a||(a={}))[f]=p:Xn(e.emitsOptions,c)||(!(c in r)||p!==r[c])&&(r[c]=p,o=!0)}if(s){const c=k(t),p=a||z;for(let f=0;f<s.length;f++){const h=s[f];t[h]=St(i,c,h,p[h],e,!D(p,h))}}return o}function St(e,n,t,r,i,s){const o=e[t];if(o!=null){const a=D(o,"default");if(a&&r===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&F(c)){const{propsDefaults:p}=i;if(t in p)r=p[t];else{const f=In(i);r=p[t]=c.call(null,n),f()}}else r=c;i.ce&&i.ce._setProp(t,r)}o[0]&&(s&&!a?r=!1:o[1]&&(r===""||r===qe(t))&&(r=!0))}return r}const wo=new WeakMap;function Si(e,n,t=!1){const r=t?wo:n.propsCache,i=r.get(e);if(i)return i;const s=e.props,o={},a=[];let c=!1;if(!F(e)){const f=h=>{c=!0;const[S,C]=Si(h,n,!0);J(o,S),C&&a.push(...C)};!t&&n.mixins.length&&n.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!s&&!c)return H(e)&&r.set(e,Ge),Ge;if(O(s))for(let f=0;f<s.length;f++){const h=re(s[f]);gr(h)&&(o[h]=z)}else if(s)for(const f in s){const h=re(f);if(gr(h)){const S=s[f],C=o[h]=O(S)||F(S)?{type:S}:J({},S),N=C.type;let E=!1,K=!0;if(O(N))for(let V=0;V<N.length;++V){const R=N[V],$=F(R)&&R.name;if($==="Boolean"){E=!0;break}else $==="String"&&(K=!1)}else E=F(N)&&N.name==="Boolean";C[0]=E,C[1]=K,(E||D(C,"default"))&&a.push(h)}}const p=[o,a];return H(e)&&r.set(e,p),p}function gr(e){return e[0]!=="$"&&!un(e)}const Wt=e=>e==="_"||e==="_ctx"||e==="$stable",Kt=e=>O(e)?e.map(we):[we(e)],_o=(e,n,t)=>{if(n._n)return n;const r=Ms((...i)=>Kt(n(...i)),t);return r._c=!1,r},Ci=(e,n,t)=>{const r=e._ctx;for(const i in e){if(Wt(i))continue;const s=e[i];if(F(s))n[i]=_o(i,s,r);else if(s!=null){const o=Kt(s);n[i]=()=>o}}},Ai=(e,n)=>{const t=Kt(n);e.slots.default=()=>t},Ti=(e,n,t)=>{for(const r in n)(t||!Wt(r))&&(e[r]=n[r])},So=(e,n,t)=>{const r=e.slots=xi();if(e.vnode.shapeFlag&32){const i=n._;i?(Ti(r,n,t),t&&Nr(r,"_",i,!0)):Ci(n,r)}else n&&Ai(e,n)},Co=(e,n,t)=>{const{vnode:r,slots:i}=e;let s=!0,o=z;if(r.shapeFlag&32){const a=n._;a?t&&a===1?s=!1:Ti(i,n,t):(s=!n.$stable,Ci(n,i)),o=n}else n&&(Ai(e,n),o={default:1});if(s)for(const a in i)!Wt(a)&&o[a]==null&&delete i[a]},oe=Eo;function Ao(e){return To(e)}function To(e,n){const t=Jn();t.__VUE__=!0;const{insert:r,remove:i,patchProp:s,createElement:o,createText:a,createComment:c,setText:p,setElementText:f,parentNode:h,nextSibling:S,setScopeId:C=Se,insertStaticContent:N}=e,E=(l,d,u,b=null,g=null,m=null,w=void 0,x=null,y=!!d.dynamicChildren)=>{if(l===d)return;l&&!dn(l,d)&&(b=Mn(l),he(l,g,m,!0),l=null),d.patchFlag===-2&&(y=!1,d.dynamicChildren=null);const{type:v,ref:T,shapeFlag:_}=d;switch(v){case Zn:K(l,d,u,b);break;case tn:V(l,d,u,b);break;case ft:l==null&&R(d,u,b,w);break;case Pe:En(l,d,u,b,g,m,w,x,y);break;default:_&1?q(l,d,u,b,g,m,w,x,y):_&6?On(l,d,u,b,g,m,w,x,y):(_&64||_&128)&&v.process(l,d,u,b,g,m,w,x,y,ln)}T!=null&&g?gn(T,l&&l.ref,m,d||l,!d):T==null&&l&&l.ref!=null&&gn(l.ref,null,m,l,!0)},K=(l,d,u,b)=>{if(l==null)r(d.el=a(d.children),u,b);else{const g=d.el=l.el;d.children!==l.children&&p(g,d.children)}},V=(l,d,u,b)=>{l==null?r(d.el=c(d.children||""),u,b):d.el=l.el},R=(l,d,u,b)=>{[l.el,l.anchor]=N(l.children,d,u,b,l.el,l.anchor)},$=({el:l,anchor:d},u,b)=>{let g;for(;l&&l!==d;)g=S(l),r(l,u,b),l=g;r(d,u,b)},I=({el:l,anchor:d})=>{let u;for(;l&&l!==d;)u=S(l),i(l),l=u;i(d)},q=(l,d,u,b,g,m,w,x,y)=>{if(d.type==="svg"?w="svg":d.type==="math"&&(w="mathml"),l==null)De(d,u,b,g,m,w,x,y);else{const v=l.el&&l.el._isVueCE?l.el:null;try{v&&v._beginPatch(),Pn(l,d,g,m,w,x,y)}finally{v&&v._endPatch()}}},De=(l,d,u,b,g,m,w,x)=>{let y,v;const{props:T,shapeFlag:_,transition:A,dirs:P}=l;if(y=l.el=o(l.type,m,T&&T.is,T),_&8?f(y,l.children):_&16&&Le(l.children,y,null,b,g,dt(l,m),w,x),P&&$e(l,null,b,"created"),pe(y,l,l.scopeId,w,b),T){for(const B in T)B!=="value"&&!un(B)&&s(y,B,null,T[B],m,b);"value"in T&&s(y,"value",null,T.value,m),(v=T.onVnodeBeforeMount)&&be(v,b,l)}P&&$e(l,null,b,"beforeMount");const M=Io(g,A);M&&A.beforeEnter(y),r(y,d,u),((v=T&&T.onVnodeMounted)||M||P)&&oe(()=>{v&&be(v,b,l),M&&A.enter(y),P&&$e(l,null,b,"mounted")},g)},pe=(l,d,u,b,g)=>{if(u&&C(l,u),b)for(let m=0;m<b.length;m++)C(l,b[m]);if(g){let m=g.subTree;if(d===m||Oi(m.type)&&(m.ssContent===d||m.ssFallback===d)){const w=g.vnode;pe(l,w,w.scopeId,w.slotScopeIds,g.parent)}}},Le=(l,d,u,b,g,m,w,x,y=0)=>{for(let v=y;v<l.length;v++){const T=l[v]=x?Ee(l[v]):we(l[v]);E(null,T,d,u,b,g,m,w,x)}},Pn=(l,d,u,b,g,m,w)=>{const x=d.el=l.el;let{patchFlag:y,dynamicChildren:v,dirs:T}=d;y|=l.patchFlag&16;const _=l.props||z,A=d.props||z;let P;if(u&&Ve(u,!1),(P=A.onVnodeBeforeUpdate)&&be(P,u,d,l),T&&$e(d,l,u,"beforeUpdate"),u&&Ve(u,!0),(_.innerHTML&&A.innerHTML==null||_.textContent&&A.textContent==null)&&f(x,""),v?Be(l.dynamicChildren,v,x,u,b,dt(d,g),m):w||j(l,d,x,null,u,b,dt(d,g),m,!1),y>0){if(y&16)sn(x,_,A,u,g);else if(y&2&&_.class!==A.class&&s(x,"class",null,A.class,g),y&4&&s(x,"style",_.style,A.style,g),y&8){const M=d.dynamicProps;for(let B=0;B<M.length;B++){const L=M[B],ie=_[L],se=A[L];(se!==ie||L==="value")&&s(x,L,ie,se,g,u)}}y&1&&l.children!==d.children&&f(x,d.children)}else!w&&v==null&&sn(x,_,A,u,g);((P=A.onVnodeUpdated)||T)&&oe(()=>{P&&be(P,u,d,l),T&&$e(d,l,u,"updated")},b)},Be=(l,d,u,b,g,m,w)=>{for(let x=0;x<d.length;x++){const y=l[x],v=d[x],T=y.el&&(y.type===Pe||!dn(y,v)||y.shapeFlag&198)?h(y.el):u;E(y,v,T,null,b,g,m,w,!0)}},sn=(l,d,u,b,g)=>{if(d!==u){if(d!==z)for(const m in d)!un(m)&&!(m in u)&&s(l,m,d[m],null,g,b);for(const m in u){if(un(m))continue;const w=u[m],x=d[m];w!==x&&m!=="value"&&s(l,m,x,w,g,b)}"value"in u&&s(l,"value",d.value,u.value,g)}},En=(l,d,u,b,g,m,w,x,y)=>{const v=d.el=l?l.el:a(""),T=d.anchor=l?l.anchor:a("");let{patchFlag:_,dynamicChildren:A,slotScopeIds:P}=d;P&&(x=x?x.concat(P):P),l==null?(r(v,u,b),r(T,u,b),Le(d.children||[],u,T,g,m,w,x,y)):_>0&&_&64&&A&&l.dynamicChildren&&l.dynamicChildren.length===A.length?(Be(l.dynamicChildren,A,u,g,m,w,x),(d.key!=null||g&&d===g.subTree)&&Ii(l,d,!0)):j(l,d,u,T,g,m,w,x,y)},On=(l,d,u,b,g,m,w,x,y)=>{d.slotScopeIds=x,l==null?d.shapeFlag&512?g.ctx.activate(d,u,b,w,y):et(d,u,b,g,m,w,y):Jt(l,d,y)},et=(l,d,u,b,g,m,w)=>{const x=l.component=jo(l,b,g);if(fi(l)&&(x.ctx.renderer=ln),Uo(x,!1,w),x.asyncDep){if(g&&g.registerDep(x,Z,w),!l.el){const y=x.subTree=ne(tn);V(null,y,d,u),l.placeholder=y.el}}else Z(x,l,d,u,g,m,w)},Jt=(l,d,u)=>{const b=d.component=l.component;if(vo(l,d,u))if(b.asyncDep&&!b.asyncResolved){W(b,d,u);return}else b.next=d,b.update();else d.el=l.el,b.vnode=d},Z=(l,d,u,b,g,m,w)=>{const x=()=>{if(l.isMounted){let{next:_,bu:A,u:P,parent:M,vnode:B}=l;{const me=Pi(l);if(me){_&&(_.el=B.el,W(l,_,w)),me.asyncDep.then(()=>{oe(()=>{l.isUnmounted||v()},g)});return}}let L=_,ie;Ve(l,!1),_?(_.el=B.el,W(l,_,w)):_=B,A&&rt(A),(ie=_.props&&_.props.onVnodeBeforeUpdate)&&be(ie,M,_,B),Ve(l,!0);const se=pr(l),ge=l.subTree;l.subTree=se,E(ge,se,h(ge.el),Mn(ge),l,g,m),_.el=se.el,L===null&&bo(l,se.el),P&&oe(P,g),(ie=_.props&&_.props.onVnodeUpdated)&&oe(()=>be(ie,M,_,B),g)}else{let _;const{el:A,props:P}=d,{bm:M,m:B,parent:L,root:ie,type:se}=l,ge=mn(d);Ve(l,!1),M&&rt(M),!ge&&(_=P&&P.onVnodeBeforeMount)&&be(_,L,d),Ve(l,!0);{ie.ce&&ie.ce._hasShadowRoot()&&ie.ce._injectChildStyle(se,l.parent?l.parent.type:void 0);const me=l.subTree=pr(l);E(null,me,u,b,l,g,m),d.el=me.el}if(B&&oe(B,g),!ge&&(_=P&&P.onVnodeMounted)){const me=d;oe(()=>be(_,L,me),g)}(d.shapeFlag&256||L&&mn(L.vnode)&&L.vnode.shapeFlag&256)&&l.a&&oe(l.a,g),l.isMounted=!0,d=u=b=null}};l.scope.on();const y=l.effect=new zr(x);l.scope.off();const v=l.update=y.run.bind(y),T=l.job=y.runIfDirty.bind(y);T.i=l,T.id=l.uid,y.scheduler=()=>$t(T),Ve(l,!0),v()},W=(l,d,u)=>{d.component=l;const b=l.vnode.props;l.vnode=d,l.next=null,xo(l,d.props,b,u),Co(l,d.children,u),Fe(),sr(l),Me()},j=(l,d,u,b,g,m,w,x,y=!1)=>{const v=l&&l.children,T=l?l.shapeFlag:0,_=d.children,{patchFlag:A,shapeFlag:P}=d;if(A>0){if(A&128){Fn(v,_,u,b,g,m,w,x,y);return}else if(A&256){Ue(v,_,u,b,g,m,w,x,y);return}}P&8?(T&16&&on(v,g,m),_!==v&&f(u,_)):T&16?P&16?Fn(v,_,u,b,g,m,w,x,y):on(v,g,m,!0):(T&8&&f(u,""),P&16&&Le(_,u,b,g,m,w,x,y))},Ue=(l,d,u,b,g,m,w,x,y)=>{l=l||Ge,d=d||Ge;const v=l.length,T=d.length,_=Math.min(v,T);let A;for(A=0;A<_;A++){const P=d[A]=y?Ee(d[A]):we(d[A]);E(l[A],P,u,null,g,m,w,x,y)}v>T?on(l,g,m,!0,!1,_):Le(d,u,b,g,m,w,x,y,_)},Fn=(l,d,u,b,g,m,w,x,y)=>{let v=0;const T=d.length;let _=l.length-1,A=T-1;for(;v<=_&&v<=A;){const P=l[v],M=d[v]=y?Ee(d[v]):we(d[v]);if(dn(P,M))E(P,M,u,null,g,m,w,x,y);else break;v++}for(;v<=_&&v<=A;){const P=l[_],M=d[A]=y?Ee(d[A]):we(d[A]);if(dn(P,M))E(P,M,u,null,g,m,w,x,y);else break;_--,A--}if(v>_){if(v<=A){const P=A+1,M=P<T?d[P].el:b;for(;v<=A;)E(null,d[v]=y?Ee(d[v]):we(d[v]),u,M,g,m,w,x,y),v++}}else if(v>A)for(;v<=_;)he(l[v],g,m,!0),v++;else{const P=v,M=v,B=new Map;for(v=M;v<=A;v++){const ae=d[v]=y?Ee(d[v]):we(d[v]);ae.key!=null&&B.set(ae.key,v)}let L,ie=0;const se=A-M+1;let ge=!1,me=0;const an=new Array(se);for(v=0;v<se;v++)an[v]=0;for(v=P;v<=_;v++){const ae=l[v];if(ie>=se){he(ae,g,m,!0);continue}let ve;if(ae.key!=null)ve=B.get(ae.key);else for(L=M;L<=A;L++)if(an[L-M]===0&&dn(ae,d[L])){ve=L;break}ve===void 0?he(ae,g,m,!0):(an[ve-M]=v+1,ve>=me?me=ve:ge=!0,E(ae,d[ve],u,null,g,m,w,x,y),ie++)}const Xt=ge?Po(an):Ge;for(L=Xt.length-1,v=se-1;v>=0;v--){const ae=M+v,ve=d[ae],Zt=d[ae+1],er=ae+1<T?Zt.el||Ei(Zt):b;an[v]===0?E(null,ve,u,er,g,m,w,x,y):ge&&(L<0||v!==Xt[L]?ze(ve,u,er,2):L--)}}},ze=(l,d,u,b,g=null)=>{const{el:m,type:w,transition:x,children:y,shapeFlag:v}=l;if(v&6){ze(l.component.subTree,d,u,b);return}if(v&128){l.suspense.move(d,u,b);return}if(v&64){w.move(l,d,u,ln);return}if(w===Pe){r(m,d,u);for(let _=0;_<y.length;_++)ze(y[_],d,u,b);r(l.anchor,d,u);return}if(w===ft){$(l,d,u);return}if(b!==2&&v&1&&x)if(b===0)x.beforeEnter(m),r(m,d,u),oe(()=>x.enter(m),g);else{const{leave:_,delayLeave:A,afterLeave:P}=x,M=()=>{l.ctx.isUnmounted?i(m):r(m,d,u)},B=()=>{m._isLeaving&&m[js](!0),_(m,()=>{M(),P&&P()})};A?A(m,M,B):B()}else r(m,d,u)},he=(l,d,u,b=!1,g=!1)=>{const{type:m,props:w,ref:x,children:y,dynamicChildren:v,shapeFlag:T,patchFlag:_,dirs:A,cacheIndex:P}=l;if(_===-2&&(g=!1),x!=null&&(Fe(),gn(x,null,u,l,!0),Me()),P!=null&&(d.renderCache[P]=void 0),T&256){d.ctx.deactivate(l);return}const M=T&1&&A,B=!mn(l);let L;if(B&&(L=w&&w.onVnodeBeforeUnmount)&&be(L,d,l),T&6)Hi(l.component,u,b);else{if(T&128){l.suspense.unmount(u,b);return}M&&$e(l,null,d,"beforeUnmount"),T&64?l.type.remove(l,d,u,ln,b):v&&!v.hasOnce&&(m!==Pe||_>0&&_&64)?on(v,d,u,!1,!0):(m===Pe&&_&384||!g&&T&16)&&on(y,d,u),b&&Yt(l)}(B&&(L=w&&w.onVnodeUnmounted)||M)&&oe(()=>{L&&be(L,d,l),M&&$e(l,null,d,"unmounted")},u)},Yt=l=>{const{type:d,el:u,anchor:b,transition:g}=l;if(d===Pe){Ni(u,b);return}if(d===ft){I(l);return}const m=()=>{i(u),g&&!g.persisted&&g.afterLeave&&g.afterLeave()};if(l.shapeFlag&1&&g&&!g.persisted){const{leave:w,delayLeave:x}=g,y=()=>w(u,m);x?x(l.el,m,y):y()}else m()},Ni=(l,d)=>{let u;for(;l!==d;)u=S(l),i(l),l=u;i(d)},Hi=(l,d,u)=>{const{bum:b,scope:g,job:m,subTree:w,um:x,m:y,a:v}=l;mr(y),mr(v),b&&rt(b),g.stop(),m&&(m.flags|=8,he(w,l,d,u)),x&&oe(x,d),oe(()=>{l.isUnmounted=!0},d)},on=(l,d,u,b=!1,g=!1,m=0)=>{for(let w=m;w<l.length;w++)he(l[w],d,u,b,g)},Mn=l=>{if(l.shapeFlag&6)return Mn(l.component.subTree);if(l.shapeFlag&128)return l.suspense.next();const d=S(l.anchor||l.el),u=d&&d[Ns];return u?S(u):d};let nt=!1;const Gt=(l,d,u)=>{let b;l==null?d._vnode&&(he(d._vnode,null,null,!0),b=d._vnode.component):E(d._vnode||null,l,d,null,null,null,u),d._vnode=l,nt||(nt=!0,sr(b),si(),nt=!1)},ln={p:E,um:he,m:ze,r:Yt,mt:et,mc:Le,pc:j,pbc:Be,n:Mn,o:e};return{render:Gt,hydrate:void 0,createApp:fo(Gt)}}function dt({type:e,props:n},t){return t==="svg"&&e==="foreignObject"||t==="mathml"&&e==="annotation-xml"&&n&&n.encoding&&n.encoding.includes("html")?void 0:t}function Ve({effect:e,job:n},t){t?(e.flags|=32,n.flags|=4):(e.flags&=-33,n.flags&=-5)}function Io(e,n){return(!e||e&&!e.pendingBranch)&&n&&!n.persisted}function Ii(e,n,t=!1){const r=e.children,i=n.children;if(O(r)&&O(i))for(let s=0;s<r.length;s++){const o=r[s];let a=i[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[s]=Ee(i[s]),a.el=o.el),!t&&a.patchFlag!==-2&&Ii(o,a)),a.type===Zn&&(a.patchFlag===-1&&(a=i[s]=Ee(a)),a.el=o.el),a.type===tn&&!a.el&&(a.el=o.el)}}function Po(e){const n=e.slice(),t=[0];let r,i,s,o,a;const c=e.length;for(r=0;r<c;r++){const p=e[r];if(p!==0){if(i=t[t.length-1],e[i]<p){n[r]=i,t.push(r);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,e[t[a]]<p?s=a+1:o=a;p<e[t[s]]&&(s>0&&(n[r]=t[s-1]),t[s]=r)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=n[o];return t}function Pi(e){const n=e.subTree.component;if(n)return n.asyncDep&&!n.asyncResolved?n:Pi(n)}function mr(e){if(e)for(let n=0;n<e.length;n++)e[n].flags|=8}function Ei(e){if(e.placeholder)return e.placeholder;const n=e.component;return n?Ei(n.subTree):null}const Oi=e=>e.__isSuspense;function Eo(e,n){n&&n.pendingBranch?O(e)?n.effects.push(...e):n.effects.push(e):Fs(e)}const Pe=Symbol.for("v-fgt"),Zn=Symbol.for("v-txt"),tn=Symbol.for("v-cmt"),ft=Symbol.for("v-stc"),bn=[];let ce=null;function Oo(e=!1){bn.push(ce=e?null:[])}function Fo(){bn.pop(),ce=bn[bn.length-1]||null}let Sn=1;function vr(e,n=!1){Sn+=e,e<0&&ce&&n&&(ce.hasOnce=!0)}function Mo(e){return e.dynamicChildren=Sn>0?ce||Ge:null,Fo(),Sn>0&&ce&&ce.push(e),e}function Ro(e,n,t,r,i,s){return Mo(Ye(e,n,t,r,i,s,!0))}function Fi(e){return e?e.__v_isVNode===!0:!1}function dn(e,n){return e.type===n.type&&e.key===n.key}const Mi=({key:e})=>e??null,Nn=({ref:e,ref_key:n,ref_for:t})=>(typeof e=="number"&&(e=""+e),e!=null?Q(e)||X(e)||F(e)?{i:de,r:e,k:n,f:!!t}:e:null);function Ye(e,n=null,t=null,r=0,i=null,s=e===Pe?0:1,o=!1,a=!1){const c={__v_isVNode:!0,__v_skip:!0,type:e,props:n,key:n&&Mi(n),ref:n&&Nn(n),scopeId:li,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:de};return a?(qt(c,t),s&128&&e.normalize(c)):t&&(c.shapeFlag|=Q(t)?8:16),Sn>0&&!o&&ce&&(c.patchFlag>0||s&6)&&c.patchFlag!==32&&ce.push(c),c}const ne=ko;function ko(e,n=null,t=null,r=0,i=null,s=!1){if((!e||e===no)&&(e=tn),Fi(e)){const a=rn(e,n,!0);return t&&qt(a,t),Sn>0&&!s&&ce&&(a.shapeFlag&6?ce[ce.indexOf(e)]=a:ce.push(a)),a.patchFlag=-2,a}if(Ko(e)&&(e=e.__vccOpts),n){n=Do(n);let{class:a,style:c}=n;a&&!Q(a)&&(n.class=Mt(a)),H(c)&&(zt(c)&&!O(c)&&(c=J({},c)),n.style=Ft(c))}const o=Q(e)?1:Oi(e)?128:Hs(e)?64:H(e)?4:F(e)?2:0;return Ye(e,n,t,r,i,o,s,!0)}function Do(e){return e?zt(e)||wi(e)?J({},e):e:null}function rn(e,n,t=!1,r=!1){const{props:i,ref:s,patchFlag:o,children:a,transition:c}=e,p=n?Lo(i||{},n):i,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&Mi(p),ref:n&&n.ref?t&&s?O(s)?s.concat(Nn(n)):[s,Nn(n)]:Nn(n):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:n&&e.type!==Pe?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&rn(e.ssContent),ssFallback:e.ssFallback&&rn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&Vt(f,c.clone(f)),f}function Ct(e=" ",n=0){return ne(Zn,null,e,n)}function we(e){return e==null||typeof e=="boolean"?ne(tn):O(e)?ne(Pe,null,e.slice()):Fi(e)?Ee(e):ne(Zn,null,String(e))}function Ee(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:rn(e)}function qt(e,n){let t=0;const{shapeFlag:r}=e;if(n==null)n=null;else if(O(n))t=16;else if(typeof n=="object")if(r&65){const i=n.default;i&&(i._c&&(i._d=!1),qt(e,i()),i._c&&(i._d=!0));return}else{t=32;const i=n._;!i&&!wi(n)?n._ctx=de:i===3&&de&&(de.slots._===1?n._=1:(n._=2,e.patchFlag|=1024))}else F(n)?(n={default:n,_ctx:de},t=32):(n=String(n),r&64?(t=16,n=[Ct(n)]):t=8);e.children=n,e.shapeFlag|=t}function Lo(...e){const n={};for(let t=0;t<e.length;t++){const r=e[t];for(const i in r)if(i==="class")n.class!==r.class&&(n.class=Mt([n.class,r.class]));else if(i==="style")n.style=Ft([n.style,r.style]);else if(Kn(i)){const s=n[i],o=r[i];o&&s!==o&&!(O(s)&&s.includes(o))&&(n[i]=s?[].concat(s,o):o)}else i!==""&&(n[i]=r[i])}return n}function be(e,n,t,r=null){Ae(e,n,7,[t,r])}const No=mi();let Ho=0;function jo(e,n,t){const r=e.type,i=(n?n.appContext:e.appContext)||No,s={uid:Ho++,vnode:e,type:r,parent:n,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Gi(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(i.provides),ids:n?n.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Si(r,i),emitsOptions:vi(r,i),emit:null,emitted:null,propsDefaults:z,inheritAttrs:r.inheritAttrs,ctx:z,data:z,props:z,attrs:z,slots:z,refs:z,setupState:z,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=n?n.root:s,s.emit=po.bind(null,s),e.ce&&e.ce(s),s}let G=null;const Bo=()=>G||de;let Vn,At;{const e=Jn(),n=(t,r)=>{let i;return(i=e[t])||(i=e[t]=[]),i.push(r),s=>{i.length>1?i.forEach(o=>o(s)):i[0](s)}};Vn=n("__VUE_INSTANCE_SETTERS__",t=>G=t),At=n("__VUE_SSR_SETTERS__",t=>Cn=t)}const In=e=>{const n=G;return Vn(e),e.scope.on(),()=>{e.scope.off(),Vn(n)}},br=()=>{G&&G.scope.off(),Vn(null)};function Ri(e){return e.vnode.shapeFlag&4}let Cn=!1;function Uo(e,n=!1,t=!1){n&&At(n);const{props:r,children:i}=e.vnode,s=Ri(e);yo(e,r,s,n),So(e,i,t||n);const o=s?zo(e,n):void 0;return n&&At(!1),o}function zo(e,n){const t=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,ro);const{setup:r}=t;if(r){Fe();const i=e.setupContext=r.length>1?Vo(e):null,s=In(e),o=Tn(r,e,0,[e.props,i]),a=kr(o);if(Me(),s(),(a||e.sp)&&!mn(e)&&di(e),a){if(o.then(br,br),n)return o.then(c=>{yr(e,c)}).catch(c=>{Yn(c,e,0)});e.asyncDep=o}else yr(e,o)}else ki(e)}function yr(e,n,t){F(n)?e.type.__ssrInlineRender?e.ssrRender=n:e.render=n:H(n)&&(e.setupState=ti(n)),ki(e)}function ki(e,n,t){const r=e.type;e.render||(e.render=r.render||Se);{const i=In(e);Fe();try{io(e)}finally{Me(),i()}}}const $o={get(e,n){return Y(e,"get",""),e[n]}};function Vo(e){const n=t=>{e.exposed=t||{}};return{attrs:new Proxy(e.attrs,$o),slots:e.slots,emit:e.emit,expose:n}}function Qt(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ti(bs(e.exposed)),{get(n,t){if(t in n)return n[t];if(t in vn)return vn[t](e)},has(n,t){return t in n||t in vn}})):e.proxy}function Wo(e,n=!0){return F(e)?e.displayName||e.name:e.name||n&&e.__name}function Ko(e){return F(e)&&"__vccOpts"in e}const Wn=(e,n)=>As(e,n,Cn),qo="3.5.30";/**
* @vue/runtime-dom v3.5.30
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Tt;const xr=typeof window<"u"&&window.trustedTypes;if(xr)try{Tt=xr.createPolicy("vue",{createHTML:e=>e})}catch{}const Di=Tt?e=>Tt.createHTML(e):e=>e,Qo="http://www.w3.org/2000/svg",Jo="http://www.w3.org/1998/Math/MathML",Ie=typeof document<"u"?document:null,wr=Ie&&Ie.createElement("template"),Yo={insert:(e,n,t)=>{n.insertBefore(e,t||null)},remove:e=>{const n=e.parentNode;n&&n.removeChild(e)},createElement:(e,n,t,r)=>{const i=n==="svg"?Ie.createElementNS(Qo,e):n==="mathml"?Ie.createElementNS(Jo,e):t?Ie.createElement(e,{is:t}):Ie.createElement(e);return e==="select"&&r&&r.multiple!=null&&i.setAttribute("multiple",r.multiple),i},createText:e=>Ie.createTextNode(e),createComment:e=>Ie.createComment(e),setText:(e,n)=>{e.nodeValue=n},setElementText:(e,n)=>{e.textContent=n},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ie.querySelector(e),setScopeId(e,n){e.setAttribute(n,"")},insertStaticContent(e,n,t,r,i,s){const o=t?t.previousSibling:n.lastChild;if(i&&(i===s||i.nextSibling))for(;n.insertBefore(i.cloneNode(!0),t),!(i===s||!(i=i.nextSibling)););else{wr.innerHTML=Di(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const a=wr.content;if(r==="svg"||r==="mathml"){const c=a.firstChild;for(;c.firstChild;)a.appendChild(c.firstChild);a.removeChild(c)}n.insertBefore(a,t)}return[o?o.nextSibling:n.firstChild,t?t.previousSibling:n.lastChild]}},Go=Symbol("_vtc");function Xo(e,n,t){const r=e[Go];r&&(n=(n?[n,...r]:[...r]).join(" ")),n==null?e.removeAttribute("class"):t?e.setAttribute("class",n):e.className=n}const _r=Symbol("_vod"),Zo=Symbol("_vsh"),el=Symbol(""),nl=/(?:^|;)\s*display\s*:/;function tl(e,n,t){const r=e.style,i=Q(t);let s=!1;if(t&&!i){if(n)if(Q(n))for(const o of n.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&Hn(r,a,"")}else for(const o in n)t[o]==null&&Hn(r,o,"");for(const o in t)o==="display"&&(s=!0),Hn(r,o,t[o])}else if(i){if(n!==t){const o=r[el];o&&(t+=";"+o),r.cssText=t,s=nl.test(t)}}else n&&e.removeAttribute("style");_r in e&&(e[_r]=s?r.display:"",e[Zo]&&(r.display="none"))}const Sr=/\s*!important$/;function Hn(e,n,t){if(O(t))t.forEach(r=>Hn(e,n,r));else if(t==null&&(t=""),n.startsWith("--"))e.setProperty(n,t);else{const r=rl(e,n);Sr.test(t)?e.setProperty(qe(r),t.replace(Sr,""),"important"):e[r]=t}}const Cr=["Webkit","Moz","ms"],ut={};function rl(e,n){const t=ut[n];if(t)return t;let r=re(n);if(r!=="filter"&&r in e)return ut[n]=r;r=Qn(r);for(let i=0;i<Cr.length;i++){const s=Cr[i]+r;if(s in e)return ut[n]=s}return n}const Ar="http://www.w3.org/1999/xlink";function Tr(e,n,t,r,i,s=Ji(n)){r&&n.startsWith("xlink:")?t==null?e.removeAttributeNS(Ar,n.slice(6,n.length)):e.setAttributeNS(Ar,n,t):t==null||s&&!Hr(t)?e.removeAttribute(n):e.setAttribute(n,s?"":Ce(t)?String(t):t)}function Ir(e,n,t,r,i){if(n==="innerHTML"||n==="textContent"){t!=null&&(e[n]=n==="innerHTML"?Di(t):t);return}const s=e.tagName;if(n==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?e.getAttribute("value")||"":e.value,c=t==null?e.type==="checkbox"?"on":"":String(t);(a!==c||!("_value"in e))&&(e.value=c),t==null&&e.removeAttribute(n),e._value=t;return}let o=!1;if(t===""||t==null){const a=typeof e[n];a==="boolean"?t=Hr(t):t==null&&a==="string"?(t="",o=!0):a==="number"&&(t=0,o=!0)}try{e[n]=t}catch{}o&&e.removeAttribute(i||n)}function il(e,n,t,r){e.addEventListener(n,t,r)}function sl(e,n,t,r){e.removeEventListener(n,t,r)}const Pr=Symbol("_vei");function ol(e,n,t,r,i=null){const s=e[Pr]||(e[Pr]={}),o=s[n];if(r&&o)o.value=r;else{const[a,c]=ll(n);if(r){const p=s[n]=dl(r,i);il(e,a,p,c)}else o&&(sl(e,a,o,c),s[n]=void 0)}}const Er=/(?:Once|Passive|Capture)$/;function ll(e){let n;if(Er.test(e)){n={};let r;for(;r=e.match(Er);)e=e.slice(0,e.length-r[0].length),n[r[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):qe(e.slice(2)),n]}let pt=0;const al=Promise.resolve(),cl=()=>pt||(al.then(()=>pt=0),pt=Date.now());function dl(e,n){const t=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=t.attached)return;Ae(fl(r,t.value),n,5,[r])};return t.value=e,t.attached=cl(),t}function fl(e,n){if(O(n)){const t=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{t.call(e),e._stopped=!0},n.map(r=>i=>!i._stopped&&r&&r(i))}else return n}const Or=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,ul=(e,n,t,r,i,s)=>{const o=i==="svg";n==="class"?Xo(e,r,o):n==="style"?tl(e,t,r):Kn(n)?Pt(n)||ol(e,n,t,r,s):(n[0]==="."?(n=n.slice(1),!0):n[0]==="^"?(n=n.slice(1),!1):pl(e,n,r,o))?(Ir(e,n,r),!e.tagName.includes("-")&&(n==="value"||n==="checked"||n==="selected")&&Tr(e,n,r,o,s,n!=="value")):e._isVueCE&&(hl(e,n)||e._def.__asyncLoader&&(/[A-Z]/.test(n)||!Q(r)))?Ir(e,re(n),r,s,n):(n==="true-value"?e._trueValue=r:n==="false-value"&&(e._falseValue=r),Tr(e,n,r,o))};function pl(e,n,t,r){if(r)return!!(n==="innerHTML"||n==="textContent"||n in e&&Or(n)&&F(t));if(n==="spellcheck"||n==="draggable"||n==="translate"||n==="autocorrect"||n==="sandbox"&&e.tagName==="IFRAME"||n==="form"||n==="list"&&e.tagName==="INPUT"||n==="type"&&e.tagName==="TEXTAREA")return!1;if(n==="width"||n==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Or(n)&&Q(t)?!1:n in e}function hl(e,n){const t=e._def.props;if(!t)return!1;const r=re(n);return Array.isArray(t)?t.some(i=>re(i)===r):Object.keys(t).some(i=>re(i)===r)}const gl=J({patchProp:ul},Yo);let Fr;function ml(){return Fr||(Fr=Ao(gl))}const vl=(...e)=>{const n=ml().createApp(...e),{mount:t}=n;return n.mount=r=>{const i=yl(r);if(!i)return;const s=n._component;!F(s)&&!s.render&&!s.template&&(s.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=t(i,!1,bl(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},n};function bl(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function yl(e){return Q(e)?document.querySelector(e):e}const xl='```html <!DOCTYPE html> <html> <head> <meta charset="UTF-8"> <title>Failure Analysis Report Summary: Foreign Material in QFP Package (BOSCH SAPP72011)</title> <style> body { font-family: Arial, sans-serif; color: #222; line-height: 1.6; } h1, h2, h3 { color: #0b4c8c; } table { border-collapse: collapse; width: 100%; margin-bottom: 18px; } th, td { border: 1px solid #bbb; padding: 6px 10px; text-align: left; } th { background: #f0f4f8; } ul, ol { margin-bottom: 16px; } .section { margin-bottom: 28px; } .note { color: #a33; font-style: italic; } .success { color: #1a7d1a; } .warning { color: #d48806; } .action { background: #f9f9e3; padding: 10px; border-left: 4px solid #e6c200; margin-bottom: 10px; } .footer { font-size: 0.95em; color: #555; margin-top: 40px; } </style> </head> <body> <h1>Failure Analysis Report Summary</h1> <h2>Foreign Material in QFP Package – BOSCH SAPP72011</h2> <div class="section"> <h3>1. Executive Summary</h3> <ul> <li><strong>Incident:</strong> Foreign material (FM) found inside QFP package (UR59 - DD - TR, TQFP128ep, LQFP100, etc.)</li> <li><strong>Customer:</strong> BOSCH – ROBERT BOSCH GMBH</li> <li><strong>Sample:</strong> 1 piece, failure due to FM inside mold compound</li> <li><strong>Date:</strong> April 29, 2024</li> <li><strong>Root Cause:</strong> CuAg (Copper-Silver) foreign material (metallic flake) introduced during NEAP plating process</li> <li><strong>Consequence:</strong> Electrical short between pins 104 (D_REF) and 105 (D_MUX)</li> <li><strong>Containment, corrective, and preventive actions have been defined and are underway.</strong></li> </ul> </div> <div class="section"> <h3>2. Problem Description & Analysis</h3> <ul> <li>Customer detected a <strong>continuity failure/short</strong> in a returned part. ATE failed on DREF_p104_short and DMUX_p105_short.</li> <li><strong>Visual inspection:</strong> No external anomalies visible.</li> <li><strong>X-ray microscopy:</strong> Detected FM between pins 104 and 105.</li> <li><strong>Mechanical cross-section:</strong> Revealed FM in resin between inner leads (height: 1.79–2.26 μm, width: 79–136 μm).</li> <li><strong>EDX spectroscopy:</strong> Confirmed FM is CuAg (Copper-Silver).</li> </ul> <table> <tr><th>Failure Mode</th><td>Continuity failure (short)</td></tr> <tr><th>Macro-Level Defect</th><td>Package</td></tr> <tr><th>Micro-Level Defect</th><td>Foreign Material (CuAg) inside package</td></tr> <tr><th>Detection</th><td>Color Camera Standalone AOI (Automated Optical Inspection)</td></tr> </table> </div> <div class="section"> <h3>3. Root Cause Analysis</h3> <ul> <li><strong>Source of FM:</strong> Flaking of CuAg from belt/plating bath during NEAP plating process, especially after machine stoppages or improper bath maintenance.</li> <li><strong>Detection Escape:</strong> Although AOI could detect the defect, operator misjudged the image and accepted the part as good.</li> <li><strong>Contributing Factors:</strong> <ul> <li>Manual AOI review errors</li> <li>Lack of filtration in hot dip rinse process</li> <li>Poor belt adhesion after stoppages</li> <li>Improper handling during frame unloading/loading</li> </ul> </li> </ul> <div class="action"><strong>Key Finding:</strong> The metallic FM (CuAg flake) was introduced during NEAP plating and was not effectively filtered or detected due to process and operator weaknesses.</div> </div> <div class="section"> <h3>4. Containment, Corrective, and Preventive Actions</h3> <ul> <li><strong>Containment:</strong> <ul> <li>Machine health check on color camera AOI</li> <li>Disable manual vision mode for problematic lots</li> <li>Re-run AOI for lots triggering process limits</li> </ul> </li> <li><strong>Permanent Corrective Actions:</strong> <ul> <li>Install in-line filtration system for hot dip rinse (Due: May 17, 2024; 70% effective, ongoing)</li> <li>Modify/install pressurized rinse and belt clip opening before final rinse (Due: Aug 9, 2024; under supplier study)</li> <li>NEAP machine stoppage improvements: software & hardware changes (Completed, 40% effective, continuous improvement)</li> <li>Turn off manual AOI review for NEAP-problematic lots (Completed, 90% effective)</li> </ul> </li> <li><strong>Preventive Actions:</strong> <ul> <li>Update work instructions (WI) to tighten control—no manual AOI review for problematic lots</li> <li>Update FMEA to cover new failure modes and mitigation (filtration, power rinse, machine stoppages)</li> <li>Implement new closed trolleys for lot transportation; update trolley specifications (Due: June 7–28, 2024)</li> <li>Cross-fertilization: apply 100% AOI and filtration upgrades to other product lines</li> </ul> </li> </ul> <div class="success"><strong>Note:</strong> Actions are in various stages of completion; effectiveness is being monitored.</div> </div> <div class="section"> <h3>5. Lessons Learned & Conclusions</h3> <ul> <li>Continuous improvement is required to further reduce FM risk, especially CuAg, in QFP packaging.</li> <li>Color camera AOI is critical for detection; process and operator controls must be robust.</li> <li>Management is deploying improvements to all relevant QFP packaging sites.</li> <li>Quality Improvement Plan (QIP) is in progress; close monitoring and follow-up are ongoing.</li> </ul> </div> <div class="section"> <h3>6. Confidentiality & Terms of Use</h3> <div class="note"> This report is confidential and for internal use only. Do not disclose or reproduce without written agreement from STMicroelectronics. See full terms of use on the last page of the original report. </div> </div> <div class="footer"> <strong>Report generated based on:</strong><br> ST Confidential Customer Incident Final Report: C241243793, April 29, 2024<br> <strong>Contact:</strong> For further details, contact the assigned ST and BOSCH representatives listed in the report. </div> </body> </html> ```',wl=`<!doctype html>\r
<html>\r
  <head>\r
    <meta charset="UTF-8" />\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />\r
    <style>\r
      :root { color-scheme: light; }\r
      * { box-sizing: border-box; }\r
      body { margin: 0; font-family: 'Inter', sans-serif; background: #f8f9fb; }\r
      :root {\r
  --st-navy: #03234b;\r
  --st-cyan: #00a3e0;\r
  --bg-light: #f4f7fa;\r
  --text-main: #2c3e50;\r
  --danger: #e74c3c;\r
  --warning: #f39c12;\r
  --success: #27ae60;\r
  --border: #dcdde1;\r
}\r
\r
body {\r
  margin: 0;\r
  font-family: 'Inter', sans-serif;\r
  background-color: var(--bg-light);\r
  color: var(--text-main);\r
}\r
\r
.dashboard-container {\r
  display: flex;\r
  min-height: 100vh;\r
}\r
\r
/* Sidebar */\r
.sidebar {\r
  width: 240px;\r
  background: var(--st-navy);\r
  color: white;\r
  padding: 2rem 1rem;\r
  display: flex;\r
  flex-direction: column;\r
  position: fixed;\r
  height: 100vh;\r
}\r
\r
.brand {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-weight: 800;\r
  font-size: 1.2rem;\r
  margin-bottom: 3rem;\r
}\r
\r
.st-logo {\r
  background: var(--st-cyan);\r
  padding: 5px 8px;\r
  border-radius: 4px;\r
  font-size: 0.9rem;\r
}\r
\r
.nav-item {\r
  background: transparent;\r
  border: none;\r
  color: #a4b0be;\r
  text-align: left;\r
  padding: 12px 15px;\r
  width: 100%;\r
  cursor: pointer;\r
  border-radius: 8px;\r
  transition: 0.3s;\r
  font-weight: 500;\r
  margin-bottom: 5px;\r
}\r
\r
.nav-item:hover, .nav-item.active {\r
  background: rgba(255,255,255,0.1);\r
  color: white;\r
}\r
\r
.confidential-tag {\r
  margin-top: auto;\r
  font-size: 0.7rem;\r
  letter-spacing: 2px;\r
  opacity: 0.5;\r
  text-align: center;\r
  border: 1px solid white;\r
  padding: 5px;\r
}\r
\r
/* Main Content */\r
.content {\r
  margin-left: 240px;\r
  flex: 1;\r
  padding: 2rem 3rem;\r
}\r
\r
.top-header {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: center;\r
  margin-bottom: 2rem;\r
  border-bottom: 1px solid var(--border);\r
  padding-bottom: 1.5rem;\r
}\r
\r
.top-header h1 {\r
  margin: 0;\r
  font-size: 1.5rem;\r
  color: var(--st-navy);\r
}\r
\r
.top-header p {\r
  margin: 5px 0 0 0;\r
  color: #7f8c8d;\r
}\r
\r
.status-pill {\r
  padding: 6px 16px;\r
  border-radius: 20px;\r
  font-size: 0.85rem;\r
  font-weight: 600;\r
}\r
\r
.status-pill.warning {\r
  background: #fef9e7;\r
  color: var(--warning);\r
  border: 1px solid var(--warning);\r
}\r
\r
/* Grid & Cards */\r
.grid-3 {\r
  display: grid;\r
  grid-template-columns: repeat(3, 1fr);\r
  gap: 20px;\r
}\r
\r
.stat-card {\r
  background: white;\r
  padding: 1.5rem;\r
  border-radius: 12px;\r
  box-shadow: 0 4px 6px rgba(0,0,0,0.02);\r
  border: 1px solid var(--border);\r
}\r
\r
.stat-card label {\r
  font-size: 0.75rem;\r
  text-transform: uppercase;\r
  color: #95a5a6;\r
  font-weight: 700;\r
}\r
\r
.stat-card .value {\r
  font-size: 1.25rem;\r
  font-weight: 700;\r
  margin-top: 8px;\r
  color: var(--st-navy);\r
}\r
\r
.text-danger { color: var(--danger) !important; }\r
\r
.info-card {\r
  background: white;\r
  padding: 2rem;\r
  border-radius: 12px;\r
  border-left: 5px solid var(--st-cyan);\r
}\r
\r
/* Section Control */\r
.report-section {\r
  display: none;\r
  animation: fadeIn 0.4s ease;\r
}\r
\r
.report-section.active {\r
  display: block;\r
}\r
\r
@keyframes fadeIn {\r
  from { opacity: 0; transform: translateY(10px); }\r
  to { opacity: 1; transform: translateY(0); }\r
}\r
\r
/* Root Cause Banner */\r
.root-cause-banner {\r
  background: #fff5f5;\r
  border: 1px solid #feb2b2;\r
  padding: 1.5rem;\r
  border-radius: 12px;\r
  display: flex;\r
  gap: 20px;\r
  align-items: flex-start;\r
}\r
\r
.root-cause-banner .icon {\r
  font-size: 2rem;\r
}\r
\r
/* Action Tracker */\r
.action-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 15px;\r
  margin-top: 1rem;\r
}\r
\r
.action-row {\r
  background: white;\r
  padding: 1.2rem;\r
  border-radius: 10px;\r
  border: 1px solid var(--border);\r
}\r
\r
.action-info {\r
  display: flex;\r
  justify-content: space-between;\r
  margin-bottom: 10px;\r
}\r
\r
.action-title {\r
  font-weight: 600;\r
}\r
\r
.action-due {\r
  font-size: 0.8rem;\r
  color: #95a5a6;\r
}\r
\r
.progress-container {\r
  background: #ecf0f1;\r
  height: 20px;\r
  border-radius: 10px;\r
  overflow: hidden;\r
}\r
\r
.progress-bar {\r
  background: var(--st-cyan);\r
  height: 100%;\r
  color: white;\r
  font-size: 0.7rem;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  transition: width 1s ease-in-out;\r
}\r
\r
.progress-bar.complete {\r
  background: var(--success);\r
}\r
\r
.progress-bar.pending {\r
  background: #bdc3c7;\r
}\r
\r
.mt-20 { margin-top: 20px; }\r
\r
.tech-specs {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r
  gap: 20px;\r
}\r
\r
.spec-item {\r
  background: white;\r
  padding: 1.5rem;\r
  border-radius: 12px;\r
  border-top: 4px solid var(--st-navy);\r
}\r
    </style>\r
  </head>\r
  <body>\r
    <div class="dashboard-container">\r
  <!-- Sidebar Navigation -->\r
  <aside class="sidebar">\r
    <div class="brand">\r
      <div class="st-logo">ST</div>\r
      <span>ALFRED FA</span>\r
    </div>\r
    <nav>\r
      <button class="nav-item active" onclick="showSection('summary')">Executive Summary</button>\r
      <button class="nav-item" onclick="showSection('analysis')">Technical Analysis</button>\r
      <button class="nav-item" onclick="showSection('rootcause')">Root Cause</button>\r
      <button class="nav-item" onclick="showSection('actions')">CAPA Tracker</button>\r
    </nav>\r
    <div class="confidential-tag">CONFIDENTIAL</div>\r
  </aside>\r
\r
  <!-- Main Content -->\r
  <main class="content">\r
    <header class="top-header">\r
      <div class="header-meta">\r
        <h1>FA Report: C241243793</h1>\r
        <p>BOSCH SAPP72011 • QFP Package FM Incident</p>\r
      </div>\r
      <div class="status-pill warning">Monitoring Effectiveness</div>\r
    </header>\r
\r
    <!-- Section: Summary -->\r
    <section id="summary" class="report-section active">\r
      <div class="grid-3">\r
        <div class="stat-card">\r
          <label>Customer</label>\r
          <div class="value">ROBERT BOSCH</div>\r
        </div>\r
        <div class="stat-card">\r
          <label>Failure Mode</label>\r
          <div class="value text-danger">Pin 104-105 Short</div>\r
        </div>\r
        <div class="stat-card">\r
          <label>FM Type</label>\r
          <div class="value">CuAg Flake</div>\r
        </div>\r
      </div>\r
\r
      <div class="info-card mt-20">\r
        <h3>Incident Overview</h3>\r
        <p>Foreign material (FM) was detected inside the mold compound of a QFP package, leading to electrical continuity failure. The metallic flake was identified as Copper-Silver (CuAg) introduced during the plating phase.</p>\r
      </div>\r
    </section>\r
\r
    <!-- Section: Analysis -->\r
    <section id="analysis" class="report-section">\r
      <div class="tech-specs">\r
        <div class="spec-item">\r
          <h4>X-Ray Microscopy</h4>\r
          <p>FM detected bridging inner leads 104 (D_REF) and 105 (D_MUX).</p>\r
        </div>\r
        <div class="spec-item">\r
          <h4>Mechanical Cross-Section</h4>\r
          <p>FM Dimensions: 1.79–2.26 μm (H) x 79–136 μm (W) embedded in resin.</p>\r
        </div>\r
        <div class="spec-item">\r
          <h4>EDX Spectroscopy</h4>\r
          <p>Elemental signature confirms <strong>CuAg</strong> (Copper-Silver) composition.</p>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- Section: Root Cause -->\r
    <section id="rootcause" class="report-section">\r
      <div class="root-cause-banner">\r
        <div class="icon">⚠️</div>\r
        <div>\r
          <h3>Primary Root Cause</h3>\r
          <p>Flaking of CuAg from the belt/plating bath during the <strong>NEAP plating process</strong>, specifically triggered after machine stoppages. The defect escaped detection due to manual AOI review errors where an operator misjudged the image.</p>\r
        </div>\r
      </div>\r
      <div class="contributing-factors mt-20">\r
        <h4>Contributing Factors</h4>\r
        <ul>\r
          <li>Lack of filtration in hot dip rinse process</li>\r
          <li>Poor belt adhesion after machine stoppages</li>\r
          <li>Improper frame handling during unloading</li>\r
        </ul>\r
      </div>\r
    </section>\r
\r
    <!-- Section: Actions -->\r
    <section id="actions" class="report-section">\r
      <h3>CAPA Status Tracker</h3>\r
      <div class="action-list">\r
        <div class="action-row">\r
          <div class="action-info">\r
            <span class="action-title">In-line Filtration System</span>\r
            <span class="action-due">Due: May 17, 2024</span>\r
          </div>\r
          <div class="progress-container">\r
            <div class="progress-bar" style="width: 70%">70%</div>\r
          </div>\r
        </div>\r
        <div class="action-row">\r
          <div class="action-info">\r
            <span class="action-title">Disable Manual AOI Mode</span>\r
            <span class="action-due">Completed</span>\r
          </div>\r
          <div class="progress-container">\r
            <div class="progress-bar complete" style="width: 100%">100%</div>\r
          </div>\r
        </div>\r
        <div class="action-row">\r
          <div class="action-info">\r
            <span class="action-title">NEAP Software/Hardware Fix</span>\r
            <span class="action-due">Ongoing Improvement</span>\r
          </div>\r
          <div class="progress-container">\r
            <div class="progress-bar" style="width: 40%">40%</div>\r
          </div>\r
        </div>\r
        <div class="action-row">\r
          <div class="action-info">\r
            <span class="action-title">Closed Trolley Implementation</span>\r
            <span class="action-due">Due: June 2024</span>\r
          </div>\r
          <div class="progress-container">\r
            <div class="progress-bar pending" style="width: 10%">Pending</div>\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  </main>\r
</div>\r
    <script>function showSection(sectionId) {\r
  // Update Nav buttons\r
  document.querySelectorAll('.nav-item').forEach(btn => {\r
    btn.classList.remove('active');\r
    if(btn.textContent.toLowerCase().includes(sectionId.substring(0,3))) {\r
      btn.classList.add('active');\r
    }\r
  });\r
\r
  // Update Section Visibility\r
  document.querySelectorAll('.report-section').forEach(sec => {\r
    sec.classList.remove('active');\r
  });\r
  \r
  const target = document.getElementById(sectionId);\r
  if (target) target.classList.add('active');\r
}<\/script>\r
  </body>\r
</html>`,_l=`<!doctype html>\r
<html>\r
  <head>\r
    <meta charset="UTF-8" />\r
    <title>FA Report: C241247389 - Die Crack in Power Package</title>\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />\r
    <style>\r
      :root {\r
        color-scheme: light;\r
        --st-navy: #03234b;\r
        --st-cyan: #00a3e0;\r
        --bg-light: #f4f7fa;\r
        --text-main: #2c3e50;\r
        --danger: #e74c3c;\r
        --warning: #f39c12;\r
        --success: #27ae60;\r
        --border: #dcdde1;\r
      }\r
\r
      * { box-sizing: border-box; }\r
\r
      body {\r
        margin: 0;\r
        font-family: 'Inter', sans-serif;\r
        background-color: var(--bg-light);\r
        color: var(--text-main);\r
      }\r
\r
      .dashboard-container {\r
        display: flex;\r
        min-height: 100vh;\r
      }\r
\r
      .sidebar {\r
        width: 240px;\r
        background: var(--st-navy);\r
        color: white;\r
        padding: 2rem 1rem;\r
        display: flex;\r
        flex-direction: column;\r
        position: fixed;\r
        height: 100vh;\r
      }\r
\r
      .brand {\r
        display: flex;\r
        align-items: center;\r
        gap: 10px;\r
        font-weight: 800;\r
        font-size: 1.2rem;\r
        margin-bottom: 3rem;\r
      }\r
\r
      .st-logo {\r
        background: var(--st-cyan);\r
        padding: 5px 8px;\r
        border-radius: 4px;\r
        font-size: 0.9rem;\r
      }\r
\r
      .nav-item {\r
        background: transparent;\r
        border: none;\r
        color: #a4b0be;\r
        text-align: left;\r
        padding: 12px 15px;\r
        width: 100%;\r
        cursor: pointer;\r
        border-radius: 8px;\r
        transition: 0.3s;\r
        font-weight: 500;\r
        margin-bottom: 5px;\r
      }\r
\r
      .nav-item:hover,\r
      .nav-item.active {\r
        background: rgba(255, 255, 255, 0.1);\r
        color: white;\r
      }\r
\r
      .confidential-tag {\r
        margin-top: auto;\r
        font-size: 0.7rem;\r
        letter-spacing: 2px;\r
        opacity: 0.5;\r
        text-align: center;\r
        border: 1px solid white;\r
        padding: 5px;\r
      }\r
\r
      .content {\r
        margin-left: 240px;\r
        flex: 1;\r
        padding: 2rem 3rem;\r
      }\r
\r
      .top-header {\r
        display: flex;\r
        justify-content: space-between;\r
        align-items: center;\r
        margin-bottom: 2rem;\r
        border-bottom: 1px solid var(--border);\r
        padding-bottom: 1.5rem;\r
      }\r
\r
      .top-header h1 {\r
        margin: 0;\r
        font-size: 1.5rem;\r
        color: var(--st-navy);\r
      }\r
\r
      .top-header p {\r
        margin: 5px 0 0;\r
        color: #7f8c8d;\r
      }\r
\r
      .status-pill {\r
        padding: 6px 16px;\r
        border-radius: 20px;\r
        font-size: 0.85rem;\r
        font-weight: 600;\r
      }\r
\r
      .status-pill.warning {\r
        background: #fef9e7;\r
        color: var(--warning);\r
        border: 1px solid var(--warning);\r
      }\r
\r
      .status-pill.success {\r
        background: #e8f8f2;\r
        color: var(--success);\r
        border: 1px solid var(--success);\r
      }\r
\r
      .grid-3 {\r
        display: grid;\r
        grid-template-columns: repeat(3, 1fr);\r
        gap: 20px;\r
      }\r
\r
      .stat-card {\r
        background: white;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        box-shadow: 0 4px 6px rgba(0,0,0,0.02);\r
        border: 1px solid var(--border);\r
      }\r
\r
      .stat-card label {\r
        font-size: 0.75rem;\r
        text-transform: uppercase;\r
        color: #95a5a6;\r
        font-weight: 700;\r
      }\r
\r
      .stat-card .value {\r
        font-size: 1.25rem;\r
        font-weight: 700;\r
        margin-top: 8px;\r
        color: var(--st-navy);\r
      }\r
\r
      .text-danger { color: var(--danger) !important; }\r
\r
      .info-card {\r
        background: white;\r
        padding: 2rem;\r
        border-radius: 12px;\r
        border-left: 5px solid var(--st-cyan);\r
      }\r
\r
      .report-section {\r
        display: none;\r
        animation: fadeIn 0.4s ease;\r
      }\r
\r
      .report-section.active {\r
        display: block;\r
      }\r
\r
      @keyframes fadeIn {\r
        from { opacity: 0; transform: translateY(10px); }\r
        to { opacity: 1; transform: translateY(0); }\r
      }\r
\r
      .root-cause-banner {\r
        background: #fff5f5;\r
        border: 1px solid #feb2b2;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        display: flex;\r
        gap: 20px;\r
        align-items: flex-start;\r
      }\r
\r
      .root-cause-banner .icon {\r
        font-size: 2rem;\r
      }\r
\r
      .action-list {\r
        display: flex;\r
        flex-direction: column;\r
        gap: 15px;\r
        margin-top: 1rem;\r
      }\r
\r
      .action-row {\r
        background: white;\r
        padding: 1.2rem;\r
        border-radius: 10px;\r
        border: 1px solid var(--border);\r
      }\r
\r
      .action-info {\r
        display: flex;\r
        justify-content: space-between;\r
        margin-bottom: 10px;\r
      }\r
\r
      .action-title {\r
        font-weight: 600;\r
      }\r
\r
      .action-due {\r
        font-size: 0.8rem;\r
        color: #95a5a6;\r
      }\r
\r
      .progress-container {\r
        background: #ecf0f1;\r
        height: 20px;\r
        border-radius: 10px;\r
        overflow: hidden;\r
      }\r
\r
      .progress-bar {\r
        background: var(--st-cyan);\r
        height: 100%;\r
        color: white;\r
        font-size: 0.7rem;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        transition: width 1s ease-in-out;\r
      }\r
\r
      .progress-bar.complete {\r
        background: var(--success);\r
      }\r
\r
      .progress-bar.pending {\r
        background: #bdc3c7;\r
      }\r
\r
      .mt-20 { margin-top: 20px; }\r
\r
      .tech-specs {\r
        display: grid;\r
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r
        gap: 20px;\r
      }\r
\r
      .spec-item {\r
        background: white;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        border-top: 4px solid var(--st-navy);\r
      }\r
    </style>\r
  </head>\r
  <body>\r
    <div class="dashboard-container">\r
      <aside class="sidebar">\r
        <div class="brand">\r
          <div class="st-logo">ST</div>\r
          <span>ALFRED FA</span>\r
        </div>\r
        <nav>\r
          <button class="nav-item active" onclick="showSection('summary')">Executive Summary</button>\r
          <button class="nav-item" onclick="showSection('analysis')">Technical Analysis</button>\r
          <button class="nav-item" onclick="showSection('rootcause')">Root Cause</button>\r
          <button class="nav-item" onclick="showSection('actions')">CAPA Tracker</button>\r
        </nav>\r
        <div class="confidential-tag">CONFIDENTIAL</div>\r
      </aside>\r
\r
      <main class="content">\r
        <header class="top-header">\r
          <div class="header-meta">\r
            <h1>FA Report: C241247389</h1>\r
            <p>POWERTRAIN CUSTOMER • Power Package Die Crack</p>\r
          </div>\r
          <div class="status-pill warning">Risk Mitigation Ongoing</div>\r
        </header>\r
\r
        <!-- Summary -->\r
        <section id="summary" class="report-section active">\r
          <div class="grid-3">\r
            <div class="stat-card">\r
              <label>Customer</label>\r
              <div class="value">Powertrain Tier-1</div>\r
            </div>\r
            <div class="stat-card">\r
              <label>Failure Mode</label>\r
              <div class="value text-danger">Die Crack → Short</div>\r
            </div>\r
            <div class="stat-card">\r
              <label>Package</label>\r
              <div class="value">Power SO-8</div>\r
            </div>\r
          </div>\r
\r
          <div class="info-card mt-20">\r
            <h3>Incident Overview</h3>\r
            <p>\r
              A field return showed catastrophic failure of a power MOSFET in Power SO-8. The device failed \r
              with drain-source short and thermal damage marks. FA confirmed a mechanical crack across the die, \r
              propagating from the corner toward the active area.\r
            </p>\r
          </div>\r
        </section>\r
\r
        <!-- Analysis -->\r
        <section id="analysis" class="report-section">\r
          <div class="tech-specs">\r
            <div class="spec-item">\r
              <h4>Electrical Characterization</h4>\r
              <p>Permanent low resistance between drain and source. Gate leakage above datasheet limits.</p>\r
            </div>\r
            <div class="spec-item">\r
              <h4>Decapsulation & Optical Inspection</h4>\r
              <p>Carbonized resin around the die edge and visible crack line extending diagonally across the die.</p>\r
            </div>\r
            <div class="spec-item">\r
              <h4>Cross-Section & Fractography</h4>\r
              <p>Crack origin located at the die corner nearest the package corner; fracture features consistent with external bending stress.</p>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Root Cause -->\r
        <section id="rootcause" class="report-section">\r
          <div class="root-cause-banner">\r
            <div class="icon">⚠️</div>\r
            <div>\r
              <h3>Primary Root Cause</h3>\r
              <p>\r
                The die crack is consistent with excessive board-level mechanical stress applied during customer \r
                assembly/use (board bending or screw tightening near the device). No evidence of assembly-induced \r
                die damage was found on reference and retention samples.\r
              </p>\r
              <h4>Contributing Factors</h4>\r
              <ul>\r
                <li>Device placed close to PCB mounting hole with insufficient keep-out area.</li>\r
                <li>Thick copper PCB with limited flexibility and high mechanical coupling.</li>\r
                <li>High thermal cycling and vibration in application increasing cumulative stress.</li>\r
              </ul>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Actions -->\r
        <section id="actions" class="report-section">\r
          <h3>CAPA Status Tracker</h3>\r
          <div class="action-list">\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Application Note on PCB Layout for Power SO-8</span>\r
                <span class="action-due">Completed</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar complete" style="width: 100%">100%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Joint Customer Board-Bending DOEs</span>\r
                <span class="action-due">Due: Sept 30, 2024</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar" style="width: 30%">30%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Internal Design Review for Die Corner Reinforcement</span>\r
                <span class="action-due">Ongoing</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar" style="width: 45%">45%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Customer Layout Guideline Update (Keep-Out Around Mounting Holes)</span>\r
                <span class="action-due">Planned</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar pending" style="width: 10%">10%</div>\r
              </div>\r
            </div>\r
          </div>\r
        </section>\r
      </main>\r
    </div>\r
\r
    <script>\r
      function showSection(sectionId) {\r
        const navItems = document.querySelectorAll('.nav-item');\r
        navItems.forEach(btn => btn.classList.remove('active'));\r
\r
        if (sectionId === 'summary') navItems[0].classList.add('active');\r
        if (sectionId === 'analysis') navItems[1].classList.add('active');\r
        if (sectionId === 'rootcause') navItems[2].classList.add('active');\r
        if (sectionId === 'actions') navItems[3].classList.add('active');\r
\r
        document.querySelectorAll('.report-section').forEach(sec => {\r
          sec.classList.remove('active');\r
        });\r
        const target = document.getElementById(sectionId);\r
        if (target) target.classList.add('active');\r
      }\r
    <\/script>\r
  </body>\r
</html>`,Sl=`<!doctype html>\r
<html>\r
  <head>\r
    <meta charset="UTF-8" />\r
    <title>FA Report: C241246212 - QFP Solderability Issue</title>\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />\r
    <style>\r
      :root {\r
        color-scheme: light;\r
        --st-navy: #03234b;\r
        --st-cyan: #00a3e0;\r
        --bg-light: #f4f7fa;\r
        --text-main: #2c3e50;\r
        --danger: #e74c3c;\r
        --warning: #f39c12;\r
        --success: #27ae60;\r
        --border: #dcdde1;\r
      }\r
\r
      * { box-sizing: border-box; }\r
\r
      body {\r
        margin: 0;\r
        font-family: 'Inter', sans-serif;\r
        background-color: var(--bg-light);\r
        color: var(--text-main);\r
      }\r
\r
      .dashboard-container {\r
        display: flex;\r
        min-height: 100vh;\r
      }\r
\r
      .sidebar {\r
        width: 240px;\r
        background: var(--st-navy);\r
        color: white;\r
        padding: 2rem 1rem;\r
        display: flex;\r
        flex-direction: column;\r
        position: fixed;\r
        height: 100vh;\r
      }\r
\r
      .brand {\r
        display: flex;\r
        align-items: center;\r
        gap: 10px;\r
        font-weight: 800;\r
        font-size: 1.2rem;\r
        margin-bottom: 3rem;\r
      }\r
\r
      .st-logo {\r
        background: var(--st-cyan);\r
        padding: 5px 8px;\r
        border-radius: 4px;\r
        font-size: 0.9rem;\r
      }\r
\r
      .nav-item {\r
        background: transparent;\r
        border: none;\r
        color: #a4b0be;\r
        text-align: left;\r
        padding: 12px 15px;\r
        width: 100%;\r
        cursor: pointer;\r
        border-radius: 8px;\r
        transition: 0.3s;\r
        font-weight: 500;\r
        margin-bottom: 5px;\r
      }\r
\r
      .nav-item:hover,\r
      .nav-item.active {\r
        background: rgba(255, 255, 255, 0.1);\r
        color: white;\r
      }\r
\r
      .confidential-tag {\r
        margin-top: auto;\r
        font-size: 0.7rem;\r
        letter-spacing: 2px;\r
        opacity: 0.5;\r
        text-align: center;\r
        border: 1px solid white;\r
        padding: 5px;\r
      }\r
\r
      .content {\r
        margin-left: 240px;\r
        flex: 1;\r
        padding: 2rem 3rem;\r
      }\r
\r
      .top-header {\r
        display: flex;\r
        justify-content: space-between;\r
        align-items: center;\r
        margin-bottom: 2rem;\r
        border-bottom: 1px solid var(--border);\r
        padding-bottom: 1.5rem;\r
      }\r
\r
      .top-header h1 {\r
        margin: 0;\r
        font-size: 1.5rem;\r
        color: var(--st-navy);\r
      }\r
\r
      .top-header p {\r
        margin: 5px 0 0;\r
        color: #7f8c8d;\r
      }\r
\r
      .status-pill {\r
        padding: 6px 16px;\r
        border-radius: 20px;\r
        font-size: 0.85rem;\r
        font-weight: 600;\r
      }\r
\r
      .status-pill.warning {\r
        background: #fef9e7;\r
        color: var(--warning);\r
        border: 1px solid var(--warning);\r
      }\r
\r
      .grid-3 {\r
        display: grid;\r
        grid-template-columns: repeat(3, 1fr);\r
        gap: 20px;\r
      }\r
\r
      .stat-card {\r
        background: white;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        box-shadow: 0 4px 6px rgba(0,0,0,0.02);\r
        border: 1px solid var(--border);\r
      }\r
\r
      .stat-card label {\r
        font-size: 0.75rem;\r
        text-transform: uppercase;\r
        color: #95a5a6;\r
        font-weight: 700;\r
      }\r
\r
      .stat-card .value {\r
        font-size: 1.25rem;\r
        font-weight: 700;\r
        margin-top: 8px;\r
        color: var(--st-navy);\r
      }\r
\r
      .text-danger { color: var(--danger) !important; }\r
\r
      .info-card {\r
        background: white;\r
        padding: 2rem;\r
        border-radius: 12px;\r
        border-left: 5px solid var(--st-cyan);\r
      }\r
\r
      .report-section {\r
        display: none;\r
        animation: fadeIn 0.4s ease;\r
      }\r
\r
      .report-section.active {\r
        display: block;\r
      }\r
\r
      @keyframes fadeIn {\r
        from { opacity: 0; transform: translateY(10px); }\r
        to { opacity: 1; transform: translateY(0); }\r
      }\r
\r
      .root-cause-banner {\r
        background: #fffaf0;\r
        border: 1px solid #fbd38d;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        display: flex;\r
        gap: 20px;\r
        align-items: flex-start;\r
      }\r
\r
      .root-cause-banner .icon {\r
        font-size: 2rem;\r
      }\r
\r
      .action-list {\r
        display: flex;\r
        flex-direction: column;\r
        gap: 15px;\r
        margin-top: 1rem;\r
      }\r
\r
      .action-row {\r
        background: white;\r
        padding: 1.2rem;\r
        border-radius: 10px;\r
        border: 1px solid var(--border);\r
      }\r
\r
      .action-info {\r
        display: flex;\r
        justify-content: space-between;\r
        margin-bottom: 10px;\r
      }\r
\r
      .action-title {\r
        font-weight: 600;\r
      }\r
\r
      .action-due {\r
        font-size: 0.8rem;\r
        color: #95a5a6;\r
      }\r
\r
      .progress-container {\r
        background: #ecf0f1;\r
        height: 20px;\r
        border-radius: 10px;\r
        overflow: hidden;\r
      }\r
\r
      .progress-bar {\r
        background: var(--st-cyan);\r
        height: 100%;\r
        color: white;\r
        font-size: 0.7rem;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        transition: width 1s ease-in-out;\r
      }\r
\r
      .progress-bar.complete {\r
        background: var(--success);\r
      }\r
\r
      .progress-bar.pending {\r
        background: #bdc3c7;\r
      }\r
\r
      .mt-20 { margin-top: 20px; }\r
\r
      .tech-specs {\r
        display: grid;\r
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r
        gap: 20px;\r
      }\r
\r
      .spec-item {\r
        background: white;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        border-top: 4px solid var(--st-navy);\r
      }\r
    </style>\r
  </head>\r
  <body>\r
    <div class="dashboard-container">\r
      <aside class="sidebar">\r
        <div class="brand">\r
          <div class="st-logo">ST</div>\r
          <span>ALFRED FA</span>\r
        </div>\r
        <nav>\r
          <button class="nav-item active" onclick="showSection('summary')">Executive Summary</button>\r
          <button class="nav-item" onclick="showSection('analysis')">Technical Analysis</button>\r
          <button class="nav-item" onclick="showSection('rootcause')">Root Cause</button>\r
          <button class="nav-item" onclick="showSection('actions')">CAPA Tracker</button>\r
        </nav>\r
        <div class="confidential-tag">CONFIDENTIAL</div>\r
      </aside>\r
\r
      <main class="content">\r
        <header class="top-header">\r
          <div class="header-meta">\r
            <h1>FA Report: C241246212</h1>\r
            <p>INDUSTRIAL CUSTOMER • QFP Solderability Issue</p>\r
          </div>\r
          <div class="status-pill warning">Containment in Place</div>\r
        </header>\r
\r
        <!-- Summary -->\r
        <section id="summary" class="report-section active">\r
          <div class="grid-3">\r
            <div class="stat-card">\r
              <label>Customer</label>\r
              <div class="value">Industrial Automation</div>\r
            </div>\r
            <div class="stat-card">\r
              <label>Failure Mode</label>\r
              <div class="value text-danger">Non-wetting on Leads</div>\r
            </div>\r
            <div class="stat-card">\r
              <label>Package</label>\r
              <div class="value">LQFP64</div>\r
            </div>\r
          </div>\r
\r
          <div class="info-card mt-20">\r
            <h3>Incident Overview</h3>\r
            <p>\r
              During SMT assembly, the customer reported poor solder wetting and open joints on multiple pins \r
              of LQFP64 devices. Visual inspection highlighted dark/oxidized lead surfaces on a subset of the lot.\r
            </p>\r
          </div>\r
        </section>\r
\r
        <!-- Analysis -->\r
        <section id="analysis" class="report-section">\r
          <div class="tech-specs">\r
            <div class="spec-item">\r
              <h4>Incoming Visual Inspection</h4>\r
              <p>Localized discoloration and stains along the heel and side of several leads, not detected at outgoing QA.</p>\r
            </div>\r
            <div class="spec-item">\r
              <h4>Solderability & Wetting Balance Test</h4>\r
              <p>Reduced wetting forces and increased wetting time on affected samples vs. reference control.</p>\r
            </div>\r
            <div class="spec-item">\r
              <h4>Surface Analysis (XPS/SEM)</h4>\r
              <p>Increased oxide and organic contamination on lead surface; Ni/Pd/Au stack intact underneath.</p>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Root Cause -->\r
        <section id="rootcause" class="report-section">\r
          <div class="root-cause-banner">\r
            <div class="icon">⚠️</div>\r
            <div>\r
              <h3>Primary Root Cause</h3>\r
              <p>\r
                The solderability degradation is attributed to excessive exposure of finished devices to \r
                high-humidity environment during temporary storage before packing, combined with extended \r
                storage time beyond internal recommendation for unpacked reels.\r
              </p>\r
              <h4>Contributing Factors</h4>\r
              <ul>\r
                <li>Temporary buffer store used without humidity control.</li>\r
                <li>Deviation from FIFO system for packing; reels remained open for multiple days.</li>\r
                <li>Insufficient outgoing inspection sampling for cosmetic lead surface defects.</li>\r
              </ul>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Actions -->\r
        <section id="actions" class="report-section">\r
          <h3>CAPA Status Tracker</h3>\r
          <div class="action-list">\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Introduce Controlled-Humidity Storage for Unpacked Reels</span>\r
                <span class="action-due">Due: July 05, 2024</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar" style="width: 50%">50%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Update WI: Max Exposure Time Before Dry-Packing</span>\r
                <span class="action-due">Completed</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar complete" style="width: 100%">100%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Enhanced Outgoing Solderability Sampling</span>\r
                <span class="action-due">Ongoing</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar" style="width: 35%">35%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Customer Joint DOEs for Reflow Profile Robustness</span>\r
                <span class="action-due">Planned</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar pending" style="width: 10%">10%</div>\r
              </div>\r
            </div>\r
          </div>\r
        </section>\r
      </main>\r
    </div>\r
\r
    <script>\r
      function showSection(sectionId) {\r
        const navItems = document.querySelectorAll('.nav-item');\r
        navItems.forEach(btn => btn.classList.remove('active'));\r
\r
        if (sectionId === 'summary') navItems[0].classList.add('active');\r
        if (sectionId === 'analysis') navItems[1].classList.add('active');\r
        if (sectionId === 'rootcause') navItems[2].classList.add('active');\r
        if (sectionId === 'actions') navItems[3].classList.add('active');\r
\r
        document.querySelectorAll('.report-section').forEach(sec => {\r
          sec.classList.remove('active');\r
        });\r
        const target = document.getElementById(sectionId);\r
        if (target) target.classList.add('active');\r
      }\r
    <\/script>\r
  </body>\r
</html>`,Cl=`<!doctype html>\r
<html>\r
  <head>\r
    <meta charset="UTF-8" />\r
    <title>FA Report: C241245001 - Wire Bond Lift in QFN</title>\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />\r
    <style>\r
      :root {\r
        color-scheme: light;\r
        --st-navy: #03234b;\r
        --st-cyan: #00a3e0;\r
        --bg-light: #f4f7fa;\r
        --text-main: #2c3e50;\r
        --danger: #e74c3c;\r
        --warning: #f39c12;\r
        --success: #27ae60;\r
        --border: #dcdde1;\r
      }\r
\r
      * { box-sizing: border-box; }\r
\r
      body {\r
        margin: 0;\r
        font-family: 'Inter', sans-serif;\r
        background-color: var(--bg-light);\r
        color: var(--text-main);\r
      }\r
\r
      .dashboard-container {\r
        display: flex;\r
        min-height: 100vh;\r
      }\r
\r
      /* Sidebar */\r
      .sidebar {\r
        width: 240px;\r
        background: var(--st-navy);\r
        color: white;\r
        padding: 2rem 1rem;\r
        display: flex;\r
        flex-direction: column;\r
        position: fixed;\r
        height: 100vh;\r
      }\r
\r
      .brand {\r
        display: flex;\r
        align-items: center;\r
        gap: 10px;\r
        font-weight: 800;\r
        font-size: 1.2rem;\r
        margin-bottom: 3rem;\r
      }\r
\r
      .st-logo {\r
        background: var(--st-cyan);\r
        padding: 5px 8px;\r
        border-radius: 4px;\r
        font-size: 0.9rem;\r
      }\r
\r
      .nav-item {\r
        background: transparent;\r
        border: none;\r
        color: #a4b0be;\r
        text-align: left;\r
        padding: 12px 15px;\r
        width: 100%;\r
        cursor: pointer;\r
        border-radius: 8px;\r
        transition: 0.3s;\r
        font-weight: 500;\r
        margin-bottom: 5px;\r
      }\r
\r
      .nav-item:hover,\r
      .nav-item.active {\r
        background: rgba(255, 255, 255, 0.1);\r
        color: white;\r
      }\r
\r
      .confidential-tag {\r
        margin-top: auto;\r
        font-size: 0.7rem;\r
        letter-spacing: 2px;\r
        opacity: 0.5;\r
        text-align: center;\r
        border: 1px solid white;\r
        padding: 5px;\r
      }\r
\r
      /* Main Content */\r
      .content {\r
        margin-left: 240px;\r
        flex: 1;\r
        padding: 2rem 3rem;\r
      }\r
\r
      .top-header {\r
        display: flex;\r
        justify-content: space-between;\r
        align-items: center;\r
        margin-bottom: 2rem;\r
        border-bottom: 1px solid var(--border);\r
        padding-bottom: 1.5rem;\r
      }\r
\r
      .top-header h1 {\r
        margin: 0;\r
        font-size: 1.5rem;\r
        color: var(--st-navy);\r
      }\r
\r
      .top-header p {\r
        margin: 5px 0 0 0;\r
        color: #7f8c8d;\r
      }\r
\r
      .status-pill {\r
        padding: 6px 16px;\r
        border-radius: 20px;\r
        font-size: 0.85rem;\r
        font-weight: 600;\r
      }\r
\r
      .status-pill.warning {\r
        background: #fef9e7;\r
        color: var(--warning);\r
        border: 1px solid var(--warning);\r
      }\r
\r
      .status-pill.success {\r
        background: #e8f8f2;\r
        color: var(--success);\r
        border: 1px solid var(--success);\r
      }\r
\r
      /* Grid & Cards */\r
      .grid-3 {\r
        display: grid;\r
        grid-template-columns: repeat(3, 1fr);\r
        gap: 20px;\r
      }\r
\r
      .stat-card {\r
        background: white;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        box-shadow: 0 4px 6px rgba(0,0,0,0.02);\r
        border: 1px solid var(--border);\r
      }\r
\r
      .stat-card label {\r
        font-size: 0.75rem;\r
        text-transform: uppercase;\r
        color: #95a5a6;\r
        font-weight: 700;\r
      }\r
\r
      .stat-card .value {\r
        font-size: 1.25rem;\r
        font-weight: 700;\r
        margin-top: 8px;\r
        color: var(--st-navy);\r
      }\r
\r
      .text-danger { color: var(--danger) !important; }\r
\r
      .info-card {\r
        background: white;\r
        padding: 2rem;\r
        border-radius: 12px;\r
        border-left: 5px solid var(--st-cyan);\r
      }\r
\r
      /* Section control */\r
      .report-section {\r
        display: none;\r
        animation: fadeIn 0.4s ease;\r
      }\r
\r
      .report-section.active {\r
        display: block;\r
      }\r
\r
      @keyframes fadeIn {\r
        from { opacity: 0; transform: translateY(10px); }\r
        to { opacity: 1; transform: translateY(0); }\r
      }\r
\r
      /* Root Cause Banner */\r
      .root-cause-banner {\r
        background: #fff5f5;\r
        border: 1px solid #feb2b2;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        display: flex;\r
        gap: 20px;\r
        align-items: flex-start;\r
      }\r
\r
      .root-cause-banner .icon {\r
        font-size: 2rem;\r
      }\r
\r
      /* Action Tracker */\r
      .action-list {\r
        display: flex;\r
        flex-direction: column;\r
        gap: 15px;\r
        margin-top: 1rem;\r
      }\r
\r
      .action-row {\r
        background: white;\r
        padding: 1.2rem;\r
        border-radius: 10px;\r
        border: 1px solid var(--border);\r
      }\r
\r
      .action-info {\r
        display: flex;\r
        justify-content: space-between;\r
        margin-bottom: 10px;\r
      }\r
\r
      .action-title {\r
        font-weight: 600;\r
      }\r
\r
      .action-due {\r
        font-size: 0.8rem;\r
        color: #95a5a6;\r
      }\r
\r
      .progress-container {\r
        background: #ecf0f1;\r
        height: 20px;\r
        border-radius: 10px;\r
        overflow: hidden;\r
      }\r
\r
      .progress-bar {\r
        background: var(--st-cyan);\r
        height: 100%;\r
        color: white;\r
        font-size: 0.7rem;\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
        transition: width 1s ease-in-out;\r
      }\r
\r
      .progress-bar.complete {\r
        background: var(--success);\r
      }\r
\r
      .progress-bar.pending {\r
        background: #bdc3c7;\r
      }\r
\r
      .mt-20 { margin-top: 20px; }\r
\r
      .tech-specs {\r
        display: grid;\r
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r
        gap: 20px;\r
      }\r
\r
      .spec-item {\r
        background: white;\r
        padding: 1.5rem;\r
        border-radius: 12px;\r
        border-top: 4px solid var(--st-navy);\r
      }\r
    </style>\r
  </head>\r
  <body>\r
    <div class="dashboard-container">\r
      <!-- Sidebar -->\r
      <aside class="sidebar">\r
        <div class="brand">\r
          <div class="st-logo">ST</div>\r
          <span>ALFRED FA</span>\r
        </div>\r
        <nav>\r
          <button class="nav-item active" onclick="showSection('summary')">Executive Summary</button>\r
          <button class="nav-item" onclick="showSection('analysis')">Technical Analysis</button>\r
          <button class="nav-item" onclick="showSection('rootcause')">Root Cause</button>\r
          <button class="nav-item" onclick="showSection('actions')">CAPA Tracker</button>\r
        </nav>\r
        <div class="confidential-tag">CONFIDENTIAL</div>\r
      </aside>\r
\r
      <!-- Main Content -->\r
      <main class="content">\r
        <header class="top-header">\r
          <div class="header-meta">\r
            <h1>FA Report: C241245001</h1>\r
            <p>AUTOMOTIVE OEM • QFN Package Wire Bond Lift</p>\r
          </div>\r
          <div class="status-pill success">Actions Implemented</div>\r
        </header>\r
\r
        <!-- Section: Summary -->\r
        <section id="summary" class="report-section active">\r
          <div class="grid-3">\r
            <div class="stat-card">\r
              <label>Customer</label>\r
              <div class="value">Automotive Tier-1</div>\r
            </div>\r
            <div class="stat-card">\r
              <label>Failure Mode</label>\r
              <div class="value text-danger">Open on VDD Bond</div>\r
            </div>\r
            <div class="stat-card">\r
              <label>Package</label>\r
              <div class="value">QFN32 5x5</div>\r
            </div>\r
          </div>\r
\r
          <div class="info-card mt-20">\r
            <h3>Incident Overview</h3>\r
            <p>\r
              A functional failure was reported on a QFN32 device during end-of-line testing at the customer. \r
              Failure analysis revealed a lifted wire bond on the VDD pad, causing intermittent open failure \r
              under thermal cycling.\r
            </p>\r
          </div>\r
        </section>\r
\r
        <!-- Section: Analysis -->\r
        <section id="analysis" class="report-section">\r
          <div class="tech-specs">\r
            <div class="spec-item">\r
              <h4>Electric Test & OBIRCH</h4>\r
              <p>Localized open failure between lead frame VDD and die pad. No other shorts detected.</p>\r
            </div>\r
            <div class="spec-item">\r
              <h4>Decapsulation & Visual</h4>\r
              <p>Partial lift of 25 μm Au wire from the die pad, with heel crack visible at the pad interface.</p>\r
            </div>\r
            <div class="spec-item">\r
              <h4>Cross-Section & SEM</h4>\r
              <p>Intermetallic formation incomplete at bond interface. Presence of voids and contamination traces.</p>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Section: Root Cause -->\r
        <section id="rootcause" class="report-section">\r
          <div class="root-cause-banner">\r
            <div class="icon">⚠️</div>\r
            <div>\r
              <h3>Primary Root Cause</h3>\r
              <p>\r
                Sub-optimal bonding parameters during wire bonding on the affected lot resulted in insufficient \r
                intermetallic growth and weak adhesion at the die pad interface. This weak bond lifted during \r
                customer thermal cycling.\r
              </p>\r
              <h4>Contributing Factors</h4>\r
              <ul>\r
                <li>Bonding force slightly below target window for VDD pads.</li>\r
                <li>Pad surface condition not verified after aluminum sputter maintenance.</li>\r
                <li>Inadequate sampling frequency on bond pull test for engineering lots.</li>\r
              </ul>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Section: Actions -->\r
        <section id="actions" class="report-section">\r
          <h3>CAPA Status Tracker</h3>\r
          <div class="action-list">\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Re-tune Bonding Parameters (Force/Ultrasonic/Time)</span>\r
                <span class="action-due">Completed</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar complete" style="width: 100%">100%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Enhanced Bond Pull Sampling Plan</span>\r
                <span class="action-due">Due: May 31, 2024</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar" style="width: 60%">60%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Pad Surface Cleanliness Check After Sputter Maintenance</span>\r
                <span class="action-due">Ongoing</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar" style="width: 40%">40%</div>\r
              </div>\r
            </div>\r
\r
            <div class="action-row">\r
              <div class="action-info">\r
                <span class="action-title">Training: Bonding Window Control for Engineering Lots</span>\r
                <span class="action-due">Due: June 15, 2024</span>\r
              </div>\r
              <div class="progress-container">\r
                <div class="progress-bar pending" style="width: 15%">15%</div>\r
              </div>\r
            </div>\r
          </div>\r
        </section>\r
      </main>\r
    </div>\r
\r
    <script>\r
      function showSection(sectionId) {\r
        // Update nav buttons\r
        document.querySelectorAll('.nav-item').forEach(btn => {\r
          btn.classList.remove('active');\r
        });\r
\r
        if (sectionId === 'summary') {\r
          document.querySelectorAll('.nav-item')[0].classList.add('active');\r
        } else if (sectionId === 'analysis') {\r
          document.querySelectorAll('.nav-item')[1].classList.add('active');\r
        } else if (sectionId === 'rootcause') {\r
          document.querySelectorAll('.nav-item')[2].classList.add('active');\r
        } else if (sectionId === 'actions') {\r
          document.querySelectorAll('.nav-item')[3].classList.add('active');\r
        }\r
\r
        // Update sections\r
        document.querySelectorAll('.report-section').forEach(sec => {\r
          sec.classList.remove('active');\r
        });\r
        const target = document.getElementById(sectionId);\r
        if (target) target.classList.add('active');\r
      }\r
    <\/script>\r
  </body>\r
</html>`,Al=Object.assign({"/html/html_file1.html":xl,"/html/html_file2.html":wl,"/html/html_file3.html":_l,"/html/html_file4.html":Sl,"/html/html_file5.html":Cl}),ht=Object.entries(Al).map(([e,n])=>({path:e,name:e.split("/").pop(),content:n})).sort((e,n)=>e.name.localeCompare(n.name)),Tl=Bs({name:"App",setup(){var r;const e=ys(((r=ht[0])==null?void 0:r.path)||""),n=Wn(()=>ht.find(i=>i.path===e.value)||null),t=eo("LivePreview");return()=>{var i,s;return ne("main",{class:"app-shell"},[ne("section",{class:"controls-panel"},[ne("h1",null,[Ct("Live HTML Preview")]),ne("p",null,[Ct("Select a file from the dropdown to render it below.")]),ne("select",{class:"html-dropdown",value:e.value,onChange:o=>{e.value=o.target.value}},[ht.map(o=>ne("option",{value:o.path},[o.name]))])]),ne("section",{class:"preview-zone"},[ne(t,{htmlContent:((i=n.value)==null?void 0:i.content)||"",fileName:((s=n.value)==null?void 0:s.name)||"No file selected"},null)])])}}}),Il=(e,n)=>{const t=e.__vccOpts||e;for(const[r,i]of n)t[r]=i;return t},Pl={class:"lvp-shell"},El={class:"lvp-head"},Ol={class:"lvp-body"},Fl=["title","srcdoc","sandbox","allow"],Ml={__name:"LivePreview",props:{htmlContent:{type:String,default:""},title:{type:String,default:""},fileName:{type:String,default:"HTML Preview"},fallbackMessage:{type:String,default:"No HTML content available for preview."},allow:{type:String,default:""},sandbox:{type:String,default:""}},setup(e){const n=e;function t(s){if(!s)return"";let o=s.trim();return o.startsWith("```")&&(o=o.replace(/^```[a-zA-Z]*\s*/,"").replace(/\s*```$/,"").trim()),o=o.replace(/^html\s+(?=<!doctype|<html)/i,""),o}const r=Wn(()=>n.title||n.fileName||"Live Preview"),i=Wn(()=>{const s=t(n.htmlContent);return s.length>0?s:`
<!doctype html>
<html>
  <head>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Arial, sans-serif;
        color: #e5e7eb;
        background: #05070c;
      }
      .empty {
        padding: 1rem 1.25rem;
        border-radius: 0.6rem;
        border: 1px solid #334155;
        background: #0f172a;
      }
    </style>
  </head>
  <body>
    <div class="empty">${n.fallbackMessage}</div>
  </body>
</html>
`});return(s,o)=>(Oo(),Ro("article",Pl,[Ye("header",El,[Ye("h2",null,Br(r.value),1)]),Ye("div",Ol,[Ye("iframe",{class:"lvp-frame",title:r.value,srcdoc:i.value,sandbox:e.sandbox||null,allow:e.allow},null,8,Fl)])]))}},Rl=Il(Ml,[["__scopeId","data-v-e1e29247"]]),Li=vl(Tl);Li.component("LivePreview",Rl);Li.mount("#app");
