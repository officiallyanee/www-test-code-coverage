"use strict";(()=>{var Qi=Object.create;var Ee=Object.defineProperty,zi=Object.defineProperties,Hi=Object.getOwnPropertyDescriptor,Gi=Object.getOwnPropertyDescriptors,Wi=Object.getOwnPropertyNames,Ct=Object.getOwnPropertySymbols,Vi=Object.getPrototypeOf,Et=Object.prototype.hasOwnProperty,Bi=Object.prototype.propertyIsEnumerable;var Ce=(e,t,r)=>t in e?Ee(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,ie=(e,t)=>{for(var r in t||(t={}))Et.call(t,r)&&Ce(e,r,t[r]);if(Ct)for(var r of Ct(t))Bi.call(t,r)&&Ce(e,r,t[r]);return e},oe=(e,t)=>zi(e,Gi(t));var d=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var $i=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Wi(t))!Et.call(e,i)&&i!==r&&Ee(e,i,{get:()=>t[i],enumerable:!(n=Hi(t,i))||n.enumerable});return e};var F=(e,t,r)=>(r=e!=null?Qi(Vi(e)):{},$i(t||!e||!e.__esModule?Ee(r,"default",{value:e,enumerable:!0}):r,e));var E=(e,t,r)=>Ce(e,typeof t!="symbol"?t+"":t,r);var ee=d((ol,mr)=>{"use strict";var To={};mr.exports=To});var gr=d((al,vr)=>{"use strict";function hr(e){return Object.keys(e).map(t);function t(r){var n,i;return i={key:r,name:e[r].name,standalone:e[r].standalone},n=hr(e[r].children),n.length&&(i.children=n),i}}function Ro(e){var t,r,n,i,o,a,s,p;for(t=[],r={},i={children:{}},s=0;s<e.length;s++){for(n=e[s].split("/"),a=i,p=0;p<n.length;p++)o=n.slice(0,p+1).join("/"),r[o]===void 0&&(r[o]=!1,a.children[n[p]]={name:"@stdlib/"+o,standalone:"@stdlib/"+o.replace(/\//g,"-"),children:{}}),a=a.children[n[p]],p<n.length-1&&Object.keys(a.children).length===0&&t.push(o);r[e[s]]=!0}return{tree:hr(i.children),namespaces:t,reports:r}}vr.exports=Ro});var Ke=d((sl,yr)=>{"use strict";var Fo=ee();function Po(e,t){var r=Fo[t];return(r&&r.reports&&r.reports[e])===!0}yr.exports=Po});var Xe=d((ll,br)=>{"use strict";function Oo(e){return e.replace(/^@stdlib\//,"")}br.exports=Oo});var Er=d((Cl,Cr)=>{"use strict";var Uo=ee();function qo(e){var t=Uo[e];return t&&t.tree?t.tree:null}Cr.exports=qo});var kr=d((El,Sr)=>{"use strict";var Qo=ee();function zo(e){var t=Qo[e];return t&&t.namespaces?t.namespaces:null}Sr.exports=zo});var Ar=d((Sl,Lr)=>{"use strict";var Ho=typeof Object.defineProperty=="function"?Object.defineProperty:null;Lr.exports=Ho});var Tr=d((kl,Nr)=>{"use strict";var Go=Ar();function Wo(){try{return Go({},"x",{}),!0}catch(e){return!1}}Nr.exports=Wo});var Fr=d((Ll,Rr)=>{"use strict";var Vo=Object.defineProperty;Rr.exports=Vo});var Ze=d((Al,Pr)=>{"use strict";function Bo(e){return typeof e=="number"}Pr.exports=Bo});var Ye=d((Nl,Ir)=>{"use strict";function $o(e){return e[0]==="-"}function Or(e){var t="",r;for(r=0;r<e;r++)t+="0";return t}function jo(e,t,r){var n=!1,i=t-e.length;return i<0||($o(e)&&(n=!0,e=e.substr(1)),e=r?e+Or(i):Or(i)+e,n&&(e="-"+e)),e}Ir.exports=jo});var qr=d((Tl,Ur)=>{"use strict";var Ko=Ze(),Dr=Ye(),Xo=String.prototype.toLowerCase,Mr=String.prototype.toUpperCase;function Zo(e){var t,r,n;switch(e.specifier){case"b":t=2;break;case"o":t=8;break;case"x":case"X":t=16;break;case"d":case"i":case"u":default:t=10;break}if(r=e.arg,n=parseInt(r,10),!isFinite(n)){if(!Ko(r))throw new Error("invalid integer. Value: "+r);n=0}return n<0&&(e.specifier==="u"||t!==10)&&(n=4294967295+n+1),n<0?(r=(-n).toString(t),e.precision&&(r=Dr(r,e.precision,e.padRight)),r="-"+r):(r=n.toString(t),!n&&!e.precision?r="":e.precision&&(r=Dr(r,e.precision,e.padRight)),e.sign&&(r=e.sign+r)),t===16&&(e.alternate&&(r="0x"+r),r=e.specifier===Mr.call(e.specifier)?Mr.call(r):Xo.call(r)),t===8&&e.alternate&&r.charAt(0)!=="0"&&(r="0"+r),r}Ur.exports=Zo});var zr=d((Rl,Qr)=>{"use strict";function Yo(e){return typeof e=="string"}Qr.exports=Yo});var Wr=d((Fl,Gr)=>{"use strict";var Jo=Ze(),ea=Math.abs,ta=String.prototype.toLowerCase,Hr=String.prototype.toUpperCase,q=String.prototype.replace,ra=/e\+(\d)$/,na=/e-(\d)$/,ia=/^(\d+)$/,oa=/^(\d+)e/,aa=/\.0$/,sa=/\.0*e/,la=/(\..*[^0])0*e/;function ua(e){var t,r,n=parseFloat(e.arg);if(!isFinite(n)){if(!Jo(e.arg))throw new Error("invalid floating-point number. Value: "+r);n=e.arg}switch(e.specifier){case"e":case"E":r=n.toExponential(e.precision);break;case"f":case"F":r=n.toFixed(e.precision);break;case"g":case"G":ea(n)<1e-4?(t=e.precision,t>0&&(t-=1),r=n.toExponential(t)):r=n.toPrecision(e.precision),e.alternate||(r=q.call(r,la,"$1e"),r=q.call(r,sa,"e"),r=q.call(r,aa,""));break;default:throw new Error("invalid double notation. Value: "+e.specifier)}return r=q.call(r,ra,"e+0$1"),r=q.call(r,na,"e-0$1"),e.alternate&&(r=q.call(r,ia,"$1."),r=q.call(r,oa,"$1.e")),n>=0&&e.sign&&(r=e.sign+r),r=e.specifier===Hr.call(e.specifier)?Hr.call(r):ta.call(r),r}Gr.exports=ua});var $r=d((Pl,Br)=>{"use strict";function Vr(e){var t="",r;for(r=0;r<e;r++)t+=" ";return t}function ca(e,t,r){var n=t-e.length;return n<0||(e=r?e+Vr(n):Vr(n)+e),e}Br.exports=ca});var Kr=d((Ol,jr)=>{"use strict";var pa=qr(),da=zr(),_a=Wr(),fa=$r(),ma=Ye(),ha=String.fromCharCode,va=Array.isArray;function ve(e){return e!==e}function ga(e){var t={};return t.specifier=e.specifier,t.precision=e.precision===void 0?1:e.precision,t.width=e.width,t.flags=e.flags||"",t.mapping=e.mapping,t}function ya(e){var t,r,n,i,o,a,s,p,c;if(!va(e))throw new TypeError("invalid argument. First argument must be an array. Value: `"+e+"`.");for(a="",s=1,p=0;p<e.length;p++)if(n=e[p],da(n))a+=n;else{if(t=n.precision!==void 0,n=ga(n),!n.specifier)throw new TypeError("invalid argument. Token is missing `specifier` property. Index: `"+p+"`. Value: `"+n+"`.");for(n.mapping&&(s=n.mapping),r=n.flags,c=0;c<r.length;c++)switch(i=r.charAt(c),i){case" ":n.sign=" ";break;case"+":n.sign="+";break;case"-":n.padRight=!0,n.padZeros=!1;break;case"0":n.padZeros=r.indexOf("-")<0;break;case"#":n.alternate=!0;break;default:throw new Error("invalid flag: "+i)}if(n.width==="*"){if(n.width=parseInt(arguments[s],10),s+=1,ve(n.width))throw new TypeError("the argument for * width at position "+s+" is not a number. Value: `"+n.width+"`.");n.width<0&&(n.padRight=!0,n.width=-n.width)}if(t&&n.precision==="*"){if(n.precision=parseInt(arguments[s],10),s+=1,ve(n.precision))throw new TypeError("the argument for * precision at position "+s+" is not a number. Value: `"+n.precision+"`.");n.precision<0&&(n.precision=1,t=!1)}switch(n.arg=arguments[s],n.specifier){case"b":case"o":case"x":case"X":case"d":case"i":case"u":t&&(n.padZeros=!1),n.arg=pa(n);break;case"s":n.maxWidth=t?n.precision:-1,n.arg=String(n.arg);break;case"c":if(!ve(n.arg)){if(o=parseInt(n.arg,10),o<0||o>127)throw new Error("invalid character code. Value: "+n.arg);n.arg=ve(o)?String(n.arg):ha(o)}break;case"e":case"E":case"f":case"F":case"g":case"G":t||(n.precision=6),n.arg=_a(n);break;default:throw new Error("invalid specifier: "+n.specifier)}n.maxWidth>=0&&n.arg.length>n.maxWidth&&(n.arg=n.arg.substring(0,n.maxWidth)),n.padZeros?n.arg=ma(n.arg,n.width||n.precision,n.padRight):n.width&&(n.arg=fa(n.arg,n.width,n.padRight)),a+=n.arg||"",s+=1}return a}jr.exports=ya});var Zr=d((Il,Xr)=>{"use strict";var ba=Kr();Xr.exports=ba});var Jr=d((Dl,Yr)=>{"use strict";var ge=/%(?:([1-9]\d*)\$)?([0 +\-#]*)(\*|\d+)?(?:(\.)(\*|\d+)?)?[hlL]?([%A-Za-z])/g;function xa(e){var t={mapping:e[1]?parseInt(e[1],10):void 0,flags:e[2],width:e[3],precision:e[5],specifier:e[6]};return e[4]==="."&&e[5]===void 0&&(t.precision="1"),t}function wa(e){var t,r,n,i;for(r=[],i=0,n=ge.exec(e);n;)t=e.slice(i,ge.lastIndex-n[0].length),t.length&&r.push(t),r.push(xa(n)),i=ge.lastIndex,n=ge.exec(e);return t=e.slice(i),t.length&&r.push(t),r}Yr.exports=wa});var tn=d((Ml,en)=>{"use strict";var Ca=Jr();en.exports=Ca});var nn=d((Ul,rn)=>{"use strict";function Ea(e){return typeof e=="string"}rn.exports=Ea});var sn=d((ql,an)=>{"use strict";var Sa=Zr(),ka=tn(),La=nn();function on(e){var t,r;if(!La(e))throw new TypeError(on("invalid argument. First argument must be a string. Value: `%s`.",e));for(t=[ka(e)],r=1;r<arguments.length;r++)t.push(arguments[r]);return Sa.apply(null,t)}an.exports=on});var Je=d((Ql,ln)=>{"use strict";var Aa=sn();ln.exports=Aa});var fn=d((zl,_n)=>{"use strict";var un=Je(),V=Object.prototype,cn=V.toString,pn=V.__defineGetter__,dn=V.__defineSetter__,Na=V.__lookupGetter__,Ta=V.__lookupSetter__;function Ra(e,t,r){var n,i,o,a;if(typeof e!="object"||e===null||cn.call(e)==="[object Array]")throw new TypeError(un("invalid argument. First argument must be an object. Value: `%s`.",e));if(typeof r!="object"||r===null||cn.call(r)==="[object Array]")throw new TypeError(un("invalid argument. Property descriptor must be an object. Value: `%s`.",r));if(i="value"in r,i&&(Na.call(e,t)||Ta.call(e,t)?(n=e.__proto__,e.__proto__=V,delete e[t],e[t]=r.value,e.__proto__=n):e[t]=r.value),o="get"in r,a="set"in r,i&&(o||a))throw new Error("invalid argument. Cannot specify one or more accessors and a value or writable attribute in the property descriptor.");return o&&pn&&pn.call(e,t,r.get),a&&dn&&dn.call(e,t,r.set),e}_n.exports=Ra});var hn=d((Hl,mn)=>{"use strict";var Fa=Tr(),Pa=Fr(),Oa=fn(),et;Fa()?et=Pa:et=Oa;mn.exports=et});var gn=d((Gl,vn)=>{"use strict";var Ia=hn();function Da(e,t,r){Ia(e,t,{configurable:!1,enumerable:!1,writable:!1,value:r})}vn.exports=Da});var tt=d((Wl,yn)=>{"use strict";var Ma=gn();yn.exports=Ma});var rt=d((Vl,bn)=>{"use strict";function Ua(e){return typeof e=="string"}bn.exports=Ua});var wn=d((Bl,xn)=>{"use strict";function qa(){return typeof Symbol=="function"&&typeof Symbol("foo")=="symbol"}xn.exports=qa});var En=d(($l,Cn)=>{"use strict";var Qa=wn();Cn.exports=Qa});var kn=d((jl,Sn)=>{"use strict";var za=En(),Ha=za();function Ga(){return Ha&&typeof Symbol.toStringTag=="symbol"}Sn.exports=Ga});var nt=d((Kl,Ln)=>{"use strict";var Wa=kn();Ln.exports=Wa});var it=d((Xl,An)=>{"use strict";var Va=Object.prototype.toString;An.exports=Va});var Tn=d((Zl,Nn)=>{"use strict";var Ba=it();function $a(e){return Ba.call(e)}Nn.exports=$a});var Fn=d((Yl,Rn)=>{"use strict";var ja=Object.prototype.hasOwnProperty;function Ka(e,t){return e==null?!1:ja.call(e,t)}Rn.exports=Ka});var On=d((Jl,Pn)=>{"use strict";var Xa=Fn();Pn.exports=Xa});var Dn=d((eu,In)=>{"use strict";var Za=typeof Symbol=="function"?Symbol:void 0;In.exports=Za});var Un=d((tu,Mn)=>{"use strict";var Ya=Dn();Mn.exports=Ya});var zn=d((ru,Qn)=>{"use strict";var qn=Un(),Ja=typeof qn=="function"?qn.toStringTag:"";Qn.exports=Ja});var Gn=d((nu,Hn)=>{"use strict";var es=On(),te=zn(),ot=it();function ts(e){var t,r,n;if(e==null)return ot.call(e);r=e[te],t=es(e,te);try{e[te]=void 0}catch(i){return ot.call(e)}return n=ot.call(e),t?e[te]=r:delete e[te],n}Hn.exports=ts});var Vn=d((iu,Wn)=>{"use strict";var rs=nt(),ns=Tn(),is=Gn(),at;rs()?at=is:at=ns;Wn.exports=at});var $n=d((ou,Bn)=>{"use strict";var os=String.prototype.valueOf;Bn.exports=os});var Kn=d((au,jn)=>{"use strict";var as=$n();function ss(e){try{return as.call(e),!0}catch(t){return!1}}jn.exports=ss});var st=d((su,Xn)=>{"use strict";var ls=nt(),us=Vn(),cs=Kn(),ps=ls();function ds(e){return typeof e=="object"?e instanceof String?!0:ps?cs(e):us(e)==="[object String]":!1}Xn.exports=ds});var Yn=d((lu,Zn)=>{"use strict";var _s=rt(),fs=st();function ms(e){return _s(e)||fs(e)}Zn.exports=ms});var ut=d((uu,ei)=>{"use strict";var Jn=tt(),lt=Yn(),hs=rt(),vs=st();Jn(lt,"isPrimitive",hs);Jn(lt,"isObject",vs);ei.exports=lt});var ct=d((cu,ti)=>{"use strict";function gs(){return/^\/((?:\\\/|[^\/])+)\/([imgy]*)$/}ti.exports=gs});var ni=d((pu,ri)=>{"use strict";var ys=ct(),bs=ys();ri.exports=bs});var pt=d((du,oi)=>{"use strict";var xs=tt(),ii=ct(),ws=ni();xs(ii,"REGEXP",ws);oi.exports=ii});var si=d((_u,ai)=>{"use strict";var Cs=ut().isPrimitive,Es=pt().REGEXP;function Ss(e){return Cs(e)&&Es.test(e)}ai.exports=Ss});var ui=d((fu,li)=>{"use strict";var ks=si();li.exports=ks});var pi=d((mu,ci)=>{"use strict";var Ls=ut().isPrimitive,As=pt(),Ns=Je();function Ts(e){if(!Ls(e))throw new TypeError(Ns("invalid argument. Must provide a regular expression string. Value: `%s`.",e));return e=As().exec(e),e?new RegExp(e[1],e[2]):null}ci.exports=Ts});var _i=d((hu,di)=>{"use strict";var Rs=pi();di.exports=Rs});var vi=d((vu,hi)=>{"use strict";var Fs=ui(),fi=_i(),Ps=/\//g;function mi(e,t,r){var n,i,o,a,s;for(n=[],s=0;s<e.length;s++){if(i=e[s],t.test(i.name)||t.test(i.standalone)){n.push(i),r&&r.push(i.name);continue}if(i.children&&(o=mi(i.children,t,r),o)){a={key:i.key,name:i.name,standalone:i.standalone,children:o},n.push(a),r&&r.push(i.name);continue}}return n.length===0?null:n}function Os(e,t,r){if(Fs(t))t=fi(t);else{t=t.replace(Ps,"\\/");try{t=fi("/"+t+"/")}catch(n){return null}}return mi(e,t,r)}hi.exports=Os});var X,f,At,ji,O,St,Nt,Tt,Se,se,j,Rt,Ne,ke,Le,Ft,le={},ue=[],Ki=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Z=Array.isArray;function T(e,t){for(var r in t)e[r]=t[r];return e}function Te(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function L(e,t,r){var n,i,o,a={};for(o in t)o=="key"?n=t[o]:o=="ref"?i=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?X.call(arguments,2):r),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return K(e,a,n,i,null)}function K(e,t,r,n,i){var o={type:e,props:t,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i==null?++At:i,__i:-1,__u:0};return i==null&&f.vnode!=null&&f.vnode(o),o}function Re(){return{current:null}}function x(e){return e.children}function k(e,t){this.props=e,this.context=t}function U(e,t){if(t==null)return e.__?U(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?U(e):null}function Xi(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,n=[],i=[],o=T({},t);o.__v=t.__v+1,f.vnode&&f.vnode(o),Fe(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,n,r==null?U(t):r,!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Mt(n,o,i),t.__e=t.__=null,o.__e!=r&&Pt(o)}}function Pt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Pt(e)}function Ae(e){(!e.__d&&(e.__d=!0)&&O.push(e)&&!ce.__r++||St!=f.debounceRendering)&&((St=f.debounceRendering)||Nt)(ce)}function ce(){try{for(var e,t=1;O.length;)O.length>t&&O.sort(Tt),e=O.shift(),t=O.length,Xi(e)}finally{O.length=ce.__r=0}}function Ot(e,t,r,n,i,o,a,s,p,c,_){var g,l,m,b,S,C,w=n&&n.__k||ue,h=t.length;for(p=Zi(r,t,w,p,h),g=0;g<h;g++)(m=r.__k[g])!=null&&(l=m.__i!=-1&&w[m.__i]||le,m.__i=g,C=Fe(e,m,l,i,o,a,s,p,c,_),b=m.__e,m.ref&&l.ref!=m.ref&&(l.ref&&Pe(l.ref,null,m),_.push(m.ref,m.__c||b,m)),S==null&&b!=null&&(S=b),4&m.__u?(p=It(m,p,e),l.__e&&(l.__e=null)):typeof m.type=="function"&&C!==void 0?p=C:b&&(p=b.nextSibling),m.__u&=-7);return r.__e=S,p}function Zi(e,t,r,n,i){var o,a,s,p,c,_=r.length,g=_,l=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=K(null,a,null,null,null):Z(a)?a=e.__k[o]=K(x,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=K(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,p=o+l,a.__=e,a.__b=e.__b+1,s=null,(c=a.__i=Yi(a,r,p,g))!=-1&&(g--,(s=r[c])&&(s.__u|=2)),s==null||s.__v==null?(c==-1&&(i>_?l--:i<_&&l++),typeof a.type!="function"&&(a.__u|=4)):c!=p&&(c==p-1?l--:c==p+1?l++:(c>p?l--:l++,a.__u|=4))):e.__k[o]=null;if(g)for(o=0;o<_;o++)(s=r[o])!=null&&!(2&s.__u)&&(s.__e==n&&(n=U(s)),qt(s,s));return n}function It(e,t,r){var n,i;if(typeof e.type=="function"){for(n=e.__k,i=0;n&&i<n.length;i++)n[i]&&(n[i].__=e,t=It(n[i],t,r));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=U(e)),t=r.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function R(e,t){return t=t||[],e==null||typeof e=="boolean"||(Z(e)?e.some(function(r){R(r,t)}):t.push(e)),t}function Yi(e,t,r,n){var i,o,a,s=e.key,p=e.type,c=t[r],_=c!=null&&(2&c.__u)==0;if(c===null&&s==null||_&&s==c.key&&p==c.type)return r;if(n>(_?1:0)){for(i=r-1,o=r+1;i>=0||o<t.length;)if((c=t[a=i>=0?i--:o++])!=null&&!(2&c.__u)&&s==c.key&&p==c.type)return a}return-1}function kt(e,t,r){t[0]=="-"?e.setProperty(t,r==null?"":r):e[t]=r==null?"":typeof r!="number"||Ki.test(t)?r:r+"px"}function ae(e,t,r,n,i){var o,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)r&&t in r||kt(e.style,t,"");if(r)for(t in r)n&&r[t]==n[t]||kt(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Rt,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=r,r?n?r[j]=n[j]:(r[j]=Ne,e.addEventListener(t,o?Le:ke,o)):e.removeEventListener(t,o?Le:ke,o);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r==null?"":r;break e}catch(s){}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Lt(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[se]==null)t[se]=Ne++;else if(t[se]<r[j])return;return r(f.event?f.event(t):t)}}}function Fe(e,t,r,n,i,o,a,s,p,c){var _,g,l,m,b,S,C,w,h,A,B,M,$,wt,ne,we,N=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(p=!!(32&r.__u),o=[s=t.__e=r.__e]),(_=f.__b)&&_(t);e:if(typeof N=="function"){g=a.length;try{if(h=t.props,A=N.prototype&&N.prototype.render,B=(_=N.contextType)&&n[_.__c],M=_?B?B.props.value:_.__:n,r.__c?w=(l=t.__c=r.__c).__=l.__E:(A?t.__c=l=new N(h,M):(t.__c=l=new k(h,M),l.constructor=N,l.render=eo),B&&B.sub(l),l.state||(l.state={}),l.__n=n,m=l.__d=!0,l.__h=[],l._sb=[]),A&&l.__s==null&&(l.__s=l.state),A&&N.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=T({},l.__s)),T(l.__s,N.getDerivedStateFromProps(h,l.__s))),b=l.props,S=l.state,l.__v=t,m)A&&N.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),A&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(A&&N.getDerivedStateFromProps==null&&h!==b&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(h,M),t.__v==r.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(h,l.__s,M)===!1){t.__v!=r.__v&&(l.props=h,l.state=l.__s,l.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(Q){Q&&(Q.__=t)}),ue.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&a.push(l),s=U(r);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(h,l.__s,M),A&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(b,S,C)})}if(l.context=M,l.props=h,l.__P=e,l.__e=!1,$=f.__r,wt=0,A)l.state=l.__s,l.__d=!1,$&&$(t),_=l.render(l.props,l.state,l.context),ue.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,$&&$(t),_=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++wt<25);l.state=l.__s,l.getChildContext!=null&&(n=T(T({},n),l.getChildContext())),A&&!m&&l.getSnapshotBeforeUpdate!=null&&(C=l.getSnapshotBeforeUpdate(b,S)),ne=_!=null&&_.type===x&&_.key==null?Ut(_.props.children):_,s=Ot(e,Z(ne)?ne:[ne],t,r,n,i,o,a,s,p,c),l.base=t.__e,t.__u&=-161,l.__h.length&&a.push(l),w&&(l.__E=l.__=null)}catch(Q){if(a.length=g,t.__v=null,p||o!=null){if(Q.then){for(t.__u|=p?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;o!=null&&(o[o.indexOf(s)]=null),t.__e=s}else if(o!=null)for(we=o.length;we--;)Te(o[we])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),Q.then||Dt(t),f.__e(Q,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):s=t.__e=Ji(r.__e,t,r,n,i,o,a,p,c);return(_=f.diffed)&&_(t),128&t.__u?void 0:s}function Dt(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Dt))}function Mt(e,t,r){for(var n=0;n<r.length;n++)Pe(r[n],r[++n],r[++n]);f.__c&&f.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){f.__e(o,i.__v)}})}function Ut(e){return typeof e!="object"||e==null||e.__b>0?e:Z(e)?e.map(Ut):e.constructor!==void 0?null:T({},e)}function Ji(e,t,r,n,i,o,a,s,p){var c,_,g,l,m,b,S,C=r.props||le,w=t.props,h=t.type;if(h=="svg"?i="http://www.w3.org/2000/svg":h=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((m=o[c])&&"setAttribute"in m==!!h&&(h?m.localName==h:m.nodeType==3)){e=m,o[c]=null;break}}if(e==null){if(h==null)return document.createTextNode(w);e=document.createElementNS(i,h,w.is&&w),s&&(f.__m&&f.__m(t,o),s=!1),o=null}if(h==null)C===w||s&&e.data==w||(e.data=w);else{if(o=h=="textarea"&&w.defaultValue!=null?null:o&&X.call(e.childNodes),!s&&o!=null)for(C={},c=0;c<e.attributes.length;c++)C[(m=e.attributes[c]).name]=m.value;for(c in C)m=C[c],c=="dangerouslySetInnerHTML"?g=m:c=="children"||c in w||c=="value"&&"defaultValue"in w||c=="checked"&&"defaultChecked"in w||ae(e,c,null,m,i);for(c in w)m=w[c],c=="children"?l=m:c=="dangerouslySetInnerHTML"?_=m:c=="value"?b=m:c=="checked"?S=m:s&&typeof m!="function"||C[c]===m||ae(e,c,m,C[c],i);if(_)s||g&&(_.__html==g.__html||_.__html==e.innerHTML)||(e.innerHTML=_.__html),t.__k=[];else if(g&&(e.innerHTML=""),Ot(t.type=="template"?e.content:e,Z(l)?l:[l],t,r,n,h=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:r.__k&&U(r,0),s,p),o!=null)for(c=o.length;c--;)Te(o[c]);s&&h!="textarea"||(c="value",h=="progress"&&b==null?e.removeAttribute("value"):b!=null&&(b!==e[c]||h=="progress"&&!b||h=="option"&&b!=C[c])&&ae(e,c,b,C[c],i),c="checked",S!=null&&S!=e[c]&&ae(e,c,S,C[c],i))}return e}function Pe(e,t,r){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&t==null||(e.__u=e(t))}else e.current=t}catch(i){f.__e(i,r)}}function qt(e,t,r){var n,i;if(f.unmount&&f.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||Pe(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(o){f.__e(o,t)}n.base=n.__P=n.__n=null}if(n=e.__k)for(i=0;i<n.length;i++)n[i]&&qt(n[i],t,r||typeof e.type!="function");r||Te(e.__e),e.__c=e.__=e.__e=void 0}function eo(e,t,r){return this.constructor(e,r)}function I(e,t,r){var n,i,o,a;t==document&&(t=document.documentElement),f.__&&f.__(e,t),i=(n=typeof r=="function")?null:r&&r.__k||t.__k,o=[],a=[],Fe(t,e=(!n&&r||t).__k=L(x,null,[e]),i||le,le,t.namespaceURI,!n&&r?[r]:i?null:t.firstChild?X.call(t.childNodes):null,o,!n&&r?r:i?i.__e:t.firstChild,n,a),Mt(o,e,a),e.props.children=null}function Oe(e,t){I(e,t,Oe)}function Qt(e,t,r){var n,i,o,a,s=T({},e.props);for(o in e.type&&e.type.defaultProps&&(a=e.type.defaultProps),t)o=="key"?n=t[o]:o=="ref"?i=t[o]:s[o]=t[o]===void 0&&a!=null?a[o]:t[o];return arguments.length>2&&(s.children=arguments.length>3?X.call(arguments,2):r),K(e.type,s,n||e.key,i||e.ref,null)}function Ie(e){function t(r){var n,i;return this.getChildContext||(n=new Set,(i={})[t.__c]=this,this.getChildContext=function(){return i},this.componentWillUnmount=function(){n=null},this.shouldComponentUpdate=function(o){this.props.value!=o.value&&n.forEach(function(a){a.__e=!0,Ae(a)})},this.sub=function(o){n.add(o);var a=o.componentWillUnmount;o.componentWillUnmount=function(){n&&n.delete(o),a&&a.call(o)}}),r.children}return t.__c="__cC"+Ft++,t.__=e,t.Provider=t.__l=(t.Consumer=function(r,n){return r.children(n)}).contextType=t,t}X=ue.slice,f={__e:function(e,t,r,n){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,n||{}),a=i.__d),a)return i.__E=i}catch(s){e=s}throw e}},At=0,ji=function(e){return e!=null&&e.constructor===void 0},k.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=T({},this.state),typeof e=="function"&&(e=e(T({},r),this.props)),e&&T(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ae(this))},k.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ae(this))},k.prototype.render=x,O=[],Nt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Tt=function(e,t){return e.__v.__b-t.__v.__b},ce.__r=0,Se=Math.random().toString(8),se="__d"+Se,j="__a"+Se,Rt=/(PointerCapture)$|Capture$/i,Ne=0,ke=Lt(!1),Le=Lt(!0),Ft=0;var D,v,De,zt,z=0,Kt=[],y=f,Ht=y.__b,Gt=y.__r,Wt=y.diffed,Vt=y.__c,Bt=y.unmount,$t=y.__;function H(e,t){y.__h&&y.__h(v,e,z||t),z=0;var r=v.__H||(v.__H={__:[],__h:[]});return e>=r.__.length&&r.__.push({}),r.__[e]}function de(e){return z=1,_e(Xt,e)}function _e(e,t,r){var n=H(D++,2);if(n.t=e,!n.__c&&(n.__=[r?r(t):Xt(void 0,t),function(s){var p=n.__N?n.__N[0]:n.__[0],c=n.t(p,s);p!==c&&(n.__N=[c,n.__[1]],n.__c.setState({}))}],n.__c=v,!v.__f)){var i=function(s,p,c){if(!n.__c.__H)return!0;var _=!1,g=n.__c.props!==s;if(n.__c.__H.__.some(function(m){if(m.__N){_=!0;var b=m.__[0];m.__=m.__N,m.__N=void 0,b!==m.__[0]&&(g=!0)}}),o){var l=o.call(this,s,p,c);return _?l||g:l}return!_||g};v.__f=!0;var o=v.shouldComponentUpdate,a=v.componentWillUpdate;v.componentWillUpdate=function(s,p,c){if(this.__e){var _=o;o=void 0,i(s,p,c),o=_}a&&a.call(this,s,p,c)},v.shouldComponentUpdate=i}return n.__N||n.__}function fe(e,t){var r=H(D++,3);!y.__s&&We(r.__H,t)&&(r.__=e,r.u=t,v.__H.__h.push(r))}function G(e,t){var r=H(D++,4);!y.__s&&We(r.__H,t)&&(r.__=e,r.u=t,v.__h.push(r))}function Ue(e){return z=5,Y(function(){return{current:e}},[])}function qe(e,t,r){z=6,G(function(){if(typeof e=="function"){var n=e(t());return function(){e(null),n&&typeof n=="function"&&n()}}if(e)return e.current=t(),function(){return e.current=null}},r==null?r:r.concat(e))}function Y(e,t){var r=H(D++,7);return We(r.__H,t)&&(r.__=e(),r.__H=t,r.__h=e),r.__}function Qe(e,t){return z=8,Y(function(){return e},t)}function ze(e){var t=v.context[e.__c],r=H(D++,9);return r.c=e,t?(r.__==null&&(r.__=!0,t.sub(v)),t.props.value):e.__}function He(e,t){y.useDebugValue&&y.useDebugValue(t?t(e):e)}function Ge(){var e=H(D++,11);if(!e.__){for(var t=v.__v;t!==null&&!t.__m&&t.__!==null;)t=t.__;var r=t.__m||(t.__m=[0,0]);e.__="P"+r[0]+"-"+r[1]++}return e.__}function to(){for(var e;e=Kt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(pe),t.__h.some(Me),t.__h=[]}catch(r){t.__h=[],y.__e(r,e.__v)}}}y.__b=function(e){v=null,Ht&&Ht(e)},y.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),$t&&$t(e,t)},y.__r=function(e){Gt&&Gt(e),D=0;var t=(v=e.__c).__H;t&&(De===v?(t.__h=[],v.__h=[],t.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(t.__h.some(pe),t.__h.some(Me),t.__h=[],D=0)),De=v},y.diffed=function(e){Wt&&Wt(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Kt.push(t)!==1&&zt===y.requestAnimationFrame||((zt=y.requestAnimationFrame)||ro)(to)),t.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),De=v=null},y.__c=function(e,t){t.some(function(r){try{r.__h.some(pe),r.__h=r.__h.filter(function(n){return!n.__||Me(n)})}catch(n){t.some(function(i){i.__h&&(i.__h=[])}),t=[],y.__e(n,r.__v)}}),Vt&&Vt(e,t)},y.unmount=function(e){Bt&&Bt(e);var t,r=e.__c;r&&r.__H&&(r.__H.__.some(function(n){try{pe(n)}catch(i){t=i}}),r.__H=void 0,t&&y.__e(t,r.__v))};var jt=typeof requestAnimationFrame=="function";function ro(e){var t,r=function(){clearTimeout(n),jt&&cancelAnimationFrame(t),setTimeout(e)},n=setTimeout(r,35);jt&&(t=requestAnimationFrame(r))}function pe(e){var t=v,r=e.__c;typeof r=="function"&&(e.__c=void 0,r()),v=t}function Me(e){var t=v;e.__c=e.__(),v=t}function We(e,t){return!e||e.length!==t.length||t.some(function(r,n){return r!==e[n]})}function Xt(e,t){return typeof t=="function"?t(e):t}function or(e,t){for(var r in t)e[r]=t[r];return e}function Be(e,t){for(var r in e)if(r!=="__source"&&!(r in t))return!0;for(var n in t)if(n!=="__source"&&e[n]!==t[n])return!0;return!1}function ar(e,t){var r=t(),n=de({t:{__:r,u:t}}),i=n[0].t,o=n[1];return G(function(){i.__=r,i.u=t,Ve(i)&&o({t:i})},[e,r,t]),fe(function(){return Ve(i)&&o({t:i}),e(function(){Ve(i)&&o({t:i})})},[e]),r}function Ve(e){try{return!((t=e.__)===(r=e.u())&&(t!==0||1/t==1/r)||t!=t&&r!=r)}catch(n){return!0}var t,r}function sr(e){e()}function lr(e){return e}function ur(){return[!1,sr]}var cr=G;function $e(e,t){this.props=e,this.context=t}function no(e,t){function r(i){var o=this.props.ref;return o!=i.ref&&o&&(typeof o=="function"?o(null):o.current=null),t?!t(this.props,i)||o!=i.ref:Be(this.props,i)}function n(i){return this.shouldComponentUpdate=r,L(e,i)}return n.displayName="Memo("+(e.displayName||e.name)+")",n.__f=n.prototype.isReactComponent=!0,n.type=e,n}($e.prototype=new k).isPureReactComponent=!0,$e.prototype.shouldComponentUpdate=function(e,t){return Be(this.props,e)||Be(this.state,t)};var Zt=f.__b;f.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Zt&&Zt(e)};var io=typeof Symbol!="undefined"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;function oo(e){function t(r){var n=or({},r);return delete n.ref,e(n,r.ref||null)}return t.$$typeof=io,t.render=e,t.prototype.isReactComponent=t.__f=!0,t.displayName="ForwardRef("+(e.displayName||e.name)+")",t}var Yt=function(e,t){return e==null?null:R(R(e).map(t))},ao={map:Yt,forEach:Yt,count:function(e){return e?R(e).length:0},only:function(e){var t=R(e);if(t.length!==1)throw"Children.only";return t[0]},toArray:R},so=f.__e;f.__e=function(e,t,r,n){if(e.then){for(var i,o=t;o=o.__;)if((i=o.__c)&&i.__c)return t.__e==null&&(t.__e=r.__e,t.__k=r.__k||[]),i.__c(e,t)}so(e,t,r,n)};var Jt=f.unmount;function pr(e,t,r){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(n){typeof n.__c=="function"&&n.__c()}),e.__c.__H=null),(e=or({},e)).__c!=null&&(e.__c.__P===r&&(e.__c.__P=t),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(n){return pr(n,t,r)})),e}function dr(e,t,r){return e&&r&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(n){return dr(n,t,r)}),e.__c&&e.__c.__P===t&&(e.__e&&r.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=r)),e}function me(){this.__u=0,this.o=null,this.__b=null}function _r(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function lo(e){var t,r,n,i=null;function o(a){if(t||(t=e()).then(function(s){s&&(i=s.default||s),n=!0},function(s){r=s,n=!0}),r)throw r;if(!n)throw t;return i?L(i,a):null}return o.displayName="Lazy",o.__f=!0,o}function J(){this.i=null,this.l=null}f.unmount=function(e){var t=e.__c;t&&(t.__z=!0),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Jt&&Jt(e)},(me.prototype=new k).__c=function(e,t){var r=t.__c,n=this;n.o==null&&(n.o=[]),n.o.push(r);var i=_r(n.__v),o=!1,a=function(){o||n.__z||(o=!0,r.__R=null,i?i(p):p())};r.__R=a;var s=r.__P;r.__P=null;var p=function(){if(!--n.__u){if(n.state.__a){var c=n.state.__a;n.__v.__k[0]=dr(c,c.__c.__P,c.__c.__O)}var _;for(n.setState({__a:n.__b=null});_=n.o.pop();)_.__P=s,_.forceUpdate()}};n.__u++||32&t.__u||n.setState({__a:n.__b=n.__v.__k[0]}),e.then(a,a)},me.prototype.componentWillUnmount=function(){this.o=[]},me.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var r=document.createElement("div"),n=this.__v.__k[0].__c;this.__v.__k[0]=pr(this.__b,r,n.__O=n.__P)}this.__b=null}var i=t.__a&&L(x,null,e.fallback);return i&&(i.__u&=-33),[L(x,null,t.__a?null:e.children),i]};var er=function(e,t,r){if(++r[1]===r[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(r=e.i;r;){for(;r.length>3;)r.pop()();if(r[1]<r[0])break;e.i=r=r[2]}};function uo(e){return this.getChildContext=function(){return e.context},e.children}function co(e){var t=this,r=e.h;if(t.componentWillUnmount=function(){I(null,t.v),t.v=null,t.h=null},t.h&&t.h!==r&&t.componentWillUnmount(),!t.v){for(var n=t.__v;n!==null&&!n.__m&&n.__!==null;)n=n.__;t.h=r,t.v={nodeType:1,parentNode:r,childNodes:[],__k:{__m:n.__m},contains:function(){return!0},namespaceURI:r.namespaceURI,insertBefore:function(i,o){this.childNodes.push(i),t.h.insertBefore(i,o)},removeChild:function(i){this.childNodes.splice(this.childNodes.indexOf(i)>>>1,1),t.h.removeChild(i)}}}I(L(uo,{context:t.context},e.__v),t.v)}function po(e,t){var r=L(co,{__v:e,h:t});return r.containerInfo=t,r}(J.prototype=new k).__a=function(e){var t=this,r=_r(t.__v),n=t.l.get(e);return n[0]++,function(i){var o=function(){t.props.revealOrder?(n.push(i),er(t,e,n)):i()};r?r(o):o()}},J.prototype.render=function(e){this.i=null,this.l=new Map;var t=R(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var r=t.length;r--;)this.l.set(t[r],this.i=[1,0,this.i]);return e.children},J.prototype.componentDidUpdate=J.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,r){er(e,r,t)})};var fr=typeof Symbol!="undefined"&&Symbol.for&&Symbol.for("react.element")||60103,_o=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,fo=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,mo=/[A-Z0-9]/g,ho=typeof document!="undefined",vo=function(e){return(typeof Symbol!="undefined"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};function go(e,t,r){return t.__k==null&&(t.textContent=""),I(e,t),typeof r=="function"&&r(),e?e.__c:null}function yo(e,t,r){return Oe(e,t),typeof r=="function"&&r(),e?e.__c:null}k.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(k.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var tr=f.event;f.event=function(e){return tr&&(e=tr(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var je,bo={configurable:!0,get:function(){return this.class}},rr=f.vnode;f.vnode=function(e){typeof e.type=="string"&&function(t){var r=t.props,n=t.type,i={},o=n.indexOf("-")==-1;for(var a in r){var s=r[a];if(!(a==="value"&&"defaultValue"in r&&s==null||ho&&a==="children"&&n==="noscript"||a==="class"||a==="className")){var p=a.toLowerCase();a==="defaultValue"&&"value"in r&&r.value==null?a="value":a==="download"&&s===!0?s="":p==="translate"&&s==="no"?s=!1:p[0]==="o"&&p[1]==="n"?p==="ondoubleclick"?a="ondblclick":p!=="onchange"||n!=="input"&&n!=="textarea"||vo(r.type)?p==="onfocus"?a="onfocusin":p==="onblur"?a="onfocusout":fo.test(a)&&(a=p):p=a="oninput":o&&_o.test(a)?a=a.replace(mo,"-$&").toLowerCase():s===null&&(s=void 0),p==="oninput"&&i[a=p]&&(a="oninputCapture"),i[a]=s}}n=="select"&&(i.multiple&&Array.isArray(i.value)&&(i.value=R(r.children).forEach(function(c){c.props.selected=i.value.indexOf(c.props.value)!=-1})),i.defaultValue!=null&&(i.value=R(r.children).forEach(function(c){c.props.selected=i.multiple?i.defaultValue.indexOf(c.props.value)!=-1:i.defaultValue==c.props.value}))),r.class&&!r.className?(i.class=r.class,Object.defineProperty(i,"className",bo)):r.className&&(i.class=i.className=r.className),t.props=i}(e),e.$$typeof=fr,rr&&rr(e)};var nr=f.__r;f.__r=function(e){nr&&nr(e),je=e.__c};var ir=f.diffed;f.diffed=function(e){ir&&ir(e);var t=e.props,r=e.__e;r!=null&&e.type==="textarea"&&"value"in t&&t.value!==r.value&&(r.value=t.value==null?"":t.value),je=null};var xo={ReactCurrentDispatcher:{current:{readContext:function(e){return je.__n[e.__c].props.value},useCallback:Qe,useContext:ze,useDebugValue:He,useDeferredValue:lr,useEffect:fe,useId:Ge,useImperativeHandle:qe,useInsertionEffect:cr,useLayoutEffect:G,useMemo:Y,useReducer:_e,useRef:Ue,useState:de,useSyncExternalStore:ar,useTransition:ur}}};function wo(e){return L.bind(null,e)}function he(e){return!!e&&e.$$typeof===fr}function Co(e){return he(e)&&e.type===x}function Eo(e){return!!e&&typeof e.displayName=="string"&&e.displayName.indexOf("Memo(")==0}function W(e){return he(e)?Qt.apply(null,arguments):e}function So(e){return!!e.__k&&(I(null,e),!0)}function ko(e){return e&&(e.base||e.nodeType===1&&e)||null}var Lo=function(e,t){return e(t)},Ao=function(e,t){var r,n=f.debounceRendering;f.debounceRendering=function(o){r=o};try{var i=e(t);return r&&r(),i}finally{f.debounceRendering=n}},No=he,P={useState:de,useId:Ge,useReducer:_e,useEffect:fe,useLayoutEffect:G,useInsertionEffect:cr,useTransition:ur,useDeferredValue:lr,useSyncExternalStore:ar,startTransition:sr,useRef:Ue,useImperativeHandle:qe,useMemo:Y,useCallback:Qe,useContext:ze,useDebugValue:He,version:"18.3.1",Children:ao,render:go,hydrate:yo,unmountComponentAtNode:So,createPortal:po,createElement:L,createContext:Ie,createFactory:wo,cloneElement:W,createRef:Re,Fragment:x,isValidElement:he,isElement:No,isFragment:Co,isMemo:Eo,findDOMNode:ko,Component:k,PureComponent:$e,memo:no,forwardRef:oo,flushSync:Ao,unstable_batchedUpdates:Lo,StrictMode:x,Suspense:me,SuspenseList:J,lazy:lo,__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:xo};var Ti=F(ee()),Ri=F(gr()),Fi=F(Ke()),gt=F(Xe());var Io=0,cl=Array.isArray;function u(e,t,r,n,i,o){t||(t={});var a,s,p=t;if("ref"in p)for(s in p={},t)s=="ref"?a=t[s]:p[s]=t[s];var c={type:e,props:p,key:r,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Io,__i:-1,__u:0,__source:i,__self:o};if(typeof e=="function"&&(a=e.defaultProps))for(s in a)p[s]===void 0&&(p[s]=a[s]);return f.vnode&&f.vnode(c),c}function Do(e){return u("svg",oe(ie({className:"icon menu-icon",version:"1.1",xmlns:"http://www.w3.org/2000/svg",x:"0",y:"0",viewBox:"0 0 24 24",focusable:"false","aria-hidden":"true"},e),{children:u("path",{d:"M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"})}))}var xr=Do;function Mo(e){return u("button",{className:"icon-button side-menu-open-button "+(e.hide?"invisible":""),title:"Open package navigation menu","aria-label":"open drawer","aria-pressed":e.hide?"true":"false",onClick:e.onClick,children:u(xr,{})})}var wr=Mo;var mt=F(Er()),ye=F(kr()),Ci=F(vi()),be=F(Xe()),Ei=F(Ke());var Is={duration:300,easing:"cubic-bezier(0.4, 0, 0.2, 1)",fill:"forwards"},dt=class extends P.Component{constructor(r){super(r);E(this,"_onFinish",()=>{this.props.open&&this._animation&&this._animation.cancel(),this._animation=null,this.setState({collapsing:!1})});this.state={collapsing:!1},this._ref=P.createRef(),this._animation=null}componentWillReceiveProps(r){r.open!==this.props.open&&this.setState({collapsing:!r.open})}componentDidUpdate(r){var n,i;if(this.props.open!==r.open){if(i=this._ref.current,this._animation?(n=i.offsetHeight,this._animation.cancel()):n=this.props.open?0:i.scrollHeight,window.matchMedia("(prefers-reduced-motion: reduce)").matches)return this._onFinish();this._animation=i.animate([{height:n+"px",overflow:"hidden"},{height:(this.props.open?i.scrollHeight:0)+"px",overflow:"hidden"}],Is),this._animation.onfinish=this._onFinish}}render(){return!this.props.open&&!this.state.collapsing?null:u("li",{id:this.props.id,ref:this._ref,children:this.props.render()})}},gi=dt;function Ds(e){return u("svg",{"aria-hidden":"true",id:"stdlib-logo",version:"1.1",xmlns:"http://www.w3.org/2000/svg",x:"0",y:"0",width:e.width,height:e.height,viewBox:"0, 0, 315, 100",children:[u("defs",{children:[u("linearGradient",{id:"Gradient_1",gradientUnits:"userSpaceOnUse",x1:"26.041",y1:"25.718",x2:"49.937",y2:"11.918",children:[u("stop",{offset:"0",stopColor:"#A4681D"}),u("stop",{offset:"0.31",stopColor:"#E18F2F"}),u("stop",{offset:"1",stopColor:"#F0AD3E"})]}),u("linearGradient",{id:"Gradient_2",gradientUnits:"userSpaceOnUse",x1:"38.798",y1:"89.104",x2:"74.505",y2:"68.488",children:[u("stop",{offset:"0",stopColor:"#F0AD3E"}),u("stop",{offset:"0.69",stopColor:"#E18F2F"}),u("stop",{offset:"1",stopColor:"#A4681D"})]}),u("linearGradient",{id:"Gradient_3",gradientUnits:"userSpaceOnUse",x1:"11.089",y1:"43.804",x2:"75.766",y2:"43.804",children:[u("stop",{offset:"0",stopColor:"#006991"}),u("stop",{offset:"0.25",stopColor:"#008BBF"}),u("stop",{offset:"0.62",stopColor:"#008BBF"}),u("stop",{offset:"1",stopColor:"#00AEEF"})]}),u("linearGradient",{id:"Gradient_4",gradientUnits:"userSpaceOnUse",x1:"26.041",y1:"25.718",x2:"49.937",y2:"11.918",children:[u("stop",{offset:"0",stopColor:"#A4681D"}),u("stop",{offset:"0.31",stopColor:"#E18F2F"}),u("stop",{offset:"1",stopColor:"#F0AD3E"})]}),u("linearGradient",{id:"Gradient_5",gradientUnits:"userSpaceOnUse",x1:"38.798",y1:"89.104",x2:"74.505",y2:"68.488",children:[u("stop",{offset:"0",stopColor:"#F0AD3E"}),u("stop",{offset:"0.69",stopColor:"#E18F2F"}),u("stop",{offset:"1",stopColor:"#A4681D"})]}),u("linearGradient",{id:"Gradient_6",gradientUnits:"userSpaceOnUse",x1:"11.089",y1:"43.804",x2:"75.766",y2:"43.804",children:[u("stop",{offset:"0",stopColor:"#006991"}),u("stop",{offset:"0.25",stopColor:"#008BBF"}),u("stop",{offset:"0.62",stopColor:"#008BBF"}),u("stop",{offset:"1",stopColor:"#00AEEF"})]})]}),u("g",{children:[u("g",{children:u("g",{children:[u("path",{className:"stdlib-orange",d:"M129.389,71.08 Q124.886,74.732 117.845,74.732 Q113.097,74.732 107.98,73.047 Q102.863,71.361 98.933,68.311 L103.354,61.328 Q110.968,66.947 118.091,66.947 Q121.202,66.947 123.003,65.542 Q124.804,64.138 124.804,61.971 Q124.804,58.76 116.126,56.192 Q115.471,55.951 115.144,55.87 Q101.553,52.259 101.553,43.831 Q101.553,37.891 106.261,34.32 Q110.968,30.748 118.5,30.748 Q126.032,30.748 132.745,35.082 L129.307,41.744 Q123.985,38.293 117.763,38.293 Q114.489,38.293 112.442,39.457 Q110.395,40.62 110.395,42.948 Q110.395,45.035 112.524,45.998 Q113.997,46.72 116.658,47.363 Q119.319,48.005 121.366,48.647 Q123.412,49.289 125.336,50.091 Q127.26,50.894 129.471,52.339 Q133.892,55.228 133.892,61.328 Q133.892,67.428 129.389,71.08 z",fill:"#F0AD3E"}),u("path",{className:"stdlib-orange",d:"M153.65,38.614 L153.65,60.285 Q153.65,63.335 155.288,65.141 Q156.925,66.947 159.872,66.947 Q162.82,66.947 165.521,64.138 L169.287,70.478 Q164.457,74.732 158.603,74.732 Q152.75,74.732 148.615,70.759 Q144.481,66.786 144.481,60.044 L144.481,38.614 L138.996,38.614 L138.996,31.39 L144.481,31.39 L144.481,17.986 L153.65,17.986 L153.65,31.39 L165.112,31.39 L165.112,38.614 z",fill:"#F0AD3E"}),u("path",{className:"stdlib-orange",d:"M177.013,68.632 Q170.873,62.532 170.873,52.58 Q170.873,42.627 177.177,36.687 Q183.481,30.748 192.2,30.748 Q200.919,30.748 206.241,37.972 L206.241,14.535 L215.41,14.535 L215.41,74.09 L206.241,74.09 L206.241,67.669 Q201.165,74.732 191.422,74.732 Q183.154,74.732 177.013,68.632 z M184.054,62.934 Q188.066,66.786 193.469,66.786 Q198.872,66.786 202.638,62.894 Q206.404,59.001 206.404,52.901 Q206.404,46.801 202.638,42.707 Q198.872,38.614 193.387,38.614 Q187.902,38.614 183.972,42.707 Q180.043,46.801 180.043,52.941 Q180.043,59.081 184.054,62.934 z",fill:"#F0AD3E"}),u("path",{className:"stdlib-blue",d:"M235.904,74.09 L226.735,74.09 L226.735,14.535 L235.904,14.535 z",fill:"#00AEEF"}),u("path",{className:"stdlib-blue",d:"M256.47,74.09 L247.301,74.09 L247.301,31.39 L256.47,31.39 z M246.155,18.869 Q246.155,16.541 247.874,14.856 Q249.593,13.17 251.967,13.17 Q254.341,13.17 256.061,14.856 Q257.78,16.541 257.78,18.869 Q257.78,21.197 256.061,22.882 Q254.341,24.568 251.967,24.568 Q249.593,24.568 247.874,22.882 Q246.155,21.197 246.155,18.869 z",fill:"#00AEEF"}),u("path",{className:"stdlib-blue",d:"M306.211,36.687 Q312.433,42.627 312.433,52.499 Q312.433,62.372 306.252,68.552 Q300.071,74.732 291.843,74.732 Q283.615,74.732 277.066,67.669 L277.066,74.09 L267.897,74.09 L267.897,14.535 L277.066,14.535 L277.066,38.855 Q282.469,30.748 291.229,30.748 Q299.989,30.748 306.211,36.687 z M280.668,62.813 Q284.434,66.706 289.837,66.706 Q295.241,66.706 299.252,62.853 Q303.264,59.001 303.264,52.861 Q303.264,46.72 299.334,42.667 Q295.405,38.614 289.919,38.614 Q284.434,38.614 280.668,42.667 Q276.902,46.72 276.902,52.82 Q276.902,58.92 280.668,62.813 z",fill:"#00AEEF"})]})}),u("g",{children:[u("path",{d:"M43.799,1.289 L29.03,9.782 C27.149,10.883 25.525,12.374 24.269,14.156 C22.461,16.674 22.461,20.065 24.269,22.583 C25.531,24.344 27.154,25.815 29.03,26.899 L38.828,32.556 C38.359,32.214 37.925,31.828 37.53,31.404 C34.167,27.772 34.386,22.103 38.018,18.741 C43.442,15.133 46.008,7.391 43.799,1.289 z",fill:"url(#Gradient_1)"}),u("path",{d:"M72.085,66.585 L64.94,62.459 C67.013,63.625 68.274,65.838 68.221,68.215 C68.167,70.592 66.808,72.746 64.685,73.817 L49.398,82.682 C46.024,84.519 43.889,88.019 43.799,91.86 L43.799,97.801 L72.391,81.297 C74.924,79.687 76.433,76.871 76.371,73.869 C76.308,70.868 74.683,68.117 72.085,66.615 z",fill:"url(#Gradient_2)"}),u("path",{d:"M16.309,70.012 C13.038,67.986 11.061,64.402 11.091,60.556 C11.12,56.709 13.153,53.156 16.455,51.182 L5.833,57.291 C2.511,59.205 0.464,62.748 0.464,66.582 C0.464,70.416 2.511,73.958 5.833,75.873 L15.179,81.267 L43.799,97.772 L43.799,91.831 C43.697,88.001 41.564,84.515 38.201,82.682 L22.892,73.854 C22.676,73.744 22.467,73.622 22.265,73.489 z",fill:"#00AEEF"}),u("path",{d:"M56.673,42.82 L70.401,34.896 C73.719,32.978 75.762,29.437 75.762,25.605 C75.762,21.772 73.719,18.231 70.401,16.314 L66.668,14.127 C67.944,17.57 66.851,21.444 63.963,23.713 L43.799,35.377 L16.455,51.174 C13.153,53.149 11.12,56.702 11.091,60.548 C11.061,64.395 13.038,67.979 16.309,70.004 L22.287,73.453 C20.421,72.237 19.317,70.144 19.366,67.918 C19.415,65.692 20.61,63.65 22.527,62.518 z",fill:"url(#Gradient_3)"}),u("path",{d:"M29.03,26.862 C27.154,25.778 25.531,24.307 24.269,22.546 C22.461,20.028 22.461,16.637 24.269,14.119 C25.529,12.351 27.152,10.872 29.03,9.782 L17.774,16.343 C14.473,18.317 12.44,21.87 12.41,25.717 C12.38,29.563 14.358,33.147 17.628,35.173 L72.085,66.615 C74.683,68.117 76.308,70.868 76.371,73.869 C76.433,76.871 74.924,79.687 72.391,81.297 L81.736,75.902 C85.055,73.985 87.098,70.443 87.098,66.611 C87.098,62.779 85.055,59.237 81.736,57.32 z",fill:"#F0AD3E"}),u("path",{d:"M43.799,1.289 L29.03,9.782 C27.149,10.883 25.525,12.374 24.269,14.156 C22.461,16.674 22.461,20.065 24.269,22.583 C25.531,24.344 27.154,25.815 29.03,26.899 L38.828,32.556 C38.359,32.214 37.925,31.828 37.53,31.404 C34.167,27.772 34.386,22.103 38.018,18.741 C43.442,15.133 46.008,7.391 43.799,1.289 z",fill:"url(#Gradient_4)"}),u("path",{d:"M72.085,66.585 L64.94,62.459 C67.013,63.625 68.274,65.838 68.221,68.215 C68.167,70.592 66.808,72.746 64.685,73.817 L49.398,82.682 C46.024,84.519 43.889,88.019 43.799,91.86 L43.799,97.801 L72.391,81.297 C74.924,79.687 76.433,76.871 76.371,73.869 C76.308,70.868 74.683,68.117 72.085,66.615 z",fill:"url(#Gradient_5)"}),u("path",{d:"M16.309,70.012 C13.038,67.986 11.061,64.402 11.091,60.556 C11.12,56.709 13.153,53.156 16.455,51.182 L5.833,57.291 C2.511,59.205 0.464,62.748 0.464,66.582 C0.464,70.416 2.511,73.958 5.833,75.873 L15.179,81.267 L43.799,97.772 L43.799,91.831 C43.697,88.001 41.564,84.515 38.201,82.682 L22.892,73.854 C22.676,73.744 22.467,73.622 22.265,73.489 z",fill:"#00AEEF"}),u("path",{d:"M56.673,42.82 L70.401,34.896 C73.719,32.978 75.762,29.437 75.762,25.605 C75.762,21.772 73.719,18.231 70.401,16.314 L66.668,14.127 C67.944,17.57 66.851,21.444 63.963,23.713 L43.799,35.377 L16.455,51.174 C13.153,53.149 11.12,56.702 11.091,60.548 C11.061,64.395 13.038,67.979 16.309,70.004 L22.287,73.453 C20.421,72.237 19.317,70.144 19.366,67.918 C19.415,65.692 20.61,63.65 22.527,62.518 z",fill:"url(#Gradient_6)"}),u("path",{d:"M29.03,26.862 C27.154,25.778 25.531,24.307 24.269,22.546 C22.461,20.028 22.461,16.637 24.269,14.119 C25.529,12.351 27.152,10.872 29.03,9.782 L17.774,16.343 C14.473,18.317 12.44,21.87 12.41,25.717 C12.38,29.563 14.358,33.147 17.628,35.173 L72.085,66.615 C74.683,68.117 76.308,70.868 76.371,73.869 C76.433,76.871 74.924,79.687 72.391,81.297 L81.736,75.902 C85.055,73.985 87.098,70.443 87.098,66.611 C87.098,62.779 85.055,59.237 81.736,57.32 z",fill:"#F0AD3E"})]})]})]})}var yi=Ds;function Ms(e){return u("svg",oe(ie({className:"icon chevron-left-icon",version:"1.1",xmlns:"http://www.w3.org/2000/svg",x:"0",y:"0",viewBox:"0 0 24 24",focusable:"false","aria-hidden":"true"},e),{children:u("path",{d:"M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"})}))}var bi=Ms;function Us(e){return u("div",{className:"side-menu-head",children:[u("a",{href:e.mount,title:"Navigate to coverage home","aria-label":"home",children:u(yi,{width:110.25,height:35})}),u("button",{className:"icon-button side-menu-close-button",title:"Close package navigation menu","aria-label":"close drawer",onClick:e.onClose,children:u(bi,{})})]})}var _t=Us;var ft=class extends P.Component{constructor(r){super(r);E(this,"_onFilterChange",r=>{this.props.onChange(r.target.value)});E(this,"_onResetFilterClick",()=>{this.props.onChange("")});E(this,"_onKeyDown",r=>{r.stopPropagation()})}render(){return u("div",{className:"side-menu-filter",children:[u("input",{className:"side-menu-filter-input",type:"text",onChange:this._onFilterChange,onKeyDown:this._onKeyDown,value:this.props.filter||"",placeholder:"Type here to filter menu...",title:"Filter package menu","aria-label":"filter menu"}),this.props.filter?u("button",{type:"button",className:"side-menu-filter-clear",title:"Clear the current filter",onClick:this._onResetFilterClick,"aria-label":"clear",children:"\xD7"}):null]})}},xi=ft;var qs=500,Qs=300;function re(e,t,r){var n,i;for(n=t.split("/"),i=0;i<n.length-1;i++)e[n.slice(0,i+1).join("/")]=r;return e}function ht(e){var t=document.getElementsByClassName("active-package");t.length>0&&t[0].scrollIntoView(e)}function wi(){setTimeout(e,qs);function e(){ht({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"})}}var vt=class extends P.Component{constructor(r){var n,i;super(r);E(this,"_onMenuClose",()=>{this.props.onToggle(!1)});E(this,"_onFilterChange",r=>{var n,i,o;if(o=this,this.state.filter===null&&(n=this._snapshot()),r=r.toLowerCase(),r==="")return this.setState({filter:null,filteredTree:null,filteredExpanded:null}),this._restoreState();n&&(this._cachedState=n),i={filter:r},this.setState(i,a);function a(){clearTimeout(o._timer),o._timer=setTimeout(s,Qs)}function s(){o._filterMenu()}});if(this.state={filter:null,filteredTree:null,expanded:{},filteredExpanded:null,update:0},this._timer=null,this._cachedState=null,n=(0,ye.default)(r.version),n)for(i=0;i<n.length;i++)this.state.expanded[n[i]]=!1;return r.pkg&&re(this.state.expanded,r.pkg,!0),this}_snapshot(){var r,n,i,o,a,s;if(n={},o=(0,ye.default)(this.props.version),o===null)return n;for(i=this.state.expanded,r={},s=0;s<o.length;s++)a=o[s],r[a]=i[a];return n.expanded=r,n}_restoreState(){var r,n,i,o,a,s,p;if(o=this._cachedState,!o)return;if(r={},a=(0,ye.default)(this.props.version),a)for(n=this.state.expanded,i=o.expanded,p=0;p<a.length;p++)s=a[p],n[s]=i[s];r.update=this.state.update+1,r.filteredTree=null,r.filteredExpanded=null,this._cachedState=null,this.setState(r,c);function c(){wi()}}_onNamespaceClickFactory(r){var n=this;return i;function i(){n.state.filteredTree?(n.props.pkg===r&&n.state.filteredExpanded[r]?n.state.filteredExpanded[r]=!1:n.state.filteredExpanded[r]=!0,n._cachedState.expanded[r]=n.state.filteredExpanded[r]):n.props.pkg===r&&n.state.expanded[r]?n.state.expanded[r]=!1:n.state.expanded[r]=!0,n.setState({update:n.state.update+1})}}_onNamespaceIconClickFactory(r){var n=this;return i;function i(){n.state.filteredTree?n.state.filteredExpanded[r]=!n.state.filteredExpanded[r]:n.state.expanded[r]=!n.state.expanded[r],n.setState({update:n.state.update+1})}}_onPackageClickFactory(r){var n=this;return i;function i(){n.state.filter&&(n.props.pkg!==r&&re(n._cachedState.expanded,n.props.pkg,!1),re(n._cachedState.expanded,r,!0))}}_filterMenu(){var r,n,i,o;if(this.state.filter===null)return this._restoreState();if(n=(0,mt.default)(this.props.version),n!==null){for(i=[],n=(0,Ci.default)(n,this.state.filter,i),n===null&&(n=[]),r={},o=0;o<i.length;o++)re(r,(0,be.default)(i[o]),!0);this.setState({filteredTree:n,filteredExpanded:r})}}_renderNamespace(r,n,i){var o,a,s,p,c,_;return p=this,c=r.name,_=(0,be.default)(c),o=n[_],s=this.props.pkg===_,a=c+"-submenu",u(x,{children:[u("li",{className:"side-menu-list-item-namespace "+(s?"active-package":""),children:[(0,Ei.default)(_,this.props.version)?u("a",{href:this.props.mount+_+"/",title:c,onClick:this._onNamespaceClickFactory(_),style:{paddingLeft:16+10*i},"aria-current":s?"page":null,children:r.key}):u("span",{className:"side-menu-list-item-label",title:c,onClick:this._onNamespaceIconClickFactory(_),style:{paddingLeft:16+10*i},children:r.key}),u("button",{type:"button",className:"side-menu-list-item-namespace-icon",title:o?"Collapse submenu":"Expand submenu",onClick:this._onNamespaceIconClickFactory(_),"aria-label":_+" submenu","aria-expanded":o?"true":"false","aria-controls":o?a:null,children:u("span",{className:o?"side-menu-list-item-collapse-icon":"side-menu-list-item-expand-icon","aria-hidden":"true",children:o?"\u2013":"+"})})]}),u(gi,{id:a,open:o===!0,render:g})]},c);function g(){return u("ul",{children:p._renderTree(r.children,n,i+1)})}}_renderPackage(r,n){var i,o,a;return o=r.name,a=(0,be.default)(o),i=this.props.pkg===a,u("li",{className:"side-menu-list-item "+(i?"active-package":""),children:u("a",{href:this.props.mount+a+"/",title:o,onClick:this._onPackageClickFactory(a),style:{paddingLeft:16+10*n},"aria-current":i?"page":null,children:r.key})},o)}_renderTree(r,n,i){var o,a,s,p;for(a=[],p=0;p<r.length;p++)o=r[p],o.children?s=this._renderNamespace(o,n,i):s=this._renderPackage(o,i),a.push(s);return a}_renderContent(){var r,n;return n=(0,mt.default)(this.props.version),n===null?u(x,{children:[u(_t,{mount:this.props.mount,onClose:this._onMenuClose}),u("p",{className:"side-menu-error",role:"alert",children:"Unable to load packages."})]}):(this.state.filteredTree?(n=this.state.filteredTree,r=this.state.filteredExpanded):r=this.state.expanded,u(x,{children:[u(_t,{mount:this.props.mount,onClose:this._onMenuClose}),u(xi,{onChange:this._onFilterChange,filter:this.state.filter}),u("div",{className:"side-menu-list-wrapper",children:u("ul",{id:"side-menu-list",className:"disable-select side-menu-list","aria-label":"package tree",children:this._renderTree(n,r,0)})})]}))}componentDidMount(){ht({block:"center"})}componentDidUpdate(r){this.props.open&&!r.open&&ht({block:"center"}),this.props.pkg!==r.pkg&&(this.props.pkg&&re(this.state.expanded,this.props.pkg,!0),this.setState({update:this.state.update+1},n));function n(){wi()}}render(){return u("nav",{className:"side-menu-drawer","aria-label":"package menu",hidden:!this.props.open,children:this.props.open?this._renderContent():null})}},Si=vt;var ki=`/*
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

/*
* Side menu stylesheet.
*
* ## Notes
*
* -   These rules are adapted from the API documentation side menu (see <https://github.com/stdlib-js/www>). Where possible, keep them in sync.
*
* 1. Fonts.
* 2. Layout.
* 3. Typography.
* 4. Appearance.
* 5. Animations.
* 6. Application-specific rules.
*/

/*
* Fonts.
*/

/* Webfont: LatoLatin-Light (license: \`public/css/common/fonts/lato/OFL.txt\`) */
@font-face {
	font-family: 'LatoLatinWebLight';
	src: url('../common/fonts/lato/latin/LatoLatin-Light.woff2') format('woff2');
	font-style: normal;
	font-weight: normal;
	text-rendering: optimizeLegibility;
	font-display: swap;
}

/*
* Layout.
*/

.side-menu-head {
	display: flex;

	padding-left: 10px;
	padding-top: 15px;
	padding-bottom: 10px;

	align-items: center;
	justify-content: space-between;
}

.side-menu-head .icon-button.side-menu-close-button {
	width: 48px;
	height: 48px;
}

.side-menu-head .icon-button.side-menu-close-button .icon {
	margin: 12px;
}

.side-menu-wrapper {
	width: 0;
}

@media only screen and (min-width: 34em) { /* 544px */
	/*
	* When the side menu is open, set the menu wrapper width in order to push over top-navigation items.
	*/
	.side-menu-open .side-menu-wrapper {
		width: 350px;
	}
}

.side-menu-drawer {
	width: 350px;
}

.side-menu-drawer {
	z-index: 121;
}

.side-menu-filter {
	position: relative;
	margin-top: 3px;
}

.side-menu-filter-input {
	width: 100%;
	height: 2.5em;

	padding-left: 1em;
}

.side-menu-filter-clear {
	position: absolute;
	top: 0.4em;
	right: 4px;
}

.side-menu-list-item,
.side-menu-list-item-namespace {
	display: flex;
	height: 2.25em;
	padding: 0;
}

.side-menu-list-item a,
.side-menu-list-item-namespace a,
.side-menu-list-item-label {
	flex-grow: 1;
	padding-top: 0.5em;
	padding-bottom: 0.5em;
}

button.side-menu-list-item-namespace-icon {
	width: 2.25em;
	padding: 0.5em;
}

.side-menu-list-wrapper {
	position: relative;
	height: calc(100vh - 116px);
}

.side-menu-list {
	height: 100%;
	padding-left: 0;
}

/*
* Create a pseudo-element after each side menu list item which we can use to create button press animation. By default, this pseudo-element is hidden.
*/
.side-menu-list-item a::after,
.side-menu-list-item-namespace a::after {
	display: none;
	content: "";

	position: absolute;
	top: 0;
	bottom: 0;
	left: 0;
	right: 0;
}

/*
* When a user clicks on a side menu list item, we display the pseudo-element.
*/
.side-menu-list-item a:focus:not(:active)::after,
.side-menu-list-item-namespace a:focus:not(active)::after {
 	display: block;
}

/*
* Typography.
*/

.side-menu-drawer {
	line-height: 1;
}

.side-menu-filter-clear:hover,
.side-menu-filter-input:hover {
	color: #bfc4c9;
}

.side-menu-list-item,
.side-menu-list-item-namespace {
	font-family: "LatoLatinWebLight", "Helvetica Neue", Helvetica, Arial, sans-serif;
	font-weight: 200;
}

.side-menu-list-item a,
.side-menu-list-item-namespace a,
.side-menu-list-item-label {
	color: white;
	text-decoration: none;
}

.side-menu-list-item a:hover {
	text-decoration: underline;
}

.side-menu-filter-input,
.side-menu-filter-clear,
button.side-menu-list-item-namespace-icon {
	color: #acafb3;
}

button.side-menu-list-item-namespace-icon {
	font-size: 1.1435em;
}

button.side-menu-list-item-namespace-icon:hover {
	color: #ffffff;
}

.side-menu-list-item.active-package a,
.side-menu-list-item-namespace.active-package a {
	color: #00c5ff;
}

.side-menu-list-item-collapse-icon,
.side-menu-list-item-expand-icon {
	font-size: 1em!important;
}

/*
* Appearance.
*/

/*
* Apply a background gradient to the side menu.
*/
.side-menu-drawer {
	background-color: #1D1F20; /* fallback */

	background-image: -webkit-linear-gradient(145deg, #1D1F20, #404348);
	background-image: -moz-linear-gradient(145deg, #1D1F20, #404348);
	background-image: -ms-linear-gradient(145deg, #1D1F20, #404348);
	background-image: -o-linear-gradient(145deg, #1D1F20, #404348);
	background-image: linear-gradient(145deg, #1D1F20, #404348);
}

.side-menu-head .icon-button.side-menu-close-button {
	background-color: transparent;

	-webkit-border-radius: 50%;
	-moz-border-radius: 50%;
	border-radius: 50%;
}

.side-menu-head .icon-button.side-menu-close-button:hover,
.side-menu-head .icon-button.side-menu-close-button:focus {
	background-color: #000000;
}

.side-menu-head .icon-button.side-menu-close-button .icon {
	fill: #c8c8c8;
}

.side-menu-head .icon-button.side-menu-close-button:hover .icon,
.side-menu-head .icon-button.side-menu-close-button:focus .icon {
	fill: #ffffff;
}

.side-menu-filter-input {
	background-color: #1f1f1f;
	border: none;
}

.side-menu-filter-clear {
	opacity: 0.75;
	cursor: pointer;
}

.side-menu-list-item-namespace {
	background-color: #2a2d2f;
}

.side-menu-list-item {
	background-color: #242627;
}

.side-menu-list-item,
.side-menu-list-item-namespace {
	overflow: hidden;
}

.side-menu-list-item:hover,
.side-menu-list-item-namespace:hover,
.side-menu-list-item.active-package {
	background-color: rgba(0, 0, 0, 0.04);
}

button.side-menu-list-item-namespace-icon {
	-webkit-border-radius: 0;
	-moz-border-radius: 0;
	border-radius: 0;
}

button.side-menu-list-item-namespace-icon:hover {
	background-color: #1f1f1f;
}

.side-menu-list-item a::after,
.side-menu-list-item-namespace a::after {
	background-color: rgba(255, 255, 255, 0.2);
	opacity: 0;
	animation: button-press 1s;
}

@media (prefers-reduced-motion: reduce) {
	/*
	* Disable animations when a user prefers reduced motion.
	*/
	.side-menu-list-item a::after,
	.side-menu-list-item-namespace a::after {
		animation: none;
	}
}

.side-menu-list-wrapper {
	overflow-y: hidden;
}

.side-menu-list {
	overflow-y: scroll;

	/* Firefox */
	scrollbar-width: thin;
	scrollbar-color: #5e5e5e rgba(0, 0, 0, 0.4); /* <scroll_thumb_color> <scroll_track_color> */
}

/* Chrome, Edge, Safari */
.side-menu-list::-webkit-scrollbar {
	width: 4px;
}

.side-menu-list::-webkit-scrollbar-thumb {
	background-color: #5e5e5e;

	-webkit-border-radius: 2px;
	-moz-border-radius: 2px;
	border-radius: 2px;
}

.side-menu-list::-webkit-scrollbar-track {
	background-color: rgba(0, 0, 0, 0.4);
}

/*
* Animations.
*/

@keyframes button-press {
	from {
		opacity: 1;
	}
	to {
		opacity: 0;
	}
}

/*
* Application-specific rules.
*/

.side-menu-drawer {
	position: fixed;
	top: 0;
	bottom: 0;
	left: 0;

	max-width: 100%;

	font-family: "LatoLatinWebLight", "Helvetica Neue", Helvetica, Arial, sans-serif;
	font-size: 16px;

	overflow: hidden;

	/* Slide in: */
	transition: transform 225ms cubic-bezier(0, 0, 0.2, 1);
}

.side-menu-drawer[hidden] {
	display: block;
	visibility: hidden;
	transform: translateX(-100%);

	/* Slide out before hiding the menu: */
	transition: transform 195ms cubic-bezier(0.4, 0, 0.6, 1), visibility 0s 195ms;
}

@media (prefers-reduced-motion: reduce) {
	.side-menu-drawer,
	.side-menu-drawer[hidden] {
		transition: none;
	}
}

.side-menu-drawer ul {
	list-style: none;
}

.side-menu-drawer button {
	border: 0;
	background-color: transparent;
	cursor: pointer;
}

.side-menu-drawer a:hover {
	text-decoration: underline;
}

.side-menu-filter-input {
	font: inherit;
}

.side-menu-filter-clear {
	width: 1.5em;
	height: 1.5em;
	font-size: 1.1435em;
}

.side-menu-list-item,
.side-menu-list-item-namespace {
	position: relative;
	display: flex;
	height: 2.25em;
}

.side-menu-list-item-label {
	cursor: pointer;
}

.side-menu-drawer a:focus-visible,
.side-menu-drawer button:focus-visible,
.side-menu-drawer input:focus-visible {
	outline: 2px solid #00c5ff;
	outline-offset: -2px;
}

.side-menu-error {
	padding: 1em;
	color: #ffffff;
}

.side-menu-open-button {
	position: fixed;
	top: 0;
	left: 0;

	width: 48px;
	height: 48px;

	border: 0;
	background-color: transparent;
	cursor: pointer;
}

.side-menu-open-button .icon {
	width: 24px;
	height: 24px;
	fill: #616161;
}

.invisible {
	visibility: hidden;
}

.disable-select {
	-webkit-user-select: none;
	-moz-user-select: none;
	-ms-user-select: none;
	user-select: none;
}
`;var Li=`/*
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

/*
* Rules for displaying the side menu next to a static report.
*
* ## Notes
*
* -   The side menu itself is styled by the application's \`side_menu.css\`, which is bundled unchanged.
*/

/* The application resets these globally. Here, we only reset the side menu in order to leave reports as they are: */
:where(.side-menu-drawer, .side-menu-open-button),
:where(.side-menu-drawer, .side-menu-open-button) :where(*) {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}

.has-side-menu body {
	padding-left: 48px;
}

.has-side-menu.side-menu-open body {
	padding-left: 0;
}

.side-menu-open-button {
	z-index: 120;
}

@media only screen and (min-width: 34em) { /* 544px */
	.has-side-menu.side-menu-open body {
		padding-left: 350px;
	}
}

/* Move the report along with the side menu: */
.has-side-menu body {
	transition: padding-left 225ms cubic-bezier(0, 0, 0.2, 1);
}

@media (prefers-reduced-motion: reduce) {
	.has-side-menu body {
		transition: none;
	}
}

/*
* Line coverage percentages.
*/

.side-menu-drawer .side-menu-list-item-link {
	display: flex;
	min-width: 0;
}

/* Align percentages with those of namespaces, which are followed by a button (width: 2.25em; font size: 1.1435em): */
.side-menu-list-item .side-menu-list-item-link {
	padding-right: calc(2.25 * 1.1435em);
}

.side-menu-list-item-name {
	flex: 1;
	min-width: 0;

	/* Avoid clipping letters which extend below the line: */
	margin: -0.25em 0;
	padding: 0.25em 0;

	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.side-menu-list-item-coverage {
	padding-left: 0.75em;
	font-size: 0.8125em;
	line-height: 1.23;
	font-variant-numeric: tabular-nums;
	color: #acafb3;
}

/* Only underline package names: */
.side-menu-drawer .side-menu-list-item-link:hover {
	text-decoration: none;
}

.side-menu-list-item-link:hover .side-menu-list-item-name {
	text-decoration: underline;
}

.side-menu-visually-hidden {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip-path: inset(50%);
	white-space: nowrap;
}
`;var xt="latest",Pi="(min-width: 1080px)",xe=new URL("..",document.currentScript.src).pathname,Ai="coverage-side-menu-package-coverage",Oi="coverage-side-menu-state",Gs=/(\.\d)\d+$/,Ii={};function Di(e){try{return JSON.parse(window.sessionStorage.getItem(e))}catch(t){return null}}function Mi(e,t){try{window.sessionStorage.setItem(e,JSON.stringify(t))}catch(r){}}function Ws(){return window.location.pathname.slice(xe.length).replace(/(^|\/)index\.html$/,"$1")}function Vs(e){var t=e.split("/"),r;do t.pop(),r=t.join("/");while(t.length>0&&!(0,Fi.default)(r,xt));return r}function Bs(e){var t=document.createElement("style");t.textContent=e,document.head.appendChild(t)}function $s(e){var t;if(document.body)return e();t=new MutationObserver(r),t.observe(document.documentElement,{childList:!0});function r(){document.body&&(t.disconnect(),e())}}function Ni(e,t){var r,n;return n=Ii[t],n===void 0?e:(r=u(x,{children:[u("span",{className:"side-menu-list-item-name",children:e.props.children})," ",u("span",{className:"side-menu-list-item-coverage",children:[String(n).replace(Gs,"$1")+"%",u("span",{className:"side-menu-visually-hidden",children:" line coverage"})]})]}),W(e,{className:"side-menu-list-item-link"},r))}function js(e){var t=Di(Ai);if(t)return e(null,t);fetch(xe+"panel-prototype/packages.json").then(r).then(n).catch(e);function r(i){if(!i.ok)throw new Error("unexpected error. Unable to load packages.");return i.json()}function n(i){Mi(Ai,i),e(null,i)}}var yt=class extends Si{constructor(r){var n,i;super(r);E(this,"_save",()=>{var r=this.state.expanded,n=document.getElementById("side-menu-list");this.state.filter&&this._cachedState&&(r=this._cachedState.expanded),Mi(Oi,{open:window.matchMedia(Pi).matches?this.props.open:this.props.saved.open,filter:this.state.filter,expanded:Object.keys(r).filter(i),scroll:n?n.scrollTop:0});function i(o){return r[o]}});E(this,"_restoreScroll",()=>{var r=document.getElementById("side-menu-list"),n;r&&this.props.saved.scroll&&(r.scrollTop=this.props.saved.scroll,n=r.querySelector(".active-package"),n&&n.scrollIntoView({block:"nearest"}))});if(n=r.saved,n.expanded)for(i=0;i<n.expanded.length;i++)this.state.expanded[n.expanded[i]]=!0;n.filter&&(this._cachedState=this._snapshot(),this.state.filter=n.filter)}_renderNamespace(r,n,i){var o,a,s;return s=super._renderNamespace(r,n,i),a=s.props.children[0],o=s.props.children[1],a=W(a,null,Ni(a.props.children[0],(0,gt.default)(r.name)),a.props.children[1]),W(s,null,a,o)}_renderPackage(r,n){var i=super._renderPackage(r,n);return W(i,null,Ni(i.props.children,(0,gt.default)(r.name)))}componentDidMount(){super.componentDidMount(),window.addEventListener("pagehide",this._save),this.state.filter?(this._filterMenu(),this.setState({},this._restoreScroll)):this._restoreScroll()}componentWillUnmount(){window.removeEventListener("pagehide",this._save)}},bt=class extends P.Component{constructor(r){super(r);E(this,"_onOpen",()=>{this._onToggle(!0)});E(this,"_onToggle",r=>{qi(r),this.setState({open:r})});E(this,"_onClick",r=>{var n=r.target.closest("a[href]");n&&n.pathname===window.location.pathname&&!r.metaKey&&!r.ctrlKey&&!r.shiftKey&&r.preventDefault()});this.state={open:Ui(r.saved)}}componentDidUpdate(r,n){this.state.open!==n.open&&document.querySelector(this.state.open?".side-menu-close-button":".side-menu-open-button").focus()}render(){return u(x,{children:[u(wr,{hide:this.state.open,onClick:this._onOpen}),u("div",{className:"side-menu-wrapper",onClick:this._onClick,children:u(yt,{open:this.state.open,version:xt,mount:xe,pkg:Vs(Ws()),saved:this.props.saved,onToggle:this._onToggle})})]})}};function Ui(e){return window.matchMedia(Pi).matches&&e.open!==!1}function qi(e){document.documentElement.classList.add("has-side-menu"),document.documentElement.classList.toggle("side-menu-open",e)}function Ks(){var e=Di(Oi)||{};Bs(Li+ki.replace("../common/fonts/lato/latin/",xe+"panel-prototype/fonts/")),qi(Ui(e)),js(t);function t(r,n){var i,o;if(!r){for(i=[],o=0;o<n.length;o++)i.push(n[o][0]),Ii[n[o][0]]=n[o][1];Ti.default[xt]=(0,Ri.default)(i)}$s(a);function a(){var s=document.createElement("div");if(document.body.insertBefore(s,document.body.firstChild),document.documentElement.classList.add("side-menu-ready"),r){s.innerHTML='<div class="side-menu-drawer"><p class="side-menu-error" role="alert">Unable to load packages.</p></div>';return}I(u(bt,{saved:e}),s)}}}Ks();})();
/**
* @license Apache-2.0
*
* Copyright (c) 2021 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license Apache-2.0
*
* Copyright (c) 2019 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/*! Bundled license information:

pkg-data-cache/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2019 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

package-data/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2026 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

has-report/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2026 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

deprefix-pkg-name/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

pkg-tree/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2019 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

namespace-list/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/define_property.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/has_define_property_support.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/builtin.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/is_number.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/zero_pad.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/format_integer.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/is_string.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/format_double.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/space_pad.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-interpolate/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-tokenize/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/base/format-tokenize/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/format/lib/is_string.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/format/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string/format/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/polyfill.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-property/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-nonenumerable-read-only-property/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/define-nonenumerable-read-only-property/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-string/lib/primitive.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/has-symbol-support/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/has-symbol-support/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/has-tostringtag-support/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/has-tostringtag-support/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/native-class/lib/tostring.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/native-class/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/has-own-property/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/has-own-property/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/symbol/ctor/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/symbol/ctor/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/native-class/lib/tostringtag.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/native-class/lib/polyfill.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/native-class/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-string/lib/valueof.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-string/lib/try2valueof.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-string/lib/object.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-string/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-string/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/regexp/regexp/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/regexp/regexp/lib/regexp.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/regexp/regexp/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-regexp-string/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert/is-regexp-string/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/regexp-from-string/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils/regexp-from-string/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

filter-pkg-tree/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
*/
