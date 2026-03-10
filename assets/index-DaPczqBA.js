(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();function Lm(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var xc={exports:{}},Pa={},Sc={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ap;function j_(){if(Ap)return ht;Ap=1;var a=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),S=Symbol.iterator;function g(N){return N===null||typeof N!="object"?null:(N=S&&N[S]||N["@@iterator"],typeof N=="function"?N:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,C={};function _(N,Y,Ae){this.props=N,this.context=Y,this.refs=C,this.updater=Ae||M}_.prototype.isReactComponent={},_.prototype.setState=function(N,Y){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Y,"setState")},_.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function v(){}v.prototype=_.prototype;function R(N,Y,Ae){this.props=N,this.context=Y,this.refs=C,this.updater=Ae||M}var I=R.prototype=new v;I.constructor=R,T(I,_.prototype),I.isPureReactComponent=!0;var D=Array.isArray,z=Object.prototype.hasOwnProperty,U={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function A(N,Y,Ae){var We,$e={},ne=null,pe=null;if(Y!=null)for(We in Y.ref!==void 0&&(pe=Y.ref),Y.key!==void 0&&(ne=""+Y.key),Y)z.call(Y,We)&&!k.hasOwnProperty(We)&&($e[We]=Y[We]);var he=arguments.length-2;if(he===1)$e.children=Ae;else if(1<he){for(var Ue=Array(he),Ve=0;Ve<he;Ve++)Ue[Ve]=arguments[Ve+2];$e.children=Ue}if(N&&N.defaultProps)for(We in he=N.defaultProps,he)$e[We]===void 0&&($e[We]=he[We]);return{$$typeof:a,type:N,key:ne,ref:pe,props:$e,_owner:U.current}}function b(N,Y){return{$$typeof:a,type:N.type,key:Y,ref:N.ref,props:N.props,_owner:N._owner}}function fe(N){return typeof N=="object"&&N!==null&&N.$$typeof===a}function F(N){var Y={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(Ae){return Y[Ae]})}var te=/\/+/g;function Q(N,Y){return typeof N=="object"&&N!==null&&N.key!=null?F(""+N.key):Y.toString(36)}function oe(N,Y,Ae,We,$e){var ne=typeof N;(ne==="undefined"||ne==="boolean")&&(N=null);var pe=!1;if(N===null)pe=!0;else switch(ne){case"string":case"number":pe=!0;break;case"object":switch(N.$$typeof){case a:case e:pe=!0}}if(pe)return pe=N,$e=$e(pe),N=We===""?"."+Q(pe,0):We,D($e)?(Ae="",N!=null&&(Ae=N.replace(te,"$&/")+"/"),oe($e,Y,Ae,"",function(Ve){return Ve})):$e!=null&&(fe($e)&&($e=b($e,Ae+(!$e.key||pe&&pe.key===$e.key?"":(""+$e.key).replace(te,"$&/")+"/")+N)),Y.push($e)),1;if(pe=0,We=We===""?".":We+":",D(N))for(var he=0;he<N.length;he++){ne=N[he];var Ue=We+Q(ne,he);pe+=oe(ne,Y,Ae,Ue,$e)}else if(Ue=g(N),typeof Ue=="function")for(N=Ue.call(N),he=0;!(ne=N.next()).done;)ne=ne.value,Ue=We+Q(ne,he++),pe+=oe(ne,Y,Ae,Ue,$e);else if(ne==="object")throw Y=String(N),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.");return pe}function $(N,Y,Ae){if(N==null)return N;var We=[],$e=0;return oe(N,We,"","",function(ne){return Y.call(Ae,ne,$e++)}),We}function ee(N){if(N._status===-1){var Y=N._result;Y=Y(),Y.then(function(Ae){(N._status===0||N._status===-1)&&(N._status=1,N._result=Ae)},function(Ae){(N._status===0||N._status===-1)&&(N._status=2,N._result=Ae)}),N._status===-1&&(N._status=0,N._result=Y)}if(N._status===1)return N._result.default;throw N._result}var W={current:null},j={transition:null},ae={ReactCurrentDispatcher:W,ReactCurrentBatchConfig:j,ReactCurrentOwner:U};function le(){throw Error("act(...) is not supported in production builds of React.")}return ht.Children={map:$,forEach:function(N,Y,Ae){$(N,function(){Y.apply(this,arguments)},Ae)},count:function(N){var Y=0;return $(N,function(){Y++}),Y},toArray:function(N){return $(N,function(Y){return Y})||[]},only:function(N){if(!fe(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},ht.Component=_,ht.Fragment=n,ht.Profiler=o,ht.PureComponent=R,ht.StrictMode=r,ht.Suspense=m,ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,ht.act=le,ht.cloneElement=function(N,Y,Ae){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var We=T({},N.props),$e=N.key,ne=N.ref,pe=N._owner;if(Y!=null){if(Y.ref!==void 0&&(ne=Y.ref,pe=U.current),Y.key!==void 0&&($e=""+Y.key),N.type&&N.type.defaultProps)var he=N.type.defaultProps;for(Ue in Y)z.call(Y,Ue)&&!k.hasOwnProperty(Ue)&&(We[Ue]=Y[Ue]===void 0&&he!==void 0?he[Ue]:Y[Ue])}var Ue=arguments.length-2;if(Ue===1)We.children=Ae;else if(1<Ue){he=Array(Ue);for(var Ve=0;Ve<Ue;Ve++)he[Ve]=arguments[Ve+2];We.children=he}return{$$typeof:a,type:N.type,key:$e,ref:ne,props:We,_owner:pe}},ht.createContext=function(N){return N={$$typeof:f,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:u,_context:N},N.Consumer=N},ht.createElement=A,ht.createFactory=function(N){var Y=A.bind(null,N);return Y.type=N,Y},ht.createRef=function(){return{current:null}},ht.forwardRef=function(N){return{$$typeof:h,render:N}},ht.isValidElement=fe,ht.lazy=function(N){return{$$typeof:x,_payload:{_status:-1,_result:N},_init:ee}},ht.memo=function(N,Y){return{$$typeof:p,type:N,compare:Y===void 0?null:Y}},ht.startTransition=function(N){var Y=j.transition;j.transition={};try{N()}finally{j.transition=Y}},ht.unstable_act=le,ht.useCallback=function(N,Y){return W.current.useCallback(N,Y)},ht.useContext=function(N){return W.current.useContext(N)},ht.useDebugValue=function(){},ht.useDeferredValue=function(N){return W.current.useDeferredValue(N)},ht.useEffect=function(N,Y){return W.current.useEffect(N,Y)},ht.useId=function(){return W.current.useId()},ht.useImperativeHandle=function(N,Y,Ae){return W.current.useImperativeHandle(N,Y,Ae)},ht.useInsertionEffect=function(N,Y){return W.current.useInsertionEffect(N,Y)},ht.useLayoutEffect=function(N,Y){return W.current.useLayoutEffect(N,Y)},ht.useMemo=function(N,Y){return W.current.useMemo(N,Y)},ht.useReducer=function(N,Y,Ae){return W.current.useReducer(N,Y,Ae)},ht.useRef=function(N){return W.current.useRef(N)},ht.useState=function(N){return W.current.useState(N)},ht.useSyncExternalStore=function(N,Y,Ae){return W.current.useSyncExternalStore(N,Y,Ae)},ht.useTransition=function(){return W.current.useTransition()},ht.version="18.3.1",ht}var Cp;function Zf(){return Cp||(Cp=1,Sc.exports=j_()),Sc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rp;function K_(){if(Rp)return Pa;Rp=1;var a=Zf(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function f(h,m,p){var x,S={},g=null,M=null;p!==void 0&&(g=""+p),m.key!==void 0&&(g=""+m.key),m.ref!==void 0&&(M=m.ref);for(x in m)r.call(m,x)&&!u.hasOwnProperty(x)&&(S[x]=m[x]);if(h&&h.defaultProps)for(x in m=h.defaultProps,m)S[x]===void 0&&(S[x]=m[x]);return{$$typeof:e,type:h,key:g,ref:M,props:S,_owner:o.current}}return Pa.Fragment=n,Pa.jsx=f,Pa.jsxs=f,Pa}var Pp;function $_(){return Pp||(Pp=1,xc.exports=K_()),xc.exports}var yn=$_(),Vs=Zf();const Z_=Lm(Vs);var el={},yc={exports:{}},bn={},Mc={exports:{}},Ec={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bp;function Q_(){return bp||(bp=1,(function(a){function e(j,ae){var le=j.length;j.push(ae);e:for(;0<le;){var N=le-1>>>1,Y=j[N];if(0<o(Y,ae))j[N]=ae,j[le]=Y,le=N;else break e}}function n(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var ae=j[0],le=j.pop();if(le!==ae){j[0]=le;e:for(var N=0,Y=j.length,Ae=Y>>>1;N<Ae;){var We=2*(N+1)-1,$e=j[We],ne=We+1,pe=j[ne];if(0>o($e,le))ne<Y&&0>o(pe,$e)?(j[N]=pe,j[ne]=le,N=ne):(j[N]=$e,j[We]=le,N=We);else if(ne<Y&&0>o(pe,le))j[N]=pe,j[ne]=le,N=ne;else break e}}return ae}function o(j,ae){var le=j.sortIndex-ae.sortIndex;return le!==0?le:j.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;a.unstable_now=function(){return u.now()}}else{var f=Date,h=f.now();a.unstable_now=function(){return f.now()-h}}var m=[],p=[],x=1,S=null,g=3,M=!1,T=!1,C=!1,_=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(j){for(var ae=n(p);ae!==null;){if(ae.callback===null)r(p);else if(ae.startTime<=j)r(p),ae.sortIndex=ae.expirationTime,e(m,ae);else break;ae=n(p)}}function D(j){if(C=!1,I(j),!T)if(n(m)!==null)T=!0,ee(z);else{var ae=n(p);ae!==null&&W(D,ae.startTime-j)}}function z(j,ae){T=!1,C&&(C=!1,v(A),A=-1),M=!0;var le=g;try{for(I(ae),S=n(m);S!==null&&(!(S.expirationTime>ae)||j&&!F());){var N=S.callback;if(typeof N=="function"){S.callback=null,g=S.priorityLevel;var Y=N(S.expirationTime<=ae);ae=a.unstable_now(),typeof Y=="function"?S.callback=Y:S===n(m)&&r(m),I(ae)}else r(m);S=n(m)}if(S!==null)var Ae=!0;else{var We=n(p);We!==null&&W(D,We.startTime-ae),Ae=!1}return Ae}finally{S=null,g=le,M=!1}}var U=!1,k=null,A=-1,b=5,fe=-1;function F(){return!(a.unstable_now()-fe<b)}function te(){if(k!==null){var j=a.unstable_now();fe=j;var ae=!0;try{ae=k(!0,j)}finally{ae?Q():(U=!1,k=null)}}else U=!1}var Q;if(typeof R=="function")Q=function(){R(te)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,$=oe.port2;oe.port1.onmessage=te,Q=function(){$.postMessage(null)}}else Q=function(){_(te,0)};function ee(j){k=j,U||(U=!0,Q())}function W(j,ae){A=_(function(){j(a.unstable_now())},ae)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(j){j.callback=null},a.unstable_continueExecution=function(){T||M||(T=!0,ee(z))},a.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<j?Math.floor(1e3/j):5},a.unstable_getCurrentPriorityLevel=function(){return g},a.unstable_getFirstCallbackNode=function(){return n(m)},a.unstable_next=function(j){switch(g){case 1:case 2:case 3:var ae=3;break;default:ae=g}var le=g;g=ae;try{return j()}finally{g=le}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(j,ae){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var le=g;g=j;try{return ae()}finally{g=le}},a.unstable_scheduleCallback=function(j,ae,le){var N=a.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?N+le:N):le=N,j){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=le+Y,j={id:x++,callback:ae,priorityLevel:j,startTime:le,expirationTime:Y,sortIndex:-1},le>N?(j.sortIndex=le,e(p,j),n(m)===null&&j===n(p)&&(C?(v(A),A=-1):C=!0,W(D,le-N))):(j.sortIndex=Y,e(m,j),T||M||(T=!0,ee(z))),j},a.unstable_shouldYield=F,a.unstable_wrapCallback=function(j){var ae=g;return function(){var le=g;g=ae;try{return j.apply(this,arguments)}finally{g=le}}}})(Ec)),Ec}var Dp;function J_(){return Dp||(Dp=1,Mc.exports=Q_()),Mc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lp;function e0(){if(Lp)return bn;Lp=1;var a=Zf(),e=J_();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function u(t,i){f(t,i),f(t+"Capture",i)}function f(t,i){for(o[t]=i,t=0;t<i.length;t++)r.add(i[t])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},S={};function g(t){return m.call(S,t)?!0:m.call(x,t)?!1:p.test(t)?S[t]=!0:(x[t]=!0,!1)}function M(t,i,s,l){if(s!==null&&s.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function T(t,i,s,l){if(i===null||typeof i>"u"||M(t,i,s,l))return!0;if(l)return!1;if(s!==null)switch(s.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(t,i,s,l,c,d,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=i,this.sanitizeURL=d,this.removeEmptyString=E}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_[t]=new C(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];_[i]=new C(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){_[t]=new C(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_[t]=new C(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_[t]=new C(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){_[t]=new C(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){_[t]=new C(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){_[t]=new C(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){_[t]=new C(t,5,!1,t.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function R(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(v,R);_[i]=new C(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(v,R);_[i]=new C(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(v,R);_[i]=new C(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){_[t]=new C(t,1,!1,t.toLowerCase(),null,!1,!1)}),_.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){_[t]=new C(t,1,!1,t.toLowerCase(),null,!0,!0)});function I(t,i,s,l){var c=_.hasOwnProperty(i)?_[i]:null;(c!==null?c.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,s,c,l)&&(s=null),l||c===null?g(i)&&(s===null?t.removeAttribute(i):t.setAttribute(i,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(i=c.attributeName,l=c.attributeNamespace,s===null?t.removeAttribute(i):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,l?t.setAttributeNS(l,i,s):t.setAttribute(i,s))))}var D=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),U=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),fe=Symbol.for("react.provider"),F=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),W=Symbol.for("react.offscreen"),j=Symbol.iterator;function ae(t){return t===null||typeof t!="object"?null:(t=j&&t[j]||t["@@iterator"],typeof t=="function"?t:null)}var le=Object.assign,N;function Y(t){if(N===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);N=i&&i[1]||""}return`
`+N+t}var Ae=!1;function We(t,i){if(!t||Ae)return"";Ae=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var l=re}Reflect.construct(t,[],i)}else{try{i.call()}catch(re){l=re}t.call(i.prototype)}else{try{throw Error()}catch(re){l=re}t()}}catch(re){if(re&&l&&typeof re.stack=="string"){for(var c=re.stack.split(`
`),d=l.stack.split(`
`),E=c.length-1,L=d.length-1;1<=E&&0<=L&&c[E]!==d[L];)L--;for(;1<=E&&0<=L;E--,L--)if(c[E]!==d[L]){if(E!==1||L!==1)do if(E--,L--,0>L||c[E]!==d[L]){var O=`
`+c[E].replace(" at new "," at ");return t.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",t.displayName)),O}while(1<=E&&0<=L);break}}}finally{Ae=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?Y(t):""}function $e(t){switch(t.tag){case 5:return Y(t.type);case 16:return Y("Lazy");case 13:return Y("Suspense");case 19:return Y("SuspenseList");case 0:case 2:case 15:return t=We(t.type,!1),t;case 11:return t=We(t.type.render,!1),t;case 1:return t=We(t.type,!0),t;default:return""}}function ne(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case U:return"Portal";case b:return"Profiler";case A:return"StrictMode";case Q:return"Suspense";case oe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case F:return(t.displayName||"Context")+".Consumer";case fe:return(t._context.displayName||"Context")+".Provider";case te:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case $:return i=t.displayName||null,i!==null?i:ne(t.type)||"Memo";case ee:i=t._payload,t=t._init;try{return ne(t(i))}catch{}}return null}function pe(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ne(i);case 8:return i===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function he(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ue(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ve(t){var i=Ue(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,d=s.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return c.call(this)},set:function(E){l=""+E,d.call(this,E)}}),Object.defineProperty(t,i,{enumerable:s.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function tt(t){t._valueTracker||(t._valueTracker=Ve(t))}function Gt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return t&&(l=Ue(t)?t.checked?"true":"false":t.value),t=l,t!==s?(i.setValue(t),!0):!1}function dt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vt(t,i){var s=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function At(t,i){var s=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;s=he(i.value!=null?i.value:s),t._wrapperState={initialChecked:l,initialValue:s,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function lt(t,i){i=i.checked,i!=null&&I(t,"checked",i,!1)}function Ut(t,i){lt(t,i);var s=he(i.value),l=i.type;if(s!=null)l==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Bt(t,i.type,s):i.hasOwnProperty("defaultValue")&&Bt(t,i.type,he(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function B(t,i,s){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,s||i===t.value||(t.value=i),t.defaultValue=i}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function Bt(t,i,s){(i!=="number"||dt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var pt=Array.isArray;function xt(t,i,s,l){if(t=t.options,i){i={};for(var c=0;c<s.length;c++)i["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=i.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&l&&(t[s].defaultSelected=!0)}else{for(s=""+he(s),i=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,l&&(t[c].defaultSelected=!0);return}i!==null||t[c].disabled||(i=t[c])}i!==null&&(i.selected=!0)}}function He(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function P(t,i){var s=i.value;if(s==null){if(s=i.children,i=i.defaultValue,s!=null){if(i!=null)throw Error(n(92));if(pt(s)){if(1<s.length)throw Error(n(93));s=s[0]}i=s}i==null&&(i=""),s=i}t._wrapperState={initialValue:he(s)}}function y(t,i){var s=he(i.value),l=he(i.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),i.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),l!=null&&(t.defaultValue=""+l)}function G(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function de(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function me(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?de(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ue,Oe=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,s,l,c){MSApp.execUnsafeLocalFunction(function(){return t(i,s,l,c)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(ue=ue||document.createElement("div"),ue.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ue.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function Te(t,i){if(i){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=i;return}}t.textContent=i}var qe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nt=["Webkit","ms","Moz","O"];Object.keys(qe).forEach(function(t){nt.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),qe[i]=qe[t]})});function xe(t,i,s){return i==null||typeof i=="boolean"||i===""?"":s||typeof i!="number"||i===0||qe.hasOwnProperty(t)&&qe[t]?(""+i).trim():i+"px"}function Ee(t,i){t=t.style;for(var s in i)if(i.hasOwnProperty(s)){var l=s.indexOf("--")===0,c=xe(s,i[s],l);s==="float"&&(s="cssFloat"),l?t.setProperty(s,c):t[s]=c}}var Ge=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Be(t,i){if(i){if(Ge[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function be(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ot=null;function V(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var we=null,ye=null,De=null;function Se(t){if(t=pa(t)){if(typeof we!="function")throw Error(n(280));var i=t.stateNode;i&&(i=mo(i),we(t.stateNode,t.type,i))}}function ce(t){ye?De?De.push(t):De=[t]:ye=t}function ke(){if(ye){var t=ye,i=De;if(De=ye=null,Se(t),i)for(t=0;t<i.length;t++)Se(i[t])}}function it(t,i){return t(i)}function Pt(){}var St=!1;function Vn(t,i,s){if(St)return t(i,s);St=!0;try{return it(t,i,s)}finally{St=!1,(ye!==null||De!==null)&&(Pt(),ke())}}function gn(t,i){var s=t.stateNode;if(s===null)return null;var l=mo(s);if(l===null)return null;s=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(n(231,i,typeof s));return s}var ts=!1;if(h)try{var Pi={};Object.defineProperty(Pi,"passive",{get:function(){ts=!0}}),window.addEventListener("test",Pi,Pi),window.removeEventListener("test",Pi,Pi)}catch{ts=!1}function Vl(t,i,s,l,c,d,E,L,O){var re=Array.prototype.slice.call(arguments,3);try{i.apply(s,re)}catch(_e){this.onError(_e)}}var Qi=!1,Rr=null,Hn=!1,Pr=null,Ya={onError:function(t){Qi=!0,Rr=t}};function qa(t,i,s,l,c,d,E,L,O){Qi=!1,Rr=null,Vl.apply(Ya,arguments)}function ns(t,i,s,l,c,d,E,L,O){if(qa.apply(this,arguments),Qi){if(Qi){var re=Rr;Qi=!1,Rr=null}else throw Error(n(198));Hn||(Hn=!0,Pr=re)}}function hi(t){var i=t,s=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(s=i.return),t=i.return;while(t)}return i.tag===3?s:null}function br(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function $s(t){if(hi(t)!==t)throw Error(n(188))}function ja(t){var i=t.alternate;if(!i){if(i=hi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var s=t,l=i;;){var c=s.return;if(c===null)break;var d=c.alternate;if(d===null){if(l=c.return,l!==null){s=l;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===s)return $s(c),t;if(d===l)return $s(c),i;d=d.sibling}throw Error(n(188))}if(s.return!==l.return)s=c,l=d;else{for(var E=!1,L=c.child;L;){if(L===s){E=!0,s=c,l=d;break}if(L===l){E=!0,l=c,s=d;break}L=L.sibling}if(!E){for(L=d.child;L;){if(L===s){E=!0,s=d,l=c;break}if(L===l){E=!0,l=d,s=c;break}L=L.sibling}if(!E)throw Error(n(189))}}if(s.alternate!==l)throw Error(n(190))}if(s.tag!==3)throw Error(n(188));return s.stateNode.current===s?t:i}function Ka(t){return t=ja(t),t!==null?$a(t):null}function $a(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=$a(t);if(i!==null)return i;t=t.sibling}return null}var Za=e.unstable_scheduleCallback,Qa=e.unstable_cancelCallback,Hl=e.unstable_shouldYield,Gl=e.unstable_requestPaint,w=e.unstable_now,X=e.unstable_getCurrentPriorityLevel,se=e.unstable_ImmediatePriority,J=e.unstable_UserBlockingPriority,K=e.unstable_NormalPriority,Re=e.unstable_LowPriority,Ne=e.unstable_IdlePriority,Ce=null,Le=null;function Ke(t){if(Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(Ce,t,void 0,(t.current.flags&128)===128)}catch{}}var Qe=Math.clz32?Math.clz32:Ct,ut=Math.log,Ze=Math.LN2;function Ct(t){return t>>>=0,t===0?32:31-(ut(t)/Ze|0)|0}var It=64,Lt=4194304;function _t(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Wt(t,i){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,d=t.pingedLanes,E=s&268435455;if(E!==0){var L=E&~c;L!==0?l=_t(L):(d&=E,d!==0&&(l=_t(d)))}else E=s&~c,E!==0?l=_t(E):d!==0&&(l=_t(d));if(l===0)return 0;if(i!==0&&i!==l&&(i&c)===0&&(c=l&-l,d=i&-i,c>=d||c===16&&(d&4194240)!==0))return i;if((l&4)!==0&&(l|=s&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)s=31-Qe(i),c=1<<s,l|=t[s],i&=~c;return l}function Ye(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _n(t,i){for(var s=t.suspendedLanes,l=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes;0<d;){var E=31-Qe(d),L=1<<E,O=c[E];O===-1?((L&s)===0||(L&l)!==0)&&(c[E]=Ye(L,i)):O<=i&&(t.expiredLanes|=L),d&=~L}}function mt(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function En(){var t=It;return It<<=1,(It&4194240)===0&&(It=64),t}function Tn(t){for(var i=[],s=0;31>s;s++)i.push(t);return i}function Nn(t,i,s){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-Qe(i),t[i]=s}function Ji(t,i){var s=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-Qe(s),d=1<<c;i[c]=0,l[c]=-1,t[c]=-1,s&=~d}}function wt(t,i){var s=t.entangledLanes|=i;for(t=t.entanglements;s;){var l=31-Qe(s),c=1<<l;c&i|t[l]&i&&(t[l]|=i),s&=~c}}var rt=0;function ei(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Xt,Gn,bi,Zs,ld,Wl=!1,Ja=[],er=null,tr=null,nr=null,Qs=new Map,Js=new Map,ir=[],gg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ud(t,i){switch(t){case"focusin":case"focusout":er=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":nr=null;break;case"pointerover":case"pointerout":Qs.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Js.delete(i.pointerId)}}function ea(t,i,s,l,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:d,targetContainers:[c]},i!==null&&(i=pa(i),i!==null&&Gn(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,c!==null&&i.indexOf(c)===-1&&i.push(c),t)}function _g(t,i,s,l,c){switch(i){case"focusin":return er=ea(er,t,i,s,l,c),!0;case"dragenter":return tr=ea(tr,t,i,s,l,c),!0;case"mouseover":return nr=ea(nr,t,i,s,l,c),!0;case"pointerover":var d=c.pointerId;return Qs.set(d,ea(Qs.get(d)||null,t,i,s,l,c)),!0;case"gotpointercapture":return d=c.pointerId,Js.set(d,ea(Js.get(d)||null,t,i,s,l,c)),!0}return!1}function cd(t){var i=Dr(t.target);if(i!==null){var s=hi(i);if(s!==null){if(i=s.tag,i===13){if(i=br(s),i!==null){t.blockedOn=i,ld(t.priority,function(){bi(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function eo(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var s=Yl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var l=new s.constructor(s.type,s);ot=l,s.target.dispatchEvent(l),ot=null}else return i=pa(s),i!==null&&Gn(i),t.blockedOn=s,!1;i.shift()}return!0}function fd(t,i,s){eo(t)&&s.delete(i)}function vg(){Wl=!1,er!==null&&eo(er)&&(er=null),tr!==null&&eo(tr)&&(tr=null),nr!==null&&eo(nr)&&(nr=null),Qs.forEach(fd),Js.forEach(fd)}function ta(t,i){t.blockedOn===i&&(t.blockedOn=null,Wl||(Wl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,vg)))}function na(t){function i(c){return ta(c,t)}if(0<Ja.length){ta(Ja[0],t);for(var s=1;s<Ja.length;s++){var l=Ja[s];l.blockedOn===t&&(l.blockedOn=null)}}for(er!==null&&ta(er,t),tr!==null&&ta(tr,t),nr!==null&&ta(nr,t),Qs.forEach(i),Js.forEach(i),s=0;s<ir.length;s++)l=ir[s],l.blockedOn===t&&(l.blockedOn=null);for(;0<ir.length&&(s=ir[0],s.blockedOn===null);)cd(s),s.blockedOn===null&&ir.shift()}var is=D.ReactCurrentBatchConfig,to=!0;function xg(t,i,s,l){var c=rt,d=is.transition;is.transition=null;try{rt=1,Xl(t,i,s,l)}finally{rt=c,is.transition=d}}function Sg(t,i,s,l){var c=rt,d=is.transition;is.transition=null;try{rt=4,Xl(t,i,s,l)}finally{rt=c,is.transition=d}}function Xl(t,i,s,l){if(to){var c=Yl(t,i,s,l);if(c===null)uu(t,i,l,no,s),ud(t,l);else if(_g(c,t,i,s,l))l.stopPropagation();else if(ud(t,l),i&4&&-1<gg.indexOf(t)){for(;c!==null;){var d=pa(c);if(d!==null&&Xt(d),d=Yl(t,i,s,l),d===null&&uu(t,i,l,no,s),d===c)break;c=d}c!==null&&l.stopPropagation()}else uu(t,i,l,null,s)}}var no=null;function Yl(t,i,s,l){if(no=null,t=V(l),t=Dr(t),t!==null)if(i=hi(t),i===null)t=null;else if(s=i.tag,s===13){if(t=br(i),t!==null)return t;t=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return no=t,null}function dd(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(X()){case se:return 1;case J:return 4;case K:case Re:return 16;case Ne:return 536870912;default:return 16}default:return 16}}var rr=null,ql=null,io=null;function hd(){if(io)return io;var t,i=ql,s=i.length,l,c="value"in rr?rr.value:rr.textContent,d=c.length;for(t=0;t<s&&i[t]===c[t];t++);var E=s-t;for(l=1;l<=E&&i[s-l]===c[d-l];l++);return io=c.slice(t,1<l?1-l:void 0)}function ro(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function so(){return!0}function pd(){return!1}function Un(t){function i(s,l,c,d,E){this._reactName=s,this._targetInst=c,this.type=l,this.nativeEvent=d,this.target=E,this.currentTarget=null;for(var L in t)t.hasOwnProperty(L)&&(s=t[L],this[L]=s?s(d):d[L]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?so:pd,this.isPropagationStopped=pd,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=so)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=so)},persist:function(){},isPersistent:so}),i}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jl=Un(rs),ia=le({},rs,{view:0,detail:0}),yg=Un(ia),Kl,$l,ra,ao=le({},ia,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ql,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ra&&(ra&&t.type==="mousemove"?(Kl=t.screenX-ra.screenX,$l=t.screenY-ra.screenY):$l=Kl=0,ra=t),Kl)},movementY:function(t){return"movementY"in t?t.movementY:$l}}),md=Un(ao),Mg=le({},ao,{dataTransfer:0}),Eg=Un(Mg),Tg=le({},ia,{relatedTarget:0}),Zl=Un(Tg),wg=le({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),Ag=Un(wg),Cg=le({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Rg=Un(Cg),Pg=le({},rs,{data:0}),gd=Un(Pg),bg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ig(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Lg[t])?!!i[t]:!1}function Ql(){return Ig}var Ng=le({},ia,{key:function(t){if(t.key){var i=bg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ro(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ql,charCode:function(t){return t.type==="keypress"?ro(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ro(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ug=Un(Ng),Fg=le({},ao,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_d=Un(Fg),Og=le({},ia,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ql}),Bg=Un(Og),kg=le({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),zg=Un(kg),Vg=le({},ao,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Hg=Un(Vg),Gg=[9,13,27,32],Jl=h&&"CompositionEvent"in window,sa=null;h&&"documentMode"in document&&(sa=document.documentMode);var Wg=h&&"TextEvent"in window&&!sa,vd=h&&(!Jl||sa&&8<sa&&11>=sa),xd=" ",Sd=!1;function yd(t,i){switch(t){case"keyup":return Gg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Md(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function Xg(t,i){switch(t){case"compositionend":return Md(i);case"keypress":return i.which!==32?null:(Sd=!0,xd);case"textInput":return t=i.data,t===xd&&Sd?null:t;default:return null}}function Yg(t,i){if(ss)return t==="compositionend"||!Jl&&yd(t,i)?(t=hd(),io=ql=rr=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return vd&&i.locale!=="ko"?null:i.data;default:return null}}var qg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ed(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!qg[t.type]:i==="textarea"}function Td(t,i,s,l){ce(l),i=fo(i,"onChange"),0<i.length&&(s=new jl("onChange","change",null,s,l),t.push({event:s,listeners:i}))}var aa=null,oa=null;function jg(t){Hd(t,0)}function oo(t){var i=cs(t);if(Gt(i))return t}function Kg(t,i){if(t==="change")return i}var wd=!1;if(h){var eu;if(h){var tu="oninput"in document;if(!tu){var Ad=document.createElement("div");Ad.setAttribute("oninput","return;"),tu=typeof Ad.oninput=="function"}eu=tu}else eu=!1;wd=eu&&(!document.documentMode||9<document.documentMode)}function Cd(){aa&&(aa.detachEvent("onpropertychange",Rd),oa=aa=null)}function Rd(t){if(t.propertyName==="value"&&oo(oa)){var i=[];Td(i,oa,t,V(t)),Vn(jg,i)}}function $g(t,i,s){t==="focusin"?(Cd(),aa=i,oa=s,aa.attachEvent("onpropertychange",Rd)):t==="focusout"&&Cd()}function Zg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return oo(oa)}function Qg(t,i){if(t==="click")return oo(i)}function Jg(t,i){if(t==="input"||t==="change")return oo(i)}function e_(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ti=typeof Object.is=="function"?Object.is:e_;function la(t,i){if(ti(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var s=Object.keys(t),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var c=s[l];if(!m.call(i,c)||!ti(t[c],i[c]))return!1}return!0}function Pd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function bd(t,i){var s=Pd(t);t=0;for(var l;s;){if(s.nodeType===3){if(l=t+s.textContent.length,t<=i&&l>=i)return{node:s,offset:i-t};t=l}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=Pd(s)}}function Dd(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Dd(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Ld(){for(var t=window,i=dt();i instanceof t.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)t=i.contentWindow;else break;i=dt(t.document)}return i}function nu(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function t_(t){var i=Ld(),s=t.focusedElem,l=t.selectionRange;if(i!==s&&s&&s.ownerDocument&&Dd(s.ownerDocument.documentElement,s)){if(l!==null&&nu(s)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in s)s.selectionStart=i,s.selectionEnd=Math.min(t,s.value.length);else if(t=(i=s.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,d=Math.min(l.start,c);l=l.end===void 0?d:Math.min(l.end,c),!t.extend&&d>l&&(c=l,l=d,d=c),c=bd(s,d);var E=bd(s,l);c&&E&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(c.node,c.offset),t.removeAllRanges(),d>l?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=s;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<i.length;s++)t=i[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var n_=h&&"documentMode"in document&&11>=document.documentMode,as=null,iu=null,ua=null,ru=!1;function Id(t,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;ru||as==null||as!==dt(l)||(l=as,"selectionStart"in l&&nu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ua&&la(ua,l)||(ua=l,l=fo(iu,"onSelect"),0<l.length&&(i=new jl("onSelect","select",null,i,s),t.push({event:i,listeners:l}),i.target=as)))}function lo(t,i){var s={};return s[t.toLowerCase()]=i.toLowerCase(),s["Webkit"+t]="webkit"+i,s["Moz"+t]="moz"+i,s}var os={animationend:lo("Animation","AnimationEnd"),animationiteration:lo("Animation","AnimationIteration"),animationstart:lo("Animation","AnimationStart"),transitionend:lo("Transition","TransitionEnd")},su={},Nd={};h&&(Nd=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function uo(t){if(su[t])return su[t];if(!os[t])return t;var i=os[t],s;for(s in i)if(i.hasOwnProperty(s)&&s in Nd)return su[t]=i[s];return t}var Ud=uo("animationend"),Fd=uo("animationiteration"),Od=uo("animationstart"),Bd=uo("transitionend"),kd=new Map,zd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function sr(t,i){kd.set(t,i),u(i,[t])}for(var au=0;au<zd.length;au++){var ou=zd[au],i_=ou.toLowerCase(),r_=ou[0].toUpperCase()+ou.slice(1);sr(i_,"on"+r_)}sr(Ud,"onAnimationEnd"),sr(Fd,"onAnimationIteration"),sr(Od,"onAnimationStart"),sr("dblclick","onDoubleClick"),sr("focusin","onFocus"),sr("focusout","onBlur"),sr(Bd,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s_=new Set("cancel close invalid load scroll toggle".split(" ").concat(ca));function Vd(t,i,s){var l=t.type||"unknown-event";t.currentTarget=s,ns(l,i,void 0,t),t.currentTarget=null}function Hd(t,i){i=(i&4)!==0;for(var s=0;s<t.length;s++){var l=t[s],c=l.event;l=l.listeners;e:{var d=void 0;if(i)for(var E=l.length-1;0<=E;E--){var L=l[E],O=L.instance,re=L.currentTarget;if(L=L.listener,O!==d&&c.isPropagationStopped())break e;Vd(c,L,re),d=O}else for(E=0;E<l.length;E++){if(L=l[E],O=L.instance,re=L.currentTarget,L=L.listener,O!==d&&c.isPropagationStopped())break e;Vd(c,L,re),d=O}}}if(Hn)throw t=Pr,Hn=!1,Pr=null,t}function Ft(t,i){var s=i[mu];s===void 0&&(s=i[mu]=new Set);var l=t+"__bubble";s.has(l)||(Gd(i,t,2,!1),s.add(l))}function lu(t,i,s){var l=0;i&&(l|=4),Gd(s,t,l,i)}var co="_reactListening"+Math.random().toString(36).slice(2);function fa(t){if(!t[co]){t[co]=!0,r.forEach(function(s){s!=="selectionchange"&&(s_.has(s)||lu(s,!1,t),lu(s,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[co]||(i[co]=!0,lu("selectionchange",!1,i))}}function Gd(t,i,s,l){switch(dd(i)){case 1:var c=xg;break;case 4:c=Sg;break;default:c=Xl}s=c.bind(null,i,s,t),c=void 0,!ts||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(c=!0),l?c!==void 0?t.addEventListener(i,s,{capture:!0,passive:c}):t.addEventListener(i,s,!0):c!==void 0?t.addEventListener(i,s,{passive:c}):t.addEventListener(i,s,!1)}function uu(t,i,s,l,c){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var L=l.stateNode.containerInfo;if(L===c||L.nodeType===8&&L.parentNode===c)break;if(E===4)for(E=l.return;E!==null;){var O=E.tag;if((O===3||O===4)&&(O=E.stateNode.containerInfo,O===c||O.nodeType===8&&O.parentNode===c))return;E=E.return}for(;L!==null;){if(E=Dr(L),E===null)return;if(O=E.tag,O===5||O===6){l=d=E;continue e}L=L.parentNode}}l=l.return}Vn(function(){var re=d,_e=V(s),ve=[];e:{var ge=kd.get(t);if(ge!==void 0){var Ie=jl,ze=t;switch(t){case"keypress":if(ro(s)===0)break e;case"keydown":case"keyup":Ie=Ug;break;case"focusin":ze="focus",Ie=Zl;break;case"focusout":ze="blur",Ie=Zl;break;case"beforeblur":case"afterblur":Ie=Zl;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=md;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=Eg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=Bg;break;case Ud:case Fd:case Od:Ie=Ag;break;case Bd:Ie=zg;break;case"scroll":Ie=yg;break;case"wheel":Ie=Hg;break;case"copy":case"cut":case"paste":Ie=Rg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=_d}var Xe=(i&4)!==0,Yt=!Xe&&t==="scroll",q=Xe?ge!==null?ge+"Capture":null:ge;Xe=[];for(var H=re,Z;H!==null;){Z=H;var Me=Z.stateNode;if(Z.tag===5&&Me!==null&&(Z=Me,q!==null&&(Me=gn(H,q),Me!=null&&Xe.push(da(H,Me,Z)))),Yt)break;H=H.return}0<Xe.length&&(ge=new Ie(ge,ze,null,s,_e),ve.push({event:ge,listeners:Xe}))}}if((i&7)===0){e:{if(ge=t==="mouseover"||t==="pointerover",Ie=t==="mouseout"||t==="pointerout",ge&&s!==ot&&(ze=s.relatedTarget||s.fromElement)&&(Dr(ze)||ze[Di]))break e;if((Ie||ge)&&(ge=_e.window===_e?_e:(ge=_e.ownerDocument)?ge.defaultView||ge.parentWindow:window,Ie?(ze=s.relatedTarget||s.toElement,Ie=re,ze=ze?Dr(ze):null,ze!==null&&(Yt=hi(ze),ze!==Yt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ie=null,ze=re),Ie!==ze)){if(Xe=md,Me="onMouseLeave",q="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Xe=_d,Me="onPointerLeave",q="onPointerEnter",H="pointer"),Yt=Ie==null?ge:cs(Ie),Z=ze==null?ge:cs(ze),ge=new Xe(Me,H+"leave",Ie,s,_e),ge.target=Yt,ge.relatedTarget=Z,Me=null,Dr(_e)===re&&(Xe=new Xe(q,H+"enter",ze,s,_e),Xe.target=Z,Xe.relatedTarget=Yt,Me=Xe),Yt=Me,Ie&&ze)t:{for(Xe=Ie,q=ze,H=0,Z=Xe;Z;Z=ls(Z))H++;for(Z=0,Me=q;Me;Me=ls(Me))Z++;for(;0<H-Z;)Xe=ls(Xe),H--;for(;0<Z-H;)q=ls(q),Z--;for(;H--;){if(Xe===q||q!==null&&Xe===q.alternate)break t;Xe=ls(Xe),q=ls(q)}Xe=null}else Xe=null;Ie!==null&&Wd(ve,ge,Ie,Xe,!1),ze!==null&&Yt!==null&&Wd(ve,Yt,ze,Xe,!0)}}e:{if(ge=re?cs(re):window,Ie=ge.nodeName&&ge.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&ge.type==="file")var je=Kg;else if(Ed(ge))if(wd)je=Jg;else{je=Zg;var Je=$g}else(Ie=ge.nodeName)&&Ie.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(je=Qg);if(je&&(je=je(t,re))){Td(ve,je,s,_e);break e}Je&&Je(t,ge,re),t==="focusout"&&(Je=ge._wrapperState)&&Je.controlled&&ge.type==="number"&&Bt(ge,"number",ge.value)}switch(Je=re?cs(re):window,t){case"focusin":(Ed(Je)||Je.contentEditable==="true")&&(as=Je,iu=re,ua=null);break;case"focusout":ua=iu=as=null;break;case"mousedown":ru=!0;break;case"contextmenu":case"mouseup":case"dragend":ru=!1,Id(ve,s,_e);break;case"selectionchange":if(n_)break;case"keydown":case"keyup":Id(ve,s,_e)}var et;if(Jl)e:{switch(t){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else ss?yd(t,s)&&(st="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(st="onCompositionStart");st&&(vd&&s.locale!=="ko"&&(ss||st!=="onCompositionStart"?st==="onCompositionEnd"&&ss&&(et=hd()):(rr=_e,ql="value"in rr?rr.value:rr.textContent,ss=!0)),Je=fo(re,st),0<Je.length&&(st=new gd(st,t,null,s,_e),ve.push({event:st,listeners:Je}),et?st.data=et:(et=Md(s),et!==null&&(st.data=et)))),(et=Wg?Xg(t,s):Yg(t,s))&&(re=fo(re,"onBeforeInput"),0<re.length&&(_e=new gd("onBeforeInput","beforeinput",null,s,_e),ve.push({event:_e,listeners:re}),_e.data=et))}Hd(ve,i)})}function da(t,i,s){return{instance:t,listener:i,currentTarget:s}}function fo(t,i){for(var s=i+"Capture",l=[];t!==null;){var c=t,d=c.stateNode;c.tag===5&&d!==null&&(c=d,d=gn(t,s),d!=null&&l.unshift(da(t,d,c)),d=gn(t,i),d!=null&&l.push(da(t,d,c))),t=t.return}return l}function ls(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Wd(t,i,s,l,c){for(var d=i._reactName,E=[];s!==null&&s!==l;){var L=s,O=L.alternate,re=L.stateNode;if(O!==null&&O===l)break;L.tag===5&&re!==null&&(L=re,c?(O=gn(s,d),O!=null&&E.unshift(da(s,O,L))):c||(O=gn(s,d),O!=null&&E.push(da(s,O,L)))),s=s.return}E.length!==0&&t.push({event:i,listeners:E})}var a_=/\r\n?/g,o_=/\u0000|\uFFFD/g;function Xd(t){return(typeof t=="string"?t:""+t).replace(a_,`
`).replace(o_,"")}function ho(t,i,s){if(i=Xd(i),Xd(t)!==i&&s)throw Error(n(425))}function po(){}var cu=null,fu=null;function du(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var hu=typeof setTimeout=="function"?setTimeout:void 0,l_=typeof clearTimeout=="function"?clearTimeout:void 0,Yd=typeof Promise=="function"?Promise:void 0,u_=typeof queueMicrotask=="function"?queueMicrotask:typeof Yd<"u"?function(t){return Yd.resolve(null).then(t).catch(c_)}:hu;function c_(t){setTimeout(function(){throw t})}function pu(t,i){var s=i,l=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(l===0){t.removeChild(c),na(i);return}l--}else s!=="$"&&s!=="$?"&&s!=="$!"||l++;s=c}while(s);na(i)}function ar(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function qd(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return t;i--}else s==="/$"&&i++}t=t.previousSibling}return null}var us=Math.random().toString(36).slice(2),pi="__reactFiber$"+us,ha="__reactProps$"+us,Di="__reactContainer$"+us,mu="__reactEvents$"+us,f_="__reactListeners$"+us,d_="__reactHandles$"+us;function Dr(t){var i=t[pi];if(i)return i;for(var s=t.parentNode;s;){if(i=s[Di]||s[pi]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(t=qd(t);t!==null;){if(s=t[pi])return s;t=qd(t)}return i}t=s,s=t.parentNode}return null}function pa(t){return t=t[pi]||t[Di],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function cs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function mo(t){return t[ha]||null}var gu=[],fs=-1;function or(t){return{current:t}}function Ot(t){0>fs||(t.current=gu[fs],gu[fs]=null,fs--)}function Nt(t,i){fs++,gu[fs]=t.current,t.current=i}var lr={},un=or(lr),wn=or(!1),Lr=lr;function ds(t,i){var s=t.type.contextTypes;if(!s)return lr;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var c={},d;for(d in s)c[d]=i[d];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=c),c}function An(t){return t=t.childContextTypes,t!=null}function go(){Ot(wn),Ot(un)}function jd(t,i,s){if(un.current!==lr)throw Error(n(168));Nt(un,i),Nt(wn,s)}function Kd(t,i,s){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return s;l=l.getChildContext();for(var c in l)if(!(c in i))throw Error(n(108,pe(t)||"Unknown",c));return le({},s,l)}function _o(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||lr,Lr=un.current,Nt(un,t),Nt(wn,wn.current),!0}function $d(t,i,s){var l=t.stateNode;if(!l)throw Error(n(169));s?(t=Kd(t,i,Lr),l.__reactInternalMemoizedMergedChildContext=t,Ot(wn),Ot(un),Nt(un,t)):Ot(wn),Nt(wn,s)}var Li=null,vo=!1,_u=!1;function Zd(t){Li===null?Li=[t]:Li.push(t)}function h_(t){vo=!0,Zd(t)}function ur(){if(!_u&&Li!==null){_u=!0;var t=0,i=rt;try{var s=Li;for(rt=1;t<s.length;t++){var l=s[t];do l=l(!0);while(l!==null)}Li=null,vo=!1}catch(c){throw Li!==null&&(Li=Li.slice(t+1)),Za(se,ur),c}finally{rt=i,_u=!1}}return null}var hs=[],ps=0,xo=null,So=0,Wn=[],Xn=0,Ir=null,Ii=1,Ni="";function Nr(t,i){hs[ps++]=So,hs[ps++]=xo,xo=t,So=i}function Qd(t,i,s){Wn[Xn++]=Ii,Wn[Xn++]=Ni,Wn[Xn++]=Ir,Ir=t;var l=Ii;t=Ni;var c=32-Qe(l)-1;l&=~(1<<c),s+=1;var d=32-Qe(i)+c;if(30<d){var E=c-c%5;d=(l&(1<<E)-1).toString(32),l>>=E,c-=E,Ii=1<<32-Qe(i)+c|s<<c|l,Ni=d+t}else Ii=1<<d|s<<c|l,Ni=t}function vu(t){t.return!==null&&(Nr(t,1),Qd(t,1,0))}function xu(t){for(;t===xo;)xo=hs[--ps],hs[ps]=null,So=hs[--ps],hs[ps]=null;for(;t===Ir;)Ir=Wn[--Xn],Wn[Xn]=null,Ni=Wn[--Xn],Wn[Xn]=null,Ii=Wn[--Xn],Wn[Xn]=null}var Fn=null,On=null,kt=!1,ni=null;function Jd(t,i){var s=Kn(5,null,null,0);s.elementType="DELETED",s.stateNode=i,s.return=t,i=t.deletions,i===null?(t.deletions=[s],t.flags|=16):i.push(s)}function eh(t,i){switch(t.tag){case 5:var s=t.type;return i=i.nodeType!==1||s.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Fn=t,On=ar(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Fn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(s=Ir!==null?{id:Ii,overflow:Ni}:null,t.memoizedState={dehydrated:i,treeContext:s,retryLane:1073741824},s=Kn(18,null,null,0),s.stateNode=i,s.return=t,t.child=s,Fn=t,On=null,!0):!1;default:return!1}}function Su(t){return(t.mode&1)!==0&&(t.flags&128)===0}function yu(t){if(kt){var i=On;if(i){var s=i;if(!eh(t,i)){if(Su(t))throw Error(n(418));i=ar(s.nextSibling);var l=Fn;i&&eh(t,i)?Jd(l,s):(t.flags=t.flags&-4097|2,kt=!1,Fn=t)}}else{if(Su(t))throw Error(n(418));t.flags=t.flags&-4097|2,kt=!1,Fn=t}}}function th(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function yo(t){if(t!==Fn)return!1;if(!kt)return th(t),kt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!du(t.type,t.memoizedProps)),i&&(i=On)){if(Su(t))throw nh(),Error(n(418));for(;i;)Jd(t,i),i=ar(i.nextSibling)}if(th(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(i===0){On=ar(t.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++}t=t.nextSibling}On=null}}else On=Fn?ar(t.stateNode.nextSibling):null;return!0}function nh(){for(var t=On;t;)t=ar(t.nextSibling)}function ms(){On=Fn=null,kt=!1}function Mu(t){ni===null?ni=[t]:ni.push(t)}var p_=D.ReactCurrentBatchConfig;function ma(t,i,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(n(309));var l=s.stateNode}if(!l)throw Error(n(147,t));var c=l,d=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===d?i.ref:(i=function(E){var L=c.refs;E===null?delete L[d]:L[d]=E},i._stringRef=d,i)}if(typeof t!="string")throw Error(n(284));if(!s._owner)throw Error(n(290,t))}return t}function Mo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function ih(t){var i=t._init;return i(t._payload)}function rh(t){function i(q,H){if(t){var Z=q.deletions;Z===null?(q.deletions=[H],q.flags|=16):Z.push(H)}}function s(q,H){if(!t)return null;for(;H!==null;)i(q,H),H=H.sibling;return null}function l(q,H){for(q=new Map;H!==null;)H.key!==null?q.set(H.key,H):q.set(H.index,H),H=H.sibling;return q}function c(q,H){return q=_r(q,H),q.index=0,q.sibling=null,q}function d(q,H,Z){return q.index=Z,t?(Z=q.alternate,Z!==null?(Z=Z.index,Z<H?(q.flags|=2,H):Z):(q.flags|=2,H)):(q.flags|=1048576,H)}function E(q){return t&&q.alternate===null&&(q.flags|=2),q}function L(q,H,Z,Me){return H===null||H.tag!==6?(H=hc(Z,q.mode,Me),H.return=q,H):(H=c(H,Z),H.return=q,H)}function O(q,H,Z,Me){var je=Z.type;return je===k?_e(q,H,Z.props.children,Me,Z.key):H!==null&&(H.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===ee&&ih(je)===H.type)?(Me=c(H,Z.props),Me.ref=ma(q,H,Z),Me.return=q,Me):(Me=Yo(Z.type,Z.key,Z.props,null,q.mode,Me),Me.ref=ma(q,H,Z),Me.return=q,Me)}function re(q,H,Z,Me){return H===null||H.tag!==4||H.stateNode.containerInfo!==Z.containerInfo||H.stateNode.implementation!==Z.implementation?(H=pc(Z,q.mode,Me),H.return=q,H):(H=c(H,Z.children||[]),H.return=q,H)}function _e(q,H,Z,Me,je){return H===null||H.tag!==7?(H=Hr(Z,q.mode,Me,je),H.return=q,H):(H=c(H,Z),H.return=q,H)}function ve(q,H,Z){if(typeof H=="string"&&H!==""||typeof H=="number")return H=hc(""+H,q.mode,Z),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case z:return Z=Yo(H.type,H.key,H.props,null,q.mode,Z),Z.ref=ma(q,null,H),Z.return=q,Z;case U:return H=pc(H,q.mode,Z),H.return=q,H;case ee:var Me=H._init;return ve(q,Me(H._payload),Z)}if(pt(H)||ae(H))return H=Hr(H,q.mode,Z,null),H.return=q,H;Mo(q,H)}return null}function ge(q,H,Z,Me){var je=H!==null?H.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return je!==null?null:L(q,H,""+Z,Me);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case z:return Z.key===je?O(q,H,Z,Me):null;case U:return Z.key===je?re(q,H,Z,Me):null;case ee:return je=Z._init,ge(q,H,je(Z._payload),Me)}if(pt(Z)||ae(Z))return je!==null?null:_e(q,H,Z,Me,null);Mo(q,Z)}return null}function Ie(q,H,Z,Me,je){if(typeof Me=="string"&&Me!==""||typeof Me=="number")return q=q.get(Z)||null,L(H,q,""+Me,je);if(typeof Me=="object"&&Me!==null){switch(Me.$$typeof){case z:return q=q.get(Me.key===null?Z:Me.key)||null,O(H,q,Me,je);case U:return q=q.get(Me.key===null?Z:Me.key)||null,re(H,q,Me,je);case ee:var Je=Me._init;return Ie(q,H,Z,Je(Me._payload),je)}if(pt(Me)||ae(Me))return q=q.get(Z)||null,_e(H,q,Me,je,null);Mo(H,Me)}return null}function ze(q,H,Z,Me){for(var je=null,Je=null,et=H,st=H=0,rn=null;et!==null&&st<Z.length;st++){et.index>st?(rn=et,et=null):rn=et.sibling;var Et=ge(q,et,Z[st],Me);if(Et===null){et===null&&(et=rn);break}t&&et&&Et.alternate===null&&i(q,et),H=d(Et,H,st),Je===null?je=Et:Je.sibling=Et,Je=Et,et=rn}if(st===Z.length)return s(q,et),kt&&Nr(q,st),je;if(et===null){for(;st<Z.length;st++)et=ve(q,Z[st],Me),et!==null&&(H=d(et,H,st),Je===null?je=et:Je.sibling=et,Je=et);return kt&&Nr(q,st),je}for(et=l(q,et);st<Z.length;st++)rn=Ie(et,q,st,Z[st],Me),rn!==null&&(t&&rn.alternate!==null&&et.delete(rn.key===null?st:rn.key),H=d(rn,H,st),Je===null?je=rn:Je.sibling=rn,Je=rn);return t&&et.forEach(function(vr){return i(q,vr)}),kt&&Nr(q,st),je}function Xe(q,H,Z,Me){var je=ae(Z);if(typeof je!="function")throw Error(n(150));if(Z=je.call(Z),Z==null)throw Error(n(151));for(var Je=je=null,et=H,st=H=0,rn=null,Et=Z.next();et!==null&&!Et.done;st++,Et=Z.next()){et.index>st?(rn=et,et=null):rn=et.sibling;var vr=ge(q,et,Et.value,Me);if(vr===null){et===null&&(et=rn);break}t&&et&&vr.alternate===null&&i(q,et),H=d(vr,H,st),Je===null?je=vr:Je.sibling=vr,Je=vr,et=rn}if(Et.done)return s(q,et),kt&&Nr(q,st),je;if(et===null){for(;!Et.done;st++,Et=Z.next())Et=ve(q,Et.value,Me),Et!==null&&(H=d(Et,H,st),Je===null?je=Et:Je.sibling=Et,Je=Et);return kt&&Nr(q,st),je}for(et=l(q,et);!Et.done;st++,Et=Z.next())Et=Ie(et,q,st,Et.value,Me),Et!==null&&(t&&Et.alternate!==null&&et.delete(Et.key===null?st:Et.key),H=d(Et,H,st),Je===null?je=Et:Je.sibling=Et,Je=Et);return t&&et.forEach(function(q_){return i(q,q_)}),kt&&Nr(q,st),je}function Yt(q,H,Z,Me){if(typeof Z=="object"&&Z!==null&&Z.type===k&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case z:e:{for(var je=Z.key,Je=H;Je!==null;){if(Je.key===je){if(je=Z.type,je===k){if(Je.tag===7){s(q,Je.sibling),H=c(Je,Z.props.children),H.return=q,q=H;break e}}else if(Je.elementType===je||typeof je=="object"&&je!==null&&je.$$typeof===ee&&ih(je)===Je.type){s(q,Je.sibling),H=c(Je,Z.props),H.ref=ma(q,Je,Z),H.return=q,q=H;break e}s(q,Je);break}else i(q,Je);Je=Je.sibling}Z.type===k?(H=Hr(Z.props.children,q.mode,Me,Z.key),H.return=q,q=H):(Me=Yo(Z.type,Z.key,Z.props,null,q.mode,Me),Me.ref=ma(q,H,Z),Me.return=q,q=Me)}return E(q);case U:e:{for(Je=Z.key;H!==null;){if(H.key===Je)if(H.tag===4&&H.stateNode.containerInfo===Z.containerInfo&&H.stateNode.implementation===Z.implementation){s(q,H.sibling),H=c(H,Z.children||[]),H.return=q,q=H;break e}else{s(q,H);break}else i(q,H);H=H.sibling}H=pc(Z,q.mode,Me),H.return=q,q=H}return E(q);case ee:return Je=Z._init,Yt(q,H,Je(Z._payload),Me)}if(pt(Z))return ze(q,H,Z,Me);if(ae(Z))return Xe(q,H,Z,Me);Mo(q,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,H!==null&&H.tag===6?(s(q,H.sibling),H=c(H,Z),H.return=q,q=H):(s(q,H),H=hc(Z,q.mode,Me),H.return=q,q=H),E(q)):s(q,H)}return Yt}var gs=rh(!0),sh=rh(!1),Eo=or(null),To=null,_s=null,Eu=null;function Tu(){Eu=_s=To=null}function wu(t){var i=Eo.current;Ot(Eo),t._currentValue=i}function Au(t,i,s){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===s)break;t=t.return}}function vs(t,i){To=t,Eu=_s=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Cn=!0),t.firstContext=null)}function Yn(t){var i=t._currentValue;if(Eu!==t)if(t={context:t,memoizedValue:i,next:null},_s===null){if(To===null)throw Error(n(308));_s=t,To.dependencies={lanes:0,firstContext:t}}else _s=_s.next=t;return i}var Ur=null;function Cu(t){Ur===null?Ur=[t]:Ur.push(t)}function ah(t,i,s,l){var c=i.interleaved;return c===null?(s.next=s,Cu(i)):(s.next=c.next,c.next=s),i.interleaved=s,Ui(t,l)}function Ui(t,i){t.lanes|=i;var s=t.alternate;for(s!==null&&(s.lanes|=i),s=t,t=t.return;t!==null;)t.childLanes|=i,s=t.alternate,s!==null&&(s.childLanes|=i),s=t,t=t.return;return s.tag===3?s.stateNode:null}var cr=!1;function Ru(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function oh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Fi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function fr(t,i,s){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(yt&2)!==0){var c=l.pending;return c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i,Ui(t,s)}return c=l.interleaved,c===null?(i.next=i,Cu(l)):(i.next=c.next,c.next=i),l.interleaved=i,Ui(t,s)}function wo(t,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,wt(t,s)}}function lh(t,i){var s=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var c=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var E={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};d===null?c=d=E:d=d.next=E,s=s.next}while(s!==null);d===null?c=d=i:d=d.next=i}else c=d=i;s={baseState:l.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:l.shared,effects:l.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=i:t.next=i,s.lastBaseUpdate=i}function Ao(t,i,s,l){var c=t.updateQueue;cr=!1;var d=c.firstBaseUpdate,E=c.lastBaseUpdate,L=c.shared.pending;if(L!==null){c.shared.pending=null;var O=L,re=O.next;O.next=null,E===null?d=re:E.next=re,E=O;var _e=t.alternate;_e!==null&&(_e=_e.updateQueue,L=_e.lastBaseUpdate,L!==E&&(L===null?_e.firstBaseUpdate=re:L.next=re,_e.lastBaseUpdate=O))}if(d!==null){var ve=c.baseState;E=0,_e=re=O=null,L=d;do{var ge=L.lane,Ie=L.eventTime;if((l&ge)===ge){_e!==null&&(_e=_e.next={eventTime:Ie,lane:0,tag:L.tag,payload:L.payload,callback:L.callback,next:null});e:{var ze=t,Xe=L;switch(ge=i,Ie=s,Xe.tag){case 1:if(ze=Xe.payload,typeof ze=="function"){ve=ze.call(Ie,ve,ge);break e}ve=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=Xe.payload,ge=typeof ze=="function"?ze.call(Ie,ve,ge):ze,ge==null)break e;ve=le({},ve,ge);break e;case 2:cr=!0}}L.callback!==null&&L.lane!==0&&(t.flags|=64,ge=c.effects,ge===null?c.effects=[L]:ge.push(L))}else Ie={eventTime:Ie,lane:ge,tag:L.tag,payload:L.payload,callback:L.callback,next:null},_e===null?(re=_e=Ie,O=ve):_e=_e.next=Ie,E|=ge;if(L=L.next,L===null){if(L=c.shared.pending,L===null)break;ge=L,L=ge.next,ge.next=null,c.lastBaseUpdate=ge,c.shared.pending=null}}while(!0);if(_e===null&&(O=ve),c.baseState=O,c.firstBaseUpdate=re,c.lastBaseUpdate=_e,i=c.shared.interleaved,i!==null){c=i;do E|=c.lane,c=c.next;while(c!==i)}else d===null&&(c.shared.lanes=0);Br|=E,t.lanes=E,t.memoizedState=ve}}function uh(t,i,s){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],c=l.callback;if(c!==null){if(l.callback=null,l=s,typeof c!="function")throw Error(n(191,c));c.call(l)}}}var ga={},mi=or(ga),_a=or(ga),va=or(ga);function Fr(t){if(t===ga)throw Error(n(174));return t}function Pu(t,i){switch(Nt(va,i),Nt(_a,t),Nt(mi,ga),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:me(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=me(i,t)}Ot(mi),Nt(mi,i)}function xs(){Ot(mi),Ot(_a),Ot(va)}function ch(t){Fr(va.current);var i=Fr(mi.current),s=me(i,t.type);i!==s&&(Nt(_a,t),Nt(mi,s))}function bu(t){_a.current===t&&(Ot(mi),Ot(_a))}var zt=or(0);function Co(t){for(var i=t;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Du=[];function Lu(){for(var t=0;t<Du.length;t++)Du[t]._workInProgressVersionPrimary=null;Du.length=0}var Ro=D.ReactCurrentDispatcher,Iu=D.ReactCurrentBatchConfig,Or=0,Vt=null,Zt=null,tn=null,Po=!1,xa=!1,Sa=0,m_=0;function cn(){throw Error(n(321))}function Nu(t,i){if(i===null)return!1;for(var s=0;s<i.length&&s<t.length;s++)if(!ti(t[s],i[s]))return!1;return!0}function Uu(t,i,s,l,c,d){if(Or=d,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=t===null||t.memoizedState===null?x_:S_,t=s(l,c),xa){d=0;do{if(xa=!1,Sa=0,25<=d)throw Error(n(301));d+=1,tn=Zt=null,i.updateQueue=null,Ro.current=y_,t=s(l,c)}while(xa)}if(Ro.current=Lo,i=Zt!==null&&Zt.next!==null,Or=0,tn=Zt=Vt=null,Po=!1,i)throw Error(n(300));return t}function Fu(){var t=Sa!==0;return Sa=0,t}function gi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Vt.memoizedState=tn=t:tn=tn.next=t,tn}function qn(){if(Zt===null){var t=Vt.alternate;t=t!==null?t.memoizedState:null}else t=Zt.next;var i=tn===null?Vt.memoizedState:tn.next;if(i!==null)tn=i,Zt=t;else{if(t===null)throw Error(n(310));Zt=t,t={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},tn===null?Vt.memoizedState=tn=t:tn=tn.next=t}return tn}function ya(t,i){return typeof i=="function"?i(t):i}function Ou(t){var i=qn(),s=i.queue;if(s===null)throw Error(n(311));s.lastRenderedReducer=t;var l=Zt,c=l.baseQueue,d=s.pending;if(d!==null){if(c!==null){var E=c.next;c.next=d.next,d.next=E}l.baseQueue=c=d,s.pending=null}if(c!==null){d=c.next,l=l.baseState;var L=E=null,O=null,re=d;do{var _e=re.lane;if((Or&_e)===_e)O!==null&&(O=O.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),l=re.hasEagerState?re.eagerState:t(l,re.action);else{var ve={lane:_e,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};O===null?(L=O=ve,E=l):O=O.next=ve,Vt.lanes|=_e,Br|=_e}re=re.next}while(re!==null&&re!==d);O===null?E=l:O.next=L,ti(l,i.memoizedState)||(Cn=!0),i.memoizedState=l,i.baseState=E,i.baseQueue=O,s.lastRenderedState=l}if(t=s.interleaved,t!==null){c=t;do d=c.lane,Vt.lanes|=d,Br|=d,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[i.memoizedState,s.dispatch]}function Bu(t){var i=qn(),s=i.queue;if(s===null)throw Error(n(311));s.lastRenderedReducer=t;var l=s.dispatch,c=s.pending,d=i.memoizedState;if(c!==null){s.pending=null;var E=c=c.next;do d=t(d,E.action),E=E.next;while(E!==c);ti(d,i.memoizedState)||(Cn=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),s.lastRenderedState=d}return[d,l]}function fh(){}function dh(t,i){var s=Vt,l=qn(),c=i(),d=!ti(l.memoizedState,c);if(d&&(l.memoizedState=c,Cn=!0),l=l.queue,ku(mh.bind(null,s,l,t),[t]),l.getSnapshot!==i||d||tn!==null&&tn.memoizedState.tag&1){if(s.flags|=2048,Ma(9,ph.bind(null,s,l,c,i),void 0,null),nn===null)throw Error(n(349));(Or&30)!==0||hh(s,i,c)}return c}function hh(t,i,s){t.flags|=16384,t={getSnapshot:i,value:s},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[t]):(s=i.stores,s===null?i.stores=[t]:s.push(t))}function ph(t,i,s,l){i.value=s,i.getSnapshot=l,gh(i)&&_h(t)}function mh(t,i,s){return s(function(){gh(i)&&_h(t)})}function gh(t){var i=t.getSnapshot;t=t.value;try{var s=i();return!ti(t,s)}catch{return!0}}function _h(t){var i=Ui(t,1);i!==null&&ai(i,t,1,-1)}function vh(t){var i=gi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},i.queue=t,t=t.dispatch=v_.bind(null,Vt,t),[i.memoizedState,t]}function Ma(t,i,s,l){return t={tag:t,create:i,destroy:s,deps:l,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=t.next=t):(s=i.lastEffect,s===null?i.lastEffect=t.next=t:(l=s.next,s.next=t,t.next=l,i.lastEffect=t)),t}function xh(){return qn().memoizedState}function bo(t,i,s,l){var c=gi();Vt.flags|=t,c.memoizedState=Ma(1|i,s,void 0,l===void 0?null:l)}function Do(t,i,s,l){var c=qn();l=l===void 0?null:l;var d=void 0;if(Zt!==null){var E=Zt.memoizedState;if(d=E.destroy,l!==null&&Nu(l,E.deps)){c.memoizedState=Ma(i,s,d,l);return}}Vt.flags|=t,c.memoizedState=Ma(1|i,s,d,l)}function Sh(t,i){return bo(8390656,8,t,i)}function ku(t,i){return Do(2048,8,t,i)}function yh(t,i){return Do(4,2,t,i)}function Mh(t,i){return Do(4,4,t,i)}function Eh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Th(t,i,s){return s=s!=null?s.concat([t]):null,Do(4,4,Eh.bind(null,i,t),s)}function zu(){}function wh(t,i){var s=qn();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&Nu(i,l[1])?l[0]:(s.memoizedState=[t,i],t)}function Ah(t,i){var s=qn();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&Nu(i,l[1])?l[0]:(t=t(),s.memoizedState=[t,i],t)}function Ch(t,i,s){return(Or&21)===0?(t.baseState&&(t.baseState=!1,Cn=!0),t.memoizedState=s):(ti(s,i)||(s=En(),Vt.lanes|=s,Br|=s,t.baseState=!0),i)}function g_(t,i){var s=rt;rt=s!==0&&4>s?s:4,t(!0);var l=Iu.transition;Iu.transition={};try{t(!1),i()}finally{rt=s,Iu.transition=l}}function Rh(){return qn().memoizedState}function __(t,i,s){var l=mr(t);if(s={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null},Ph(t))bh(i,s);else if(s=ah(t,i,s,l),s!==null){var c=xn();ai(s,t,l,c),Dh(s,i,l)}}function v_(t,i,s){var l=mr(t),c={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null};if(Ph(t))bh(i,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var E=i.lastRenderedState,L=d(E,s);if(c.hasEagerState=!0,c.eagerState=L,ti(L,E)){var O=i.interleaved;O===null?(c.next=c,Cu(i)):(c.next=O.next,O.next=c),i.interleaved=c;return}}catch{}finally{}s=ah(t,i,c,l),s!==null&&(c=xn(),ai(s,t,l,c),Dh(s,i,l))}}function Ph(t){var i=t.alternate;return t===Vt||i!==null&&i===Vt}function bh(t,i){xa=Po=!0;var s=t.pending;s===null?i.next=i:(i.next=s.next,s.next=i),t.pending=i}function Dh(t,i,s){if((s&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,wt(t,s)}}var Lo={readContext:Yn,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useInsertionEffect:cn,useLayoutEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useMutableSource:cn,useSyncExternalStore:cn,useId:cn,unstable_isNewReconciler:!1},x_={readContext:Yn,useCallback:function(t,i){return gi().memoizedState=[t,i===void 0?null:i],t},useContext:Yn,useEffect:Sh,useImperativeHandle:function(t,i,s){return s=s!=null?s.concat([t]):null,bo(4194308,4,Eh.bind(null,i,t),s)},useLayoutEffect:function(t,i){return bo(4194308,4,t,i)},useInsertionEffect:function(t,i){return bo(4,2,t,i)},useMemo:function(t,i){var s=gi();return i=i===void 0?null:i,t=t(),s.memoizedState=[t,i],t},useReducer:function(t,i,s){var l=gi();return i=s!==void 0?s(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=__.bind(null,Vt,t),[l.memoizedState,t]},useRef:function(t){var i=gi();return t={current:t},i.memoizedState=t},useState:vh,useDebugValue:zu,useDeferredValue:function(t){return gi().memoizedState=t},useTransition:function(){var t=vh(!1),i=t[0];return t=g_.bind(null,t[1]),gi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,s){var l=Vt,c=gi();if(kt){if(s===void 0)throw Error(n(407));s=s()}else{if(s=i(),nn===null)throw Error(n(349));(Or&30)!==0||hh(l,i,s)}c.memoizedState=s;var d={value:s,getSnapshot:i};return c.queue=d,Sh(mh.bind(null,l,d,t),[t]),l.flags|=2048,Ma(9,ph.bind(null,l,d,s,i),void 0,null),s},useId:function(){var t=gi(),i=nn.identifierPrefix;if(kt){var s=Ni,l=Ii;s=(l&~(1<<32-Qe(l)-1)).toString(32)+s,i=":"+i+"R"+s,s=Sa++,0<s&&(i+="H"+s.toString(32)),i+=":"}else s=m_++,i=":"+i+"r"+s.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},S_={readContext:Yn,useCallback:wh,useContext:Yn,useEffect:ku,useImperativeHandle:Th,useInsertionEffect:yh,useLayoutEffect:Mh,useMemo:Ah,useReducer:Ou,useRef:xh,useState:function(){return Ou(ya)},useDebugValue:zu,useDeferredValue:function(t){var i=qn();return Ch(i,Zt.memoizedState,t)},useTransition:function(){var t=Ou(ya)[0],i=qn().memoizedState;return[t,i]},useMutableSource:fh,useSyncExternalStore:dh,useId:Rh,unstable_isNewReconciler:!1},y_={readContext:Yn,useCallback:wh,useContext:Yn,useEffect:ku,useImperativeHandle:Th,useInsertionEffect:yh,useLayoutEffect:Mh,useMemo:Ah,useReducer:Bu,useRef:xh,useState:function(){return Bu(ya)},useDebugValue:zu,useDeferredValue:function(t){var i=qn();return Zt===null?i.memoizedState=t:Ch(i,Zt.memoizedState,t)},useTransition:function(){var t=Bu(ya)[0],i=qn().memoizedState;return[t,i]},useMutableSource:fh,useSyncExternalStore:dh,useId:Rh,unstable_isNewReconciler:!1};function ii(t,i){if(t&&t.defaultProps){i=le({},i),t=t.defaultProps;for(var s in t)i[s]===void 0&&(i[s]=t[s]);return i}return i}function Vu(t,i,s,l){i=t.memoizedState,s=s(l,i),s=s==null?i:le({},i,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Io={isMounted:function(t){return(t=t._reactInternals)?hi(t)===t:!1},enqueueSetState:function(t,i,s){t=t._reactInternals;var l=xn(),c=mr(t),d=Fi(l,c);d.payload=i,s!=null&&(d.callback=s),i=fr(t,d,c),i!==null&&(ai(i,t,c,l),wo(i,t,c))},enqueueReplaceState:function(t,i,s){t=t._reactInternals;var l=xn(),c=mr(t),d=Fi(l,c);d.tag=1,d.payload=i,s!=null&&(d.callback=s),i=fr(t,d,c),i!==null&&(ai(i,t,c,l),wo(i,t,c))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var s=xn(),l=mr(t),c=Fi(s,l);c.tag=2,i!=null&&(c.callback=i),i=fr(t,c,l),i!==null&&(ai(i,t,l,s),wo(i,t,l))}};function Lh(t,i,s,l,c,d,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,d,E):i.prototype&&i.prototype.isPureReactComponent?!la(s,l)||!la(c,d):!0}function Ih(t,i,s){var l=!1,c=lr,d=i.contextType;return typeof d=="object"&&d!==null?d=Yn(d):(c=An(i)?Lr:un.current,l=i.contextTypes,d=(l=l!=null)?ds(t,c):lr),i=new i(s,d),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Io,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=d),i}function Nh(t,i,s,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==t&&Io.enqueueReplaceState(i,i.state,null)}function Hu(t,i,s,l){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},Ru(t);var d=i.contextType;typeof d=="object"&&d!==null?c.context=Yn(d):(d=An(i)?Lr:un.current,c.context=ds(t,d)),c.state=t.memoizedState,d=i.getDerivedStateFromProps,typeof d=="function"&&(Vu(t,i,d,s),c.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(i=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),i!==c.state&&Io.enqueueReplaceState(c,c.state,null),Ao(t,s,c,l),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function Ss(t,i){try{var s="",l=i;do s+=$e(l),l=l.return;while(l);var c=s}catch(d){c=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:i,stack:c,digest:null}}function Gu(t,i,s){return{value:t,source:null,stack:s??null,digest:i??null}}function Wu(t,i){try{console.error(i.value)}catch(s){setTimeout(function(){throw s})}}var M_=typeof WeakMap=="function"?WeakMap:Map;function Uh(t,i,s){s=Fi(-1,s),s.tag=3,s.payload={element:null};var l=i.value;return s.callback=function(){zo||(zo=!0,sc=l),Wu(t,i)},s}function Fh(t,i,s){s=Fi(-1,s),s.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var c=i.value;s.payload=function(){return l(c)},s.callback=function(){Wu(t,i)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(s.callback=function(){Wu(t,i),typeof l!="function"&&(hr===null?hr=new Set([this]):hr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),s}function Oh(t,i,s){var l=t.pingCache;if(l===null){l=t.pingCache=new M_;var c=new Set;l.set(i,c)}else c=l.get(i),c===void 0&&(c=new Set,l.set(i,c));c.has(s)||(c.add(s),t=F_.bind(null,t,i,s),i.then(t,t))}function Bh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function kh(t,i,s,l,c){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(i=Fi(-1,1),i.tag=2,fr(s,i,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var E_=D.ReactCurrentOwner,Cn=!1;function vn(t,i,s,l){i.child=t===null?sh(i,null,s,l):gs(i,t.child,s,l)}function zh(t,i,s,l,c){s=s.render;var d=i.ref;return vs(i,c),l=Uu(t,i,s,l,d,c),s=Fu(),t!==null&&!Cn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~c,Oi(t,i,c)):(kt&&s&&vu(i),i.flags|=1,vn(t,i,l,c),i.child)}function Vh(t,i,s,l,c){if(t===null){var d=s.type;return typeof d=="function"&&!dc(d)&&d.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(i.tag=15,i.type=d,Hh(t,i,d,l,c)):(t=Yo(s.type,null,l,i,i.mode,c),t.ref=i.ref,t.return=i,i.child=t)}if(d=t.child,(t.lanes&c)===0){var E=d.memoizedProps;if(s=s.compare,s=s!==null?s:la,s(E,l)&&t.ref===i.ref)return Oi(t,i,c)}return i.flags|=1,t=_r(d,l),t.ref=i.ref,t.return=i,i.child=t}function Hh(t,i,s,l,c){if(t!==null){var d=t.memoizedProps;if(la(d,l)&&t.ref===i.ref)if(Cn=!1,i.pendingProps=l=d,(t.lanes&c)!==0)(t.flags&131072)!==0&&(Cn=!0);else return i.lanes=t.lanes,Oi(t,i,c)}return Xu(t,i,s,l,c)}function Gh(t,i,s){var l=i.pendingProps,c=l.children,d=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Ms,Bn),Bn|=s;else{if((s&1073741824)===0)return t=d!==null?d.baseLanes|s:s,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Nt(Ms,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=d!==null?d.baseLanes:s,Nt(Ms,Bn),Bn|=l}else d!==null?(l=d.baseLanes|s,i.memoizedState=null):l=s,Nt(Ms,Bn),Bn|=l;return vn(t,i,c,s),i.child}function Wh(t,i){var s=i.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(i.flags|=512,i.flags|=2097152)}function Xu(t,i,s,l,c){var d=An(s)?Lr:un.current;return d=ds(i,d),vs(i,c),s=Uu(t,i,s,l,d,c),l=Fu(),t!==null&&!Cn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~c,Oi(t,i,c)):(kt&&l&&vu(i),i.flags|=1,vn(t,i,s,c),i.child)}function Xh(t,i,s,l,c){if(An(s)){var d=!0;_o(i)}else d=!1;if(vs(i,c),i.stateNode===null)Uo(t,i),Ih(i,s,l),Hu(i,s,l,c),l=!0;else if(t===null){var E=i.stateNode,L=i.memoizedProps;E.props=L;var O=E.context,re=s.contextType;typeof re=="object"&&re!==null?re=Yn(re):(re=An(s)?Lr:un.current,re=ds(i,re));var _e=s.getDerivedStateFromProps,ve=typeof _e=="function"||typeof E.getSnapshotBeforeUpdate=="function";ve||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(L!==l||O!==re)&&Nh(i,E,l,re),cr=!1;var ge=i.memoizedState;E.state=ge,Ao(i,l,E,c),O=i.memoizedState,L!==l||ge!==O||wn.current||cr?(typeof _e=="function"&&(Vu(i,s,_e,l),O=i.memoizedState),(L=cr||Lh(i,s,L,l,ge,O,re))?(ve||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=O),E.props=l,E.state=O,E.context=re,l=L):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{E=i.stateNode,oh(t,i),L=i.memoizedProps,re=i.type===i.elementType?L:ii(i.type,L),E.props=re,ve=i.pendingProps,ge=E.context,O=s.contextType,typeof O=="object"&&O!==null?O=Yn(O):(O=An(s)?Lr:un.current,O=ds(i,O));var Ie=s.getDerivedStateFromProps;(_e=typeof Ie=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(L!==ve||ge!==O)&&Nh(i,E,l,O),cr=!1,ge=i.memoizedState,E.state=ge,Ao(i,l,E,c);var ze=i.memoizedState;L!==ve||ge!==ze||wn.current||cr?(typeof Ie=="function"&&(Vu(i,s,Ie,l),ze=i.memoizedState),(re=cr||Lh(i,s,re,l,ge,ze,O)||!1)?(_e||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(l,ze,O),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(l,ze,O)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||L===t.memoizedProps&&ge===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||L===t.memoizedProps&&ge===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ze),E.props=l,E.state=ze,E.context=O,l=re):(typeof E.componentDidUpdate!="function"||L===t.memoizedProps&&ge===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||L===t.memoizedProps&&ge===t.memoizedState||(i.flags|=1024),l=!1)}return Yu(t,i,s,l,d,c)}function Yu(t,i,s,l,c,d){Wh(t,i);var E=(i.flags&128)!==0;if(!l&&!E)return c&&$d(i,s,!1),Oi(t,i,d);l=i.stateNode,E_.current=i;var L=E&&typeof s.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&E?(i.child=gs(i,t.child,null,d),i.child=gs(i,null,L,d)):vn(t,i,L,d),i.memoizedState=l.state,c&&$d(i,s,!0),i.child}function Yh(t){var i=t.stateNode;i.pendingContext?jd(t,i.pendingContext,i.pendingContext!==i.context):i.context&&jd(t,i.context,!1),Pu(t,i.containerInfo)}function qh(t,i,s,l,c){return ms(),Mu(c),i.flags|=256,vn(t,i,s,l),i.child}var qu={dehydrated:null,treeContext:null,retryLane:0};function ju(t){return{baseLanes:t,cachePool:null,transitions:null}}function jh(t,i,s){var l=i.pendingProps,c=zt.current,d=!1,E=(i.flags&128)!==0,L;if((L=E)||(L=t!==null&&t.memoizedState===null?!1:(c&2)!==0),L?(d=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),Nt(zt,c&1),t===null)return yu(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=l.children,t=l.fallback,d?(l=i.mode,d=i.child,E={mode:"hidden",children:E},(l&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=E):d=qo(E,l,0,null),t=Hr(t,l,s,null),d.return=i,t.return=i,d.sibling=t,i.child=d,i.child.memoizedState=ju(s),i.memoizedState=qu,t):Ku(i,E));if(c=t.memoizedState,c!==null&&(L=c.dehydrated,L!==null))return T_(t,i,E,l,L,c,s);if(d){d=l.fallback,E=i.mode,c=t.child,L=c.sibling;var O={mode:"hidden",children:l.children};return(E&1)===0&&i.child!==c?(l=i.child,l.childLanes=0,l.pendingProps=O,i.deletions=null):(l=_r(c,O),l.subtreeFlags=c.subtreeFlags&14680064),L!==null?d=_r(L,d):(d=Hr(d,E,s,null),d.flags|=2),d.return=i,l.return=i,l.sibling=d,i.child=l,l=d,d=i.child,E=t.child.memoizedState,E=E===null?ju(s):{baseLanes:E.baseLanes|s,cachePool:null,transitions:E.transitions},d.memoizedState=E,d.childLanes=t.childLanes&~s,i.memoizedState=qu,l}return d=t.child,t=d.sibling,l=_r(d,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=s),l.return=i,l.sibling=null,t!==null&&(s=i.deletions,s===null?(i.deletions=[t],i.flags|=16):s.push(t)),i.child=l,i.memoizedState=null,l}function Ku(t,i){return i=qo({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function No(t,i,s,l){return l!==null&&Mu(l),gs(i,t.child,null,s),t=Ku(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function T_(t,i,s,l,c,d,E){if(s)return i.flags&256?(i.flags&=-257,l=Gu(Error(n(422))),No(t,i,E,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(d=l.fallback,c=i.mode,l=qo({mode:"visible",children:l.children},c,0,null),d=Hr(d,c,E,null),d.flags|=2,l.return=i,d.return=i,l.sibling=d,i.child=l,(i.mode&1)!==0&&gs(i,t.child,null,E),i.child.memoizedState=ju(E),i.memoizedState=qu,d);if((i.mode&1)===0)return No(t,i,E,null);if(c.data==="$!"){if(l=c.nextSibling&&c.nextSibling.dataset,l)var L=l.dgst;return l=L,d=Error(n(419)),l=Gu(d,l,void 0),No(t,i,E,l)}if(L=(E&t.childLanes)!==0,Cn||L){if(l=nn,l!==null){switch(E&-E){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(l.suspendedLanes|E))!==0?0:c,c!==0&&c!==d.retryLane&&(d.retryLane=c,Ui(t,c),ai(l,t,c,-1))}return fc(),l=Gu(Error(n(421))),No(t,i,E,l)}return c.data==="$?"?(i.flags|=128,i.child=t.child,i=O_.bind(null,t),c._reactRetry=i,null):(t=d.treeContext,On=ar(c.nextSibling),Fn=i,kt=!0,ni=null,t!==null&&(Wn[Xn++]=Ii,Wn[Xn++]=Ni,Wn[Xn++]=Ir,Ii=t.id,Ni=t.overflow,Ir=i),i=Ku(i,l.children),i.flags|=4096,i)}function Kh(t,i,s){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Au(t.return,i,s)}function $u(t,i,s,l,c){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:c}:(d.isBackwards=i,d.rendering=null,d.renderingStartTime=0,d.last=l,d.tail=s,d.tailMode=c)}function $h(t,i,s){var l=i.pendingProps,c=l.revealOrder,d=l.tail;if(vn(t,i,l.children,s),l=zt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kh(t,s,i);else if(t.tag===19)Kh(t,s,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Nt(zt,l),(i.mode&1)===0)i.memoizedState=null;else switch(c){case"forwards":for(s=i.child,c=null;s!==null;)t=s.alternate,t!==null&&Co(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=i.child,i.child=null):(c=s.sibling,s.sibling=null),$u(i,!1,c,s,d);break;case"backwards":for(s=null,c=i.child,i.child=null;c!==null;){if(t=c.alternate,t!==null&&Co(t)===null){i.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}$u(i,!0,s,null,d);break;case"together":$u(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Uo(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Oi(t,i,s){if(t!==null&&(i.dependencies=t.dependencies),Br|=i.lanes,(s&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,s=_r(t,t.pendingProps),i.child=s,s.return=i;t.sibling!==null;)t=t.sibling,s=s.sibling=_r(t,t.pendingProps),s.return=i;s.sibling=null}return i.child}function w_(t,i,s){switch(i.tag){case 3:Yh(i),ms();break;case 5:ch(i);break;case 1:An(i.type)&&_o(i);break;case 4:Pu(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,c=i.memoizedProps.value;Nt(Eo,l._currentValue),l._currentValue=c;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Nt(zt,zt.current&1),i.flags|=128,null):(s&i.child.childLanes)!==0?jh(t,i,s):(Nt(zt,zt.current&1),t=Oi(t,i,s),t!==null?t.sibling:null);Nt(zt,zt.current&1);break;case 19:if(l=(s&i.childLanes)!==0,(t.flags&128)!==0){if(l)return $h(t,i,s);i.flags|=128}if(c=i.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Nt(zt,zt.current),l)break;return null;case 22:case 23:return i.lanes=0,Gh(t,i,s)}return Oi(t,i,s)}var Zh,Zu,Qh,Jh;Zh=function(t,i){for(var s=i.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Zu=function(){},Qh=function(t,i,s,l){var c=t.memoizedProps;if(c!==l){t=i.stateNode,Fr(mi.current);var d=null;switch(s){case"input":c=vt(t,c),l=vt(t,l),d=[];break;case"select":c=le({},c,{value:void 0}),l=le({},l,{value:void 0}),d=[];break;case"textarea":c=He(t,c),l=He(t,l),d=[];break;default:typeof c.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=po)}Be(s,l);var E;s=null;for(re in c)if(!l.hasOwnProperty(re)&&c.hasOwnProperty(re)&&c[re]!=null)if(re==="style"){var L=c[re];for(E in L)L.hasOwnProperty(E)&&(s||(s={}),s[E]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?d||(d=[]):(d=d||[]).push(re,null));for(re in l){var O=l[re];if(L=c!=null?c[re]:void 0,l.hasOwnProperty(re)&&O!==L&&(O!=null||L!=null))if(re==="style")if(L){for(E in L)!L.hasOwnProperty(E)||O&&O.hasOwnProperty(E)||(s||(s={}),s[E]="");for(E in O)O.hasOwnProperty(E)&&L[E]!==O[E]&&(s||(s={}),s[E]=O[E])}else s||(d||(d=[]),d.push(re,s)),s=O;else re==="dangerouslySetInnerHTML"?(O=O?O.__html:void 0,L=L?L.__html:void 0,O!=null&&L!==O&&(d=d||[]).push(re,O)):re==="children"?typeof O!="string"&&typeof O!="number"||(d=d||[]).push(re,""+O):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(O!=null&&re==="onScroll"&&Ft("scroll",t),d||L===O||(d=[])):(d=d||[]).push(re,O))}s&&(d=d||[]).push("style",s);var re=d;(i.updateQueue=re)&&(i.flags|=4)}},Jh=function(t,i,s,l){s!==l&&(i.flags|=4)};function Ea(t,i){if(!kt)switch(t.tailMode){case"hidden":i=t.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function fn(t){var i=t.alternate!==null&&t.alternate.child===t.child,s=0,l=0;if(i)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,l|=c.subtreeFlags&14680064,l|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,l|=c.subtreeFlags,l|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=l,t.childLanes=s,i}function A_(t,i,s){var l=i.pendingProps;switch(xu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(i),null;case 1:return An(i.type)&&go(),fn(i),null;case 3:return l=i.stateNode,xs(),Ot(wn),Ot(un),Lu(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(yo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ni!==null&&(lc(ni),ni=null))),Zu(t,i),fn(i),null;case 5:bu(i);var c=Fr(va.current);if(s=i.type,t!==null&&i.stateNode!=null)Qh(t,i,s,l,c),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return fn(i),null}if(t=Fr(mi.current),yo(i)){l=i.stateNode,s=i.type;var d=i.memoizedProps;switch(l[pi]=i,l[ha]=d,t=(i.mode&1)!==0,s){case"dialog":Ft("cancel",l),Ft("close",l);break;case"iframe":case"object":case"embed":Ft("load",l);break;case"video":case"audio":for(c=0;c<ca.length;c++)Ft(ca[c],l);break;case"source":Ft("error",l);break;case"img":case"image":case"link":Ft("error",l),Ft("load",l);break;case"details":Ft("toggle",l);break;case"input":At(l,d),Ft("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!d.multiple},Ft("invalid",l);break;case"textarea":P(l,d),Ft("invalid",l)}Be(s,d),c=null;for(var E in d)if(d.hasOwnProperty(E)){var L=d[E];E==="children"?typeof L=="string"?l.textContent!==L&&(d.suppressHydrationWarning!==!0&&ho(l.textContent,L,t),c=["children",L]):typeof L=="number"&&l.textContent!==""+L&&(d.suppressHydrationWarning!==!0&&ho(l.textContent,L,t),c=["children",""+L]):o.hasOwnProperty(E)&&L!=null&&E==="onScroll"&&Ft("scroll",l)}switch(s){case"input":tt(l),B(l,d,!0);break;case"textarea":tt(l),G(l);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(l.onclick=po)}l=c,i.updateQueue=l,l!==null&&(i.flags|=4)}else{E=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=de(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=E.createElement(s,{is:l.is}):(t=E.createElement(s),s==="select"&&(E=t,l.multiple?E.multiple=!0:l.size&&(E.size=l.size))):t=E.createElementNS(t,s),t[pi]=i,t[ha]=l,Zh(t,i,!1,!1),i.stateNode=t;e:{switch(E=be(s,l),s){case"dialog":Ft("cancel",t),Ft("close",t),c=l;break;case"iframe":case"object":case"embed":Ft("load",t),c=l;break;case"video":case"audio":for(c=0;c<ca.length;c++)Ft(ca[c],t);c=l;break;case"source":Ft("error",t),c=l;break;case"img":case"image":case"link":Ft("error",t),Ft("load",t),c=l;break;case"details":Ft("toggle",t),c=l;break;case"input":At(t,l),c=vt(t,l),Ft("invalid",t);break;case"option":c=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},c=le({},l,{value:void 0}),Ft("invalid",t);break;case"textarea":P(t,l),c=He(t,l),Ft("invalid",t);break;default:c=l}Be(s,c),L=c;for(d in L)if(L.hasOwnProperty(d)){var O=L[d];d==="style"?Ee(t,O):d==="dangerouslySetInnerHTML"?(O=O?O.__html:void 0,O!=null&&Oe(t,O)):d==="children"?typeof O=="string"?(s!=="textarea"||O!=="")&&Te(t,O):typeof O=="number"&&Te(t,""+O):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(o.hasOwnProperty(d)?O!=null&&d==="onScroll"&&Ft("scroll",t):O!=null&&I(t,d,O,E))}switch(s){case"input":tt(t),B(t,l,!1);break;case"textarea":tt(t),G(t);break;case"option":l.value!=null&&t.setAttribute("value",""+he(l.value));break;case"select":t.multiple=!!l.multiple,d=l.value,d!=null?xt(t,!!l.multiple,d,!1):l.defaultValue!=null&&xt(t,!!l.multiple,l.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=po)}switch(s){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return fn(i),null;case 6:if(t&&i.stateNode!=null)Jh(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(s=Fr(va.current),Fr(mi.current),yo(i)){if(l=i.stateNode,s=i.memoizedProps,l[pi]=i,(d=l.nodeValue!==s)&&(t=Fn,t!==null))switch(t.tag){case 3:ho(l.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ho(l.nodeValue,s,(t.mode&1)!==0)}d&&(i.flags|=4)}else l=(s.nodeType===9?s:s.ownerDocument).createTextNode(l),l[pi]=i,i.stateNode=l}return fn(i),null;case 13:if(Ot(zt),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)nh(),ms(),i.flags|=98560,d=!1;else if(d=yo(i),l!==null&&l.dehydrated!==null){if(t===null){if(!d)throw Error(n(318));if(d=i.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(n(317));d[pi]=i}else ms(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),d=!1}else ni!==null&&(lc(ni),ni=null),d=!0;if(!d)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=s,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(zt.current&1)!==0?Qt===0&&(Qt=3):fc())),i.updateQueue!==null&&(i.flags|=4),fn(i),null);case 4:return xs(),Zu(t,i),t===null&&fa(i.stateNode.containerInfo),fn(i),null;case 10:return wu(i.type._context),fn(i),null;case 17:return An(i.type)&&go(),fn(i),null;case 19:if(Ot(zt),d=i.memoizedState,d===null)return fn(i),null;if(l=(i.flags&128)!==0,E=d.rendering,E===null)if(l)Ea(d,!1);else{if(Qt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=Co(t),E!==null){for(i.flags|=128,Ea(d,!1),l=E.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=s,s=i.child;s!==null;)d=s,t=l,d.flags&=14680066,E=d.alternate,E===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=E.childLanes,d.lanes=E.lanes,d.child=E.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=E.memoizedProps,d.memoizedState=E.memoizedState,d.updateQueue=E.updateQueue,d.type=E.type,t=E.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return Nt(zt,zt.current&1|2),i.child}t=t.sibling}d.tail!==null&&w()>Es&&(i.flags|=128,l=!0,Ea(d,!1),i.lanes=4194304)}else{if(!l)if(t=Co(E),t!==null){if(i.flags|=128,l=!0,s=t.updateQueue,s!==null&&(i.updateQueue=s,i.flags|=4),Ea(d,!0),d.tail===null&&d.tailMode==="hidden"&&!E.alternate&&!kt)return fn(i),null}else 2*w()-d.renderingStartTime>Es&&s!==1073741824&&(i.flags|=128,l=!0,Ea(d,!1),i.lanes=4194304);d.isBackwards?(E.sibling=i.child,i.child=E):(s=d.last,s!==null?s.sibling=E:i.child=E,d.last=E)}return d.tail!==null?(i=d.tail,d.rendering=i,d.tail=i.sibling,d.renderingStartTime=w(),i.sibling=null,s=zt.current,Nt(zt,l?s&1|2:s&1),i):(fn(i),null);case 22:case 23:return cc(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(fn(i),i.subtreeFlags&6&&(i.flags|=8192)):fn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function C_(t,i){switch(xu(i),i.tag){case 1:return An(i.type)&&go(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return xs(),Ot(wn),Ot(un),Lu(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return bu(i),null;case 13:if(Ot(zt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ms()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Ot(zt),null;case 4:return xs(),null;case 10:return wu(i.type._context),null;case 22:case 23:return cc(),null;case 24:return null;default:return null}}var Fo=!1,dn=!1,R_=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function ys(t,i){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(l){Ht(t,i,l)}else s.current=null}function Qu(t,i,s){try{s()}catch(l){Ht(t,i,l)}}var ep=!1;function P_(t,i){if(cu=to,t=Ld(),nu(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break e}var E=0,L=-1,O=-1,re=0,_e=0,ve=t,ge=null;t:for(;;){for(var Ie;ve!==s||c!==0&&ve.nodeType!==3||(L=E+c),ve!==d||l!==0&&ve.nodeType!==3||(O=E+l),ve.nodeType===3&&(E+=ve.nodeValue.length),(Ie=ve.firstChild)!==null;)ge=ve,ve=Ie;for(;;){if(ve===t)break t;if(ge===s&&++re===c&&(L=E),ge===d&&++_e===l&&(O=E),(Ie=ve.nextSibling)!==null)break;ve=ge,ge=ve.parentNode}ve=Ie}s=L===-1||O===-1?null:{start:L,end:O}}else s=null}s=s||{start:0,end:0}}else s=null;for(fu={focusedElem:t,selectionRange:s},to=!1,Fe=i;Fe!==null;)if(i=Fe,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Fe=t;else for(;Fe!==null;){i=Fe;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var Xe=ze.memoizedProps,Yt=ze.memoizedState,q=i.stateNode,H=q.getSnapshotBeforeUpdate(i.elementType===i.type?Xe:ii(i.type,Xe),Yt);q.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var Z=i.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Me){Ht(i,i.return,Me)}if(t=i.sibling,t!==null){t.return=i.return,Fe=t;break}Fe=i.return}return ze=ep,ep=!1,ze}function Ta(t,i,s){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var c=l=l.next;do{if((c.tag&t)===t){var d=c.destroy;c.destroy=void 0,d!==void 0&&Qu(i,s,d)}c=c.next}while(c!==l)}}function Oo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var l=s.create;s.destroy=l()}s=s.next}while(s!==i)}}function Ju(t){var i=t.ref;if(i!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof i=="function"?i(t):i.current=t}}function tp(t){var i=t.alternate;i!==null&&(t.alternate=null,tp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[pi],delete i[ha],delete i[mu],delete i[f_],delete i[d_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function np(t){return t.tag===5||t.tag===3||t.tag===4}function ip(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||np(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ec(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.nodeType===8?s.parentNode.insertBefore(t,i):s.insertBefore(t,i):(s.nodeType===8?(i=s.parentNode,i.insertBefore(t,s)):(i=s,i.appendChild(t)),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=po));else if(l!==4&&(t=t.child,t!==null))for(ec(t,i,s),t=t.sibling;t!==null;)ec(t,i,s),t=t.sibling}function tc(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.insertBefore(t,i):s.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(tc(t,i,s),t=t.sibling;t!==null;)tc(t,i,s),t=t.sibling}var an=null,ri=!1;function dr(t,i,s){for(s=s.child;s!==null;)rp(t,i,s),s=s.sibling}function rp(t,i,s){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(Ce,s)}catch{}switch(s.tag){case 5:dn||ys(s,i);case 6:var l=an,c=ri;an=null,dr(t,i,s),an=l,ri=c,an!==null&&(ri?(t=an,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):an.removeChild(s.stateNode));break;case 18:an!==null&&(ri?(t=an,s=s.stateNode,t.nodeType===8?pu(t.parentNode,s):t.nodeType===1&&pu(t,s),na(t)):pu(an,s.stateNode));break;case 4:l=an,c=ri,an=s.stateNode.containerInfo,ri=!0,dr(t,i,s),an=l,ri=c;break;case 0:case 11:case 14:case 15:if(!dn&&(l=s.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){c=l=l.next;do{var d=c,E=d.destroy;d=d.tag,E!==void 0&&((d&2)!==0||(d&4)!==0)&&Qu(s,i,E),c=c.next}while(c!==l)}dr(t,i,s);break;case 1:if(!dn&&(ys(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=s.memoizedProps,l.state=s.memoizedState,l.componentWillUnmount()}catch(L){Ht(s,i,L)}dr(t,i,s);break;case 21:dr(t,i,s);break;case 22:s.mode&1?(dn=(l=dn)||s.memoizedState!==null,dr(t,i,s),dn=l):dr(t,i,s);break;default:dr(t,i,s)}}function sp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new R_),i.forEach(function(l){var c=B_.bind(null,t,l);s.has(l)||(s.add(l),l.then(c,c))})}}function si(t,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];try{var d=t,E=i,L=E;e:for(;L!==null;){switch(L.tag){case 5:an=L.stateNode,ri=!1;break e;case 3:an=L.stateNode.containerInfo,ri=!0;break e;case 4:an=L.stateNode.containerInfo,ri=!0;break e}L=L.return}if(an===null)throw Error(n(160));rp(d,E,c),an=null,ri=!1;var O=c.alternate;O!==null&&(O.return=null),c.return=null}catch(re){Ht(c,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)ap(i,t),i=i.sibling}function ap(t,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(si(i,t),_i(t),l&4){try{Ta(3,t,t.return),Oo(3,t)}catch(Xe){Ht(t,t.return,Xe)}try{Ta(5,t,t.return)}catch(Xe){Ht(t,t.return,Xe)}}break;case 1:si(i,t),_i(t),l&512&&s!==null&&ys(s,s.return);break;case 5:if(si(i,t),_i(t),l&512&&s!==null&&ys(s,s.return),t.flags&32){var c=t.stateNode;try{Te(c,"")}catch(Xe){Ht(t,t.return,Xe)}}if(l&4&&(c=t.stateNode,c!=null)){var d=t.memoizedProps,E=s!==null?s.memoizedProps:d,L=t.type,O=t.updateQueue;if(t.updateQueue=null,O!==null)try{L==="input"&&d.type==="radio"&&d.name!=null&&lt(c,d),be(L,E);var re=be(L,d);for(E=0;E<O.length;E+=2){var _e=O[E],ve=O[E+1];_e==="style"?Ee(c,ve):_e==="dangerouslySetInnerHTML"?Oe(c,ve):_e==="children"?Te(c,ve):I(c,_e,ve,re)}switch(L){case"input":Ut(c,d);break;case"textarea":y(c,d);break;case"select":var ge=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!d.multiple;var Ie=d.value;Ie!=null?xt(c,!!d.multiple,Ie,!1):ge!==!!d.multiple&&(d.defaultValue!=null?xt(c,!!d.multiple,d.defaultValue,!0):xt(c,!!d.multiple,d.multiple?[]:"",!1))}c[ha]=d}catch(Xe){Ht(t,t.return,Xe)}}break;case 6:if(si(i,t),_i(t),l&4){if(t.stateNode===null)throw Error(n(162));c=t.stateNode,d=t.memoizedProps;try{c.nodeValue=d}catch(Xe){Ht(t,t.return,Xe)}}break;case 3:if(si(i,t),_i(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{na(i.containerInfo)}catch(Xe){Ht(t,t.return,Xe)}break;case 4:si(i,t),_i(t);break;case 13:si(i,t),_i(t),c=t.child,c.flags&8192&&(d=c.memoizedState!==null,c.stateNode.isHidden=d,!d||c.alternate!==null&&c.alternate.memoizedState!==null||(rc=w())),l&4&&sp(t);break;case 22:if(_e=s!==null&&s.memoizedState!==null,t.mode&1?(dn=(re=dn)||_e,si(i,t),dn=re):si(i,t),_i(t),l&8192){if(re=t.memoizedState!==null,(t.stateNode.isHidden=re)&&!_e&&(t.mode&1)!==0)for(Fe=t,_e=t.child;_e!==null;){for(ve=Fe=_e;Fe!==null;){switch(ge=Fe,Ie=ge.child,ge.tag){case 0:case 11:case 14:case 15:Ta(4,ge,ge.return);break;case 1:ys(ge,ge.return);var ze=ge.stateNode;if(typeof ze.componentWillUnmount=="function"){l=ge,s=ge.return;try{i=l,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(Xe){Ht(l,s,Xe)}}break;case 5:ys(ge,ge.return);break;case 22:if(ge.memoizedState!==null){up(ve);continue}}Ie!==null?(Ie.return=ge,Fe=Ie):up(ve)}_e=_e.sibling}e:for(_e=null,ve=t;;){if(ve.tag===5){if(_e===null){_e=ve;try{c=ve.stateNode,re?(d=c.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(L=ve.stateNode,O=ve.memoizedProps.style,E=O!=null&&O.hasOwnProperty("display")?O.display:null,L.style.display=xe("display",E))}catch(Xe){Ht(t,t.return,Xe)}}}else if(ve.tag===6){if(_e===null)try{ve.stateNode.nodeValue=re?"":ve.memoizedProps}catch(Xe){Ht(t,t.return,Xe)}}else if((ve.tag!==22&&ve.tag!==23||ve.memoizedState===null||ve===t)&&ve.child!==null){ve.child.return=ve,ve=ve.child;continue}if(ve===t)break e;for(;ve.sibling===null;){if(ve.return===null||ve.return===t)break e;_e===ve&&(_e=null),ve=ve.return}_e===ve&&(_e=null),ve.sibling.return=ve.return,ve=ve.sibling}}break;case 19:si(i,t),_i(t),l&4&&sp(t);break;case 21:break;default:si(i,t),_i(t)}}function _i(t){var i=t.flags;if(i&2){try{e:{for(var s=t.return;s!==null;){if(np(s)){var l=s;break e}s=s.return}throw Error(n(160))}switch(l.tag){case 5:var c=l.stateNode;l.flags&32&&(Te(c,""),l.flags&=-33);var d=ip(t);tc(t,d,c);break;case 3:case 4:var E=l.stateNode.containerInfo,L=ip(t);ec(t,L,E);break;default:throw Error(n(161))}}catch(O){Ht(t,t.return,O)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function b_(t,i,s){Fe=t,op(t)}function op(t,i,s){for(var l=(t.mode&1)!==0;Fe!==null;){var c=Fe,d=c.child;if(c.tag===22&&l){var E=c.memoizedState!==null||Fo;if(!E){var L=c.alternate,O=L!==null&&L.memoizedState!==null||dn;L=Fo;var re=dn;if(Fo=E,(dn=O)&&!re)for(Fe=c;Fe!==null;)E=Fe,O=E.child,E.tag===22&&E.memoizedState!==null?cp(c):O!==null?(O.return=E,Fe=O):cp(c);for(;d!==null;)Fe=d,op(d),d=d.sibling;Fe=c,Fo=L,dn=re}lp(t)}else(c.subtreeFlags&8772)!==0&&d!==null?(d.return=c,Fe=d):lp(t)}}function lp(t){for(;Fe!==null;){var i=Fe;if((i.flags&8772)!==0){var s=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:dn||Oo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!dn)if(s===null)l.componentDidMount();else{var c=i.elementType===i.type?s.memoizedProps:ii(i.type,s.memoizedProps);l.componentDidUpdate(c,s.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var d=i.updateQueue;d!==null&&uh(i,d,l);break;case 3:var E=i.updateQueue;if(E!==null){if(s=null,i.child!==null)switch(i.child.tag){case 5:s=i.child.stateNode;break;case 1:s=i.child.stateNode}uh(i,E,s)}break;case 5:var L=i.stateNode;if(s===null&&i.flags&4){s=L;var O=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":O.autoFocus&&s.focus();break;case"img":O.src&&(s.src=O.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var _e=re.memoizedState;if(_e!==null){var ve=_e.dehydrated;ve!==null&&na(ve)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}dn||i.flags&512&&Ju(i)}catch(ge){Ht(i,i.return,ge)}}if(i===t){Fe=null;break}if(s=i.sibling,s!==null){s.return=i.return,Fe=s;break}Fe=i.return}}function up(t){for(;Fe!==null;){var i=Fe;if(i===t){Fe=null;break}var s=i.sibling;if(s!==null){s.return=i.return,Fe=s;break}Fe=i.return}}function cp(t){for(;Fe!==null;){var i=Fe;try{switch(i.tag){case 0:case 11:case 15:var s=i.return;try{Oo(4,i)}catch(O){Ht(i,s,O)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var c=i.return;try{l.componentDidMount()}catch(O){Ht(i,c,O)}}var d=i.return;try{Ju(i)}catch(O){Ht(i,d,O)}break;case 5:var E=i.return;try{Ju(i)}catch(O){Ht(i,E,O)}}}catch(O){Ht(i,i.return,O)}if(i===t){Fe=null;break}var L=i.sibling;if(L!==null){L.return=i.return,Fe=L;break}Fe=i.return}}var D_=Math.ceil,Bo=D.ReactCurrentDispatcher,nc=D.ReactCurrentOwner,jn=D.ReactCurrentBatchConfig,yt=0,nn=null,Kt=null,on=0,Bn=0,Ms=or(0),Qt=0,wa=null,Br=0,ko=0,ic=0,Aa=null,Rn=null,rc=0,Es=1/0,Bi=null,zo=!1,sc=null,hr=null,Vo=!1,pr=null,Ho=0,Ca=0,ac=null,Go=-1,Wo=0;function xn(){return(yt&6)!==0?w():Go!==-1?Go:Go=w()}function mr(t){return(t.mode&1)===0?1:(yt&2)!==0&&on!==0?on&-on:p_.transition!==null?(Wo===0&&(Wo=En()),Wo):(t=rt,t!==0||(t=window.event,t=t===void 0?16:dd(t.type)),t)}function ai(t,i,s,l){if(50<Ca)throw Ca=0,ac=null,Error(n(185));Nn(t,s,l),((yt&2)===0||t!==nn)&&(t===nn&&((yt&2)===0&&(ko|=s),Qt===4&&gr(t,on)),Pn(t,l),s===1&&yt===0&&(i.mode&1)===0&&(Es=w()+500,vo&&ur()))}function Pn(t,i){var s=t.callbackNode;_n(t,i);var l=Wt(t,t===nn?on:0);if(l===0)s!==null&&Qa(s),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(s!=null&&Qa(s),i===1)t.tag===0?h_(dp.bind(null,t)):Zd(dp.bind(null,t)),u_(function(){(yt&6)===0&&ur()}),s=null;else{switch(ei(l)){case 1:s=se;break;case 4:s=J;break;case 16:s=K;break;case 536870912:s=Ne;break;default:s=K}s=Sp(s,fp.bind(null,t))}t.callbackPriority=i,t.callbackNode=s}}function fp(t,i){if(Go=-1,Wo=0,(yt&6)!==0)throw Error(n(327));var s=t.callbackNode;if(Ts()&&t.callbackNode!==s)return null;var l=Wt(t,t===nn?on:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Xo(t,l);else{i=l;var c=yt;yt|=2;var d=pp();(nn!==t||on!==i)&&(Bi=null,Es=w()+500,zr(t,i));do try{N_();break}catch(L){hp(t,L)}while(!0);Tu(),Bo.current=d,yt=c,Kt!==null?i=0:(nn=null,on=0,i=Qt)}if(i!==0){if(i===2&&(c=mt(t),c!==0&&(l=c,i=oc(t,c))),i===1)throw s=wa,zr(t,0),gr(t,l),Pn(t,w()),s;if(i===6)gr(t,l);else{if(c=t.current.alternate,(l&30)===0&&!L_(c)&&(i=Xo(t,l),i===2&&(d=mt(t),d!==0&&(l=d,i=oc(t,d))),i===1))throw s=wa,zr(t,0),gr(t,l),Pn(t,w()),s;switch(t.finishedWork=c,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Vr(t,Rn,Bi);break;case 3:if(gr(t,l),(l&130023424)===l&&(i=rc+500-w(),10<i)){if(Wt(t,0)!==0)break;if(c=t.suspendedLanes,(c&l)!==l){xn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=hu(Vr.bind(null,t,Rn,Bi),i);break}Vr(t,Rn,Bi);break;case 4:if(gr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,c=-1;0<l;){var E=31-Qe(l);d=1<<E,E=i[E],E>c&&(c=E),l&=~d}if(l=c,l=w()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*D_(l/1960))-l,10<l){t.timeoutHandle=hu(Vr.bind(null,t,Rn,Bi),l);break}Vr(t,Rn,Bi);break;case 5:Vr(t,Rn,Bi);break;default:throw Error(n(329))}}}return Pn(t,w()),t.callbackNode===s?fp.bind(null,t):null}function oc(t,i){var s=Aa;return t.current.memoizedState.isDehydrated&&(zr(t,i).flags|=256),t=Xo(t,i),t!==2&&(i=Rn,Rn=s,i!==null&&lc(i)),t}function lc(t){Rn===null?Rn=t:Rn.push.apply(Rn,t)}function L_(t){for(var i=t;;){if(i.flags&16384){var s=i.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var l=0;l<s.length;l++){var c=s[l],d=c.getSnapshot;c=c.value;try{if(!ti(d(),c))return!1}catch{return!1}}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function gr(t,i){for(i&=~ic,i&=~ko,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var s=31-Qe(i),l=1<<s;t[s]=-1,i&=~l}}function dp(t){if((yt&6)!==0)throw Error(n(327));Ts();var i=Wt(t,0);if((i&1)===0)return Pn(t,w()),null;var s=Xo(t,i);if(t.tag!==0&&s===2){var l=mt(t);l!==0&&(i=l,s=oc(t,l))}if(s===1)throw s=wa,zr(t,0),gr(t,i),Pn(t,w()),s;if(s===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Vr(t,Rn,Bi),Pn(t,w()),null}function uc(t,i){var s=yt;yt|=1;try{return t(i)}finally{yt=s,yt===0&&(Es=w()+500,vo&&ur())}}function kr(t){pr!==null&&pr.tag===0&&(yt&6)===0&&Ts();var i=yt;yt|=1;var s=jn.transition,l=rt;try{if(jn.transition=null,rt=1,t)return t()}finally{rt=l,jn.transition=s,yt=i,(yt&6)===0&&ur()}}function cc(){Bn=Ms.current,Ot(Ms)}function zr(t,i){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,l_(s)),Kt!==null)for(s=Kt.return;s!==null;){var l=s;switch(xu(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&go();break;case 3:xs(),Ot(wn),Ot(un),Lu();break;case 5:bu(l);break;case 4:xs();break;case 13:Ot(zt);break;case 19:Ot(zt);break;case 10:wu(l.type._context);break;case 22:case 23:cc()}s=s.return}if(nn=t,Kt=t=_r(t.current,null),on=Bn=i,Qt=0,wa=null,ic=ko=Br=0,Rn=Aa=null,Ur!==null){for(i=0;i<Ur.length;i++)if(s=Ur[i],l=s.interleaved,l!==null){s.interleaved=null;var c=l.next,d=s.pending;if(d!==null){var E=d.next;d.next=c,l.next=E}s.pending=l}Ur=null}return t}function hp(t,i){do{var s=Kt;try{if(Tu(),Ro.current=Lo,Po){for(var l=Vt.memoizedState;l!==null;){var c=l.queue;c!==null&&(c.pending=null),l=l.next}Po=!1}if(Or=0,tn=Zt=Vt=null,xa=!1,Sa=0,nc.current=null,s===null||s.return===null){Qt=1,wa=i,Kt=null;break}e:{var d=t,E=s.return,L=s,O=i;if(i=on,L.flags|=32768,O!==null&&typeof O=="object"&&typeof O.then=="function"){var re=O,_e=L,ve=_e.tag;if((_e.mode&1)===0&&(ve===0||ve===11||ve===15)){var ge=_e.alternate;ge?(_e.updateQueue=ge.updateQueue,_e.memoizedState=ge.memoizedState,_e.lanes=ge.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Ie=Bh(E);if(Ie!==null){Ie.flags&=-257,kh(Ie,E,L,d,i),Ie.mode&1&&Oh(d,re,i),i=Ie,O=re;var ze=i.updateQueue;if(ze===null){var Xe=new Set;Xe.add(O),i.updateQueue=Xe}else ze.add(O);break e}else{if((i&1)===0){Oh(d,re,i),fc();break e}O=Error(n(426))}}else if(kt&&L.mode&1){var Yt=Bh(E);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),kh(Yt,E,L,d,i),Mu(Ss(O,L));break e}}d=O=Ss(O,L),Qt!==4&&(Qt=2),Aa===null?Aa=[d]:Aa.push(d),d=E;do{switch(d.tag){case 3:d.flags|=65536,i&=-i,d.lanes|=i;var q=Uh(d,O,i);lh(d,q);break e;case 1:L=O;var H=d.type,Z=d.stateNode;if((d.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(hr===null||!hr.has(Z)))){d.flags|=65536,i&=-i,d.lanes|=i;var Me=Fh(d,L,i);lh(d,Me);break e}}d=d.return}while(d!==null)}gp(s)}catch(je){i=je,Kt===s&&s!==null&&(Kt=s=s.return);continue}break}while(!0)}function pp(){var t=Bo.current;return Bo.current=Lo,t===null?Lo:t}function fc(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),nn===null||(Br&268435455)===0&&(ko&268435455)===0||gr(nn,on)}function Xo(t,i){var s=yt;yt|=2;var l=pp();(nn!==t||on!==i)&&(Bi=null,zr(t,i));do try{I_();break}catch(c){hp(t,c)}while(!0);if(Tu(),yt=s,Bo.current=l,Kt!==null)throw Error(n(261));return nn=null,on=0,Qt}function I_(){for(;Kt!==null;)mp(Kt)}function N_(){for(;Kt!==null&&!Hl();)mp(Kt)}function mp(t){var i=xp(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?gp(t):Kt=i,nc.current=null}function gp(t){var i=t;do{var s=i.alternate;if(t=i.return,(i.flags&32768)===0){if(s=A_(s,i,Bn),s!==null){Kt=s;return}}else{if(s=C_(s,i),s!==null){s.flags&=32767,Kt=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=t}while(i!==null);Qt===0&&(Qt=5)}function Vr(t,i,s){var l=rt,c=jn.transition;try{jn.transition=null,rt=1,U_(t,i,s,l)}finally{jn.transition=c,rt=l}return null}function U_(t,i,s,l){do Ts();while(pr!==null);if((yt&6)!==0)throw Error(n(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var d=s.lanes|s.childLanes;if(Ji(t,d),t===nn&&(Kt=nn=null,on=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Vo||(Vo=!0,Sp(K,function(){return Ts(),null})),d=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||d){d=jn.transition,jn.transition=null;var E=rt;rt=1;var L=yt;yt|=4,nc.current=null,P_(t,s),ap(s,t),t_(fu),to=!!cu,fu=cu=null,t.current=s,b_(s),Gl(),yt=L,rt=E,jn.transition=d}else t.current=s;if(Vo&&(Vo=!1,pr=t,Ho=c),d=t.pendingLanes,d===0&&(hr=null),Ke(s.stateNode),Pn(t,w()),i!==null)for(l=t.onRecoverableError,s=0;s<i.length;s++)c=i[s],l(c.value,{componentStack:c.stack,digest:c.digest});if(zo)throw zo=!1,t=sc,sc=null,t;return(Ho&1)!==0&&t.tag!==0&&Ts(),d=t.pendingLanes,(d&1)!==0?t===ac?Ca++:(Ca=0,ac=t):Ca=0,ur(),null}function Ts(){if(pr!==null){var t=ei(Ho),i=jn.transition,s=rt;try{if(jn.transition=null,rt=16>t?16:t,pr===null)var l=!1;else{if(t=pr,pr=null,Ho=0,(yt&6)!==0)throw Error(n(331));var c=yt;for(yt|=4,Fe=t.current;Fe!==null;){var d=Fe,E=d.child;if((Fe.flags&16)!==0){var L=d.deletions;if(L!==null){for(var O=0;O<L.length;O++){var re=L[O];for(Fe=re;Fe!==null;){var _e=Fe;switch(_e.tag){case 0:case 11:case 15:Ta(8,_e,d)}var ve=_e.child;if(ve!==null)ve.return=_e,Fe=ve;else for(;Fe!==null;){_e=Fe;var ge=_e.sibling,Ie=_e.return;if(tp(_e),_e===re){Fe=null;break}if(ge!==null){ge.return=Ie,Fe=ge;break}Fe=Ie}}}var ze=d.alternate;if(ze!==null){var Xe=ze.child;if(Xe!==null){ze.child=null;do{var Yt=Xe.sibling;Xe.sibling=null,Xe=Yt}while(Xe!==null)}}Fe=d}}if((d.subtreeFlags&2064)!==0&&E!==null)E.return=d,Fe=E;else e:for(;Fe!==null;){if(d=Fe,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:Ta(9,d,d.return)}var q=d.sibling;if(q!==null){q.return=d.return,Fe=q;break e}Fe=d.return}}var H=t.current;for(Fe=H;Fe!==null;){E=Fe;var Z=E.child;if((E.subtreeFlags&2064)!==0&&Z!==null)Z.return=E,Fe=Z;else e:for(E=H;Fe!==null;){if(L=Fe,(L.flags&2048)!==0)try{switch(L.tag){case 0:case 11:case 15:Oo(9,L)}}catch(je){Ht(L,L.return,je)}if(L===E){Fe=null;break e}var Me=L.sibling;if(Me!==null){Me.return=L.return,Fe=Me;break e}Fe=L.return}}if(yt=c,ur(),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(Ce,t)}catch{}l=!0}return l}finally{rt=s,jn.transition=i}}return!1}function _p(t,i,s){i=Ss(s,i),i=Uh(t,i,1),t=fr(t,i,1),i=xn(),t!==null&&(Nn(t,1,i),Pn(t,i))}function Ht(t,i,s){if(t.tag===3)_p(t,t,s);else for(;i!==null;){if(i.tag===3){_p(i,t,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(hr===null||!hr.has(l))){t=Ss(s,t),t=Fh(i,t,1),i=fr(i,t,1),t=xn(),i!==null&&(Nn(i,1,t),Pn(i,t));break}}i=i.return}}function F_(t,i,s){var l=t.pingCache;l!==null&&l.delete(i),i=xn(),t.pingedLanes|=t.suspendedLanes&s,nn===t&&(on&s)===s&&(Qt===4||Qt===3&&(on&130023424)===on&&500>w()-rc?zr(t,0):ic|=s),Pn(t,i)}function vp(t,i){i===0&&((t.mode&1)===0?i=1:(i=Lt,Lt<<=1,(Lt&130023424)===0&&(Lt=4194304)));var s=xn();t=Ui(t,i),t!==null&&(Nn(t,i,s),Pn(t,s))}function O_(t){var i=t.memoizedState,s=0;i!==null&&(s=i.retryLane),vp(t,s)}function B_(t,i){var s=0;switch(t.tag){case 13:var l=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),vp(t,s)}var xp;xp=function(t,i,s){if(t!==null)if(t.memoizedProps!==i.pendingProps||wn.current)Cn=!0;else{if((t.lanes&s)===0&&(i.flags&128)===0)return Cn=!1,w_(t,i,s);Cn=(t.flags&131072)!==0}else Cn=!1,kt&&(i.flags&1048576)!==0&&Qd(i,So,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Uo(t,i),t=i.pendingProps;var c=ds(i,un.current);vs(i,s),c=Uu(null,i,l,t,c,s);var d=Fu();return i.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,An(l)?(d=!0,_o(i)):d=!1,i.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,Ru(i),c.updater=Io,i.stateNode=c,c._reactInternals=i,Hu(i,l,t,s),i=Yu(null,i,l,!0,d,s)):(i.tag=0,kt&&d&&vu(i),vn(null,i,c,s),i=i.child),i;case 16:l=i.elementType;e:{switch(Uo(t,i),t=i.pendingProps,c=l._init,l=c(l._payload),i.type=l,c=i.tag=z_(l),t=ii(l,t),c){case 0:i=Xu(null,i,l,t,s);break e;case 1:i=Xh(null,i,l,t,s);break e;case 11:i=zh(null,i,l,t,s);break e;case 14:i=Vh(null,i,l,ii(l.type,t),s);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:ii(l,c),Xu(t,i,l,c,s);case 1:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:ii(l,c),Xh(t,i,l,c,s);case 3:e:{if(Yh(i),t===null)throw Error(n(387));l=i.pendingProps,d=i.memoizedState,c=d.element,oh(t,i),Ao(i,l,null,s);var E=i.memoizedState;if(l=E.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){c=Ss(Error(n(423)),i),i=qh(t,i,l,s,c);break e}else if(l!==c){c=Ss(Error(n(424)),i),i=qh(t,i,l,s,c);break e}else for(On=ar(i.stateNode.containerInfo.firstChild),Fn=i,kt=!0,ni=null,s=sh(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(ms(),l===c){i=Oi(t,i,s);break e}vn(t,i,l,s)}i=i.child}return i;case 5:return ch(i),t===null&&yu(i),l=i.type,c=i.pendingProps,d=t!==null?t.memoizedProps:null,E=c.children,du(l,c)?E=null:d!==null&&du(l,d)&&(i.flags|=32),Wh(t,i),vn(t,i,E,s),i.child;case 6:return t===null&&yu(i),null;case 13:return jh(t,i,s);case 4:return Pu(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=gs(i,null,l,s):vn(t,i,l,s),i.child;case 11:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:ii(l,c),zh(t,i,l,c,s);case 7:return vn(t,i,i.pendingProps,s),i.child;case 8:return vn(t,i,i.pendingProps.children,s),i.child;case 12:return vn(t,i,i.pendingProps.children,s),i.child;case 10:e:{if(l=i.type._context,c=i.pendingProps,d=i.memoizedProps,E=c.value,Nt(Eo,l._currentValue),l._currentValue=E,d!==null)if(ti(d.value,E)){if(d.children===c.children&&!wn.current){i=Oi(t,i,s);break e}}else for(d=i.child,d!==null&&(d.return=i);d!==null;){var L=d.dependencies;if(L!==null){E=d.child;for(var O=L.firstContext;O!==null;){if(O.context===l){if(d.tag===1){O=Fi(-1,s&-s),O.tag=2;var re=d.updateQueue;if(re!==null){re=re.shared;var _e=re.pending;_e===null?O.next=O:(O.next=_e.next,_e.next=O),re.pending=O}}d.lanes|=s,O=d.alternate,O!==null&&(O.lanes|=s),Au(d.return,s,i),L.lanes|=s;break}O=O.next}}else if(d.tag===10)E=d.type===i.type?null:d.child;else if(d.tag===18){if(E=d.return,E===null)throw Error(n(341));E.lanes|=s,L=E.alternate,L!==null&&(L.lanes|=s),Au(E,s,i),E=d.sibling}else E=d.child;if(E!==null)E.return=d;else for(E=d;E!==null;){if(E===i){E=null;break}if(d=E.sibling,d!==null){d.return=E.return,E=d;break}E=E.return}d=E}vn(t,i,c.children,s),i=i.child}return i;case 9:return c=i.type,l=i.pendingProps.children,vs(i,s),c=Yn(c),l=l(c),i.flags|=1,vn(t,i,l,s),i.child;case 14:return l=i.type,c=ii(l,i.pendingProps),c=ii(l.type,c),Vh(t,i,l,c,s);case 15:return Hh(t,i,i.type,i.pendingProps,s);case 17:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:ii(l,c),Uo(t,i),i.tag=1,An(l)?(t=!0,_o(i)):t=!1,vs(i,s),Ih(i,l,c),Hu(i,l,c,s),Yu(null,i,l,!0,t,s);case 19:return $h(t,i,s);case 22:return Gh(t,i,s)}throw Error(n(156,i.tag))};function Sp(t,i){return Za(t,i)}function k_(t,i,s,l){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,i,s,l){return new k_(t,i,s,l)}function dc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function z_(t){if(typeof t=="function")return dc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===te)return 11;if(t===$)return 14}return 2}function _r(t,i){var s=t.alternate;return s===null?(s=Kn(t.tag,i,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=i,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,i=t.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function Yo(t,i,s,l,c,d){var E=2;if(l=t,typeof t=="function")dc(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case k:return Hr(s.children,c,d,i);case A:E=8,c|=8;break;case b:return t=Kn(12,s,i,c|2),t.elementType=b,t.lanes=d,t;case Q:return t=Kn(13,s,i,c),t.elementType=Q,t.lanes=d,t;case oe:return t=Kn(19,s,i,c),t.elementType=oe,t.lanes=d,t;case W:return qo(s,c,d,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case fe:E=10;break e;case F:E=9;break e;case te:E=11;break e;case $:E=14;break e;case ee:E=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Kn(E,s,i,c),i.elementType=t,i.type=l,i.lanes=d,i}function Hr(t,i,s,l){return t=Kn(7,t,l,i),t.lanes=s,t}function qo(t,i,s,l){return t=Kn(22,t,l,i),t.elementType=W,t.lanes=s,t.stateNode={isHidden:!1},t}function hc(t,i,s){return t=Kn(6,t,null,i),t.lanes=s,t}function pc(t,i,s){return i=Kn(4,t.children!==null?t.children:[],t.key,i),i.lanes=s,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function V_(t,i,s,l,c){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tn(0),this.expirationTimes=Tn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tn(0),this.identifierPrefix=l,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function mc(t,i,s,l,c,d,E,L,O){return t=new V_(t,i,s,L,O),i===1?(i=1,d===!0&&(i|=8)):i=0,d=Kn(3,null,null,i),t.current=d,d.stateNode=t,d.memoizedState={element:l,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ru(d),t}function H_(t,i,s){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:l==null?null:""+l,children:t,containerInfo:i,implementation:s}}function yp(t){if(!t)return lr;t=t._reactInternals;e:{if(hi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(An(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var s=t.type;if(An(s))return Kd(t,s,i)}return i}function Mp(t,i,s,l,c,d,E,L,O){return t=mc(s,l,!0,t,c,d,E,L,O),t.context=yp(null),s=t.current,l=xn(),c=mr(s),d=Fi(l,c),d.callback=i??null,fr(s,d,c),t.current.lanes=c,Nn(t,c,l),Pn(t,l),t}function jo(t,i,s,l){var c=i.current,d=xn(),E=mr(c);return s=yp(s),i.context===null?i.context=s:i.pendingContext=s,i=Fi(d,E),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=fr(c,i,E),t!==null&&(ai(t,c,E,d),wo(t,c,E)),E}function Ko(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ep(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<i?s:i}}function gc(t,i){Ep(t,i),(t=t.alternate)&&Ep(t,i)}function G_(){return null}var Tp=typeof reportError=="function"?reportError:function(t){console.error(t)};function _c(t){this._internalRoot=t}$o.prototype.render=_c.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));jo(t,i,null,null)},$o.prototype.unmount=_c.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;kr(function(){jo(null,t,null,null)}),i[Di]=null}};function $o(t){this._internalRoot=t}$o.prototype.unstable_scheduleHydration=function(t){if(t){var i=Zs();t={blockedOn:null,target:t,priority:i};for(var s=0;s<ir.length&&i!==0&&i<ir[s].priority;s++);ir.splice(s,0,t),s===0&&cd(t)}};function vc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Zo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function wp(){}function W_(t,i,s,l,c){if(c){if(typeof l=="function"){var d=l;l=function(){var re=Ko(E);d.call(re)}}var E=Mp(i,l,t,0,null,!1,!1,"",wp);return t._reactRootContainer=E,t[Di]=E.current,fa(t.nodeType===8?t.parentNode:t),kr(),E}for(;c=t.lastChild;)t.removeChild(c);if(typeof l=="function"){var L=l;l=function(){var re=Ko(O);L.call(re)}}var O=mc(t,0,!1,null,null,!1,!1,"",wp);return t._reactRootContainer=O,t[Di]=O.current,fa(t.nodeType===8?t.parentNode:t),kr(function(){jo(i,O,s,l)}),O}function Qo(t,i,s,l,c){var d=s._reactRootContainer;if(d){var E=d;if(typeof c=="function"){var L=c;c=function(){var O=Ko(E);L.call(O)}}jo(i,E,t,c)}else E=W_(s,i,t,c,l);return Ko(E)}Xt=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var s=_t(i.pendingLanes);s!==0&&(wt(i,s|1),Pn(i,w()),(yt&6)===0&&(Es=w()+500,ur()))}break;case 13:kr(function(){var l=Ui(t,1);if(l!==null){var c=xn();ai(l,t,1,c)}}),gc(t,1)}},Gn=function(t){if(t.tag===13){var i=Ui(t,134217728);if(i!==null){var s=xn();ai(i,t,134217728,s)}gc(t,134217728)}},bi=function(t){if(t.tag===13){var i=mr(t),s=Ui(t,i);if(s!==null){var l=xn();ai(s,t,i,l)}gc(t,i)}},Zs=function(){return rt},ld=function(t,i){var s=rt;try{return rt=t,i()}finally{rt=s}},we=function(t,i,s){switch(i){case"input":if(Ut(t,s),i=s.name,s.type==="radio"&&i!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==t&&l.form===t.form){var c=mo(l);if(!c)throw Error(n(90));Gt(l),Ut(l,c)}}}break;case"textarea":y(t,s);break;case"select":i=s.value,i!=null&&xt(t,!!s.multiple,i,!1)}},it=uc,Pt=kr;var X_={usingClientEntryPoint:!1,Events:[pa,cs,mo,ce,ke,uc]},Ra={findFiberByHostInstance:Dr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Y_={bundleType:Ra.bundleType,version:Ra.version,rendererPackageName:Ra.rendererPackageName,rendererConfig:Ra.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Ka(t),t===null?null:t.stateNode},findFiberByHostInstance:Ra.findFiberByHostInstance||G_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jo.isDisabled&&Jo.supportsFiber)try{Ce=Jo.inject(Y_),Le=Jo}catch{}}return bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X_,bn.createPortal=function(t,i){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vc(i))throw Error(n(200));return H_(t,i,null,s)},bn.createRoot=function(t,i){if(!vc(t))throw Error(n(299));var s=!1,l="",c=Tp;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(c=i.onRecoverableError)),i=mc(t,1,!1,null,null,s,!1,l,c),t[Di]=i.current,fa(t.nodeType===8?t.parentNode:t),new _c(i)},bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Ka(i),t=t===null?null:t.stateNode,t},bn.flushSync=function(t){return kr(t)},bn.hydrate=function(t,i,s){if(!Zo(i))throw Error(n(200));return Qo(null,t,i,!0,s)},bn.hydrateRoot=function(t,i,s){if(!vc(t))throw Error(n(405));var l=s!=null&&s.hydratedSources||null,c=!1,d="",E=Tp;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(d=s.identifierPrefix),s.onRecoverableError!==void 0&&(E=s.onRecoverableError)),i=Mp(i,null,t,1,s??null,c,!1,d,E),t[Di]=i.current,fa(t),l)for(t=0;t<l.length;t++)s=l[t],c=s._getVersion,c=c(s._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[s,c]:i.mutableSourceEagerHydrationData.push(s,c);return new $o(i)},bn.render=function(t,i,s){if(!Zo(i))throw Error(n(200));return Qo(null,t,i,!1,s)},bn.unmountComponentAtNode=function(t){if(!Zo(t))throw Error(n(40));return t._reactRootContainer?(kr(function(){Qo(null,null,t,!1,function(){t._reactRootContainer=null,t[Di]=null})}),!0):!1},bn.unstable_batchedUpdates=uc,bn.unstable_renderSubtreeIntoContainer=function(t,i,s,l){if(!Zo(s))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Qo(t,i,s,!1,l)},bn.version="18.3.1-next-f1338f8080-20240426",bn}var Ip;function t0(){if(Ip)return yc.exports;Ip=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),yc.exports=e0(),yc.exports}var Np;function n0(){if(Np)return el;Np=1;var a=t0();return el.createRoot=a.createRoot,el.hydrateRoot=a.hydrateRoot,el}var i0=n0();const r0=Lm(i0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qf="183",s0=0,Up=1,a0=2,Al=1,o0=2,Oa=3,Cr=0,Ln=1,Wi=2,Yi=0,ks=1,Fp=2,Op=3,Bp=4,l0=5,$r=100,u0=101,c0=102,f0=103,d0=104,h0=200,p0=201,m0=202,g0=203,rf=204,sf=205,_0=206,v0=207,x0=208,S0=209,y0=210,M0=211,E0=212,T0=213,w0=214,af=0,of=1,lf=2,Hs=3,uf=4,cf=5,ff=6,df=7,Im=0,A0=1,C0=2,Ei=0,Nm=1,Um=2,Fm=3,Om=4,Bm=5,km=6,zm=7,Vm=300,es=301,Gs=302,Tc=303,wc=304,Fl=306,hf=1e3,Xi=1001,pf=1002,ln=1003,R0=1004,tl=1005,mn=1006,Ac=1007,Qr=1008,Jn=1009,Hm=1010,Gm=1011,ka=1012,Jf=1013,Ci=1014,yi=1015,ji=1016,ed=1017,td=1018,za=1020,Wm=35902,Xm=35899,Ym=1021,qm=1022,fi=1023,Ki=1026,Jr=1027,jm=1028,nd=1029,Ws=1030,id=1031,rd=1033,Cl=33776,Rl=33777,Pl=33778,bl=33779,mf=35840,gf=35841,_f=35842,vf=35843,xf=36196,Sf=37492,yf=37496,Mf=37488,Ef=37489,Tf=37490,wf=37491,Af=37808,Cf=37809,Rf=37810,Pf=37811,bf=37812,Df=37813,Lf=37814,If=37815,Nf=37816,Uf=37817,Ff=37818,Of=37819,Bf=37820,kf=37821,zf=36492,Vf=36494,Hf=36495,Gf=36283,Wf=36284,Xf=36285,Yf=36286,P0=3200,b0=0,D0=1,wr="",Zn="srgb",Xs="srgb-linear",Ll="linear",bt="srgb",ws=7680,kp=519,L0=512,I0=513,N0=514,sd=515,U0=516,F0=517,ad=518,O0=519,zp=35044,Vp="300 es",Mi=2e3,Il=2001;function B0(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Nl(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function k0(){const a=Nl("canvas");return a.style.display="block",a}const Hp={};function Gp(...a){const e="THREE."+a.shift();console.log(e,...a)}function Km(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=a[1];n&&n.isStackTrace?a[0]+=" "+n.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function at(...a){a=Km(a);const e="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...a)}}function Tt(...a){a=Km(a);const e="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...a)}}function Ul(...a){const e=a.join(" ");e in Hp||(Hp[e]=!0,at(...a))}function z0(a,e,n){return new Promise(function(r,o){function u(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:o();break;case a.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:r()}}setTimeout(u,n)})}const V0={[af]:of,[lf]:ff,[uf]:df,[Hs]:cf,[of]:af,[ff]:lf,[df]:uf,[cf]:Hs};class qs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const u=o.indexOf(n);u!==-1&&o.splice(u,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const r=n[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let u=0,f=o.length;u<f;u++)o[u].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=Math.PI/180,qf=180/Math.PI;function Ha(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(hn[a&255]+hn[a>>8&255]+hn[a>>16&255]+hn[a>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function gt(a,e,n){return Math.max(e,Math.min(n,a))}function H0(a,e){return(a%e+e)%e}function Rc(a,e,n){return(1-n)*a+n*e}function ba(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Dn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Dt{constructor(e=0,n=0){Dt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),u=this.x-e.x,f=this.y-e.y;return this.x=u*r-f*o+e.x,this.y=u*o+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class js{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,u,f,h){let m=r[o+0],p=r[o+1],x=r[o+2],S=r[o+3],g=u[f+0],M=u[f+1],T=u[f+2],C=u[f+3];if(S!==C||m!==g||p!==M||x!==T){let _=m*g+p*M+x*T+S*C;_<0&&(g=-g,M=-M,T=-T,C=-C,_=-_);let v=1-h;if(_<.9995){const R=Math.acos(_),I=Math.sin(R);v=Math.sin(v*R)/I,h=Math.sin(h*R)/I,m=m*v+g*h,p=p*v+M*h,x=x*v+T*h,S=S*v+C*h}else{m=m*v+g*h,p=p*v+M*h,x=x*v+T*h,S=S*v+C*h;const R=1/Math.sqrt(m*m+p*p+x*x+S*S);m*=R,p*=R,x*=R,S*=R}}e[n]=m,e[n+1]=p,e[n+2]=x,e[n+3]=S}static multiplyQuaternionsFlat(e,n,r,o,u,f){const h=r[o],m=r[o+1],p=r[o+2],x=r[o+3],S=u[f],g=u[f+1],M=u[f+2],T=u[f+3];return e[n]=h*T+x*S+m*M-p*g,e[n+1]=m*T+x*g+p*S-h*M,e[n+2]=p*T+x*M+h*g-m*S,e[n+3]=x*T-h*S-m*g-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,u=e._z,f=e._order,h=Math.cos,m=Math.sin,p=h(r/2),x=h(o/2),S=h(u/2),g=m(r/2),M=m(o/2),T=m(u/2);switch(f){case"XYZ":this._x=g*x*S+p*M*T,this._y=p*M*S-g*x*T,this._z=p*x*T+g*M*S,this._w=p*x*S-g*M*T;break;case"YXZ":this._x=g*x*S+p*M*T,this._y=p*M*S-g*x*T,this._z=p*x*T-g*M*S,this._w=p*x*S+g*M*T;break;case"ZXY":this._x=g*x*S-p*M*T,this._y=p*M*S+g*x*T,this._z=p*x*T+g*M*S,this._w=p*x*S-g*M*T;break;case"ZYX":this._x=g*x*S-p*M*T,this._y=p*M*S+g*x*T,this._z=p*x*T-g*M*S,this._w=p*x*S+g*M*T;break;case"YZX":this._x=g*x*S+p*M*T,this._y=p*M*S+g*x*T,this._z=p*x*T-g*M*S,this._w=p*x*S-g*M*T;break;case"XZY":this._x=g*x*S-p*M*T,this._y=p*M*S-g*x*T,this._z=p*x*T+g*M*S,this._w=p*x*S+g*M*T;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],u=n[8],f=n[1],h=n[5],m=n[9],p=n[2],x=n[6],S=n[10],g=r+h+S;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(x-m)*M,this._y=(u-p)*M,this._z=(f-o)*M}else if(r>h&&r>S){const M=2*Math.sqrt(1+r-h-S);this._w=(x-m)/M,this._x=.25*M,this._y=(o+f)/M,this._z=(u+p)/M}else if(h>S){const M=2*Math.sqrt(1+h-r-S);this._w=(u-p)/M,this._x=(o+f)/M,this._y=.25*M,this._z=(m+x)/M}else{const M=2*Math.sqrt(1+S-r-h);this._w=(f-o)/M,this._x=(u+p)/M,this._y=(m+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,u=e._z,f=e._w,h=n._x,m=n._y,p=n._z,x=n._w;return this._x=r*x+f*h+o*p-u*m,this._y=o*x+f*m+u*h-r*p,this._z=u*x+f*p+r*m-o*h,this._w=f*x-r*h-o*m-u*p,this._onChangeCallback(),this}slerp(e,n){let r=e._x,o=e._y,u=e._z,f=e._w,h=this.dot(e);h<0&&(r=-r,o=-o,u=-u,f=-f,h=-h);let m=1-n;if(h<.9995){const p=Math.acos(h),x=Math.sin(p);m=Math.sin(m*p)/x,n=Math.sin(n*p)/x,this._x=this._x*m+r*n,this._y=this._y*m+o*n,this._z=this._z*m+u*n,this._w=this._w*m+f*n,this._onChangeCallback()}else this._x=this._x*m+r*n,this._y=this._y*m+o*n,this._z=this._z*m+u*n,this._w=this._w*m+f*n,this.normalize();return this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ie{constructor(e=0,n=0,r=0){ie.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Wp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,u=e.elements;return this.x=u[0]*n+u[3]*r+u[6]*o,this.y=u[1]*n+u[4]*r+u[7]*o,this.z=u[2]*n+u[5]*r+u[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,u=e.elements,f=1/(u[3]*n+u[7]*r+u[11]*o+u[15]);return this.x=(u[0]*n+u[4]*r+u[8]*o+u[12])*f,this.y=(u[1]*n+u[5]*r+u[9]*o+u[13])*f,this.z=(u[2]*n+u[6]*r+u[10]*o+u[14])*f,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,u=e.x,f=e.y,h=e.z,m=e.w,p=2*(f*o-h*r),x=2*(h*n-u*o),S=2*(u*r-f*n);return this.x=n+m*p+f*S-h*x,this.y=r+m*x+h*p-u*S,this.z=o+m*S+u*x-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*o,this.y=u[1]*n+u[5]*r+u[9]*o,this.z=u[2]*n+u[6]*r+u[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,u=e.z,f=n.x,h=n.y,m=n.z;return this.x=o*m-u*h,this.y=u*f-r*m,this.z=r*h-o*f,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pc=new ie,Wp=new js;class ct{constructor(e,n,r,o,u,f,h,m,p){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,u,f,h,m,p)}set(e,n,r,o,u,f,h,m,p){const x=this.elements;return x[0]=e,x[1]=o,x[2]=h,x[3]=n,x[4]=u,x[5]=m,x[6]=r,x[7]=f,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,u=this.elements,f=r[0],h=r[3],m=r[6],p=r[1],x=r[4],S=r[7],g=r[2],M=r[5],T=r[8],C=o[0],_=o[3],v=o[6],R=o[1],I=o[4],D=o[7],z=o[2],U=o[5],k=o[8];return u[0]=f*C+h*R+m*z,u[3]=f*_+h*I+m*U,u[6]=f*v+h*D+m*k,u[1]=p*C+x*R+S*z,u[4]=p*_+x*I+S*U,u[7]=p*v+x*D+S*k,u[2]=g*C+M*R+T*z,u[5]=g*_+M*I+T*U,u[8]=g*v+M*D+T*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],u=e[3],f=e[4],h=e[5],m=e[6],p=e[7],x=e[8];return n*f*x-n*h*p-r*u*x+r*h*m+o*u*p-o*f*m}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],u=e[3],f=e[4],h=e[5],m=e[6],p=e[7],x=e[8],S=x*f-h*p,g=h*m-x*u,M=p*u-f*m,T=n*S+r*g+o*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=S*C,e[1]=(o*p-x*r)*C,e[2]=(h*r-o*f)*C,e[3]=g*C,e[4]=(x*n-o*m)*C,e[5]=(o*u-h*n)*C,e[6]=M*C,e[7]=(r*m-p*n)*C,e[8]=(f*n-r*u)*C,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,u,f,h){const m=Math.cos(u),p=Math.sin(u);return this.set(r*m,r*p,-r*(m*f+p*h)+f+e,-o*p,o*m,-o*(-p*f+m*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(bc.makeScale(e,n)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,n){return this.premultiply(bc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bc=new ct,Xp=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){const a={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(o,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===bt&&(o.r=qi(o.r),o.g=qi(o.g),o.b=qi(o.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(o.applyMatrix3(this.spaces[u].toXYZ),o.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===bt&&(o.r=zs(o.r),o.g=zs(o.g),o.b=zs(o.b))),o},workingToColorSpace:function(o,u){return this.convert(o,this.workingColorSpace,u)},colorSpaceToWorking:function(o,u){return this.convert(o,u,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===wr?Ll:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,u=this.workingColorSpace){return o.fromArray(this.spaces[u].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,u,f){return o.copy(this.spaces[u].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,u){return Ul("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(o,u)},toWorkingColorSpace:function(o,u){return Ul("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(o,u)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return a.define({[Xs]:{primaries:e,whitePoint:r,transfer:Ll,toXYZ:Xp,fromXYZ:Yp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:r,transfer:bt,toXYZ:Xp,fromXYZ:Yp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),a}const Mt=G0();function qi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function zs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let As;class W0{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{As===void 0&&(As=Nl("canvas")),As.width=e.width,As.height=e.height;const o=As.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=As}return r.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Nl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),u=o.data;for(let f=0;f<u.length;f++)u[f]=qi(u[f]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(qi(n[r]/255)*255):n[r]=qi(n[r]);return{data:n,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let X0=0;class od{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ha(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let u;if(Array.isArray(o)){u=[];for(let f=0,h=o.length;f<h;f++)o[f].isDataTexture?u.push(Dc(o[f].image)):u.push(Dc(o[f]))}else u=Dc(o);r.url=u}return n||(e.images[this.uuid]=r),r}}function Dc(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?W0.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}let Y0=0;const Lc=new ie;class Mn extends qs{constructor(e=Mn.DEFAULT_IMAGE,n=Mn.DEFAULT_MAPPING,r=Xi,o=Xi,u=mn,f=Qr,h=fi,m=Jn,p=Mn.DEFAULT_ANISOTROPY,x=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ha(),this.name="",this.source=new od(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=u,this.minFilter=f,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const r=e[n];if(r===void 0){at(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){at(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hf:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case pf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hf:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case pf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Vm;Mn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,r=0,o=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,u=this.w,f=e.elements;return this.x=f[0]*n+f[4]*r+f[8]*o+f[12]*u,this.y=f[1]*n+f[5]*r+f[9]*o+f[13]*u,this.z=f[2]*n+f[6]*r+f[10]*o+f[14]*u,this.w=f[3]*n+f[7]*r+f[11]*o+f[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,u;const m=e.elements,p=m[0],x=m[4],S=m[8],g=m[1],M=m[5],T=m[9],C=m[2],_=m[6],v=m[10];if(Math.abs(x-g)<.01&&Math.abs(S-C)<.01&&Math.abs(T-_)<.01){if(Math.abs(x+g)<.1&&Math.abs(S+C)<.1&&Math.abs(T+_)<.1&&Math.abs(p+M+v-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const I=(p+1)/2,D=(M+1)/2,z=(v+1)/2,U=(x+g)/4,k=(S+C)/4,A=(T+_)/4;return I>D&&I>z?I<.01?(r=0,o=.707106781,u=.707106781):(r=Math.sqrt(I),o=U/r,u=k/r):D>z?D<.01?(r=.707106781,o=0,u=.707106781):(o=Math.sqrt(D),r=U/o,u=A/o):z<.01?(r=.707106781,o=.707106781,u=0):(u=Math.sqrt(z),r=k/u,o=A/u),this.set(r,o,u,n),this}let R=Math.sqrt((_-T)*(_-T)+(S-C)*(S-C)+(g-x)*(g-x));return Math.abs(R)<.001&&(R=1),this.x=(_-T)/R,this.y=(S-C)/R,this.z=(g-x)/R,this.w=Math.acos((p+M+v-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this.w=gt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this.w=gt(this.w,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q0 extends qs{constructor(e=1,n=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=r.depth,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n),this.textures=[];const o={width:e,height:n,depth:r.depth},u=new Mn(o),f=r.count;for(let h=0;h<f;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const n={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,u=this.textures.length;o<u;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},e.textures[n].image);this.textures[n].source=new od(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends q0{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class $m extends Mn{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class j0 extends Mn{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jt{constructor(e,n,r,o,u,f,h,m,p,x,S,g,M,T,C,_){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,u,f,h,m,p,x,S,g,M,T,C,_)}set(e,n,r,o,u,f,h,m,p,x,S,g,M,T,C,_){const v=this.elements;return v[0]=e,v[4]=n,v[8]=r,v[12]=o,v[1]=u,v[5]=f,v[9]=h,v[13]=m,v[2]=p,v[6]=x,v[10]=S,v[14]=g,v[3]=M,v[7]=T,v[11]=C,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,r=e.elements,o=1/Cs.setFromMatrixColumn(e,0).length(),u=1/Cs.setFromMatrixColumn(e,1).length(),f=1/Cs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*u,n[5]=r[5]*u,n[6]=r[6]*u,n[7]=0,n[8]=r[8]*f,n[9]=r[9]*f,n[10]=r[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,u=e.z,f=Math.cos(r),h=Math.sin(r),m=Math.cos(o),p=Math.sin(o),x=Math.cos(u),S=Math.sin(u);if(e.order==="XYZ"){const g=f*x,M=f*S,T=h*x,C=h*S;n[0]=m*x,n[4]=-m*S,n[8]=p,n[1]=M+T*p,n[5]=g-C*p,n[9]=-h*m,n[2]=C-g*p,n[6]=T+M*p,n[10]=f*m}else if(e.order==="YXZ"){const g=m*x,M=m*S,T=p*x,C=p*S;n[0]=g+C*h,n[4]=T*h-M,n[8]=f*p,n[1]=f*S,n[5]=f*x,n[9]=-h,n[2]=M*h-T,n[6]=C+g*h,n[10]=f*m}else if(e.order==="ZXY"){const g=m*x,M=m*S,T=p*x,C=p*S;n[0]=g-C*h,n[4]=-f*S,n[8]=T+M*h,n[1]=M+T*h,n[5]=f*x,n[9]=C-g*h,n[2]=-f*p,n[6]=h,n[10]=f*m}else if(e.order==="ZYX"){const g=f*x,M=f*S,T=h*x,C=h*S;n[0]=m*x,n[4]=T*p-M,n[8]=g*p+C,n[1]=m*S,n[5]=C*p+g,n[9]=M*p-T,n[2]=-p,n[6]=h*m,n[10]=f*m}else if(e.order==="YZX"){const g=f*m,M=f*p,T=h*m,C=h*p;n[0]=m*x,n[4]=C-g*S,n[8]=T*S+M,n[1]=S,n[5]=f*x,n[9]=-h*x,n[2]=-p*x,n[6]=M*S+T,n[10]=g-C*S}else if(e.order==="XZY"){const g=f*m,M=f*p,T=h*m,C=h*p;n[0]=m*x,n[4]=-S,n[8]=p*x,n[1]=g*S+C,n[5]=f*x,n[9]=M*S-T,n[2]=T*S-M,n[6]=h*x,n[10]=C*S+g}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K0,e,$0)}lookAt(e,n,r){const o=this.elements;return kn.subVectors(e,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),xr.crossVectors(r,kn),xr.lengthSq()===0&&(Math.abs(r.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),xr.crossVectors(r,kn)),xr.normalize(),nl.crossVectors(kn,xr),o[0]=xr.x,o[4]=nl.x,o[8]=kn.x,o[1]=xr.y,o[5]=nl.y,o[9]=kn.y,o[2]=xr.z,o[6]=nl.z,o[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,u=this.elements,f=r[0],h=r[4],m=r[8],p=r[12],x=r[1],S=r[5],g=r[9],M=r[13],T=r[2],C=r[6],_=r[10],v=r[14],R=r[3],I=r[7],D=r[11],z=r[15],U=o[0],k=o[4],A=o[8],b=o[12],fe=o[1],F=o[5],te=o[9],Q=o[13],oe=o[2],$=o[6],ee=o[10],W=o[14],j=o[3],ae=o[7],le=o[11],N=o[15];return u[0]=f*U+h*fe+m*oe+p*j,u[4]=f*k+h*F+m*$+p*ae,u[8]=f*A+h*te+m*ee+p*le,u[12]=f*b+h*Q+m*W+p*N,u[1]=x*U+S*fe+g*oe+M*j,u[5]=x*k+S*F+g*$+M*ae,u[9]=x*A+S*te+g*ee+M*le,u[13]=x*b+S*Q+g*W+M*N,u[2]=T*U+C*fe+_*oe+v*j,u[6]=T*k+C*F+_*$+v*ae,u[10]=T*A+C*te+_*ee+v*le,u[14]=T*b+C*Q+_*W+v*N,u[3]=R*U+I*fe+D*oe+z*j,u[7]=R*k+I*F+D*$+z*ae,u[11]=R*A+I*te+D*ee+z*le,u[15]=R*b+I*Q+D*W+z*N,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],u=e[12],f=e[1],h=e[5],m=e[9],p=e[13],x=e[2],S=e[6],g=e[10],M=e[14],T=e[3],C=e[7],_=e[11],v=e[15],R=m*M-p*g,I=h*M-p*S,D=h*g-m*S,z=f*M-p*x,U=f*g-m*x,k=f*S-h*x;return n*(C*R-_*I+v*D)-r*(T*R-_*z+v*U)+o*(T*I-C*z+v*k)-u*(T*D-C*U+_*k)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],u=e[3],f=e[4],h=e[5],m=e[6],p=e[7],x=e[8],S=e[9],g=e[10],M=e[11],T=e[12],C=e[13],_=e[14],v=e[15],R=n*h-r*f,I=n*m-o*f,D=n*p-u*f,z=r*m-o*h,U=r*p-u*h,k=o*p-u*m,A=x*C-S*T,b=x*_-g*T,fe=x*v-M*T,F=S*_-g*C,te=S*v-M*C,Q=g*v-M*_,oe=R*Q-I*te+D*F+z*fe-U*b+k*A;if(oe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/oe;return e[0]=(h*Q-m*te+p*F)*$,e[1]=(o*te-r*Q-u*F)*$,e[2]=(C*k-_*U+v*z)*$,e[3]=(g*U-S*k-M*z)*$,e[4]=(m*fe-f*Q-p*b)*$,e[5]=(n*Q-o*fe+u*b)*$,e[6]=(_*D-T*k-v*I)*$,e[7]=(x*k-g*D+M*I)*$,e[8]=(f*te-h*fe+p*A)*$,e[9]=(r*fe-n*te-u*A)*$,e[10]=(T*U-C*D+v*R)*$,e[11]=(S*D-x*U-M*R)*$,e[12]=(h*b-f*F-m*A)*$,e[13]=(n*F-r*b+o*A)*$,e[14]=(C*I-T*z-_*R)*$,e[15]=(x*z-S*I+g*R)*$,this}scale(e){const n=this.elements,r=e.x,o=e.y,u=e.z;return n[0]*=r,n[4]*=o,n[8]*=u,n[1]*=r,n[5]*=o,n[9]*=u,n[2]*=r,n[6]*=o,n[10]*=u,n[3]*=r,n[7]*=o,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),u=1-r,f=e.x,h=e.y,m=e.z,p=u*f,x=u*h;return this.set(p*f+r,p*h-o*m,p*m+o*h,0,p*h+o*m,x*h+r,x*m-o*f,0,p*m-o*h,x*m+o*f,u*m*m+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,u,f){return this.set(1,r,u,0,e,1,f,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,u=n._x,f=n._y,h=n._z,m=n._w,p=u+u,x=f+f,S=h+h,g=u*p,M=u*x,T=u*S,C=f*x,_=f*S,v=h*S,R=m*p,I=m*x,D=m*S,z=r.x,U=r.y,k=r.z;return o[0]=(1-(C+v))*z,o[1]=(M+D)*z,o[2]=(T-I)*z,o[3]=0,o[4]=(M-D)*U,o[5]=(1-(g+v))*U,o[6]=(_+R)*U,o[7]=0,o[8]=(T+I)*k,o[9]=(_-R)*k,o[10]=(1-(g+C))*k,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const u=this.determinant();if(u===0)return r.set(1,1,1),n.identity(),this;let f=Cs.set(o[0],o[1],o[2]).length();const h=Cs.set(o[4],o[5],o[6]).length(),m=Cs.set(o[8],o[9],o[10]).length();u<0&&(f=-f),oi.copy(this);const p=1/f,x=1/h,S=1/m;return oi.elements[0]*=p,oi.elements[1]*=p,oi.elements[2]*=p,oi.elements[4]*=x,oi.elements[5]*=x,oi.elements[6]*=x,oi.elements[8]*=S,oi.elements[9]*=S,oi.elements[10]*=S,n.setFromRotationMatrix(oi),r.x=f,r.y=h,r.z=m,this}makePerspective(e,n,r,o,u,f,h=Mi,m=!1){const p=this.elements,x=2*u/(n-e),S=2*u/(r-o),g=(n+e)/(n-e),M=(r+o)/(r-o);let T,C;if(m)T=u/(f-u),C=f*u/(f-u);else if(h===Mi)T=-(f+u)/(f-u),C=-2*f*u/(f-u);else if(h===Il)T=-f/(f-u),C=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,o,u,f,h=Mi,m=!1){const p=this.elements,x=2/(n-e),S=2/(r-o),g=-(n+e)/(n-e),M=-(r+o)/(r-o);let T,C;if(m)T=1/(f-u),C=f/(f-u);else if(h===Mi)T=-2/(f-u),C=-(f+u)/(f-u);else if(h===Il)T=-1/(f-u),C=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=x,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=S,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Cs=new ie,oi=new jt,K0=new ie(0,0,0),$0=new ie(1,1,1),xr=new ie,nl=new ie,kn=new ie,qp=new jt,jp=new js;class $i{constructor(e=0,n=0,r=0,o=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,u=o[0],f=o[4],h=o[8],m=o[1],p=o[5],x=o[9],S=o[2],g=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-S,u),this._z=0);break;case"ZXY":this._x=Math.asin(gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-gt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(gt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-S,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-x,M),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return qp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qp,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return jp.setFromEuler(this),this.setFromQuaternion(jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Zm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Z0=0;const Kp=new ie,Rs=new js,ki=new jt,il=new ie,Da=new ie,Q0=new ie,J0=new js,$p=new ie(1,0,0),Zp=new ie(0,1,0),Qp=new ie(0,0,1),Jp={type:"added"},ev={type:"removed"},Ps={type:"childadded",child:null},Ic={type:"childremoved",child:null};class In extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new ie,n=new $i,r=new js,o=new ie(1,1,1);function u(){r.setFromEuler(n,!1)}function f(){n.setFromQuaternion(r,void 0,!1)}n._onChange(u),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new jt},normalMatrix:{value:new ct}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Zp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,n){return Kp.copy(e).applyQuaternion(this.quaternion),this.position.add(Kp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Zp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?il.copy(e):il.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Da,il,this.up):ki.lookAt(il,Da,this.up),this.quaternion.setFromRotationMatrix(ki),o&&(ki.extractRotation(o.matrixWorld),Rs.setFromRotationMatrix(ki),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ev),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const f=this.children[r].getObjectByProperty(e,n);if(f!==void 0)return f}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let u=0,f=o.length;u<f;u++)o[u].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,Q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,r=e.y,o=e.z,u=this.matrix.elements;u[12]+=n-u[0]*n-u[4]*r-u[8]*o,u[13]+=r-u[1]*n-u[5]*r-u[9]*o,u[14]+=o-u[2]*n-u[6]*r-u[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let u=0,f=o.length;u<f;u++)o[u].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,x=m.length;p<x;p++){const S=m[p];u(e.shapes,S)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(e.materials,this.material[m]));o.material=h}else o.material=u(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];o.animations.push(u(e.animations,m))}}if(n){const h=f(e.geometries),m=f(e.materials),p=f(e.textures),x=f(e.images),S=f(e.shapes),g=f(e.skeletons),M=f(e.animations),T=f(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),x.length>0&&(r.images=x),S.length>0&&(r.shapes=S),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=o,r;function f(h){const m=[];for(const p in h){const x=h[p];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}In.DEFAULT_UP=new ie(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rl extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tv={type:"move"};class Nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,u=null,f=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const C of e.hand.values()){const _=n.getJointPose(C,r),v=this._getHandJoint(p,C);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}const x=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],g=x.position.distanceTo(S.position),M=.02,T=.005;p.inputState.pinching&&g>M+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=M-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&u!==null&&(o=u),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return h!==null&&(h.visible=o!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new rl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Uc(a,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(e-a)*6*n:n<1/2?e:n<2/3?a+(e-a)*6*(2/3-n):a}class Rt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,n),this}setRGB(e,n,r,o=Mt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Mt.colorSpaceToWorking(this,o),this}setHSL(e,n,r,o=Mt.workingColorSpace){if(e=H0(e,1),n=gt(n,0,1),r=gt(r,0,1),n===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+n):r+n-r*n,f=2*r-u;this.r=Uc(f,u,e+1/3),this.g=Uc(f,u,e),this.b=Uc(f,u,e-1/3)}return Mt.colorSpaceToWorking(this,o),this}setStyle(e,n=Zn){function r(u){u!==void 0&&parseFloat(u)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const f=o[1],h=o[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:at("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=o[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(u,16),n);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zn){const r=Qm[e.toLowerCase()];return r!==void 0?this.setHex(r,n):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Mt.workingToColorSpace(pn.copy(this),e),Math.round(gt(pn.r*255,0,255))*65536+Math.round(gt(pn.g*255,0,255))*256+Math.round(gt(pn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Mt.workingColorSpace){Mt.workingToColorSpace(pn.copy(this),n);const r=pn.r,o=pn.g,u=pn.b,f=Math.max(r,o,u),h=Math.min(r,o,u);let m,p;const x=(h+f)/2;if(h===f)m=0,p=0;else{const S=f-h;switch(p=x<=.5?S/(f+h):S/(2-f-h),f){case r:m=(o-u)/S+(o<u?6:0);break;case o:m=(u-r)/S+2;break;case u:m=(r-o)/S+4;break}m/=6}return e.h=m,e.s=p,e.l=x,e}getRGB(e,n=Mt.workingColorSpace){return Mt.workingToColorSpace(pn.copy(this),n),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Zn){Mt.workingToColorSpace(pn.copy(this),e);const n=pn.r,r=pn.g,o=pn.b;return e!==Zn?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+n,Sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Sr),e.getHSL(sl);const r=Rc(Sr.h,sl.h,n),o=Rc(Sr.s,sl.s,n),u=Rc(Sr.l,sl.l,n);return this.setHSL(r,o,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,u=e.elements;return this.r=u[0]*n+u[3]*r+u[6]*o,this.g=u[1]*n+u[4]*r+u[7]*o,this.b=u[2]*n+u[5]*r+u[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Rt;Rt.NAMES=Qm;class nv extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const li=new ie,zi=new ie,Fc=new ie,Vi=new ie,bs=new ie,Ds=new ie,em=new ie,Oc=new ie,Bc=new ie,kc=new ie,zc=new qt,Vc=new qt,Hc=new qt;class ci{constructor(e=new ie,n=new ie,r=new ie){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),li.subVectors(e,n),o.cross(li);const u=o.lengthSq();return u>0?o.multiplyScalar(1/Math.sqrt(u)):o.set(0,0,0)}static getBarycoord(e,n,r,o,u){li.subVectors(o,n),zi.subVectors(r,n),Fc.subVectors(e,n);const f=li.dot(li),h=li.dot(zi),m=li.dot(Fc),p=zi.dot(zi),x=zi.dot(Fc),S=f*p-h*h;if(S===0)return u.set(0,0,0),null;const g=1/S,M=(p*m-h*x)*g,T=(f*x-h*m)*g;return u.set(1-M-T,T,M)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,n,r,o,u,f,h,m){return this.getBarycoord(e,n,r,o,Vi)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,Vi.x),m.addScaledVector(f,Vi.y),m.addScaledVector(h,Vi.z),m)}static getInterpolatedAttribute(e,n,r,o,u,f){return zc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),zc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,r),Hc.fromBufferAttribute(e,o),f.setScalar(0),f.addScaledVector(zc,u.x),f.addScaledVector(Vc,u.y),f.addScaledVector(Hc,u.z),f}static isFrontFacing(e,n,r,o){return li.subVectors(r,n),zi.subVectors(e,n),li.cross(zi).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ci.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,u){return ci.getInterpolation(e,this.a,this.b,this.c,n,r,o,u)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,u=this.c;let f,h;bs.subVectors(o,r),Ds.subVectors(u,r),Oc.subVectors(e,r);const m=bs.dot(Oc),p=Ds.dot(Oc);if(m<=0&&p<=0)return n.copy(r);Bc.subVectors(e,o);const x=bs.dot(Bc),S=Ds.dot(Bc);if(x>=0&&S<=x)return n.copy(o);const g=m*S-x*p;if(g<=0&&m>=0&&x<=0)return f=m/(m-x),n.copy(r).addScaledVector(bs,f);kc.subVectors(e,u);const M=bs.dot(kc),T=Ds.dot(kc);if(T>=0&&M<=T)return n.copy(u);const C=M*p-m*T;if(C<=0&&p>=0&&T<=0)return h=p/(p-T),n.copy(r).addScaledVector(Ds,h);const _=x*T-M*S;if(_<=0&&S-x>=0&&M-T>=0)return em.subVectors(u,o),h=(S-x)/(S-x+(M-T)),n.copy(o).addScaledVector(em,h);const v=1/(_+C+g);return f=C*v,h=g*v,n.copy(r).addScaledVector(bs,f).addScaledVector(Ds,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ga{constructor(e=new ie(1/0,1/0,1/0),n=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=u.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,ui):ui.fromBufferAttribute(u,f),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),al.copy(r.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}const o=e.children;for(let u=0,f=o.length;u<f;u++)this.expandByObject(o[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),ol.subVectors(this.max,La),Ls.subVectors(e.a,La),Is.subVectors(e.b,La),Ns.subVectors(e.c,La),yr.subVectors(Is,Ls),Mr.subVectors(Ns,Is),Gr.subVectors(Ls,Ns);let n=[0,-yr.z,yr.y,0,-Mr.z,Mr.y,0,-Gr.z,Gr.y,yr.z,0,-yr.x,Mr.z,0,-Mr.x,Gr.z,0,-Gr.x,-yr.y,yr.x,0,-Mr.y,Mr.x,0,-Gr.y,Gr.x,0];return!Gc(n,Ls,Is,Ns,ol)||(n=[1,0,0,0,1,0,0,0,1],!Gc(n,Ls,Is,Ns,ol))?!1:(ll.crossVectors(yr,Mr),n=[ll.x,ll.y,ll.z],Gc(n,Ls,Is,Ns,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],ui=new ie,al=new Ga,Ls=new ie,Is=new ie,Ns=new ie,yr=new ie,Mr=new ie,Gr=new ie,La=new ie,ol=new ie,ll=new ie,Wr=new ie;function Gc(a,e,n,r,o){for(let u=0,f=a.length-3;u<=f;u+=3){Wr.fromArray(a,u);const h=o.x*Math.abs(Wr.x)+o.y*Math.abs(Wr.y)+o.z*Math.abs(Wr.z),m=e.dot(Wr),p=n.dot(Wr),x=r.dot(Wr);if(Math.max(-Math.max(m,p,x),Math.min(m,p,x))>h)return!1}return!0}const $t=new ie,ul=new Dt;let iv=0;class wi{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=zp,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,u=this.itemSize;o<u;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)ul.fromBufferAttribute(this,n),ul.applyMatrix3(e),this.setXY(n,ul.x,ul.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix3(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix4(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.applyNormalMatrix(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)$t.fromBufferAttribute(this,n),$t.transformDirection(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=ba(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ba(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ba(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ba(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ba(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),o=Dn(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,u){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),o=Dn(o,this.array),u=Dn(u,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zp&&(e.usage=this.usage),e}}class Jm extends wi{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class eg extends wi{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Ai extends wi{constructor(e,n,r){super(new Float32Array(e),n,r)}}const rv=new Ga,Ia=new ie,Wc=new ie;class Ol{constructor(e=new ie,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):rv.setFromPoints(e).getCenter(r);let o=0;for(let u=0,f=e.length;u<f;u++)o=Math.max(o,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const n=Ia.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Ia,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Wc)),this.expandByPoint(Ia.copy(e.center).sub(Wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sv=0;const $n=new jt,Xc=new In,Us=new ie,zn=new Ga,Na=new Ga,sn=new ie;class di extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B0(e)?eg:Jm)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ct().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,n,r){return $n.makeTranslation(e,n,r),this.applyMatrix4($n),this}scale(e,n,r){return $n.makeScale(e,n,r),this.applyMatrix4($n),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,u=e.length;o<u;o++){const f=e[o];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ai(r,3))}else{const r=Math.min(e.length,n.count);for(let o=0;o<r;o++){const u=e[o];n.setXYZ(o,u.x,u.y,u.z||0)}e.length>n.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ga);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const u=n[r];zn.setFromBufferAttribute(u),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ol);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){const r=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let u=0,f=n.length;u<f;u++){const h=n[u];Na.setFromBufferAttribute(h),this.morphTargetsRelative?(sn.addVectors(zn.min,Na.min),zn.expandByPoint(sn),sn.addVectors(zn.max,Na.max),zn.expandByPoint(sn)):(zn.expandByPoint(Na.min),zn.expandByPoint(Na.max))}zn.getCenter(r);let o=0;for(let u=0,f=e.count;u<f;u++)sn.fromBufferAttribute(e,u),o=Math.max(o,r.distanceToSquared(sn));if(n)for(let u=0,f=n.length;u<f;u++){const h=n[u],m=this.morphTargetsRelative;for(let p=0,x=h.count;p<x;p++)sn.fromBufferAttribute(h,p),m&&(Us.fromBufferAttribute(e,p),sn.add(Us)),o=Math.max(o,r.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),h=[],m=[];for(let A=0;A<r.count;A++)h[A]=new ie,m[A]=new ie;const p=new ie,x=new ie,S=new ie,g=new Dt,M=new Dt,T=new Dt,C=new ie,_=new ie;function v(A,b,fe){p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,b),S.fromBufferAttribute(r,fe),g.fromBufferAttribute(u,A),M.fromBufferAttribute(u,b),T.fromBufferAttribute(u,fe),x.sub(p),S.sub(p),M.sub(g),T.sub(g);const F=1/(M.x*T.y-T.x*M.y);isFinite(F)&&(C.copy(x).multiplyScalar(T.y).addScaledVector(S,-M.y).multiplyScalar(F),_.copy(S).multiplyScalar(M.x).addScaledVector(x,-T.x).multiplyScalar(F),h[A].add(C),h[b].add(C),h[fe].add(C),m[A].add(_),m[b].add(_),m[fe].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let A=0,b=R.length;A<b;++A){const fe=R[A],F=fe.start,te=fe.count;for(let Q=F,oe=F+te;Q<oe;Q+=3)v(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const I=new ie,D=new ie,z=new ie,U=new ie;function k(A){z.fromBufferAttribute(o,A),U.copy(z);const b=h[A];I.copy(b),I.sub(z.multiplyScalar(z.dot(b))).normalize(),D.crossVectors(U,b);const F=D.dot(m[A])<0?-1:1;f.setXYZW(A,I.x,I.y,I.z,F)}for(let A=0,b=R.length;A<b;++A){const fe=R[A],F=fe.start,te=fe.count;for(let Q=F,oe=F+te;Q<oe;Q+=3)k(e.getX(Q+0)),k(e.getX(Q+1)),k(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new wi(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const o=new ie,u=new ie,f=new ie,h=new ie,m=new ie,p=new ie,x=new ie,S=new ie;if(e)for(let g=0,M=e.count;g<M;g+=3){const T=e.getX(g+0),C=e.getX(g+1),_=e.getX(g+2);o.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,_),x.subVectors(f,u),S.subVectors(o,u),x.cross(S),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,_),h.add(x),m.add(x),p.add(x),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(C,m.x,m.y,m.z),r.setXYZ(_,p.x,p.y,p.z)}else for(let g=0,M=n.count;g<M;g+=3)o.fromBufferAttribute(n,g+0),u.fromBufferAttribute(n,g+1),f.fromBufferAttribute(n,g+2),x.subVectors(f,u),S.subVectors(o,u),x.cross(S),r.setXYZ(g+0,x.x,x.y,x.z),r.setXYZ(g+1,x.x,x.y,x.z),r.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)sn.fromBufferAttribute(e,n),sn.normalize(),e.setXYZ(n,sn.x,sn.y,sn.z)}toNonIndexed(){function e(h,m){const p=h.array,x=h.itemSize,S=h.normalized,g=new p.constructor(m.length*x);let M=0,T=0;for(let C=0,_=m.length;C<_;C++){h.isInterleavedBufferAttribute?M=m[C]*h.data.stride+h.offset:M=m[C]*x;for(let v=0;v<x;v++)g[T++]=p[M++]}return new wi(g,x,S)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new di,r=this.index.array,o=this.attributes;for(const h in o){const m=o[h],p=e(m,r);n.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let x=0,S=p.length;x<S;x++){const g=p[x],M=e(g,r);m.push(M)}n.morphAttributes[h]=m}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,m=f.length;h<m;h++){const p=f[h];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const o={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],x=[];for(let S=0,g=p.length;S<g;S++){const M=p[S];x.push(M.toJSON(e.data))}x.length>0&&(o[m]=x,u=!0)}u&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const x=o[p];this.setAttribute(p,x.clone(n))}const u=e.morphAttributes;for(const p in u){const x=[],S=u[p];for(let g=0,M=S.length;g<M;g++)x.push(S[g].clone(n));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,x=f.length;p<x;p++){const S=f[p];this.addGroup(S.start,S.count,S.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let av=0;class Wa extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=ks,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=sf,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){at(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){at(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(r.blending=this.blending),this.side!==Cr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==rf&&(r.blendSrc=this.blendSrc),this.blendDst!==sf&&(r.blendDst=this.blendDst),this.blendEquation!==$r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(u){const f=[];for(const h in u){const m=u[h];delete m.metadata,f.push(m)}return f}if(n){const u=o(e.textures),f=o(e.images);u.length>0&&(r.textures=u),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let u=0;u!==o;++u)r[u]=n[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new ie,Yc=new ie,cl=new ie,Er=new ie,qc=new ie,fl=new ie,jc=new ie;class tg{constructor(e=new ie,n=new ie(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){Yc.copy(e).add(n).multiplyScalar(.5),cl.copy(n).sub(e).normalize(),Er.copy(this.origin).sub(Yc);const u=e.distanceTo(n)*.5,f=-this.direction.dot(cl),h=Er.dot(this.direction),m=-Er.dot(cl),p=Er.lengthSq(),x=Math.abs(1-f*f);let S,g,M,T;if(x>0)if(S=f*m-h,g=f*h-m,T=u*x,S>=0)if(g>=-T)if(g<=T){const C=1/x;S*=C,g*=C,M=S*(S+f*g+2*h)+g*(f*S+g+2*m)+p}else g=u,S=Math.max(0,-(f*g+h)),M=-S*S+g*(g+2*m)+p;else g=-u,S=Math.max(0,-(f*g+h)),M=-S*S+g*(g+2*m)+p;else g<=-T?(S=Math.max(0,-(-f*u+h)),g=S>0?-u:Math.min(Math.max(-u,-m),u),M=-S*S+g*(g+2*m)+p):g<=T?(S=0,g=Math.min(Math.max(-u,-m),u),M=g*(g+2*m)+p):(S=Math.max(0,-(f*u+h)),g=S>0?u:Math.min(Math.max(-u,-m),u),M=-S*S+g*(g+2*m)+p);else g=f>0?-u:u,S=Math.max(0,-(f*g+h)),M=-S*S+g*(g+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(Yc).addScaledVector(cl,g),M}intersectSphere(e,n){Gi.subVectors(e.center,this.origin);const r=Gi.dot(this.direction),o=Gi.dot(Gi)-r*r,u=e.radius*e.radius;if(o>u)return null;const f=Math.sqrt(u-o),h=r-f,m=r+f;return m<0?null:h<0?this.at(m,n):this.at(h,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,u,f,h,m;const p=1/this.direction.x,x=1/this.direction.y,S=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),x>=0?(u=(e.min.y-g.y)*x,f=(e.max.y-g.y)*x):(u=(e.max.y-g.y)*x,f=(e.min.y-g.y)*x),r>f||u>o||((u>r||isNaN(r))&&(r=u),(f<o||isNaN(o))&&(o=f),S>=0?(h=(e.min.z-g.z)*S,m=(e.max.z-g.z)*S):(h=(e.max.z-g.z)*S,m=(e.min.z-g.z)*S),r>m||h>o)||((h>r||r!==r)&&(r=h),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,r,o,u){qc.subVectors(n,e),fl.subVectors(r,e),jc.crossVectors(qc,fl);let f=this.direction.dot(jc),h;if(f>0){if(o)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Er.subVectors(this.origin,e);const m=h*this.direction.dot(fl.crossVectors(Er,fl));if(m<0)return null;const p=h*this.direction.dot(qc.cross(Er));if(p<0||m+p>f)return null;const x=-h*Er.dot(jc);return x<0?null:this.at(x/f,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ng extends Wa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tm=new jt,Xr=new tg,dl=new Ol,nm=new ie,hl=new ie,pl=new ie,ml=new ie,Kc=new ie,gl=new ie,im=new ie,_l=new ie;class Zi extends In{constructor(e=new di,n=new ng){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=o.length;u<f;u++){const h=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,u=r.morphAttributes.position,f=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(u&&h){gl.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const x=h[m],S=u[m];x!==0&&(Kc.fromBufferAttribute(S,e),f?gl.addScaledVector(Kc,x):gl.addScaledVector(Kc.sub(n),x))}n.add(gl)}return n}raycast(e,n){const r=this.geometry,o=this.material,u=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),dl.copy(r.boundingSphere),dl.applyMatrix4(u),Xr.copy(e.ray).recast(e.near),!(dl.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(dl,nm)===null||Xr.origin.distanceToSquared(nm)>(e.far-e.near)**2))&&(tm.copy(u).invert(),Xr.copy(e.ray).applyMatrix4(tm),!(r.boundingBox!==null&&Xr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Xr)))}_computeIntersections(e,n,r){let o;const u=this.geometry,f=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,x=u.attributes.uv1,S=u.attributes.normal,g=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(f))for(let T=0,C=g.length;T<C;T++){const _=g[T],v=f[_.materialIndex],R=Math.max(_.start,M.start),I=Math.min(h.count,Math.min(_.start+_.count,M.start+M.count));for(let D=R,z=I;D<z;D+=3){const U=h.getX(D),k=h.getX(D+1),A=h.getX(D+2);o=vl(this,v,e,r,p,x,S,U,k,A),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=_.materialIndex,n.push(o))}}else{const T=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let _=T,v=C;_<v;_+=3){const R=h.getX(_),I=h.getX(_+1),D=h.getX(_+2);o=vl(this,f,e,r,p,x,S,R,I,D),o&&(o.faceIndex=Math.floor(_/3),n.push(o))}}else if(m!==void 0)if(Array.isArray(f))for(let T=0,C=g.length;T<C;T++){const _=g[T],v=f[_.materialIndex],R=Math.max(_.start,M.start),I=Math.min(m.count,Math.min(_.start+_.count,M.start+M.count));for(let D=R,z=I;D<z;D+=3){const U=D,k=D+1,A=D+2;o=vl(this,v,e,r,p,x,S,U,k,A),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=_.materialIndex,n.push(o))}}else{const T=Math.max(0,M.start),C=Math.min(m.count,M.start+M.count);for(let _=T,v=C;_<v;_+=3){const R=_,I=_+1,D=_+2;o=vl(this,f,e,r,p,x,S,R,I,D),o&&(o.faceIndex=Math.floor(_/3),n.push(o))}}}}function ov(a,e,n,r,o,u,f,h){let m;if(e.side===Ln?m=r.intersectTriangle(f,u,o,!0,h):m=r.intersectTriangle(o,u,f,e.side===Cr,h),m===null)return null;_l.copy(h),_l.applyMatrix4(a.matrixWorld);const p=n.ray.origin.distanceTo(_l);return p<n.near||p>n.far?null:{distance:p,point:_l.clone(),object:a}}function vl(a,e,n,r,o,u,f,h,m,p){a.getVertexPosition(h,hl),a.getVertexPosition(m,pl),a.getVertexPosition(p,ml);const x=ov(a,e,n,r,hl,pl,ml,im);if(x){const S=new ie;ci.getBarycoord(im,hl,pl,ml,S),o&&(x.uv=ci.getInterpolatedAttribute(o,h,m,p,S,new Dt)),u&&(x.uv1=ci.getInterpolatedAttribute(u,h,m,p,S,new Dt)),f&&(x.normal=ci.getInterpolatedAttribute(f,h,m,p,S,new ie),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const g={a:h,b:m,c:p,normal:new ie,materialIndex:0};ci.getNormal(hl,pl,ml,g.normal),x.face=g,x.barycoord=S}return x}class lv extends Mn{constructor(e=null,n=1,r=1,o,u,f,h,m,p=ln,x=ln,S,g){super(null,f,h,m,p,x,o,u,S,g),this.isDataTexture=!0,this.image={data:e,width:n,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $c=new ie,uv=new ie,cv=new ct;class Kr{constructor(e=new ie(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=$c.subVectors(r,n).cross(uv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta($c),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/o;return u<0||u>1?null:n.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||cv.getNormalMatrix(e),o=this.coplanarPoint($c).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yr=new Ol,fv=new Dt(.5,.5),xl=new ie;class ig{constructor(e=new Kr,n=new Kr,r=new Kr,o=new Kr,u=new Kr,f=new Kr){this.planes=[e,n,r,o,u,f]}set(e,n,r,o,u,f){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(r),h[3].copy(o),h[4].copy(u),h[5].copy(f),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Mi,r=!1){const o=this.planes,u=e.elements,f=u[0],h=u[1],m=u[2],p=u[3],x=u[4],S=u[5],g=u[6],M=u[7],T=u[8],C=u[9],_=u[10],v=u[11],R=u[12],I=u[13],D=u[14],z=u[15];if(o[0].setComponents(p-f,M-x,v-T,z-R).normalize(),o[1].setComponents(p+f,M+x,v+T,z+R).normalize(),o[2].setComponents(p+h,M+S,v+C,z+I).normalize(),o[3].setComponents(p-h,M-S,v-C,z-I).normalize(),r)o[4].setComponents(m,g,_,D).normalize(),o[5].setComponents(p-m,M-g,v-_,z-D).normalize();else if(o[4].setComponents(p-m,M-g,v-_,z-D).normalize(),n===Mi)o[5].setComponents(p+m,M+g,v+_,z+D).normalize();else if(n===Il)o[5].setComponents(m,g,_,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);const n=fv.distanceTo(e.center);return Yr.radius=.7071067811865476+n,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(xl.x=o.normal.x>0?e.max.x:e.min.x,xl.y=o.normal.y>0?e.max.y:e.min.y,xl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rg extends Wa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rm=new jt,jf=new tg,Sl=new Ol,yl=new ie;class dv extends In{constructor(e=new di,n=new rg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const r=this.geometry,o=this.matrixWorld,u=e.params.Points.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Sl.copy(r.boundingSphere),Sl.applyMatrix4(o),Sl.radius+=u,e.ray.intersectsSphere(Sl)===!1)return;rm.copy(o).invert(),jf.copy(e.ray).applyMatrix4(rm);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=r.index,S=r.attributes.position;if(p!==null){const g=Math.max(0,f.start),M=Math.min(p.count,f.start+f.count);for(let T=g,C=M;T<C;T++){const _=p.getX(T);yl.fromBufferAttribute(S,_),sm(yl,_,m,o,e,n,this)}}else{const g=Math.max(0,f.start),M=Math.min(S.count,f.start+f.count);for(let T=g,C=M;T<C;T++)yl.fromBufferAttribute(S,T),sm(yl,T,m,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=o.length;u<f;u++){const h=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function sm(a,e,n,r,o,u,f){const h=jf.distanceSqToPoint(a);if(h<n){const m=new ie;jf.closestPointToPoint(a,m),m.applyMatrix4(r);const p=o.ray.origin.distanceTo(m);if(p<o.near||p>o.far)return;u.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class sg extends Mn{constructor(e=[],n=es,r,o,u,f,h,m,p,x){super(e,n,r,o,u,f,h,m,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Va extends Mn{constructor(e,n,r=Ci,o,u,f,h=ln,m=ln,p,x=Ki,S=1){if(x!==Ki&&x!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:n,depth:S};super(g,o,u,f,h,m,x,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new od(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class hv extends Va{constructor(e,n=Ci,r=es,o,u,f=ln,h=ln,m,p=Ki){const x={width:e,height:e,depth:1},S=[x,x,x,x,x,x];super(e,e,n,r,o,u,f,h,m,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ag extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xa extends di{constructor(e=1,n=1,r=1,o=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:u,depthSegments:f};const h=this;o=Math.floor(o),u=Math.floor(u),f=Math.floor(f);const m=[],p=[],x=[],S=[];let g=0,M=0;T("z","y","x",-1,-1,r,n,e,f,u,0),T("z","y","x",1,-1,r,n,-e,f,u,1),T("x","z","y",1,1,e,r,n,o,f,2),T("x","z","y",1,-1,e,r,-n,o,f,3),T("x","y","z",1,-1,e,n,r,o,u,4),T("x","y","z",-1,-1,e,n,-r,o,u,5),this.setIndex(m),this.setAttribute("position",new Ai(p,3)),this.setAttribute("normal",new Ai(x,3)),this.setAttribute("uv",new Ai(S,2));function T(C,_,v,R,I,D,z,U,k,A,b){const fe=D/k,F=z/A,te=D/2,Q=z/2,oe=U/2,$=k+1,ee=A+1;let W=0,j=0;const ae=new ie;for(let le=0;le<ee;le++){const N=le*F-Q;for(let Y=0;Y<$;Y++){const Ae=Y*fe-te;ae[C]=Ae*R,ae[_]=N*I,ae[v]=oe,p.push(ae.x,ae.y,ae.z),ae[C]=0,ae[_]=0,ae[v]=U>0?1:-1,x.push(ae.x,ae.y,ae.z),S.push(Y/k),S.push(1-le/A),W+=1}}for(let le=0;le<A;le++)for(let N=0;N<k;N++){const Y=g+N+$*le,Ae=g+N+$*(le+1),We=g+(N+1)+$*(le+1),$e=g+(N+1)+$*le;m.push(Y,Ae,$e),m.push(Ae,We,$e),j+=6}h.addGroup(M,j,b),M+=j,g+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bl extends di{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const u=e/2,f=n/2,h=Math.floor(r),m=Math.floor(o),p=h+1,x=m+1,S=e/h,g=n/m,M=[],T=[],C=[],_=[];for(let v=0;v<x;v++){const R=v*g-f;for(let I=0;I<p;I++){const D=I*S-u;T.push(D,-R,0),C.push(0,0,1),_.push(I/h),_.push(1-v/m)}}for(let v=0;v<m;v++)for(let R=0;R<h;R++){const I=R+p*v,D=R+p*(v+1),z=R+1+p*(v+1),U=R+1+p*v;M.push(I,D,U),M.push(D,z,U)}this.setIndex(M),this.setAttribute("position",new Ai(T,3)),this.setAttribute("normal",new Ai(C,3)),this.setAttribute("uv",new Ai(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ys(a){const e={};for(const n in a){e[n]={};for(const r in a[n]){const o=a[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function Sn(a){const e={};for(let n=0;n<a.length;n++){const r=Ys(a[n]);for(const o in r)e[o]=r[o]}return e}function pv(a){const e=[];for(let n=0;n<a.length;n++)e.push(a[n].clone());return e}function og(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const mv={clone:Ys,merge:Sn};var gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ri extends Wa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=pv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const f=this.uniforms[o].value;f&&f.isTexture?n.uniforms[o]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?n.uniforms[o]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[o]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[o]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[o]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[o]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[o]={type:"m4",value:f.toArray()}:n.uniforms[o]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class vv extends Ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xv extends Wa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sv extends Wa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ml=new ie,El=new js,vi=new ie;class lg extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ml,El,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,El,vi.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(Ml,El,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,El,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new ie,am=new Dt,om=new Dt;class Qn extends lg{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=qf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qf*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,n){return this.getViewBounds(e,am,om),n.subVectors(om,am)}setViewOffset(e,n,r,o,u,f){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Cc*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,u=-.5*o;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;u+=f.offsetX*o/m,n-=f.offsetY*r/p,o*=f.width/m,r*=f.height/p}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+o,n,n-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class ug extends lg{constructor(e=-1,n=1,r=1,o=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let u=r-e,f=r+e,h=o+n,m=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,f=u+p*this.view.width,h-=x*this.view.offsetY,m=h-x*this.view.height}this.projectionMatrix.makeOrthographic(u,f,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Fs=-90,Os=1;class yv extends In{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Qn(Fs,Os,e,n);o.layers=this.layers,this.add(o);const u=new Qn(Fs,Os,e,n);u.layers=this.layers,this.add(u);const f=new Qn(Fs,Os,e,n);f.layers=this.layers,this.add(f);const h=new Qn(Fs,Os,e,n);h.layers=this.layers,this.add(h);const m=new Qn(Fs,Os,e,n);m.layers=this.layers,this.add(m);const p=new Qn(Fs,Os,e,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,u,f,h,m]=n;for(const p of n)this.remove(p);if(e===Mi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Il)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of n)this.add(p),p.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,f,h,m,p,x]=this.children,S=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(r,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(r,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(r,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,m),e.setRenderTarget(r,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,p),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,x),e.setRenderTarget(S,g,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Mv extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function lm(a,e,n,r){const o=Ev(r);switch(n){case Ym:return a*e;case jm:return a*e/o.components*o.byteLength;case nd:return a*e/o.components*o.byteLength;case Ws:return a*e*2/o.components*o.byteLength;case id:return a*e*2/o.components*o.byteLength;case qm:return a*e*3/o.components*o.byteLength;case fi:return a*e*4/o.components*o.byteLength;case rd:return a*e*4/o.components*o.byteLength;case Cl:case Rl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Pl:case bl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case gf:case vf:return Math.max(a,16)*Math.max(e,8)/4;case mf:case _f:return Math.max(a,8)*Math.max(e,8)/2;case xf:case Sf:case Mf:case Ef:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case yf:case Tf:case wf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case bf:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Df:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case If:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Nf:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Of:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Bf:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case kf:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case zf:case Vf:case Hf:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Gf:case Wf:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Xf:case Yf:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ev(a){switch(a){case Jn:case Hm:return{byteLength:1,components:1};case ka:case Gm:case ji:return{byteLength:2,components:1};case ed:case td:return{byteLength:2,components:4};case Ci:case Jf:case yi:return{byteLength:4,components:1};case Wm:case Xm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qf}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cg(){let a=null,e=!1,n=null,r=null;function o(u,f){n(u,f),r=a.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=a.requestAnimationFrame(o),e=!0)},stop:function(){a.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){a=u}}}function Tv(a){const e=new WeakMap;function n(h,m){const p=h.array,x=h.usage,S=p.byteLength,g=a.createBuffer();a.bindBuffer(m,g),a.bufferData(m,p,x),h.onUploadCallback();let M;if(p instanceof Float32Array)M=a.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=a.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=a.HALF_FLOAT:M=a.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=a.SHORT;else if(p instanceof Uint32Array)M=a.UNSIGNED_INT;else if(p instanceof Int32Array)M=a.INT;else if(p instanceof Int8Array)M=a.BYTE;else if(p instanceof Uint8Array)M=a.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:S}}function r(h,m,p){const x=m.array,S=m.updateRanges;if(a.bindBuffer(p,h),S.length===0)a.bufferSubData(p,0,x);else{S.sort((M,T)=>M.start-T.start);let g=0;for(let M=1;M<S.length;M++){const T=S[g],C=S[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++g,S[g]=C)}S.length=g+1;for(let M=0,T=S.length;M<T;M++){const C=S[M];a.bufferSubData(p,C.start*x.BYTES_PER_ELEMENT,x,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(a.deleteBuffer(m.buffer),e.delete(h))}function f(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,n(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:o,remove:u,update:f}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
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
#endif`,Cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
#endif`,Nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bv=`#ifdef USE_IRIDESCENCE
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
#endif`,kv=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Kv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$v=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,_x=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tx=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,uS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,cS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fS=`#ifdef USE_SKINNING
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
#endif`,dS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,pS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vS=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wS=`uniform sampler2D t2D;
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bS=`#include <common>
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
}`,DS=`#if DEPTH_PACKING == 3200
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
}`,LS=`#define DISTANCE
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
}`,IS=`#define DISTANCE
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
void main () {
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
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,US=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`uniform float scale;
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
}`,OS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,kS=`uniform vec3 diffuse;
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
}`,zS=`#define LAMBERT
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
}`,VS=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,HS=`#define MATCAP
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
}`,GS=`#define MATCAP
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
}`,WS=`#define NORMAL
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
}`,XS=`#define NORMAL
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
}`,YS=`#define PHONG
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
}`,qS=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,jS=`#define STANDARD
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
}`,KS=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,$S=`#define TOON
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
}`,ZS=`#define TOON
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
}`,QS=`uniform float size;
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
}`,JS=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:wv,alphahash_pars_fragment:Av,alphamap_fragment:Cv,alphamap_pars_fragment:Rv,alphatest_fragment:Pv,alphatest_pars_fragment:bv,aomap_fragment:Dv,aomap_pars_fragment:Lv,batching_pars_vertex:Iv,batching_vertex:Nv,begin_vertex:Uv,beginnormal_vertex:Fv,bsdfs:Ov,iridescence_fragment:Bv,bumpmap_pars_fragment:kv,clipping_planes_fragment:zv,clipping_planes_pars_fragment:Vv,clipping_planes_pars_vertex:Hv,clipping_planes_vertex:Gv,color_fragment:Wv,color_pars_fragment:Xv,color_pars_vertex:Yv,color_vertex:qv,common:jv,cube_uv_reflection_fragment:Kv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Zv,displacementmap_vertex:Qv,emissivemap_fragment:Jv,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:rx,envmap_pars_fragment:sx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:_x,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:ux,fog_fragment:cx,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:hx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:vx,lights_toon_pars_fragment:xx,lights_phong_fragment:Sx,lights_phong_pars_fragment:yx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Tx,lights_fragment_maps:wx,lights_fragment_end:Ax,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:bx,map_fragment:Dx,map_pars_fragment:Lx,map_particle_fragment:Ix,map_particle_pars_fragment:Nx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:kx,morphtarget_pars_vertex:zx,morphtarget_vertex:Vx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:Yx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Qx,packing:Jx,premultiplied_alpha_fragment:eS,project_vertex:tS,dithering_fragment:nS,dithering_pars_fragment:iS,roughnessmap_fragment:rS,roughnessmap_pars_fragment:sS,shadowmap_pars_fragment:aS,shadowmap_pars_vertex:oS,shadowmap_vertex:lS,shadowmask_pars_fragment:uS,skinbase_vertex:cS,skinning_pars_vertex:fS,skinning_vertex:dS,skinnormal_vertex:hS,specularmap_fragment:pS,specularmap_pars_fragment:mS,tonemapping_fragment:gS,tonemapping_pars_fragment:_S,transmission_fragment:vS,transmission_pars_fragment:xS,uv_pars_fragment:SS,uv_pars_vertex:yS,uv_vertex:MS,worldpos_vertex:ES,background_vert:TS,background_frag:wS,backgroundCube_vert:AS,backgroundCube_frag:CS,cube_vert:RS,cube_frag:PS,depth_vert:bS,depth_frag:DS,distance_vert:LS,distance_frag:IS,equirect_vert:NS,equirect_frag:US,linedashed_vert:FS,linedashed_frag:OS,meshbasic_vert:BS,meshbasic_frag:kS,meshlambert_vert:zS,meshlambert_frag:VS,meshmatcap_vert:HS,meshmatcap_frag:GS,meshnormal_vert:WS,meshnormal_frag:XS,meshphong_vert:YS,meshphong_frag:qS,meshphysical_vert:jS,meshphysical_frag:KS,meshtoon_vert:$S,meshtoon_frag:ZS,points_vert:QS,points_frag:JS,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},Pe={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Si={basic:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Sn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Sn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Sn([Pe.points,Pe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Sn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Sn([Pe.common,Pe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Sn([Pe.sprite,Pe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Sn([Pe.common,Pe.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Sn([Pe.lights,Pe.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Si.physical={uniforms:Sn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Tl={r:0,b:0,g:0},qr=new $i,ry=new jt;function sy(a,e,n,r,o,u){const f=new Rt(0);let h=o===!0?0:1,m,p,x=null,S=0,g=null;function M(R){let I=R.isScene===!0?R.background:null;if(I&&I.isTexture){const D=R.backgroundBlurriness>0;I=e.get(I,D)}return I}function T(R){let I=!1;const D=M(R);D===null?_(f,h):D&&D.isColor&&(_(D,1),I=!0);const z=a.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,u),(a.autoClear||I)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function C(R,I){const D=M(I);D&&(D.isCubeTexture||D.mapping===Fl)?(p===void 0&&(p=new Zi(new Xa(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Ys(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(z,U,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),qr.copy(I.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(qr)),p.material.toneMapped=Mt.getTransfer(D.colorSpace)!==bt,(x!==D||S!==D.version||g!==a.toneMapping)&&(p.material.needsUpdate=!0,x=D,S=D.version,g=a.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Zi(new Bl(2,2),new Ri({name:"BackgroundMaterial",uniforms:Ys(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.toneMapped=Mt.getTransfer(D.colorSpace)!==bt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(x!==D||S!==D.version||g!==a.toneMapping)&&(m.material.needsUpdate=!0,x=D,S=D.version,g=a.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function _(R,I){R.getRGB(Tl,og(a)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,I,u)}function v(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(R,I=1){f.set(R),h=I,_(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(R){h=R,_(f,h)},render:T,addToRenderList:C,dispose:v}}function ay(a,e){const n=a.getParameter(a.MAX_VERTEX_ATTRIBS),r={},o=g(null);let u=o,f=!1;function h(F,te,Q,oe,$){let ee=!1;const W=S(F,oe,Q,te);u!==W&&(u=W,p(u.object)),ee=M(F,oe,Q,$),ee&&T(F,oe,Q,$),$!==null&&e.update($,a.ELEMENT_ARRAY_BUFFER),(ee||f)&&(f=!1,D(F,te,Q,oe),$!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function m(){return a.createVertexArray()}function p(F){return a.bindVertexArray(F)}function x(F){return a.deleteVertexArray(F)}function S(F,te,Q,oe){const $=oe.wireframe===!0;let ee=r[te.id];ee===void 0&&(ee={},r[te.id]=ee);const W=F.isInstancedMesh===!0?F.id:0;let j=ee[W];j===void 0&&(j={},ee[W]=j);let ae=j[Q.id];ae===void 0&&(ae={},j[Q.id]=ae);let le=ae[$];return le===void 0&&(le=g(m()),ae[$]=le),le}function g(F){const te=[],Q=[],oe=[];for(let $=0;$<n;$++)te[$]=0,Q[$]=0,oe[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:Q,attributeDivisors:oe,object:F,attributes:{},index:null}}function M(F,te,Q,oe){const $=u.attributes,ee=te.attributes;let W=0;const j=Q.getAttributes();for(const ae in j)if(j[ae].location>=0){const N=$[ae];let Y=ee[ae];if(Y===void 0&&(ae==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),ae==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor)),N===void 0||N.attribute!==Y||Y&&N.data!==Y.data)return!0;W++}return u.attributesNum!==W||u.index!==oe}function T(F,te,Q,oe){const $={},ee=te.attributes;let W=0;const j=Q.getAttributes();for(const ae in j)if(j[ae].location>=0){let N=ee[ae];N===void 0&&(ae==="instanceMatrix"&&F.instanceMatrix&&(N=F.instanceMatrix),ae==="instanceColor"&&F.instanceColor&&(N=F.instanceColor));const Y={};Y.attribute=N,N&&N.data&&(Y.data=N.data),$[ae]=Y,W++}u.attributes=$,u.attributesNum=W,u.index=oe}function C(){const F=u.newAttributes;for(let te=0,Q=F.length;te<Q;te++)F[te]=0}function _(F){v(F,0)}function v(F,te){const Q=u.newAttributes,oe=u.enabledAttributes,$=u.attributeDivisors;Q[F]=1,oe[F]===0&&(a.enableVertexAttribArray(F),oe[F]=1),$[F]!==te&&(a.vertexAttribDivisor(F,te),$[F]=te)}function R(){const F=u.newAttributes,te=u.enabledAttributes;for(let Q=0,oe=te.length;Q<oe;Q++)te[Q]!==F[Q]&&(a.disableVertexAttribArray(Q),te[Q]=0)}function I(F,te,Q,oe,$,ee,W){W===!0?a.vertexAttribIPointer(F,te,Q,$,ee):a.vertexAttribPointer(F,te,Q,oe,$,ee)}function D(F,te,Q,oe){C();const $=oe.attributes,ee=Q.getAttributes(),W=te.defaultAttributeValues;for(const j in ee){const ae=ee[j];if(ae.location>=0){let le=$[j];if(le===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),le!==void 0){const N=le.normalized,Y=le.itemSize,Ae=e.get(le);if(Ae===void 0)continue;const We=Ae.buffer,$e=Ae.type,ne=Ae.bytesPerElement,pe=$e===a.INT||$e===a.UNSIGNED_INT||le.gpuType===Jf;if(le.isInterleavedBufferAttribute){const he=le.data,Ue=he.stride,Ve=le.offset;if(he.isInstancedInterleavedBuffer){for(let tt=0;tt<ae.locationSize;tt++)v(ae.location+tt,he.meshPerAttribute);F.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let tt=0;tt<ae.locationSize;tt++)_(ae.location+tt);a.bindBuffer(a.ARRAY_BUFFER,We);for(let tt=0;tt<ae.locationSize;tt++)I(ae.location+tt,Y/ae.locationSize,$e,N,Ue*ne,(Ve+Y/ae.locationSize*tt)*ne,pe)}else{if(le.isInstancedBufferAttribute){for(let he=0;he<ae.locationSize;he++)v(ae.location+he,le.meshPerAttribute);F.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let he=0;he<ae.locationSize;he++)_(ae.location+he);a.bindBuffer(a.ARRAY_BUFFER,We);for(let he=0;he<ae.locationSize;he++)I(ae.location+he,Y/ae.locationSize,$e,N,Y*ne,Y/ae.locationSize*he*ne,pe)}}else if(W!==void 0){const N=W[j];if(N!==void 0)switch(N.length){case 2:a.vertexAttrib2fv(ae.location,N);break;case 3:a.vertexAttrib3fv(ae.location,N);break;case 4:a.vertexAttrib4fv(ae.location,N);break;default:a.vertexAttrib1fv(ae.location,N)}}}}R()}function z(){b();for(const F in r){const te=r[F];for(const Q in te){const oe=te[Q];for(const $ in oe){const ee=oe[$];for(const W in ee)x(ee[W].object),delete ee[W];delete oe[$]}}delete r[F]}}function U(F){if(r[F.id]===void 0)return;const te=r[F.id];for(const Q in te){const oe=te[Q];for(const $ in oe){const ee=oe[$];for(const W in ee)x(ee[W].object),delete ee[W];delete oe[$]}}delete r[F.id]}function k(F){for(const te in r){const Q=r[te];for(const oe in Q){const $=Q[oe];if($[F.id]===void 0)continue;const ee=$[F.id];for(const W in ee)x(ee[W].object),delete ee[W];delete $[F.id]}}}function A(F){for(const te in r){const Q=r[te],oe=F.isInstancedMesh===!0?F.id:0,$=Q[oe];if($!==void 0){for(const ee in $){const W=$[ee];for(const j in W)x(W[j].object),delete W[j];delete $[ee]}delete Q[oe],Object.keys(Q).length===0&&delete r[te]}}}function b(){fe(),f=!0,u!==o&&(u=o,p(u.object))}function fe(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:b,resetDefaultState:fe,dispose:z,releaseStatesOfGeometry:U,releaseStatesOfObject:A,releaseStatesOfProgram:k,initAttributes:C,enableAttribute:_,disableUnusedAttributes:R}}function oy(a,e,n){let r;function o(p){r=p}function u(p,x){a.drawArrays(r,p,x),n.update(x,r,1)}function f(p,x,S){S!==0&&(a.drawArraysInstanced(r,p,x,S),n.update(x,r,S))}function h(p,x,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,x,0,S);let M=0;for(let T=0;T<S;T++)M+=x[T];n.update(M,r,1)}function m(p,x,S,g){if(S===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<p.length;T++)f(p[T],x[T],g[T]);else{M.multiDrawArraysInstancedWEBGL(r,p,0,x,0,g,0,S);let T=0;for(let C=0;C<S;C++)T+=x[C]*g[C];n.update(T,r,1)}}this.setMode=o,this.render=u,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function ly(a,e,n,r){let o;function u(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");o=a.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function f(k){return!(k!==fi&&r.convert(k)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(k){const A=k===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Jn&&r.convert(k)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==yi&&!A)}function m(k){if(k==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const x=m(p);x!==p&&(at("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const S=n.logarithmicDepthBuffer===!0,g=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),T=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=a.getParameter(a.MAX_TEXTURE_SIZE),_=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),v=a.getParameter(a.MAX_VERTEX_ATTRIBS),R=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),I=a.getParameter(a.MAX_VARYING_VECTORS),D=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),z=a.getParameter(a.MAX_SAMPLES),U=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:R,maxVaryings:I,maxFragmentUniforms:D,maxSamples:z,samples:U}}function uy(a){const e=this;let n=null,r=0,o=!1,u=!1;const f=new Kr,h=new ct,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const M=S.length!==0||g||r!==0||o;return o=g,r=S.length,M},this.beginShadows=function(){u=!0,x(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(S,g){n=x(S,g,0)},this.setState=function(S,g,M){const T=S.clippingPlanes,C=S.clipIntersection,_=S.clipShadows,v=a.get(S);if(!o||T===null||T.length===0||u&&!_)u?x(null):p();else{const R=u?0:r,I=R*4;let D=v.clippingState||null;m.value=D,D=x(T,g,I,M);for(let z=0;z!==I;++z)D[z]=n[z];v.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=R}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(S,g,M,T){const C=S!==null?S.length:0;let _=null;if(C!==0){if(_=m.value,T!==!0||_===null){const v=M+C*4,R=g.matrixWorldInverse;h.getNormalMatrix(R),(_===null||_.length<v)&&(_=new Float32Array(v));for(let I=0,D=M;I!==C;++I,D+=4)f.copy(S[I]).applyMatrix4(R,h),f.normal.toArray(_,D),_[D+3]=f.constant}m.value=_,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,_}}const Ar=4,um=[.125,.215,.35,.446,.526,.582],Zr=20,cy=256,Ua=new ug,cm=new Rt;let Zc=null,Qc=0,Jc=0,ef=!1;const fy=new ie;class fm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,r=.1,o=100,u={}){const{size:f=256,position:h=fy}=u;Zc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,o,m,h),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Qc,Jc),this._renderer.xr.enabled=ef,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===es||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ji,format:fi,colorSpace:Xs,depthBuffer:!1},o=dm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dm(e,n,r);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=dy(u)),this._blurMaterial=py(u,e,n),this._ggxMaterial=hy(u,e,n)}return o}_compileMaterial(e){const n=new Zi(new di,e);this._renderer.compile(n,Ua)}_sceneToCubeUV(e,n,r,o,u){const m=new Qn(90,1,n,r),p=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],S=this._renderer,g=S.autoClear,M=S.toneMapping;S.getClearColor(cm),S.toneMapping=Ei,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(o),S.clearDepth(),S.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zi(new Xa,new ng({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,_=C.material;let v=!1;const R=e.background;R?R.isColor&&(_.color.copy(R),e.background=null,v=!0):(_.color.copy(cm),v=!0);for(let I=0;I<6;I++){const D=I%3;D===0?(m.up.set(0,p[I],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+x[I],u.y,u.z)):D===1?(m.up.set(0,0,p[I]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+x[I],u.z)):(m.up.set(0,p[I],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+x[I]));const z=this._cubeSize;Bs(o,D*z,I>2?z:0,z,z),S.setRenderTarget(o),v&&S.render(C,m),S.render(e,m)}S.toneMapping=M,S.autoClear=g,e.background=R}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===es||e.mapping===Gs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());const u=o?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=u;const h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;Bs(n,0,0,3*m,2*m),r.setRenderTarget(n),r.render(f,Ua)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodMeshes.length;for(let u=1;u<o;u++)this._applyGGXFilter(e,u-1,u);n.autoClear=r}_applyGGXFilter(e,n,r){const o=this._renderer,u=this._pingPongRenderTarget,f=this._ggxMaterial,h=this._lodMeshes[r];h.material=f;const m=f.uniforms,p=r/(this._lodMeshes.length-1),x=n/(this._lodMeshes.length-1),S=Math.sqrt(p*p-x*x),g=0+p*1.25,M=S*g,{_lodMax:T}=this,C=this._sizeLods[r],_=3*C*(r>T-Ar?r-T+Ar:0),v=4*(this._cubeSize-C);m.envMap.value=e.texture,m.roughness.value=M,m.mipInt.value=T-n,Bs(u,_,v,3*C,2*C),o.setRenderTarget(u),o.render(h,Ua),m.envMap.value=u.texture,m.roughness.value=0,m.mipInt.value=T-r,Bs(e,_,v,3*C,2*C),o.setRenderTarget(e),o.render(h,Ua)}_blur(e,n,r,o,u){const f=this._pingPongRenderTarget;this._halfBlur(e,f,n,r,o,"latitudinal",u),this._halfBlur(f,e,r,r,o,"longitudinal",u)}_halfBlur(e,n,r,o,u,f,h){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&Tt("blur direction must be either latitudinal or longitudinal!");const x=3,S=this._lodMeshes[o];S.material=p;const g=p.uniforms,M=this._sizeLods[r]-1,T=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),C=u/T,_=isFinite(u)?1+Math.floor(x*C):Zr;_>Zr&&at(`sigmaRadians, ${u}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Zr}`);const v=[];let R=0;for(let k=0;k<Zr;++k){const A=k/C,b=Math.exp(-A*A/2);v.push(b),k===0?R+=b:k<_&&(R+=2*b)}for(let k=0;k<v.length;k++)v[k]=v[k]/R;g.envMap.value=e.texture,g.samples.value=_,g.weights.value=v,g.latitudinal.value=f==="latitudinal",h&&(g.poleAxis.value=h);const{_lodMax:I}=this;g.dTheta.value=T,g.mipInt.value=I-r;const D=this._sizeLods[o],z=3*D*(o>I-Ar?o-I+Ar:0),U=4*(this._cubeSize-D);Bs(n,z,U,3*D,2*D),m.setRenderTarget(n),m.render(S,Ua)}}function dy(a){const e=[],n=[],r=[];let o=a;const u=a-Ar+1+um.length;for(let f=0;f<u;f++){const h=Math.pow(2,o);e.push(h);let m=1/h;f>a-Ar?m=um[f-a+Ar-1]:f===0&&(m=0),n.push(m);const p=1/(h-2),x=-p,S=1+p,g=[x,x,S,x,S,S,x,x,S,S,x,S],M=6,T=6,C=3,_=2,v=1,R=new Float32Array(C*T*M),I=new Float32Array(_*T*M),D=new Float32Array(v*T*M);for(let U=0;U<M;U++){const k=U%3*2/3-1,A=U>2?0:-1,b=[k,A,0,k+2/3,A,0,k+2/3,A+1,0,k,A,0,k+2/3,A+1,0,k,A+1,0];R.set(b,C*T*U),I.set(g,_*T*U);const fe=[U,U,U,U,U,U];D.set(fe,v*T*U)}const z=new di;z.setAttribute("position",new wi(R,C)),z.setAttribute("uv",new wi(I,_)),z.setAttribute("faceIndex",new wi(D,v)),r.push(new Zi(z,null)),o>Ar&&o--}return{lodMeshes:r,sizeLods:e,sigmas:n}}function dm(a,e,n){const r=new Ti(a,e,n);return r.texture.mapping=Fl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Bs(a,e,n,r,o){a.viewport.set(e,n,r,o),a.scissor.set(e,n,r,o)}function hy(a,e,n){return new Ri({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function py(a,e,n){const r=new Float32Array(Zr),o=new ie(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function hm(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function pm(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class fg extends Ti{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new sg(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Xa(5,5,5),u=new Ri({name:"CubemapFromEquirect",uniforms:Ys(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ln,blending:Yi});u.uniforms.tEquirect.value=n;const f=new Zi(o,u),h=n.minFilter;return n.minFilter===Qr&&(n.minFilter=mn),new yv(1,10,this).update(e,f),n.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,n=!0,r=!0,o=!0){const u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(n,r,o);e.setRenderTarget(u)}}function my(a){let e=new WeakMap,n=new WeakMap,r=null;function o(g,M=!1){return g==null?null:M?f(g):u(g)}function u(g){if(g&&g.isTexture){const M=g.mapping;if(M===Tc||M===wc)if(e.has(g)){const T=e.get(g).texture;return h(T,g.mapping)}else{const T=g.image;if(T&&T.height>0){const C=new fg(T.height);return C.fromEquirectangularTexture(a,g),e.set(g,C),g.addEventListener("dispose",p),h(C.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture){const M=g.mapping,T=M===Tc||M===wc,C=M===es||M===Gs;if(T||C){let _=n.get(g);const v=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return r===null&&(r=new fm(a)),_=T?r.fromEquirectangular(g,_):r.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,n.set(g,_),_.texture;if(_!==void 0)return _.texture;{const R=g.image;return T&&R&&R.height>0||C&&R&&m(R)?(r===null&&(r=new fm(a)),_=T?r.fromEquirectangular(g):r.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,n.set(g,_),g.addEventListener("dispose",x),_.texture):null}}}return g}function h(g,M){return M===Tc?g.mapping=es:M===wc&&(g.mapping=Gs),g}function m(g){let M=0;const T=6;for(let C=0;C<T;C++)g[C]!==void 0&&M++;return M===T}function p(g){const M=g.target;M.removeEventListener("dispose",p);const T=e.get(M);T!==void 0&&(e.delete(M),T.dispose())}function x(g){const M=g.target;M.removeEventListener("dispose",x);const T=n.get(M);T!==void 0&&(n.delete(M),T.dispose())}function S(){e=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function gy(a){const e={};function n(r){if(e[r]!==void 0)return e[r];const o=a.getExtension(r);return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&Ul("WebGLRenderer: "+r+" extension not supported."),o}}}function _y(a,e,n,r){const o={},u=new WeakMap;function f(S){const g=S.target;g.index!==null&&e.remove(g.index);for(const T in g.attributes)e.remove(g.attributes[T]);g.removeEventListener("dispose",f),delete o[g.id];const M=u.get(g);M&&(e.remove(M),u.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function h(S,g){return o[g.id]===!0||(g.addEventListener("dispose",f),o[g.id]=!0,n.memory.geometries++),g}function m(S){const g=S.attributes;for(const M in g)e.update(g[M],a.ARRAY_BUFFER)}function p(S){const g=[],M=S.index,T=S.attributes.position;let C=0;if(T===void 0)return;if(M!==null){const R=M.array;C=M.version;for(let I=0,D=R.length;I<D;I+=3){const z=R[I+0],U=R[I+1],k=R[I+2];g.push(z,U,U,k,k,z)}}else{const R=T.array;C=T.version;for(let I=0,D=R.length/3-1;I<D;I+=3){const z=I+0,U=I+1,k=I+2;g.push(z,U,U,k,k,z)}}const _=new(T.count>=65535?eg:Jm)(g,1);_.version=C;const v=u.get(S);v&&e.remove(v),u.set(S,_)}function x(S){const g=u.get(S);if(g){const M=S.index;M!==null&&g.version<M.version&&p(S)}else p(S);return u.get(S)}return{get:h,update:m,getWireframeAttribute:x}}function vy(a,e,n){let r;function o(g){r=g}let u,f;function h(g){u=g.type,f=g.bytesPerElement}function m(g,M){a.drawElements(r,M,u,g*f),n.update(M,r,1)}function p(g,M,T){T!==0&&(a.drawElementsInstanced(r,M,u,g*f,T),n.update(M,r,T))}function x(g,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,u,g,0,T);let _=0;for(let v=0;v<T;v++)_+=M[v];n.update(_,r,1)}function S(g,M,T,C){if(T===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<g.length;v++)p(g[v]/f,M[v],C[v]);else{_.multiDrawElementsInstancedWEBGL(r,M,0,u,g,0,C,0,T);let v=0;for(let R=0;R<T;R++)v+=M[R]*C[R];n.update(v,r,1)}}this.setMode=o,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=x,this.renderMultiDrawInstances=S}function xy(a){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,f,h){switch(n.calls++,f){case a.TRIANGLES:n.triangles+=h*(u/3);break;case a.LINES:n.lines+=h*(u/2);break;case a.LINE_STRIP:n.lines+=h*(u-1);break;case a.LINE_LOOP:n.lines+=h*u;break;case a.POINTS:n.points+=h*u;break;default:Tt("WebGLInfo: Unknown draw mode:",f);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function Sy(a,e,n){const r=new WeakMap,o=new qt;function u(f,h,m){const p=f.morphTargetInfluences,x=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,S=x!==void 0?x.length:0;let g=r.get(h);if(g===void 0||g.count!==S){let fe=function(){A.dispose(),r.delete(h),h.removeEventListener("dispose",fe)};var M=fe;g!==void 0&&g.texture.dispose();const T=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let D=0;T===!0&&(D=1),C===!0&&(D=2),_===!0&&(D=3);let z=h.attributes.position.count*D,U=1;z>e.maxTextureSize&&(U=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const k=new Float32Array(z*U*4*S),A=new $m(k,z,U,S);A.type=yi,A.needsUpdate=!0;const b=D*4;for(let F=0;F<S;F++){const te=v[F],Q=R[F],oe=I[F],$=z*U*4*F;for(let ee=0;ee<te.count;ee++){const W=ee*b;T===!0&&(o.fromBufferAttribute(te,ee),k[$+W+0]=o.x,k[$+W+1]=o.y,k[$+W+2]=o.z,k[$+W+3]=0),C===!0&&(o.fromBufferAttribute(Q,ee),k[$+W+4]=o.x,k[$+W+5]=o.y,k[$+W+6]=o.z,k[$+W+7]=0),_===!0&&(o.fromBufferAttribute(oe,ee),k[$+W+8]=o.x,k[$+W+9]=o.y,k[$+W+10]=o.z,k[$+W+11]=oe.itemSize===4?o.w:1)}}g={count:S,texture:A,size:new Dt(z,U)},r.set(h,g),h.addEventListener("dispose",fe)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(a,"morphTexture",f.morphTexture,n);else{let T=0;for(let _=0;_<p.length;_++)T+=p[_];const C=h.morphTargetsRelative?1:1-T;m.getUniforms().setValue(a,"morphTargetBaseInfluence",C),m.getUniforms().setValue(a,"morphTargetInfluences",p)}m.getUniforms().setValue(a,"morphTargetsTexture",g.texture,n),m.getUniforms().setValue(a,"morphTargetsTextureSize",g.size)}return{update:u}}function yy(a,e,n,r,o){let u=new WeakMap;function f(p){const x=o.render.frame,S=p.geometry,g=e.get(p,S);if(u.get(g)!==x&&(e.update(g),u.set(g,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),u.get(p)!==x&&(n.update(p.instanceMatrix,a.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,a.ARRAY_BUFFER),u.set(p,x))),p.isSkinnedMesh){const M=p.skeleton;u.get(M)!==x&&(M.update(),u.set(M,x))}return g}function h(){u=new WeakMap}function m(p){const x=p.target;x.removeEventListener("dispose",m),r.releaseStatesOfObject(x),n.remove(x.instanceMatrix),x.instanceColor!==null&&n.remove(x.instanceColor)}return{update:f,dispose:h}}const My={[Nm]:"LINEAR_TONE_MAPPING",[Um]:"REINHARD_TONE_MAPPING",[Fm]:"CINEON_TONE_MAPPING",[Om]:"ACES_FILMIC_TONE_MAPPING",[km]:"AGX_TONE_MAPPING",[zm]:"NEUTRAL_TONE_MAPPING",[Bm]:"CUSTOM_TONE_MAPPING"};function Ey(a,e,n,r,o){const u=new Ti(e,n,{type:a,depthBuffer:r,stencilBuffer:o}),f=new Ti(e,n,{type:ji,depthBuffer:!1,stencilBuffer:!1}),h=new di;h.setAttribute("position",new Ai([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ai([0,2,0,0,2,0],2));const m=new vv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Zi(h,m),x=new ug(-1,1,1,-1,0,1);let S=null,g=null,M=!1,T,C=null,_=[],v=!1;this.setSize=function(R,I){u.setSize(R,I),f.setSize(R,I);for(let D=0;D<_.length;D++){const z=_[D];z.setSize&&z.setSize(R,I)}},this.setEffects=function(R){_=R,v=_.length>0&&_[0].isRenderPass===!0;const I=u.width,D=u.height;for(let z=0;z<_.length;z++){const U=_[z];U.setSize&&U.setSize(I,D)}},this.begin=function(R,I){if(M||R.toneMapping===Ei&&_.length===0)return!1;if(C=I,I!==null){const D=I.width,z=I.height;(u.width!==D||u.height!==z)&&this.setSize(D,z)}return v===!1&&R.setRenderTarget(u),T=R.toneMapping,R.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(R,I){R.toneMapping=T,M=!0;let D=u,z=f;for(let U=0;U<_.length;U++){const k=_[U];if(k.enabled!==!1&&(k.render(R,z,D,I),k.needsSwap!==!1)){const A=D;D=z,z=A}}if(S!==R.outputColorSpace||g!==R.toneMapping){S=R.outputColorSpace,g=R.toneMapping,m.defines={},Mt.getTransfer(S)===bt&&(m.defines.SRGB_TRANSFER="");const U=My[g];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,R.setRenderTarget(C),R.render(p,x),C=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){u.dispose(),f.dispose(),h.dispose(),m.dispose()}}const dg=new Mn,Kf=new Va(1,1),hg=new $m,pg=new j0,mg=new sg,mm=[],gm=[],_m=new Float32Array(16),vm=new Float32Array(9),xm=new Float32Array(4);function Ks(a,e,n){const r=a[0];if(r<=0||r>0)return a;const o=e*n;let u=mm[o];if(u===void 0&&(u=new Float32Array(o),mm[o]=u),e!==0){r.toArray(u,0);for(let f=1,h=0;f!==e;++f)h+=n,a[f].toArray(u,h)}return u}function Jt(a,e){if(a.length!==e.length)return!1;for(let n=0,r=a.length;n<r;n++)if(a[n]!==e[n])return!1;return!0}function en(a,e){for(let n=0,r=e.length;n<r;n++)a[n]=e[n]}function zl(a,e){let n=gm[e];n===void 0&&(n=new Int32Array(e),gm[e]=n);for(let r=0;r!==e;++r)n[r]=a.allocateTextureUnit();return n}function Ty(a,e){const n=this.cache;n[0]!==e&&(a.uniform1f(this.addr,e),n[0]=e)}function wy(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;a.uniform2fv(this.addr,e),en(n,e)}}function Ay(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;a.uniform3fv(this.addr,e),en(n,e)}}function Cy(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;a.uniform4fv(this.addr,e),en(n,e)}}function Ry(a,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;a.uniformMatrix2fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;xm.set(r),a.uniformMatrix2fv(this.addr,!1,xm),en(n,r)}}function Py(a,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;a.uniformMatrix3fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;vm.set(r),a.uniformMatrix3fv(this.addr,!1,vm),en(n,r)}}function by(a,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;a.uniformMatrix4fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;_m.set(r),a.uniformMatrix4fv(this.addr,!1,_m),en(n,r)}}function Dy(a,e){const n=this.cache;n[0]!==e&&(a.uniform1i(this.addr,e),n[0]=e)}function Ly(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;a.uniform2iv(this.addr,e),en(n,e)}}function Iy(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;a.uniform3iv(this.addr,e),en(n,e)}}function Ny(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;a.uniform4iv(this.addr,e),en(n,e)}}function Uy(a,e){const n=this.cache;n[0]!==e&&(a.uniform1ui(this.addr,e),n[0]=e)}function Fy(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;a.uniform2uiv(this.addr,e),en(n,e)}}function Oy(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;a.uniform3uiv(this.addr,e),en(n,e)}}function By(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;a.uniform4uiv(this.addr,e),en(n,e)}}function ky(a,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o);let u;this.type===a.SAMPLER_2D_SHADOW?(Kf.compareFunction=n.isReversedDepthBuffer()?ad:sd,u=Kf):u=dg,n.setTexture2D(e||u,o)}function zy(a,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||pg,o)}function Vy(a,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||mg,o)}function Hy(a,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(a.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||hg,o)}function Gy(a){switch(a){case 5126:return Ty;case 35664:return wy;case 35665:return Ay;case 35666:return Cy;case 35674:return Ry;case 35675:return Py;case 35676:return by;case 5124:case 35670:return Dy;case 35667:case 35671:return Ly;case 35668:case 35672:return Iy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Hy}}function Wy(a,e){a.uniform1fv(this.addr,e)}function Xy(a,e){const n=Ks(e,this.size,2);a.uniform2fv(this.addr,n)}function Yy(a,e){const n=Ks(e,this.size,3);a.uniform3fv(this.addr,n)}function qy(a,e){const n=Ks(e,this.size,4);a.uniform4fv(this.addr,n)}function jy(a,e){const n=Ks(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,n)}function Ky(a,e){const n=Ks(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,n)}function $y(a,e){const n=Ks(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,n)}function Zy(a,e){a.uniform1iv(this.addr,e)}function Qy(a,e){a.uniform2iv(this.addr,e)}function Jy(a,e){a.uniform3iv(this.addr,e)}function eM(a,e){a.uniform4iv(this.addr,e)}function tM(a,e){a.uniform1uiv(this.addr,e)}function nM(a,e){a.uniform2uiv(this.addr,e)}function iM(a,e){a.uniform3uiv(this.addr,e)}function rM(a,e){a.uniform4uiv(this.addr,e)}function sM(a,e,n){const r=this.cache,o=e.length,u=zl(n,o);Jt(r,u)||(a.uniform1iv(this.addr,u),en(r,u));let f;this.type===a.SAMPLER_2D_SHADOW?f=Kf:f=dg;for(let h=0;h!==o;++h)n.setTexture2D(e[h]||f,u[h])}function aM(a,e,n){const r=this.cache,o=e.length,u=zl(n,o);Jt(r,u)||(a.uniform1iv(this.addr,u),en(r,u));for(let f=0;f!==o;++f)n.setTexture3D(e[f]||pg,u[f])}function oM(a,e,n){const r=this.cache,o=e.length,u=zl(n,o);Jt(r,u)||(a.uniform1iv(this.addr,u),en(r,u));for(let f=0;f!==o;++f)n.setTextureCube(e[f]||mg,u[f])}function lM(a,e,n){const r=this.cache,o=e.length,u=zl(n,o);Jt(r,u)||(a.uniform1iv(this.addr,u),en(r,u));for(let f=0;f!==o;++f)n.setTexture2DArray(e[f]||hg,u[f])}function uM(a){switch(a){case 5126:return Wy;case 35664:return Xy;case 35665:return Yy;case 35666:return qy;case 35674:return jy;case 35675:return Ky;case 35676:return $y;case 5124:case 35670:return Zy;case 35667:case 35671:return Qy;case 35668:case 35672:return Jy;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}class cM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=Gy(n.type)}}class fM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uM(n.type)}}class dM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let u=0,f=o.length;u!==f;++u){const h=o[u];h.setValue(e,n[h.id],r)}}}const tf=/(\w+)(\])?(\[|\.)?/g;function Sm(a,e){a.seq.push(e),a.map[e.id]=e}function hM(a,e,n){const r=a.name,o=r.length;for(tf.lastIndex=0;;){const u=tf.exec(r),f=tf.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&f+2===o){Sm(n,p===void 0?new cM(h,a,e):new fM(h,a,e));break}else{let S=n.map[h];S===void 0&&(S=new dM(h),Sm(n,S)),n=S}}}class Dl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const h=e.getActiveUniform(n,f),m=e.getUniformLocation(n,h.name);hM(h,m,this)}const o=[],u=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(f):u.push(f);o.length>0&&(this.seq=o.concat(u))}setValue(e,n,r,o){const u=this.map[n];u!==void 0&&u.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let u=0,f=n.length;u!==f;++u){const h=n[u],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,u=e.length;o!==u;++o){const f=e[o];f.id in n&&r.push(f)}return r}}function ym(a,e,n){const r=a.createShader(e);return a.shaderSource(r,n),a.compileShader(r),r}const pM=37297;let mM=0;function gM(a,e){const n=a.split(`
`),r=[],o=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let f=o;f<u;f++){const h=f+1;r.push(`${h===e?">":" "} ${h}: ${n[f]}`)}return r.join(`
`)}const Mm=new ct;function _M(a){Mt._getMatrix(Mm,Mt.workingColorSpace,a);const e=`mat3( ${Mm.elements.map(n=>n.toFixed(4))} )`;switch(Mt.getTransfer(a)){case Ll:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Em(a,e,n){const r=a.getShaderParameter(e,a.COMPILE_STATUS),u=(a.getShaderInfoLog(e)||"").trim();if(r&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return n.toUpperCase()+`

`+u+`

`+gM(a.getShaderSource(e),h)}else return u}function vM(a,e){const n=_M(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const xM={[Nm]:"Linear",[Um]:"Reinhard",[Fm]:"Cineon",[Om]:"ACESFilmic",[km]:"AgX",[zm]:"Neutral",[Bm]:"Custom"};function SM(a,e){const n=xM[e];return n===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wl=new ie;function yM(){Mt.getLuminanceCoefficients(wl);const a=wl.x.toFixed(4),e=wl.y.toFixed(4),n=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function EM(a){const e=[];for(const n in a){const r=a[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function TM(a,e){const n={},r=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const u=a.getActiveAttrib(e,o),f=u.name;let h=1;u.type===a.FLOAT_MAT2&&(h=2),u.type===a.FLOAT_MAT3&&(h=3),u.type===a.FLOAT_MAT4&&(h=4),n[f]={type:u.type,location:a.getAttribLocation(e,f),locationSize:h}}return n}function Ba(a){return a!==""}function Tm(a,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wm(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(a){return a.replace(wM,CM)}const AM=new Map;function CM(a,e){let n=ft[e];if(n===void 0){const r=AM.get(e);if(r!==void 0)n=ft[r],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return $f(n)}const RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Am(a){return a.replace(RM,PM)}function PM(a,e,n,r){let o="";for(let u=parseInt(e);u<parseInt(n);u++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return o}function Cm(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const bM={[Al]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function DM(a){return bM[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const LM={[es]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[Fl]:"ENVMAP_TYPE_CUBE_UV"};function IM(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":LM[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const NM={[Gs]:"ENVMAP_MODE_REFRACTION"};function UM(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":NM[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const FM={[Im]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[C0]:"ENVMAP_BLENDING_ADD"};function OM(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":FM[a.combine]||"ENVMAP_BLENDING_NONE"}function BM(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function kM(a,e,n,r){const o=a.getContext(),u=n.defines;let f=n.vertexShader,h=n.fragmentShader;const m=DM(n),p=IM(n),x=UM(n),S=OM(n),g=BM(n),M=MM(n),T=EM(u),C=o.createProgram();let _,v,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(Ba).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(Ba).join(`
`),v.length>0&&(v+=`
`)):(_=[Cm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+x:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),v=[Cm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+x:"",n.envMap?"#define "+S:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ei?"#define TONE_MAPPING":"",n.toneMapping!==Ei?ft.tonemapping_pars_fragment:"",n.toneMapping!==Ei?SM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,vM("linearToOutputTexel",n.outputColorSpace),yM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ba).join(`
`)),f=$f(f),f=Tm(f,n),f=wm(f,n),h=$f(h),h=Tm(h,n),h=wm(h,n),f=Am(f),h=Am(h),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",n.glslVersion===Vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const I=R+_+f,D=R+v+h,z=ym(o,o.VERTEX_SHADER,I),U=ym(o,o.FRAGMENT_SHADER,D);o.attachShader(C,z),o.attachShader(C,U),n.index0AttributeName!==void 0?o.bindAttribLocation(C,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(C,0,"position"),o.linkProgram(C);function k(F){if(a.debug.checkShaderErrors){const te=o.getProgramInfoLog(C)||"",Q=o.getShaderInfoLog(z)||"",oe=o.getShaderInfoLog(U)||"",$=te.trim(),ee=Q.trim(),W=oe.trim();let j=!0,ae=!0;if(o.getProgramParameter(C,o.LINK_STATUS)===!1)if(j=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(o,C,z,U);else{const le=Em(o,z,"vertex"),N=Em(o,U,"fragment");Tt("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(C,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+$+`
`+le+`
`+N)}else $!==""?at("WebGLProgram: Program Info Log:",$):(ee===""||W==="")&&(ae=!1);ae&&(F.diagnostics={runnable:j,programLog:$,vertexShader:{log:ee,prefix:_},fragmentShader:{log:W,prefix:v}})}o.deleteShader(z),o.deleteShader(U),A=new Dl(o,C),b=TM(o,C)}let A;this.getUniforms=function(){return A===void 0&&k(this),A};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let fe=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return fe===!1&&(fe=o.getProgramParameter(C,pM)),fe},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(C),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=z,this.fragmentShader=U,this}let zM=0;class VM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),u=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(o)===!1&&(f.add(o),o.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new HM(e),n.set(e,r)),r}}class HM{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}}function GM(a,e,n,r,o,u){const f=new Zm,h=new VM,m=new Set,p=[],x=new Map,S=r.logarithmicDepthBuffer;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(A){return m.add(A),A===0?"uv":`uv${A}`}function C(A,b,fe,F,te){const Q=F.fog,oe=te.geometry,$=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,W=e.get(A.envMap||$,ee),j=W&&W.mapping===Fl?W.image.height:null,ae=M[A.type];A.precision!==null&&(g=r.getMaxPrecision(A.precision),g!==A.precision&&at("WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));const le=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,N=le!==void 0?le.length:0;let Y=0;oe.morphAttributes.position!==void 0&&(Y=1),oe.morphAttributes.normal!==void 0&&(Y=2),oe.morphAttributes.color!==void 0&&(Y=3);let Ae,We,$e,ne;if(ae){const St=Si[ae];Ae=St.vertexShader,We=St.fragmentShader}else Ae=A.vertexShader,We=A.fragmentShader,h.update(A),$e=h.getVertexShaderID(A),ne=h.getFragmentShaderID(A);const pe=a.getRenderTarget(),he=a.state.buffers.depth.getReversed(),Ue=te.isInstancedMesh===!0,Ve=te.isBatchedMesh===!0,tt=!!A.map,Gt=!!A.matcap,dt=!!W,vt=!!A.aoMap,At=!!A.lightMap,lt=!!A.bumpMap,Ut=!!A.normalMap,B=!!A.displacementMap,Bt=!!A.emissiveMap,pt=!!A.metalnessMap,xt=!!A.roughnessMap,He=A.anisotropy>0,P=A.clearcoat>0,y=A.dispersion>0,G=A.iridescence>0,de=A.sheen>0,me=A.transmission>0,ue=He&&!!A.anisotropyMap,Oe=P&&!!A.clearcoatMap,Te=P&&!!A.clearcoatNormalMap,qe=P&&!!A.clearcoatRoughnessMap,nt=G&&!!A.iridescenceMap,xe=G&&!!A.iridescenceThicknessMap,Ee=de&&!!A.sheenColorMap,Ge=de&&!!A.sheenRoughnessMap,Be=!!A.specularMap,be=!!A.specularColorMap,ot=!!A.specularIntensityMap,V=me&&!!A.transmissionMap,we=me&&!!A.thicknessMap,ye=!!A.gradientMap,De=!!A.alphaMap,Se=A.alphaTest>0,ce=!!A.alphaHash,ke=!!A.extensions;let it=Ei;A.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(it=a.toneMapping);const Pt={shaderID:ae,shaderType:A.type,shaderName:A.name,vertexShader:Ae,fragmentShader:We,defines:A.defines,customVertexShaderID:$e,customFragmentShaderID:ne,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:Ve,batchingColor:Ve&&te._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&te.instanceColor!==null,instancingMorph:Ue&&te.morphTexture!==null,outputColorSpace:pe===null?a.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Xs,alphaToCoverage:!!A.alphaToCoverage,map:tt,matcap:Gt,envMap:dt,envMapMode:dt&&W.mapping,envMapCubeUVHeight:j,aoMap:vt,lightMap:At,bumpMap:lt,normalMap:Ut,displacementMap:B,emissiveMap:Bt,normalMapObjectSpace:Ut&&A.normalMapType===D0,normalMapTangentSpace:Ut&&A.normalMapType===b0,metalnessMap:pt,roughnessMap:xt,anisotropy:He,anisotropyMap:ue,clearcoat:P,clearcoatMap:Oe,clearcoatNormalMap:Te,clearcoatRoughnessMap:qe,dispersion:y,iridescence:G,iridescenceMap:nt,iridescenceThicknessMap:xe,sheen:de,sheenColorMap:Ee,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:be,specularIntensityMap:ot,transmission:me,transmissionMap:V,thicknessMap:we,gradientMap:ye,opaque:A.transparent===!1&&A.blending===ks&&A.alphaToCoverage===!1,alphaMap:De,alphaTest:Se,alphaHash:ce,combine:A.combine,mapUv:tt&&T(A.map.channel),aoMapUv:vt&&T(A.aoMap.channel),lightMapUv:At&&T(A.lightMap.channel),bumpMapUv:lt&&T(A.bumpMap.channel),normalMapUv:Ut&&T(A.normalMap.channel),displacementMapUv:B&&T(A.displacementMap.channel),emissiveMapUv:Bt&&T(A.emissiveMap.channel),metalnessMapUv:pt&&T(A.metalnessMap.channel),roughnessMapUv:xt&&T(A.roughnessMap.channel),anisotropyMapUv:ue&&T(A.anisotropyMap.channel),clearcoatMapUv:Oe&&T(A.clearcoatMap.channel),clearcoatNormalMapUv:Te&&T(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&T(A.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&T(A.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&T(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&T(A.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&T(A.sheenRoughnessMap.channel),specularMapUv:Be&&T(A.specularMap.channel),specularColorMapUv:be&&T(A.specularColorMap.channel),specularIntensityMapUv:ot&&T(A.specularIntensityMap.channel),transmissionMapUv:V&&T(A.transmissionMap.channel),thicknessMapUv:we&&T(A.thicknessMap.channel),alphaMapUv:De&&T(A.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(Ut||He),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!oe.attributes.uv&&(tt||De),fog:!!Q,useFog:A.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||oe.attributes.normal===void 0&&Ut===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:he,skinning:te.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:A.dithering,shadowMapEnabled:a.shadowMap.enabled&&fe.length>0,shadowMapType:a.shadowMap.type,toneMapping:it,decodeVideoTexture:tt&&A.map.isVideoTexture===!0&&Mt.getTransfer(A.map.colorSpace)===bt,decodeVideoTextureEmissive:Bt&&A.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(A.emissiveMap.colorSpace)===bt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Wi,flipSided:A.side===Ln,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ke&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&A.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pt.vertexUv1s=m.has(1),Pt.vertexUv2s=m.has(2),Pt.vertexUv3s=m.has(3),m.clear(),Pt}function _(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const fe in A.defines)b.push(fe),b.push(A.defines[fe]);return A.isRawShaderMaterial===!1&&(v(b,A),R(b,A),b.push(a.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function v(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function R(A,b){f.disableAll(),b.instancing&&f.enable(0),b.instancingColor&&f.enable(1),b.instancingMorph&&f.enable(2),b.matcap&&f.enable(3),b.envMap&&f.enable(4),b.normalMapObjectSpace&&f.enable(5),b.normalMapTangentSpace&&f.enable(6),b.clearcoat&&f.enable(7),b.iridescence&&f.enable(8),b.alphaTest&&f.enable(9),b.vertexColors&&f.enable(10),b.vertexAlphas&&f.enable(11),b.vertexUv1s&&f.enable(12),b.vertexUv2s&&f.enable(13),b.vertexUv3s&&f.enable(14),b.vertexTangents&&f.enable(15),b.anisotropy&&f.enable(16),b.alphaHash&&f.enable(17),b.batching&&f.enable(18),b.dispersion&&f.enable(19),b.batchingColor&&f.enable(20),b.gradientMap&&f.enable(21),A.push(f.mask),f.disableAll(),b.fog&&f.enable(0),b.useFog&&f.enable(1),b.flatShading&&f.enable(2),b.logarithmicDepthBuffer&&f.enable(3),b.reversedDepthBuffer&&f.enable(4),b.skinning&&f.enable(5),b.morphTargets&&f.enable(6),b.morphNormals&&f.enable(7),b.morphColors&&f.enable(8),b.premultipliedAlpha&&f.enable(9),b.shadowMapEnabled&&f.enable(10),b.doubleSided&&f.enable(11),b.flipSided&&f.enable(12),b.useDepthPacking&&f.enable(13),b.dithering&&f.enable(14),b.transmission&&f.enable(15),b.sheen&&f.enable(16),b.opaque&&f.enable(17),b.pointsUvs&&f.enable(18),b.decodeVideoTexture&&f.enable(19),b.decodeVideoTextureEmissive&&f.enable(20),b.alphaToCoverage&&f.enable(21),A.push(f.mask)}function I(A){const b=M[A.type];let fe;if(b){const F=Si[b];fe=mv.clone(F.uniforms)}else fe=A.uniforms;return fe}function D(A,b){let fe=x.get(b);return fe!==void 0?++fe.usedTimes:(fe=new kM(a,b,A,o),p.push(fe),x.set(b,fe)),fe}function z(A){if(--A.usedTimes===0){const b=p.indexOf(A);p[b]=p[p.length-1],p.pop(),x.delete(A.cacheKey),A.destroy()}}function U(A){h.remove(A)}function k(){h.dispose()}return{getParameters:C,getProgramCacheKey:_,getUniforms:I,acquireProgram:D,releaseProgram:z,releaseShaderCache:U,programs:p,dispose:k}}function WM(){let a=new WeakMap;function e(f){return a.has(f)}function n(f){let h=a.get(f);return h===void 0&&(h={},a.set(f,h)),h}function r(f){a.delete(f)}function o(f,h,m){a.get(f)[h]=m}function u(){a=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:u}}function XM(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function Rm(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Pm(){const a=[];let e=0;const n=[],r=[],o=[];function u(){e=0,n.length=0,r.length=0,o.length=0}function f(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function h(g,M,T,C,_,v){let R=a[e];return R===void 0?(R={id:g.id,object:g,geometry:M,material:T,materialVariant:f(g),groupOrder:C,renderOrder:g.renderOrder,z:_,group:v},a[e]=R):(R.id=g.id,R.object=g,R.geometry=M,R.material=T,R.materialVariant=f(g),R.groupOrder=C,R.renderOrder=g.renderOrder,R.z=_,R.group=v),e++,R}function m(g,M,T,C,_,v){const R=h(g,M,T,C,_,v);T.transmission>0?r.push(R):T.transparent===!0?o.push(R):n.push(R)}function p(g,M,T,C,_,v){const R=h(g,M,T,C,_,v);T.transmission>0?r.unshift(R):T.transparent===!0?o.unshift(R):n.unshift(R)}function x(g,M){n.length>1&&n.sort(g||XM),r.length>1&&r.sort(M||Rm),o.length>1&&o.sort(M||Rm)}function S(){for(let g=e,M=a.length;g<M;g++){const T=a[g];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:n,transmissive:r,transparent:o,init:u,push:m,unshift:p,finish:S,sort:x}}function YM(){let a=new WeakMap;function e(r,o){const u=a.get(r);let f;return u===void 0?(f=new Pm,a.set(r,[f])):o>=u.length?(f=new Pm,u.push(f)):f=u[o],f}function n(){a=new WeakMap}return{get:e,dispose:n}}function qM(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ie,color:new Rt};break;case"SpotLight":n={position:new ie,direction:new ie,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ie,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ie,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":n={color:new Rt,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return a[e.id]=n,n}}}function jM(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=n,n}}}let KM=0;function $M(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function ZM(a){const e=new qM,n=jM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ie);const o=new ie,u=new jt,f=new jt;function h(p){let x=0,S=0,g=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let M=0,T=0,C=0,_=0,v=0,R=0,I=0,D=0,z=0,U=0,k=0;p.sort($M);for(let b=0,fe=p.length;b<fe;b++){const F=p[b],te=F.color,Q=F.intensity,oe=F.distance;let $=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ws?$=F.shadow.map.texture:$=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)x+=te.r*Q,S+=te.g*Q,g+=te.b*Q;else if(F.isLightProbe){for(let ee=0;ee<9;ee++)r.probe[ee].addScaledVector(F.sh.coefficients[ee],Q);k++}else if(F.isDirectionalLight){const ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const W=F.shadow,j=n.get(F);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,r.directionalShadow[M]=j,r.directionalShadowMap[M]=$,r.directionalShadowMatrix[M]=F.shadow.matrix,R++}r.directional[M]=ee,M++}else if(F.isSpotLight){const ee=e.get(F);ee.position.setFromMatrixPosition(F.matrixWorld),ee.color.copy(te).multiplyScalar(Q),ee.distance=oe,ee.coneCos=Math.cos(F.angle),ee.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ee.decay=F.decay,r.spot[C]=ee;const W=F.shadow;if(F.map&&(r.spotLightMap[z]=F.map,z++,W.updateMatrices(F),F.castShadow&&U++),r.spotLightMatrix[C]=W.matrix,F.castShadow){const j=n.get(F);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,r.spotShadow[C]=j,r.spotShadowMap[C]=$,D++}C++}else if(F.isRectAreaLight){const ee=e.get(F);ee.color.copy(te).multiplyScalar(Q),ee.halfWidth.set(F.width*.5,0,0),ee.halfHeight.set(0,F.height*.5,0),r.rectArea[_]=ee,_++}else if(F.isPointLight){const ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),ee.distance=F.distance,ee.decay=F.decay,F.castShadow){const W=F.shadow,j=n.get(F);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,r.pointShadow[T]=j,r.pointShadowMap[T]=$,r.pointShadowMatrix[T]=F.shadow.matrix,I++}r.point[T]=ee,T++}else if(F.isHemisphereLight){const ee=e.get(F);ee.skyColor.copy(F.color).multiplyScalar(Q),ee.groundColor.copy(F.groundColor).multiplyScalar(Q),r.hemi[v]=ee,v++}}_>0&&(a.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=S,r.ambient[2]=g;const A=r.hash;(A.directionalLength!==M||A.pointLength!==T||A.spotLength!==C||A.rectAreaLength!==_||A.hemiLength!==v||A.numDirectionalShadows!==R||A.numPointShadows!==I||A.numSpotShadows!==D||A.numSpotMaps!==z||A.numLightProbes!==k)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=_,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.pointShadow.length=I,r.pointShadowMap.length=I,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=R,r.pointShadowMatrix.length=I,r.spotLightMatrix.length=D+z-U,r.spotLightMap.length=z,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=k,A.directionalLength=M,A.pointLength=T,A.spotLength=C,A.rectAreaLength=_,A.hemiLength=v,A.numDirectionalShadows=R,A.numPointShadows=I,A.numSpotShadows=D,A.numSpotMaps=z,A.numLightProbes=k,r.version=KM++)}function m(p,x){let S=0,g=0,M=0,T=0,C=0;const _=x.matrixWorldInverse;for(let v=0,R=p.length;v<R;v++){const I=p[v];if(I.isDirectionalLight){const D=r.directional[S];D.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(_),S++}else if(I.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),D.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(_),M++}else if(I.isRectAreaLight){const D=r.rectArea[T];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),f.identity(),u.copy(I.matrixWorld),u.premultiply(_),f.extractRotation(u),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(f),D.halfHeight.applyMatrix4(f),T++}else if(I.isPointLight){const D=r.point[g];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),g++}else if(I.isHemisphereLight){const D=r.hemi[C];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(_),C++}}}return{setup:h,setupView:m,state:r}}function bm(a){const e=new ZM(a),n=[],r=[];function o(x){p.camera=x,n.length=0,r.length=0}function u(x){n.push(x)}function f(x){r.push(x)}function h(){e.setup(n)}function m(x){e.setupView(n,x)}const p={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:h,setupLightsView:m,pushLight:u,pushShadow:f}}function QM(a){let e=new WeakMap;function n(o,u=0){const f=e.get(o);let h;return f===void 0?(h=new bm(a),e.set(o,[h])):u>=f.length?(h=new bm(a),f.push(h)):h=f[u],h}function r(){e=new WeakMap}return{get:n,dispose:r}}const JM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tE=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],nE=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],Dm=new jt,Fa=new ie,nf=new ie;function iE(a,e,n){let r=new ig;const o=new Dt,u=new Dt,f=new qt,h=new xv,m=new Sv,p={},x=n.maxTextureSize,S={[Cr]:Ln,[Ln]:Cr,[Wi]:Wi},g=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:JM,fragmentShader:eE}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const T=new di;T.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Zi(T,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let v=this.type;this.render=function(U,k,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;this.type===o0&&(at("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Al);const b=a.getRenderTarget(),fe=a.getActiveCubeFace(),F=a.getActiveMipmapLevel(),te=a.state;te.setBlending(Yi),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const Q=v!==this.type;Q&&k.traverse(function(oe){oe.material&&(Array.isArray(oe.material)?oe.material.forEach($=>$.needsUpdate=!0):oe.material.needsUpdate=!0)});for(let oe=0,$=U.length;oe<$;oe++){const ee=U[oe],W=ee.shadow;if(W===void 0){at("WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const j=W.getFrameExtents();o.multiply(j),u.copy(W.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(u.x=Math.floor(x/j.x),o.x=u.x*j.x,W.mapSize.x=u.x),o.y>x&&(u.y=Math.floor(x/j.y),o.y=u.y*j.y,W.mapSize.y=u.y));const ae=a.state.buffers.depth.getReversed();if(W.camera._reversedDepth=ae,W.map===null||Q===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Oa){if(ee.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ti(o.x,o.y,{format:Ws,type:ji,minFilter:mn,magFilter:mn,generateMipmaps:!1}),W.map.texture.name=ee.name+".shadowMap",W.map.depthTexture=new Va(o.x,o.y,yi),W.map.depthTexture.name=ee.name+".shadowMapDepth",W.map.depthTexture.format=Ki,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln}else ee.isPointLight?(W.map=new fg(o.x),W.map.depthTexture=new hv(o.x,Ci)):(W.map=new Ti(o.x,o.y),W.map.depthTexture=new Va(o.x,o.y,Ci)),W.map.depthTexture.name=ee.name+".shadowMap",W.map.depthTexture.format=Ki,this.type===Al?(W.map.depthTexture.compareFunction=ae?ad:sd,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln);W.camera.updateProjectionMatrix()}const le=W.map.isWebGLCubeRenderTarget?6:1;for(let N=0;N<le;N++){if(W.map.isWebGLCubeRenderTarget)a.setRenderTarget(W.map,N),a.clear();else{N===0&&(a.setRenderTarget(W.map),a.clear());const Y=W.getViewport(N);f.set(u.x*Y.x,u.y*Y.y,u.x*Y.z,u.y*Y.w),te.viewport(f)}if(ee.isPointLight){const Y=W.camera,Ae=W.matrix,We=ee.distance||Y.far;We!==Y.far&&(Y.far=We,Y.updateProjectionMatrix()),Fa.setFromMatrixPosition(ee.matrixWorld),Y.position.copy(Fa),nf.copy(Y.position),nf.add(tE[N]),Y.up.copy(nE[N]),Y.lookAt(nf),Y.updateMatrixWorld(),Ae.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Dm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Dm,Y.coordinateSystem,Y.reversedDepth)}else W.updateMatrices(ee);r=W.getFrustum(),D(k,A,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Oa&&R(W,A),W.needsUpdate=!1}v=this.type,_.needsUpdate=!1,a.setRenderTarget(b,fe,F)};function R(U,k){const A=e.update(C);g.defines.VSM_SAMPLES!==U.blurSamples&&(g.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Ti(o.x,o.y,{format:Ws,type:ji})),g.uniforms.shadow_pass.value=U.map.depthTexture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,a.setRenderTarget(U.mapPass),a.clear(),a.renderBufferDirect(k,null,A,g,C,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,a.setRenderTarget(U.map),a.clear(),a.renderBufferDirect(k,null,A,M,C,null)}function I(U,k,A,b){let fe=null;const F=A.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(F!==void 0)fe=F;else if(fe=A.isPointLight===!0?m:h,a.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const te=fe.uuid,Q=k.uuid;let oe=p[te];oe===void 0&&(oe={},p[te]=oe);let $=oe[Q];$===void 0&&($=fe.clone(),oe[Q]=$,k.addEventListener("dispose",z)),fe=$}if(fe.visible=k.visible,fe.wireframe=k.wireframe,b===Oa?fe.side=k.shadowSide!==null?k.shadowSide:k.side:fe.side=k.shadowSide!==null?k.shadowSide:S[k.side],fe.alphaMap=k.alphaMap,fe.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,fe.map=k.map,fe.clipShadows=k.clipShadows,fe.clippingPlanes=k.clippingPlanes,fe.clipIntersection=k.clipIntersection,fe.displacementMap=k.displacementMap,fe.displacementScale=k.displacementScale,fe.displacementBias=k.displacementBias,fe.wireframeLinewidth=k.wireframeLinewidth,fe.linewidth=k.linewidth,A.isPointLight===!0&&fe.isMeshDistanceMaterial===!0){const te=a.properties.get(fe);te.light=A}return fe}function D(U,k,A,b,fe){if(U.visible===!1)return;if(U.layers.test(k.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&fe===Oa)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,U.matrixWorld);const Q=e.update(U),oe=U.material;if(Array.isArray(oe)){const $=Q.groups;for(let ee=0,W=$.length;ee<W;ee++){const j=$[ee],ae=oe[j.materialIndex];if(ae&&ae.visible){const le=I(U,ae,b,fe);U.onBeforeShadow(a,U,k,A,Q,le,j),a.renderBufferDirect(A,null,Q,le,U,j),U.onAfterShadow(a,U,k,A,Q,le,j)}}}else if(oe.visible){const $=I(U,oe,b,fe);U.onBeforeShadow(a,U,k,A,Q,$,null),a.renderBufferDirect(A,null,Q,$,U,null),U.onAfterShadow(a,U,k,A,Q,$,null)}}const te=U.children;for(let Q=0,oe=te.length;Q<oe;Q++)D(te[Q],k,A,b,fe)}function z(U){U.target.removeEventListener("dispose",z);for(const A in p){const b=p[A],fe=U.target.uuid;fe in b&&(b[fe].dispose(),delete b[fe])}}}function rE(a,e){function n(){let V=!1;const we=new qt;let ye=null;const De=new qt(0,0,0,0);return{setMask:function(Se){ye!==Se&&!V&&(a.colorMask(Se,Se,Se,Se),ye=Se)},setLocked:function(Se){V=Se},setClear:function(Se,ce,ke,it,Pt){Pt===!0&&(Se*=it,ce*=it,ke*=it),we.set(Se,ce,ke,it),De.equals(we)===!1&&(a.clearColor(Se,ce,ke,it),De.copy(we))},reset:function(){V=!1,ye=null,De.set(-1,0,0,0)}}}function r(){let V=!1,we=!1,ye=null,De=null,Se=null;return{setReversed:function(ce){if(we!==ce){const ke=e.get("EXT_clip_control");ce?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),we=ce;const it=Se;Se=null,this.setClear(it)}},getReversed:function(){return we},setTest:function(ce){ce?pe(a.DEPTH_TEST):he(a.DEPTH_TEST)},setMask:function(ce){ye!==ce&&!V&&(a.depthMask(ce),ye=ce)},setFunc:function(ce){if(we&&(ce=V0[ce]),De!==ce){switch(ce){case af:a.depthFunc(a.NEVER);break;case of:a.depthFunc(a.ALWAYS);break;case lf:a.depthFunc(a.LESS);break;case Hs:a.depthFunc(a.LEQUAL);break;case uf:a.depthFunc(a.EQUAL);break;case cf:a.depthFunc(a.GEQUAL);break;case ff:a.depthFunc(a.GREATER);break;case df:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}De=ce}},setLocked:function(ce){V=ce},setClear:function(ce){Se!==ce&&(Se=ce,we&&(ce=1-ce),a.clearDepth(ce))},reset:function(){V=!1,ye=null,De=null,Se=null,we=!1}}}function o(){let V=!1,we=null,ye=null,De=null,Se=null,ce=null,ke=null,it=null,Pt=null;return{setTest:function(St){V||(St?pe(a.STENCIL_TEST):he(a.STENCIL_TEST))},setMask:function(St){we!==St&&!V&&(a.stencilMask(St),we=St)},setFunc:function(St,Vn,gn){(ye!==St||De!==Vn||Se!==gn)&&(a.stencilFunc(St,Vn,gn),ye=St,De=Vn,Se=gn)},setOp:function(St,Vn,gn){(ce!==St||ke!==Vn||it!==gn)&&(a.stencilOp(St,Vn,gn),ce=St,ke=Vn,it=gn)},setLocked:function(St){V=St},setClear:function(St){Pt!==St&&(a.clearStencil(St),Pt=St)},reset:function(){V=!1,we=null,ye=null,De=null,Se=null,ce=null,ke=null,it=null,Pt=null}}}const u=new n,f=new r,h=new o,m=new WeakMap,p=new WeakMap;let x={},S={},g=new WeakMap,M=[],T=null,C=!1,_=null,v=null,R=null,I=null,D=null,z=null,U=null,k=new Rt(0,0,0),A=0,b=!1,fe=null,F=null,te=null,Q=null,oe=null;const $=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,W=0;const j=a.getParameter(a.VERSION);j.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(j)[1]),ee=W>=1):j.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ee=W>=2);let ae=null,le={};const N=a.getParameter(a.SCISSOR_BOX),Y=a.getParameter(a.VIEWPORT),Ae=new qt().fromArray(N),We=new qt().fromArray(Y);function $e(V,we,ye,De){const Se=new Uint8Array(4),ce=a.createTexture();a.bindTexture(V,ce),a.texParameteri(V,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(V,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ke=0;ke<ye;ke++)V===a.TEXTURE_3D||V===a.TEXTURE_2D_ARRAY?a.texImage3D(we,0,a.RGBA,1,1,De,0,a.RGBA,a.UNSIGNED_BYTE,Se):a.texImage2D(we+ke,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Se);return ce}const ne={};ne[a.TEXTURE_2D]=$e(a.TEXTURE_2D,a.TEXTURE_2D,1),ne[a.TEXTURE_CUBE_MAP]=$e(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[a.TEXTURE_2D_ARRAY]=$e(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ne[a.TEXTURE_3D]=$e(a.TEXTURE_3D,a.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),h.setClear(0),pe(a.DEPTH_TEST),f.setFunc(Hs),lt(!1),Ut(Up),pe(a.CULL_FACE),vt(Yi);function pe(V){x[V]!==!0&&(a.enable(V),x[V]=!0)}function he(V){x[V]!==!1&&(a.disable(V),x[V]=!1)}function Ue(V,we){return S[V]!==we?(a.bindFramebuffer(V,we),S[V]=we,V===a.DRAW_FRAMEBUFFER&&(S[a.FRAMEBUFFER]=we),V===a.FRAMEBUFFER&&(S[a.DRAW_FRAMEBUFFER]=we),!0):!1}function Ve(V,we){let ye=M,De=!1;if(V){ye=g.get(we),ye===void 0&&(ye=[],g.set(we,ye));const Se=V.textures;if(ye.length!==Se.length||ye[0]!==a.COLOR_ATTACHMENT0){for(let ce=0,ke=Se.length;ce<ke;ce++)ye[ce]=a.COLOR_ATTACHMENT0+ce;ye.length=Se.length,De=!0}}else ye[0]!==a.BACK&&(ye[0]=a.BACK,De=!0);De&&a.drawBuffers(ye)}function tt(V){return T!==V?(a.useProgram(V),T=V,!0):!1}const Gt={[$r]:a.FUNC_ADD,[u0]:a.FUNC_SUBTRACT,[c0]:a.FUNC_REVERSE_SUBTRACT};Gt[f0]=a.MIN,Gt[d0]=a.MAX;const dt={[h0]:a.ZERO,[p0]:a.ONE,[m0]:a.SRC_COLOR,[rf]:a.SRC_ALPHA,[y0]:a.SRC_ALPHA_SATURATE,[x0]:a.DST_COLOR,[_0]:a.DST_ALPHA,[g0]:a.ONE_MINUS_SRC_COLOR,[sf]:a.ONE_MINUS_SRC_ALPHA,[S0]:a.ONE_MINUS_DST_COLOR,[v0]:a.ONE_MINUS_DST_ALPHA,[M0]:a.CONSTANT_COLOR,[E0]:a.ONE_MINUS_CONSTANT_COLOR,[T0]:a.CONSTANT_ALPHA,[w0]:a.ONE_MINUS_CONSTANT_ALPHA};function vt(V,we,ye,De,Se,ce,ke,it,Pt,St){if(V===Yi){C===!0&&(he(a.BLEND),C=!1);return}if(C===!1&&(pe(a.BLEND),C=!0),V!==l0){if(V!==_||St!==b){if((v!==$r||D!==$r)&&(a.blendEquation(a.FUNC_ADD),v=$r,D=$r),St)switch(V){case ks:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Fp:a.blendFunc(a.ONE,a.ONE);break;case Op:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Bp:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Tt("WebGLState: Invalid blending: ",V);break}else switch(V){case ks:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Fp:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Op:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bp:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",V);break}R=null,I=null,z=null,U=null,k.set(0,0,0),A=0,_=V,b=St}return}Se=Se||we,ce=ce||ye,ke=ke||De,(we!==v||Se!==D)&&(a.blendEquationSeparate(Gt[we],Gt[Se]),v=we,D=Se),(ye!==R||De!==I||ce!==z||ke!==U)&&(a.blendFuncSeparate(dt[ye],dt[De],dt[ce],dt[ke]),R=ye,I=De,z=ce,U=ke),(it.equals(k)===!1||Pt!==A)&&(a.blendColor(it.r,it.g,it.b,Pt),k.copy(it),A=Pt),_=V,b=!1}function At(V,we){V.side===Wi?he(a.CULL_FACE):pe(a.CULL_FACE);let ye=V.side===Ln;we&&(ye=!ye),lt(ye),V.blending===ks&&V.transparent===!1?vt(Yi):vt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),f.setFunc(V.depthFunc),f.setTest(V.depthTest),f.setMask(V.depthWrite),u.setMask(V.colorWrite);const De=V.stencilWrite;h.setTest(De),De&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Bt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pe(a.SAMPLE_ALPHA_TO_COVERAGE):he(a.SAMPLE_ALPHA_TO_COVERAGE)}function lt(V){fe!==V&&(V?a.frontFace(a.CW):a.frontFace(a.CCW),fe=V)}function Ut(V){V!==s0?(pe(a.CULL_FACE),V!==F&&(V===Up?a.cullFace(a.BACK):V===a0?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):he(a.CULL_FACE),F=V}function B(V){V!==te&&(ee&&a.lineWidth(V),te=V)}function Bt(V,we,ye){V?(pe(a.POLYGON_OFFSET_FILL),(Q!==we||oe!==ye)&&(Q=we,oe=ye,f.getReversed()&&(we=-we),a.polygonOffset(we,ye))):he(a.POLYGON_OFFSET_FILL)}function pt(V){V?pe(a.SCISSOR_TEST):he(a.SCISSOR_TEST)}function xt(V){V===void 0&&(V=a.TEXTURE0+$-1),ae!==V&&(a.activeTexture(V),ae=V)}function He(V,we,ye){ye===void 0&&(ae===null?ye=a.TEXTURE0+$-1:ye=ae);let De=le[ye];De===void 0&&(De={type:void 0,texture:void 0},le[ye]=De),(De.type!==V||De.texture!==we)&&(ae!==ye&&(a.activeTexture(ye),ae=ye),a.bindTexture(V,we||ne[V]),De.type=V,De.texture=we)}function P(){const V=le[ae];V!==void 0&&V.type!==void 0&&(a.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function y(){try{a.compressedTexImage2D(...arguments)}catch(V){Tt("WebGLState:",V)}}function G(){try{a.compressedTexImage3D(...arguments)}catch(V){Tt("WebGLState:",V)}}function de(){try{a.texSubImage2D(...arguments)}catch(V){Tt("WebGLState:",V)}}function me(){try{a.texSubImage3D(...arguments)}catch(V){Tt("WebGLState:",V)}}function ue(){try{a.compressedTexSubImage2D(...arguments)}catch(V){Tt("WebGLState:",V)}}function Oe(){try{a.compressedTexSubImage3D(...arguments)}catch(V){Tt("WebGLState:",V)}}function Te(){try{a.texStorage2D(...arguments)}catch(V){Tt("WebGLState:",V)}}function qe(){try{a.texStorage3D(...arguments)}catch(V){Tt("WebGLState:",V)}}function nt(){try{a.texImage2D(...arguments)}catch(V){Tt("WebGLState:",V)}}function xe(){try{a.texImage3D(...arguments)}catch(V){Tt("WebGLState:",V)}}function Ee(V){Ae.equals(V)===!1&&(a.scissor(V.x,V.y,V.z,V.w),Ae.copy(V))}function Ge(V){We.equals(V)===!1&&(a.viewport(V.x,V.y,V.z,V.w),We.copy(V))}function Be(V,we){let ye=p.get(we);ye===void 0&&(ye=new WeakMap,p.set(we,ye));let De=ye.get(V);De===void 0&&(De=a.getUniformBlockIndex(we,V.name),ye.set(V,De))}function be(V,we){const De=p.get(we).get(V);m.get(we)!==De&&(a.uniformBlockBinding(we,De,V.__bindingPointIndex),m.set(we,De))}function ot(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),f.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),x={},ae=null,le={},S={},g=new WeakMap,M=[],T=null,C=!1,_=null,v=null,R=null,I=null,D=null,z=null,U=null,k=new Rt(0,0,0),A=0,b=!1,fe=null,F=null,te=null,Q=null,oe=null,Ae.set(0,0,a.canvas.width,a.canvas.height),We.set(0,0,a.canvas.width,a.canvas.height),u.reset(),f.reset(),h.reset()}return{buffers:{color:u,depth:f,stencil:h},enable:pe,disable:he,bindFramebuffer:Ue,drawBuffers:Ve,useProgram:tt,setBlending:vt,setMaterial:At,setFlipSided:lt,setCullFace:Ut,setLineWidth:B,setPolygonOffset:Bt,setScissorTest:pt,activeTexture:xt,bindTexture:He,unbindTexture:P,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:nt,texImage3D:xe,updateUBOMapping:Be,uniformBlockBinding:be,texStorage2D:Te,texStorage3D:qe,texSubImage2D:de,texSubImage3D:me,compressedTexSubImage2D:ue,compressedTexSubImage3D:Oe,scissor:Ee,viewport:Ge,reset:ot}}function sE(a,e,n,r,o,u,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Dt,x=new WeakMap;let S;const g=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,y){return M?new OffscreenCanvas(P,y):Nl("canvas")}function C(P,y,G){let de=1;const me=He(P);if((me.width>G||me.height>G)&&(de=G/Math.max(me.width,me.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ue=Math.floor(de*me.width),Oe=Math.floor(de*me.height);S===void 0&&(S=T(ue,Oe));const Te=y?T(ue,Oe):S;return Te.width=ue,Te.height=Oe,Te.getContext("2d").drawImage(P,0,0,ue,Oe),at("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ue+"x"+Oe+")."),Te}else return"data"in P&&at("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){a.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function I(P,y,G,de,me=!1){if(P!==null){if(a[P]!==void 0)return a[P];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue=y;if(y===a.RED&&(G===a.FLOAT&&(ue=a.R32F),G===a.HALF_FLOAT&&(ue=a.R16F),G===a.UNSIGNED_BYTE&&(ue=a.R8)),y===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(ue=a.R8UI),G===a.UNSIGNED_SHORT&&(ue=a.R16UI),G===a.UNSIGNED_INT&&(ue=a.R32UI),G===a.BYTE&&(ue=a.R8I),G===a.SHORT&&(ue=a.R16I),G===a.INT&&(ue=a.R32I)),y===a.RG&&(G===a.FLOAT&&(ue=a.RG32F),G===a.HALF_FLOAT&&(ue=a.RG16F),G===a.UNSIGNED_BYTE&&(ue=a.RG8)),y===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(ue=a.RG8UI),G===a.UNSIGNED_SHORT&&(ue=a.RG16UI),G===a.UNSIGNED_INT&&(ue=a.RG32UI),G===a.BYTE&&(ue=a.RG8I),G===a.SHORT&&(ue=a.RG16I),G===a.INT&&(ue=a.RG32I)),y===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(ue=a.RGB8UI),G===a.UNSIGNED_SHORT&&(ue=a.RGB16UI),G===a.UNSIGNED_INT&&(ue=a.RGB32UI),G===a.BYTE&&(ue=a.RGB8I),G===a.SHORT&&(ue=a.RGB16I),G===a.INT&&(ue=a.RGB32I)),y===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(ue=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(ue=a.RGBA16UI),G===a.UNSIGNED_INT&&(ue=a.RGBA32UI),G===a.BYTE&&(ue=a.RGBA8I),G===a.SHORT&&(ue=a.RGBA16I),G===a.INT&&(ue=a.RGBA32I)),y===a.RGB&&(G===a.UNSIGNED_INT_5_9_9_9_REV&&(ue=a.RGB9_E5),G===a.UNSIGNED_INT_10F_11F_11F_REV&&(ue=a.R11F_G11F_B10F)),y===a.RGBA){const Oe=me?Ll:Mt.getTransfer(de);G===a.FLOAT&&(ue=a.RGBA32F),G===a.HALF_FLOAT&&(ue=a.RGBA16F),G===a.UNSIGNED_BYTE&&(ue=Oe===bt?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT_4_4_4_4&&(ue=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(ue=a.RGB5_A1)}return(ue===a.R16F||ue===a.R32F||ue===a.RG16F||ue===a.RG32F||ue===a.RGBA16F||ue===a.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function D(P,y){let G;return P?y===null||y===Ci||y===za?G=a.DEPTH24_STENCIL8:y===yi?G=a.DEPTH32F_STENCIL8:y===ka&&(G=a.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ci||y===za?G=a.DEPTH_COMPONENT24:y===yi?G=a.DEPTH_COMPONENT32F:y===ka&&(G=a.DEPTH_COMPONENT16),G}function z(P,y){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function U(P){const y=P.target;y.removeEventListener("dispose",U),A(y),y.isVideoTexture&&x.delete(y)}function k(P){const y=P.target;y.removeEventListener("dispose",k),fe(y)}function A(P){const y=r.get(P);if(y.__webglInit===void 0)return;const G=P.source,de=g.get(G);if(de){const me=de[y.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(P),Object.keys(de).length===0&&g.delete(G)}r.remove(P)}function b(P){const y=r.get(P);a.deleteTexture(y.__webglTexture);const G=P.source,de=g.get(G);delete de[y.__cacheKey],f.memory.textures--}function fe(P){const y=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(y.__webglFramebuffer[de]))for(let me=0;me<y.__webglFramebuffer[de].length;me++)a.deleteFramebuffer(y.__webglFramebuffer[de][me]);else a.deleteFramebuffer(y.__webglFramebuffer[de]);y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer[de])}else{if(Array.isArray(y.__webglFramebuffer))for(let de=0;de<y.__webglFramebuffer.length;de++)a.deleteFramebuffer(y.__webglFramebuffer[de]);else a.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&a.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let de=0;de<y.__webglColorRenderbuffer.length;de++)y.__webglColorRenderbuffer[de]&&a.deleteRenderbuffer(y.__webglColorRenderbuffer[de]);y.__webglDepthRenderbuffer&&a.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=P.textures;for(let de=0,me=G.length;de<me;de++){const ue=r.get(G[de]);ue.__webglTexture&&(a.deleteTexture(ue.__webglTexture),f.memory.textures--),r.remove(G[de])}r.remove(P)}let F=0;function te(){F=0}function Q(){const P=F;return P>=o.maxTextures&&at("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),F+=1,P}function oe(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function $(P,y){const G=r.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const de=P.image;if(de===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,P,y);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+y)}function ee(P,y){const G=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ne(G,P,y);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+y)}function W(P,y){const G=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ne(G,P,y);return}n.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+y)}function j(P,y){const G=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){pe(G,P,y);return}n.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+y)}const ae={[hf]:a.REPEAT,[Xi]:a.CLAMP_TO_EDGE,[pf]:a.MIRRORED_REPEAT},le={[ln]:a.NEAREST,[R0]:a.NEAREST_MIPMAP_NEAREST,[tl]:a.NEAREST_MIPMAP_LINEAR,[mn]:a.LINEAR,[Ac]:a.LINEAR_MIPMAP_NEAREST,[Qr]:a.LINEAR_MIPMAP_LINEAR},N={[L0]:a.NEVER,[O0]:a.ALWAYS,[I0]:a.LESS,[sd]:a.LEQUAL,[N0]:a.EQUAL,[ad]:a.GEQUAL,[U0]:a.GREATER,[F0]:a.NOTEQUAL};function Y(P,y){if(y.type===yi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Ac||y.magFilter===tl||y.magFilter===Qr||y.minFilter===mn||y.minFilter===Ac||y.minFilter===tl||y.minFilter===Qr)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,ae[y.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,ae[y.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,ae[y.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,le[y.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,le[y.minFilter]),y.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,N[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==tl&&y.minFilter!==Qr||y.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");a.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,o.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function Ae(P,y){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",U));const de=y.source;let me=g.get(de);me===void 0&&(me={},g.set(de,me));const ue=oe(y);if(ue!==P.__cacheKey){me[ue]===void 0&&(me[ue]={texture:a.createTexture(),usedTimes:0},f.memory.textures++,G=!0),me[ue].usedTimes++;const Oe=me[P.__cacheKey];Oe!==void 0&&(me[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&b(y)),P.__cacheKey=ue,P.__webglTexture=me[ue].texture}return G}function We(P,y,G){return Math.floor(Math.floor(P/G)/y)}function $e(P,y,G,de){const ue=P.updateRanges;if(ue.length===0)n.texSubImage2D(a.TEXTURE_2D,0,0,0,y.width,y.height,G,de,y.data);else{ue.sort((xe,Ee)=>xe.start-Ee.start);let Oe=0;for(let xe=1;xe<ue.length;xe++){const Ee=ue[Oe],Ge=ue[xe],Be=Ee.start+Ee.count,be=We(Ge.start,y.width,4),ot=We(Ee.start,y.width,4);Ge.start<=Be+1&&be===ot&&We(Ge.start+Ge.count-1,y.width,4)===be?Ee.count=Math.max(Ee.count,Ge.start+Ge.count-Ee.start):(++Oe,ue[Oe]=Ge)}ue.length=Oe+1;const Te=a.getParameter(a.UNPACK_ROW_LENGTH),qe=a.getParameter(a.UNPACK_SKIP_PIXELS),nt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,y.width);for(let xe=0,Ee=ue.length;xe<Ee;xe++){const Ge=ue[xe],Be=Math.floor(Ge.start/4),be=Math.ceil(Ge.count/4),ot=Be%y.width,V=Math.floor(Be/y.width),we=be,ye=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,ot),a.pixelStorei(a.UNPACK_SKIP_ROWS,V),n.texSubImage2D(a.TEXTURE_2D,0,ot,V,we,ye,G,de,y.data)}P.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,Te),a.pixelStorei(a.UNPACK_SKIP_PIXELS,qe),a.pixelStorei(a.UNPACK_SKIP_ROWS,nt)}}function ne(P,y,G){let de=a.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(de=a.TEXTURE_2D_ARRAY),y.isData3DTexture&&(de=a.TEXTURE_3D);const me=Ae(P,y),ue=y.source;n.bindTexture(de,P.__webglTexture,a.TEXTURE0+G);const Oe=r.get(ue);if(ue.version!==Oe.__version||me===!0){n.activeTexture(a.TEXTURE0+G);const Te=Mt.getPrimaries(Mt.workingColorSpace),qe=y.colorSpace===wr?null:Mt.getPrimaries(y.colorSpace),nt=y.colorSpace===wr||Te===qe?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xe=C(y.image,!1,o.maxTextureSize);xe=xt(y,xe);const Ee=u.convert(y.format,y.colorSpace),Ge=u.convert(y.type);let Be=I(y.internalFormat,Ee,Ge,y.colorSpace,y.isVideoTexture);Y(de,y);let be;const ot=y.mipmaps,V=y.isVideoTexture!==!0,we=Oe.__version===void 0||me===!0,ye=ue.dataReady,De=z(y,xe);if(y.isDepthTexture)Be=D(y.format===Jr,y.type),we&&(V?n.texStorage2D(a.TEXTURE_2D,1,Be,xe.width,xe.height):n.texImage2D(a.TEXTURE_2D,0,Be,xe.width,xe.height,0,Ee,Ge,null));else if(y.isDataTexture)if(ot.length>0){V&&we&&n.texStorage2D(a.TEXTURE_2D,De,Be,ot[0].width,ot[0].height);for(let Se=0,ce=ot.length;Se<ce;Se++)be=ot[Se],V?ye&&n.texSubImage2D(a.TEXTURE_2D,Se,0,0,be.width,be.height,Ee,Ge,be.data):n.texImage2D(a.TEXTURE_2D,Se,Be,be.width,be.height,0,Ee,Ge,be.data);y.generateMipmaps=!1}else V?(we&&n.texStorage2D(a.TEXTURE_2D,De,Be,xe.width,xe.height),ye&&$e(y,xe,Ee,Ge)):n.texImage2D(a.TEXTURE_2D,0,Be,xe.width,xe.height,0,Ee,Ge,xe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){V&&we&&n.texStorage3D(a.TEXTURE_2D_ARRAY,De,Be,ot[0].width,ot[0].height,xe.depth);for(let Se=0,ce=ot.length;Se<ce;Se++)if(be=ot[Se],y.format!==fi)if(Ee!==null)if(V){if(ye)if(y.layerUpdates.size>0){const ke=lm(be.width,be.height,y.format,y.type);for(const it of y.layerUpdates){const Pt=be.data.subarray(it*ke/be.data.BYTES_PER_ELEMENT,(it+1)*ke/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,it,be.width,be.height,1,Ee,Pt)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,0,be.width,be.height,xe.depth,Ee,be.data)}else n.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Se,Be,be.width,be.height,xe.depth,0,be.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ye&&n.texSubImage3D(a.TEXTURE_2D_ARRAY,Se,0,0,0,be.width,be.height,xe.depth,Ee,Ge,be.data):n.texImage3D(a.TEXTURE_2D_ARRAY,Se,Be,be.width,be.height,xe.depth,0,Ee,Ge,be.data)}else{V&&we&&n.texStorage2D(a.TEXTURE_2D,De,Be,ot[0].width,ot[0].height);for(let Se=0,ce=ot.length;Se<ce;Se++)be=ot[Se],y.format!==fi?Ee!==null?V?ye&&n.compressedTexSubImage2D(a.TEXTURE_2D,Se,0,0,be.width,be.height,Ee,be.data):n.compressedTexImage2D(a.TEXTURE_2D,Se,Be,be.width,be.height,0,be.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ye&&n.texSubImage2D(a.TEXTURE_2D,Se,0,0,be.width,be.height,Ee,Ge,be.data):n.texImage2D(a.TEXTURE_2D,Se,Be,be.width,be.height,0,Ee,Ge,be.data)}else if(y.isDataArrayTexture)if(V){if(we&&n.texStorage3D(a.TEXTURE_2D_ARRAY,De,Be,xe.width,xe.height,xe.depth),ye)if(y.layerUpdates.size>0){const Se=lm(xe.width,xe.height,y.format,y.type);for(const ce of y.layerUpdates){const ke=xe.data.subarray(ce*Se/xe.data.BYTES_PER_ELEMENT,(ce+1)*Se/xe.data.BYTES_PER_ELEMENT);n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,Ee,Ge,ke)}y.clearLayerUpdates()}else n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ee,Ge,xe.data)}else n.texImage3D(a.TEXTURE_2D_ARRAY,0,Be,xe.width,xe.height,xe.depth,0,Ee,Ge,xe.data);else if(y.isData3DTexture)V?(we&&n.texStorage3D(a.TEXTURE_3D,De,Be,xe.width,xe.height,xe.depth),ye&&n.texSubImage3D(a.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ee,Ge,xe.data)):n.texImage3D(a.TEXTURE_3D,0,Be,xe.width,xe.height,xe.depth,0,Ee,Ge,xe.data);else if(y.isFramebufferTexture){if(we)if(V)n.texStorage2D(a.TEXTURE_2D,De,Be,xe.width,xe.height);else{let Se=xe.width,ce=xe.height;for(let ke=0;ke<De;ke++)n.texImage2D(a.TEXTURE_2D,ke,Be,Se,ce,0,Ee,Ge,null),Se>>=1,ce>>=1}}else if(ot.length>0){if(V&&we){const Se=He(ot[0]);n.texStorage2D(a.TEXTURE_2D,De,Be,Se.width,Se.height)}for(let Se=0,ce=ot.length;Se<ce;Se++)be=ot[Se],V?ye&&n.texSubImage2D(a.TEXTURE_2D,Se,0,0,Ee,Ge,be):n.texImage2D(a.TEXTURE_2D,Se,Be,Ee,Ge,be);y.generateMipmaps=!1}else if(V){if(we){const Se=He(xe);n.texStorage2D(a.TEXTURE_2D,De,Be,Se.width,Se.height)}ye&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,Ee,Ge,xe)}else n.texImage2D(a.TEXTURE_2D,0,Be,Ee,Ge,xe);_(y)&&v(de),Oe.__version=ue.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function pe(P,y,G){if(y.image.length!==6)return;const de=Ae(P,y),me=y.source;n.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+G);const ue=r.get(me);if(me.version!==ue.__version||de===!0){n.activeTexture(a.TEXTURE0+G);const Oe=Mt.getPrimaries(Mt.workingColorSpace),Te=y.colorSpace===wr?null:Mt.getPrimaries(y.colorSpace),qe=y.colorSpace===wr||Oe===Te?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const nt=y.isCompressedTexture||y.image[0].isCompressedTexture,xe=y.image[0]&&y.image[0].isDataTexture,Ee=[];for(let ce=0;ce<6;ce++)!nt&&!xe?Ee[ce]=C(y.image[ce],!0,o.maxCubemapSize):Ee[ce]=xe?y.image[ce].image:y.image[ce],Ee[ce]=xt(y,Ee[ce]);const Ge=Ee[0],Be=u.convert(y.format,y.colorSpace),be=u.convert(y.type),ot=I(y.internalFormat,Be,be,y.colorSpace),V=y.isVideoTexture!==!0,we=ue.__version===void 0||de===!0,ye=me.dataReady;let De=z(y,Ge);Y(a.TEXTURE_CUBE_MAP,y);let Se;if(nt){V&&we&&n.texStorage2D(a.TEXTURE_CUBE_MAP,De,ot,Ge.width,Ge.height);for(let ce=0;ce<6;ce++){Se=Ee[ce].mipmaps;for(let ke=0;ke<Se.length;ke++){const it=Se[ke];y.format!==fi?Be!==null?V?ye&&n.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,0,0,it.width,it.height,Be,it.data):n.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,ot,it.width,it.height,0,it.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ye&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,0,0,it.width,it.height,Be,be,it.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,ot,it.width,it.height,0,Be,be,it.data)}}}else{if(Se=y.mipmaps,V&&we){Se.length>0&&De++;const ce=He(Ee[0]);n.texStorage2D(a.TEXTURE_CUBE_MAP,De,ot,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){V?ye&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ee[ce].width,Ee[ce].height,Be,be,Ee[ce].data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ot,Ee[ce].width,Ee[ce].height,0,Be,be,Ee[ce].data);for(let ke=0;ke<Se.length;ke++){const Pt=Se[ke].image[ce].image;V?ye&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,0,0,Pt.width,Pt.height,Be,be,Pt.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,ot,Pt.width,Pt.height,0,Be,be,Pt.data)}}else{V?ye&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Be,be,Ee[ce]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ot,Be,be,Ee[ce]);for(let ke=0;ke<Se.length;ke++){const it=Se[ke];V?ye&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,0,0,Be,be,it.image[ce]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,ot,Be,be,it.image[ce])}}}_(y)&&v(a.TEXTURE_CUBE_MAP),ue.__version=me.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function he(P,y,G,de,me,ue){const Oe=u.convert(G.format,G.colorSpace),Te=u.convert(G.type),qe=I(G.internalFormat,Oe,Te,G.colorSpace),nt=r.get(y),xe=r.get(G);if(xe.__renderTarget=y,!nt.__hasExternalTextures){const Ee=Math.max(1,y.width>>ue),Ge=Math.max(1,y.height>>ue);me===a.TEXTURE_3D||me===a.TEXTURE_2D_ARRAY?n.texImage3D(me,ue,qe,Ee,Ge,y.depth,0,Oe,Te,null):n.texImage2D(me,ue,qe,Ee,Ge,0,Oe,Te,null)}n.bindFramebuffer(a.FRAMEBUFFER,P),Bt(y)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,de,me,xe.__webglTexture,0,B(y)):(me===a.TEXTURE_2D||me>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,de,me,xe.__webglTexture,ue),n.bindFramebuffer(a.FRAMEBUFFER,null)}function Ue(P,y,G){if(a.bindRenderbuffer(a.RENDERBUFFER,P),y.depthBuffer){const de=y.depthTexture,me=de&&de.isDepthTexture?de.type:null,ue=D(y.stencilBuffer,me),Oe=y.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Bt(y)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,B(y),ue,y.width,y.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,B(y),ue,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,ue,y.width,y.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Oe,a.RENDERBUFFER,P)}else{const de=y.textures;for(let me=0;me<de.length;me++){const ue=de[me],Oe=u.convert(ue.format,ue.colorSpace),Te=u.convert(ue.type),qe=I(ue.internalFormat,Oe,Te,ue.colorSpace);Bt(y)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,B(y),qe,y.width,y.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,B(y),qe,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,qe,y.width,y.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ve(P,y,G){const de=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(a.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(y.depthTexture);if(me.__renderTarget=y,(!me.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),de){if(me.__webglInit===void 0&&(me.__webglInit=!0,y.depthTexture.addEventListener("dispose",U)),me.__webglTexture===void 0){me.__webglTexture=a.createTexture(),n.bindTexture(a.TEXTURE_CUBE_MAP,me.__webglTexture),Y(a.TEXTURE_CUBE_MAP,y.depthTexture);const nt=u.convert(y.depthTexture.format),xe=u.convert(y.depthTexture.type);let Ee;y.depthTexture.format===Ki?Ee=a.DEPTH_COMPONENT24:y.depthTexture.format===Jr&&(Ee=a.DEPTH24_STENCIL8);for(let Ge=0;Ge<6;Ge++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ee,y.width,y.height,0,nt,xe,null)}}else $(y.depthTexture,0);const ue=me.__webglTexture,Oe=B(y),Te=de?a.TEXTURE_CUBE_MAP_POSITIVE_X+G:a.TEXTURE_2D,qe=y.depthTexture.format===Jr?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ki)Bt(y)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,qe,Te,ue,0,Oe):a.framebufferTexture2D(a.FRAMEBUFFER,qe,Te,ue,0);else if(y.depthTexture.format===Jr)Bt(y)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,qe,Te,ue,0,Oe):a.framebufferTexture2D(a.FRAMEBUFFER,qe,Te,ue,0);else throw new Error("Unknown depthTexture format")}function tt(P){const y=r.get(P),G=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const de=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),de){const me=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,de.removeEventListener("dispose",me)};de.addEventListener("dispose",me),y.__depthDisposeCallback=me}y.__boundDepthTexture=de}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let de=0;de<6;de++)Ve(y.__webglFramebuffer[de],P,de);else{const de=P.texture.mipmaps;de&&de.length>0?Ve(y.__webglFramebuffer[0],P,0):Ve(y.__webglFramebuffer,P,0)}else if(G){y.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[de]),y.__webglDepthbuffer[de]===void 0)y.__webglDepthbuffer[de]=a.createRenderbuffer(),Ue(y.__webglDepthbuffer[de],P,!1);else{const me=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer[de];a.bindRenderbuffer(a.RENDERBUFFER,ue),a.framebufferRenderbuffer(a.FRAMEBUFFER,me,a.RENDERBUFFER,ue)}}else{const de=P.texture.mipmaps;if(de&&de.length>0?n.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=a.createRenderbuffer(),Ue(y.__webglDepthbuffer,P,!1);else{const me=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ue),a.framebufferRenderbuffer(a.FRAMEBUFFER,me,a.RENDERBUFFER,ue)}}n.bindFramebuffer(a.FRAMEBUFFER,null)}function Gt(P,y,G){const de=r.get(P);y!==void 0&&he(de.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&tt(P)}function dt(P){const y=P.texture,G=r.get(P),de=r.get(y);P.addEventListener("dispose",k);const me=P.textures,ue=P.isWebGLCubeRenderTarget===!0,Oe=me.length>1;if(Oe||(de.__webglTexture===void 0&&(de.__webglTexture=a.createTexture()),de.__version=y.version,f.memory.textures++),ue){G.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[Te]=[];for(let qe=0;qe<y.mipmaps.length;qe++)G.__webglFramebuffer[Te][qe]=a.createFramebuffer()}else G.__webglFramebuffer[Te]=a.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Te=0;Te<y.mipmaps.length;Te++)G.__webglFramebuffer[Te]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(Oe)for(let Te=0,qe=me.length;Te<qe;Te++){const nt=r.get(me[Te]);nt.__webglTexture===void 0&&(nt.__webglTexture=a.createTexture(),f.memory.textures++)}if(P.samples>0&&Bt(P)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Te=0;Te<me.length;Te++){const qe=me[Te];G.__webglColorRenderbuffer[Te]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[Te]);const nt=u.convert(qe.format,qe.colorSpace),xe=u.convert(qe.type),Ee=I(qe.internalFormat,nt,xe,qe.colorSpace,P.isXRRenderTarget===!0),Ge=B(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ge,Ee,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Te,a.RENDERBUFFER,G.__webglColorRenderbuffer[Te])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),Ue(G.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ue){n.bindTexture(a.TEXTURE_CUBE_MAP,de.__webglTexture),Y(a.TEXTURE_CUBE_MAP,y);for(let Te=0;Te<6;Te++)if(y.mipmaps&&y.mipmaps.length>0)for(let qe=0;qe<y.mipmaps.length;qe++)he(G.__webglFramebuffer[Te][qe],P,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe);else he(G.__webglFramebuffer[Te],P,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);_(y)&&v(a.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Oe){for(let Te=0,qe=me.length;Te<qe;Te++){const nt=me[Te],xe=r.get(nt);let Ee=a.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ee=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(Ee,xe.__webglTexture),Y(Ee,nt),he(G.__webglFramebuffer,P,nt,a.COLOR_ATTACHMENT0+Te,Ee,0),_(nt)&&v(Ee)}n.unbindTexture()}else{let Te=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(Te,de.__webglTexture),Y(Te,y),y.mipmaps&&y.mipmaps.length>0)for(let qe=0;qe<y.mipmaps.length;qe++)he(G.__webglFramebuffer[qe],P,y,a.COLOR_ATTACHMENT0,Te,qe);else he(G.__webglFramebuffer,P,y,a.COLOR_ATTACHMENT0,Te,0);_(y)&&v(Te),n.unbindTexture()}P.depthBuffer&&tt(P)}function vt(P){const y=P.textures;for(let G=0,de=y.length;G<de;G++){const me=y[G];if(_(me)){const ue=R(P),Oe=r.get(me).__webglTexture;n.bindTexture(ue,Oe),v(ue),n.unbindTexture()}}}const At=[],lt=[];function Ut(P){if(P.samples>0){if(Bt(P)===!1){const y=P.textures,G=P.width,de=P.height;let me=a.COLOR_BUFFER_BIT;const ue=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Oe=r.get(P),Te=y.length>1;if(Te)for(let nt=0;nt<y.length;nt++)n.bindFramebuffer(a.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+nt,a.RENDERBUFFER,null),n.bindFramebuffer(a.FRAMEBUFFER,Oe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+nt,a.TEXTURE_2D,null,0);n.bindFramebuffer(a.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const qe=P.texture.mipmaps;qe&&qe.length>0?n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let nt=0;nt<y.length;nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=a.STENCIL_BUFFER_BIT)),Te){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Oe.__webglColorRenderbuffer[nt]);const xe=r.get(y[nt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,xe,0)}a.blitFramebuffer(0,0,G,de,0,0,G,de,me,a.NEAREST),m===!0&&(At.length=0,lt.length=0,At.push(a.COLOR_ATTACHMENT0+nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(At.push(ue),lt.push(ue),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,lt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,At))}if(n.bindFramebuffer(a.READ_FRAMEBUFFER,null),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Te)for(let nt=0;nt<y.length;nt++){n.bindFramebuffer(a.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+nt,a.RENDERBUFFER,Oe.__webglColorRenderbuffer[nt]);const xe=r.get(y[nt]).__webglTexture;n.bindFramebuffer(a.FRAMEBUFFER,Oe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+nt,a.TEXTURE_2D,xe,0)}n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const y=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[y])}}}function B(P){return Math.min(o.maxSamples,P.samples)}function Bt(P){const y=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(P){const y=f.render.frame;x.get(P)!==y&&(x.set(P,y),P.update())}function xt(P,y){const G=P.colorSpace,de=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Xs&&G!==wr&&(Mt.getTransfer(G)===bt?(de!==fi||me!==Jn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",G)),y}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=Q,this.resetTextureUnits=te,this.setTexture2D=$,this.setTexture2DArray=ee,this.setTexture3D=W,this.setTextureCube=j,this.rebindTextures=Gt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Bt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function aE(a,e){function n(r,o=wr){let u;const f=Mt.getTransfer(o);if(r===Jn)return a.UNSIGNED_BYTE;if(r===ed)return a.UNSIGNED_SHORT_4_4_4_4;if(r===td)return a.UNSIGNED_SHORT_5_5_5_1;if(r===Wm)return a.UNSIGNED_INT_5_9_9_9_REV;if(r===Xm)return a.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hm)return a.BYTE;if(r===Gm)return a.SHORT;if(r===ka)return a.UNSIGNED_SHORT;if(r===Jf)return a.INT;if(r===Ci)return a.UNSIGNED_INT;if(r===yi)return a.FLOAT;if(r===ji)return a.HALF_FLOAT;if(r===Ym)return a.ALPHA;if(r===qm)return a.RGB;if(r===fi)return a.RGBA;if(r===Ki)return a.DEPTH_COMPONENT;if(r===Jr)return a.DEPTH_STENCIL;if(r===jm)return a.RED;if(r===nd)return a.RED_INTEGER;if(r===Ws)return a.RG;if(r===id)return a.RG_INTEGER;if(r===rd)return a.RGBA_INTEGER;if(r===Cl||r===Rl||r===Pl||r===bl)if(f===bt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Cl)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Rl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Cl)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Rl)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pl)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bl)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===mf||r===gf||r===_f||r===vf)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===mf)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===gf)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===_f)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vf)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xf||r===Sf||r===yf||r===Mf||r===Ef||r===Tf||r===wf)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===xf||r===Sf)return f===bt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===yf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(r===Mf)return u.COMPRESSED_R11_EAC;if(r===Ef)return u.COMPRESSED_SIGNED_R11_EAC;if(r===Tf)return u.COMPRESSED_RG11_EAC;if(r===wf)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Af||r===Cf||r===Rf||r===Pf||r===bf||r===Df||r===Lf||r===If||r===Nf||r===Uf||r===Ff||r===Of||r===Bf||r===kf)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Af)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Df)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===If)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Uf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ff)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Of)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kf)return f===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===zf||r===Vf||r===Hf)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===zf)return f===bt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vf)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hf)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gf||r===Wf||r===Xf||r===Yf)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Gf)return u.COMPRESSED_RED_RGTC1_EXT;if(r===Wf)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yf)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===za?a.UNSIGNED_INT_24_8:a[r]!==void 0?a[r]:null}return{convert:n}}const oE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`;class uE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const r=new ag(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Ri({vertexShader:oE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Zi(new Bl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cE extends qs{constructor(e,n){super();const r=this;let o=null,u=1,f=null,h="local-floor",m=1,p=null,x=null,S=null,g=null,M=null,T=null;const C=typeof XRWebGLBinding<"u",_=new uE,v={},R=n.getContextAttributes();let I=null,D=null;const z=[],U=[],k=new Dt;let A=null;const b=new Qn;b.viewport=new qt;const fe=new Qn;fe.viewport=new qt;const F=[b,fe],te=new Mv;let Q=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let pe=z[ne];return pe===void 0&&(pe=new Nc,z[ne]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ne){let pe=z[ne];return pe===void 0&&(pe=new Nc,z[ne]=pe),pe.getGripSpace()},this.getHand=function(ne){let pe=z[ne];return pe===void 0&&(pe=new Nc,z[ne]=pe),pe.getHandSpace()};function $(ne){const pe=U.indexOf(ne.inputSource);if(pe===-1)return;const he=z[pe];he!==void 0&&(he.update(ne.inputSource,ne.frame,p||f),he.dispatchEvent({type:ne.type,data:ne.inputSource}))}function ee(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",ee),o.removeEventListener("inputsourceschange",W);for(let ne=0;ne<z.length;ne++){const pe=U[ne];pe!==null&&(U[ne]=null,z[ne].disconnect(pe))}Q=null,oe=null,_.reset();for(const ne in v)delete v[ne];e.setRenderTarget(I),M=null,g=null,S=null,o=null,D=null,$e.stop(),r.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){u=ne,r.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){h=ne,r.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(ne){p=ne},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return S===null&&C&&(S=new XRWebGLBinding(o,n)),S},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(I=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",ee),o.addEventListener("inputsourceschange",W),R.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ue=null,Ve=null;R.depth&&(Ve=R.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=R.stencil?Jr:Ki,Ue=R.stencil?za:Ci);const tt={colorFormat:n.RGBA8,depthFormat:Ve,scaleFactor:u};S=this.getBinding(),g=S.createProjectionLayer(tt),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new Ti(g.textureWidth,g.textureHeight,{format:fi,type:Jn,depthTexture:new Va(g.textureWidth,g.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const he={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(o,n,he),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Ti(M.framebufferWidth,M.framebufferHeight,{format:fi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await o.requestReferenceSpace(h),$e.setContext(o),$e.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(ne){for(let pe=0;pe<ne.removed.length;pe++){const he=ne.removed[pe],Ue=U.indexOf(he);Ue>=0&&(U[Ue]=null,z[Ue].disconnect(he))}for(let pe=0;pe<ne.added.length;pe++){const he=ne.added[pe];let Ue=U.indexOf(he);if(Ue===-1){for(let tt=0;tt<z.length;tt++)if(tt>=U.length){U.push(he),Ue=tt;break}else if(U[tt]===null){U[tt]=he,Ue=tt;break}if(Ue===-1)break}const Ve=z[Ue];Ve&&Ve.connect(he)}}const j=new ie,ae=new ie;function le(ne,pe,he){j.setFromMatrixPosition(pe.matrixWorld),ae.setFromMatrixPosition(he.matrixWorld);const Ue=j.distanceTo(ae),Ve=pe.projectionMatrix.elements,tt=he.projectionMatrix.elements,Gt=Ve[14]/(Ve[10]-1),dt=Ve[14]/(Ve[10]+1),vt=(Ve[9]+1)/Ve[5],At=(Ve[9]-1)/Ve[5],lt=(Ve[8]-1)/Ve[0],Ut=(tt[8]+1)/tt[0],B=Gt*lt,Bt=Gt*Ut,pt=Ue/(-lt+Ut),xt=pt*-lt;if(pe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(xt),ne.translateZ(pt),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ve[10]===-1)ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const He=Gt+pt,P=dt+pt,y=B-xt,G=Bt+(Ue-xt),de=vt*dt/P*He,me=At*dt/P*He;ne.projectionMatrix.makePerspective(y,G,de,me,He,P),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function N(ne,pe){pe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(pe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let pe=ne.near,he=ne.far;_.texture!==null&&(_.depthNear>0&&(pe=_.depthNear),_.depthFar>0&&(he=_.depthFar)),te.near=fe.near=b.near=pe,te.far=fe.far=b.far=he,(Q!==te.near||oe!==te.far)&&(o.updateRenderState({depthNear:te.near,depthFar:te.far}),Q=te.near,oe=te.far),te.layers.mask=ne.layers.mask|6,b.layers.mask=te.layers.mask&-5,fe.layers.mask=te.layers.mask&-3;const Ue=ne.parent,Ve=te.cameras;N(te,Ue);for(let tt=0;tt<Ve.length;tt++)N(Ve[tt],Ue);Ve.length===2?le(te,b,fe):te.projectionMatrix.copy(b.projectionMatrix),Y(ne,te,Ue)};function Y(ne,pe,he){he===null?ne.matrix.copy(pe.matrixWorld):(ne.matrix.copy(he.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(pe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(pe.projectionMatrix),ne.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=qf*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(ne){m=ne,g!==null&&(g.fixedFoveation=ne),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ne)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(te)},this.getCameraTexture=function(ne){return v[ne]};let Ae=null;function We(ne,pe){if(x=pe.getViewerPose(p||f),T=pe,x!==null){const he=x.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Ue=!1;he.length!==te.cameras.length&&(te.cameras.length=0,Ue=!0);for(let dt=0;dt<he.length;dt++){const vt=he[dt];let At=null;if(M!==null)At=M.getViewport(vt);else{const Ut=S.getViewSubImage(g,vt);At=Ut.viewport,dt===0&&(e.setRenderTargetTextures(D,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(D))}let lt=F[dt];lt===void 0&&(lt=new Qn,lt.layers.enable(dt),lt.viewport=new qt,F[dt]=lt),lt.matrix.fromArray(vt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(vt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(At.x,At.y,At.width,At.height),dt===0&&(te.matrix.copy(lt.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),Ue===!0&&te.cameras.push(lt)}const Ve=o.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){S=r.getBinding();const dt=S.getDepthInformation(he[0]);dt&&dt.isValid&&dt.texture&&_.init(dt,o.renderState)}if(Ve&&Ve.includes("camera-access")&&C){e.state.unbindTexture(),S=r.getBinding();for(let dt=0;dt<he.length;dt++){const vt=he[dt].camera;if(vt){let At=v[vt];At||(At=new ag,v[vt]=At);const lt=S.getCameraImage(vt);At.sourceTexture=lt}}}}for(let he=0;he<z.length;he++){const Ue=U[he],Ve=z[he];Ue!==null&&Ve!==void 0&&Ve.update(Ue,pe,p||f)}Ae&&Ae(ne,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),T=null}const $e=new cg;$e.setAnimationLoop(We),this.setAnimationLoop=function(ne){Ae=ne},this.dispose=function(){}}}const jr=new $i,fE=new jt;function dE(a,e){function n(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function r(_,v){v.color.getRGB(_.fogColor.value,og(a)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function o(_,v,R,I,D){v.isMeshBasicMaterial?u(_,v):v.isMeshLambertMaterial?(u(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(u(_,v),S(_,v)):v.isMeshPhongMaterial?(u(_,v),x(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(u(_,v),g(_,v),v.isMeshPhysicalMaterial&&M(_,v,D)):v.isMeshMatcapMaterial?(u(_,v),T(_,v)):v.isMeshDepthMaterial?u(_,v):v.isMeshDistanceMaterial?(u(_,v),C(_,v)):v.isMeshNormalMaterial?u(_,v):v.isLineBasicMaterial?(f(_,v),v.isLineDashedMaterial&&h(_,v)):v.isPointsMaterial?m(_,v,R,I):v.isSpriteMaterial?p(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function u(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,n(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,n(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,n(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===Ln&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,n(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===Ln&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,n(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,n(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,n(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);const R=e.get(v),I=R.envMap,D=R.envMapRotation;I&&(_.envMap.value=I,jr.copy(D),jr.x*=-1,jr.y*=-1,jr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),_.envMapRotation.value.setFromMatrix4(fE.makeRotationFromEuler(jr)),_.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,n(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,n(v.aoMap,_.aoMapTransform))}function f(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,n(v.map,_.mapTransform))}function h(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function m(_,v,R,I){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*R,_.scale.value=I*.5,v.map&&(_.map.value=v.map,n(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,n(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function p(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,n(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,n(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function x(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function S(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function g(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,n(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,n(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function M(_,v,R){_.ior.value=v.ior,v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,n(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,n(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,n(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,n(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,n(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ln&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,n(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,n(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,n(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,n(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,n(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,n(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,n(v.specularIntensityMap,_.specularIntensityMapTransform))}function T(_,v){v.matcap&&(_.matcap.value=v.matcap)}function C(_,v){const R=e.get(v).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function hE(a,e,n,r){let o={},u={},f=[];const h=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function m(R,I){const D=I.program;r.uniformBlockBinding(R,D)}function p(R,I){let D=o[R.id];D===void 0&&(T(R),D=x(R),o[R.id]=D,R.addEventListener("dispose",_));const z=I.program;r.updateUBOMapping(R,z);const U=e.render.frame;u[R.id]!==U&&(g(R),u[R.id]=U)}function x(R){const I=S();R.__bindingPointIndex=I;const D=a.createBuffer(),z=R.__size,U=R.usage;return a.bindBuffer(a.UNIFORM_BUFFER,D),a.bufferData(a.UNIFORM_BUFFER,z,U),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,I,D),D}function S(){for(let R=0;R<h;R++)if(f.indexOf(R)===-1)return f.push(R),R;return Tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){const I=o[R.id],D=R.uniforms,z=R.__cache;a.bindBuffer(a.UNIFORM_BUFFER,I);for(let U=0,k=D.length;U<k;U++){const A=Array.isArray(D[U])?D[U]:[D[U]];for(let b=0,fe=A.length;b<fe;b++){const F=A[b];if(M(F,U,b,z)===!0){const te=F.__offset,Q=Array.isArray(F.value)?F.value:[F.value];let oe=0;for(let $=0;$<Q.length;$++){const ee=Q[$],W=C(ee);typeof ee=="number"||typeof ee=="boolean"?(F.__data[0]=ee,a.bufferSubData(a.UNIFORM_BUFFER,te+oe,F.__data)):ee.isMatrix3?(F.__data[0]=ee.elements[0],F.__data[1]=ee.elements[1],F.__data[2]=ee.elements[2],F.__data[3]=0,F.__data[4]=ee.elements[3],F.__data[5]=ee.elements[4],F.__data[6]=ee.elements[5],F.__data[7]=0,F.__data[8]=ee.elements[6],F.__data[9]=ee.elements[7],F.__data[10]=ee.elements[8],F.__data[11]=0):(ee.toArray(F.__data,oe),oe+=W.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,te,F.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function M(R,I,D,z){const U=R.value,k=I+"_"+D;if(z[k]===void 0)return typeof U=="number"||typeof U=="boolean"?z[k]=U:z[k]=U.clone(),!0;{const A=z[k];if(typeof U=="number"||typeof U=="boolean"){if(A!==U)return z[k]=U,!0}else if(A.equals(U)===!1)return A.copy(U),!0}return!1}function T(R){const I=R.uniforms;let D=0;const z=16;for(let k=0,A=I.length;k<A;k++){const b=Array.isArray(I[k])?I[k]:[I[k]];for(let fe=0,F=b.length;fe<F;fe++){const te=b[fe],Q=Array.isArray(te.value)?te.value:[te.value];for(let oe=0,$=Q.length;oe<$;oe++){const ee=Q[oe],W=C(ee),j=D%z,ae=j%W.boundary,le=j+ae;D+=ae,le!==0&&z-le<W.storage&&(D+=z-le),te.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=D,D+=W.storage}}}const U=D%z;return U>0&&(D+=z-U),R.__size=D,R.__cache={},this}function C(R){const I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=48,I.storage=48):R.isMatrix4?(I.boundary=64,I.storage=64):R.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):at("WebGLRenderer: Unsupported uniform value type.",R),I}function _(R){const I=R.target;I.removeEventListener("dispose",_);const D=f.indexOf(I.__bindingPointIndex);f.splice(D,1),a.deleteBuffer(o[I.id]),delete o[I.id],delete u[I.id]}function v(){for(const R in o)a.deleteBuffer(o[R]);f=[],o={},u={}}return{bind:m,update:p,dispose:v}}const pE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function mE(){return xi===null&&(xi=new lv(pE,16,16,Ws,ji),xi.name="DFG_LUT",xi.minFilter=mn,xi.magFilter=mn,xi.wrapS=Xi,xi.wrapT=Xi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class gE{constructor(e={}){const{canvas:n=k0(),context:r=null,depth:o=!0,stencil:u=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:M=Jn}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=f;const C=M,_=new Set([rd,id,nd]),v=new Set([Jn,Ci,ka,za,ed,td]),R=new Uint32Array(4),I=new Int32Array(4);let D=null,z=null;const U=[],k=[];let A=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let fe=!1;this._outputColorSpace=Zn;let F=0,te=0,Q=null,oe=-1,$=null;const ee=new qt,W=new qt;let j=null;const ae=new Rt(0);let le=0,N=n.width,Y=n.height,Ae=1,We=null,$e=null;const ne=new qt(0,0,N,Y),pe=new qt(0,0,N,Y);let he=!1;const Ue=new ig;let Ve=!1,tt=!1;const Gt=new jt,dt=new ie,vt=new qt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Ut(){return Q===null?Ae:1}let B=r;function Bt(w,X){return n.getContext(w,X)}try{const w={alpha:!0,depth:o,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:S};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qf}`),n.addEventListener("webglcontextlost",ke,!1),n.addEventListener("webglcontextrestored",it,!1),n.addEventListener("webglcontextcreationerror",Pt,!1),B===null){const X="webgl2";if(B=Bt(X,w),B===null)throw Bt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw Tt("WebGLRenderer: "+w.message),w}let pt,xt,He,P,y,G,de,me,ue,Oe,Te,qe,nt,xe,Ee,Ge,Be,be,ot,V,we,ye,De;function Se(){pt=new gy(B),pt.init(),we=new aE(B,pt),xt=new ly(B,pt,e,we),He=new rE(B,pt),xt.reversedDepthBuffer&&g&&He.buffers.depth.setReversed(!0),P=new xy(B),y=new WM,G=new sE(B,pt,He,y,xt,we,P),de=new my(b),me=new Tv(B),ye=new ay(B,me),ue=new _y(B,me,P,ye),Oe=new yy(B,ue,me,ye,P),be=new Sy(B,xt,G),Ee=new uy(y),Te=new GM(b,de,pt,xt,ye,Ee),qe=new dE(b,y),nt=new YM,xe=new QM(pt),Be=new sy(b,de,He,Oe,T,m),Ge=new iE(b,Oe,xt),De=new hE(B,P,xt,He),ot=new oy(B,pt,P),V=new vy(B,pt,P),P.programs=Te.programs,b.capabilities=xt,b.extensions=pt,b.properties=y,b.renderLists=nt,b.shadowMap=Ge,b.state=He,b.info=P}Se(),C!==Jn&&(A=new Ey(C,n.width,n.height,o,u));const ce=new cE(b,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(w){w!==void 0&&(Ae=w,this.setSize(N,Y,!1))},this.getSize=function(w){return w.set(N,Y)},this.setSize=function(w,X,se=!0){if(ce.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}N=w,Y=X,n.width=Math.floor(w*Ae),n.height=Math.floor(X*Ae),se===!0&&(n.style.width=w+"px",n.style.height=X+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(N*Ae,Y*Ae).floor()},this.setDrawingBufferSize=function(w,X,se){N=w,Y=X,Ae=se,n.width=Math.floor(w*se),n.height=Math.floor(X*se),this.setViewport(0,0,w,X)},this.setEffects=function(w){if(C===Jn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let X=0;X<w.length;X++)if(w[X].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,X,se,J){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,X,se,J),He.viewport(ee.copy(ne).multiplyScalar(Ae).round())},this.getScissor=function(w){return w.copy(pe)},this.setScissor=function(w,X,se,J){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,X,se,J),He.scissor(W.copy(pe).multiplyScalar(Ae).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){He.setScissorTest(he=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){$e=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,se=!0){let J=0;if(w){let K=!1;if(Q!==null){const Re=Q.texture.format;K=_.has(Re)}if(K){const Re=Q.texture.type,Ne=v.has(Re),Ce=Be.getClearColor(),Le=Be.getClearAlpha(),Ke=Ce.r,Qe=Ce.g,ut=Ce.b;Ne?(R[0]=Ke,R[1]=Qe,R[2]=ut,R[3]=Le,B.clearBufferuiv(B.COLOR,0,R)):(I[0]=Ke,I[1]=Qe,I[2]=ut,I[3]=Le,B.clearBufferiv(B.COLOR,0,I))}else J|=B.COLOR_BUFFER_BIT}X&&(J|=B.DEPTH_BUFFER_BIT),se&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ke,!1),n.removeEventListener("webglcontextrestored",it,!1),n.removeEventListener("webglcontextcreationerror",Pt,!1),Be.dispose(),nt.dispose(),xe.dispose(),y.dispose(),de.dispose(),Oe.dispose(),ye.dispose(),De.dispose(),Te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Qi),ce.removeEventListener("sessionend",Rr),Hn.stop()};function ke(w){w.preventDefault(),Gp("WebGLRenderer: Context Lost."),fe=!0}function it(){Gp("WebGLRenderer: Context Restored."),fe=!1;const w=P.autoReset,X=Ge.enabled,se=Ge.autoUpdate,J=Ge.needsUpdate,K=Ge.type;Se(),P.autoReset=w,Ge.enabled=X,Ge.autoUpdate=se,Ge.needsUpdate=J,Ge.type=K}function Pt(w){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){const X=w.target;X.removeEventListener("dispose",St),Vn(X)}function Vn(w){gn(w),y.remove(w)}function gn(w){const X=y.get(w).programs;X!==void 0&&(X.forEach(function(se){Te.releaseProgram(se)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,se,J,K,Re){X===null&&(X=At);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,Ce=Ka(w,X,se,J,K);He.setMaterial(J,Ne);let Le=se.index,Ke=1;if(J.wireframe===!0){if(Le=ue.getWireframeAttribute(se),Le===void 0)return;Ke=2}const Qe=se.drawRange,ut=se.attributes.position;let Ze=Qe.start*Ke,Ct=(Qe.start+Qe.count)*Ke;Re!==null&&(Ze=Math.max(Ze,Re.start*Ke),Ct=Math.min(Ct,(Re.start+Re.count)*Ke)),Le!==null?(Ze=Math.max(Ze,0),Ct=Math.min(Ct,Le.count)):ut!=null&&(Ze=Math.max(Ze,0),Ct=Math.min(Ct,ut.count));const It=Ct-Ze;if(It<0||It===1/0)return;ye.setup(K,J,Ce,se,Le);let Lt,_t=ot;if(Le!==null&&(Lt=me.get(Le),_t=V,_t.setIndex(Lt)),K.isMesh)J.wireframe===!0?(He.setLineWidth(J.wireframeLinewidth*Ut()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(K.isLine){let Wt=J.linewidth;Wt===void 0&&(Wt=1),He.setLineWidth(Wt*Ut()),K.isLineSegments?_t.setMode(B.LINES):K.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else K.isPoints?_t.setMode(B.POINTS):K.isSprite&&_t.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ul("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Wt=K._multiDrawStarts,Ye=K._multiDrawCounts,_n=K._multiDrawCount,mt=Le?me.get(Le).bytesPerElement:1,En=y.get(J).currentProgram.getUniforms();for(let Tn=0;Tn<_n;Tn++)En.setValue(B,"_gl_DrawID",Tn),_t.render(Wt[Tn]/mt,Ye[Tn])}else if(K.isInstancedMesh)_t.renderInstances(Ze,It,K.count);else if(se.isInstancedBufferGeometry){const Wt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ye=Math.min(se.instanceCount,Wt);_t.renderInstances(Ze,It,Ye)}else _t.render(Ze,It)};function ts(w,X,se){w.transparent===!0&&w.side===Wi&&w.forceSinglePass===!1?(w.side=Ln,w.needsUpdate=!0,br(w,X,se),w.side=Cr,w.needsUpdate=!0,br(w,X,se),w.side=Wi):br(w,X,se)}this.compile=function(w,X,se=null){se===null&&(se=w),z=xe.get(se),z.init(X),k.push(z),se.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(z.pushLight(K),K.castShadow&&z.pushShadow(K))}),w!==se&&w.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(z.pushLight(K),K.castShadow&&z.pushShadow(K))}),z.setupLights();const J=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Re=K.material;if(Re)if(Array.isArray(Re))for(let Ne=0;Ne<Re.length;Ne++){const Ce=Re[Ne];ts(Ce,se,K),J.add(Ce)}else ts(Re,se,K),J.add(Re)}),z=k.pop(),J},this.compileAsync=function(w,X,se=null){const J=this.compile(w,X,se);return new Promise(K=>{function Re(){if(J.forEach(function(Ne){y.get(Ne).currentProgram.isReady()&&J.delete(Ne)}),J.size===0){K(w);return}setTimeout(Re,10)}pt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Pi=null;function Vl(w){Pi&&Pi(w)}function Qi(){Hn.stop()}function Rr(){Hn.start()}const Hn=new cg;Hn.setAnimationLoop(Vl),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(w){Pi=w,ce.setAnimationLoop(w),w===null?Hn.stop():Hn.start()},ce.addEventListener("sessionstart",Qi),ce.addEventListener("sessionend",Rr),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(fe===!0)return;const se=ce.enabled===!0&&ce.isPresenting===!0,J=A!==null&&(Q===null||se)&&A.begin(b,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(X),X=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,X,Q),z=xe.get(w,k.length),z.init(X),k.push(z),Gt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Ue.setFromProjectionMatrix(Gt,Mi,X.reversedDepth),tt=this.localClippingEnabled,Ve=Ee.init(this.clippingPlanes,tt),D=nt.get(w,U.length),D.init(),U.push(D),ce.enabled===!0&&ce.isPresenting===!0){const Ne=b.xr.getDepthSensingMesh();Ne!==null&&Pr(Ne,X,-1/0,b.sortObjects)}Pr(w,X,0,b.sortObjects),D.finish(),b.sortObjects===!0&&D.sort(We,$e),lt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,lt&&Be.addToRenderList(D,w),this.info.render.frame++,Ve===!0&&Ee.beginShadows();const K=z.state.shadowsArray;if(Ge.render(K,w,X),Ve===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(J&&A.hasRenderPass())===!1){const Ne=D.opaque,Ce=D.transmissive;if(z.setupLights(),X.isArrayCamera){const Le=X.cameras;if(Ce.length>0)for(let Ke=0,Qe=Le.length;Ke<Qe;Ke++){const ut=Le[Ke];qa(Ne,Ce,w,ut)}lt&&Be.render(w);for(let Ke=0,Qe=Le.length;Ke<Qe;Ke++){const ut=Le[Ke];Ya(D,w,ut,ut.viewport)}}else Ce.length>0&&qa(Ne,Ce,w,X),lt&&Be.render(w),Ya(D,w,X)}Q!==null&&te===0&&(G.updateMultisampleRenderTarget(Q),G.updateRenderTargetMipmap(Q)),J&&A.end(b),w.isScene===!0&&w.onAfterRender(b,w,X),ye.resetDefaultState(),oe=-1,$=null,k.pop(),k.length>0?(z=k[k.length-1],Ve===!0&&Ee.setGlobalState(b.clippingPlanes,z.state.camera)):z=null,U.pop(),U.length>0?D=U[U.length-1]:D=null};function Pr(w,X,se,J){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)z.pushLight(w),w.castShadow&&z.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ue.intersectsSprite(w)){J&&vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Gt);const Ne=Oe.update(w),Ce=w.material;Ce.visible&&D.push(w,Ne,Ce,se,vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ue.intersectsObject(w))){const Ne=Oe.update(w),Ce=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),vt.copy(w.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),vt.copy(Ne.boundingSphere.center)),vt.applyMatrix4(w.matrixWorld).applyMatrix4(Gt)),Array.isArray(Ce)){const Le=Ne.groups;for(let Ke=0,Qe=Le.length;Ke<Qe;Ke++){const ut=Le[Ke],Ze=Ce[ut.materialIndex];Ze&&Ze.visible&&D.push(w,Ne,Ze,se,vt.z,ut)}}else Ce.visible&&D.push(w,Ne,Ce,se,vt.z,null)}}const Re=w.children;for(let Ne=0,Ce=Re.length;Ne<Ce;Ne++)Pr(Re[Ne],X,se,J)}function Ya(w,X,se,J){const{opaque:K,transmissive:Re,transparent:Ne}=w;z.setupLightsView(se),Ve===!0&&Ee.setGlobalState(b.clippingPlanes,se),J&&He.viewport(ee.copy(J)),K.length>0&&ns(K,X,se),Re.length>0&&ns(Re,X,se),Ne.length>0&&ns(Ne,X,se),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function qa(w,X,se,J){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[J.id]===void 0){const Ze=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[J.id]=new Ti(1,1,{generateMipmaps:!0,type:Ze?ji:Jn,minFilter:Qr,samples:Math.max(4,xt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Re=z.state.transmissionRenderTarget[J.id],Ne=J.viewport||ee;Re.setSize(Ne.z*b.transmissionResolutionScale,Ne.w*b.transmissionResolutionScale);const Ce=b.getRenderTarget(),Le=b.getActiveCubeFace(),Ke=b.getActiveMipmapLevel();b.setRenderTarget(Re),b.getClearColor(ae),le=b.getClearAlpha(),le<1&&b.setClearColor(16777215,.5),b.clear(),lt&&Be.render(se);const Qe=b.toneMapping;b.toneMapping=Ei;const ut=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),z.setupLightsView(J),Ve===!0&&Ee.setGlobalState(b.clippingPlanes,J),ns(w,se,J),G.updateMultisampleRenderTarget(Re),G.updateRenderTargetMipmap(Re),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ct=0,It=X.length;Ct<It;Ct++){const Lt=X[Ct],{object:_t,geometry:Wt,material:Ye,group:_n}=Lt;if(Ye.side===Wi&&_t.layers.test(J.layers)){const mt=Ye.side;Ye.side=Ln,Ye.needsUpdate=!0,hi(_t,se,J,Wt,Ye,_n),Ye.side=mt,Ye.needsUpdate=!0,Ze=!0}}Ze===!0&&(G.updateMultisampleRenderTarget(Re),G.updateRenderTargetMipmap(Re))}b.setRenderTarget(Ce,Le,Ke),b.setClearColor(ae,le),ut!==void 0&&(J.viewport=ut),b.toneMapping=Qe}function ns(w,X,se){const J=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Re=w.length;K<Re;K++){const Ne=w[K],{object:Ce,geometry:Le,group:Ke}=Ne;let Qe=Ne.material;Qe.allowOverride===!0&&J!==null&&(Qe=J),Ce.layers.test(se.layers)&&hi(Ce,X,se,Le,Qe,Ke)}}function hi(w,X,se,J,K,Re){w.onBeforeRender(b,X,se,J,K,Re),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(b,X,se,J,w,Re),K.transparent===!0&&K.side===Wi&&K.forceSinglePass===!1?(K.side=Ln,K.needsUpdate=!0,b.renderBufferDirect(se,X,J,K,w,Re),K.side=Cr,K.needsUpdate=!0,b.renderBufferDirect(se,X,J,K,w,Re),K.side=Wi):b.renderBufferDirect(se,X,J,K,w,Re),w.onAfterRender(b,X,se,J,K,Re)}function br(w,X,se){X.isScene!==!0&&(X=At);const J=y.get(w),K=z.state.lights,Re=z.state.shadowsArray,Ne=K.state.version,Ce=Te.getParameters(w,K.state,Re,X,se),Le=Te.getProgramCacheKey(Ce);let Ke=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=de.get(w.envMap||J.environment,Qe),J.envMapRotation=J.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",St),Ke=new Map,J.programs=Ke);let ut=Ke.get(Le);if(ut!==void 0){if(J.currentProgram===ut&&J.lightsStateVersion===Ne)return ja(w,Ce),ut}else Ce.uniforms=Te.getUniforms(w),w.onBeforeCompile(Ce,b),ut=Te.acquireProgram(Ce,Le),Ke.set(Le,ut),J.uniforms=Ce.uniforms;const Ze=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ze.clippingPlanes=Ee.uniform),ja(w,Ce),J.needsLights=Za(w),J.lightsStateVersion=Ne,J.needsLights&&(Ze.ambientLightColor.value=K.state.ambient,Ze.lightProbe.value=K.state.probe,Ze.directionalLights.value=K.state.directional,Ze.directionalLightShadows.value=K.state.directionalShadow,Ze.spotLights.value=K.state.spot,Ze.spotLightShadows.value=K.state.spotShadow,Ze.rectAreaLights.value=K.state.rectArea,Ze.ltc_1.value=K.state.rectAreaLTC1,Ze.ltc_2.value=K.state.rectAreaLTC2,Ze.pointLights.value=K.state.point,Ze.pointLightShadows.value=K.state.pointShadow,Ze.hemisphereLights.value=K.state.hemi,Ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ze.spotLightMatrix.value=K.state.spotLightMatrix,Ze.spotLightMap.value=K.state.spotLightMap,Ze.pointShadowMatrix.value=K.state.pointShadowMatrix),J.currentProgram=ut,J.uniformsList=null,ut}function $s(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=Dl.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function ja(w,X){const se=y.get(w);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function Ka(w,X,se,J,K){X.isScene!==!0&&(X=At),G.resetTextureUnits();const Re=X.fog,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Ce=Q===null?b.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xs,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ke=de.get(J.envMap||Ne,Le),Qe=J.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ut=!!se.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ze=!!se.morphAttributes.position,Ct=!!se.morphAttributes.normal,It=!!se.morphAttributes.color;let Lt=Ei;J.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Lt=b.toneMapping);const _t=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Wt=_t!==void 0?_t.length:0,Ye=y.get(J),_n=z.state.lights;if(Ve===!0&&(tt===!0||w!==$)){const Xt=w===$&&J.id===oe;Ee.setState(J,w,Xt)}let mt=!1;J.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==_n.state.version||Ye.outputColorSpace!==Ce||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==Ke||J.fog===!0&&Ye.fog!==Re||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ee.numPlanes||Ye.numIntersection!==Ee.numIntersection)||Ye.vertexAlphas!==Qe||Ye.vertexTangents!==ut||Ye.morphTargets!==Ze||Ye.morphNormals!==Ct||Ye.morphColors!==It||Ye.toneMapping!==Lt||Ye.morphTargetsCount!==Wt)&&(mt=!0):(mt=!0,Ye.__version=J.version);let En=Ye.currentProgram;mt===!0&&(En=br(J,X,K));let Tn=!1,Nn=!1,Ji=!1;const wt=En.getUniforms(),rt=Ye.uniforms;if(He.useProgram(En.program)&&(Tn=!0,Nn=!0,Ji=!0),J.id!==oe&&(oe=J.id,Nn=!0),Tn||$!==w){He.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",w.projectionMatrix),wt.setValue(B,"viewMatrix",w.matrixWorldInverse);const Gn=wt.map.cameraPosition;Gn!==void 0&&Gn.setValue(B,dt.setFromMatrixPosition(w.matrixWorld)),xt.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,Nn=!0,Ji=!0)}if(Ye.needsLights&&(_n.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",_n.state.directionalShadowMap,G),_n.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",_n.state.spotShadowMap,G),_n.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",_n.state.pointShadowMap,G)),K.isSkinnedMesh){wt.setOptional(B,K,"bindMatrix"),wt.setOptional(B,K,"bindMatrixInverse");const Xt=K.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),wt.setValue(B,"boneTexture",Xt.boneTexture,G))}K.isBatchedMesh&&(wt.setOptional(B,K,"batchingTexture"),wt.setValue(B,"batchingTexture",K._matricesTexture,G),wt.setOptional(B,K,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",K._indirectTexture,G),wt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",K._colorsTexture,G));const ei=se.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&be.update(K,se,En),(Nn||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,wt.setValue(B,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(rt.envMapIntensity.value=X.environmentIntensity),rt.dfgLUT!==void 0&&(rt.dfgLUT.value=mE()),Nn&&(wt.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&$a(rt,Ji),Re&&J.fog===!0&&qe.refreshFogUniforms(rt,Re),qe.refreshMaterialUniforms(rt,J,Ae,Y,z.state.transmissionRenderTarget[w.id]),Dl.upload(B,$s(Ye),rt,G)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Dl.upload(B,$s(Ye),rt,G),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(B,"center",K.center),wt.setValue(B,"modelViewMatrix",K.modelViewMatrix),wt.setValue(B,"normalMatrix",K.normalMatrix),wt.setValue(B,"modelMatrix",K.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Xt=J.uniformsGroups;for(let Gn=0,bi=Xt.length;Gn<bi;Gn++){const Zs=Xt[Gn];De.update(Zs,En),De.bind(Zs,En)}}return En}function $a(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function Za(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,X,se){const J=y.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),y.get(w.texture).__webglTexture=X,y.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:se,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const se=y.get(w);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0};const Qa=B.createFramebuffer();this.setRenderTarget=function(w,X=0,se=0){Q=w,F=X,te=se;let J=null,K=!1,Re=!1;if(w){const Ce=y.get(w);if(Ce.__useDefaultFramebuffer!==void 0){He.bindFramebuffer(B.FRAMEBUFFER,Ce.__webglFramebuffer),ee.copy(w.viewport),W.copy(w.scissor),j=w.scissorTest,He.viewport(ee),He.scissor(W),He.setScissorTest(j),oe=-1;return}else if(Ce.__webglFramebuffer===void 0)G.setupRenderTarget(w);else if(Ce.__hasExternalTextures)G.rebindTextures(w,y.get(w.texture).__webglTexture,y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Qe=w.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&y.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(w)}}const Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);const Ke=y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?J=Ke[X][se]:J=Ke[X],K=!0):w.samples>0&&G.useMultisampledRTT(w)===!1?J=y.get(w).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[se]:J=Ke,ee.copy(w.viewport),W.copy(w.scissor),j=w.scissorTest}else ee.copy(ne).multiplyScalar(Ae).floor(),W.copy(pe).multiplyScalar(Ae).floor(),j=he;if(se!==0&&(J=Qa),He.bindFramebuffer(B.FRAMEBUFFER,J)&&He.drawBuffers(w,J),He.viewport(ee),He.scissor(W),He.setScissorTest(j),K){const Ce=y.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ce.__webglTexture,se)}else if(Re){const Ce=X;for(let Le=0;Le<w.textures.length;Le++){const Ke=y.get(w.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,Ke.__webglTexture,se,Ce)}}else if(w!==null&&se!==0){const Ce=y.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,se)}oe=-1},this.readRenderTargetPixels=function(w,X,se,J,K,Re,Ne,Ce=0){if(!(w&&w.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Le){He.bindFramebuffer(B.FRAMEBUFFER,Le);try{const Ke=w.textures[Ce],Qe=Ke.format,ut=Ke.type;if(w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce),!xt.textureFormatReadable(Qe)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(ut)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-J&&se>=0&&se<=w.height-K&&B.readPixels(X,se,J,K,we.convert(Qe),we.convert(ut),Re)}finally{const Ke=Q!==null?y.get(Q).__webglFramebuffer:null;He.bindFramebuffer(B.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(w,X,se,J,K,Re,Ne,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Le)if(X>=0&&X<=w.width-J&&se>=0&&se<=w.height-K){He.bindFramebuffer(B.FRAMEBUFFER,Le);const Ke=w.textures[Ce],Qe=Ke.format,ut=Ke.type;if(w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce),!xt.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(X,se,J,K,we.convert(Qe),we.convert(ut),0);const Ct=Q!==null?y.get(Q).__webglFramebuffer:null;He.bindFramebuffer(B.FRAMEBUFFER,Ct);const It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await z0(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.deleteBuffer(Ze),B.deleteSync(It),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,se=0){const J=Math.pow(2,-se),K=Math.floor(w.image.width*J),Re=Math.floor(w.image.height*J),Ne=X!==null?X.x:0,Ce=X!==null?X.y:0;G.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,se,0,0,Ne,Ce,K,Re),He.unbindTexture()};const Hl=B.createFramebuffer(),Gl=B.createFramebuffer();this.copyTextureToTexture=function(w,X,se=null,J=null,K=0,Re=0){let Ne,Ce,Le,Ke,Qe,ut,Ze,Ct,It;const Lt=w.isCompressedTexture?w.mipmaps[Re]:w.image;if(se!==null)Ne=se.max.x-se.min.x,Ce=se.max.y-se.min.y,Le=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,Qe=se.min.y,ut=se.isBox3?se.min.z:0;else{const rt=Math.pow(2,-K);Ne=Math.floor(Lt.width*rt),Ce=Math.floor(Lt.height*rt),w.isDataArrayTexture?Le=Lt.depth:w.isData3DTexture?Le=Math.floor(Lt.depth*rt):Le=1,Ke=0,Qe=0,ut=0}J!==null?(Ze=J.x,Ct=J.y,It=J.z):(Ze=0,Ct=0,It=0);const _t=we.convert(X.format),Wt=we.convert(X.type);let Ye;X.isData3DTexture?(G.setTexture3D(X,0),Ye=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(G.setTexture2DArray(X,0),Ye=B.TEXTURE_2D_ARRAY):(G.setTexture2D(X,0),Ye=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const _n=B.getParameter(B.UNPACK_ROW_LENGTH),mt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),En=B.getParameter(B.UNPACK_SKIP_PIXELS),Tn=B.getParameter(B.UNPACK_SKIP_ROWS),Nn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Lt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),B.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ut);const Ji=w.isDataArrayTexture||w.isData3DTexture,wt=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const rt=y.get(w),ei=y.get(X),Xt=y.get(rt.__renderTarget),Gn=y.get(ei.__renderTarget);He.bindFramebuffer(B.READ_FRAMEBUFFER,Xt.__webglFramebuffer),He.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let bi=0;bi<Le;bi++)Ji&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,y.get(w).__webglTexture,K,ut+bi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,y.get(X).__webglTexture,Re,It+bi)),B.blitFramebuffer(Ke,Qe,Ne,Ce,Ze,Ct,Ne,Ce,B.DEPTH_BUFFER_BIT,B.NEAREST);He.bindFramebuffer(B.READ_FRAMEBUFFER,null),He.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||y.has(w)){const rt=y.get(w),ei=y.get(X);He.bindFramebuffer(B.READ_FRAMEBUFFER,Hl),He.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gl);for(let Xt=0;Xt<Le;Xt++)Ji?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.__webglTexture,K,ut+Xt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rt.__webglTexture,K),wt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ei.__webglTexture,Re,It+Xt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ei.__webglTexture,Re),K!==0?B.blitFramebuffer(Ke,Qe,Ne,Ce,Ze,Ct,Ne,Ce,B.COLOR_BUFFER_BIT,B.NEAREST):wt?B.copyTexSubImage3D(Ye,Re,Ze,Ct,It+Xt,Ke,Qe,Ne,Ce):B.copyTexSubImage2D(Ye,Re,Ze,Ct,Ke,Qe,Ne,Ce);He.bindFramebuffer(B.READ_FRAMEBUFFER,null),He.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else wt?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ye,Re,Ze,Ct,It,Ne,Ce,Le,_t,Wt,Lt.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(Ye,Re,Ze,Ct,It,Ne,Ce,Le,_t,Lt.data):B.texSubImage3D(Ye,Re,Ze,Ct,It,Ne,Ce,Le,_t,Wt,Lt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,Ze,Ct,Ne,Ce,_t,Wt,Lt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,Ze,Ct,Lt.width,Lt.height,_t,Lt.data):B.texSubImage2D(B.TEXTURE_2D,Re,Ze,Ct,Ne,Ce,_t,Wt,Lt);B.pixelStorei(B.UNPACK_ROW_LENGTH,_n),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,En),B.pixelStorei(B.UNPACK_SKIP_ROWS,Tn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Nn),Re===0&&X.generateMipmaps&&B.generateMipmap(Ye),He.unbindTexture()},this.initRenderTarget=function(w){y.get(w).__webglFramebuffer===void 0&&G.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?G.setTextureCube(w,0):w.isData3DTexture?G.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?G.setTexture2DArray(w,0):G.setTexture2D(w,0),He.unbindTexture()},this.resetState=function(){F=0,te=0,Q=null,He.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Mt._getUnpackColorSpace()}}function _E(){const a=Vs.useRef(null);return Vs.useEffect(()=>{const e=new nv;e.background=new Rt("#041c3c");const n=new Qn(75,window.innerWidth/window.innerHeight,.1,1e3),r=new gE({antialias:!0});r.setSize(window.innerWidth,window.innerHeight),a.current.appendChild(r.domElement);const o=new di,u=1500,f=[];for(let S=0;S<u;S++)f.push((Math.random()-.5)*2e3,(Math.random()-.5)*2e3,(Math.random()-.5)*2e3);o.setAttribute("position",new Ai(f,3));const h=new rg({color:"#ffffff",size:1.2}),m=new dv(o,h);e.add(m),n.position.z=5;const p=()=>{m.rotation.y+=4e-4,r.render(e,n),requestAnimationFrame(p)};p();const x=()=>{n.aspect=window.innerWidth/window.innerHeight,n.updateProjectionMatrix(),r.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",x),()=>{window.removeEventListener("resize",x),a.current&&a.current.removeChild(r.domElement),r.dispose()}},[]),yn.jsx("div",{ref:a})}function vE(){const a=[`Some people are like stars.

Even when they are far away,
they still shine in your life.`,`This star is for you.

Even if distance grows,
my good wishes are always with you.`,`Happy Birthday

Wherever you are,
I hope you are smiling everyday.`,`Take care of yourself.

Someone far away
is wishing you happiness.`],[e,n]=Vs.useState(0);return Vs.useEffect(()=>{const r=setInterval(()=>{n(o=>(o+1)%a.length)},6e3);return()=>clearInterval(r)},[]),yn.jsxs("div",{className:"message-container",children:[yn.jsx("h1",{className:"title",children:"✨ Nyimaly Hsu Pyae ✨"}),yn.jsx("div",{className:"message",children:yn.jsx("pre",{children:a[e]})})]})}function xE(){const a=["Stay healthy.","I hope you achieve your dreams.","Be happy."],[e,n]=Vs.useState("");return yn.jsxs("div",{className:"stars",children:[a.map((r,o)=>yn.jsx("span",{className:"star",onClick:()=>n(r),children:"⭐"},o)),e&&yn.jsx("div",{className:"popup",children:e})]})}function SE(){return yn.jsxs("div",{className:"App",children:[yn.jsx(_E,{}),yn.jsxs("div",{className:"content",children:[yn.jsx(vE,{}),yn.jsx(xE,{})]})]})}r0.createRoot(document.getElementById("root")).render(yn.jsx(Z_.StrictMode,{children:yn.jsx(SE,{})}));
