(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.jH(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.w(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.eG(b)
return new s(c,this)}:function(){if(s===null)s=A.eG(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.eG(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
eM(a,b,c,d){return{i:a,p:b,e:c,x:d}},
eJ(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.eK==null){A.js()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.f(A.fh("Return interceptor for "+A.d(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.dS
if(o==null)o=$.dS=A.e5(n)
p=q[o]}if(p!=null)return p
p=A.jy(a)
if(p!=null)return p
if(typeof a=="function")return B.A
s=Object.getPrototypeOf(a)
if(s==null)return B.n
if(s===Object.prototype)return B.n
if(typeof q=="function"){o=$.dS
if(o==null)o=$.dS=A.e5(n)
Object.defineProperty(q,o,{value:B.k,enumerable:false,writable:true,configurable:true})
return B.k}return B.k},
hH(a,b){if(a>4294967295)throw A.f(A.ac(a,0,4294967295,"length",null))
return J.hJ(new Array(a),b)},
hI(a,b){return A.w(new Array(a),b.h("t<0>"))},
hJ(a,b){var s=A.w(a,b.h("t<0>"))
s.$flags=1
return s},
eZ(a,b){var s=t.U
return J.hh(s.a(a),s.a(b))},
f_(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
hK(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.f_(r))break;++b}return b},
hL(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.k(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.f_(q))break}return b},
aA(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.b3.prototype
return J.c7.prototype}if(typeof a=="string")return J.a9.prototype
if(a==null)return J.b4.prototype
if(typeof a=="boolean")return J.c6.prototype
if(Array.isArray(a))return J.t.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aa.prototype
if(typeof a=="symbol")return J.b7.prototype
if(typeof a=="bigint")return J.b5.prototype
return a}if(a instanceof A.j)return a
return J.eJ(a)},
eI(a){if(typeof a=="string")return J.a9.prototype
if(a==null)return a
if(Array.isArray(a))return J.t.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aa.prototype
if(typeof a=="symbol")return J.b7.prototype
if(typeof a=="bigint")return J.b5.prototype
return a}if(a instanceof A.j)return a
return J.eJ(a)},
fQ(a){if(a==null)return a
if(Array.isArray(a))return J.t.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aa.prototype
if(typeof a=="symbol")return J.b7.prototype
if(typeof a=="bigint")return J.b5.prototype
return a}if(a instanceof A.j)return a
return J.eJ(a)},
jo(a){if(typeof a=="number")return J.aE.prototype
if(typeof a=="string")return J.a9.prototype
if(a==null)return a
if(!(a instanceof A.j))return J.ar.prototype
return a},
fR(a){if(typeof a=="string")return J.a9.prototype
if(a==null)return a
if(!(a instanceof A.j))return J.ar.prototype
return a},
a0(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aA(a).C(a,b)},
eR(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.jv(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.eI(a).j(a,b)},
he(a,b){return J.fQ(a).q(a,b)},
hf(a,b){return J.fR(a).al(a,b)},
hg(a,b,c){return J.fR(a).Z(a,b,c)},
hh(a,b){return J.jo(a).F(a,b)},
n(a){return J.aA(a).gu(a)},
eg(a){return J.fQ(a).gt(a)},
eh(a){return J.eI(a).gm(a)},
hi(a){return J.aA(a).gv(a)},
ah(a){return J.aA(a).i(a)},
c4:function c4(){},
c6:function c6(){},
b4:function b4(){},
b6:function b6(){},
ab:function ab(){},
cj:function cj(){},
ar:function ar(){},
aa:function aa(){},
b5:function b5(){},
b7:function b7(){},
t:function t(a){this.$ti=a},
c5:function c5(){},
cN:function cN(a){this.$ti=a},
aY:function aY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aE:function aE(){},
b3:function b3(){},
c7:function c7(){},
a9:function a9(){}},A={ek:function ek(){},
hm(a,b,c){if(t.O.b(a))return new A.bv(a,b.h("@<0>").p(c).h("bv<1,2>"))
return new A.aj(a,b.h("@<0>").p(c).h("aj<1,2>"))},
hM(a){return new A.b9("Field '"+a+"' has not been initialized.")},
r(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
bq(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
eF(a,b,c){return a},
eL(a){var s,r
for(s=$.O.length,r=0;r<s;++r)if(a===$.O[r])return!0
return!1},
f4(a,b,c,d){if(t.O.b(a))return new A.b0(a,b,c.h("@<0>").p(d).h("b0<1,2>"))
return new A.ap(a,b,c.h("@<0>").p(d).h("ap<1,2>"))},
eY(){return new A.bo("No element")},
aK:function aK(){},
aZ:function aZ(a,b){this.a=a
this.$ti=b},
aj:function aj(a,b){this.a=a
this.$ti=b},
bv:function bv(a,b){this.a=a
this.$ti=b},
ak:function ak(a,b){this.a=a
this.$ti=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
b9:function b9(a){this.a=a},
cW:function cW(){},
i:function i(){},
bd:function bd(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ap:function ap(a,b,c){this.a=a
this.b=b
this.$ti=c},
b0:function b0(a,b,c){this.a=a
this.b=b
this.$ti=c},
be:function be(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bs:function bs(a,b){this.a=a
this.$ti=b},
bt:function bt(a,b){this.a=a
this.$ti=b},
J:function J(){},
h0(a){var s=A.h_(a)
if(s!=null)return s
return"minified:"+a},
jv(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.p.b(a)},
d(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ah(a)
return s},
bk(a){var s,r=$.f5
if(r==null)r=$.f5=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
f9(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.k(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
hV(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.e.b9(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
ck(a){var s,r,q,p
if(a instanceof A.j)return A.N(A.bT(a),null)
s=J.aA(a)
if(s===B.z||s===B.B||t.B.b(a)){r=B.l(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.N(A.bT(a),null)},
fa(a){var s,r,q
if(a==null||typeof a=="number"||A.eB(a))return J.ah(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.a8)return a.i(0)
if(a instanceof A.Z)return a.b0(!0)
s=$.hd()
for(r=0;r<1;++r){q=s[r].bS(a)
if(q!=null)return q}return"Instance of '"+A.ck(a)+"'"},
hW(a,b,c,d,e,f,g,h,i){var s,r,q,p=b-1
if(0<=a&&a<100){a+=400
p-=4800}s=B.c.aB(h,1000)
g+=B.c.aY(h-s,1000)
r=i?Date.UTC(a,p,c,d,e,f,g):new Date(a,p,c,d,e,f,g).valueOf()
q=!0
if(!isNaN(r))if(!(r<-864e13))if(!(r>864e13))q=r===864e13&&s!==0
if(q)return null
return r},
L(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
f8(a){return a.c?A.L(a).getUTCFullYear()+0:A.L(a).getFullYear()+0},
f7(a){return a.c?A.L(a).getUTCMonth()+1:A.L(a).getMonth()+1},
f6(a){return a.c?A.L(a).getUTCDate()+0:A.L(a).getDate()+0},
hR(a){return a.c?A.L(a).getUTCHours()+0:A.L(a).getHours()+0},
hT(a){return a.c?A.L(a).getUTCMinutes()+0:A.L(a).getMinutes()+0},
hU(a){return a.c?A.L(a).getUTCSeconds()+0:A.L(a).getSeconds()+0},
hS(a){return a.c?A.L(a).getUTCMilliseconds()+0:A.L(a).getMilliseconds()+0},
hQ(a){var s=a.$thrownJsError
if(s==null)return null
return A.aT(s)},
fb(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.C(a,s)
a.$thrownJsError=s
s.stack=b.i(0)}},
fT(a){throw A.f(A.fK(a))},
k(a,b){if(a==null)J.eh(a)
throw A.f(A.fO(a,b))},
fO(a,b){var s,r="index"
if(!A.eD(b))return new A.X(!0,b,r,null)
s=J.eh(a)
if(b<0||b>=s)return A.hC(b,s,a,r)
return A.hX(b,r)},
fK(a){return new A.X(!0,a,null,null)},
f(a){return A.C(a,new Error())},
C(a,b){var s
if(a==null)a=new A.a3()
b.dartException=a
s=A.jI
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
jI(){return J.ah(this.dartException)},
eP(a,b){throw A.C(a,b==null?new Error():b)},
ee(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.eP(A.iE(a,b,c),s)},
iE(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.br("'"+s+"': Cannot "+o+" "+l+k+n)},
a7(a){throw A.f(A.a1(a))},
a4(a){var s,r,q,p,o,n
a=A.fX(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.w([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.dy(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
dz(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
fg(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
el(a,b){var s=b==null,r=s?null:b.method
return new A.c8(a,r,s?null:b.receiver)},
aV(a){var s
if(a==null)return new A.cT(a)
if(a instanceof A.b1){s=a.a
return A.ag(a,s==null?A.bP(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.ag(a,a.dartException)
return A.jd(a)},
ag(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
jd(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.c.by(r,16)&8191)===10)switch(q){case 438:return A.ag(a,A.el(A.d(s)+" (Error "+q+")",null))
case 445:case 5007:A.d(s)
return A.ag(a,new A.bj())}}if(a instanceof TypeError){p=$.h3()
o=$.h4()
n=$.h5()
m=$.h6()
l=$.h9()
k=$.ha()
j=$.h8()
$.h7()
i=$.hc()
h=$.hb()
g=p.D(s)
if(g!=null)return A.ag(a,A.el(A.G(s),g))
else{g=o.D(s)
if(g!=null){g.method="call"
return A.ag(a,A.el(A.G(s),g))}else if(n.D(s)!=null||m.D(s)!=null||l.D(s)!=null||k.D(s)!=null||j.D(s)!=null||m.D(s)!=null||i.D(s)!=null||h.D(s)!=null){A.G(s)
return A.ag(a,new A.bj())}}return A.ag(a,new A.cq(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.bn()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.ag(a,new A.X(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.bn()
return a},
aT(a){var s
if(a instanceof A.b1)return a.b
if(a==null)return new A.bJ(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.bJ(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
cG(a){if(a==null)return J.n(a)
if(typeof a=="object")return A.bk(a)
return J.n(a)},
ji(a){if(typeof a=="number")return B.b.gu(a)
if(a instanceof A.cD)return A.bk(a)
if(a instanceof A.Z)return a.gu(a)
return A.cG(a)},
jm(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.B(0,a[s],a[r])}return b},
jn(a,b){var s,r=a.length
for(s=0;s<r;++s)b.q(0,a[s])
return b},
iP(a,b,c,d,e,f){t.Z.a(a)
switch(A.af(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.dH("Unsupported number of arguments for wrapped closure"))},
aR(a,b){var s=a.$identity
if(!!s)return s
s=A.jj(a,b)
a.$identity=s
return s},
jj(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.iP)},
hs(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.cm().constructor.prototype):Object.create(new A.aC(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.eW(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.ho(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.eW(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
ho(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.hk)}throw A.f("Error in functionType of tearoff")},
hp(a,b,c,d){var s=A.eV
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
eW(a,b,c,d){if(c)return A.hr(a,b,d)
return A.hp(b.length,d,a,b)},
hq(a,b,c,d){var s=A.eV,r=A.hl
switch(b?-1:a){case 0:throw A.f(new A.cl("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
hr(a,b,c){var s,r
if($.eT==null)$.eT=A.eS("interceptor")
if($.eU==null)$.eU=A.eS("receiver")
s=b.length
r=A.hq(s,c,a,b)
return r},
eG(a){return A.hs(a)},
hk(a,b){return A.bO(v.typeUniverse,A.bT(a.a),b)},
eV(a){return a.a},
hl(a){return a.b},
eS(a){var s,r,q,p=new A.aC("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.f(A.aX("Field name "+a+" not found.",null))},
e5(a){return v.getIsolateTag(a)},
jy(a){var s,r,q,p,o,n=A.G($.fS.$1(a)),m=$.e2[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e9[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.cE($.fJ.$2(a,n))
if(q!=null){m=$.e2[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.e9[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.eb(s)
$.e2[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.e9[n]=s
return s}if(p==="-"){o=A.eb(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.fU(a,s)
if(p==="*")throw A.f(A.fh(n))
if(v.leafTags[n]===true){o=A.eb(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.fU(a,s)},
fU(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.eM(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
eb(a){return J.eM(a,!1,null,!!a.$iK)},
jA(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.eb(s)
else return J.eM(s,c,null,null)},
js(){if(!0===$.eK)return
$.eK=!0
A.jt()},
jt(){var s,r,q,p,o,n,m,l
$.e2=Object.create(null)
$.e9=Object.create(null)
A.jr()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.fW.$1(o)
if(n!=null){m=A.jA(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
jr(){var s,r,q,p,o,n,m=B.r()
m=A.aQ(B.t,A.aQ(B.u,A.aQ(B.m,A.aQ(B.m,A.aQ(B.v,A.aQ(B.w,A.aQ(B.x(B.l),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.fS=new A.e6(p)
$.fJ=new A.e7(o)
$.fW=new A.e8(n)},
aQ(a,b){return a(b)||b},
jk(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
f0(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.f(A.c2("Illegal RegExp pattern ("+String(o)+")",a))},
jC(a,b,c){var s=a.indexOf(b,c)
return s>=0},
eH(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jF(a,b,c,d){var s=b.aN(a,d)
if(s==null)return a
return A.eO(a,s.b.index,s.gR(),c)},
fX(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
m(a,b,c){var s
if(typeof b=="string")return A.jE(a,b,c)
if(b instanceof A.aF){s=b.gaR()
s.lastIndex=0
return a.replace(s,A.eH(c))}return A.jD(a,b,c)},
jD(a,b,c){var s,r,q,p
for(s=J.hf(b,a),s=s.gt(s),r=0,q="";s.k();){p=s.gl()
q=q+a.substring(r,p.ga2())+c
r=p.gR()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
jE(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.fX(b),"g"),A.eH(c))},
jG(a,b,c,d){var s,r,q,p,o,n
if(typeof b=="string"){s=a.indexOf(b,d)
if(s<0)return a
return A.eO(a,s,s+b.length,c)}if(b instanceof A.aF)return d===0?a.replace(b.b,A.eH(c)):A.jF(a,b,c,d)
r=J.hg(b,a,d)
q=r.gt(r)
if(!q.k())return a
p=q.gl()
r=p.ga2()
o=p.gR()
n=A.fc(r,o,a.length)
return A.eO(a,r,n,c)},
eO(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
a5:function a5(a,b){this.a=a
this.b=b},
bH:function bH(a,b,c){this.a=a
this.b=b
this.c=c},
aD:function aD(){},
b_:function b_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bA:function bA(a,b){this.a=a
this.$ti=b},
bB:function bB(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b2:function b2(a,b){this.a=a
this.$ti=b},
bm:function bm(){},
dy:function dy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bj:function bj(){},
c8:function c8(a,b,c){this.a=a
this.b=b
this.c=c},
cq:function cq(a){this.a=a},
cT:function cT(a){this.a=a},
b1:function b1(a,b){this.a=a
this.b=b},
bJ:function bJ(a){this.a=a
this.b=null},
a8:function a8(){},
bY:function bY(){},
bZ:function bZ(){},
co:function co(){},
cm:function cm(){},
aC:function aC(a,b){this.a=a
this.b=b},
cl:function cl(a){this.a=a},
an:function an(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cO:function cO(a,b){this.a=a
this.b=b
this.c=null},
ao:function ao(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ba:function ba(a,b){this.a=a
this.$ti=b},
bb:function bb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
b8:function b8(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e6:function e6(a){this.a=a},
e7:function e7(a){this.a=a},
e8:function e8(a){this.a=a},
Z:function Z(){},
aM:function aM(){},
aN:function aN(){},
aF:function aF(a,b){var _=this
_.a=a
_.b=b
_.e=_.c=null},
bC:function bC(a){this.b=a},
cr:function cr(a,b,c){this.a=a
this.b=b
this.c=c},
cs:function cs(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cn:function cn(a,b){this.a=a
this.c=b},
cA:function cA(a,b,c){this.a=a
this.b=b
this.c=c},
cB:function cB(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
aH:function aH(){},
bh:function bh(){},
c9:function c9(){},
aI:function aI(){},
bf:function bf(){},
bg:function bg(){},
ca:function ca(){},
cb:function cb(){},
cc:function cc(){},
cd:function cd(){},
ce:function ce(){},
cf:function cf(){},
cg:function cg(){},
bi:function bi(){},
ch:function ch(){},
bD:function bD(){},
bE:function bE(){},
bF:function bF(){},
bG:function bG(){},
eq(a,b){var s=b.c
return s==null?b.c=A.bM(a,"am",[b.x]):s},
fd(a){var s=a.w
if(s===6||s===7)return A.fd(a.x)
return s===11||s===12},
hZ(a){return a.as},
aS(a){return A.dW(v.typeUniverse,a,!1)},
ay(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.ay(a1,s,a3,a4)
if(r===s)return a2
return A.fq(a1,r,!0)
case 7:s=a2.x
r=A.ay(a1,s,a3,a4)
if(r===s)return a2
return A.fp(a1,r,!0)
case 8:q=a2.y
p=A.aP(a1,q,a3,a4)
if(p===q)return a2
return A.bM(a1,a2.x,p)
case 9:o=a2.x
n=A.ay(a1,o,a3,a4)
m=a2.y
l=A.aP(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.ew(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.aP(a1,j,a3,a4)
if(i===j)return a2
return A.fr(a1,k,i)
case 11:h=a2.x
g=A.ay(a1,h,a3,a4)
f=a2.y
e=A.ja(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.fo(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.aP(a1,d,a3,a4)
o=a2.x
n=A.ay(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.ex(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.f(A.bV("Attempted to substitute unexpected RTI kind "+a0))}},
aP(a,b,c,d){var s,r,q,p,o=b.length,n=A.dX(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.ay(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
jb(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.dX(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.ay(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
ja(a,b,c,d){var s,r=b.a,q=A.aP(a,r,c,d),p=b.b,o=A.aP(a,p,c,d),n=b.c,m=A.jb(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.cx()
s.a=q
s.b=o
s.c=m
return s},
w(a,b){a[v.arrayRti]=b
return a},
fM(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.jq(s)
return a.$S()}return null},
ju(a,b){var s
if(A.fd(b))if(a instanceof A.a8){s=A.fM(a)
if(s!=null)return s}return A.bT(a)},
bT(a){if(a instanceof A.j)return A.x(a)
if(Array.isArray(a))return A.aw(a)
return A.eA(J.aA(a))},
aw(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
x(a){var s=a.$ti
return s!=null?s:A.eA(a)},
eA(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.iL(a,s)},
iL(a,b){var s=a instanceof A.a8?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.is(v.typeUniverse,s.name)
b.$ccache=r
return r},
jq(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.dW(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
jp(a){return A.az(A.x(a))},
eE(a){var s
if(a instanceof A.Z)return A.jl(a.$r,a.ae())
s=a instanceof A.a8?A.fM(a):null
if(s!=null)return s
if(t.R.b(a))return J.hi(a).a
if(Array.isArray(a))return A.aw(a)
return A.bT(a)},
az(a){var s=a.r
return s==null?a.r=new A.cD(a):s},
jl(a,b){var s,r,q=b,p=q.length
if(p===0)return t.h
if(0>=p)return A.k(q,0)
s=A.bO(v.typeUniverse,A.eE(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.k(q,r)
s=A.ft(v.typeUniverse,s,A.eE(q[r]))}return A.bO(v.typeUniverse,s,a)},
W(a){return A.az(A.dW(v.typeUniverse,a,!1))},
iK(a){var s=this
s.b=A.j8(s)
return s.b(a)},
j8(a){var s,r,q,p,o
if(a===t.K)return A.iV
if(A.aB(a))return A.iZ
s=a.w
if(s===6)return A.iI
if(s===1)return A.fE
if(s===7)return A.iQ
r=A.j7(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.aB)){a.f="$i"+q
if(q==="p")return A.iT
if(a===t.m)return A.iS
return A.iY}}else if(s===10){p=A.jk(a.x,a.y)
o=p==null?A.fE:p
return o==null?A.bP(o):o}return A.iG},
j7(a){if(a.w===8){if(a===t.S)return A.eD
if(a===t.i||a===t.o)return A.iU
if(a===t.N)return A.iX
if(a===t.y)return A.eB}return null},
iJ(a){var s=this,r=A.iF
if(A.aB(s))r=A.ix
else if(s===t.K)r=A.bP
else if(A.aU(s)){r=A.iH
if(s===t.a3)r=A.iw
else if(s===t.aD)r=A.cE
else if(s===t.u)r=A.iu
else if(s===t.ae)r=A.fx
else if(s===t.I)r=A.iv
else if(s===t.aQ)r=A.o}else if(s===t.S)r=A.af
else if(s===t.N)r=A.G
else if(s===t.y)r=A.ey
else if(s===t.o)r=A.fw
else if(s===t.i)r=A.ez
else if(s===t.m)r=A.b
s.a=r
return s.a(a)},
iG(a){var s=this
if(a==null)return A.aU(s)
return A.jw(v.typeUniverse,A.ju(a,s),s)},
iI(a){if(a==null)return!0
return this.x.b(a)},
iY(a){var s,r=this
if(a==null)return A.aU(r)
s=r.f
if(a instanceof A.j)return!!a[s]
return!!J.aA(a)[s]},
iT(a){var s,r=this
if(a==null)return A.aU(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.j)return!!a[s]
return!!J.aA(a)[s]},
iS(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.j)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
fD(a){if(typeof a=="object"){if(a instanceof A.j)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
iF(a){var s=this
if(a==null){if(A.aU(s))return a}else if(s.b(a))return a
throw A.C(A.fz(a,s),new Error())},
iH(a){var s=this
if(a==null||s.b(a))return a
throw A.C(A.fz(a,s),new Error())},
fz(a,b){return new A.bK("TypeError: "+A.fi(a,A.N(b,null)))},
fi(a,b){return A.cM(a)+": type '"+A.N(A.eE(a),null)+"' is not a subtype of type '"+b+"'"},
R(a,b){return new A.bK("TypeError: "+A.fi(a,b))},
iQ(a){var s=this
return s.x.b(a)||A.eq(v.typeUniverse,s).b(a)},
iV(a){return a!=null},
bP(a){if(a!=null)return a
throw A.C(A.R(a,"Object"),new Error())},
iZ(a){return!0},
ix(a){return a},
fE(a){return!1},
eB(a){return!0===a||!1===a},
ey(a){if(!0===a)return!0
if(!1===a)return!1
throw A.C(A.R(a,"bool"),new Error())},
iu(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.C(A.R(a,"bool?"),new Error())},
ez(a){if(typeof a=="number")return a
throw A.C(A.R(a,"double"),new Error())},
iv(a){if(typeof a=="number")return a
if(a==null)return a
throw A.C(A.R(a,"double?"),new Error())},
eD(a){return typeof a=="number"&&Math.floor(a)===a},
af(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.C(A.R(a,"int"),new Error())},
iw(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.C(A.R(a,"int?"),new Error())},
iU(a){return typeof a=="number"},
fw(a){if(typeof a=="number")return a
throw A.C(A.R(a,"num"),new Error())},
fx(a){if(typeof a=="number")return a
if(a==null)return a
throw A.C(A.R(a,"num?"),new Error())},
iX(a){return typeof a=="string"},
G(a){if(typeof a=="string")return a
throw A.C(A.R(a,"String"),new Error())},
cE(a){if(typeof a=="string")return a
if(a==null)return a
throw A.C(A.R(a,"String?"),new Error())},
b(a){if(A.fD(a))return a
throw A.C(A.R(a,"JSObject"),new Error())},
o(a){if(a==null)return a
if(A.fD(a))return a
throw A.C(A.R(a,"JSObject?"),new Error())},
fG(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.N(a[q],b)
return s},
j2(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.fG(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.N(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
fA(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.w([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.q(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.k(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.N(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.N(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.N(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.N(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.N(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
N(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.N(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.N(a.x,b)+">"
if(l===8){p=A.jc(a.x)
o=a.y
return o.length>0?p+("<"+A.fG(o,b)+">"):p}if(l===10)return A.j2(a,b)
if(l===11)return A.fA(a,b,null)
if(l===12)return A.fA(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.k(b,n)
return b[n]}return"?"},
jc(a){var s=A.h_(a)
if(s!=null)return s
return"minified:"+a},
it(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
is(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.dW(a,b,!1)
else if(typeof m=="number"){s=m
r=A.bN(a,5,"#")
q=A.dX(s)
for(p=0;p<s;++p)q[p]=r
o=A.bM(a,b,q)
n[b]=o
return o}else return m},
ir(a,b){return A.fu(a.tR,b)},
iq(a,b){return A.fu(a.eT,b)},
dW(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.fs(a,null,b,!1)
r.set(b,s)
return s},
bO(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.fs(a,b,c,!0)
q.set(c,r)
return r},
ft(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.ew(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
fs(a,b,c,d){return A.ih(A.ia(a,b,c,d))},
ae(a,b){b.a=A.iJ
b.b=A.iK
return b},
bN(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.V(null,null)
s.w=b
s.as=c
r=A.ae(a,s)
a.eC.set(c,r)
return r},
fq(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.io(a,b,r,c)
a.eC.set(r,s)
return s},
io(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.aB(b))if(!(b===t.P||b===t.T))if(s!==6)r=s===7&&A.aU(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.V(null,null)
q.w=6
q.x=b
q.as=c
return A.ae(a,q)},
fp(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.il(a,b,r,c)
a.eC.set(r,s)
return s},
il(a,b,c,d){var s,r
if(d){s=b.w
if(A.aB(b)||b===t.K)return b
else if(s===1)return A.bM(a,"am",[b])
else if(b===t.P||b===t.T)return t.bc}r=new A.V(null,null)
r.w=7
r.x=b
r.as=c
return A.ae(a,r)},
ip(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.V(null,null)
s.w=13
s.x=b
s.as=q
r=A.ae(a,s)
a.eC.set(q,r)
return r},
bL(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
ik(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
bM(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.bL(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.V(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ae(a,r)
a.eC.set(p,q)
return q},
ew(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.bL(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.V(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ae(a,o)
a.eC.set(q,n)
return n},
fr(a,b,c){var s,r,q="+"+(b+"("+A.bL(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.V(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ae(a,s)
a.eC.set(q,r)
return r},
fo(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.bL(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.bL(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.ik(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.V(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ae(a,p)
a.eC.set(r,o)
return o},
ex(a,b,c,d){var s,r=b.as+("<"+A.bL(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.im(a,b,c,r,d)
a.eC.set(r,s)
return s},
im(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.dX(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.ay(a,b,r,0)
m=A.aP(a,c,r,0)
return A.ex(a,n,m,c!==m)}}l=new A.V(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ae(a,l)},
ia(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ih(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.ic(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.fm(a,r,l,k,!1)
else if(q===46)r=A.fm(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.av(a.u,a.e,k.pop()))
break
case 94:k.push(A.ip(a.u,k.pop()))
break
case 35:k.push(A.bN(a.u,5,"#"))
break
case 64:k.push(A.bN(a.u,2,"@"))
break
case 126:k.push(A.bN(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ie(a,k)
break
case 38:A.id(a,k)
break
case 63:p=a.u
k.push(A.fq(p,A.av(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.fp(p,A.av(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.ib(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.fn(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.ii(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.av(a.u,a.e,m)},
ic(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
fm(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.it(s,o.x)[p]
if(n==null)A.eP('No "'+p+'" in "'+A.hZ(o)+'"')
d.push(A.bO(s,o,n))}else d.push(p)
return m},
ie(a,b){var s,r=a.u,q=A.fl(a,b),p=b.pop()
if(typeof p=="string")b.push(A.bM(r,p,q))
else{s=A.av(r,a.e,p)
switch(s.w){case 11:b.push(A.ex(r,s,q,a.n))
break
default:b.push(A.ew(r,s,q))
break}}},
ib(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.fl(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.av(p,a.e,o)
q=new A.cx()
q.a=s
q.b=n
q.c=m
b.push(A.fo(p,r,q))
return
case-4:b.push(A.fr(p,b.pop(),s))
return
default:throw A.f(A.bV("Unexpected state under `()`: "+A.d(o)))}},
id(a,b){var s=b.pop()
if(0===s){b.push(A.bN(a.u,1,"0&"))
return}if(1===s){b.push(A.bN(a.u,4,"1&"))
return}throw A.f(A.bV("Unexpected extended operation "+A.d(s)))},
fl(a,b){var s=b.splice(a.p)
A.fn(a.u,a.e,s)
a.p=b.pop()
return s},
av(a,b,c){if(typeof c=="string")return A.bM(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.ig(a,b,c)}else return c},
fn(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.av(a,b,c[s])},
ii(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.av(a,b,c[s])},
ig(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.f(A.bV("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.f(A.bV("Bad index "+c+" for "+b.i(0)))},
jw(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.B(a,b,null,c,null)
r.set(c,s)}return s},
B(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.aB(d))return!0
s=b.w
if(s===4)return!0
if(A.aB(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.B(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.T){if(q===7)return A.B(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.B(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.B(a,b.x,c,d,e))return!1
return A.B(a,A.eq(a,b),c,d,e)}if(s===6)return A.B(a,p,c,d,e)&&A.B(a,b.x,c,d,e)
if(q===7){if(A.B(a,b,c,d.x,e))return!0
return A.B(a,b,c,A.eq(a,d),e)}if(q===6)return A.B(a,b,c,p,e)||A.B(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.W)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.B(a,j,c,i,e)||!A.B(a,i,e,j,c))return!1}return A.fC(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.fC(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.iR(a,b,c,d,e)}if(o&&q===10)return A.iW(a,b,c,d,e)
return!1},
fC(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.B(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.B(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.B(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.B(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.B(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
iR(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.bO(a,b,r[o])
return A.fv(a,p,null,c,d.y,e)}return A.fv(a,b.y,null,c,d.y,e)},
fv(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.B(a,b[s],d,e[s],f))return!1
return!0},
iW(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.B(a,r[s],c,q[s],e))return!1
return!0},
aU(a){var s=a.w,r=!0
if(!(a===t.P||a===t.T))if(!A.aB(a))if(s!==6)r=s===7&&A.aU(a.x)
return r},
aB(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
fu(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
dX(a){return a>0?new Array(a):v.typeUniverse.sEA},
V:function V(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
cx:function cx(){this.c=this.b=this.a=null},
cD:function cD(a){this.a=a},
cw:function cw(){},
bK:function bK(a){this.a=a},
i6(){var s,r,q
if(self.scheduleImmediate!=null)return A.jf()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.aR(new A.dD(s),1)).observe(r,{childList:true})
return new A.dC(s,r,q)}else if(self.setImmediate!=null)return A.jg()
return A.jh()},
i7(a){self.scheduleImmediate(A.aR(new A.dE(t.M.a(a)),0))},
i8(a){self.setImmediate(A.aR(new A.dF(t.M.a(a)),0))},
i9(a){t.M.a(a)
A.ij(0,a)},
ij(a,b){var s=new A.dU()
s.bf(a,b)
return s},
j0(a){return new A.ct(new A.F($.y,a.h("F<0>")),a.h("ct<0>"))},
iA(a,b){a.$2(0,null)
b.b=!0
return b.a},
fy(a,b){A.iB(a,b)},
iz(a,b){b.am(a)},
iy(a,b){b.an(A.aV(a),A.aT(a))},
iB(a,b){var s,r,q=new A.dY(b),p=new A.dZ(b)
if(a instanceof A.F)a.aZ(q,p,t.z)
else{s=t.z
if(a instanceof A.F)a.b8(q,p,s)
else{r=new A.F($.y,t._)
r.a=8
r.c=a
r.aZ(q,p,s)}}},
je(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.y
return r.aT(r,t.aS.a(new A.e0(s)),t.H,t.S,t.z)},
cH(a){var s
if(t.C.b(a)){s=a.gO()
if(s!=null)return s}return B.h},
iM(a,b){var s=$.y
if(s===B.f)return null
s.bo(s,a,b)
return null},
iN(a,b){if($.y!==B.f)A.iM(a,b)
if(b==null)if(t.C.b(a)){b=a.gO()
if(b==null){A.fb(a,B.h)
b=B.h}}else b=B.h
else if(t.C.b(a))A.fb(a,b)
return new A.Q(a,b)},
es(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.i0()
b.a5(new A.Q(new A.X(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.aS(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.W()
b.T(n.a)
A.aL(b,p)
return}b.a^=2
o=b.b
o.P(o,new A.dL(n,b))},
aL(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.t,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aP(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.aL(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.y
if(h!==i)$.y=i
else h=null
d=d.c
if((d&15)===8)new A.dP(q,e,n).$0()
else if(o){if((d&1)!==0)new A.dO(q,j).$0()}else if((d&2)!==0)new A.dN(e,q).$0()
if(h!=null)$.y=h
d=q.c
if(d instanceof A.F){p=q.a.$ti
p=p.h("am<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.X(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.es(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.X(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
j3(a,b){var s=t.Q
if(s.b(a))return b.aT(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.aU(b,s.a(a),t.z,t.K)
throw A.f(A.ei(a,"onError",u.c))},
j1(){var s,r
for(s=$.aO;s!=null;s=$.aO){$.bR=null
r=s.b
$.aO=r
if(r==null)$.bQ=null
s.a.$0()}},
j9(){$.eC=!0
try{A.j1()}finally{$.bR=null
$.eC=!1
if($.aO!=null)$.eQ().$1(A.fL())}},
fH(a){var s=new A.cu(a),r=$.bQ
if(r==null){$.aO=$.bQ=s
if(!$.eC)$.eQ().$1(A.fL())}else $.bQ=r.b=s},
j6(a){var s,r,q,p=$.aO
if(p==null){A.fH(a)
$.bR=$.bQ
return}s=new A.cu(a)
r=$.bR
if(r==null){s.b=p
$.aO=$.bR=s}else{q=r.b
s.b=q
$.bR=r.b=s
if(q==null)$.bQ=s}},
jQ(a,b){A.eF(a,"stream",t.K)
return new A.cz(b.h("cz<0>"))},
j4(a,b){A.j6(new A.e_(a,b))},
j5(a,b){if(B.f!==a)b=a.bC(b,t.H)
A.fH(b)},
dD:function dD(a){this.a=a},
dC:function dC(a,b,c){this.a=a
this.b=b
this.c=c},
dE:function dE(a){this.a=a},
dF:function dF(a){this.a=a},
dU:function dU(){},
dV:function dV(a,b){this.a=a
this.b=b},
ct:function ct(a,b){this.a=a
this.b=!1
this.$ti=b},
dY:function dY(a){this.a=a},
dZ:function dZ(a){this.a=a},
e0:function e0(a){this.a=a},
Q:function Q(a,b){this.a=a
this.b=b},
cv:function cv(){},
bu:function bu(a,b){this.a=a
this.$ti=b},
as:function as(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
F:function F(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
dI:function dI(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=b},
dL:function dL(a,b){this.a=a
this.b=b},
dK:function dK(a,b){this.a=a
this.b=b},
dJ:function dJ(a,b){this.a=a
this.b=b},
dP:function dP(a,b,c){this.a=a
this.b=b
this.c=c},
dQ:function dQ(a,b){this.a=a
this.b=b},
dR:function dR(a){this.a=a},
dO:function dO(a,b){this.a=a
this.b=b},
dN:function dN(a,b){this.a=a
this.b=b},
cu:function cu(a){this.a=a
this.b=null},
cz:function cz(a){this.$ti=a},
dA:function dA(){},
dB:function dB(a,b,c){this.a=a
this.b=b
this.c=c},
e_:function e_(a,b){this.a=a
this.b=b},
fj(a,b){var s=a[b]
return s===a?null:s},
eu(a,b,c){if(c==null)a[b]=a
else a[b]=c},
et(){var s=Object.create(null)
A.eu(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
em(a,b){return new A.an(a.h("@<0>").p(b).h("an<1,2>"))},
hN(a){return new A.at(a.h("at<0>"))},
en(a,b){return b.h("f1<0>").a(A.jn(a,new A.at(b.h("at<0>"))))},
ev(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
fk(a,b,c){var s=new A.au(a,b,c.h("au<0>"))
s.c=a.e
return s},
ep(a){var s,r
if(A.eL(a))return"{...}"
s=new A.bp("")
try{r={}
B.a.q($.O,a)
s.a+="{"
r.a=!0
a.G(0,new A.cR(r,s))
s.a+="}"}finally{if(0>=$.O.length)return A.k($.O,-1)
$.O.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bw:function bw(){},
bz:function bz(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
bx:function bx(a,b){this.a=a
this.$ti=b},
by:function by(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
at:function at(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cy:function cy(a){this.a=a
this.b=null},
au:function au(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
v:function v(){},
A:function A(){},
cR:function cR(a,b){this.a=a
this.b=b},
aJ:function aJ(){},
bI:function bI(){},
cF(a){var s=A.f9(a,null)
if(s!=null)return s
throw A.f(A.c2(a,null))},
fP(a){var s=A.hV(a)
if(s!=null)return s
throw A.f(A.c2("Invalid double",a))},
hy(a,b){a=A.C(a,new Error())
if(a==null)a=A.bP(a)
a.stack=b.i(0)
throw a},
f2(a,b,c,d){var s,r=c?J.hI(a,d):J.hH(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
hO(a,b,c){var s,r,q=A.w([],c.h("t<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.a7)(a),++r)B.a.q(q,c.a(a[r]))
q.$flags=1
return q},
eo(a,b){var s,r
if(Array.isArray(a))return A.w(a.slice(0),b.h("t<0>"))
s=A.w([],b.h("t<0>"))
for(r=J.eg(a);r.k();)B.a.q(s,r.gl())
return s},
Y(a,b){return new A.aF(a,A.f0(a,!1,b,!1,!1,""))},
fe(a,b,c){var s=J.eg(b)
if(!s.k())return a
if(c.length===0){do a+=A.d(s.gl())
while(s.k())}else{a+=A.d(s.gl())
while(s.k())a=a+c+A.d(s.gl())}return a},
i0(){return A.aT(new Error())},
hv(a,b){var s="microsecond"
if(b>999)throw A.f(A.ac(b,0,999,s,null))
if(a<-864e13||a>864e13)throw A.f(A.ac(a,-864e13,864e13,"millisecondsSinceEpoch",null))
if(a===864e13&&b!==0)throw A.f(A.ei(b,s,"Time including microseconds is outside valid range"))
return a},
ht(a,b,c,d,e,f,g,h,i){var s=A.hW(a,b,c,d,e,f,g,h,i)
if(s==null)return null
return new A.a2(A.hv(s,h),h,i)},
hw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=$.h2().b3(a)
if(c!=null){s=new A.cK()
r=c.b
if(1>=r.length)return A.k(r,1)
q=r[1]
q.toString
p=A.cF(q)
if(2>=r.length)return A.k(r,2)
q=r[2]
q.toString
o=A.cF(q)
if(3>=r.length)return A.k(r,3)
q=r[3]
q.toString
n=A.cF(q)
if(4>=r.length)return A.k(r,4)
m=s.$1(r[4])
if(5>=r.length)return A.k(r,5)
l=s.$1(r[5])
if(6>=r.length)return A.k(r,6)
k=s.$1(r[6])
if(7>=r.length)return A.k(r,7)
j=new A.cL().$1(r[7])
i=B.c.aY(j,1000)
q=r.length
if(8>=q)return A.k(r,8)
h=r[8]!=null
if(h){if(9>=q)return A.k(r,9)
g=r[9]
if(g!=null){f=g==="-"?-1:1
if(10>=q)return A.k(r,10)
q=r[10]
q.toString
e=A.cF(q)
if(11>=r.length)return A.k(r,11)
l-=f*(s.$1(r[11])+60*e)}}d=A.ht(p,o,n,m,l,k,i,j%1000,h)
if(d==null)throw A.f(A.c2("Time out of range",a))
return d}else throw A.f(A.c2("Invalid date format",a))},
hx(a){var s,r
try{s=A.hw(a)
return s}catch(r){if(A.aV(r) instanceof A.c1)return null
else throw r}},
hu(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
eX(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
c0(a){if(a>=10)return""+a
return"0"+a},
cM(a){if(typeof a=="number"||A.eB(a)||a==null)return J.ah(a)
if(typeof a=="string")return JSON.stringify(a)
return A.fa(a)},
hz(a,b){A.eF(a,"error",t.K)
A.eF(b,"stackTrace",t.l)
A.hy(a,b)},
bV(a){return new A.bU(a)},
aX(a,b){return new A.X(!1,null,b,a)},
ei(a,b,c){return new A.X(!0,a,b,c)},
hX(a,b){return new A.bl(null,null,!0,a,b,"Value not in range")},
ac(a,b,c,d,e){return new A.bl(b,c,!0,a,d,"Invalid value")},
fc(a,b,c){if(0>a||a>c)throw A.f(A.ac(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.ac(b,a,c,"end",null))
return b}return c},
hC(a,b,c,d){return new A.c3(b,!0,a,d,"Index out of range")},
er(a){return new A.br(a)},
fh(a){return new A.cp(a)},
dq(a){return new A.bo(a)},
a1(a){return new A.c_(a)},
c2(a,b){return new A.c1(a,b)},
hG(a,b,c){var s,r
if(A.eL(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.w([],t.s)
B.a.q($.O,a)
try{A.j_(a,s)}finally{if(0>=$.O.length)return A.k($.O,-1)
$.O.pop()}r=A.fe(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ej(a,b,c){var s,r
if(A.eL(a))return b+"..."+c
s=new A.bp(b)
B.a.q($.O,a)
try{r=s
r.a=A.fe(r.a,a,", ")}finally{if(0>=$.O.length)return A.k($.O,-1)
$.O.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
j_(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.k())return
s=A.d(l.gl())
B.a.q(b,s)
k+=s.length+2;++j}if(!l.k()){if(j<=5)return
if(0>=b.length)return A.k(b,-1)
r=b.pop()
if(0>=b.length)return A.k(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.k()){if(j<=4){B.a.q(b,A.d(p))
return}r=A.d(p)
if(0>=b.length)return A.k(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.k();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.k(b,-1)
k-=b.pop().length+2;--j}B.a.q(b,"...")
return}}q=A.d(p)
r=A.d(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.k(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.q(b,m)
B.a.q(b,q)
B.a.q(b,r)},
f3(a,b,c,d,e){return new A.ak(a,b.h("@<0>").p(c).p(d).p(e).h("ak<1,2,3,4>"))},
cU(a,b,c,d,e,f,g){var s
if(B.d===c){s=J.n(a)
b=J.n(b)
return A.bq(A.r(A.r($.aW(),s),b))}if(B.d===d){s=J.n(a)
b=J.n(b)
c=J.n(c)
return A.bq(A.r(A.r(A.r($.aW(),s),b),c))}if(B.d===e){s=J.n(a)
b=J.n(b)
c=J.n(c)
d=J.n(d)
return A.bq(A.r(A.r(A.r(A.r($.aW(),s),b),c),d))}if(B.d===f){s=J.n(a)
b=J.n(b)
c=J.n(c)
d=J.n(d)
e=J.n(e)
return A.bq(A.r(A.r(A.r(A.r(A.r($.aW(),s),b),c),d),e))}if(B.d===g){s=J.n(a)
b=J.n(b)
c=J.n(c)
d=J.n(d)
e=J.n(e)
f=J.n(f)
return A.bq(A.r(A.r(A.r(A.r(A.r(A.r($.aW(),s),b),c),d),e),f))}s=J.n(a)
b=J.n(b)
c=J.n(c)
d=J.n(d)
e=J.n(e)
f=J.n(f)
g=J.n(g)
g=A.bq(A.r(A.r(A.r(A.r(A.r(A.r(A.r($.aW(),s),b),c),d),e),f),g))
return g},
a2:function a2(a,b,c){this.a=a
this.b=b
this.c=c},
cK:function cK(){},
cL:function cL(){},
dG:function dG(){},
q:function q(){},
bU:function bU(a){this.a=a},
a3:function a3(){},
X:function X(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bl:function bl(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
c3:function c3(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
br:function br(a){this.a=a},
cp:function cp(a){this.a=a},
bo:function bo(a){this.a=a},
c_:function c_(a){this.a=a},
ci:function ci(){},
bn:function bn(){},
dH:function dH(a){this.a=a},
c1:function c1(a,b){this.a=a
this.b=b},
c:function c(){},
U:function U(a,b,c){this.a=a
this.b=b
this.$ti=c},
D:function D(){},
j:function j(){},
cC:function cC(){},
bp:function bp(a){this.a=a},
cS:function cS(a){this.a=a},
ax(a){var s
if(typeof a=="function")throw A.f(A.aX("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(){return b(c)}}(A.iC,a)
s[$.ef()]=a
return s},
fB(a){var s
if(typeof a=="function")throw A.f(A.aX("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.iD,a)
s[$.ef()]=a
return s},
iC(a){return t.Z.a(a).$0()},
iD(a,b,c){t.Z.a(a)
if(A.af(c)>=1)return a.$1(b)
return a.$0()},
eN(a,b){var s=new A.F($.y,b.h("F<0>")),r=new A.bu(s,b.h("bu<0>"))
a.then(A.aR(new A.ec(r,b),1),A.aR(new A.ed(r),1))
return s},
fF(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
fN(a){if(A.fF(a))return a
return new A.e1(new A.bz(t.dd)).$1(a)},
ec:function ec(a,b){this.a=a
this.b=b},
ed:function ed(a){this.a=a},
e1:function e1(a){this.a=a},
i1(a){return B.a.bL(B.F,new A.dr(a),new A.ds())},
hj(a){var s=a.a,r=a.$ti.h("4?"),q=r.a(s.j(0,"rejection")),p=t.f.b(q)?q.L(0,t.N,t.X):B.M,o=new A.cI(),n=o.$1(r.a(s.j(0,"source"))),m=o.$1(r.a(s.j(0,"by"))),l=o.$1(r.a(s.j(0,"role")))
o.$1(r.a(s.j(0,"basis")))
return new A.bW(n,m,l,o.$1(r.a(s.j(0,"verified"))),o.$1(r.a(s.j(0,"model"))),o.$1(r.a(s.j(0,"rationale"))),o.$1(p.j(0,"by")),o.$1(p.j(0,"reason")),o.$1(p.j(0,"reviewed")))},
hn(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=a5.a,e=a5.$ti.h("4?"),d=t.f,c=t.N,b=t.X,a=d.a(e.a(f.j(0,"bands"))).L(0,c,b),a0=e.a(f.j(0,"attestation")),a1=e.a(f.j(0,"variant")),a2=A.d(e.a(f.j(0,"name"))),a3=typeof a1=="string"&&a1.length!==0?a1:null,a4=e.a(f.j(0,"group"))
a4=A.d(a4==null?"":a4)
f=A.i1(e.a(f.j(0,"status")))
e=d.b(a0)?A.hj(a0.L(0,c,b)):B.q
d=a.a
b=a.$ti.h("4?")
s=A.fZ(b.a(d.j(0,"lmF")))
r=A.fZ(b.a(d.j(0,"hmF")))
q=J.a0(b.a(d.j(0,"hpf")),"IN")
p=B.c.A(B.b.n(A.e3(b.a(d.j(0,"hf")))[0]),-15,15)
o=r!=null
n=!o||isNaN(r)?3000:B.b.A(r,500,15e3)
o=!o||isNaN(r)?0:B.c.A(B.b.n(A.e3(b.a(d.j(0,"hmD")))[0]),-15,15)
m=s!=null
l=!m||isNaN(s)?300:B.b.A(s,35,1000)
m=!m||isNaN(s)?0:B.c.A(B.b.n(A.e3(b.a(d.j(0,"lmD")))[0]),-15,15)
k=B.c.A(B.b.n(A.e3(b.a(d.j(0,"lf")))[0]),-15,15)
c=A.em(c,c)
for(j=0;j<4;++j){i=B.E[j]
h=i.a
if(typeof b.a(d.j(0,h))=="string"){g=A.d(b.a(d.j(0,h)))
c.B(0,i.b,A.m(g,"-","\u2212"))}}return new A.bX(a2,a3,a4,f,e,new A.E(q,p,n,o,l,m,k),c)},
fZ(a){var s,r,q,p
if(a==null||J.a0(a,"0 dB"))return null
if(typeof a=="number")return a
s=A.d(a)
if(s==="park 15k")return 15e3
r=A.Y("^\\s*[+-]?(\\d+(\\.\\d*)?|\\.\\d+)",!0).b3(s)
if(r==null)return 0/0
q=r.b
if(0>=q.length)return A.k(q,0)
q=q[0]
q.toString
p=A.fP(q)
q=A.Y("k",!1)
return q.b.test(s)?p*1000:p},
e3(a){var s,r,q
if(typeof a=="number")return A.w([a,a],t.n)
s=A.Y("[\u2212+-]?\\d+(\\.\\d+)?",!0).al(0,A.d(a))
r=A.x(s)
r=A.f4(s,r.h("e(c.E)").a(new A.e4()),r.h("c.E"),t.i)
q=A.eo(r,A.x(r).h("c.E"))
if(q.length===0)return A.w([0,0],t.n)
s=B.a.gS(q)
return A.w([s,q.length>1?q[1]:B.a.gS(q)],t.n)},
M:function M(a,b,c){this.c=a
this.a=b
this.b=c},
dr:function dr(a){this.a=a},
ds:function ds(){},
bW:function bW(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i},
cI:function cI(){},
bX:function bX(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
e4:function e4(){},
jx(a){var s,r,q=A.hx(a)
if(q==null)return null
s=q.bR()
r=new A.ea()
return B.e.b6(B.c.i(A.f8(s)),4,"0")+"-"+A.d(r.$1(A.f7(s)))+"-"+A.d(r.$1(A.f6(s)))},
ea:function ea(){},
fV(a,b){var s=Math.pow(10,b/40),r=6.283185307179586*a/96e3,q=Math.cos(r),p=Math.sin(r)/3.6,o=p*s,n=-2*q,m=p/s
return new A.ai(1+o,n,1-o,1+m,n,1-m)},
fI(a,b){var s=Math.pow(10,b/40),r=6.283185307179586*a/96e3,q=Math.sin(r)
return new A.bH(s,Math.cos(r),2*Math.sqrt(s)*(q/2*1.4142135623730951))},
ai:function ai(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
E:function E(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
ff(a,b,c){var s,r,q,p,o,n=t.i,m=A.en([a,b],n),l=A.eo(B.G,n)
B.a.ak(l,c)
s=l.length
r=0
for(;r<l.length;l.length===s||(0,A.a7)(l),++r){q=l[r]
if(q>=a&&q<=b)m.q(0,q)}l=b/a
p=B.b.n(Math.log(l)/0.6931471805599453*24)
n=A.hN(n)
n.ak(0,m)
for(o=1;o<p;++o){q=A.fY(a*Math.pow(l,o/p))
if(m.bK(0,new A.du(q)))n.q(0,q)}n=A.eo(n,A.x(n).c)
B.a.bb(n)
return new A.dt(n)},
fY(a){var s,r
if(a<100)s=1
else if(a<1000)s=5
else{if(a<2000)r=50
else r=a<1e4?100:500
s=r}return B.b.n(a/s)*s},
bS(a){var s,r,q
if(a<1000)return""+B.b.n(a)+" Hz"
s=a/1000
if(s===B.b.aw(s))r=""+B.b.n(s)
else{q=B.b.a1(s,2)
r=B.e.ao(q,".")?B.e.av(q,A.Y("\\.?0+$",!0),""):q}return r+" kHz"},
a6(a){var s=A.eD(a)?a:B.b.n(a*10)/10,r=B.b.aw(s),q=Math.abs(s),p=s===r?""+B.b.n(q):A.d(q)
if(s>0)return"+"+p
if(s<0)return"\u2212"+p
return"0"},
jB(a,b){var s,r,q,p=Math.log(b/a)/0.6931471805599453,o=B.b.n(Math.abs(p)*10)/10
if(o===0)return"same frequency"
s=o===B.b.aw(o)?""+B.b.n(o):A.d(o)
r=o<=1?"octave":"octaves"
q=p>0?"higher":"lower"
return s+" "+r+" "+q},
dt:function dt(a){this.a=a},
du:function du(a){this.a=a},
P(a){var s=A.m(a,"&","&amp;")
s=A.m(s,"<","&lt;")
s=A.m(s,">","&gt;")
return A.m(s,'"',"&quot;")},
jz(){var s=v.G
new A.dv(A.o(A.b(s.document).getElementById("mode")),A.o(A.b(s.document).getElementById("modeLabel"))).az()
if(A.o(A.b(s.document).getElementById("sim-body"))==null)return
A.hP().N()},
hP(){var s,r=v.G,q=A.o(A.b(r.document).getElementById("sim-loading"))
q.toString
s=A.o(A.b(r.document).getElementById("sim-loading-text"))
s.toString
r=A.o(A.b(r.document).getElementById("sim-retry"))
r.toString
r=new A.cP(q,s,r)
r.be()
return r},
i_(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=v.G,a0=A.o(A.b(a.document).getElementById("sim-channel"))
a0.toString
s=A.o(A.b(a.document).getElementById("sim-trust"))
s.toString
r=A.o(A.b(a.document).getElementById("sim-plot"))
r.toString
q=A.o(A.b(a.document).getElementById("sim-curve"))
q.toString
p=A.o(A.b(a.document).getElementById("sim-legend-start"))
p.toString
o=A.o(A.b(a.document).getElementById("sim-summary"))
o.toString
n=A.o(A.b(a.document).getElementById("sim-changed"))
n.toString
m=A.o(A.b(a.document).getElementById("sim-reset"))
m.toString
l=A.o(A.b(a.document).getElementById("hpf"))
l.toString
k=A.o(A.b(a.document).getElementById("hpf-state"))
k.toString
j=A.o(A.b(a.document).getElementById("hf-gain"))
j.toString
i=A.o(A.b(a.document).getElementById("lf-gain"))
i.toString
h=A.o(A.b(a.document).getElementById("hm-freq"))
h.toString
g=A.o(A.b(a.document).getElementById("hm-gain"))
g.toString
f=A.o(A.b(a.document).getElementById("lm-freq"))
f.toString
a=A.o(A.b(a.document).getElementById("lm-gain"))
a.toString
e=t.n
d=A.w([],e)
for(c=a1.length,b=0;b<a1.length;a1.length===c||(0,A.a7)(a1),++b)d.push(a1[b].f.e)
d=A.ff(35,1000,d)
e=A.w([],e)
for(c=a1.length,b=0;b<a1.length;a1.length===c||(0,A.a7)(a1),++b)e.push(a1[b].f.c)
return new A.cY(a1,a2,d,A.ff(500,15e3,e),A.em(t.N,t.E),a0,s,r,q,p,o,n,m,l,k,j,i,h,g,f,a)},
cP:function cP(a,b,c){this.a=a
this.b=b
this.c=c},
cQ:function cQ(a){this.a=a},
cY:function cY(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=_.f=$
_.w=f
_.x=g
_.y=h
_.z=i
_.Q=j
_.as=k
_.at=l
_.ax=m
_.ay=n
_.ch=o
_.CW=p
_.cx=q
_.cy=r
_.db=s
_.dx=a0
_.dy=a1},
dc:function dc(a){this.a=a},
dd:function dd(a){this.a=a},
dn:function dn(a){this.a=a},
dp:function dp(a,b,c){this.a=a
this.b=b
this.c=c},
de:function de(){},
df:function df(a){this.a=a},
dg:function dg(){},
dh:function dh(a){this.a=a},
di:function di(){},
dj:function dj(){},
dk:function dk(a){this.a=a},
dl:function dl(a,b){this.a=a
this.b=b},
db:function db(a,b){this.a=a
this.b=b},
dm:function dm(a){this.a=a},
da:function da(){},
d1:function d1(a){this.a=a},
d2:function d2(a){this.a=a},
d_:function d_(){},
d0:function d0(a,b,c){this.a=a
this.b=b
this.c=c},
cZ:function cZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
d3:function d3(){},
d5:function d5(a){this.a=a},
d6:function d6(a){this.a=a},
d7:function d7(a,b){this.a=a
this.b=b},
d4:function d4(){},
d9:function d9(){},
d8:function d8(a,b){this.a=a
this.b=b},
dv:function dv(a,b){this.a=a
this.b=b},
dw:function dw(a){this.a=a},
dx:function dx(a){this.a=a},
h_(a){return v.mangledGlobalNames[a]},
jH(a){throw A.C(new A.b9("Field '"+a+"' has been assigned during initialization."),new Error())},
I(){throw A.C(A.hM(""),new Error())}},B={}
var w=[A,J,B]
var $={}
A.ek.prototype={}
J.c4.prototype={
C(a,b){return a===b},
gu(a){return A.bk(a)},
i(a){return"Instance of '"+A.ck(a)+"'"},
gv(a){return A.az(A.eA(this))}}
J.c6.prototype={
i(a){return String(a)},
gu(a){return a?519018:218159},
gv(a){return A.az(t.y)},
$il:1,
$ia_:1}
J.b4.prototype={
C(a,b){return null==b},
i(a){return"null"},
gu(a){return 0},
$il:1}
J.b6.prototype={$iu:1}
J.ab.prototype={
gu(a){return 0},
i(a){return String(a)}}
J.cj.prototype={}
J.ar.prototype={}
J.aa.prototype={
i(a){var s=a[$.h1()]
if(s==null)s=a[$.ef()]
if(s==null)return this.bd(a)
return"JavaScript function for "+J.ah(s)},
$ial:1}
J.b5.prototype={
gu(a){return 0},
i(a){return String(a)}}
J.b7.prototype={
gu(a){return 0},
i(a){return String(a)}}
J.t.prototype={
q(a,b){A.aw(a).c.a(b)
a.$flags&1&&A.ee(a,29)
a.push(b)},
ak(a,b){A.aw(a).h("c<1>").a(b)
a.$flags&1&&A.ee(a,"addAll",2)
this.bh(a,b)
return},
bh(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.f(A.a1(a))
for(r=0;r<s;++r)a.push(b[r])},
M(a,b){var s,r=A.f2(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.B(r,s,A.d(a[s]))
return r.join(b)},
b5(a){return this.M(a,"")},
bL(a,b,c){var s,r,q,p=A.aw(a)
p.h("a_(1)").a(b)
p.h("1()?").a(c)
s=a.length
for(r=0;r<s;++r){q=a[r]
if(b.$1(q))return q
if(a.length!==s)throw A.f(A.a1(a))}p=c.$0()
return p},
gS(a){if(a.length>0)return a[0]
throw A.f(A.eY())},
gbP(a){var s=a.length
if(s>0)return a[s-1]
throw A.f(A.eY())},
bb(a){var s,r,q,p,o,n
a.$flags&2&&A.ee(a,"sort")
s=a.length
if(s<2)return
if(s===2){r=a[0]
q=a[1]
p=J.eZ(r,q)
if(typeof p!=="number")return p.ba()
if(p>0){a[0]=q
a[1]=r}return}o=0
if(A.aw(a).c.b(null))for(n=0;n<a.length;++n)if(a[n]===void 0){a[n]=null;++o}a.sort(A.aR(J.iO(),2))
if(o>0)this.bu(a,o)},
bu(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
i(a){return A.ej(a,"[","]")},
gt(a){return new J.aY(a,a.length,A.aw(a).h("aY<1>"))},
gu(a){return A.bk(a)},
gm(a){return a.length},
B(a,b,c){A.aw(a).c.a(c)
a.$flags&2&&A.ee(a)
if(!(b>=0&&b<a.length))throw A.f(A.fO(a,b))
a[b]=c},
$ii:1,
$ic:1,
$ip:1}
J.c5.prototype={
bS(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.ck(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.cN.prototype={}
J.aY.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.a7(q)
throw A.f(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iz:1}
J.aE.prototype={
F(a,b){var s
A.fw(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.ga0(b)
if(this.ga0(a)===s)return 0
if(this.ga0(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ga0(a){return a===0?1/a<0:a<0},
n(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.er(""+a+".round()"))},
aw(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
A(a,b,c){if(B.c.F(b,c)>0)throw A.f(A.fK(b))
if(this.F(a,b)<0)return b
if(this.F(a,c)>0)return c
return a},
a1(a,b){var s
if(b>20)throw A.f(A.ac(b,0,20,"fractionDigits",null))
s=a.toFixed(b)
if(a===0&&this.ga0(a))return"-"+s
return s},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gu(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
aB(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
aY(a,b){return(a|0)===a?a/b|0:this.bA(a,b)},
bA(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.f(A.er("Result of truncating division is "+A.d(s)+": "+A.d(a)+" ~/ "+b))},
by(a,b){var s
if(a>0)s=this.bx(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bx(a,b){return b>31?0:a>>>b},
gv(a){return A.az(t.o)},
$iS:1,
$ie:1,
$iH:1}
J.b3.prototype={
gv(a){return A.az(t.S)},
$il:1,
$ia:1}
J.c7.prototype={
gv(a){return A.az(t.i)},
$il:1}
J.a9.prototype={
Z(a,b,c){var s=b.length
if(c>s)throw A.f(A.ac(c,0,s,null,null))
return new A.cA(b,a,c)},
al(a,b){return this.Z(a,b,0)},
av(a,b,c){return A.jG(a,b,c,0)},
bc(a,b,c){return a.substring(b,A.fc(b,c,a.length))},
b9(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.k(p,0)
if(p.charCodeAt(0)===133){s=J.hK(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.k(p,r)
q=p.charCodeAt(r)===133?J.hL(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aC(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.f(B.y)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
b6(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aC(c,s)+a},
ao(a,b){return A.jC(a,b,0)},
F(a,b){var s
A.G(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
i(a){return a},
gu(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gv(a){return A.az(t.N)},
gm(a){return a.length},
$il:1,
$iS:1,
$icV:1,
$ih:1}
A.aK.prototype={
gt(a){var s=this.a
return new A.aZ(s.gt(s),A.x(this).h("aZ<1,2>"))},
gm(a){var s=this.a
return s.gm(s)},
i(a){return this.a.i(0)}}
A.aZ.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iz:1}
A.aj.prototype={}
A.bv.prototype={$ii:1}
A.ak.prototype={
L(a,b,c){return new A.ak(this.a,this.$ti.h("@<1,2>").p(b).p(c).h("ak<1,2,3,4>"))},
j(a,b){return this.$ti.h("4?").a(this.a.j(0,b))},
G(a,b){this.a.G(0,new A.cJ(this,this.$ti.h("~(3,4)").a(b)))},
gJ(){var s=this.$ti
return A.hm(this.a.gJ(),s.c,s.y[2])},
gm(a){var s=this.a
return s.gm(s)}}
A.cJ.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.b9.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.cW.prototype={}
A.i.prototype={}
A.bd.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=J.eI(q),o=p.gm(q)
if(r.b!==o)throw A.f(A.a1(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.bJ(q,s);++r.c
return!0},
$iz:1}
A.ap.prototype={
gt(a){var s=this.a
return new A.be(s.gt(s),this.b,A.x(this).h("be<1,2>"))},
gm(a){var s=this.a
return s.gm(s)}}
A.b0.prototype={$ii:1}
A.be.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iz:1}
A.bs.prototype={
gt(a){return new A.bt(J.eg(this.a),this.$ti.h("bt<1>"))}}
A.bt.prototype={
k(){var s,r
for(s=this.a,r=this.$ti.c;s.k();)if(r.b(s.gl()))return!0
return!1},
gl(){return this.$ti.c.a(this.a.gl())},
$iz:1}
A.J.prototype={}
A.a5.prototype={$r:"+(1,2)",$s:1}
A.bH.prototype={$r:"+(1,2,3)",$s:2}
A.aD.prototype={
L(a,b,c){var s=A.x(this)
return A.f3(this,s.c,s.y[1],b,c)},
i(a){return A.ep(this)},
$iT:1}
A.b_.prototype={
gm(a){return this.b.length},
gaQ(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
ap(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.ap(b))return null
return this.b[this.a[b]]},
G(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gaQ()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gJ(){return new A.bA(this.gaQ(),this.$ti.h("bA<1>"))}}
A.bA.prototype={
gm(a){return this.a.length},
gt(a){var s=this.a
return new A.bB(s,s.length,this.$ti.h("bB<1>"))}}
A.bB.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iz:1}
A.b2.prototype={
V(){var s=this,r=s.$map
if(r==null){r=new A.b8(s.$ti.h("b8<1,2>"))
A.jm(s.a,r)
s.$map=r}return r},
j(a,b){return this.V().j(0,b)},
G(a,b){this.$ti.h("~(1,2)").a(b)
this.V().G(0,b)},
gJ(){var s=this.V()
return new A.ao(s,A.x(s).h("ao<1>"))},
gm(a){return this.V().a}}
A.bm.prototype={}
A.dy.prototype={
D(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.bj.prototype={
i(a){return"Null check operator used on a null value"}}
A.c8.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.cq.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.cT.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.b1.prototype={}
A.bJ.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iad:1}
A.a8.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.h0(r==null?"unknown":r)+"'"},
$ial:1,
gbU(){return this},
$C:"$1",
$R:1,
$D:null}
A.bY.prototype={$C:"$0",$R:0}
A.bZ.prototype={$C:"$2",$R:2}
A.co.prototype={}
A.cm.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.h0(s)+"'"}}
A.aC.prototype={
C(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aC))return!1
return this.$_target===b.$_target&&this.a===b.a},
gu(a){return(A.cG(this.a)^A.bk(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ck(this.a)+"'")}}
A.cl.prototype={
i(a){return"RuntimeError: "+this.a}}
A.an.prototype={
gm(a){return this.a},
gJ(){return new A.ao(this,A.x(this).h("ao<1>"))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.bO(b)},
bO(a){var s,r,q=this.d
if(q==null)return null
s=this.bs(q,a)
r=this.ar(s,a)
if(r<0)return null
return s[r].b},
B(a,b,c){var s,r,q,p,o,n,m=this,l=A.x(m)
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"){s=m.b
m.aD(s==null?m.b=m.af():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=m.c
m.aD(r==null?m.c=m.af():r,b,c)}else{q=m.d
if(q==null)q=m.d=m.af()
p=m.aq(b)
o=q[p]
if(o==null)q[p]=[m.ag(b,c)]
else{n=m.ar(o,b)
if(n>=0)o[n].b=c
else o.push(m.ag(b,c))}}},
G(a,b){var s,r,q=this
A.x(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.f(A.a1(q))
s=s.c}},
aD(a,b,c){var s,r=A.x(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ag(b,c)
else s.b=c},
ag(a,b){var s=this,r=A.x(s),q=new A.cO(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else s.f=s.f.c=q;++s.a
s.r=s.r+1&1073741823
return q},
aq(a){return J.n(a)&1073741823},
bs(a,b){return a[this.aq(b)]},
ar(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a0(a[r].a,b))return r
return-1},
i(a){return A.ep(this)},
af(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s}}
A.cO.prototype={}
A.ao.prototype={
gm(a){return this.a.a},
gt(a){var s=this.a
return new A.bc(s,s.r,s.e,this.$ti.h("bc<1>"))}}
A.bc.prototype={
gl(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a1(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iz:1}
A.ba.prototype={
gm(a){return this.a.a},
gt(a){var s=this.a
return new A.bb(s,s.r,s.e,this.$ti.h("bb<1,2>"))}}
A.bb.prototype={
gl(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.f(A.a1(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.U(s.a,s.b,r.$ti.h("U<1,2>"))
r.c=s.c
return!0}},
$iz:1}
A.b8.prototype={
aq(a){return A.ji(a)&1073741823},
ar(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a0(a[r].a,b))return r
return-1}}
A.e6.prototype={
$1(a){return this.a(a)},
$S:11}
A.e7.prototype={
$2(a,b){return this.a(a,b)},
$S:19}
A.e8.prototype={
$1(a){return this.a(A.G(a))},
$S:12}
A.Z.prototype={
i(a){return this.b0(!1)},
b0(a){var s,r,q,p,o,n=this.bp(),m=this.ae(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.k(m,q)
o=m[q]
l=a?l+A.fa(o):l+A.d(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
bp(){var s,r=this.$s
while($.dT.length<=r)B.a.q($.dT,null)
s=$.dT[r]
if(s==null){s=this.bk()
B.a.B($.dT,r,s)}return s},
bk(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.w(new Array(l),t.G)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.B(k,q,r[s])}}k=A.hO(k,!1,t.K)
k.$flags=3
return k}}
A.aM.prototype={
ae(){return[this.a,this.b]},
C(a,b){if(b==null)return!1
return b instanceof A.aM&&this.$s===b.$s&&J.a0(this.a,b.a)&&J.a0(this.b,b.b)},
gu(a){return A.cU(this.$s,this.a,this.b,B.d,B.d,B.d,B.d)}}
A.aN.prototype={
ae(){return[this.a,this.b,this.c]},
C(a,b){var s=this
if(b==null)return!1
return b instanceof A.aN&&s.$s===b.$s&&J.a0(s.a,b.a)&&J.a0(s.b,b.b)&&J.a0(s.c,b.c)},
gu(a){var s=this
return A.cU(s.$s,s.a,s.b,s.c,B.d,B.d,B.d)}}
A.aF.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gaR(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.f0(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
b3(a){var s=this.b.exec(a)
if(s==null)return null
return new A.bC(s)},
Z(a,b,c){var s=b.length
if(c>s)throw A.f(A.ac(c,0,s,null,null))
return new A.cr(this,b,c)},
al(a,b){return this.Z(0,b,0)},
aN(a,b){var s,r=this.gaR()
if(r==null)r=A.bP(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.bC(s)},
$icV:1,
$ihY:1}
A.bC.prototype={
ga2(){return this.b.index},
gR(){var s=this.b
return s.index+s[0].length},
$iaG:1,
$iaq:1}
A.cr.prototype={
gt(a){return new A.cs(this.a,this.b,this.c)}}
A.cs.prototype={
gl(){var s=this.d
return s==null?t.d.a(s):s},
k(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.aN(l,s)
if(p!=null){m.d=p
o=p.gR()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.k(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.k(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iz:1}
A.cn.prototype={
gR(){return this.a+this.c.length},
$iaG:1,
ga2(){return this.a}}
A.cA.prototype={
gt(a){return new A.cB(this.a,this.b,this.c)}}
A.cB.prototype={
k(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.cn(s,o)
q.c=r===q.c?r+1:r
return!0},
gl(){var s=this.d
s.toString
return s},
$iz:1}
A.aH.prototype={
gv(a){return B.S},
$il:1}
A.bh.prototype={}
A.c9.prototype={
gv(a){return B.T},
$il:1}
A.aI.prototype={
gm(a){return a.length},
$iK:1}
A.bf.prototype={$ii:1,$ic:1,$ip:1}
A.bg.prototype={$ii:1,$ic:1,$ip:1}
A.ca.prototype={
gv(a){return B.U},
$il:1}
A.cb.prototype={
gv(a){return B.V},
$il:1}
A.cc.prototype={
gv(a){return B.W},
$il:1}
A.cd.prototype={
gv(a){return B.X},
$il:1}
A.ce.prototype={
gv(a){return B.Y},
$il:1}
A.cf.prototype={
gv(a){return B.a_},
$il:1}
A.cg.prototype={
gv(a){return B.a0},
$il:1}
A.bi.prototype={
gv(a){return B.a1},
gm(a){return a.length},
$il:1}
A.ch.prototype={
gv(a){return B.a2},
gm(a){return a.length},
$il:1}
A.bD.prototype={}
A.bE.prototype={}
A.bF.prototype={}
A.bG.prototype={}
A.V.prototype={
h(a){return A.bO(v.typeUniverse,this,a)},
p(a){return A.ft(v.typeUniverse,this,a)}}
A.cx.prototype={}
A.cD.prototype={
i(a){return A.N(this.a,null)}}
A.cw.prototype={
i(a){return this.a}}
A.bK.prototype={$ia3:1}
A.dD.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:6}
A.dC.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:21}
A.dE.prototype={
$0(){this.a.$0()},
$S:1}
A.dF.prototype={
$0(){this.a.$0()},
$S:1}
A.dU.prototype={
bf(a,b){if(self.setTimeout!=null)self.setTimeout(A.aR(new A.dV(this,b),0),a)
else throw A.f(A.er("`setTimeout()` not found."))}}
A.dV.prototype={
$0(){this.b.$0()},
$S:0}
A.ct.prototype={
am(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.aE(a)
else{s=r.a
if(q.h("am<1>").b(a))s.aF(a)
else s.aJ(a)}},
an(a,b){var s
if(b==null)b=A.cH(a)
s=this.a
if(this.b)s.a9(new A.Q(a,b))
else s.a5(new A.Q(a,b))}}
A.dY.prototype={
$1(a){return this.a.$2(0,a)},
$S:4}
A.dZ.prototype={
$2(a,b){this.a.$2(1,new A.b1(a,t.l.a(b)))},
$S:22}
A.e0.prototype={
$2(a,b){this.a(A.af(a),b)},
$S:9}
A.Q.prototype={
i(a){return A.d(this.a)},
$iq:1,
gO(){return this.b}}
A.cv.prototype={
an(a,b){var s=this.a
if((s.a&30)!==0)throw A.f(A.dq("Future already completed"))
s.a5(A.iN(a,b))},
b1(a){return this.an(a,null)}}
A.bu.prototype={
am(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.f(A.dq("Future already completed"))
s.aE(r.h("1/").a(a))}}
A.as.prototype={
bQ(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ai(s,t.bG.a(this.d),a.a,t.y,t.K)},
bN(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.bv(l,q,m,a.b,o,n,t.l)
else p=l.ai(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.c.b(A.aV(s))){if((r.c&1)!==0)throw A.f(A.aX("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.f(A.aX("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.F.prototype={
b8(a,b,c){var s,r,q,p=this.$ti
p.p(c).h("1/(2)").a(a)
s=$.y
if(s===B.f){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.f(A.ei(b,"onError",u.c))}else{r=p.c
a=s.aU(s,c.h("@<0/>").p(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.j3(b,s)}q=new A.F(s,c.h("F<0>"))
r=b==null?1:3
this.a3(new A.as(q,r,a,b,p.h("@<1>").p(c).h("as<1,2>")))
return q},
aZ(a,b,c){var s,r=this.$ti
r.p(c).h("1/(2)").a(a)
s=new A.F($.y,c.h("F<0>"))
this.a3(new A.as(s,19,a,b,r.h("@<1>").p(c).h("as<1,2>")))
return s},
bw(a){this.a=this.a&1|16
this.c=a},
T(a){this.a=a.a&30|this.a&1
this.c=a.c},
a3(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.a3(a)
return}r.T(s)}q=r.b
q.P(q,new A.dI(r,a))}},
aS(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.aS(a)
return}m.T(n)}l.a=m.X(a)
s=m.b
s.P(s,new A.dM(l,m))}},
W(){var s=t.F.a(this.c)
this.c=null
return this.X(s)},
X(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
aJ(a){var s,r=this
r.$ti.c.a(a)
s=r.W()
r.a=8
r.c=a
A.aL(r,s)},
bj(a){var s=this.W()
this.T(a)
A.aL(this,s)},
a9(a){var s=this.W()
this.bw(a)
A.aL(this,s)},
aE(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("am<1>").b(a)){this.aF(a)
return}this.bi(a)},
bi(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.P(s,new A.dK(r,a))},
aF(a){A.es(this.$ti.h("am<1>").a(a),this,!1)
return},
a5(a){var s
this.a^=2
s=this.b
s.P(s,new A.dJ(this,a))},
$iam:1}
A.dI.prototype={
$0(){A.aL(this.a,this.b)},
$S:0}
A.dM.prototype={
$0(){A.aL(this.b,this.a.a)},
$S:0}
A.dL.prototype={
$0(){A.es(this.a.a,this.b,!0)},
$S:0}
A.dK.prototype={
$0(){this.a.aJ(this.b)},
$S:0}
A.dJ.prototype={
$0(){this.a.a9(this.b)},
$S:0}
A.dP.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.aV(p,t.bd.a(q.d),t.z)}catch(o){s=A.aV(o)
r=A.aT(o)
if(k.c&&t.t.a(k.b.a.c).a===s){q=k.a
q.c=t.t.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.cH(q)
n=k.a
n.c=new A.Q(q,p)
q=n}q.b=!0
return}if(j instanceof A.F&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.t.a(j.c)
q.b=!0}return}if(j instanceof A.F){m=k.b.a
l=new A.F(m.b,m.$ti)
j.b8(new A.dQ(l,m),new A.dR(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.dQ.prototype={
$1(a){this.a.bj(this.b)},
$S:6}
A.dR.prototype={
$2(a,b){A.bP(a)
t.l.a(b)
this.a.a9(new A.Q(a,b))},
$S:10}
A.dO.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ai(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aV(k)
r=A.aT(k)
q=s
p=r
if(p==null)p=A.cH(q)
o=this.a
o.c=new A.Q(q,p)
o.b=!0}},
$S:0}
A.dN.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.t.a(l.a.a.c)
p=l.b
if(p.a.bQ(s)&&p.a.e!=null){p.c=p.a.bN(s)
p.b=!1}}catch(o){r=A.aV(o)
q=A.aT(o)
p=t.t.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.cH(p)
m=l.b
m.c=new A.Q(p,n)
p=m}p.b=!0}},
$S:0}
A.cu.prototype={}
A.cz.prototype={}
A.dA.prototype={
bC(a,b){return new A.dB(this,this.bt(this,b.h("0()").a(a),b),b)},
aP(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.j4(b,c)
return}r=s.gaA()
q=r.gbW()
p=$.y
try{$.y=q
s.bM(r,r.gah(),a,b,c)
$.y=p}catch(m){o=A.aV(m)
n=A.aT(m)
$.y=p
l=b===o?c:n
q.aP(r,o,l)}},
aV(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.y
if(r===a)return b.$0()
s=r
$.y=a
try{r=b.$0()
return r}finally{$.y=s}q=null.gaA()
return null.bX(q,q.gah(),a,b)},
ai(a,b,c,d,e){var s,r,q
d.h("@<0>").p(e).h("1(2)").a(b)
e.a(c)
r=$.y
if(r===a)return b.$1(c)
s=r
$.y=a
try{r=b.$1(c)
return r}finally{$.y=s}q=null.gaA()
return null.bM(q,q.gah(),a,b,c)},
bv(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").p(f).p(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.y
if(r===a)return b.$2(c,d)
s=r
$.y=a
try{r=b.$2(c,d)
return r}finally{$.y=s}q=null.gaA()
return null.bY(q,q.gah(),a,b,c,d)},
bt(a,b,c){c.h("0()").a(b)
return b},
aU(a,b,c,d){c.h("@<0>").p(d).h("1(2)").a(b)
return b},
aT(a,b,c,d,e){c.h("@<0>").p(d).p(e).h("1(2,3)").a(b)
return b},
bo(a,b,c){return null},
P(a,b){A.j5(a,t.M.a(b))
return}}
A.dB.prototype={
$0(){var s=this.a
return s.aV(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.e_.prototype={
$0(){A.hz(this.a,this.b)},
$S:0}
A.bw.prototype={
gm(a){return this.a},
gJ(){return new A.bx(this,this.$ti.h("bx<1>"))},
ap(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.bm(a)},
bm(a){var s=this.d
if(s==null)return!1
return this.K(this.aI(s,a),a)>=0},
j(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.fj(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.fj(q,b)
return r}else return this.br(b)},
br(a){var s,r,q=this.d
if(q==null)return null
s=this.aI(q,a)
r=this.K(s,a)
return r<0?null:s[r+1]},
B(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.aH(s==null?m.b=A.et():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.aH(r==null?m.c=A.et():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.et()
p=A.cG(b)&1073741823
o=q[p]
if(o==null){A.eu(q,p,[b,c]);++m.a
m.e=null}else{n=m.K(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
G(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.h("~(1,2)").a(b)
s=m.aL()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.j(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.f(A.a1(m))}},
aL(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.f2(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;j+=2){h[r]=l[j];++r}}}return i.e=h},
aH(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.eu(a,b,c)},
aI(a,b){return a[A.cG(b)&1073741823]}}
A.bz.prototype={
K(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.bx.prototype={
gm(a){return this.a.a},
gt(a){var s=this.a
return new A.by(s,s.aL(),this.$ti.h("by<1>"))}}
A.by.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.f(A.a1(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iz:1}
A.at.prototype={
gt(a){var s=this,r=new A.au(s,s.r,A.x(s).h("au<1>"))
r.c=s.e
return r},
gm(a){return this.a},
ao(a,b){var s
if((b&1073741823)===b){s=this.c
if(s==null)return!1
return t.L.a(s[b])!=null}else return this.bl(b)},
bl(a){var s=this.d
if(s==null)return!1
return this.K(s[this.aK(a)],a)>=0},
q(a,b){var s,r,q=this
A.x(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.aG(s==null?q.b=A.ev():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.aG(r==null?q.c=A.ev():r,b)}else return q.bg(b)},
bg(a){var s,r,q,p=this
A.x(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.ev()
r=p.aK(a)
q=s[r]
if(q==null)s[r]=[p.a8(a)]
else{if(p.K(q,a)>=0)return!1
q.push(p.a8(a))}return!0},
aG(a,b){A.x(this).c.a(b)
if(t.L.a(a[b])!=null)return!1
a[b]=this.a8(b)
return!0},
a8(a){var s=this,r=new A.cy(A.x(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
aK(a){return J.n(a)&1073741823},
K(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a0(a[r].a,b))return r
return-1},
$if1:1}
A.cy.prototype={}
A.au.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.f(A.a1(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iz:1}
A.v.prototype={
gt(a){return new A.bd(a,a.length,A.bT(a).h("bd<v.E>"))},
bJ(a,b){if(!(b<a.length))return A.k(a,b)
return a[b]},
i(a){return A.ej(a,"[","]")}}
A.A.prototype={
L(a,b,c){var s=A.x(this)
return A.f3(this,s.h("A.K"),s.h("A.V"),b,c)},
G(a,b){var s,r,q,p=A.x(this)
p.h("~(A.K,A.V)").a(b)
for(s=this.gJ(),s=s.gt(s),p=p.h("A.V");s.k();){r=s.gl()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gm(a){var s=this.gJ()
return s.gm(s)},
i(a){return A.ep(this)},
$iT:1}
A.cR.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.d(a)
r.a=(r.a+=s)+": "
s=A.d(b)
r.a+=s},
$S:8}
A.aJ.prototype={
ak(a,b){var s,r,q
A.x(this).h("c<1>").a(b)
for(s=A.fk(b,b.r,A.x(b).c),r=s.$ti.c;s.k();){q=s.d
this.q(0,q==null?r.a(q):q)}},
i(a){return A.ej(this,"{","}")},
bK(a,b){var s,r,q=A.x(this)
q.h("a_(1)").a(b)
for(q=A.fk(this,this.r,q.c),s=q.$ti.c;q.k();){r=q.d
if(!b.$1(r==null?s.a(r):r))return!1}return!0},
$ii:1,
$ic:1,
$icX:1}
A.bI.prototype={}
A.a2.prototype={
C(a,b){if(b==null)return!1
return b instanceof A.a2&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gu(a){return A.cU(this.a,this.b,B.d,B.d,B.d,B.d,B.d)},
F(a,b){var s
t.k.a(b)
s=B.c.F(this.a,b.a)
if(s!==0)return s
return B.c.F(this.b,b.b)},
bR(){var s=this
if(s.c)return new A.a2(s.a,s.b,!1)
return s},
i(a){var s=this,r=A.hu(A.f8(s)),q=A.c0(A.f7(s)),p=A.c0(A.f6(s)),o=A.c0(A.hR(s)),n=A.c0(A.hT(s)),m=A.c0(A.hU(s)),l=A.eX(A.hS(s)),k=s.b,j=k===0?"":A.eX(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$iS:1}
A.cK.prototype={
$1(a){if(a==null)return 0
return A.cF(a)},
$S:7}
A.cL.prototype={
$1(a){var s,r,q
if(a==null)return 0
for(s=a.length,r=0,q=0;q<6;++q){r*=10
if(q<s){if(!(q<s))return A.k(a,q)
r+=a.charCodeAt(q)^48}}return r},
$S:7}
A.dG.prototype={
i(a){return this.bn()}}
A.q.prototype={
gO(){return A.hQ(this)}}
A.bU.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cM(s)
return"Assertion failed"}}
A.a3.prototype={}
A.X.prototype={
gac(){return"Invalid argument"+(!this.a?"(s)":"")},
gab(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+p,n=s.gac()+q+o
if(!s.a)return n
return n+s.gab()+": "+A.cM(s.gau())},
gau(){return this.b}}
A.bl.prototype={
gau(){return A.fx(this.b)},
gac(){return"RangeError"},
gab(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.d(q):""
else if(q==null)s=": Not greater than or equal to "+A.d(r)
else if(q>r)s=": Not in inclusive range "+A.d(r)+".."+A.d(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.d(r)
return s}}
A.c3.prototype={
gau(){return A.af(this.b)},
gac(){return"RangeError"},
gab(){if(A.af(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.br.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.cp.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.bo.prototype={
i(a){return"Bad state: "+this.a}}
A.c_.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cM(s)+"."}}
A.ci.prototype={
i(a){return"Out of Memory"},
gO(){return null},
$iq:1}
A.bn.prototype={
i(a){return"Stack Overflow"},
gO(){return null},
$iq:1}
A.dH.prototype={
i(a){return"Exception: "+this.a}}
A.c1.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.e.bc(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.c.prototype={
M(a,b){var s,r,q=this.gt(this)
if(!q.k())return""
s=J.ah(q.gl())
if(!q.k())return s
if(b.length===0){r=s
do r+=J.ah(q.gl())
while(q.k())}else{r=s
do r=r+b+J.ah(q.gl())
while(q.k())}return r.charCodeAt(0)==0?r:r},
gm(a){var s,r=this.gt(this)
for(s=0;r.k();)++s
return s},
i(a){return A.hG(this,"(",")")}}
A.U.prototype={
i(a){return"MapEntry("+A.d(this.a)+": "+A.d(this.b)+")"}}
A.D.prototype={
gu(a){return A.j.prototype.gu.call(this,0)},
i(a){return"null"}}
A.j.prototype={$ij:1,
C(a,b){return this===b},
gu(a){return A.bk(this)},
i(a){return"Instance of '"+A.ck(this)+"'"},
gv(a){return A.jp(this)},
toString(){return this.i(this)}}
A.cC.prototype={
i(a){return""},
$iad:1}
A.bp.prototype={
gm(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.cS.prototype={
i(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.ec.prototype={
$1(a){return this.a.am(this.b.h("0/?").a(a))},
$S:4}
A.ed.prototype={
$1(a){if(a==null)return this.a.b1(new A.cS(a===undefined))
return this.a.b1(a)},
$S:4}
A.e1.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(A.fF(a))return a
s=this.a
a.toString
if(s.ap(a))return s.j(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.eP(A.ac(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.a2(r,0,!0)}if(a instanceof RegExp)throw A.f(A.aX("structured clone of RegExp",null))
if(a instanceof Promise)return A.eN(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.em(p,p)
s.B(0,a,o)
n=Object.keys(a)
m=[]
for(s=n.length,l=0;l<n.length;n.length===s||(0,A.a7)(n),++l)m.push(A.fN(n[l]))
for(k=0;k<n.length;++k){j=n[k]
if(!(k<m.length))return A.k(m,k)
i=m[k]
if(j!=null)o.B(0,i,this.$1(a[j]))}return o}if(a instanceof Array){h=a
o=[]
s.B(0,a,o)
g=A.af(a.length)
for(k=0;k<g;++k){if(!(k<h.length))return A.k(h,k)
o.push(this.$1(h[k]))}return o}return a},
$S:13}
A.M.prototype={
bn(){return"Status."+this.b}}
A.dr.prototype={
$1(a){return t.D.a(a).b===this.a},
$S:14}
A.ds.prototype={
$0(){return B.i},
$S:15}
A.bW.prototype={}
A.cI.prototype={
$1(a){return typeof a=="string"&&B.e.b9(a).length!==0?a:null},
$S:16}
A.bX.prototype={
ga_(){var s=this.b,r=this.a
return s==null?r:r+" ("+s+")"},
gH(){var s=this.ga_(),r=A.Y("[^a-z0-9]+",!0)
s=A.m(s.toLowerCase(),r,"-")
r=A.Y("^-+|-+$",!0)
return A.m(s,r,"")}}
A.e4.prototype={
$1(a){var s=t.d.a(a).b
if(0>=s.length)return A.k(s,0)
s=s[0]
s.toString
return A.fP(A.m(s,"\u2212","-"))},
$S:17}
A.ea.prototype={
$1(a){return B.e.b6(B.c.i(a),2,"0")},
$S:18}
A.ai.prototype={}
A.E.prototype={
I(a,b,c,d,e,f,g){var s=this,r=d==null?s.a:d,q=B.c.A(B.c.n(a==null?s.b:a),-15,15),p=B.b.A(c==null?s.c:c,500,15e3),o=B.c.A(B.c.n(b==null?s.d:b),-15,15),n=B.b.A(g==null?s.e:g,35,1000),m=B.c.A(B.c.n(f==null?s.f:f),-15,15)
return new A.E(r,q,p,o,n,m,B.c.A(B.c.n(e==null?s.r:e),-15,15))},
b2(a){var s=null
return this.I(s,s,s,a,s,s,s)},
bG(a){var s=null
return this.I(s,s,s,s,a,s,s)},
bH(a){var s=null
return this.I(s,s,s,s,s,a,s)},
bI(a){var s=null
return this.I(s,s,s,s,s,s,a)},
bE(a){var s=null
return this.I(s,a,s,s,s,s,s)},
bF(a){var s=null
return this.I(s,s,a,s,s,s,s)},
bD(a){var s=null
return this.I(a,s,s,s,s,s,s)},
E(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=A.w([],t.q)
if(a3.a){s=Math.cos(0.005235987755982988)
r=Math.sin(0.005235987755982988)/1.4142
q=1+s
p=q/2
a4.push(new A.ai(p,-q,p,1+r,-2*s,1-r))}q=a3.r
if(q!==0){o=A.fI(80,q)
n=o.a
s=o.b
m=o.c
q=n+1
p=n-1
l=p*s
k=q-l
j=q*s
l=q+l
a4.push(new A.ai(n*(k+m),2*n*(p-j),n*(k-m),l+m,-2*(p+j),l-m))}q=a3.f
if(q!==0)a4.push(A.fV(a3.e,q))
q=a3.d
if(q!==0)a4.push(A.fV(a3.c,q))
q=a3.b
if(q!==0){o=A.fI(12e3,q)
n=o.a
s=o.b
m=o.c
q=n+1
p=n-1
l=p*s
k=q+l
j=q*s
l=q-l
a4.push(new A.ai(n*(k+m),-2*n*(p+j),n*(k-m),l+m,2*(p-j),l-m))}q=a4.length
i=6.283185307179586*a5/96e3
p=2*i
h=0
g=0
for(;g<a4.length;a4.length===q||(0,A.a7)(a4),++g){f=a4[g]
e=Math.cos(i)
d=Math.cos(p)
c=Math.sin(i)
b=Math.sin(p)
l=f.b
k=f.c
a=f.a+l*e+k*d
a0=l*c+k*b
k=f.e
l=f.f
a1=f.d+k*e+l*d
a2=k*c+l*b
h+=10*Math.log((a*a+a0*a0)/(a1*a1+a2*a2))/2.302585092994046}return h},
C(a,b){var s=this
if(b==null)return!1
return b instanceof A.E&&b.a===s.a&&b.b===s.b&&b.c===s.c&&b.d===s.d&&b.e===s.e&&b.f===s.f&&b.r===s.r},
gu(a){var s=this
return A.cU(s.a,s.b,s.c,s.d,s.e,s.f,s.r)}}
A.dt.prototype={
b4(a,b){var s,r,q,p,o
for(s=this.a,r=0,q=1/0,p=0;p<s.length;++p){o=Math.abs(Math.log(s[p]/b))
if(o<q){q=o
r=p}}return r}}
A.du.prototype={
$1(a){return Math.abs(Math.log(this.a/A.ez(a))/0.6931471805599453)>0.020833333333333332},
$S:20}
A.cP.prototype={
be(){this.c.addEventListener("click",A.ax(new A.cQ(this)))},
N(){var s=0,r=A.j0(t.H),q=1,p=[],o=this,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
var $async$N=A.je(function(a2,a3){if(a2===1){p.push(a3)
s=q}for(;;)switch(s){case 0:q=3
i=v.G
s=6
return A.fy(A.eN(A.b(i.fetch("api/channels.json")),t.m),$async$N)
case 6:n=a3
if(!A.ey(n.ok)){l=A.dq("status")
throw A.f(l)}h=t.X
g=t.f
a0=g
a1=A
s=7
return A.fy(A.eN(A.b(n.json()),h),$async$N)
case 7:m=a0.a(a1.fN(a3))
l=A.w([],t.A)
for(f=t.j.a(J.eR(m,"channels")),e=f.length,d=t.N,c=0;c<f.length;f.length===e||(0,A.a7)(f),++c){k=f[c]
J.he(l,A.hn(g.a(k).L(0,d,h)))}j=l
if(J.eh(j)===0){l=A.dq("empty")
throw A.f(l)}o.a.hidden=!0
l=A.o(A.b(i.document).getElementById("sim-body"))
l.toString
l.hidden=!1
l=J.eR(m,"generated")
A.i_(j,A.d(l==null?"":l)).az()
q=1
s=5
break
case 3:q=2
a=p.pop()
o.b.textContent="The channel data didn\u2019t load. Check your connection, then try again."
o.c.hidden=!1
s=5
break
case 2:s=1
break
case 5:return A.iz(null,r)
case 1:return A.iy(p.at(-1),r)}})
return A.iA($async$N,r)}}
A.cQ.prototype={
$0(){var s=this.a
s.c.hidden=!0
s.b.textContent="Loading the channels\u2026"
s.N()},
$S:1}
A.cY.prototype={
az(){var s,r,q,p,o,n=this,m={}
n.bq()
s=v.G
r=A.o(A.b(s.document).getElementById("lm-freq-ticks"))
r.toString
q=n.c
p=t.i
n.b_(r,q,B.C,A.en([35,250,1000],p))
r=A.o(A.b(s.document).getElementById("hm-freq-ticks"))
r.toString
o=n.d
n.b_(r,o,B.J,A.en([500,1000,4000,15e3],p))
p=n.dx
p.setAttribute("max",""+(q.a.length-1))
q=n.cy
q.setAttribute("max",""+(o.a.length-1))
n.w.addEventListener("change",A.ax(new A.dc(n)))
n.ay.addEventListener("click",A.ax(new A.dd(n)))
o=new A.dn(n)
o.$2(n.CW,new A.de())
o.$2(q,new A.df(n))
o.$2(n.db,new A.dg())
o.$2(p,new A.dh(n))
o.$2(n.dy,new A.di())
o.$2(n.cx,new A.dj())
n.ax.addEventListener("click",A.ax(new A.dk(n)))
m.a=!1
A.b(s.window).addEventListener("resize",A.ax(new A.dl(m,n)))
m=n.a6(B.e.av(A.G(A.b(A.b(s.window).location).hash),"#",""))
n.a7(m==null?B.a.gS(n.a):m,!1)
A.b(s.window).addEventListener("hashchange",A.ax(new A.dm(n)))},
a6(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.a7)(s),++q){p=s[q]
o=p.b
n=p.a
o=o==null?n:n+" ("+o+")"
n=A.Y("[^a-z0-9]+",!0)
o=A.m(o.toLowerCase(),n,"-")
n=A.Y("^-+|-+$",!0)
if(A.m(o,n,"")===a)return p}return null},
bq(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="&amp;",e="&lt;",d="&gt;",c="&quot;"
for(s=this.a,r=s.length,q=null,p=0,o="";p<s.length;s.length===r||(0,A.a7)(s),++p){n=s[p]
m=n.c
if(m!==q){if(q!=null)o+="</optgroup>"
l=A.m(m,"&",f)
l=A.m(l,"<",e)
l=A.m(l,">",d)
o+='<optgroup label="'+A.m(l,'"',c)+'">'
q=m}l=n.d
k=l===B.j?"":" \u2014 "+l.c
l=n.b
j=l==null
i=n.a
h=j?i:i+" ("+l+")"
g=A.Y("[^a-z0-9]+",!0)
h=A.m(h.toLowerCase(),g,"-")
g=A.Y("^-+|-+$",!0)
h=A.m(h,g,"")
h=A.m(h,"&",f)
h=A.m(h,"<",e)
h=A.m(h,">",d)
h=A.m(h,'"',c)
l=j?i:i+" ("+l+")"
l=A.m(l,"&",f)
l=A.m(l,"<",e)
l=A.m(l,">",d)
l=A.m(l,'"',c)
j=A.m(k,"&",f)
j=A.m(j,"<",e)
j=A.m(j,">",d)
o+='<option value="'+h+'">'+l+A.m(j,'"',c)+"</option>"}s=q!=null?o+"</optgroup>":o
this.w.innerHTML=s.charCodeAt(0)==0?s:s},
b_(a,b,c,d){var s,r,q,p,o,n
t.w.a(c)
t.Y.a(d)
s=A.w([],t.s)
for(r=0;r<7;++r){q=c[r]
p=d.ao(0,q)?"":"minor"
o=q<1000?""+B.c.n(q):""+B.b.n(q/1000)+"k"
o=A.m(o,"&","&amp;")
o=A.m(o,"<","&lt;")
o=A.m(o,">","&gt;")
s.push('<span class="'+p+'">'+A.m(o,'"',"&quot;")+"</span>")}a.innerHTML=B.a.b5(s)
n=A.o(a.firstElementChild)
for(s=b.a,r=0;r<7;++r){q=c[r]
p=n==null
if(!p)A.b(n.style).setProperty("--p",B.b.a1(Math.log(q/B.a.gS(s))/Math.log(B.a.gbP(s)/B.a.gS(s)),4))
n=p?null:A.o(n.nextElementSibling)}},
a7(a,b){var s,r,q=this
q.f=a
q.w.value=a.gH()
s=q.e.j(0,a.gH())
r=v.G
A.b(A.b(r.window).history).replaceState(null,"",A.G(A.b(A.b(r.window).location).pathname)+A.G(A.b(A.b(r.window).location).search)+"#"+a.gH())
q.bB()
q.Q.textContent="Starting point \xb7 "+a.d.c
r=s==null
q.aW(r?a.f:s,!0)
if(!b)r=q.aa()
else r=!r&&!s.C(0,a.f)?a.ga_()+": your earlier changes are back. "+q.aa():a.ga_()+": at the starting point."
q.at.textContent=r},
aW(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.r=a
s=i.f
s===$&&A.I()
i.e.B(0,s.gH(),a)
s=i.r
r=i.f.f
q=s.a
i.ay.setAttribute("aria-checked",""+q)
p=q?"IN":"OUT"
i.ch.textContent=p
p=r.a
o=p?"IN":"OUT"
if(q===p)q=null
else{p="switched "+(q?"in":"out")
q=p}i.Y("hpf-was","Start "+o,q)
q=s.b
i.U(i.CW,"hf-gain-out",q)
o=s.r
i.U(i.cx,"lf-gain-out",o)
p=s.d
i.U(i.db,"hm-gain-out",p)
n=s.f
i.U(i.dy,"lm-gain-out",n)
m=s.c
i.aO(i.cy,"hm-freq-out",i.d,m)
s=s.e
i.aO(i.dx,"lm-freq-out",i.c,s)
l=r.b
k=A.a6(l)
q=l===q?null:A.a6(q-l)+" dB"
i.Y("hf-was","Start "+(k+" dB"),q)
q=r.r
k=A.a6(q)
q=q===o?null:A.a6(o-q)+" dB"
i.Y("lf-was","Start "+(k+" dB"),q)
i.aX("hm-was",r.c,r.d,m,p)
i.aX("lm-was",r.e,r.f,s,n)
i.aM()
if(!b){j=i.aa()
s=i.at
if(A.G(s.textContent)!==j)s.textContent=j}},
aj(a){return this.aW(a,!1)},
bB(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="a practitioner",e=this.f
e===$&&A.I()
s=e.e
r=new A.bs(A.w([s.b,s.c],t.r),t.a).M(0,", ")
q=A.jx(this.b)
p=q==null?"":" Status as of "+q+"."
o=e.d
switch(o.a){case 0:n=A.P(r.length===0?f:r)
m=s.e
l="Signed by "+n+", checked "+A.P(m==null?"":m)+". A starting point to work from; the room still decides."
break
case 2:n=A.P(r.length===0?f:r)
m=s.e
l="Signed by "+n+" on "+A.P(m==null?"an earlier date":m)+", but its shelf life has run out. Re-check it in a room before you work from it."
break
case 1:if(s.a==="model"){n=s.f
n="A model"+(n==null?"":" ("+A.P(n)+")")+" proposed these values."}else n="These values are proposed."
l=n+" No practitioner has checked them at a console. Treat the starting point as a guess to test at soundcheck."
break
case 3:n=s.w
k=n==null?"A practitioner":A.P(n)
n=s.y
j=n==null?"":" on "+A.P(n)
n=s.x
i=n==null?"":": "+A.P(n)
l=k+" turned these values down"+j+i+" They are loaded so you can see what was tried. Don\u2019t work from them."
break
default:l=null}if(o===B.i&&s.r!=null){n=s.r
n.toString
h='<details class="sim-why"><summary>Why it was proposed</summary><p>'+A.P(n)+"</p></details>"}else h=""
e=e.r
if(e.a===0)g=""
else{n=A.x(e).h("ba<1,2>")
g='<p class="sim-range">This record gives a range for '+A.f4(new A.ba(e,n),n.h("h(c.E)").a(new A.da()),n.h("c.E"),t.N).M(0," and ")+". The starting point uses the low end, as the channel list draws it.</p>"}e=this.x
e.setAttribute("data-status",o.b)
e.innerHTML='<span class="mark">'+A.d(B.L.j(0,o))+o.c+"</span><p>"+A.d(l)+A.P(p)+"</p>"+h+g},
aa(){var s,r,q,p,o=this.r
o===$&&A.I()
s=this.f
s===$&&A.I()
r=s.f
s=A.w([],t.s)
if(o.a!==r.a)s.push("HPF")
if(o.b!==r.b)s.push("HF")
q=o.d
if(q===r.d)q=q!==0&&o.c!==r.c
else q=!0
if(q)s.push("HM")
q=o.f
if(q===r.f)q=q!==0&&o.e!==r.e
else q=!0
if(q)s.push("LM")
if(o.r!==r.r)s.push("LF")
p=s.length
if(p===0)return"At the starting point."
return""+p+" of 5 bands changed from the starting point."},
U(a,b,c){var s,r=""+c
if(A.G(a.value)!==r)a.value=r
a.setAttribute("aria-valuetext",A.a6(c)+" dB")
s=(c+15)/30*100
A.b(a.style).setProperty("--a",A.d(Math.min(50,s))+"%")
A.b(a.style).setProperty("--b",A.d(Math.max(50,s))+"%")
r=A.o(A.b(v.G.document).getElementById(b))
r.toString
r.innerHTML=A.a6(c)+'<span class="u">\u2009dB</span>'},
aO(a,b,c,d){var s,r,q,p,o=""+c.b4(0,d)
if(A.G(a.value)!==o)a.value=o
a.setAttribute("aria-valuetext",A.bS(d))
A.b(a.style).setProperty("--a","0%")
A.b(a.style).setProperty("--b",B.b.a1(c.b4(0,d)/(c.a.length-1)*100,2)+"%")
s=A.bS(d).split(" ")
r=s.length
if(0>=r)return A.k(s,0)
q=s[0]
if(1>=r)return A.k(s,1)
p=s[1]
r=A.o(A.b(v.G.document).getElementById(b))
r.toString
r.innerHTML=q+'<span class="u">\u2009'+p+"</span>"},
aX(a,b,c,d,e){var s=c===0,r=s?"Start flat, 0 dB":"Start "+A.bS(b)+", "+(A.a6(c)+" dB"),q=A.w([],t.s)
if(e!==c)q.push(A.a6(e-c)+" dB")
if(!s&&e!==0&&d!==b)q.push(A.jB(b,d))
this.Y(a,r,q.length===0?null:B.a.M(q,", "))},
Y(a,b,c){var s=c==null?'<span class="same">same as start</span>':'<span class="delta"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1 9 5 5 9 1 5z"/></svg>Changed: '+A.P(c)+"</span>",r=A.o(A.b(v.G.document).getElementById(a))
r.toString
r.innerHTML='<span class="start">'+A.P(b)+"</span> "+s},
aM(){var s,r,q,p,o,n,m,l,k,j,i=this,h='<text class="ax" x="',g=Math.max(220,A.af(i.y.clientWidth)),f=g<600?140:200,e=B.b.A(g*0.48,f,320),d=g-40-10,c=e-10-28,b=new A.d1(d),a=new A.d2(c),a0=new A.d_(),a1=new A.d0(a0,b,a),a2=new A.bp("")
a2.a='<defs><clipPath id="sim-clip"><rect x="40" y="10" width="'+A.d(a0.$1(d))+'" height="'+A.d(a0.$1(c))+'"/></clipPath></defs>'
for(f=10+c,s=0;s<26;++s){r=B.I[s]
q=r===100||r===1000||r===1e4?"g-major":"g-minor"
q='<line class="'+q+'" x1="'+A.d(a0.$1(b.$1(r)))+'" x2="'+A.d(a0.$1(b.$1(r)))+'" y1="10" y2="'+A.d(a0.$1(f))+'"/>'
a2.a+=q}p=d<420?B.D:B.K
for(f=p.length,q=e-8,s=0;s<f;++s){r=p[s]
o=r<1000?""+B.c.n(r):""+B.b.n(r/1000)+"k"
n=h+A.d(a0.$1(b.$1(r)))+'" y="'+A.d(a0.$1(q))+'" text-anchor="middle">'+o+"</text>"
a2.a+=n}f=h+A.d(a0.$1(34))+'" y="'+A.d(a0.$1(q))+'" text-anchor="end">Hz</text>'
a2.a+=f
for(f=!(c>=180),q=40+d,s=0;s<7;++s){m=B.H[s]
n=m===0?"g-zero":"g-minor"
n='<line class="'+n+'" x1="40" x2="'+A.d(a0.$1(q))+'" y1="'+A.d(a0.$1(a.$1(m)))+'" y2="'+A.d(a0.$1(a.$1(m)))+'"/>'
a2.a+=n
if(!f||B.c.aB(m,10)===0){n=A.d(a0.$1(34))
l=a.$1(m)
if(typeof l!=="number")return l.bT()
l=h+n+'" y="'+A.d(a0.$1(l+5))+'" text-anchor="end">'+A.a6(B.c.n(m))+"</text>"
a2.a+=l}}f=i.r
f===$&&A.I()
k=a1.$1(f)
f=i.f
f===$&&A.I()
j=a1.$1(f.f)
a2.a+='<g clip-path="url(#sim-clip)">'
q='<path class="c-area" d="'+k+"L"+A.d(a0.$1(q))+","+A.d(a0.$1(a.$1(0)))+"L40,"+A.d(a0.$1(a.$1(0)))+'Z"/>'
q=(a2.a+=q)+('<path class="c-start" d="'+j+'"/>')
a2.a=q
a2.a=q+('<path class="c-live" d="'+k+'"/>')
q=new A.cZ(i,a2,a0,b,a)
if(i.r.a)q.$2("hpf",80)
if(i.r.r!==0)q.$2("lf",50)
f=i.r
if(f.f!==0)q.$2("lm",f.e)
f=i.r
if(f.d!==0)q.$2("hm",f.c)
if(i.r.b!==0)q.$2("hf",12e3)
a2.a+="</g>"
f=i.z
f.setAttribute("viewBox","0 0 "+A.d(a0.$1(g))+" "+A.d(a0.$1(e)))
f.setAttribute("width",a0.$1(g))
f.setAttribute("height",a0.$1(e))
q=a2.a
f.innerHTML=q.charCodeAt(0)==0?q:q
i.bz()},
ad(a){var s,r,q,p,o,n,m,l,k,j,i
t.e.a(a)
s=new A.d3()
for(r=0,q=1;q<=160;++q){p=a.$1(s.$1(q))
o=a.$1(s.$1(r))
if(typeof p!=="number")return p.ba()
if(typeof o!=="number")return A.fT(o)
if(p>o)r=q}n=Math.max(0,r-1)
m=Math.min(160,r+1)
for(l=0;l<40;++l){p=(m-n)/3
k=n+p
j=m-p
p=a.$1(s.$1(k))
o=a.$1(s.$1(j))
if(typeof p!=="number")return p.bV()
if(typeof o!=="number")return A.fT(o)
if(p<o)n=k
else m=j}i=s.$1((n+m)/2)
return new A.a5(a.$1(i),i)},
bz(){var s,r,q,p,o,n,m,l,k=this,j=k.r
j===$&&A.I()
s=j.b2(!1)
j=k.f
j===$&&A.I()
r=j.f
q=k.ad(new A.d5(s))
p=k.ad(new A.d6(s))
o=k.ad(new A.d7(k,r))
j=new A.d4()
n=new A.d9()
m=n.$2("Biggest EQ boost",q.a<0.05?"None":j.$2(q,s.gb7()))
l=n.$2("Biggest EQ cut",p.a<0.05?"None":j.$2(p,s.gb7()))
k.as.innerHTML=B.a.b5(A.w([m,l,n.$2("Furthest from the start",o.a<0.05?"Same as the start":j.$2(o,new A.d8(k,r)))],t.s))}}
A.dc.prototype={
$0(){var s=this.a,r=s.a6(A.G(s.w.value))
r.toString
return s.a7(r,!0)},
$S:0}
A.dd.prototype={
$0(){var s=this.a,r=s.r
r===$&&A.I()
return s.aj(r.b2(!r.a))},
$S:0}
A.dn.prototype={
$2(a,b){a.addEventListener("input",A.ax(new A.dp(this.a,t.x.a(b),a)))},
$S:33}
A.dp.prototype={
$0(){var s,r=this.a,q=r.r
q===$&&A.I()
s=A.f9(A.G(this.c.value),null)
if(s==null)s=0
return r.aj(this.b.$2(q,s))},
$S:0}
A.de.prototype={
$2(a,b){return a.bD(b)},
$S:3}
A.df.prototype={
$2(a,b){var s=this.a.d.a,r=B.c.A(b,0,s.length-1)
if(!(r>=0&&r<s.length))return A.k(s,r)
return a.bF(s[r])},
$S:3}
A.dg.prototype={
$2(a,b){return a.bE(b)},
$S:3}
A.dh.prototype={
$2(a,b){var s=this.a.c.a,r=B.c.A(b,0,s.length-1)
if(!(r>=0&&r<s.length))return A.k(s,r)
return a.bI(s[r])},
$S:3}
A.di.prototype={
$2(a,b){return a.bH(b)},
$S:3}
A.dj.prototype={
$2(a,b){return a.bG(b)},
$S:3}
A.dk.prototype={
$0(){var s,r,q=this.a,p=q.r
p===$&&A.I()
s=q.f
s===$&&A.I()
r=p.C(0,s.f)
q.aj(q.f.f)
p=r?"Already at the starting point.":"Back at the starting point for "+q.f.ga_()+"."
q.at.textContent=p},
$S:1}
A.dl.prototype={
$0(){var s=this.a
if(s.a)return
s.a=!0
A.af(v.G.requestAnimationFrame(A.fB(new A.db(s,this.b))))},
$S:1}
A.db.prototype={
$1(a){A.ez(a)
this.a.a=!1
this.b.aM()},
$S:23}
A.dm.prototype={
$0(){var s,r,q=this.a,p=v.G,o=q.a6(B.e.av(A.G(A.b(A.b(p.window).location).hash),"#",""))
if(o==null){s=A.b(A.b(p.window).history)
r=A.G(A.b(A.b(p.window).location).pathname)
p=A.G(A.b(A.b(p.window).location).search)
q=q.f
q===$&&A.I()
s.replaceState(null,"",r+p+"#"+q.gH())}else{p=o.gH()
s=q.f
s===$&&A.I()
if(p!==s.gH())q.a7(o,!0)}},
$S:1}
A.da.prototype={
$1(a){t.J.a(a)
return a.a+" ("+A.P(a.b)+")"},
$S:24}
A.d1.prototype={
$1(a){return 40+Math.log(a/20)/Math.log(1000)*this.a},
$S:2}
A.d2.prototype={
$1(a){return 10+(1-(B.b.A(a,-22,22)+18)/36)*this.a},
$S:2}
A.d_.prototype={
$1(a){return B.b.a1(a,1)},
$S:25}
A.d0.prototype={
$1(a){var s,r,q,p,o,n=A.w([],t.s)
for(s=this.a,r=this.b,q=this.c,p=0;p<=180;++p){o=20*Math.pow(1000,p/180)
B.a.q(n,A.d(s.$1(r.$1(o)))+","+A.d(s.$1(q.$1(a.E(o)))))}return"M"+B.a.M(n,"L")},
$S:26}
A.cZ.prototype={
$2(a,b){var s=this,r=s.b,q=s.c,p=A.d(q.$1(s.d.$1(b))),o=s.a.r
o===$&&A.I()
o='<circle class="c-dot '+a+'" cx="'+p+'" cy="'+A.d(q.$1(s.e.$1(o.E(b))))+'" r="5"/>'
r.a+=o
return null},
$S:27}
A.d3.prototype={
$1(a){return 25*Math.pow(640,a/160)},
$S:28}
A.d5.prototype={
$1(a){return this.a.E(a)},
$S:2}
A.d6.prototype={
$1(a){return-this.a.E(a)},
$S:2}
A.d7.prototype={
$1(a){var s=this.a.r
s===$&&A.I()
return Math.abs(s.E(a)-this.b.E(a))},
$S:2}
A.d4.prototype={
$2(a,b){var s,r,q
t.e.a(b)
s=a.b
if(s<=25.25)r="at "+A.bS(25)+" and below"
else r=s>=15840?"at "+A.bS(16e3)+" and above":"at "+A.bS(A.fY(s))
q=b.$1(s)
if(typeof q!=="number")return q.aC()
return A.a6(B.b.n(q*10)/10)+" dB "+r},
$S:29}
A.d9.prototype={
$2(a,b){return"<div><dt>"+a+"</dt><dd>"+A.P(b)+"</dd></div>"},
$S:30}
A.d8.prototype={
$1(a){var s=this.a.r
s===$&&A.I()
return s.E(a)-this.b.E(a)},
$S:2}
A.dv.prototype={
az(){var s,r,q=this,p=q.a
if(p==null)return
s=v.G
r=A.cE(A.b(A.b(s.document).documentElement).getAttribute("data-mode"))
q.a4(r==null?"dark":r)
p.addEventListener("click",A.ax(new A.dw(q)))
A.b(A.b(s.window).matchMedia("(prefers-color-scheme: light)")).addEventListener("change",A.fB(new A.dx(q)))},
a4(a){var s,r
A.b(A.b(v.G.document).documentElement).setAttribute("data-mode",a)
s=a==="dark"?"light":"dark"
r=this.b
if(r!=null)r.textContent="Switch to "+s
r=this.a
if(r!=null)r.setAttribute("aria-label","Switch to "+s+" theme")}}
A.dw.prototype={
$0(){var s,r=v.G,q=A.cE(A.b(A.b(r.document).documentElement).getAttribute("data-mode"))==="dark"?"light":"dark"
try{A.b(A.b(r.window).localStorage).setItem("eq-sop-theme",q)}catch(s){}this.a.a4(q)},
$S:1}
A.dx.prototype={
$1(a){var s,r,q
A.b(a)
s=null
try{s=A.cE(A.b(A.b(v.G.window).localStorage).getItem("eq-sop-theme"))}catch(r){}if(s==null){q=A.ey(A.b(A.b(v.G.window).matchMedia("(prefers-color-scheme: light)")).matches)?"light":"dark"
this.a.a4(q)}},
$S:31};(function aliases(){var s=J.ab.prototype
s.bd=s.i})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._static_0,p=hunkHelpers._instance_1u
s(J,"iO","eZ",32)
r(A,"jf","i7",5)
r(A,"jg","i8",5)
r(A,"jh","i9",5)
q(A,"fL","j9",0)
p(A.E.prototype,"gb7","E",2)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.j,null)
q(A.j,[A.ek,J.c4,A.bm,J.aY,A.c,A.aZ,A.A,A.a8,A.q,A.cW,A.bd,A.be,A.bt,A.J,A.Z,A.aD,A.bB,A.dy,A.cT,A.b1,A.bJ,A.cO,A.bc,A.bb,A.aF,A.bC,A.cs,A.cn,A.cB,A.V,A.cx,A.cD,A.dU,A.ct,A.Q,A.cv,A.as,A.F,A.cu,A.cz,A.dA,A.by,A.aJ,A.cy,A.au,A.v,A.a2,A.dG,A.ci,A.bn,A.dH,A.c1,A.U,A.D,A.cC,A.bp,A.cS,A.bW,A.bX,A.ai,A.E,A.dt,A.cP,A.cY,A.dv])
q(J.c4,[J.c6,J.b4,J.b6,J.b5,J.b7,J.aE,J.a9])
q(J.b6,[J.ab,J.t,A.aH,A.bh])
q(J.ab,[J.cj,J.ar,J.aa])
r(J.c5,A.bm)
r(J.cN,J.t)
q(J.aE,[J.b3,J.c7])
q(A.c,[A.aK,A.i,A.ap,A.bs,A.bA,A.cr,A.cA])
r(A.aj,A.aK)
r(A.bv,A.aj)
q(A.A,[A.ak,A.an,A.bw])
q(A.a8,[A.bZ,A.bY,A.co,A.e6,A.e8,A.dD,A.dC,A.dY,A.dQ,A.cK,A.cL,A.ec,A.ed,A.e1,A.dr,A.cI,A.e4,A.ea,A.du,A.db,A.da,A.d1,A.d2,A.d_,A.d0,A.d3,A.d5,A.d6,A.d7,A.d8,A.dx])
q(A.bZ,[A.cJ,A.e7,A.dZ,A.e0,A.dR,A.cR,A.dn,A.de,A.df,A.dg,A.dh,A.di,A.dj,A.cZ,A.d4,A.d9])
q(A.q,[A.b9,A.a3,A.c8,A.cq,A.cl,A.cw,A.bU,A.X,A.br,A.cp,A.bo,A.c_])
r(A.b0,A.ap)
q(A.Z,[A.aM,A.aN])
r(A.a5,A.aM)
r(A.bH,A.aN)
q(A.aD,[A.b_,A.b2])
r(A.bj,A.a3)
q(A.co,[A.cm,A.aC])
q(A.i,[A.ao,A.ba,A.bx])
r(A.b8,A.an)
q(A.bh,[A.c9,A.aI])
q(A.aI,[A.bD,A.bF])
r(A.bE,A.bD)
r(A.bf,A.bE)
r(A.bG,A.bF)
r(A.bg,A.bG)
q(A.bf,[A.ca,A.cb])
q(A.bg,[A.cc,A.cd,A.ce,A.cf,A.cg,A.bi,A.ch])
r(A.bK,A.cw)
q(A.bY,[A.dE,A.dF,A.dV,A.dI,A.dM,A.dL,A.dK,A.dJ,A.dP,A.dO,A.dN,A.dB,A.e_,A.ds,A.cQ,A.dc,A.dd,A.dp,A.dk,A.dl,A.dm,A.dw])
r(A.bu,A.cv)
r(A.bz,A.bw)
r(A.bI,A.aJ)
r(A.at,A.bI)
q(A.X,[A.bl,A.c3])
r(A.M,A.dG)
s(A.bD,A.v)
s(A.bE,A.J)
s(A.bF,A.v)
s(A.bG,A.J)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",e:"double",H:"num",h:"String",a_:"bool",D:"Null",p:"List",j:"Object",T:"Map",u:"JSObject"},mangledNames:{},types:["~()","D()","e(e)","E(E,a)","~(@)","~(~())","D(@)","a(h?)","~(j?,j?)","~(a,@)","D(j,ad)","@(@)","@(h)","j?(j?)","a_(M)","M()","h?(j?)","e(aq)","h(a)","@(@,h)","a_(e)","D(~())","D(@,ad)","D(e)","h(U<h,h>)","h(e)","h(E)","~(h,e)","e(H)","h(+(e,e),e(e))","h(h,h)","D(u)","a(@,@)","~(u,E(E,a))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.a5&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.bH&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.ir(v.typeUniverse,JSON.parse('{"cj":"ab","ar":"ab","aa":"ab","jO":"aH","c6":{"a_":[],"l":[]},"b4":{"l":[]},"b6":{"u":[]},"ab":{"u":[]},"t":{"p":["1"],"i":["1"],"u":[],"c":["1"]},"c5":{"bm":[]},"cN":{"t":["1"],"p":["1"],"i":["1"],"u":[],"c":["1"]},"aY":{"z":["1"]},"aE":{"e":[],"H":[],"S":["H"]},"b3":{"e":[],"a":[],"H":[],"S":["H"],"l":[]},"c7":{"e":[],"H":[],"S":["H"],"l":[]},"a9":{"h":[],"S":["h"],"cV":[],"l":[]},"aK":{"c":["2"]},"aZ":{"z":["2"]},"aj":{"aK":["1","2"],"c":["2"],"c.E":"2"},"bv":{"aj":["1","2"],"aK":["1","2"],"i":["2"],"c":["2"],"c.E":"2"},"ak":{"A":["3","4"],"T":["3","4"],"A.K":"3","A.V":"4"},"b9":{"q":[]},"i":{"c":["1"]},"bd":{"z":["1"]},"ap":{"c":["2"],"c.E":"2"},"b0":{"ap":["1","2"],"i":["2"],"c":["2"],"c.E":"2"},"be":{"z":["2"]},"bs":{"c":["1"],"c.E":"1"},"bt":{"z":["1"]},"a5":{"aM":[],"Z":[]},"bH":{"aN":[],"Z":[]},"aD":{"T":["1","2"]},"b_":{"aD":["1","2"],"T":["1","2"]},"bA":{"c":["1"],"c.E":"1"},"bB":{"z":["1"]},"b2":{"aD":["1","2"],"T":["1","2"]},"bj":{"a3":[],"q":[]},"c8":{"q":[]},"cq":{"q":[]},"bJ":{"ad":[]},"a8":{"al":[]},"bY":{"al":[]},"bZ":{"al":[]},"co":{"al":[]},"cm":{"al":[]},"aC":{"al":[]},"cl":{"q":[]},"an":{"A":["1","2"],"T":["1","2"],"A.K":"1","A.V":"2"},"ao":{"i":["1"],"c":["1"],"c.E":"1"},"bc":{"z":["1"]},"ba":{"i":["U<1,2>"],"c":["U<1,2>"],"c.E":"U<1,2>"},"bb":{"z":["U<1,2>"]},"b8":{"an":["1","2"],"A":["1","2"],"T":["1","2"],"A.K":"1","A.V":"2"},"aM":{"Z":[]},"aN":{"Z":[]},"aF":{"hY":[],"cV":[]},"bC":{"aq":[],"aG":[]},"cr":{"c":["aq"],"c.E":"aq"},"cs":{"z":["aq"]},"cn":{"aG":[]},"cA":{"c":["aG"],"c.E":"aG"},"cB":{"z":["aG"]},"aH":{"u":[],"l":[]},"bh":{"u":[]},"c9":{"u":[],"l":[]},"aI":{"K":["1"],"u":[]},"bf":{"v":["e"],"p":["e"],"K":["e"],"i":["e"],"u":[],"c":["e"],"J":["e"]},"bg":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"]},"ca":{"v":["e"],"p":["e"],"K":["e"],"i":["e"],"u":[],"c":["e"],"J":["e"],"l":[],"v.E":"e"},"cb":{"v":["e"],"p":["e"],"K":["e"],"i":["e"],"u":[],"c":["e"],"J":["e"],"l":[],"v.E":"e"},"cc":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"cd":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"ce":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"cf":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"cg":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"bi":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"ch":{"v":["a"],"p":["a"],"K":["a"],"i":["a"],"u":[],"c":["a"],"J":["a"],"l":[],"v.E":"a"},"cw":{"q":[]},"bK":{"a3":[],"q":[]},"Q":{"q":[]},"bu":{"cv":["1"]},"F":{"am":["1"]},"bw":{"A":["1","2"],"T":["1","2"]},"bz":{"bw":["1","2"],"A":["1","2"],"T":["1","2"],"A.K":"1","A.V":"2"},"bx":{"i":["1"],"c":["1"],"c.E":"1"},"by":{"z":["1"]},"at":{"aJ":["1"],"f1":["1"],"cX":["1"],"i":["1"],"c":["1"]},"au":{"z":["1"]},"A":{"T":["1","2"]},"aJ":{"cX":["1"],"i":["1"],"c":["1"]},"bI":{"aJ":["1"],"cX":["1"],"i":["1"],"c":["1"]},"a2":{"S":["a2"]},"e":{"H":[],"S":["H"]},"a":{"H":[],"S":["H"]},"p":{"i":["1"],"c":["1"]},"H":{"S":["H"]},"aq":{"aG":[]},"h":{"S":["h"],"cV":[]},"bU":{"q":[]},"a3":{"q":[]},"X":{"q":[]},"bl":{"q":[]},"c3":{"q":[]},"br":{"q":[]},"cp":{"q":[]},"bo":{"q":[]},"c_":{"q":[]},"ci":{"q":[]},"bn":{"q":[]},"cC":{"ad":[]},"hF":{"p":["a"],"i":["a"],"c":["a"]},"i5":{"p":["a"],"i":["a"],"c":["a"]},"i4":{"p":["a"],"i":["a"],"c":["a"]},"hD":{"p":["a"],"i":["a"],"c":["a"]},"i2":{"p":["a"],"i":["a"],"c":["a"]},"hE":{"p":["a"],"i":["a"],"c":["a"]},"i3":{"p":["a"],"i":["a"],"c":["a"]},"hA":{"p":["e"],"i":["e"],"c":["e"]},"hB":{"p":["e"],"i":["e"],"c":["e"]}}'))
A.iq(v.typeUniverse,JSON.parse('{"aI":1,"bI":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aS
return{t:s("Q"),U:s("S<@>"),k:s("a2"),O:s("i<@>"),C:s("q"),Z:s("al"),V:s("c<@>"),q:s("t<ai>"),A:s("t<bX>"),G:s("t<j>"),s:s("t<h>"),n:s("t<e>"),b:s("t<@>"),r:s("t<h?>"),T:s("b4"),m:s("u"),g:s("aa"),p:s("K<@>"),w:s("p<e>"),j:s("p<@>"),J:s("U<h,h>"),f:s("T<@,@>"),P:s("D"),K:s("j"),W:s("jP"),h:s("+()"),d:s("aq"),Y:s("cX<e>"),l:s("ad"),D:s("M"),N:s("h"),E:s("E"),x:s("E(E,a)"),R:s("l"),c:s("a3"),B:s("ar"),a:s("bs<h>"),_:s("F<@>"),dd:s("bz<j?,j?>"),y:s("a_"),bG:s("a_(j)"),i:s("e"),e:s("e(e)"),z:s("@"),bd:s("@()"),v:s("@(j)"),Q:s("@(j,ad)"),S:s("a"),bc:s("am<D>?"),aQ:s("u?"),X:s("j?"),aD:s("h?"),F:s("as<@,@>?"),L:s("cy?"),u:s("a_?"),I:s("e?"),a3:s("a?"),ae:s("H?"),o:s("H"),H:s("~"),M:s("~()"),aS:s("~(a,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.z=J.c4.prototype
B.a=J.t.prototype
B.c=J.b3.prototype
B.b=J.aE.prototype
B.e=J.a9.prototype
B.A=J.aa.prototype
B.B=J.b6.prototype
B.n=J.cj.prototype
B.k=J.ar.prototype
B.q=new A.bW(null,null,null,null,null,null,null,null,null)
B.l=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.r=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.x=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.t=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.w=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.v=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.u=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.m=function(hooks) { return hooks; }

B.y=new A.ci()
B.d=new A.cW()
B.f=new A.dA()
B.h=new A.cC()
B.C=s([35,45,70,180,250,400,1000],t.n)
B.D=s([100,1000,1e4],t.n)
B.O=new A.a5("hf","HF")
B.P=new A.a5("hmD","HM")
B.R=new A.a5("lmD","LM")
B.Q=new A.a5("lf","LF")
B.E=s([B.O,B.P,B.R,B.Q],A.aS("t<+(h,h)>"))
B.j=new A.M("Attested",0,"attested")
B.i=new A.M("Proposed",1,"proposed")
B.o=new A.M("Lapsed",2,"expired")
B.p=new A.M("Rejected",3,"rejected")
B.F=s([B.j,B.i,B.o,B.p],A.aS("t<M>"))
B.G=s([35,45,70,180,250,400,1000,500,700,3000,4000,6000,15e3,40,50,63,80,100,125,160,200,315,630,800,1250,1600,2000,2500,3150,5000,6300,8000,1e4,12500],t.n)
B.a3=s([],t.n)
B.H=s([-15,-10,-5,0,5,10,15],t.n)
B.I=s([30,40,50,60,70,80,90,100,200,300,400,500,600,700,800,900,1000,2000,3000,4000,5000,6000,7000,8000,9000,1e4],t.n)
B.J=s([500,700,1000,3000,4000,6000,15e3],t.n)
B.K=s([50,100,200,500,1000,2000,5000,1e4],t.n)
B.L=new A.b2([B.j,'<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3.2L13 5"/></svg>',B.i,'<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.6" y="3.6" width="8.8" height="8.8" rx="1.4" transform="rotate(45 8 8)"/></svg>',B.o,'<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8.4M8 11h.01"/></svg>',B.p,'<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4.4 4.4l7.2 7.2M11.6 4.4l-7.2 7.2"/></svg>'],A.aS("b2<M,h>"))
B.N={}
B.M=new A.b_(B.N,[],A.aS("b_<h,j?>"))
B.S=A.W("jJ")
B.T=A.W("jK")
B.U=A.W("hA")
B.V=A.W("hB")
B.W=A.W("hD")
B.X=A.W("hE")
B.Y=A.W("hF")
B.Z=A.W("j")
B.a_=A.W("i2")
B.a0=A.W("i3")
B.a1=A.W("i4")
B.a2=A.W("i5")})();(function staticFields(){$.dS=null
$.O=A.w([],t.G)
$.f5=null
$.eU=null
$.eT=null
$.fS=null
$.fJ=null
$.fW=null
$.e2=null
$.e9=null
$.eK=null
$.dT=A.w([],A.aS("t<p<j>?>"))
$.aO=null
$.bQ=null
$.bR=null
$.eC=!1
$.y=B.f})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"jM","h1",()=>A.e5("_$dart_dartClosure"))
s($,"jL","ef",()=>A.e5("_$dart_dartClosure_dartJSInterop"))
s($,"k2","hd",()=>A.w([new J.c5()],A.aS("t<bm>")))
s($,"jR","h3",()=>A.a4(A.dz({
toString:function(){return"$receiver$"}})))
s($,"jS","h4",()=>A.a4(A.dz({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"jT","h5",()=>A.a4(A.dz(null)))
s($,"jU","h6",()=>A.a4(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"jX","h9",()=>A.a4(A.dz(void 0)))
s($,"jY","ha",()=>A.a4(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"jW","h8",()=>A.a4(A.fg(null)))
s($,"jV","h7",()=>A.a4(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"k_","hc",()=>A.a4(A.fg(void 0)))
s($,"jZ","hb",()=>A.a4(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"k0","eQ",()=>A.i6())
s($,"jN","h2",()=>A.Y("^([+-]?\\d{4,6})-?(\\d\\d)-?(\\d\\d)(?:[ T](\\d\\d)(?::?(\\d\\d)(?::?(\\d\\d)(?:[.,](\\d+))?)?)?( ?[zZ]| ?([-+])(\\d\\d)(?::?(\\d\\d))?)?)?$",!0))
s($,"k1","aW",()=>A.cG(B.Z))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.aH,SharedArrayBuffer:A.aH,ArrayBufferView:A.bh,DataView:A.c9,Float32Array:A.ca,Float64Array:A.cb,Int16Array:A.cc,Int32Array:A.cd,Int8Array:A.ce,Uint16Array:A.cf,Uint32Array:A.cg,Uint8ClampedArray:A.bi,CanvasPixelArray:A.bi,Uint8Array:A.ch})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aI.$nativeSuperclassTag="ArrayBufferView"
A.bD.$nativeSuperclassTag="ArrayBufferView"
A.bE.$nativeSuperclassTag="ArrayBufferView"
A.bf.$nativeSuperclassTag="ArrayBufferView"
A.bF.$nativeSuperclassTag="ArrayBufferView"
A.bG.$nativeSuperclassTag="ArrayBufferView"
A.bg.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.jz
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()