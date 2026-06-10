const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Sidebar-BdP4bxBc.js","assets/vendor-nf7bT_Uh.js"])))=>i.map(i=>d[i]);
import{r as v,a as Ln,R as Vt}from"./vendor-nf7bT_Uh.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var De={exports:{}},bt={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var In=v,_n=Symbol.for("react.element"),Tn=Symbol.for("react.fragment"),Fn=Object.prototype.hasOwnProperty,Mn=In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,jn={key:!0,ref:!0,__self:!0,__source:!0};function Ue(t,e,n){var a,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(a in e)Fn.call(e,a)&&!jn.hasOwnProperty(a)&&(r[a]=e[a]);if(t&&t.defaultProps)for(a in e=t.defaultProps,e)r[a]===void 0&&(r[a]=e[a]);return{$$typeof:_n,type:t,key:s,ref:o,props:r,_owner:Mn.current}}bt.Fragment=Tn;bt.jsx=Ue;bt.jsxs=Ue;De.exports=bt;var h=De.exports,Ye,ie=Ln;Ye=ie.createRoot,ie.hydrateRoot;const Rn="modulepreload",zn=function(t){return"/"+t},le={},Nt=function(e,n,a){let r=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),i=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=Promise.allSettled(n.map(c=>{if(c=zn(c),c in le)return;le[c]=!0;const f=c.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":Rn,f||(d.as="script"),d.crossOrigin="",d.href=c,i&&d.setAttribute("nonce",i),document.head.appendChild(d),f)return new Promise((p,g)=>{d.addEventListener("load",p),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return r.then(o=>{for(const i of o||[])i.status==="rejected"&&s(i.reason);return e().catch(s)})};/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */function Dn(t,e,n){return(e=Yn(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function ce(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(t,r).enumerable})),n.push.apply(n,a)}return n}function l(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?ce(Object(n),!0).forEach(function(a){Dn(t,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):ce(Object(n)).forEach(function(a){Object.defineProperty(t,a,Object.getOwnPropertyDescriptor(n,a))})}return t}function Un(t,e){if(typeof t!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var a=n.call(t,e);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Yn(t){var e=Un(t,"string");return typeof e=="symbol"?e:e+""}const fe=()=>{};let qt={},We={},$e=null,Be={mark:fe,measure:fe};try{typeof window<"u"&&(qt=window),typeof document<"u"&&(We=document),typeof MutationObserver<"u"&&($e=MutationObserver),typeof performance<"u"&&(Be=performance)}catch{}const{userAgent:ue=""}=qt.navigator||{},D=qt,S=We,de=$e,ut=Be;D.document;const j=!!S.documentElement&&!!S.head&&typeof S.addEventListener=="function"&&typeof S.createElement=="function",Ge=~ue.indexOf("MSIE")||~ue.indexOf("Trident/");var Wn=/fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,$n=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,He={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"}},Bn={GROUP:"duotone-group",PRIMARY:"primary",SECONDARY:"secondary"},Ve=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],E="classic",yt="duotone",Gn="sharp",Hn="sharp-duotone",qe=[E,yt,Gn,Hn],Vn={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"}},qn={"Font Awesome 6 Free":{900:"fas",400:"far"},"Font Awesome 6 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 6 Brands":{400:"fab",normal:"fab"},"Font Awesome 6 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 6 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 6 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"}},Xn=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}]]),Kn={classic:{solid:"fas",regular:"far",light:"fal",thin:"fat",brands:"fab"},duotone:{solid:"fad",regular:"fadr",light:"fadl",thin:"fadt"},sharp:{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"},"sharp-duotone":{solid:"fasds",regular:"fasdr",light:"fasdl",thin:"fasdt"}},Qn=["fak","fa-kit","fakd","fa-kit-duotone"],me={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},Jn=["kit"],Zn={kit:{"fa-kit":"fak"}},ta=["fak","fakd"],ea={kit:{fak:"fa-kit"}},pe={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},dt={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},na=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],aa=["fak","fa-kit","fakd","fa-kit-duotone"],ra={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},sa={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"}},oa={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"]},Lt={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"}},ia=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands"],It=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt",...na,...ia],la=["solid","regular","light","thin","duotone","brands"],Xe=[1,2,3,4,5,6,7,8,9,10],ca=Xe.concat([11,12,13,14,15,16,17,18,19,20]),fa=[...Object.keys(oa),...la,"2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",dt.GROUP,dt.SWAP_OPACITY,dt.PRIMARY,dt.SECONDARY].concat(Xe.map(t=>"".concat(t,"x"))).concat(ca.map(t=>"w-".concat(t))),ua={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}};const F="___FONT_AWESOME___",_t=16,Ke="fa",Qe="svg-inline--fa",B="data-fa-i2svg",Tt="data-fa-pseudo-element",da="data-fa-pseudo-element-pending",Xt="data-prefix",Kt="data-icon",he="fontawesome-i2svg",ma="async",pa=["HTML","HEAD","STYLE","SCRIPT"],Je=(()=>{try{return!0}catch{return!1}})();function lt(t){return new Proxy(t,{get(e,n){return n in e?e[n]:e[E]}})}const Ze=l({},He);Ze[E]=l(l(l(l({},{"fa-duotone":"duotone"}),He[E]),me.kit),me["kit-duotone"]);const ha=lt(Ze),Ft=l({},Kn);Ft[E]=l(l(l(l({},{duotone:"fad"}),Ft[E]),pe.kit),pe["kit-duotone"]);const ge=lt(Ft),Mt=l({},Lt);Mt[E]=l(l({},Mt[E]),ea.kit);const Qt=lt(Mt),jt=l({},sa);jt[E]=l(l({},jt[E]),Zn.kit);lt(jt);const ga=Wn,tn="fa-layers-text",ba=$n,ya=l({},Vn);lt(ya);const va=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],kt=Bn,xa=[...Jn,...fa],at=D.FontAwesomeConfig||{};function Aa(t){var e=S.querySelector("script["+t+"]");if(e)return e.getAttribute(t)}function Sa(t){return t===""?!0:t==="false"?!1:t==="true"?!0:t}S&&typeof S.querySelector=="function"&&[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]].forEach(e=>{let[n,a]=e;const r=Sa(Aa(n));r!=null&&(at[a]=r)});const en={styleDefault:"solid",familyDefault:E,cssPrefix:Ke,replacementClass:Qe,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};at.familyPrefix&&(at.cssPrefix=at.familyPrefix);const K=l(l({},en),at);K.autoReplaceSvg||(K.observeMutations=!1);const m={};Object.keys(en).forEach(t=>{Object.defineProperty(m,t,{enumerable:!0,set:function(e){K[t]=e,rt.forEach(n=>n(m))},get:function(){return K[t]}})});Object.defineProperty(m,"familyPrefix",{enumerable:!0,set:function(t){K.cssPrefix=t,rt.forEach(e=>e(m))},get:function(){return K.cssPrefix}});D.FontAwesomeConfig=m;const rt=[];function wa(t){return rt.push(t),()=>{rt.splice(rt.indexOf(t),1)}}const R=_t,L={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function ka(t){if(!t||!j)return;const e=S.createElement("style");e.setAttribute("type","text/css"),e.innerHTML=t;const n=S.head.childNodes;let a=null;for(let r=n.length-1;r>-1;r--){const s=n[r],o=(s.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(a=s)}return S.head.insertBefore(e,a),t}const Pa="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ot(){let t=12,e="";for(;t-- >0;)e+=Pa[Math.random()*62|0];return e}function J(t){const e=[];for(let n=(t||[]).length>>>0;n--;)e[n]=t[n];return e}function Jt(t){return t.classList?J(t.classList):(t.getAttribute("class")||"").split(" ").filter(e=>e)}function nn(t){return"".concat(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ea(t){return Object.keys(t||{}).reduce((e,n)=>e+"".concat(n,'="').concat(nn(t[n]),'" '),"").trim()}function vt(t){return Object.keys(t||{}).reduce((e,n)=>e+"".concat(n,": ").concat(t[n].trim(),";"),"")}function Zt(t){return t.size!==L.size||t.x!==L.x||t.y!==L.y||t.rotate!==L.rotate||t.flipX||t.flipY}function Ca(t){let{transform:e,containerWidth:n,iconWidth:a}=t;const r={transform:"translate(".concat(n/2," 256)")},s="translate(".concat(e.x*32,", ").concat(e.y*32,") "),o="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),i="rotate(".concat(e.rotate," 0 0)"),c={transform:"".concat(s," ").concat(o," ").concat(i)},f={transform:"translate(".concat(a/2*-1," -256)")};return{outer:r,inner:c,path:f}}function Oa(t){let{transform:e,width:n=_t,height:a=_t,startCentered:r=!1}=t,s="";return r&&Ge?s+="translate(".concat(e.x/R-n/2,"em, ").concat(e.y/R-a/2,"em) "):r?s+="translate(calc(-50% + ".concat(e.x/R,"em), calc(-50% + ").concat(e.y/R,"em)) "):s+="translate(".concat(e.x/R,"em, ").concat(e.y/R,"em) "),s+="scale(".concat(e.size/R*(e.flipX?-1:1),", ").concat(e.size/R*(e.flipY?-1:1),") "),s+="rotate(".concat(e.rotate,"deg) "),s}var Na=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`;function an(){const t=Ke,e=Qe,n=m.cssPrefix,a=m.replacementClass;let r=Na;if(n!==t||a!==e){const s=new RegExp("\\.".concat(t,"\\-"),"g"),o=new RegExp("\\--".concat(t,"\\-"),"g"),i=new RegExp("\\.".concat(e),"g");r=r.replace(s,".".concat(n,"-")).replace(o,"--".concat(n,"-")).replace(i,".".concat(a))}return r}let be=!1;function Pt(){m.autoAddCss&&!be&&(ka(an()),be=!0)}var La={mixout(){return{dom:{css:an,insertCss:Pt}}},hooks(){return{beforeDOMElementCreation(){Pt()},beforeI2svg(){Pt()}}}};const M=D||{};M[F]||(M[F]={});M[F].styles||(M[F].styles={});M[F].hooks||(M[F].hooks={});M[F].shims||(M[F].shims=[]);var I=M[F];const rn=[],sn=function(){S.removeEventListener("DOMContentLoaded",sn),ht=1,rn.map(t=>t())};let ht=!1;j&&(ht=(S.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(S.readyState),ht||S.addEventListener("DOMContentLoaded",sn));function Ia(t){j&&(ht?setTimeout(t,0):rn.push(t))}function ct(t){const{tag:e,attributes:n={},children:a=[]}=t;return typeof t=="string"?nn(t):"<".concat(e," ").concat(Ea(n),">").concat(a.map(ct).join(""),"</").concat(e,">")}function ye(t,e,n){if(t&&t[e]&&t[e][n])return{prefix:e,iconName:n,icon:t[e][n]}}var Et=function(e,n,a,r){var s=Object.keys(e),o=s.length,i=n,c,f,u;for(a===void 0?(c=1,u=e[s[0]]):(c=0,u=a);c<o;c++)f=s[c],u=i(u,e[f],f,e);return u};function _a(t){const e=[];let n=0;const a=t.length;for(;n<a;){const r=t.charCodeAt(n++);if(r>=55296&&r<=56319&&n<a){const s=t.charCodeAt(n++);(s&64512)==56320?e.push(((r&1023)<<10)+(s&1023)+65536):(e.push(r),n--)}else e.push(r)}return e}function Rt(t){const e=_a(t);return e.length===1?e[0].toString(16):null}function Ta(t,e){const n=t.length;let a=t.charCodeAt(e),r;return a>=55296&&a<=56319&&n>e+1&&(r=t.charCodeAt(e+1),r>=56320&&r<=57343)?(a-55296)*1024+r-56320+65536:a}function ve(t){return Object.keys(t).reduce((e,n)=>{const a=t[n];return!!a.icon?e[a.iconName]=a.icon:e[n]=a,e},{})}function zt(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const{skipHooks:a=!1}=n,r=ve(e);typeof I.hooks.addPack=="function"&&!a?I.hooks.addPack(t,ve(e)):I.styles[t]=l(l({},I.styles[t]||{}),r),t==="fas"&&zt("fa",e)}const{styles:it,shims:Fa}=I,on=Object.keys(Qt),Ma=on.reduce((t,e)=>(t[e]=Object.keys(Qt[e]),t),{});let te=null,ln={},cn={},fn={},un={},dn={};function ja(t){return~xa.indexOf(t)}function Ra(t,e){const n=e.split("-"),a=n[0],r=n.slice(1).join("-");return a===t&&r!==""&&!ja(r)?r:null}const mn=()=>{const t=a=>Et(it,(r,s,o)=>(r[o]=Et(s,a,{}),r),{});ln=t((a,r,s)=>(r[3]&&(a[r[3]]=s),r[2]&&r[2].filter(i=>typeof i=="number").forEach(i=>{a[i.toString(16)]=s}),a)),cn=t((a,r,s)=>(a[s]=s,r[2]&&r[2].filter(i=>typeof i=="string").forEach(i=>{a[i]=s}),a)),dn=t((a,r,s)=>{const o=r[2];return a[s]=s,o.forEach(i=>{a[i]=s}),a});const e="far"in it||m.autoFetchSvg,n=Et(Fa,(a,r)=>{const s=r[0];let o=r[1];const i=r[2];return o==="far"&&!e&&(o="fas"),typeof s=="string"&&(a.names[s]={prefix:o,iconName:i}),typeof s=="number"&&(a.unicodes[s.toString(16)]={prefix:o,iconName:i}),a},{names:{},unicodes:{}});fn=n.names,un=n.unicodes,te=xt(m.styleDefault,{family:m.familyDefault})};wa(t=>{te=xt(t.styleDefault,{family:m.familyDefault})});mn();function ee(t,e){return(ln[t]||{})[e]}function za(t,e){return(cn[t]||{})[e]}function $(t,e){return(dn[t]||{})[e]}function pn(t){return fn[t]||{prefix:null,iconName:null}}function Da(t){const e=un[t],n=ee("fas",t);return e||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function U(){return te}const hn=()=>({prefix:null,iconName:null,rest:[]});function Ua(t){let e=E;const n=on.reduce((a,r)=>(a[r]="".concat(m.cssPrefix,"-").concat(r),a),{});return qe.forEach(a=>{(t.includes(n[a])||t.some(r=>Ma[a].includes(r)))&&(e=a)}),e}function xt(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{family:n=E}=e,a=ha[n][t];if(n===yt&&!t)return"fad";const r=ge[n][t]||ge[n][a],s=t in I.styles?t:null;return r||s||null}function Ya(t){let e=[],n=null;return t.forEach(a=>{const r=Ra(m.cssPrefix,a);r?n=r:a&&e.push(a)}),{iconName:n,rest:e}}function xe(t){return t.sort().filter((e,n,a)=>a.indexOf(e)===n)}function At(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{skipLookups:n=!1}=e;let a=null;const r=It.concat(aa),s=xe(t.filter(d=>r.includes(d))),o=xe(t.filter(d=>!It.includes(d))),i=s.filter(d=>(a=d,!Ve.includes(d))),[c=null]=i,f=Ua(s),u=l(l({},Ya(o)),{},{prefix:xt(c,{family:f})});return l(l(l({},u),Ga({values:t,family:f,styles:it,config:m,canonical:u,givenPrefix:a})),Wa(n,a,u))}function Wa(t,e,n){let{prefix:a,iconName:r}=n;if(t||!a||!r)return{prefix:a,iconName:r};const s=e==="fa"?pn(r):{},o=$(a,r);return r=s.iconName||o||r,a=s.prefix||a,a==="far"&&!it.far&&it.fas&&!m.autoFetchSvg&&(a="fas"),{prefix:a,iconName:r}}const $a=qe.filter(t=>t!==E||t!==yt),Ba=Object.keys(Lt).filter(t=>t!==E).map(t=>Object.keys(Lt[t])).flat();function Ga(t){const{values:e,family:n,canonical:a,givenPrefix:r="",styles:s={},config:o={}}=t,i=n===yt,c=e.includes("fa-duotone")||e.includes("fad"),f=o.familyDefault==="duotone",u=a.prefix==="fad"||a.prefix==="fa-duotone";if(!i&&(c||f||u)&&(a.prefix="fad"),(e.includes("fa-brands")||e.includes("fab"))&&(a.prefix="fab"),!a.prefix&&$a.includes(n)&&(Object.keys(s).find(p=>Ba.includes(p))||o.autoFetchSvg)){const p=Xn.get(n).defaultShortPrefixId;a.prefix=p,a.iconName=$(a.prefix,a.iconName)||a.iconName}return(a.prefix==="fa"||r==="fa")&&(a.prefix=U()||"fas"),a}class Ha{constructor(){this.definitions={}}add(){for(var e=arguments.length,n=new Array(e),a=0;a<e;a++)n[a]=arguments[a];const r=n.reduce(this._pullDefinitions,{});Object.keys(r).forEach(s=>{this.definitions[s]=l(l({},this.definitions[s]||{}),r[s]),zt(s,r[s]);const o=Qt[E][s];o&&zt(o,r[s]),mn()})}reset(){this.definitions={}}_pullDefinitions(e,n){const a=n.prefix&&n.iconName&&n.icon?{0:n}:n;return Object.keys(a).map(r=>{const{prefix:s,iconName:o,icon:i}=a[r],c=i[2];e[s]||(e[s]={}),c.length>0&&c.forEach(f=>{typeof f=="string"&&(e[s][f]=i)}),e[s][o]=i}),e}}let Ae=[],q={};const X={},Va=Object.keys(X);function qa(t,e){let{mixoutsTo:n}=e;return Ae=t,q={},Object.keys(X).forEach(a=>{Va.indexOf(a)===-1&&delete X[a]}),Ae.forEach(a=>{const r=a.mixout?a.mixout():{};if(Object.keys(r).forEach(s=>{typeof r[s]=="function"&&(n[s]=r[s]),typeof r[s]=="object"&&Object.keys(r[s]).forEach(o=>{n[s]||(n[s]={}),n[s][o]=r[s][o]})}),a.hooks){const s=a.hooks();Object.keys(s).forEach(o=>{q[o]||(q[o]=[]),q[o].push(s[o])})}a.provides&&a.provides(X)}),n}function Dt(t,e){for(var n=arguments.length,a=new Array(n>2?n-2:0),r=2;r<n;r++)a[r-2]=arguments[r];return(q[t]||[]).forEach(o=>{e=o.apply(null,[e,...a])}),e}function G(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),a=1;a<e;a++)n[a-1]=arguments[a];(q[t]||[]).forEach(s=>{s.apply(null,n)})}function Y(){const t=arguments[0],e=Array.prototype.slice.call(arguments,1);return X[t]?X[t].apply(null,e):void 0}function Ut(t){t.prefix==="fa"&&(t.prefix="fas");let{iconName:e}=t;const n=t.prefix||U();if(e)return e=$(n,e)||e,ye(gn.definitions,n,e)||ye(I.styles,n,e)}const gn=new Ha,Xa=()=>{m.autoReplaceSvg=!1,m.observeMutations=!1,G("noAuto")},Ka={i2svg:function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return j?(G("beforeI2svg",t),Y("pseudoElements2svg",t),Y("i2svg",t)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:e}=t;m.autoReplaceSvg===!1&&(m.autoReplaceSvg=!0),m.observeMutations=!0,Ia(()=>{Ja({autoReplaceSvgRoot:e}),G("watch",t)})}},Qa={icon:t=>{if(t===null)return null;if(typeof t=="object"&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:$(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){const e=t[1].indexOf("fa-")===0?t[1].slice(3):t[1],n=xt(t[0]);return{prefix:n,iconName:$(n,e)||e}}if(typeof t=="string"&&(t.indexOf("".concat(m.cssPrefix,"-"))>-1||t.match(ga))){const e=At(t.split(" "),{skipLookups:!0});return{prefix:e.prefix||U(),iconName:$(e.prefix,e.iconName)||e.iconName}}if(typeof t=="string"){const e=U();return{prefix:e,iconName:$(e,t)||t}}}},O={noAuto:Xa,config:m,dom:Ka,parse:Qa,library:gn,findIconDefinition:Ut,toHtml:ct},Ja=function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:e=S}=t;(Object.keys(I.styles).length>0||m.autoFetchSvg)&&j&&m.autoReplaceSvg&&O.dom.i2svg({node:e})};function St(t,e){return Object.defineProperty(t,"abstract",{get:e}),Object.defineProperty(t,"html",{get:function(){return t.abstract.map(n=>ct(n))}}),Object.defineProperty(t,"node",{get:function(){if(!j)return;const n=S.createElement("div");return n.innerHTML=t.html,n.children}}),t}function Za(t){let{children:e,main:n,mask:a,attributes:r,styles:s,transform:o}=t;if(Zt(o)&&n.found&&!a.found){const{width:i,height:c}=n,f={x:i/c/2,y:.5};r.style=vt(l(l({},s),{},{"transform-origin":"".concat(f.x+o.x/16,"em ").concat(f.y+o.y/16,"em")}))}return[{tag:"svg",attributes:r,children:e}]}function tr(t){let{prefix:e,iconName:n,children:a,attributes:r,symbol:s}=t;const o=s===!0?"".concat(e,"-").concat(m.cssPrefix,"-").concat(n):s;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:l(l({},r),{},{id:o}),children:a}]}]}function ne(t){const{icons:{main:e,mask:n},prefix:a,iconName:r,transform:s,symbol:o,title:i,maskId:c,titleId:f,extra:u,watchable:d=!1}=t,{width:p,height:g}=n.found?n:e,P=ta.includes(a),x=[m.replacementClass,r?"".concat(m.cssPrefix,"-").concat(r):""].filter(y=>u.classes.indexOf(y)===-1).filter(y=>y!==""||!!y).concat(u.classes).join(" ");let b={children:[],attributes:l(l({},u.attributes),{},{"data-prefix":a,"data-icon":r,class:x,role:u.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(p," ").concat(g)})};const A=P&&!~u.classes.indexOf("fa-fw")?{width:"".concat(p/g*16*.0625,"em")}:{};d&&(b.attributes[B]=""),i&&(b.children.push({tag:"title",attributes:{id:b.attributes["aria-labelledby"]||"title-".concat(f||ot())},children:[i]}),delete b.attributes.title);const w=l(l({},b),{},{prefix:a,iconName:r,main:e,mask:n,maskId:c,transform:s,symbol:o,styles:l(l({},A),u.styles)}),{children:k,attributes:N}=n.found&&e.found?Y("generateAbstractMask",w)||{children:[],attributes:{}}:Y("generateAbstractIcon",w)||{children:[],attributes:{}};return w.children=k,w.attributes=N,o?tr(w):Za(w)}function Se(t){const{content:e,width:n,height:a,transform:r,title:s,extra:o,watchable:i=!1}=t,c=l(l(l({},o.attributes),s?{title:s}:{}),{},{class:o.classes.join(" ")});i&&(c[B]="");const f=l({},o.styles);Zt(r)&&(f.transform=Oa({transform:r,startCentered:!0,width:n,height:a}),f["-webkit-transform"]=f.transform);const u=vt(f);u.length>0&&(c.style=u);const d=[];return d.push({tag:"span",attributes:c,children:[e]}),s&&d.push({tag:"span",attributes:{class:"sr-only"},children:[s]}),d}function er(t){const{content:e,title:n,extra:a}=t,r=l(l(l({},a.attributes),n?{title:n}:{}),{},{class:a.classes.join(" ")}),s=vt(a.styles);s.length>0&&(r.style=s);const o=[];return o.push({tag:"span",attributes:r,children:[e]}),n&&o.push({tag:"span",attributes:{class:"sr-only"},children:[n]}),o}const{styles:Ct}=I;function Yt(t){const e=t[0],n=t[1],[a]=t.slice(4);let r=null;return Array.isArray(a)?r={tag:"g",attributes:{class:"".concat(m.cssPrefix,"-").concat(kt.GROUP)},children:[{tag:"path",attributes:{class:"".concat(m.cssPrefix,"-").concat(kt.SECONDARY),fill:"currentColor",d:a[0]}},{tag:"path",attributes:{class:"".concat(m.cssPrefix,"-").concat(kt.PRIMARY),fill:"currentColor",d:a[1]}}]}:r={tag:"path",attributes:{fill:"currentColor",d:a}},{found:!0,width:e,height:n,icon:r}}const nr={found:!1,width:512,height:512};function ar(t,e){!Je&&!m.showMissingIcons&&t&&console.error('Icon with name "'.concat(t,'" and prefix "').concat(e,'" is missing.'))}function Wt(t,e){let n=e;return e==="fa"&&m.styleDefault!==null&&(e=U()),new Promise((a,r)=>{if(n==="fa"){const s=pn(t)||{};t=s.iconName||t,e=s.prefix||e}if(t&&e&&Ct[e]&&Ct[e][t]){const s=Ct[e][t];return a(Yt(s))}ar(t,e),a(l(l({},nr),{},{icon:m.showMissingIcons&&t?Y("missingIconAbstract")||{}:{}}))})}const we=()=>{},$t=m.measurePerformance&&ut&&ut.mark&&ut.measure?ut:{mark:we,measure:we},et='FA "6.7.2"',rr=t=>($t.mark("".concat(et," ").concat(t," begins")),()=>bn(t)),bn=t=>{$t.mark("".concat(et," ").concat(t," ends")),$t.measure("".concat(et," ").concat(t),"".concat(et," ").concat(t," begins"),"".concat(et," ").concat(t," ends"))};var ae={begin:rr,end:bn};const mt=()=>{};function ke(t){return typeof(t.getAttribute?t.getAttribute(B):null)=="string"}function sr(t){const e=t.getAttribute?t.getAttribute(Xt):null,n=t.getAttribute?t.getAttribute(Kt):null;return e&&n}function or(t){return t&&t.classList&&t.classList.contains&&t.classList.contains(m.replacementClass)}function ir(){return m.autoReplaceSvg===!0?pt.replace:pt[m.autoReplaceSvg]||pt.replace}function lr(t){return S.createElementNS("http://www.w3.org/2000/svg",t)}function cr(t){return S.createElement(t)}function yn(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{ceFn:n=t.tag==="svg"?lr:cr}=e;if(typeof t=="string")return S.createTextNode(t);const a=n(t.tag);return Object.keys(t.attributes||[]).forEach(function(s){a.setAttribute(s,t.attributes[s])}),(t.children||[]).forEach(function(s){a.appendChild(yn(s,{ceFn:n}))}),a}function fr(t){let e=" ".concat(t.outerHTML," ");return e="".concat(e,"Font Awesome fontawesome.com "),e}const pt={replace:function(t){const e=t[0];if(e.parentNode)if(t[1].forEach(n=>{e.parentNode.insertBefore(yn(n),e)}),e.getAttribute(B)===null&&m.keepOriginalSource){let n=S.createComment(fr(e));e.parentNode.replaceChild(n,e)}else e.remove()},nest:function(t){const e=t[0],n=t[1];if(~Jt(e).indexOf(m.replacementClass))return pt.replace(t);const a=new RegExp("".concat(m.cssPrefix,"-.*"));if(delete n[0].attributes.id,n[0].attributes.class){const s=n[0].attributes.class.split(" ").reduce((o,i)=>(i===m.replacementClass||i.match(a)?o.toSvg.push(i):o.toNode.push(i),o),{toNode:[],toSvg:[]});n[0].attributes.class=s.toSvg.join(" "),s.toNode.length===0?e.removeAttribute("class"):e.setAttribute("class",s.toNode.join(" "))}const r=n.map(s=>ct(s)).join(`
`);e.setAttribute(B,""),e.innerHTML=r}};function Pe(t){t()}function vn(t,e){const n=typeof e=="function"?e:mt;if(t.length===0)n();else{let a=Pe;m.mutateApproach===ma&&(a=D.requestAnimationFrame||Pe),a(()=>{const r=ir(),s=ae.begin("mutate");t.map(r),s(),n()})}}let re=!1;function xn(){re=!0}function Bt(){re=!1}let gt=null;function Ee(t){if(!de||!m.observeMutations)return;const{treeCallback:e=mt,nodeCallback:n=mt,pseudoElementsCallback:a=mt,observeMutationsRoot:r=S}=t;gt=new de(s=>{if(re)return;const o=U();J(s).forEach(i=>{if(i.type==="childList"&&i.addedNodes.length>0&&!ke(i.addedNodes[0])&&(m.searchPseudoElements&&a(i.target),e(i.target)),i.type==="attributes"&&i.target.parentNode&&m.searchPseudoElements&&a(i.target.parentNode),i.type==="attributes"&&ke(i.target)&&~va.indexOf(i.attributeName))if(i.attributeName==="class"&&sr(i.target)){const{prefix:c,iconName:f}=At(Jt(i.target));i.target.setAttribute(Xt,c||o),f&&i.target.setAttribute(Kt,f)}else or(i.target)&&n(i.target)})}),j&&gt.observe(r,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function ur(){gt&&gt.disconnect()}function dr(t){const e=t.getAttribute("style");let n=[];return e&&(n=e.split(";").reduce((a,r)=>{const s=r.split(":"),o=s[0],i=s.slice(1);return o&&i.length>0&&(a[o]=i.join(":").trim()),a},{})),n}function mr(t){const e=t.getAttribute("data-prefix"),n=t.getAttribute("data-icon"),a=t.innerText!==void 0?t.innerText.trim():"";let r=At(Jt(t));return r.prefix||(r.prefix=U()),e&&n&&(r.prefix=e,r.iconName=n),r.iconName&&r.prefix||(r.prefix&&a.length>0&&(r.iconName=za(r.prefix,t.innerText)||ee(r.prefix,Rt(t.innerText))),!r.iconName&&m.autoFetchSvg&&t.firstChild&&t.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=t.firstChild.data)),r}function pr(t){const e=J(t.attributes).reduce((r,s)=>(r.name!=="class"&&r.name!=="style"&&(r[s.name]=s.value),r),{}),n=t.getAttribute("title"),a=t.getAttribute("data-fa-title-id");return m.autoA11y&&(n?e["aria-labelledby"]="".concat(m.replacementClass,"-title-").concat(a||ot()):(e["aria-hidden"]="true",e.focusable="false")),e}function hr(){return{iconName:null,title:null,titleId:null,prefix:null,transform:L,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function Ce(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0};const{iconName:n,prefix:a,rest:r}=mr(t),s=pr(t),o=Dt("parseNodeAttributes",{},t);let i=e.styleParser?dr(t):[];return l({iconName:n,title:t.getAttribute("title"),titleId:t.getAttribute("data-fa-title-id"),prefix:a,transform:L,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:r,styles:i,attributes:s}},o)}const{styles:gr}=I;function An(t){const e=m.autoReplaceSvg==="nest"?Ce(t,{styleParser:!1}):Ce(t);return~e.extra.classes.indexOf(tn)?Y("generateLayersText",t,e):Y("generateSvgReplacementMutation",t,e)}function br(){return[...Qn,...It]}function Oe(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!j)return Promise.resolve();const n=S.documentElement.classList,a=u=>n.add("".concat(he,"-").concat(u)),r=u=>n.remove("".concat(he,"-").concat(u)),s=m.autoFetchSvg?br():Ve.concat(Object.keys(gr));s.includes("fa")||s.push("fa");const o=[".".concat(tn,":not([").concat(B,"])")].concat(s.map(u=>".".concat(u,":not([").concat(B,"])"))).join(", ");if(o.length===0)return Promise.resolve();let i=[];try{i=J(t.querySelectorAll(o))}catch{}if(i.length>0)a("pending"),r("complete");else return Promise.resolve();const c=ae.begin("onTree"),f=i.reduce((u,d)=>{try{const p=An(d);p&&u.push(p)}catch(p){Je||p.name==="MissingIcon"&&console.error(p)}return u},[]);return new Promise((u,d)=>{Promise.all(f).then(p=>{vn(p,()=>{a("active"),a("complete"),r("pending"),typeof e=="function"&&e(),c(),u()})}).catch(p=>{c(),d(p)})})}function yr(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;An(t).then(n=>{n&&vn([n],e)})}function vr(t){return function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const a=(e||{}).icon?e:Ut(e||{});let{mask:r}=n;return r&&(r=(r||{}).icon?r:Ut(r||{})),t(a,l(l({},n),{},{mask:r}))}}const xr=function(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=L,symbol:a=!1,mask:r=null,maskId:s=null,title:o=null,titleId:i=null,classes:c=[],attributes:f={},styles:u={}}=e;if(!t)return;const{prefix:d,iconName:p,icon:g}=t;return St(l({type:"icon"},t),()=>(G("beforeDOMElementCreation",{iconDefinition:t,params:e}),m.autoA11y&&(o?f["aria-labelledby"]="".concat(m.replacementClass,"-title-").concat(i||ot()):(f["aria-hidden"]="true",f.focusable="false")),ne({icons:{main:Yt(g),mask:r?Yt(r.icon):{found:!1,width:null,height:null,icon:{}}},prefix:d,iconName:p,transform:l(l({},L),n),symbol:a,title:o,maskId:s,titleId:i,extra:{attributes:f,styles:u,classes:c}})))};var Ar={mixout(){return{icon:vr(xr)}},hooks(){return{mutationObserverCallbacks(t){return t.treeCallback=Oe,t.nodeCallback=yr,t}}},provides(t){t.i2svg=function(e){const{node:n=S,callback:a=()=>{}}=e;return Oe(n,a)},t.generateSvgReplacementMutation=function(e,n){const{iconName:a,title:r,titleId:s,prefix:o,transform:i,symbol:c,mask:f,maskId:u,extra:d}=n;return new Promise((p,g)=>{Promise.all([Wt(a,o),f.iconName?Wt(f.iconName,f.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(P=>{let[x,b]=P;p([e,ne({icons:{main:x,mask:b},prefix:o,iconName:a,transform:i,symbol:c,maskId:u,title:r,titleId:s,extra:d,watchable:!0})])}).catch(g)})},t.generateAbstractIcon=function(e){let{children:n,attributes:a,main:r,transform:s,styles:o}=e;const i=vt(o);i.length>0&&(a.style=i);let c;return Zt(s)&&(c=Y("generateAbstractTransformGrouping",{main:r,transform:s,containerWidth:r.width,iconWidth:r.width})),n.push(c||r.icon),{children:n,attributes:a}}}},Sr={mixout(){return{layer(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{classes:n=[]}=e;return St({type:"layer"},()=>{G("beforeDOMElementCreation",{assembler:t,params:e});let a=[];return t(r=>{Array.isArray(r)?r.map(s=>{a=a.concat(s.abstract)}):a=a.concat(r.abstract)}),[{tag:"span",attributes:{class:["".concat(m.cssPrefix,"-layers"),...n].join(" ")},children:a}]})}}}},wr={mixout(){return{counter(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{title:n=null,classes:a=[],attributes:r={},styles:s={}}=e;return St({type:"counter",content:t},()=>(G("beforeDOMElementCreation",{content:t,params:e}),er({content:t.toString(),title:n,extra:{attributes:r,styles:s,classes:["".concat(m.cssPrefix,"-layers-counter"),...a]}})))}}}},kr={mixout(){return{text(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=L,title:a=null,classes:r=[],attributes:s={},styles:o={}}=e;return St({type:"text",content:t},()=>(G("beforeDOMElementCreation",{content:t,params:e}),Se({content:t,transform:l(l({},L),n),title:a,extra:{attributes:s,styles:o,classes:["".concat(m.cssPrefix,"-layers-text"),...r]}})))}}},provides(t){t.generateLayersText=function(e,n){const{title:a,transform:r,extra:s}=n;let o=null,i=null;if(Ge){const c=parseInt(getComputedStyle(e).fontSize,10),f=e.getBoundingClientRect();o=f.width/c,i=f.height/c}return m.autoA11y&&!a&&(s.attributes["aria-hidden"]="true"),Promise.resolve([e,Se({content:e.innerHTML,width:o,height:i,transform:r,title:a,extra:s,watchable:!0})])}}};const Pr=new RegExp('"',"ug"),Ne=[1105920,1112319],Le=l(l(l(l({},{FontAwesome:{normal:"fas",400:"fas"}}),qn),ua),ra),Gt=Object.keys(Le).reduce((t,e)=>(t[e.toLowerCase()]=Le[e],t),{}),Er=Object.keys(Gt).reduce((t,e)=>{const n=Gt[e];return t[e]=n[900]||[...Object.entries(n)][0][1],t},{});function Cr(t){const e=t.replace(Pr,""),n=Ta(e,0),a=n>=Ne[0]&&n<=Ne[1],r=e.length===2?e[0]===e[1]:!1;return{value:Rt(r?e[0]:e),isSecondary:a||r}}function Or(t,e){const n=t.replace(/^['"]|['"]$/g,"").toLowerCase(),a=parseInt(e),r=isNaN(a)?"normal":a;return(Gt[n]||{})[r]||Er[n]}function Ie(t,e){const n="".concat(da).concat(e.replace(":","-"));return new Promise((a,r)=>{if(t.getAttribute(n)!==null)return a();const o=J(t.children).filter(p=>p.getAttribute(Tt)===e)[0],i=D.getComputedStyle(t,e),c=i.getPropertyValue("font-family"),f=c.match(ba),u=i.getPropertyValue("font-weight"),d=i.getPropertyValue("content");if(o&&!f)return t.removeChild(o),a();if(f&&d!=="none"&&d!==""){const p=i.getPropertyValue("content");let g=Or(c,u);const{value:P,isSecondary:x}=Cr(p),b=f[0].startsWith("FontAwesome");let A=ee(g,P),w=A;if(b){const k=Da(P);k.iconName&&k.prefix&&(A=k.iconName,g=k.prefix)}if(A&&!x&&(!o||o.getAttribute(Xt)!==g||o.getAttribute(Kt)!==w)){t.setAttribute(n,w),o&&t.removeChild(o);const k=hr(),{extra:N}=k;N.attributes[Tt]=e,Wt(A,g).then(y=>{const Z=ne(l(l({},k),{},{icons:{main:y,mask:hn()},prefix:g,iconName:w,extra:N,watchable:!0})),tt=S.createElementNS("http://www.w3.org/2000/svg","svg");e==="::before"?t.insertBefore(tt,t.firstChild):t.appendChild(tt),tt.outerHTML=Z.map(wt=>ct(wt)).join(`
`),t.removeAttribute(n),a()}).catch(r)}else a()}else a()})}function Nr(t){return Promise.all([Ie(t,"::before"),Ie(t,"::after")])}function Lr(t){return t.parentNode!==document.head&&!~pa.indexOf(t.tagName.toUpperCase())&&!t.getAttribute(Tt)&&(!t.parentNode||t.parentNode.tagName!=="svg")}function _e(t){if(j)return new Promise((e,n)=>{const a=J(t.querySelectorAll("*")).filter(Lr).map(Nr),r=ae.begin("searchPseudoElements");xn(),Promise.all(a).then(()=>{r(),Bt(),e()}).catch(()=>{r(),Bt(),n()})})}var Ir={hooks(){return{mutationObserverCallbacks(t){return t.pseudoElementsCallback=_e,t}}},provides(t){t.pseudoElements2svg=function(e){const{node:n=S}=e;m.searchPseudoElements&&_e(n)}}};let Te=!1;var _r={mixout(){return{dom:{unwatch(){xn(),Te=!0}}}},hooks(){return{bootstrap(){Ee(Dt("mutationObserverCallbacks",{}))},noAuto(){ur()},watch(t){const{observeMutationsRoot:e}=t;Te?Bt():Ee(Dt("mutationObserverCallbacks",{observeMutationsRoot:e}))}}}};const Fe=t=>{let e={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return t.toLowerCase().split(" ").reduce((n,a)=>{const r=a.toLowerCase().split("-"),s=r[0];let o=r.slice(1).join("-");if(s&&o==="h")return n.flipX=!0,n;if(s&&o==="v")return n.flipY=!0,n;if(o=parseFloat(o),isNaN(o))return n;switch(s){case"grow":n.size=n.size+o;break;case"shrink":n.size=n.size-o;break;case"left":n.x=n.x-o;break;case"right":n.x=n.x+o;break;case"up":n.y=n.y-o;break;case"down":n.y=n.y+o;break;case"rotate":n.rotate=n.rotate+o;break}return n},e)};var Tr={mixout(){return{parse:{transform:t=>Fe(t)}}},hooks(){return{parseNodeAttributes(t,e){const n=e.getAttribute("data-fa-transform");return n&&(t.transform=Fe(n)),t}}},provides(t){t.generateAbstractTransformGrouping=function(e){let{main:n,transform:a,containerWidth:r,iconWidth:s}=e;const o={transform:"translate(".concat(r/2," 256)")},i="translate(".concat(a.x*32,", ").concat(a.y*32,") "),c="scale(".concat(a.size/16*(a.flipX?-1:1),", ").concat(a.size/16*(a.flipY?-1:1),") "),f="rotate(".concat(a.rotate," 0 0)"),u={transform:"".concat(i," ").concat(c," ").concat(f)},d={transform:"translate(".concat(s/2*-1," -256)")},p={outer:o,inner:u,path:d};return{tag:"g",attributes:l({},p.outer),children:[{tag:"g",attributes:l({},p.inner),children:[{tag:n.icon.tag,children:n.icon.children,attributes:l(l({},n.icon.attributes),p.path)}]}]}}}};const Ot={x:0,y:0,width:"100%",height:"100%"};function Me(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return t.attributes&&(t.attributes.fill||e)&&(t.attributes.fill="black"),t}function Fr(t){return t.tag==="g"?t.children:[t]}var Mr={hooks(){return{parseNodeAttributes(t,e){const n=e.getAttribute("data-fa-mask"),a=n?At(n.split(" ").map(r=>r.trim())):hn();return a.prefix||(a.prefix=U()),t.mask=a,t.maskId=e.getAttribute("data-fa-mask-id"),t}}},provides(t){t.generateAbstractMask=function(e){let{children:n,attributes:a,main:r,mask:s,maskId:o,transform:i}=e;const{width:c,icon:f}=r,{width:u,icon:d}=s,p=Ca({transform:i,containerWidth:u,iconWidth:c}),g={tag:"rect",attributes:l(l({},Ot),{},{fill:"white"})},P=f.children?{children:f.children.map(Me)}:{},x={tag:"g",attributes:l({},p.inner),children:[Me(l({tag:f.tag,attributes:l(l({},f.attributes),p.path)},P))]},b={tag:"g",attributes:l({},p.outer),children:[x]},A="mask-".concat(o||ot()),w="clip-".concat(o||ot()),k={tag:"mask",attributes:l(l({},Ot),{},{id:A,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[g,b]},N={tag:"defs",children:[{tag:"clipPath",attributes:{id:w},children:Fr(d)},k]};return n.push(N,{tag:"rect",attributes:l({fill:"currentColor","clip-path":"url(#".concat(w,")"),mask:"url(#".concat(A,")")},Ot)}),{children:n,attributes:a}}}},jr={provides(t){let e=!1;D.matchMedia&&(e=D.matchMedia("(prefers-reduced-motion: reduce)").matches),t.missingIconAbstract=function(){const n=[],a={fill:"currentColor"},r={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};n.push({tag:"path",attributes:l(l({},a),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});const s=l(l({},r),{},{attributeName:"opacity"}),o={tag:"circle",attributes:l(l({},a),{},{cx:"256",cy:"364",r:"28"}),children:[]};return e||o.children.push({tag:"animate",attributes:l(l({},r),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:l(l({},s),{},{values:"1;0;1;1;0;1;"})}),n.push(o),n.push({tag:"path",attributes:l(l({},a),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:e?[]:[{tag:"animate",attributes:l(l({},s),{},{values:"1;0;0;0;0;1;"})}]}),e||n.push({tag:"path",attributes:l(l({},a),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:l(l({},s),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:n}}}},Rr={hooks(){return{parseNodeAttributes(t,e){const n=e.getAttribute("data-fa-symbol"),a=n===null?!1:n===""?!0:n;return t.symbol=a,t}}}},zr=[La,Ar,Sr,wr,kr,Ir,_r,Tr,Mr,jr,Rr];qa(zr,{mixoutsTo:O});O.noAuto;const Q=O.config;O.library;O.dom;const Sn=O.parse;O.findIconDefinition;O.toHtml;const Dr=O.icon;O.layer;O.text;O.counter;function Ur(t){return t=t-0,t===t}function wn(t){return Ur(t)?t:(t=t.replace(/[_-]+(.)?/g,(e,n)=>n?n.toUpperCase():""),t.charAt(0).toLowerCase()+t.slice(1))}var Yr=(t,e)=>Vt.createElement("stop",{key:`${e}-${t.offset}`,offset:t.offset,stopColor:t.color,...t.opacity!==void 0&&{stopOpacity:t.opacity}});function Wr(t){return t.charAt(0).toUpperCase()+t.slice(1)}var V=new Map,$r=1e3;function Br(t){if(V.has(t))return V.get(t);const e={};let n=0;const a=t.length;for(;n<a;){const r=t.indexOf(";",n),s=r===-1?a:r,o=t.slice(n,s).trim();if(o){const i=o.indexOf(":");if(i>0){const c=o.slice(0,i).trim(),f=o.slice(i+1).trim();if(c&&f){const u=wn(c);e[u.startsWith("webkit")?Wr(u):u]=f}}}n=s+1}if(V.size===$r){const r=V.keys().next().value;r&&V.delete(r)}return V.set(t,e),e}function kn(t,e,n={}){if(typeof e=="string")return e;const a=(e.children||[]).map(d=>{let p=d;return("fill"in n||n.gradientFill)&&d.tag==="path"&&"fill"in d.attributes&&(p={...d,attributes:{...d.attributes,fill:void 0}}),kn(t,p)}),r=e.attributes||{},s={};for(const[d,p]of Object.entries(r))switch(!0){case d==="class":{s.className=p;break}case d==="style":{s.style=Br(String(p));break}case d.startsWith("aria-"):case d.startsWith("data-"):{s[d.toLowerCase()]=p;break}default:s[wn(d)]=p}const{style:o,role:i,"aria-label":c,gradientFill:f,...u}=n;if(o&&(s.style=s.style?{...s.style,...o}:o),i&&(s.role=i),c&&(s["aria-label"]=c,s["aria-hidden"]="false"),f){s.fill=`url(#${f.id})`;const{type:d,stops:p=[],...g}=f;a.unshift(t(d==="linear"?"linearGradient":"radialGradient",{...g,id:f.id},p.map(Yr)))}return t(e.tag,{...s,...u},...a)}var Gr=kn.bind(null,Vt.createElement),je=(t,e)=>{const n=v.useId();return t||(e?n:void 0)},Hr=class{constructor(t="react-fontawesome"){this.enabled=!1;let e=!1;try{e=typeof process<"u"&&!1}catch{}this.scope=t,this.enabled=e}log(...t){this.enabled&&console.log(`[${this.scope}]`,...t)}warn(...t){this.enabled&&console.warn(`[${this.scope}]`,...t)}error(...t){this.enabled&&console.error(`[${this.scope}]`,...t)}},Vr="searchPseudoElementsFullScan"in Q&&typeof Q.searchPseudoElementsFullScan=="boolean"?"7.0.0":"6.0.0",qr=Number.parseInt(Vr)>=7,Xr=()=>qr,st="fa",_={beat:"fa-beat",fade:"fa-fade",beatFade:"fa-beat-fade",bounce:"fa-bounce",shake:"fa-shake",spin:"fa-spin",spinPulse:"fa-spin-pulse",spinReverse:"fa-spin-reverse",pulse:"fa-pulse"},Kr={left:"fa-pull-left",right:"fa-pull-right"},Qr={90:"fa-rotate-90",180:"fa-rotate-180",270:"fa-rotate-270"},Jr={"2xs":"fa-2xs",xs:"fa-xs",sm:"fa-sm",lg:"fa-lg",xl:"fa-xl","2xl":"fa-2xl","1x":"fa-1x","2x":"fa-2x","3x":"fa-3x","4x":"fa-4x","5x":"fa-5x","6x":"fa-6x","7x":"fa-7x","8x":"fa-8x","9x":"fa-9x","10x":"fa-10x"},T={border:"fa-border",fixedWidth:"fa-fw",flip:"fa-flip",flipHorizontal:"fa-flip-horizontal",flipVertical:"fa-flip-vertical",inverse:"fa-inverse",rotateBy:"fa-rotate-by",swapOpacity:"fa-swap-opacity",widthAuto:"fa-width-auto"};function Zr(t){const e=Q.cssPrefix||Q.familyPrefix||st;return e===st?t:t.replace(new RegExp(String.raw`(?<=^|\s)${st}-`,"g"),`${e}-`)}function ts(t){const{beat:e,fade:n,beatFade:a,bounce:r,shake:s,spin:o,spinPulse:i,spinReverse:c,pulse:f,fixedWidth:u,inverse:d,border:p,flip:g,size:P,rotation:x,pull:b,swapOpacity:A,rotateBy:w,widthAuto:k,className:N}=t,y=[];return N&&y.push(...N.split(" ")),e&&y.push(_.beat),n&&y.push(_.fade),a&&y.push(_.beatFade),r&&y.push(_.bounce),s&&y.push(_.shake),o&&y.push(_.spin),c&&y.push(_.spinReverse),i&&y.push(_.spinPulse),f&&y.push(_.pulse),u&&y.push(T.fixedWidth),d&&y.push(T.inverse),p&&y.push(T.border),g===!0&&y.push(T.flip),(g==="horizontal"||g==="both")&&y.push(T.flipHorizontal),(g==="vertical"||g==="both")&&y.push(T.flipVertical),P!=null&&y.push(Jr[P]),x!=null&&x!==0&&y.push(Qr[x]),b!=null&&y.push(Kr[b]),A&&y.push(T.swapOpacity),Xr()?(w&&y.push(T.rotateBy),k&&y.push(T.widthAuto),(Q.cssPrefix||Q.familyPrefix||st)===st?y:y.map(Zr)):y}var es=t=>typeof t=="object"&&"icon"in t&&!!t.icon;function Re(t){if(t)return es(t)?t:Sn.icon(t)}function ns(t){return Object.keys(t)}var ze=new Hr("FontAwesomeIcon"),Pn={border:!1,className:"",mask:void 0,maskId:void 0,fixedWidth:!1,inverse:!1,flip:!1,icon:void 0,listItem:!1,pull:void 0,pulse:!1,rotation:void 0,rotateBy:!1,size:void 0,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:void 0,transform:void 0,swapOpacity:!1,widthAuto:!1},as=new Set(Object.keys(Pn)),z=Vt.forwardRef((t,e)=>{const n={...Pn,...t},{icon:a,mask:r,symbol:s,title:o,titleId:i,maskId:c,transform:f}=n,u=je(c,!!r),d=je(i,!!o),p=Re(a);if(!p)return ze.error("Icon lookup is undefined",a),null;const g=ts(n),P=typeof f=="string"?Sn.transform(f):f,x=Re(r),b=Dr(p,{...g.length>0&&{classes:g},...P&&{transform:P},...x&&{mask:x},symbol:s,title:o,titleId:d,maskId:u});if(!b)return ze.error("Could not find icon",p),null;const{abstract:A}=b,w={ref:e};for(const k of ns(n))as.has(k)||(w[k]=n[k]);return Gr(A[0],w)});z.displayName="FontAwesomeIcon";/*!
 * Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2024 Fonticons, Inc.
 */const rs={prefix:"fas",iconName:"bars",icon:[448,512,["navicon"],"f0c9","M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"]},ss={prefix:"fas",iconName:"pause",icon:[320,512,[9208],"f04c","M48 64C21.5 64 0 85.5 0 112L0 400c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48L48 64zm192 0c-26.5 0-48 21.5-48 48l0 288c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-288c0-26.5-21.5-48-48-48l-32 0z"]},os={prefix:"fas",iconName:"arrow-right",icon:[448,512,[8594],"f061","M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"]},Ts={prefix:"fas",iconName:"trash",icon:[448,512,[],"f1f8","M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"]},is={prefix:"fas",iconName:"play",icon:[384,512,[9654],"f04b","M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80L0 432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"]},ls={prefix:"fas",iconName:"magnifying-glass",icon:[512,512,[128269,"search"],"f002","M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"]},cs=ls,fs={prefix:"fas",iconName:"xmark",icon:[384,512,[128473,10005,10006,10060,215,"close","multiply","remove","times"],"f00d","M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"]},En=fs,Fs={prefix:"fas",iconName:"book",icon:[448,512,[128212],"f02d","M96 0C43 0 0 43 0 96L0 416c0 53 43 96 96 96l288 0 32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-64c17.7 0 32-14.3 32-32l0-320c0-17.7-14.3-32-32-32L384 0 96 0zm0 384l256 0 0 64L96 448c-17.7 0-32-14.3-32-32s14.3-32 32-32zm32-240c0-8.8 7.2-16 16-16l192 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-192 0c-8.8 0-16-7.2-16-16zm16 48l192 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-192 0c-8.8 0-16-7.2-16-16s7.2-16 16-16z"]},Ht={prefix:"fas",iconName:"check",icon:[448,512,[10003,10004],"f00c","M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"]},us={prefix:"fas",iconName:"circle-xmark",icon:[512,512,[61532,"times-circle","xmark-circle"],"f057","M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"]},Ms=us;function ds({subjects:t,activeId:e,onSelect:n}){const a=v.useRef(null);return v.useEffect(()=>{a.current&&(a.current.scrollLeft=0)},[e]),h.jsx("div",{className:"header",children:h.jsx("div",{className:"tabs-container",ref:a,children:t.map(r=>h.jsx("div",{className:`tab${r.id===e?" active":""}`,onClick:()=>n(r.id),children:r.name},r.id))})})}const ms=["A","B","C","D"];function ps({label:t,text:e,isSelected:n,isCorrectAnswer:a,isRevealCorrect:r,disabled:s,onClick:o}){let i="option-btn";return s&&(i+=" disabled"),n&&a?i+=" correct":n&&!a?i+=" wrong":!n&&r&&s&&(i+=" reveal-correct"),h.jsxs("button",{className:i,onClick:o,disabled:s,children:[h.jsx("span",{className:"option-label",children:n?h.jsx(z,{icon:a?Ht:En,size:"xs"}):ms[t]}),h.jsx("span",{className:"option-text",children:e})]})}function hs(t){const e=`https://www.google.com/search?q=${encodeURIComponent(t)}`;window.open(e,"_blank","noopener")}function gs({currentQ:t,totalQuestions:e,currentData:n,answered:a,onAnswer:r,onNext:s}){const o=v.useRef(null),[i,c]=v.useState(null),[f,u]=v.useState(!1),d=(b,A)=>{o.current&&clearTimeout(o.current),o.current=setTimeout(()=>{c(null),A()},b)};v.useEffect(()=>{u(!1),c(null),o.current&&clearTimeout(o.current)},[t]),v.useEffect(()=>{if(!(!a||f))return c(null),o.current&&clearTimeout(o.current),a.isCorrect?d(1e3,s):(c(5),d(5e3,s)),()=>{o.current&&clearTimeout(o.current)}},[a,f,s]),v.useEffect(()=>{if(i===null||i<=0||f)return;const b=setInterval(()=>{c(A=>A===null||A<=1?0:A-1)},1e3);return()=>clearInterval(b)},[i,f]);function p(){u(!0),o.current&&clearTimeout(o.current),c(null)}function g(){u(!1)}function P(){o.current&&clearTimeout(o.current),c(null),s()}if(!n)return h.jsxs("div",{className:"empty-state",children:[h.jsx("div",{className:"icon",children:h.jsx(z,{icon:Ht})}),h.jsx("h2",{children:"All questions completed!"}),h.jsx("p",{children:"Great job! You have answered all questions for this subject."})]});const x=n[6];return h.jsxs("div",{className:"quiz-card",children:[h.jsx("div",{className:"quiz-header",children:h.jsxs("span",{children:["Question ",t," / ",e]})}),h.jsxs("div",{className:"quiz-question",onClick:()=>hs(n[1]),title:"Search on Google",children:[n[1],h.jsx(z,{icon:cs,className:"search-icon"})]}),h.jsx("div",{className:"options-grid",children:[0,1,2,3].map(b=>h.jsx(ps,{label:b,text:n[2+b],isSelected:(a==null?void 0:a.selectedIndex)===b,isCorrectAnswer:a?n[2+b]===x:!1,isRevealCorrect:a&&n[2+b]===x&&a.selectedIndex!==b,disabled:a!==null,onClick:()=>r(b)},b))}),a&&h.jsxs("div",{className:`answer-feedback ${a.isCorrect?"correct":"wrong"}`,children:[h.jsx(z,{icon:a.isCorrect?Ht:En}),a.isCorrect?"Correct!":`Incorrect. The correct answer is: ${x}`]}),a&&!a.isCorrect&&h.jsxs("div",{className:"actions-row",children:[h.jsxs("button",{className:"hold-btn",onClick:f?g:p,children:[h.jsx(z,{icon:f?is:ss}),f?" Resume":" Hold"]}),h.jsxs("button",{className:"next-btn",onClick:P,children:["Next",h.jsx(z,{icon:os})]})]})]})}const bs="quizProgress",ys=1,W="progress";function se(){return new Promise((t,e)=>{const n=indexedDB.open(bs,ys);n.onupgradeneeded=()=>{const a=n.result;a.objectStoreNames.contains(W)||a.createObjectStore(W)},n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)})}function vs(){return{wrongList:[],rightLists:[]}}async function xs(t){const e=await se();return new Promise((n,a)=>{const o=e.transaction(W,"readonly").objectStore(W).get(t);o.onsuccess=()=>{n(o.result??vs())},o.onerror=()=>a(o.error)})}async function As(t,e){const n=await se();return new Promise((a,r)=>{const i=n.transaction(W,"readwrite").objectStore(W).put(e,t);i.onsuccess=()=>a(),i.onerror=()=>r(i.error)})}async function Ss(t){const e=await se();return new Promise((n,a)=>{const o=e.transaction(W,"readwrite").objectStore(W).delete(t);o.onsuccess=()=>n(),o.onerror=()=>a(o.error)})}function ws(t){const[e,n]=v.useState(null),[a,r]=v.useState(!0);v.useEffect(()=>{if(!t){r(!1);return}r(!0),xs(t).then(i=>{n(i),r(!1)})},[t]);const s=v.useCallback(async i=>{if(!e)return;const c=i(structuredClone(e));n(c),await As(t,c)},[e,t]),o=v.useCallback(async()=>{await Ss(t),n({wrongList:[],rightLists:[]})},[t]);return{progress:e,loading:a,updateProgress:s,resetProgress:o}}function ks(){const t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function Cn(t){const e=new Set;for(const n of t.wrongList)e.add(n);for(const n of t.rightLists)for(const a of n.ids)e.add(a);return e}function Ps(t,e){const n=Cn(e);for(let r=1;r<=t;r++)if(!n.has(r))return r;if(e.wrongList.length>0)return e.wrongList[0];const a=[...e.rightLists].sort((r,s)=>new Date(r.date)-new Date(s.date));for(const r of a)if(r.ids.length>0)return r.ids[0];return null}function Es(t,e,n){const a=(s,o)=>{const i=s.indexOf(o);i!==-1&&s.splice(i,1)},r=(s,o)=>{for(const i of s){const c=i.ids.indexOf(o);if(c!==-1){i.ids.splice(c,1);break}}};if(a(t.wrongList,e),r(t.rightLists,e),n){const s=ks();let o=t.rightLists.find(i=>i.date===s);o||(o={date:s,ids:[]},t.rightLists.unshift(o),t.rightLists.length>3&&(t.rightLists.length=3)),o.ids.push(e)}else t.wrongList.push(e);return t}function Cs(t,e){const a=Cn(t).size,r=t.wrongList.length,s=a-r,o=e-a;return{totalSolved:a,rightCount:s,wrongCount:r,remaining:o}}const nt=[{id:"pakstudies",name:"Pak Studies",file:"pakstudies.json",count:2145}],Os=Object.freeze(Object.defineProperty({__proto__:null,default:nt},Symbol.toStringTag,{value:"Module"})),Ns=v.lazy(()=>Nt(()=>import("./Sidebar-BdP4bxBc.js"),__vite__mapDeps([0,1]))),Ls=Object.assign({"./data/pakstudies.json":()=>Nt(()=>import("./pakstudies-G6oVcoW6.js"),[]),"./data/subjects.json":()=>Nt(()=>Promise.resolve().then(()=>Os),void 0)});function Is(){var oe;const[t,e]=v.useState(((oe=nt[0])==null?void 0:oe.id)??null),[n,a]=v.useState(!1),[r,s]=v.useState(null),[o,i]=v.useState(!1),{progress:c,loading:f,updateProgress:u,resetProgress:d}=ws(t),p=v.useMemo(()=>nt.find(C=>C.id===t),[t]);v.useEffect(()=>{if(!p){s(null);return}i(!0),s(null);const C=`./data/${p.file}`,H=Ls[C];H?H().then(ft=>{s(ft.default),i(!1)}):i(!1)},[p]);const g=(r==null?void 0:r.length)??0,P=c??{wrongList:[],rightLists:[]},[x,b]=v.useState(null),[A,w]=v.useState(null),k=v.useCallback(C=>{b(Ps(g,C??P)),w(null)},[g,P]);v.useEffect(()=>{g>0&&!o&&!f&&k(P)},[g,o,f,k]);const N=v.useCallback(C=>{if(A!==null||x===null||!r)return;const H=r[x-1],ft=H[6],Nn=H[2+C]===ft;w({selectedIndex:C,correct:ft,isCorrect:Nn})},[A,x,r]),y=v.useCallback(async()=>{if(!c||x===null||!A)return;const C=Es(structuredClone(c),x,A.isCorrect);await u(()=>C),k(C)},[c,x,A,u,k]),Z=v.useCallback(C=>{e(C),b(null),w(null),a(!1)},[]),tt=x&&r?r[x-1]:null,wt=c&&g>0?Cs(c,g):null,On=f||o;return h.jsxs("div",{className:"app",children:[h.jsx("button",{className:"sidebar-toggle",onClick:()=>a(!0),children:h.jsx(z,{icon:rs})}),h.jsx(ds,{subjects:nt,activeId:t,onSelect:Z}),h.jsx("div",{className:"main",children:On?h.jsx("div",{className:"empty-state",children:h.jsx("p",{children:"Loading..."})}):t?r?h.jsx(gs,{currentQ:x,totalQuestions:g,currentData:tt,answered:A,onAnswer:N,onNext:y}):h.jsxs("div",{className:"empty-state",children:[h.jsx("h2",{children:"No questions loaded"}),h.jsx("p",{children:"Could not load question data for this subject."})]}):h.jsxs("div",{className:"empty-state",children:[h.jsx("h2",{children:"Select a subject"}),h.jsx("p",{children:"Choose a subject from the header or sidebar to begin."})]})}),n&&h.jsx(v.Suspense,{fallback:null,children:h.jsx(Ns,{subjects:nt,activeId:t,stats:wt,onSelectSubject:Z,onResetProgress:d,onClose:()=>a(!1)})})]})}Ye(document.getElementById("root")).render(h.jsx(v.StrictMode,{children:h.jsx(Is,{})}));export{z as F,Fs as a,Ht as b,Ms as c,Ts as d,En as f,h as j};
