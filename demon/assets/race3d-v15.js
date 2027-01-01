var yh=0,Pl=1,Mh=2;var kc=1,ll=2,Cn=3,$n=0,Ve=1,Ce=2,yn=0,Vi=1,Dn=2,Il=3,Ll=4,Sh=5,di=100,bh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,Na=204,Fa=205,Ih=206,Lh=207,Dh=208,Uh=209,Nh=210,Fh=211,Oh=212,Bh=213,zh=214,Oa=0,Ba=1,za=2,Xi=3,ka=4,Va=5,Ha=6,Ga=7,Vc=0,kh=1,Vh=2,Zn=0,cl=1,hl=2,ul=3,Ls=4,Hh=5,fl=6,dl=7;var Hc=300,qi=301,Yi=302,Wa=303,Xa=304,Xr=306,_i=1e3,Pn=1001,qa=1002,sn=1003,Gh=1004;var Fs=1005;var xn=1006,ea=1007;var gi=1008;var Un=1009,Gc=1010,Wc=1011,bs=1012,pl=1013,xi=1014,vn=1015,mn=1016,ml=1017,gl=1018,Zi=1020,Xc=35902,qc=1021,Yc=1022,dn=1023,Zc=1024,Jc=1025,Hi=1026,Ji=1027,_l=1028,xl=1029,$c=1030,vl=1031;var yl=1033,hr=33776,ur=33777,fr=33778,dr=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,Qa=37492,ja=37496,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,pr=36492,mo=36494,go=36495,Kc=36283,_o=36284,xo=36285,vo=36286;var mr=2300,yo=2301,na=2302,Dl=2400,Ul=2401,Nl=2402;var Wh=3200,Xh=3201;var Qc=0,qh=1,Yn="",De="srgb",ss="srgb-linear",qr="linear",fe="srgb";var Ti=7680;var Fl=519,Yh=512,Zh=513,Jh=514,jc=515,$h=516,Kh=517,Qh=518,jh=519,Ol=35044;var Bl="300 es",In=2e3,gr=2001,Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ia=Math.PI/180,Mo=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function tu(i,t){return(i%t+t)%t}function sa(i,t,e){return(1-e)*i+e*t}function us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],_=n[8],M=s[0],g=s[3],p=s[6],E=s[1],v=s[4],u=s[7],I=s[2],C=s[5],P=s[8];return r[0]=a*M+o*E+l*I,r[3]=a*g+o*v+l*C,r[6]=a*p+o*u+l*P,r[1]=c*M+h*E+f*I,r[4]=c*g+h*v+f*C,r[7]=c*p+h*u+f*P,r[2]=d*M+m*E+_*I,r[5]=d*g+m*v+_*C,r[8]=d*p+m*u+_*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,m=c*r-a*l,_=e*f+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ra=new se;function th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){let i=_r("canvas");return i.style.display="block",i}var zl={};function xs(i){i in zl||(zl[i]=!0,console.warn(i))}function nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function iu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function su(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kl=[.64,.33,.3,.6,.15,.06],Vl=[.2126,.7152,.0722],Hl=[.3127,.329],Gl=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[ss]:{primaries:kl,whitePoint:Hl,transfer:qr,toXYZ:Gl,fromXYZ:Wl,luminanceCoefficients:Vl,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:kl,whitePoint:Hl,transfer:fe,toXYZ:Gl,fromXYZ:Wl,luminanceCoefficients:Vl,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});var wi,So=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=_r("canvas")),wi.width=t.width,wi.height=t.height;let n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ru=0,xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(aa(s[a].image)):r.push(aa(s[a]))}else r=aa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var au=0,Ke=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=xn,a=gi,o=dn,l=Un,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=rs(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Hc;Ke.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],_=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,u=(m+1)/2,I=(p+1)/2,C=(h+d)/4,P=(f+M)/4,D=(_+g)/4;return v>u&&v>I?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=P/n):u>I?u<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(u),n=C/s,r=D/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=D/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-_)*(g-_)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(f-M)/E,this.z=(d-h)/E,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends Kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=_,t[e+3]=M;return}if(f!==M||l!==d||c!==m||h!==_){let g=1-o,p=l*d+c*m+h*_+f*M,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,p*E);g=Math.sin(g*C)/I,o=Math.sin(o*C)/I}let u=o*E;if(l=l*g+d*u,c=c*g+m*u,h=h*g+_*u,f=f*g+M*u,g===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*m-c*d,t[e+1]=l*_+h*d+c*f-o*m,t[e+2]=c*_+h*m+o*d-l*f,t[e+3]=h*_-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f-d*m*_;break;case"YXZ":this._x=d*h*f+c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f+d*m*_;break;case"ZXY":this._x=d*h*f-c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f-d*m*_;break;case"ZYX":this._x=d*h*f-c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f+d*m*_;break;case"YZX":this._x=d*h*f+c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f-d*m*_;break;case"XZY":this._x=d*h*f-c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new z,Xl=new Qn,Nn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),Bs.subVectors(this.max,fs),Ei.subVectors(t.a,fs),Ai.subVectors(t.b,fs),Ci.subVectors(t.c,fs),Vn.subVectors(Ai,Ei),Hn.subVectors(Ci,Ai),ai.subVectors(Ei,Ci);let e=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-ai.z,ai.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,ai.z,0,-ai.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-ai.y,ai.x,0];return!la(e,Ei,Ai,Ci,Bs)||(e=[1,0,0,0,1,0,0,0,1],!la(e,Ei,Ai,Ci,Bs))?!1:(zs.crossVectors(Vn,Hn),e=[zs.x,zs.y,zs.z],la(e,Ei,Ai,Ci,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},bn=[new z,new z,new z,new z,new z,new z,new z,new z],hn=new z,Os=new Nn,Ei=new z,Ai=new z,Ci=new z,Vn=new z,Hn=new z,ai=new z,fs=new z,Bs=new z,zs=new z,oi=new z;function la(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ou=new Nn,ds=new z,ca=new z,jn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(ca)),this.expandByPoint(ds.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new z,ha=new z,ks=new z,Gn=new z,ua=new z,Vs=new z,fa=new z,yr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ha.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(ha);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ks),o=Gn.dot(this.direction),l=-Gn.dot(ks),c=Gn.lengthSq(),h=Math.abs(1-a*a),f,d,m,_;if(h>0)if(f=a*l-o,d=a*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let M=1/h;f*=M,d*=M,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ha).addScaledVector(ks,d),m}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){ua.subVectors(e,t),Vs.subVectors(n,t),fa.crossVectors(ua,Vs);let a=this.direction.dot(fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);let l=o*this.direction.dot(Vs.crossVectors(Gn,Vs));if(l<0)return null;let c=o*this.direction.dot(ua.cross(Gn));if(c<0||l+c>a)return null;let h=-o*Gn.dot(fa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,d,m,_,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,m,_,M,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,m,_,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=m,p[7]=_,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*f,_=c*h,M=c*f;e[0]=d+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*f,_=c*h,M=c*f;e[0]=d-M*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=_*c-m,e[8]=d*c+M,e[1]=l*f,e[5]=M*c+d,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-d*f,e[8]=_*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+_,e[10]=d-M*f}else if(t.order==="XZY"){let d=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+M,e[5]=a*h,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*h,e[10]=M*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lu,t,cu)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Wn.crossVectors(n,en),Wn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Wn.crossVectors(n,en)),Wn.normalize(),Hs.crossVectors(en,Wn),s[0]=Wn.x,s[4]=Hs.x,s[8]=en.x,s[1]=Wn.y,s[5]=Hs.y,s[9]=en.y,s[2]=Wn.z,s[6]=Hs.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],_=n[2],M=n[6],g=n[10],p=n[14],E=n[3],v=n[7],u=n[11],I=n[15],C=s[0],P=s[4],D=s[8],T=s[12],y=s[1],U=s[5],Y=s[9],V=s[13],G=s[2],tt=s[6],K=s[10],dt=s[14],$=s[3],bt=s[7],Dt=s[11],Q=s[15];return r[0]=a*C+o*y+l*G+c*$,r[4]=a*P+o*U+l*tt+c*bt,r[8]=a*D+o*Y+l*K+c*Dt,r[12]=a*T+o*V+l*dt+c*Q,r[1]=h*C+f*y+d*G+m*$,r[5]=h*P+f*U+d*tt+m*bt,r[9]=h*D+f*Y+d*K+m*Dt,r[13]=h*T+f*V+d*dt+m*Q,r[2]=_*C+M*y+g*G+p*$,r[6]=_*P+M*U+g*tt+p*bt,r[10]=_*D+M*Y+g*K+p*Dt,r[14]=_*T+M*V+g*dt+p*Q,r[3]=E*C+v*y+u*G+I*$,r[7]=E*P+v*U+u*tt+I*bt,r[11]=E*D+v*Y+u*K+I*Dt,r[15]=E*T+v*V+u*dt+I*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],m=t[14],_=t[3],M=t[7],g=t[11],p=t[15];return _*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*m-n*l*m)+M*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+g*(+e*c*f-e*o*m-r*a*f+n*a*m+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],m=t[11],_=t[12],M=t[13],g=t[14],p=t[15],E=f*g*c-M*d*c+M*l*m-o*g*m-f*l*p+o*d*p,v=_*d*c-h*g*c-_*l*m+a*g*m+h*l*p-a*d*p,u=h*M*c-_*f*c+_*o*m-a*M*m-h*o*p+a*f*p,I=_*f*l-h*M*l-_*o*d+a*M*d+h*o*g-a*f*g,C=e*E+n*v+s*u+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=E*P,t[1]=(M*d*r-f*g*r-M*s*m+n*g*m+f*s*p-n*d*p)*P,t[2]=(o*g*r-M*l*r+M*s*c-n*g*c-o*s*p+n*l*p)*P,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*m-n*l*m)*P,t[4]=v*P,t[5]=(h*g*r-_*d*r+_*s*m-e*g*m-h*s*p+e*d*p)*P,t[6]=(_*l*r-a*g*r-_*s*c+e*g*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*P,t[8]=u*P,t[9]=(_*f*r-h*M*r-_*n*m+e*M*m+h*n*p-e*f*p)*P,t[10]=(a*M*r-_*o*r+_*n*c-e*M*c-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*m-e*o*m)*P,t[12]=I*P,t[13]=(h*M*s-_*f*s+_*n*d-e*M*d-h*n*g+e*f*g)*P,t[14]=(_*o*s-a*M*s-_*n*l+e*M*l+a*n*g-e*o*g)*P,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,m=r*h,_=r*f,M=a*h,g=a*f,p=o*f,E=l*c,v=l*h,u=l*f,I=n.x,C=n.y,P=n.z;return s[0]=(1-(M+p))*I,s[1]=(m+u)*I,s[2]=(_-v)*I,s[3]=0,s[4]=(m-u)*C,s[5]=(1-(d+p))*C,s[6]=(g+E)*C,s[7]=0,s[8]=(_+v)*P,s[9]=(g-E)*P,s[10]=(1-(d+M))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ri.set(s[0],s[1],s[2]).length(),a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);let c=1/r,h=1/a,f=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,e.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=In){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(o===In)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===gr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*c,m=(n+s)*h,_,M;if(o===In)_=(a+r)*f,M=-2*f;else if(o===gr)_=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new z,un=new ge,lu=new z(0,0,0),cu=new z(1,1,1),Wn=new z,Hs=new z,en=new z,ql=new ge,Yl=new Qn,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hu=0,Zl=new z,Pi=new Qn,wn=new ge,Gs=new z,ps=new z,uu=new z,fu=new Qn,Jl=new z(1,0,0),$l=new z(0,1,0),Kl=new z(0,0,1),Ql={type:"added"},du={type:"removed"},Ii={type:"childadded",child:null},da={type:"childremoved",child:null},Ue=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Mn,n=new Qn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new se}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(Kl,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(Kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ps,Gs,this.up):wn.lookAt(Gs,ps,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(wn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(du),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new z(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new z,En=new z,pa=new z,An=new z,Li=new z,Di=new z,jl=new z,ma=new z,ga=new z,_a=new z,xa=new Ee,va=new Ee,ya=new Ee,pi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),En.subVectors(n,e),pa.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(En),l=fn.dot(pa),c=En.dot(En),h=En.dot(pa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xa.setScalar(0),va.setScalar(0),ya.setScalar(0),xa.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xa,r.x),a.addScaledVector(va,r.y),a.addScaledVector(ya,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),En.subVectors(t,e),fn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),fn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Li.subVectors(s,n),Di.subVectors(r,n),ma.subVectors(t,n);let l=Li.dot(ma),c=Di.dot(ma);if(l<=0&&c<=0)return e.copy(n);ga.subVectors(t,s);let h=Li.dot(ga),f=Di.dot(ga);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Li,a);_a.subVectors(t,r);let m=Li.dot(_a),_=Di.dot(_a);if(_>=0&&m<=_)return e.copy(r);let M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Di,o);let g=h*_-m*f;if(g<=0&&f-h>=0&&m-_>=0)return jl.subVectors(r,s),o=(f-h)/(f-h+(m-_)),e.copy(s).addScaledVector(jl,o);let p=1/(g+M+d);return a=M*p,o=d*p,e.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=tu(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ma(a,r,t+1/3),this.g=Ma(a,r,t),this.b=Ma(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return le.fromWorkingColorSpace(ke.copy(this),t),Math.round(Oe(ke.r*255,0,255))*65536+Math.round(Oe(ke.g*255,0,255))*256+Math.round(Oe(ke.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=De){le.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Ws);let n=sa(Xn.h,Ws.h,e),s=sa(Xn.s,Ws.s,e),r=sa(Xn.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Jt;Jt.NAMES=eh;var pu=0,ti=class extends Kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=rs(),this.name="",this.blending=Vi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Se=class extends ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new z,Xs=new yt,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=us(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=us(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=us(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}};var Sr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},mu=0,on=new ge,Sa=new Ue,Ui=new z,nn=new Nn,ms=new Nn,Le=new z,de=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(th(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(nn.min,ms.min),nn.expandByPoint(Le),Le.addVectors(nn.max,ms.max),nn.expandByPoint(Le)):(nn.expandByPoint(ms.min),nn.expandByPoint(ms.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),Le.add(Ui)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let c=new z,h=new z,f=new z,d=new yt,m=new yt,_=new yt,M=new z,g=new z;function p(D,T,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,y),h.sub(c),f.sub(c),m.sub(d),_.sub(d);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(U),o[D].add(M),o[T].add(M),o[y].add(M),l[D].add(g),l[T].add(g),l[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,T=E.length;D<T;++D){let y=E[D],U=y.start,Y=y.count;for(let V=U,G=U+Y;V<G;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new z,u=new z,I=new z,C=new z;function P(D){I.fromBufferAttribute(s,D),C.copy(I);let T=o[D];v.copy(T),v.sub(I.multiplyScalar(I.dot(T))).normalize(),u.crossVectors(C,T);let U=u.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,U)}for(let D=0,T=E.length;D<T;++D){let y=E[D],U=y.start,Y=y.count;for(let V=U,G=U+Y;V<G;V+=3)P(t.getX(V+0)),P(t.getX(V+1)),P(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),M=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),m=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let p=0;p<h;p++)d[_++]=c[m++]}return new Be(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=new ge,li=new yr,qs=new jn,ec=new z,Ys=new z,Zs=new z,Js=new z,ba=new z,$s=new z,nc=new z,Ks=new z,$t=class extends Ue{constructor(t=new de,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ba.fromBufferAttribute(f,t),a?$s.addScaledVector(ba,h):$s.addScaledVector(ba.sub(e),h))}e.add($s)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(qs.containsPoint(li.origin)===!1&&(li.intersectSphere(qs,ec)===null||li.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(r).invert(),li.copy(t.ray).applyMatrix4(tc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let g=d[_],p=a[g.materialIndex],E=Math.max(g.start,m.start),v=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let u=E,I=v;u<I;u+=3){let C=o.getX(u),P=o.getX(u+1),D=o.getX(u+2);s=Qs(this,p,t,n,c,h,f,C,P,D),s&&(s.faceIndex=Math.floor(u/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=_,p=M;g<p;g+=3){let E=o.getX(g),v=o.getX(g+1),u=o.getX(g+2);s=Qs(this,a,t,n,c,h,f,E,v,u),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let g=d[_],p=a[g.materialIndex],E=Math.max(g.start,m.start),v=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let u=E,I=v;u<I;u+=3){let C=u,P=u+1,D=u+2;s=Qs(this,p,t,n,c,h,f,C,P,D),s&&(s.faceIndex=Math.floor(u/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=_,p=M;g<p;g+=3){let E=g,v=g+1,u=g+2;s=Qs(this,a,t,n,c,h,f,E,v,u),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gu(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$n,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function Qs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ys),i.getVertexPosition(l,Zs),i.getVertexPosition(c,Js);let h=gu(i,t,e,n,Ys,Zs,Js,nc);if(h){let f=new z;pi.getBarycoord(nc,Ys,Zs,Js,f),s&&(h.uv=pi.getInterpolatedAttribute(s,o,l,c,f,new yt)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,l,c,f,new yt)),a&&(h.normal=pi.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};pi.getNormal(Ys,Zs,Js,d.normal),h.face=d,h.barycoord=f}return h}var Ne=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function _(M,g,p,E,v,u,I,C,P,D,T){let y=u/P,U=I/D,Y=u/2,V=I/2,G=C/2,tt=P+1,K=D+1,dt=0,$=0,bt=new z;for(let Dt=0;Dt<K;Dt++){let Q=Dt*U-V;for(let at=0;at<tt;at++){let mt=at*y-Y;bt[M]=mt*E,bt[g]=Q*v,bt[p]=G,c.push(bt.x,bt.y,bt.z),bt[M]=0,bt[g]=0,bt[p]=C>0?1:-1,h.push(bt.x,bt.y,bt.z),f.push(at/P),f.push(1-Dt/D),dt+=1}}for(let Dt=0;Dt<D;Dt++)for(let Q=0;Q<P;Q++){let at=d+Q+tt*Dt,mt=d+Q+tt*(Dt+1),W=d+(Q+1)+tt*(Dt+1),st=d+(Q+1)+tt*Dt;l.push(at,mt,st),l.push(mt,W,st),$+=6}o.addGroup(m,$,T),m+=$,d+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=$i(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var ii={clone:$i,merge:Ge},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=_u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Tr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new z,ic=new yt,sc=new yt,We=class extends Tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,ic,sc),e.subVectors(sc,ic)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ni=-90,Fi=1,wo=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Ni,Fi,t,e);s.layers=this.layers,this.add(s);let r=new We(Ni,Fi,t,e);r.layers=this.layers,this.add(r);let a=new We(Ni,Fi,t,e);a.layers=this.layers,this.add(a);let o=new We(Ni,Fi,t,e);o.layers=this.layers,this.add(o);let l=new We(Ni,Fi,t,e);l.layers=this.layers,this.add(l);let c=new We(Ni,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wr=class extends Ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Eo=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:yn});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=xn),new wo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ta=new z,yu=new z,Mu=new se,Rn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ta.subVectors(n,e).cross(yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mu.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new jn,js=new z,Ts=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],m=s[8],_=s[9],M=s[10],g=s[11],p=s[12],E=s[13],v=s[14],u=s[15];if(n[0].setComponents(l-r,d-c,g-m,u-p).normalize(),n[1].setComponents(l+r,d+c,g+m,u+p).normalize(),n[2].setComponents(l+a,d+h,g+_,u+E).normalize(),n[3].setComponents(l-a,d-h,g-_,u-E).normalize(),n[4].setComponents(l-o,d-f,g-M,u-v).normalize(),e===In)n[5].setComponents(l+o,d+f,g+M,u+v).normalize();else if(e===gr)n[5].setComponents(o,f,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(js.x=s.normal.x>0?t.max.x:t.min.x,js.y=s.normal.y>0?t.max.y:t.min.y,js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ih(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Su(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){let _=f[d],M=f[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,f[d]=M)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let M=f[m];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var He=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,m=[],_=[],M=[],g=[];for(let p=0;p<h;p++){let E=p*d-a;for(let v=0;v<c;v++){let u=v*f-r;_.push(u,-E,0),M.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let v=E+c*p,u=E+c*(p+1),I=E+1+c*(p+1),C=E+1+c*p;m.push(v,u,C),m.push(u,I,C)}this.setIndex(m),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(M,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qu=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#endif`,gf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Sf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,td=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ld=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,md=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xd=`#ifdef USE_TRANSMISSION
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Td=`uniform sampler2D t2D;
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ed=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`#include <common>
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
}`,Pd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Id=`#define DISTANCE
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
}`,Ld=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nd=`uniform float scale;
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
}`,Fd=`uniform vec3 diffuse;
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
}`,Od=`#include <common>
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#define LAMBERT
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
}`,kd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vd=`#define MATCAP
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
}`,Hd=`#define MATCAP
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
}`,Gd=`#define NORMAL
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
}`,Wd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xd=`#define PHONG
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
}`,qd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yd=`#define STANDARD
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
}`,Zd=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Jd=`#define TOON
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
}`,$d=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kd=`uniform float size;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,jd=`#include <common>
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
}`,tp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ep=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:bu,alphahash_pars_fragment:Tu,alphamap_fragment:wu,alphamap_pars_fragment:Eu,alphatest_fragment:Au,alphatest_pars_fragment:Cu,aomap_fragment:Ru,aomap_pars_fragment:Pu,batching_pars_vertex:Iu,batching_vertex:Lu,begin_vertex:Du,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Fu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:Bu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Vu,color_fragment:Hu,color_pars_fragment:Gu,color_pars_vertex:Wu,color_vertex:Xu,common:qu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:$u,emissivemap_fragment:Ku,emissivemap_pars_fragment:Qu,colorspace_fragment:ju,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:ff,lights_lambert_fragment:df,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:_f,lights_toon_pars_fragment:xf,lights_phong_fragment:vf,lights_phong_pars_fragment:yf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:bf,lights_fragment_maps:Tf,lights_fragment_end:wf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:Af,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Rf,map_fragment:Pf,map_pars_fragment:If,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Ff,morphcolor_vertex:Of,morphnormal_vertex:Bf,morphtarget_pars_vertex:zf,morphtarget_vertex:kf,normal_fragment_begin:Vf,normal_fragment_maps:Hf,normal_pars_fragment:Gf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:$f,opaque_fragment:Kf,packing:Qf,premultiplied_alpha_fragment:jf,project_vertex:td,dithering_fragment:ed,dithering_pars_fragment:nd,roughnessmap_fragment:id,roughnessmap_pars_fragment:sd,shadowmap_pars_fragment:rd,shadowmap_pars_vertex:ad,shadowmap_vertex:od,shadowmask_pars_fragment:ld,skinbase_vertex:cd,skinning_pars_vertex:hd,skinning_vertex:ud,skinnormal_vertex:fd,specularmap_fragment:dd,specularmap_pars_fragment:pd,tonemapping_fragment:md,tonemapping_pars_fragment:gd,transmission_fragment:_d,transmission_pars_fragment:xd,uv_pars_fragment:vd,uv_pars_vertex:yd,uv_vertex:Md,worldpos_vertex:Sd,background_vert:bd,background_frag:Td,backgroundCube_vert:wd,backgroundCube_frag:Ed,cube_vert:Ad,cube_frag:Cd,depth_vert:Rd,depth_frag:Pd,distanceRGBA_vert:Id,distanceRGBA_frag:Ld,equirect_vert:Dd,equirect_frag:Ud,linedashed_vert:Nd,linedashed_frag:Fd,meshbasic_vert:Od,meshbasic_frag:Bd,meshlambert_vert:zd,meshlambert_frag:kd,meshmatcap_vert:Vd,meshmatcap_frag:Hd,meshnormal_vert:Gd,meshnormal_frag:Wd,meshphong_vert:Xd,meshphong_frag:qd,meshphysical_vert:Yd,meshphysical_frag:Zd,meshtoon_vert:Jd,meshtoon_frag:$d,points_vert:Kd,points_frag:Qd,shadow_vert:jd,shadow_frag:tp,sprite_vert:ep,sprite_frag:np},Ft={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},_n={basic:{uniforms:Ge([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ge([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Jt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ge([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ge([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ge([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Jt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ge([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ge([Ft.points,Ft.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ge([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ge([Ft.common,Ft.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ge([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ge([Ft.sprite,Ft.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Ge([Ft.common,Ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Ge([Ft.lights,Ft.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};_n.physical={uniforms:Ge([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var tr={r:0,b:0,g:0},hi=new Mn,ip=new ge;function sp(i,t,e,n,s,r,a){let o=new Jt(0),l=r===!0?0:1,c,h,f=null,d=0,m=null;function _(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function M(E){let v=!1,u=_(E);u===null?p(o,l):u&&u.isColor&&(p(u,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,v){let u=_(v);u&&(u.isCubeTexture||u.mapping===Xr)?(h===void 0&&(h=new $t(new Ne(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:$i(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hi.copy(v.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,u.isCubeTexture&&u.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=u,h.material.uniforms.flipEnvMap.value=u.isCubeTexture&&u.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(hi)),h.material.toneMapped=le.getTransfer(u.colorSpace)!==fe,(f!==u||d!==u.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=u,d=u.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new $t(new He(2,2),new be({name:"BackgroundMaterial",uniforms:$i(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(u.colorSpace)!==fe,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(f!==u||d!==u.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=u,d=u.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(tr,nh(i)),n.buffers.color.setClear(tr.r,tr.g,tr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:M,addToRenderList:g}}function rp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,U,Y,V,G){let tt=!1,K=f(V,Y,U);r!==K&&(r=K,c(r.object)),tt=m(y,V,Y,G),tt&&_(y,V,Y,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,u(y,U,Y,V),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,U,Y){let V=Y.wireframe===!0,G=n[y.id];G===void 0&&(G={},n[y.id]=G);let tt=G[U.id];tt===void 0&&(tt={},G[U.id]=tt);let K=tt[V];return K===void 0&&(K=d(l()),tt[V]=K),K}function d(y){let U=[],Y=[],V=[];for(let G=0;G<e;G++)U[G]=0,Y[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:V,object:y,attributes:{},index:null}}function m(y,U,Y,V){let G=r.attributes,tt=U.attributes,K=0,dt=Y.getAttributes();for(let $ in dt)if(dt[$].location>=0){let Dt=G[$],Q=tt[$];if(Q===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Dt===void 0||Dt.attribute!==Q||Q&&Dt.data!==Q.data)return!0;K++}return r.attributesNum!==K||r.index!==V}function _(y,U,Y,V){let G={},tt=U.attributes,K=0,dt=Y.getAttributes();for(let $ in dt)if(dt[$].location>=0){let Dt=tt[$];Dt===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Dt=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Dt=y.instanceColor));let Q={};Q.attribute=Dt,Dt&&Dt.data&&(Q.data=Dt.data),G[$]=Q,K++}r.attributes=G,r.attributesNum=K,r.index=V}function M(){let y=r.newAttributes;for(let U=0,Y=y.length;U<Y;U++)y[U]=0}function g(y){p(y,0)}function p(y,U){let Y=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;Y[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),G[y]!==U&&(i.vertexAttribDivisor(y,U),G[y]=U)}function E(){let y=r.newAttributes,U=r.enabledAttributes;for(let Y=0,V=U.length;Y<V;Y++)U[Y]!==y[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function v(y,U,Y,V,G,tt,K){K===!0?i.vertexAttribIPointer(y,U,Y,G,tt):i.vertexAttribPointer(y,U,Y,V,G,tt)}function u(y,U,Y,V){M();let G=V.attributes,tt=Y.getAttributes(),K=U.defaultAttributeValues;for(let dt in tt){let $=tt[dt];if($.location>=0){let bt=G[dt];if(bt===void 0&&(dt==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),dt==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),bt!==void 0){let Dt=bt.normalized,Q=bt.itemSize,at=t.get(bt);if(at===void 0)continue;let mt=at.buffer,W=at.type,st=at.bytesPerElement,It=W===i.INT||W===i.UNSIGNED_INT||bt.gpuType===pl;if(bt.isInterleavedBufferAttribute){let ht=bt.data,Ht=ht.stride,vt=bt.offset;if(ht.isInstancedInterleavedBuffer){for(let Lt=0;Lt<$.locationSize;Lt++)p($.location+Lt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Lt=0;Lt<$.locationSize;Lt++)g($.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Lt=0;Lt<$.locationSize;Lt++)v($.location+Lt,Q/$.locationSize,W,Dt,Ht*st,(vt+Q/$.locationSize*Lt)*st,It)}else{if(bt.isInstancedBufferAttribute){for(let ht=0;ht<$.locationSize;ht++)p($.location+ht,bt.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let ht=0;ht<$.locationSize;ht++)g($.location+ht);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let ht=0;ht<$.locationSize;ht++)v($.location+ht,Q/$.locationSize,W,Dt,Q*st,Q/$.locationSize*ht*st,It)}}else if(K!==void 0){let Dt=K[dt];if(Dt!==void 0)switch(Dt.length){case 2:i.vertexAttrib2fv($.location,Dt);break;case 3:i.vertexAttrib3fv($.location,Dt);break;case 4:i.vertexAttrib4fv($.location,Dt);break;default:i.vertexAttrib1fv($.location,Dt)}}}}E()}function I(){D();for(let y in n){let U=n[y];for(let Y in U){let V=U[Y];for(let G in V)h(V[G].object),delete V[G];delete U[Y]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let U=n[y.id];for(let Y in U){let V=U[Y];for(let G in V)h(V[G].object),delete V[G];delete U[Y]}delete n[y.id]}function P(y){for(let U in n){let Y=n[U];if(Y[y.id]===void 0)continue;let V=Y[y.id];for(let G in V)h(V[G].object),delete V[G];delete Y[y.id]}}function D(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:E}}function ap(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];e.update(m,n,1)}function l(c,h,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let M=0;M<f;M++)_+=h[M]*d[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==dn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let D=P===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==vn&&!D)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),u=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:u,vertexTextures:I,maxSamples:C}}function lp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let _=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let E=r?0:n,v=E*4,u=p.clippingState||null;l.value=u,u=h(_,d,v,m);for(let I=0;I!==v;++I)u[I]=e[I];p.clippingState=u,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,_){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let p=m+M*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,u=m;v!==M;++v,u+=4)a.copy(f[v]).applyMatrix4(E,o),a.normal.toArray(g,u),g[u+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function cp(i){let t=new WeakMap;function e(a,o){return o===Wa?a.mapping=qi:o===Xa&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wa||o===Xa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Eo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ki=class extends Tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zi=4,rc=[.125,.215,.35,.446,.526,.582],mi=20,wa=new Ki,ac=new Jt,Ea=null,Aa=0,Ca=0,Ra=!1,fi=(1+Math.sqrt(5))/2,Oi=1/fi,oc=[new z(-fi,Oi,0),new z(fi,Oi,0),new z(-Oi,0,fi),new z(Oi,0,fi),new z(0,fi,-Oi),new z(0,fi,Oi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Qi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Aa,Ca),this._renderer.xr.enabled=Ra,t.scissorTest=!1,er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:mn,format:dn,colorSpace:ss,depthBuffer:!1},s=lc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hp(r)),this._blurMaterial=up(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s){let o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ac),h.toneMapping=Zn,h.autoClear=!1;let m=new Se({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),_=new $t(new Ne,m),M=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,M=!0):(m.color.copy(ac),M=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;er(s,E*v,p>2?v:0,v,v),h.setRenderTarget(s),M&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=oc[(s-r-1)%oc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new $t(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*mi-1),M=r/_,g=isFinite(r)?1+Math.floor(h*M):mi;g>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mi}`);let p=[],E=0;for(let P=0;P<mi;++P){let D=P/M,T=Math.exp(-D*D/2);p.push(T),P===0?E+=T:P<g&&(E+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;let u=this._sizeLods[s],I=3*u*(s>v-zi?s-v+zi:0),C=4*(this._cubeSize-u);er(e,I,C,3*u,2*u),l.setRenderTarget(e),l.render(f,wa)}};function hp(i){let t=[],e=[],n=[],s=i,r=i-zi+1+rc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-zi?l=rc[a-i+zi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,M=3,g=2,p=1,E=new Float32Array(M*_*m),v=new Float32Array(g*_*m),u=new Float32Array(p*_*m);for(let C=0;C<m;C++){let P=C%3*2/3-1,D=C>2?0:-1,T=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];E.set(T,M*_*C),v.set(d,g*_*C);let y=[C,C,C,C,C,C];u.set(y,p*_*C)}let I=new de;I.setAttribute("position",new Be(E,M)),I.setAttribute("uv",new Be(v,g)),I.setAttribute("faceIndex",new Be(u,p)),t.push(I),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lc(i,t,e){let n=new qe(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function up(i,t,e){let n=new Float32Array(mi),s=new z(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function cc(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function hc(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function fp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wa||l===Xa,h=l===qi||l===Yi;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Qi(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Qi(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pp(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let M=d.morphAttributes[_];for(let g=0,p=M.length;g<p;g++)t.remove(M[g])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let _ in d)t.update(d[_],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let _ in m){let M=m[_];for(let g=0,p=M.length;g<p;g++)t.update(M[g],i.ARRAY_BUFFER)}}function c(f){let d=[],m=f.index,_=f.attributes.position,M=0;if(m!==null){let E=m.array;M=m.version;for(let v=0,u=E.length;v<u;v+=3){let I=E[v+0],C=E[v+1],P=E[v+2];d.push(I,C,C,P,P,I)}}else if(_!==void 0){let E=_.array;M=_.version;for(let v=0,u=E.length/3-1;v<u;v+=3){let I=v+0,C=v+1,P=v+2;d.push(I,C,C,P,P,I)}}else return;let g=new(th(d)?br:Sr)(d,1);g.version=M;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function mp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,d*a,_),e.update(m,n,_))}function h(d,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];e.update(g,n,1)}function f(d,m,_,M){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,M,0,_);let p=0;for(let E=0;E<_;E++)p+=m[E]*M[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function gp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _p(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],v=0;m===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let u=o.attributes.position.count*v,I=1;u>t.maxTextureSize&&(I=Math.ceil(u/t.maxTextureSize),u=t.maxTextureSize);let C=new Float32Array(u*I*4*f),P=new vr(C,u,I,f);P.type=vn,P.needsUpdate=!0;let D=v*4;for(let y=0;y<f;y++){let U=g[y],Y=p[y],V=E[y],G=u*I*4*y;for(let tt=0;tt<U.count;tt++){let K=tt*D;m===!0&&(s.fromBufferAttribute(U,tt),C[G+K+0]=s.x,C[G+K+1]=s.y,C[G+K+2]=s.z,C[G+K+3]=0),_===!0&&(s.fromBufferAttribute(Y,tt),C[G+K+4]=s.x,C[G+K+5]=s.y,C[G+K+6]=s.z,C[G+K+7]=0),M===!0&&(s.fromBufferAttribute(V,tt),C[G+K+8]=s.x,C[G+K+9]=s.y,C[G+K+10]=s.z,C[G+K+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new yt(u,I)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Er=class extends Ke{constructor(t,e,n,s,r,a,o,l,c,h=Hi){if(h!==Hi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=xi),n===void 0&&h===Ji&&(n=Zi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sh=new Ke,uc=new Er(1,1),rh=new vr,ah=new To,oh=new wr,fc=[],dc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function as(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fc[s];if(r===void 0&&(r=new Float32Array(s),fc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yr(i,t){let e=dc[t];e===void 0&&(e=new Int32Array(t),dc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Pe(e,n)}}function Tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Pe(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Pe(e,n)}}function Ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uc.compareFunction=jc,r=uc):r=sh,e.setTexture2D(t||r,s)}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ah,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||oh,s)}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rh,s)}function Bp(i){switch(i){case 5126:return vp;case 35664:return yp;case 35665:return Mp;case 35666:return Sp;case 35674:return bp;case 35675:return Tp;case 35676:return wp;case 5124:case 35670:return Ep;case 35667:case 35671:return Ap;case 35668:case 35672:return Cp;case 35669:case 35673:return Rp;case 5125:return Pp;case 36294:return Ip;case 36295:return Lp;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Op}}function zp(i,t){i.uniform1fv(this.addr,t)}function kp(i,t){let e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function Vp(i,t){let e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function Hp(i,t){let e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function Gp(i,t){let e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wp(i,t){let e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xp(i,t){let e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qp(i,t){i.uniform1iv(this.addr,t)}function Yp(i,t){i.uniform2iv(this.addr,t)}function Zp(i,t){i.uniform3iv(this.addr,t)}function Jp(i,t){i.uniform4iv(this.addr,t)}function $p(i,t){i.uniform1uiv(this.addr,t)}function Kp(i,t){i.uniform2uiv(this.addr,t)}function Qp(i,t){i.uniform3uiv(this.addr,t)}function jp(i,t){i.uniform4uiv(this.addr,t)}function tm(i,t,e){let n=this.cache,s=t.length,r=Yr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||sh,r[a])}function em(i,t,e){let n=this.cache,s=t.length,r=Yr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ah,r[a])}function nm(i,t,e){let n=this.cache,s=t.length,r=Yr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||oh,r[a])}function im(i,t,e){let n=this.cache,s=t.length,r=Yr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rh,r[a])}function sm(i){switch(i){case 5126:return zp;case 35664:return kp;case 35665:return Vp;case 35666:return Hp;case 35674:return Gp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return Jp;case 5125:return $p;case 36294:return Kp;case 36295:return Qp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}var Ao=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bp(e.type)}},Co=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sm(e.type)}},Ro=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pa=/(\w+)(\])?(\[|\.)?/g;function _c(i,t){i.seq.push(t),i.map[t.id]=t}function rm(i,t,e){let n=i.name,s=n.length;for(Pa.lastIndex=0;;){let r=Pa.exec(n),a=Pa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_c(e,c===void 0?new Ao(o,i,t):new Co(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ro(o),_c(e,f)),e=f}}}var Wi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);rm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var am=37297,om=0;function lm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vc=new se;function cm(i){le._getMatrix(vc,le.workingColorSpace,i);let t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lm(i.getShaderSource(t),a)}else return s}function hm(i,t){let e=cm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function um(i,t){let e;switch(t){case cl:e="Linear";break;case hl:e="Reinhard";break;case ul:e="Cineon";break;case Ls:e="ACESFilmic";break;case fl:e="AgX";break;case dl:e="Neutral";break;case Hh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nr=new z;function fm(){le.getLuminanceCoefficients(nr);let i=nr.x.toFixed(4),t=nr.y.toFixed(4),e=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function pm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vs(i){return i!==""}function Mc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(i){return i.replace(gm,xm)}var _m=new Map;function xm(i,t){let e=re[t];if(e===void 0){let n=_m.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Po(e)}var vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(vm,ym)}function ym(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Sm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yi&&(t="ENVMAP_MODE_REFRACTION"),t}function Tm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Vh:t="ENVMAP_BLENDING_ADD";break}return t}function wm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Em(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Mm(e),c=Sm(e),h=bm(e),f=Tm(e),d=wm(e),m=dm(e),_=pm(r),M=s.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(vs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(g=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?re.tonemapping_pars_fragment:"",e.toneMapping!==Zn?um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,hm("linearToOutputTexel",e.outputColorSpace),fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),a=Po(a),a=Mc(a,e),a=Sc(a,e),o=Po(o),o=Mc(o,e),o=Sc(o,e),a=bc(a),o=bc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=E+g+a,u=E+p+o,I=xc(s,s.VERTEX_SHADER,v),C=xc(s,s.FRAGMENT_SHADER,u);s.attachShader(M,I),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(U){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(M).trim(),V=s.getShaderInfoLog(I).trim(),G=s.getShaderInfoLog(C).trim(),tt=!0,K=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,I,C);else{let dt=yc(s,I,"vertex"),$=yc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+dt+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||G==="")&&(K=!1);K&&(U.diagnostics={runnable:tt,programLog:Y,vertexShader:{log:V,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(I),s.deleteShader(C),D=new Wi(s,M),T=mm(s,M)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,am)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=om++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=C,this}var Am=0,Io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lo(t),e.set(t,n)),n}},Lo=class{constructor(t){this.id=Am++,this.code=t,this.usedTimes=0}};function Cm(i,t,e,n,s,r,a){let o=new Mr,l=new Io,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,y,U,Y,V){let G=Y.fog,tt=V.geometry,K=T.isMeshStandardMaterial?Y.environment:null,dt=(T.isMeshStandardMaterial?e:t).get(T.envMap||K),$=dt&&dt.mapping===Xr?dt.image.height:null,bt=_[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Dt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Q=Dt!==void 0?Dt.length:0,at=0;tt.morphAttributes.position!==void 0&&(at=1),tt.morphAttributes.normal!==void 0&&(at=2),tt.morphAttributes.color!==void 0&&(at=3);let mt,W,st,It;if(bt){let ce=_n[bt];mt=ce.vertexShader,W=ce.fragmentShader}else mt=T.vertexShader,W=T.fragmentShader,l.update(T),st=l.getVertexShaderID(T),It=l.getFragmentShaderID(T);let ht=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),vt=V.isInstancedMesh===!0,Lt=V.isBatchedMesh===!0,ee=!!T.map,ot=!!T.matcap,wt=!!dt,L=!!T.aoMap,Wt=!!T.lightMap,gt=!!T.bumpMap,Ct=!!T.normalMap,At=!!T.displacementMap,qt=!!T.emissiveMap,Ot=!!T.metalnessMap,R=!!T.roughnessMap,S=T.anisotropy>0,b=T.clearcoat>0,w=T.dispersion>0,O=T.iridescence>0,B=T.sheen>0,X=T.transmission>0,J=S&&!!T.anisotropyMap,it=b&&!!T.clearcoatMap,Mt=b&&!!T.clearcoatNormalMap,j=b&&!!T.clearcoatRoughnessMap,xt=O&&!!T.iridescenceMap,Et=O&&!!T.iridescenceThicknessMap,Tt=B&&!!T.sheenColorMap,pt=B&&!!T.sheenRoughnessMap,Yt=!!T.specularMap,kt=!!T.specularColorMap,Qt=!!T.specularIntensityMap,k=X&&!!T.transmissionMap,Ut=X&&!!T.thicknessMap,et=!!T.gradientMap,rt=!!T.alphaMap,zt=T.alphaTest>0,Bt=!!T.alphaHash,ie=!!T.extensions,ye=Zn;T.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ie={shaderID:bt,shaderType:T.type,shaderName:T.name,vertexShader:mt,fragmentShader:W,defines:T.defines,customVertexShaderID:st,customFragmentShaderID:It,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Lt,batchingColor:Lt&&V._colorsTexture!==null,instancing:vt,instancingColor:vt&&V.instanceColor!==null,instancingMorph:vt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ss,alphaToCoverage:!!T.alphaToCoverage,map:ee,matcap:ot,envMap:wt,envMapMode:wt&&dt.mapping,envMapCubeUVHeight:$,aoMap:L,lightMap:Wt,bumpMap:gt,normalMap:Ct,displacementMap:d&&At,emissiveMap:qt,normalMapObjectSpace:Ct&&T.normalMapType===qh,normalMapTangentSpace:Ct&&T.normalMapType===Qc,metalnessMap:Ot,roughnessMap:R,anisotropy:S,anisotropyMap:J,clearcoat:b,clearcoatMap:it,clearcoatNormalMap:Mt,clearcoatRoughnessMap:j,dispersion:w,iridescence:O,iridescenceMap:xt,iridescenceThicknessMap:Et,sheen:B,sheenColorMap:Tt,sheenRoughnessMap:pt,specularMap:Yt,specularColorMap:kt,specularIntensityMap:Qt,transmission:X,transmissionMap:k,thicknessMap:Ut,gradientMap:et,opaque:T.transparent===!1&&T.blending===Vi&&T.alphaToCoverage===!1,alphaMap:rt,alphaTest:zt,alphaHash:Bt,combine:T.combine,mapUv:ee&&M(T.map.channel),aoMapUv:L&&M(T.aoMap.channel),lightMapUv:Wt&&M(T.lightMap.channel),bumpMapUv:gt&&M(T.bumpMap.channel),normalMapUv:Ct&&M(T.normalMap.channel),displacementMapUv:At&&M(T.displacementMap.channel),emissiveMapUv:qt&&M(T.emissiveMap.channel),metalnessMapUv:Ot&&M(T.metalnessMap.channel),roughnessMapUv:R&&M(T.roughnessMap.channel),anisotropyMapUv:J&&M(T.anisotropyMap.channel),clearcoatMapUv:it&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:pt&&M(T.sheenRoughnessMap.channel),specularMapUv:Yt&&M(T.specularMap.channel),specularColorMapUv:kt&&M(T.specularColorMap.channel),specularIntensityMapUv:Qt&&M(T.specularIntensityMap.channel),transmissionMapUv:k&&M(T.transmissionMap.channel),thicknessMapUv:Ut&&M(T.thicknessMap.channel),alphaMapUv:rt&&M(T.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Ct||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!tt.attributes.uv&&(ee||rt),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ht,skinning:V.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ee&&T.map.isVideoTexture===!0&&le.getTransfer(T.map.colorSpace)===fe,decodeVideoTextureEmissive:qt&&T.emissiveMap.isVideoTexture===!0&&le.getTransfer(T.emissiveMap.colorSpace)===fe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ce,flipSided:T.side===Ve,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ie&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&T.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let U in T.defines)y.push(U),y.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(E(y,T),v(y,T),y.push(i.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function E(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function v(T,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),T.push(o.mask)}function u(T){let y=_[T.type],U;if(y){let Y=_n[y];U=ii.clone(Y.uniforms)}else U=T.uniforms;return U}function I(T,y){let U;for(let Y=0,V=h.length;Y<V;Y++){let G=h[Y];if(G.cacheKey===y){U=G,++U.usedTimes;break}}return U===void 0&&(U=new Em(i,y,T,r),h.push(U)),U}function C(T){if(--T.usedTimes===0){let y=h.indexOf(T);h[y]=h[h.length-1],h.pop(),T.destroy()}}function P(T){l.remove(T)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:u,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:D}}function Rm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ec(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,_,M,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:M,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=M,p.group=g),t++,p}function o(f,d,m,_,M,g){let p=a(f,d,m,_,M,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(f,d,m,_,M,g){let p=a(f,d,m,_,M,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Pm),n.length>1&&n.sort(d||wc),s.length>1&&s.sort(d||wc)}function h(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Im(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ec,i.set(n,[a])):s>=r.length?(a=new Ec,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Jt};break;case"SpotLight":e={position:new z,direction:new z,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Dm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Um=0;function Nm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fm(i){let t=new Lm,e=Dm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ge,a=new ge;function o(c){let h=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,_=0,M=0,g=0,p=0,E=0,v=0,u=0,I=0,C=0,P=0;c.sort(Nm);for(let T=0,y=c.length;T<y;T++){let U=c[T],Y=U.color,V=U.intensity,G=U.distance,tt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=Y.r*V,f+=Y.g*V,d+=Y.b*V;else if(U.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(U.sh.coefficients[K],V);P++}else if(U.isDirectionalLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let dt=U.shadow,$=e.get(U);$.shadowIntensity=dt.intensity,$.shadowBias=dt.bias,$.shadowNormalBias=dt.normalBias,$.shadowRadius=dt.radius,$.shadowMapSize=dt.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=K,m++}else if(U.isSpotLight){let K=t.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(Y).multiplyScalar(V),K.distance=G,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,n.spot[M]=K;let dt=U.shadow;if(U.map&&(n.spotLightMap[I]=U.map,I++,dt.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[M]=dt.matrix,U.castShadow){let $=e.get(U);$.shadowIntensity=dt.intensity,$.shadowBias=dt.bias,$.shadowNormalBias=dt.normalBias,$.shadowRadius=dt.radius,$.shadowMapSize=dt.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=tt,u++}M++}else if(U.isRectAreaLight){let K=t.get(U);K.color.copy(Y).multiplyScalar(V),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=K,g++}else if(U.isPointLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let dt=U.shadow,$=e.get(U);$.shadowIntensity=dt.intensity,$.shadowBias=dt.bias,$.shadowNormalBias=dt.normalBias,$.shadowRadius=dt.radius,$.shadowMapSize=dt.mapSize,$.shadowCameraNear=dt.camera.near,$.shadowCameraFar=dt.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=tt,n.pointShadowMatrix[_]=U.shadow.matrix,v++}n.point[_]=K,_++}else if(U.isHemisphereLight){let K=t.get(U);K.skyColor.copy(U.color).multiplyScalar(V),K.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[p]=K,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==M||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==v||D.numSpotShadows!==u||D.numSpotMaps!==I||D.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=u,n.spotShadowMap.length=u,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=u+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,D.directionalLength=m,D.pointLength=_,D.spotLength=M,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=v,D.numSpotShadows=u,D.numSpotMaps=I,D.numLightProbes=P,n.version=Um++)}function l(c,h){let f=0,d=0,m=0,_=0,M=0,g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let v=c[p];if(v.isDirectionalLight){let u=n.directional[f];u.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),u.direction.sub(s),u.direction.transformDirection(g),f++}else if(v.isSpotLight){let u=n.spot[m];u.position.setFromMatrixPosition(v.matrixWorld),u.position.applyMatrix4(g),u.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),u.direction.sub(s),u.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let u=n.rectArea[_];u.position.setFromMatrixPosition(v.matrixWorld),u.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),u.halfWidth.set(v.width*.5,0,0),u.halfHeight.set(0,v.height*.5,0),u.halfWidth.applyMatrix4(a),u.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let u=n.point[d];u.position.setFromMatrixPosition(v.matrixWorld),u.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let u=n.hemi[M];u.direction.setFromMatrixPosition(v.matrixWorld),u.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:n}}function Ac(i){let t=new Fm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Om(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ac(i),t.set(s,[o])):r>=a.length?(o=new Ac(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Do=class extends ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function km(i,t,e){let n=new Ts,s=new yt,r=new yt,a=new Ee,o=new Do({depthPacking:Xh}),l=new Uo,c={},h=e.maxTextureSize,f={[$n]:Ve,[Ve]:$n,[Ce]:Ce},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Bm,fragmentShader:zm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new de;_.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new $t(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let p=this.type;this.render=function(C,P,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let T=i.getRenderTarget(),y=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(yn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let V=p!==Cn&&this.type===Cn,G=p===Cn&&this.type!==Cn;for(let tt=0,K=C.length;tt<K;tt++){let dt=C[tt],$=dt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let bt=$.getFrameExtents();if(s.multiply(bt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/bt.x),s.x=r.x*bt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/bt.y),s.y=r.y*bt.y,$.mapSize.y=r.y)),$.map===null||V===!0||G===!0){let Q=this.type!==Cn?{minFilter:sn,magFilter:sn}:{};$.map!==null&&$.map.dispose(),$.map=new qe(s.x,s.y,Q),$.map.texture.name=dt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let Dt=$.getViewportCount();for(let Q=0;Q<Dt;Q++){let at=$.getViewport(Q);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),Y.viewport(a),$.updateMatrices(dt,Q),n=$.getFrustum(),u(P,D,$.camera,dt,this.type)}$.isPointLightShadow!==!0&&this.type===Cn&&E($,D),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,y,U)};function E(C,P){let D=t.update(M);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qe(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,D,d,M,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,D,m,M,null)}function v(C,P,D,T){let y=null,U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)y=U;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Y=y.uuid,V=P.uuid,G=c[Y];G===void 0&&(G={},c[Y]=G);let tt=G[V];tt===void 0&&(tt=y.clone(),G[V]=tt,P.addEventListener("dispose",I)),y=tt}if(y.visible=P.visible,y.wireframe=P.wireframe,T===Cn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:f[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Y=i.properties.get(y);Y.light=D}return y}function u(C,P,D,T,y){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Cn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let V=t.update(C),G=C.material;if(Array.isArray(G)){let tt=V.groups;for(let K=0,dt=tt.length;K<dt;K++){let $=tt[K],bt=G[$.materialIndex];if(bt&&bt.visible){let Dt=v(C,bt,T,y);C.onBeforeShadow(i,C,P,D,V,Dt,$),i.renderBufferDirect(D,null,V,Dt,C,$),C.onAfterShadow(i,C,P,D,V,Dt,$)}}}else if(G.visible){let tt=v(C,G,T,y);C.onBeforeShadow(i,C,P,D,V,tt,null),i.renderBufferDirect(D,null,V,tt,C,null),C.onAfterShadow(i,C,P,D,V,tt,null)}}let Y=C.children;for(let V=0,G=Y.length;V<G;V++)u(Y[V],P,D,T,y)}function I(C){C.target.removeEventListener("dispose",I);for(let D in c){let T=c[D],y=C.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var Vm={[Oa]:Ba,[za]:Ha,[ka]:Ga,[Xi]:Va,[Ba]:Oa,[Ha]:za,[Ga]:ka,[Va]:Xi};function Hm(i,t){function e(){let k=!1,Ut=new Ee,et=null,rt=new Ee(0,0,0,0);return{setMask:function(zt){et!==zt&&!k&&(i.colorMask(zt,zt,zt,zt),et=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Bt,ie,ye,Ie){Ie===!0&&(zt*=ye,Bt*=ye,ie*=ye),Ut.set(zt,Bt,ie,ye),rt.equals(Ut)===!1&&(i.clearColor(zt,Bt,ie,ye),rt.copy(Ut))},reset:function(){k=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let k=!1,Ut=!1,et=null,rt=null,zt=null;return{setReversed:function(Bt){if(Ut!==Bt){let ie=t.get("EXT_clip_control");Ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let ye=zt;zt=null,this.setClear(ye)}Ut=Bt},getReversed:function(){return Ut},setTest:function(Bt){Bt?ht(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Bt){et!==Bt&&!k&&(i.depthMask(Bt),et=Bt)},setFunc:function(Bt){if(Ut&&(Bt=Vm[Bt]),rt!==Bt){switch(Bt){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Bt}},setLocked:function(Bt){k=Bt},setClear:function(Bt){zt!==Bt&&(Ut&&(Bt=1-Bt),i.clearDepth(Bt),zt=Bt)},reset:function(){k=!1,et=null,rt=null,zt=null,Ut=!1}}}function s(){let k=!1,Ut=null,et=null,rt=null,zt=null,Bt=null,ie=null,ye=null,Ie=null;return{setTest:function(ce){k||(ce?ht(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(ce){Ut!==ce&&!k&&(i.stencilMask(ce),Ut=ce)},setFunc:function(ce,je,Je){(et!==ce||rt!==je||zt!==Je)&&(i.stencilFunc(ce,je,Je),et=ce,rt=je,zt=Je)},setOp:function(ce,je,Je){(Bt!==ce||ie!==je||ye!==Je)&&(i.stencilOp(ce,je,Je),Bt=ce,ie=je,ye=Je)},setLocked:function(ce){k=ce},setClear:function(ce){Ie!==ce&&(i.clearStencil(ce),Ie=ce)},reset:function(){k=!1,Ut=null,et=null,rt=null,zt=null,Bt=null,ie=null,ye=null,Ie=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,m=[],_=null,M=!1,g=null,p=null,E=null,v=null,u=null,I=null,C=null,P=new Jt(0,0,0),D=0,T=!1,y=null,U=null,Y=null,V=null,G=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,dt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec($)[1]),K=dt>=1):$.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=dt>=2);let bt=null,Dt={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),mt=new Ee().fromArray(Q),W=new Ee().fromArray(at);function st(k,Ut,et,rt){let zt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(k,Bt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<et;ie++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Ut+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Bt}let It={};It[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Xi),gt(!1),Ct(Pl),ht(i.CULL_FACE),L(yn);function ht(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ht(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function vt(k,Ut){return f[k]!==Ut?(i.bindFramebuffer(k,Ut),f[k]=Ut,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ut),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Lt(k,Ut){let et=m,rt=!1;if(k){et=d.get(Ut),et===void 0&&(et=[],d.set(Ut,et));let zt=k.textures;if(et.length!==zt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ie=zt.length;Bt<ie;Bt++)et[Bt]=i.COLOR_ATTACHMENT0+Bt;et.length=zt.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function ee(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let ot={[di]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ot[wh]=i.MIN,ot[Eh]=i.MAX;let wt={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[Na]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function L(k,Ut,et,rt,zt,Bt,ie,ye,Ie,ce){if(k===yn){M===!0&&(Ht(i.BLEND),M=!1);return}if(M===!1&&(ht(i.BLEND),M=!0),k!==Sh){if(k!==g||ce!==T){if((p!==di||u!==di)&&(i.blendEquation(i.FUNC_ADD),p=di,u=di),ce)switch(k){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,v=null,I=null,C=null,P.set(0,0,0),D=0,g=k,T=ce}return}zt=zt||Ut,Bt=Bt||et,ie=ie||rt,(Ut!==p||zt!==u)&&(i.blendEquationSeparate(ot[Ut],ot[zt]),p=Ut,u=zt),(et!==E||rt!==v||Bt!==I||ie!==C)&&(i.blendFuncSeparate(wt[et],wt[rt],wt[Bt],wt[ie]),E=et,v=rt,I=Bt,C=ie),(ye.equals(P)===!1||Ie!==D)&&(i.blendColor(ye.r,ye.g,ye.b,Ie),P.copy(ye),D=Ie),g=k,T=!1}function Wt(k,Ut){k.side===Ce?Ht(i.CULL_FACE):ht(i.CULL_FACE);let et=k.side===Ve;Ut&&(et=!et),gt(et),k.blending===Vi&&k.transparent===!1?L(yn):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let rt=k.stencilWrite;o.setTest(rt),rt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function Ct(k){k!==yh?(ht(i.CULL_FACE),k!==U&&(k===Pl?i.cullFace(i.BACK):k===Mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),U=k}function At(k){k!==Y&&(K&&i.lineWidth(k),Y=k)}function qt(k,Ut,et){k?(ht(i.POLYGON_OFFSET_FILL),(V!==Ut||G!==et)&&(i.polygonOffset(Ut,et),V=Ut,G=et)):Ht(i.POLYGON_OFFSET_FILL)}function Ot(k){k?ht(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+tt-1),bt!==k&&(i.activeTexture(k),bt=k)}function S(k,Ut,et){et===void 0&&(bt===null?et=i.TEXTURE0+tt-1:et=bt);let rt=Dt[et];rt===void 0&&(rt={type:void 0,texture:void 0},Dt[et]=rt),(rt.type!==k||rt.texture!==Ut)&&(bt!==et&&(i.activeTexture(et),bt=et),i.bindTexture(k,Ut||It[k]),rt.type=k,rt.texture=Ut)}function b(){let k=Dt[bt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function O(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function B(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(k){mt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function pt(k){W.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),W.copy(k))}function Yt(k,Ut){let et=c.get(Ut);et===void 0&&(et=new WeakMap,c.set(Ut,et));let rt=et.get(k);rt===void 0&&(rt=i.getUniformBlockIndex(Ut,k.name),et.set(k,rt))}function kt(k,Ut){let rt=c.get(Ut).get(k);l.get(Ut)!==rt&&(i.uniformBlockBinding(Ut,rt,k.__bindingPointIndex),l.set(Ut,rt))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},bt=null,Dt={},f={},d=new WeakMap,m=[],_=null,M=!1,g=null,p=null,E=null,v=null,u=null,I=null,C=null,P=new Jt(0,0,0),D=0,T=!1,y=null,U=null,Y=null,V=null,G=null,mt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ht,bindFramebuffer:vt,drawBuffers:Lt,useProgram:ee,setBlending:L,setMaterial:Wt,setFlipSided:gt,setCullFace:Ct,setLineWidth:At,setPolygonOffset:qt,setScissorTest:Ot,activeTexture:R,bindTexture:S,unbindTexture:b,compressedTexImage2D:w,compressedTexImage3D:O,texImage2D:xt,texImage3D:Et,updateUBOMapping:Yt,uniformBlockBinding:kt,texStorage2D:Mt,texStorage3D:j,texSubImage2D:B,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:it,scissor:Tt,viewport:pt,reset:Qt}}function Cc(i,t,e,n){let s=Gm(n);switch(e){case qc:return i*t;case Zc:return i*t;case Jc:return i*t*2;case _l:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pr:case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kc:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case Un:case Gc:return{byteLength:1,components:1};case bs:case Wc:case mn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case xi:case pl:case vn:return{byteLength:4,components:1};case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return m?new OffscreenCanvas(R,S):_r("canvas")}function M(R,S,b){let w=1,O=Ot(R);if((O.width>b||O.height>b)&&(w=b/Math.max(O.width,O.height)),w<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let B=Math.floor(w*O.width),X=Math.floor(w*O.height);f===void 0&&(f=_(B,X));let J=S?_(B,X):f;return J.width=B,J.height=X,J.getContext("2d").drawImage(R,0,0,B,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+B+"x"+X+")."),J}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,b,w,O=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let B=S;if(S===i.RED&&(b===i.FLOAT&&(B=i.R32F),b===i.HALF_FLOAT&&(B=i.R16F),b===i.UNSIGNED_BYTE&&(B=i.R8)),S===i.RED_INTEGER&&(b===i.UNSIGNED_BYTE&&(B=i.R8UI),b===i.UNSIGNED_SHORT&&(B=i.R16UI),b===i.UNSIGNED_INT&&(B=i.R32UI),b===i.BYTE&&(B=i.R8I),b===i.SHORT&&(B=i.R16I),b===i.INT&&(B=i.R32I)),S===i.RG&&(b===i.FLOAT&&(B=i.RG32F),b===i.HALF_FLOAT&&(B=i.RG16F),b===i.UNSIGNED_BYTE&&(B=i.RG8)),S===i.RG_INTEGER&&(b===i.UNSIGNED_BYTE&&(B=i.RG8UI),b===i.UNSIGNED_SHORT&&(B=i.RG16UI),b===i.UNSIGNED_INT&&(B=i.RG32UI),b===i.BYTE&&(B=i.RG8I),b===i.SHORT&&(B=i.RG16I),b===i.INT&&(B=i.RG32I)),S===i.RGB_INTEGER&&(b===i.UNSIGNED_BYTE&&(B=i.RGB8UI),b===i.UNSIGNED_SHORT&&(B=i.RGB16UI),b===i.UNSIGNED_INT&&(B=i.RGB32UI),b===i.BYTE&&(B=i.RGB8I),b===i.SHORT&&(B=i.RGB16I),b===i.INT&&(B=i.RGB32I)),S===i.RGBA_INTEGER&&(b===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),b===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),b===i.UNSIGNED_INT&&(B=i.RGBA32UI),b===i.BYTE&&(B=i.RGBA8I),b===i.SHORT&&(B=i.RGBA16I),b===i.INT&&(B=i.RGBA32I)),S===i.RGB&&b===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),S===i.RGBA){let X=O?qr:le.getTransfer(w);b===i.FLOAT&&(B=i.RGBA32F),b===i.HALF_FLOAT&&(B=i.RGBA16F),b===i.UNSIGNED_BYTE&&(B=X===fe?i.SRGB8_ALPHA8:i.RGBA8),b===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),b===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function u(R,S){let b;return R?S===null||S===xi||S===Zi?b=i.DEPTH24_STENCIL8:S===vn?b=i.DEPTH32F_STENCIL8:S===bs&&(b=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===Zi?b=i.DEPTH_COMPONENT24:S===vn?b=i.DEPTH_COMPONENT32F:S===bs&&(b=i.DEPTH_COMPONENT16),b}function I(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=R.target;S.removeEventListener("dispose",C),D(S),S.isVideoTexture&&h.delete(S)}function P(R){let S=R.target;S.removeEventListener("dispose",P),y(S)}function D(R){let S=n.get(R);if(S.__webglInit===void 0)return;let b=R.source,w=d.get(b);if(w){let O=w[S.__cacheKey];O.usedTimes--,O.usedTimes===0&&T(R),Object.keys(w).length===0&&d.delete(b)}n.remove(R)}function T(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let b=R.source,w=d.get(b);delete w[S.__cacheKey],a.memory.textures--}function y(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(S.__webglFramebuffer[w]))for(let O=0;O<S.__webglFramebuffer[w].length;O++)i.deleteFramebuffer(S.__webglFramebuffer[w][O]);else i.deleteFramebuffer(S.__webglFramebuffer[w]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[w])}else{if(Array.isArray(S.__webglFramebuffer))for(let w=0;w<S.__webglFramebuffer.length;w++)i.deleteFramebuffer(S.__webglFramebuffer[w]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let w=0;w<S.__webglColorRenderbuffer.length;w++)S.__webglColorRenderbuffer[w]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[w]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let b=R.textures;for(let w=0,O=b.length;w<O;w++){let B=n.get(b[w]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(b[w])}n.remove(R)}let U=0;function Y(){U=0}function V(){let R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function G(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function tt(R,S){let b=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.version>0&&b.__version!==R.version){let w=R.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(b,R,S);return}}e.bindTexture(i.TEXTURE_2D,b.__webglTexture,i.TEXTURE0+S)}function K(R,S){let b=n.get(R);if(R.version>0&&b.__version!==R.version){W(b,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,b.__webglTexture,i.TEXTURE0+S)}function dt(R,S){let b=n.get(R);if(R.version>0&&b.__version!==R.version){W(b,R,S);return}e.bindTexture(i.TEXTURE_3D,b.__webglTexture,i.TEXTURE0+S)}function $(R,S){let b=n.get(R);if(R.version>0&&b.__version!==R.version){st(b,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+S)}let bt={[_i]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Dt={[sn]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Q={[Yh]:i.NEVER,[jh]:i.ALWAYS,[Zh]:i.LESS,[jc]:i.LEQUAL,[Jh]:i.EQUAL,[Qh]:i.GEQUAL,[$h]:i.GREATER,[Kh]:i.NOTEQUAL};function at(R,S){if(S.type===vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===ea||S.magFilter===Fs||S.magFilter===gi||S.minFilter===xn||S.minFilter===ea||S.minFilter===Fs||S.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,bt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,bt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,bt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Dt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Dt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Fs&&S.minFilter!==gi||S.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let b=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function mt(R,S){let b=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));let w=S.source,O=d.get(w);O===void 0&&(O={},d.set(w,O));let B=G(S);if(B!==R.__cacheKey){O[B]===void 0&&(O[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,b=!0),O[B].usedTimes++;let X=O[R.__cacheKey];X!==void 0&&(O[R.__cacheKey].usedTimes--,X.usedTimes===0&&T(S)),R.__cacheKey=B,R.__webglTexture=O[B].texture}return b}function W(R,S,b){let w=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(w=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(w=i.TEXTURE_3D);let O=mt(R,S),B=S.source;e.bindTexture(w,R.__webglTexture,i.TEXTURE0+b);let X=n.get(B);if(B.version!==X.__version||O===!0){e.activeTexture(i.TEXTURE0+b);let J=le.getPrimaries(le.workingColorSpace),it=S.colorSpace===Yn?null:le.getPrimaries(S.colorSpace),Mt=S.colorSpace===Yn||J===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let j=M(S.image,!1,s.maxTextureSize);j=qt(S,j);let xt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Tt=v(S.internalFormat,xt,Et,S.colorSpace,S.isVideoTexture);at(w,S);let pt,Yt=S.mipmaps,kt=S.isVideoTexture!==!0,Qt=X.__version===void 0||O===!0,k=B.dataReady,Ut=I(S,j);if(S.isDepthTexture)Tt=u(S.format===Ji,S.type),Qt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,Tt,j.width,j.height,0,xt,Et,null));else if(S.isDataTexture)if(Yt.length>0){kt&&Qt&&e.texStorage2D(i.TEXTURE_2D,Ut,Tt,Yt[0].width,Yt[0].height);for(let et=0,rt=Yt.length;et<rt;et++)pt=Yt[et],kt?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,xt,Et,pt.data):e.texImage2D(i.TEXTURE_2D,et,Tt,pt.width,pt.height,0,xt,Et,pt.data);S.generateMipmaps=!1}else kt?(Qt&&e.texStorage2D(i.TEXTURE_2D,Ut,Tt,j.width,j.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,xt,Et,j.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,j.width,j.height,0,xt,Et,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){kt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Tt,Yt[0].width,Yt[0].height,j.depth);for(let et=0,rt=Yt.length;et<rt;et++)if(pt=Yt[et],S.format!==dn)if(xt!==null)if(kt){if(k)if(S.layerUpdates.size>0){let zt=Cc(pt.width,pt.height,S.format,S.type);for(let Bt of S.layerUpdates){let ie=pt.data.subarray(Bt*zt/pt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Bt,pt.width,pt.height,1,xt,ie)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,pt.width,pt.height,j.depth,xt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Tt,pt.width,pt.height,j.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,pt.width,pt.height,j.depth,xt,Et,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Tt,pt.width,pt.height,j.depth,0,xt,Et,pt.data)}else{kt&&Qt&&e.texStorage2D(i.TEXTURE_2D,Ut,Tt,Yt[0].width,Yt[0].height);for(let et=0,rt=Yt.length;et<rt;et++)pt=Yt[et],S.format!==dn?xt!==null?kt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,xt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Tt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,xt,Et,pt.data):e.texImage2D(i.TEXTURE_2D,et,Tt,pt.width,pt.height,0,xt,Et,pt.data)}else if(S.isDataArrayTexture)if(kt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Tt,j.width,j.height,j.depth),k)if(S.layerUpdates.size>0){let et=Cc(j.width,j.height,S.format,S.type);for(let rt of S.layerUpdates){let zt=j.data.subarray(rt*et/j.data.BYTES_PER_ELEMENT,(rt+1)*et/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,j.width,j.height,1,xt,Et,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,xt,Et,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,j.width,j.height,j.depth,0,xt,Et,j.data);else if(S.isData3DTexture)kt?(Qt&&e.texStorage3D(i.TEXTURE_3D,Ut,Tt,j.width,j.height,j.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,xt,Et,j.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,j.width,j.height,j.depth,0,xt,Et,j.data);else if(S.isFramebufferTexture){if(Qt)if(kt)e.texStorage2D(i.TEXTURE_2D,Ut,Tt,j.width,j.height);else{let et=j.width,rt=j.height;for(let zt=0;zt<Ut;zt++)e.texImage2D(i.TEXTURE_2D,zt,Tt,et,rt,0,xt,Et,null),et>>=1,rt>>=1}}else if(Yt.length>0){if(kt&&Qt){let et=Ot(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Tt,et.width,et.height)}for(let et=0,rt=Yt.length;et<rt;et++)pt=Yt[et],kt?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,xt,Et,pt):e.texImage2D(i.TEXTURE_2D,et,Tt,xt,Et,pt);S.generateMipmaps=!1}else if(kt){if(Qt){let et=Ot(j);e.texStorage2D(i.TEXTURE_2D,Ut,Tt,et.width,et.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Et,j)}else e.texImage2D(i.TEXTURE_2D,0,Tt,xt,Et,j);g(S)&&p(w),X.__version=B.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function st(R,S,b){if(S.image.length!==6)return;let w=mt(R,S),O=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+b);let B=n.get(O);if(O.version!==B.__version||w===!0){e.activeTexture(i.TEXTURE0+b);let X=le.getPrimaries(le.workingColorSpace),J=S.colorSpace===Yn?null:le.getPrimaries(S.colorSpace),it=S.colorSpace===Yn||X===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,j=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let rt=0;rt<6;rt++)!Mt&&!j?xt[rt]=M(S.image[rt],!0,s.maxCubemapSize):xt[rt]=j?S.image[rt].image:S.image[rt],xt[rt]=qt(S,xt[rt]);let Et=xt[0],Tt=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),Yt=v(S.internalFormat,Tt,pt,S.colorSpace),kt=S.isVideoTexture!==!0,Qt=B.__version===void 0||w===!0,k=O.dataReady,Ut=I(S,Et);at(i.TEXTURE_CUBE_MAP,S);let et;if(Mt){kt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Yt,Et.width,Et.height);for(let rt=0;rt<6;rt++){et=xt[rt].mipmaps;for(let zt=0;zt<et.length;zt++){let Bt=et[zt];S.format!==dn?Tt!==null?kt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,Bt.width,Bt.height,Tt,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,Yt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,Bt.width,Bt.height,Tt,pt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,Yt,Bt.width,Bt.height,0,Tt,pt,Bt.data)}}}else{if(et=S.mipmaps,kt&&Qt){et.length>0&&Ut++;let rt=Ot(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,Yt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(j){kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,xt[rt].width,xt[rt].height,Tt,pt,xt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Yt,xt[rt].width,xt[rt].height,0,Tt,pt,xt[rt].data);for(let zt=0;zt<et.length;zt++){let ie=et[zt].image[rt].image;kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,ie.width,ie.height,Tt,pt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,Yt,ie.width,ie.height,0,Tt,pt,ie.data)}}else{kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt,pt,xt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Yt,Tt,pt,xt[rt]);for(let zt=0;zt<et.length;zt++){let Bt=et[zt];kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,Tt,pt,Bt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,Yt,Tt,pt,Bt.image[rt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),B.__version=O.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function It(R,S,b,w,O,B){let X=r.convert(b.format,b.colorSpace),J=r.convert(b.type),it=v(b.internalFormat,X,J,b.colorSpace),Mt=n.get(S),j=n.get(b);if(j.__renderTarget=S,!Mt.__hasExternalTextures){let xt=Math.max(1,S.width>>B),Et=Math.max(1,S.height>>B);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,B,it,xt,Et,S.depth,0,X,J,null):e.texImage2D(O,B,it,xt,Et,0,X,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ct(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,w,O,j.__webglTexture,0,gt(S)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,w,O,j.__webglTexture,B),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(R,S,b){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let w=S.depthTexture,O=w&&w.isDepthTexture?w.type:null,B=u(S.stencilBuffer,O),X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=gt(S);Ct(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,B,S.width,S.height):b?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,B,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,B,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,R)}else{let w=S.textures;for(let O=0;O<w.length;O++){let B=w[O],X=r.convert(B.format,B.colorSpace),J=r.convert(B.type),it=v(B.internalFormat,X,J,B.colorSpace),Mt=gt(S);b&&Ct(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,it,S.width,S.height):Ct(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let w=n.get(S.depthTexture);w.__renderTarget=S,(!w.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);let O=w.__webglTexture,B=gt(S);if(S.depthTexture.format===Hi)Ct(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(S.depthTexture.format===Ji)Ct(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function vt(R){let S=n.get(R),b=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let w=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),w){let O=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,w.removeEventListener("dispose",O)};w.addEventListener("dispose",O),S.__depthDisposeCallback=O}S.__boundDepthTexture=w}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");Ht(S.__webglFramebuffer,R)}else if(b){S.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[w]),S.__webglDepthbuffer[w]===void 0)S.__webglDepthbuffer[w]=i.createRenderbuffer(),ht(S.__webglDepthbuffer[w],R,!1);else{let O=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=S.__webglDepthbuffer[w];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,B)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ht(S.__webglDepthbuffer,R,!1);else{let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,O)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,S,b){let w=n.get(R);S!==void 0&&It(w.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),b!==void 0&&vt(R)}function ee(R){let S=R.texture,b=n.get(R),w=n.get(S);R.addEventListener("dispose",P);let O=R.textures,B=R.isWebGLCubeRenderTarget===!0,X=O.length>1;if(X||(w.__webglTexture===void 0&&(w.__webglTexture=i.createTexture()),w.__version=S.version,a.memory.textures++),B){b.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0){b.__webglFramebuffer[J]=[];for(let it=0;it<S.mipmaps.length;it++)b.__webglFramebuffer[J][it]=i.createFramebuffer()}else b.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){b.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)b.__webglFramebuffer[J]=i.createFramebuffer()}else b.__webglFramebuffer=i.createFramebuffer();if(X)for(let J=0,it=O.length;J<it;J++){let Mt=n.get(O[J]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ct(R)===!1){b.__webglMultisampledFramebuffer=i.createFramebuffer(),b.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let J=0;J<O.length;J++){let it=O[J];b.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,b.__webglColorRenderbuffer[J]);let Mt=r.convert(it.format,it.colorSpace),j=r.convert(it.type),xt=v(it.internalFormat,Mt,j,it.colorSpace,R.isXRRenderTarget===!0),Et=gt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,xt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,b.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(b.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(b.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture),at(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)It(b.__webglFramebuffer[J][it],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it);else It(b.__webglFramebuffer[J],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){for(let J=0,it=O.length;J<it;J++){let Mt=O[J],j=n.get(Mt);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),at(i.TEXTURE_2D,Mt),It(b.__webglFramebuffer,R,Mt,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,0),g(Mt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,w.__webglTexture),at(J,S),S.mipmaps&&S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)It(b.__webglFramebuffer[it],R,S,i.COLOR_ATTACHMENT0,J,it);else It(b.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,J,0);g(S)&&p(J),e.unbindTexture()}R.depthBuffer&&vt(R)}function ot(R){let S=R.textures;for(let b=0,w=S.length;b<w;b++){let O=S[b];if(g(O)){let B=E(R),X=n.get(O).__webglTexture;e.bindTexture(B,X),p(B),e.unbindTexture()}}}let wt=[],L=[];function Wt(R){if(R.samples>0){if(Ct(R)===!1){let S=R.textures,b=R.width,w=R.height,O=i.COLOR_BUFFER_BIT,B=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(R),J=S.length>1;if(J)for(let it=0;it<S.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let it=0;it<S.length;it++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let Mt=n.get(S[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,b,w,0,0,b,w,O,i.NEAREST),l===!0&&(wt.length=0,L.length=0,wt.push(i.COLOR_ATTACHMENT0+it),R.depthBuffer&&R.resolveDepthBuffer===!1&&(wt.push(B),L.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let it=0;it<S.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let Mt=n.get(S[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function Ct(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function qt(R,S){let b=R.colorSpace,w=R.format,O=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||b!==ss&&b!==Yn&&(le.getTransfer(b)===fe?(w!==dn||O!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",b)),S}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=Y,this.setTexture2D=tt,this.setTexture2DArray=K,this.setTexture3D=dt,this.setTextureCube=$,this.rebindTextures=Lt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Ct}function Xm(i,t){function e(n,s=Yn){let r,a=le.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===dn)return i.RGBA;if(n===Zc)return i.LUMINANCE;if(n===Jc)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===$c)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===hr||n===ur||n===fr||n===dr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===Qa)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===mo||n===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pr)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===_o||n===xo||n===vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var No=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xe=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`,Fo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:Ym,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oo=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,_=null,M=new Fo,g=e.getContextAttributes(),p=null,E=null,v=[],u=[],I=new yt,C=null,P=new We;P.viewport=new Ee;let D=new We;D.viewport=new Ee;let T=[P,D],y=new No,U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=v[W];return st===void 0&&(st=new ys,v[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=v[W];return st===void 0&&(st=new ys,v[W]=st),st.getGripSpace()},this.getHand=function(W){let st=v[W];return st===void 0&&(st=new ys,v[W]=st),st.getHandSpace()};function V(W){let st=u.indexOf(W.inputSource);if(st===-1)return;let It=v[st];It!==void 0&&(It.update(W.inputSource,W.frame,c||a),It.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let W=0;W<v.length;W++){let st=u[W];st!==null&&(u[W]=null,v[W].disconnect(st))}U=null,Y=null,M.reset(),t.setRenderTarget(p),m=null,d=null,f=null,s=null,E=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new qe(m.framebufferWidth,m.framebufferHeight,{format:dn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,It=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Ji:Hi,It=g.stencil?Zi:xi);let Ht={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new qe(d.textureWidth,d.textureHeight,{format:dn,type:Un,depthTexture:new Er(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function tt(W){for(let st=0;st<W.removed.length;st++){let It=W.removed[st],ht=u.indexOf(It);ht>=0&&(u[ht]=null,v[ht].disconnect(It))}for(let st=0;st<W.added.length;st++){let It=W.added[st],ht=u.indexOf(It);if(ht===-1){for(let vt=0;vt<v.length;vt++)if(vt>=u.length){u.push(It),ht=vt;break}else if(u[vt]===null){u[vt]=It,ht=vt;break}if(ht===-1)break}let Ht=v[ht];Ht&&Ht.connect(It)}}let K=new z,dt=new z;function $(W,st,It){K.setFromMatrixPosition(st.matrixWorld),dt.setFromMatrixPosition(It.matrixWorld);let ht=K.distanceTo(dt),Ht=st.projectionMatrix.elements,vt=It.projectionMatrix.elements,Lt=Ht[14]/(Ht[10]-1),ee=Ht[14]/(Ht[10]+1),ot=(Ht[9]+1)/Ht[5],wt=(Ht[9]-1)/Ht[5],L=(Ht[8]-1)/Ht[0],Wt=(vt[8]+1)/vt[0],gt=Lt*L,Ct=Lt*Wt,At=ht/(-L+Wt),qt=At*-L;if(st.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(qt),W.translateZ(At),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ht[10]===-1)W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Ot=Lt+At,R=ee+At,S=gt-qt,b=Ct+(ht-qt),w=ot*ee/R*Ot,O=wt*ee/R*Ot;W.projectionMatrix.makePerspective(S,b,w,O,Ot,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function bt(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let st=W.near,It=W.far;M.texture!==null&&(M.depthNear>0&&(st=M.depthNear),M.depthFar>0&&(It=M.depthFar)),y.near=D.near=P.near=st,y.far=D.far=P.far=It,(U!==y.near||Y!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),U=y.near,Y=y.far),P.layers.mask=W.layers.mask|2,D.layers.mask=W.layers.mask|4,y.layers.mask=P.layers.mask|D.layers.mask;let ht=W.parent,Ht=y.cameras;bt(y,ht);for(let vt=0;vt<Ht.length;vt++)bt(Ht[vt],ht);Ht.length===2?$(y,P,D):y.projectionMatrix.copy(P.projectionMatrix),Dt(W,y,ht)};function Dt(W,st,It){It===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(It.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let Q=null;function at(W,st){if(h=st.getViewerPose(c||a),_=st,h!==null){let It=h.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let ht=!1;It.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let vt=0;vt<It.length;vt++){let Lt=It[vt],ee=null;if(m!==null)ee=m.getViewport(Lt);else{let wt=f.getViewSubImage(d,Lt);ee=wt.viewport,vt===0&&(t.setRenderTargetTextures(E,wt.colorTexture,d.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(E))}let ot=T[vt];ot===void 0&&(ot=new We,ot.layers.enable(vt),ot.viewport=new Ee,T[vt]=ot),ot.matrix.fromArray(Lt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Lt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ee.x,ee.y,ee.width,ee.height),vt===0&&(y.matrix.copy(ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(ot)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let vt=f.getDepthInformation(It[0]);vt&&vt.isValid&&vt.texture&&M.init(t,vt,s.renderState)}}for(let It=0;It<v.length;It++){let ht=u[It],Ht=v[It];ht!==null&&Ht!==void 0&&Ht.update(ht,st,c||a)}Q&&Q(W,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let mt=new ih;mt.setAnimationLoop(at),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}},ui=new Mn,Jm=new ge;function $m(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,nh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,v,u){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,u)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ve&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ve&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),v=E.envMap,u=E.envMapRotation;v&&(g.envMap.value=v,ui.copy(u),ui.x*=-1,ui.y*=-1,ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(ui)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Km(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){let u=v.program;n.uniformBlockBinding(E,u)}function c(E,v){let u=s[E.id];u===void 0&&(_(E),u=h(E),s[E.id]=u,E.addEventListener("dispose",g));let I=v.program;n.updateUBOMapping(E,I);let C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let v=f();E.__bindingPointIndex=v;let u=i.createBuffer(),I=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,u),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,u),u}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let v=s[E.id],u=E.uniforms,I=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,P=u.length;C<P;C++){let D=Array.isArray(u[C])?u[C]:[u[C]];for(let T=0,y=D.length;T<y;T++){let U=D[T];if(m(U,C,T,I)===!0){let Y=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],G=0;for(let tt=0;tt<V.length;tt++){let K=V[tt],dt=M(K);typeof K=="number"||typeof K=="boolean"?(U.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,Y+G,U.__data)):K.isMatrix3?(U.__data[0]=K.elements[0],U.__data[1]=K.elements[1],U.__data[2]=K.elements[2],U.__data[3]=0,U.__data[4]=K.elements[3],U.__data[5]=K.elements[4],U.__data[6]=K.elements[5],U.__data[7]=0,U.__data[8]=K.elements[6],U.__data[9]=K.elements[7],U.__data[10]=K.elements[8],U.__data[11]=0):(K.toArray(U.__data,G),G+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,v,u,I){let C=E.value,P=v+"_"+u;if(I[P]===void 0)return typeof C=="number"||typeof C=="boolean"?I[P]=C:I[P]=C.clone(),!0;{let D=I[P];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return I[P]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function _(E){let v=E.uniforms,u=0,I=16;for(let P=0,D=v.length;P<D;P++){let T=Array.isArray(v[P])?v[P]:[v[P]];for(let y=0,U=T.length;y<U;y++){let Y=T[y],V=Array.isArray(Y.value)?Y.value:[Y.value];for(let G=0,tt=V.length;G<tt;G++){let K=V[G],dt=M(K),$=u%I,bt=$%dt.boundary,Dt=$+bt;u+=bt,Dt!==0&&I-Dt<dt.storage&&(u+=I-Dt),Y.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=u,u+=dt.storage}}}let C=u%I;return C>0&&(u+=I-C),E.__size=u,E.__cache={},this}function M(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function g(E){let v=E.target;v.removeEventListener("dispose",g);let u=a.indexOf(v.__bindingPointIndex);a.splice(u,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ar=class{constructor(t={}){let{canvas:e=eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),M=new Int32Array(4),g=null,p=null,E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Zn,this.toneMappingExposure=1;let u=this,I=!1,C=0,P=0,D=null,T=-1,y=null,U=new Ee,Y=new Ee,V=null,G=new Jt(0),tt=0,K=e.width,dt=e.height,$=1,bt=null,Dt=null,Q=new Ee(0,0,K,dt),at=new Ee(0,0,K,dt),mt=!1,W=new Ts,st=!1,It=!1,ht=new ge,Ht=new ge,vt=new z,Lt=new Ee,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function wt(){return D===null?$:1}let L=n;function Wt(x,N){return e.getContext(x,N)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),L===null){let N="webgl2";if(L=Wt(N,x),L===null)throw Wt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let gt,Ct,At,qt,Ot,R,S,b,w,O,B,X,J,it,Mt,j,xt,Et,Tt,pt,Yt,kt,Qt,k;function Ut(){gt=new dp(L),gt.init(),kt=new Xm(L,gt),Ct=new op(L,gt,t,kt),At=new Hm(L,gt),Ct.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),qt=new gp(L),Ot=new Rm,R=new Wm(L,gt,At,Ot,Ct,kt,qt),S=new cp(u),b=new fp(u),w=new Su(L),Qt=new rp(L,w),O=new pp(L,w,qt,Qt),B=new xp(L,O,w,qt),Tt=new _p(L,Ct,R),j=new lp(Ot),X=new Cm(u,S,b,gt,Ct,Qt,j),J=new $m(u,Ot),it=new Im,Mt=new Om(gt),Et=new sp(u,S,b,At,B,m,l),xt=new km(u,B,Ct),k=new Km(L,qt,Ct,At),pt=new ap(L,gt,qt),Yt=new mp(L,gt,qt),qt.programs=X.programs,u.capabilities=Ct,u.extensions=gt,u.properties=Ot,u.renderLists=it,u.shadowMap=xt,u.state=At,u.info=qt}Ut();let et=new Oo(u,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let x=gt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=gt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(x){x!==void 0&&($=x,this.setSize(K,dt,!1))},this.getSize=function(x){return x.set(K,dt)},this.setSize=function(x,N,H=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=x,dt=N,e.width=Math.floor(x*$),e.height=Math.floor(N*$),H===!0&&(e.style.width=x+"px",e.style.height=N+"px"),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(K*$,dt*$).floor()},this.setDrawingBufferSize=function(x,N,H){K=x,dt=N,$=H,e.width=Math.floor(x*H),e.height=Math.floor(N*H),this.setViewport(0,0,x,N)},this.getCurrentViewport=function(x){return x.copy(U)},this.getViewport=function(x){return x.copy(Q)},this.setViewport=function(x,N,H,q){x.isVector4?Q.set(x.x,x.y,x.z,x.w):Q.set(x,N,H,q),At.viewport(U.copy(Q).multiplyScalar($).round())},this.getScissor=function(x){return x.copy(at)},this.setScissor=function(x,N,H,q){x.isVector4?at.set(x.x,x.y,x.z,x.w):at.set(x,N,H,q),At.scissor(Y.copy(at).multiplyScalar($).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(x){At.setScissorTest(mt=x)},this.setOpaqueSort=function(x){bt=x},this.setTransparentSort=function(x){Dt=x},this.getClearColor=function(x){return x.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(x=!0,N=!0,H=!0){let q=0;if(x){let F=!1;if(D!==null){let nt=D.texture.format;F=nt===yl||nt===vl||nt===xl}if(F){let nt=D.texture.type,_t=nt===Un||nt===xi||nt===bs||nt===Zi||nt===ml||nt===gl,Nt=Et.getClearColor(),Pt=Et.getClearAlpha(),Gt=Nt.r,jt=Nt.g,Xt=Nt.b;_t?(_[0]=Gt,_[1]=jt,_[2]=Xt,_[3]=Pt,L.clearBufferuiv(L.COLOR,0,_)):(M[0]=Gt,M[1]=jt,M[2]=Xt,M[3]=Pt,L.clearBufferiv(L.COLOR,0,M))}else q|=L.COLOR_BUFFER_BIT}N&&(q|=L.DEPTH_BUFFER_BIT),H&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),it.dispose(),Mt.dispose(),Ot.dispose(),S.dispose(),b.dispose(),B.dispose(),Qt.dispose(),k.dispose(),X.dispose(),et.dispose(),et.removeEventListener("sessionstart",Si),et.removeEventListener("sessionend",ri),Bn.stop()};function rt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let x=qt.autoReset,N=xt.enabled,H=xt.autoUpdate,q=xt.needsUpdate,F=xt.type;Ut(),qt.autoReset=x,xt.enabled=N,xt.autoUpdate=H,xt.needsUpdate=q,xt.type=F}function Bt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ie(x){let N=x.target;N.removeEventListener("dispose",ie),ye(N)}function ye(x){Ie(x),Ot.remove(x)}function Ie(x){let N=Ot.get(x).programs;N!==void 0&&(N.forEach(function(H){X.releaseProgram(H)}),x.isShaderMaterial&&X.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,H,q,F,nt){N===null&&(N=ee);let _t=F.isMesh&&F.matrixWorld.determinant()<0,Nt=Kt(x,N,H,q,F);At.setMaterial(q,_t);let Pt=H.index,Gt=1;if(q.wireframe===!0){if(Pt=O.getWireframeAttribute(H),Pt===void 0)return;Gt=2}let jt=H.drawRange,Xt=H.attributes.position,oe=jt.start*Gt,pe=(jt.start+jt.count)*Gt;nt!==null&&(oe=Math.max(oe,nt.start*Gt),pe=Math.min(pe,(nt.start+nt.count)*Gt)),Pt!==null?(oe=Math.max(oe,0),pe=Math.min(pe,Pt.count)):Xt!=null&&(oe=Math.max(oe,0),pe=Math.min(pe,Xt.count));let me=pe-oe;if(me<0||me===1/0)return;Qt.setup(F,q,Nt,H,Pt);let Fe,he=pt;if(Pt!==null&&(Fe=w.get(Pt),he=Yt,he.setIndex(Fe)),F.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*wt()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(F.isLine){let Zt=q.linewidth;Zt===void 0&&(Zt=1),At.setLineWidth(Zt*wt()),F.isLineSegments?he.setMode(L.LINES):F.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else F.isPoints?he.setMode(L.POINTS):F.isSprite&&he.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)he.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))he.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Zt=F._multiDrawStarts,Sn=F._multiDrawCounts,ue=F._multiDrawCount,cn=Pt?w.get(Pt).bytesPerElement:1,bi=Ot.get(q).currentProgram.getUniforms();for(let tn=0;tn<ue;tn++)bi.setValue(L,"_gl_DrawID",tn),he.render(Zt[tn]/cn,Sn[tn])}else if(F.isInstancedMesh)he.renderInstances(oe,me,F.count);else if(H.isInstancedBufferGeometry){let Zt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Sn=Math.min(H.instanceCount,Zt);he.renderInstances(oe,me,Sn)}else he.render(oe,me)};function ce(x,N,H){x.transparent===!0&&x.side===Ce&&x.forceSinglePass===!1?(x.side=Ve,x.needsUpdate=!0,ft(x,N,H),x.side=$n,x.needsUpdate=!0,ft(x,N,H),x.side=Ce):ft(x,N,H)}this.compile=function(x,N,H=null){H===null&&(H=x),p=Mt.get(H),p.init(N),v.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),x!==H&&x.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let q=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let nt=F.material;if(nt)if(Array.isArray(nt))for(let _t=0;_t<nt.length;_t++){let Nt=nt[_t];ce(Nt,H,F),q.add(Nt)}else ce(nt,H,F),q.add(nt)}),v.pop(),p=null,q},this.compileAsync=function(x,N,H=null){let q=this.compile(x,N,H);return new Promise(F=>{function nt(){if(q.forEach(function(_t){Ot.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){F(x);return}setTimeout(nt,10)}gt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let je=null;function Je(x){je&&je(x)}function Si(){Bn.stop()}function ri(){Bn.start()}let Bn=new ih;Bn.setAnimationLoop(Je),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(x){je=x,et.setAnimationLoop(x),x===null?Bn.stop():Bn.start()},et.addEventListener("sessionstart",Si),et.addEventListener("sessionend",ri),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),x.isScene===!0&&x.onBeforeRender(u,x,N,D),p=Mt.get(x,v.length),p.init(N),v.push(p),Ht.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),W.setFromProjectionMatrix(Ht),It=this.localClippingEnabled,st=j.init(this.clippingPlanes,It),g=it.get(x,E.length),g.init(),E.push(g),et.enabled===!0&&et.isPresenting===!0){let nt=u.xr.getDepthSensingMesh();nt!==null&&A(nt,N,-1/0,u.sortObjects)}A(x,N,0,u.sortObjects),g.finish(),u.sortObjects===!0&&g.sort(bt,Dt),ot=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ot&&Et.addToRenderList(g,x),this.info.render.frame++,st===!0&&j.beginShadows();let H=p.state.shadowsArray;xt.render(H,x,N),st===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let nt=N.cameras;if(F.length>0)for(let _t=0,Nt=nt.length;_t<Nt;_t++){let Pt=nt[_t];lt(q,F,x,Pt)}ot&&Et.render(x);for(let _t=0,Nt=nt.length;_t<Nt;_t++){let Pt=nt[_t];Z(g,x,Pt,Pt.viewport)}}else F.length>0&&lt(q,F,x,N),ot&&Et.render(x),Z(g,x,N);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),x.isScene===!0&&x.onAfterRender(u,x,N),Qt.resetDefaultState(),T=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],st===!0&&j.setGlobalState(u.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function A(x,N,H,q){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||W.intersectsSprite(x)){q&&Lt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ht);let _t=B.update(x),Nt=x.material;Nt.visible&&g.push(x,_t,Nt,H,Lt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||W.intersectsObject(x))){let _t=B.update(x),Nt=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Lt.copy(x.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(x.matrixWorld).applyMatrix4(Ht)),Array.isArray(Nt)){let Pt=_t.groups;for(let Gt=0,jt=Pt.length;Gt<jt;Gt++){let Xt=Pt[Gt],oe=Nt[Xt.materialIndex];oe&&oe.visible&&g.push(x,_t,oe,H,Lt.z,Xt)}}else Nt.visible&&g.push(x,_t,Nt,H,Lt.z,null)}}let nt=x.children;for(let _t=0,Nt=nt.length;_t<Nt;_t++)A(nt[_t],N,H,q)}function Z(x,N,H,q){let F=x.opaque,nt=x.transmissive,_t=x.transparent;p.setupLightsView(H),st===!0&&j.setGlobalState(u.clippingPlanes,H),q&&At.viewport(U.copy(q)),F.length>0&&Rt(F,N,H),nt.length>0&&Rt(nt,N,H),_t.length>0&&Rt(_t,N,H),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function lt(x,N,H,q){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new qe(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?mn:Un,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let nt=p.state.transmissionRenderTarget[q.id],_t=q.viewport||U;nt.setSize(_t.z,_t.w);let Nt=u.getRenderTarget();u.setRenderTarget(nt),u.getClearColor(G),tt=u.getClearAlpha(),tt<1&&u.setClearColor(16777215,.5),u.clear(),ot&&Et.render(H);let Pt=u.toneMapping;u.toneMapping=Zn;let Gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),st===!0&&j.setGlobalState(u.clippingPlanes,q),Rt(x,H,q),R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Xt=0,oe=N.length;Xt<oe;Xt++){let pe=N[Xt],me=pe.object,Fe=pe.geometry,he=pe.material,Zt=pe.group;if(he.side===Ce&&me.layers.test(q.layers)){let Sn=he.side;he.side=Ve,he.needsUpdate=!0,St(me,H,q,Fe,he,Zt),he.side=Sn,he.needsUpdate=!0,jt=!0}}jt===!0&&(R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt))}u.setRenderTarget(Nt),u.setClearColor(G,tt),Gt!==void 0&&(q.viewport=Gt),u.toneMapping=Pt}function Rt(x,N,H){let q=N.isScene===!0?N.overrideMaterial:null;for(let F=0,nt=x.length;F<nt;F++){let _t=x[F],Nt=_t.object,Pt=_t.geometry,Gt=q===null?_t.material:q,jt=_t.group;Nt.layers.test(H.layers)&&St(Nt,N,H,Pt,Gt,jt)}}function St(x,N,H,q,F,nt){x.onBeforeRender(u,N,H,q,F,nt),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(u,N,H,q,x,nt),F.transparent===!0&&F.side===Ce&&F.forceSinglePass===!1?(F.side=Ve,F.needsUpdate=!0,u.renderBufferDirect(H,N,q,F,x,nt),F.side=$n,F.needsUpdate=!0,u.renderBufferDirect(H,N,q,F,x,nt),F.side=Ce):u.renderBufferDirect(H,N,q,F,x,nt),x.onAfterRender(u,N,H,q,F,nt)}function ft(x,N,H){N.isScene!==!0&&(N=ee);let q=Ot.get(x),F=p.state.lights,nt=p.state.shadowsArray,_t=F.state.version,Nt=X.getParameters(x,F.state,nt,N,H),Pt=X.getProgramCacheKey(Nt),Gt=q.programs;q.environment=x.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(x.isMeshStandardMaterial?b:S).get(x.envMap||q.environment),q.envMapRotation=q.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,Gt===void 0&&(x.addEventListener("dispose",ie),Gt=new Map,q.programs=Gt);let jt=Gt.get(Pt);if(jt!==void 0){if(q.currentProgram===jt&&q.lightsStateVersion===_t)return Vt(x,Nt),jt}else Nt.uniforms=X.getUniforms(x),x.onBeforeCompile(Nt,u),jt=X.acquireProgram(Nt,Pt),Gt.set(Pt,jt),q.uniforms=Nt.uniforms;let Xt=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Xt.clippingPlanes=j.uniform),Vt(x,Nt),q.needsLights=ut(x),q.lightsStateVersion=_t,q.needsLights&&(Xt.ambientLightColor.value=F.state.ambient,Xt.lightProbe.value=F.state.probe,Xt.directionalLights.value=F.state.directional,Xt.directionalLightShadows.value=F.state.directionalShadow,Xt.spotLights.value=F.state.spot,Xt.spotLightShadows.value=F.state.spotShadow,Xt.rectAreaLights.value=F.state.rectArea,Xt.ltc_1.value=F.state.rectAreaLTC1,Xt.ltc_2.value=F.state.rectAreaLTC2,Xt.pointLights.value=F.state.point,Xt.pointLightShadows.value=F.state.pointShadow,Xt.hemisphereLights.value=F.state.hemi,Xt.directionalShadowMap.value=F.state.directionalShadowMap,Xt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Xt.spotShadowMap.value=F.state.spotShadowMap,Xt.spotLightMatrix.value=F.state.spotLightMatrix,Xt.spotLightMap.value=F.state.spotLightMap,Xt.pointShadowMap.value=F.state.pointShadowMap,Xt.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=jt,q.uniformsList=null,jt}function ct(x){if(x.uniformsList===null){let N=x.currentProgram.getUniforms();x.uniformsList=Wi.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function Vt(x,N){let H=Ot.get(x);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Kt(x,N,H,q,F){N.isScene!==!0&&(N=ee),R.resetTextureUnits();let nt=N.fog,_t=q.isMeshStandardMaterial?N.environment:null,Nt=D===null?u.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ss,Pt=(q.isMeshStandardMaterial?b:S).get(q.envMap||_t),Gt=q.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,jt=!!H.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Xt=!!H.morphAttributes.position,oe=!!H.morphAttributes.normal,pe=!!H.morphAttributes.color,me=Zn;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(me=u.toneMapping);let Fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,he=Fe!==void 0?Fe.length:0,Zt=Ot.get(q),Sn=p.state.lights;if(st===!0&&(It===!0||x!==y)){let an=x===y&&q.id===T;j.setState(q,x,an)}let ue=!1;q.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Sn.state.version||Zt.outputColorSpace!==Nt||F.isBatchedMesh&&Zt.batching===!1||!F.isBatchedMesh&&Zt.batching===!0||F.isBatchedMesh&&Zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Zt.instancing===!1||!F.isInstancedMesh&&Zt.instancing===!0||F.isSkinnedMesh&&Zt.skinning===!1||!F.isSkinnedMesh&&Zt.skinning===!0||F.isInstancedMesh&&Zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Zt.instancingMorph===!1&&F.morphTexture!==null||Zt.envMap!==Pt||q.fog===!0&&Zt.fog!==nt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==j.numPlanes||Zt.numIntersection!==j.numIntersection)||Zt.vertexAlphas!==Gt||Zt.vertexTangents!==jt||Zt.morphTargets!==Xt||Zt.morphNormals!==oe||Zt.morphColors!==pe||Zt.toneMapping!==me||Zt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Zt.__version=q.version);let cn=Zt.currentProgram;ue===!0&&(cn=ft(q,N,F));let bi=!1,tn=!1,cs=!1,xe=cn.getUniforms(),gn=Zt.uniforms;if(At.useProgram(cn.program)&&(bi=!0,tn=!0,cs=!0),q.id!==T&&(T=q.id,tn=!0),bi||y!==x){At.buffers.depth.getReversed()?(ht.copy(x.projectionMatrix),iu(ht),su(ht),xe.setValue(L,"projectionMatrix",ht)):xe.setValue(L,"projectionMatrix",x.projectionMatrix),xe.setValue(L,"viewMatrix",x.matrixWorldInverse);let zn=xe.map.cameraPosition;zn!==void 0&&zn.setValue(L,vt.setFromMatrixPosition(x.matrixWorld)),Ct.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(L,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,tn=!0,cs=!0)}if(F.isSkinnedMesh){xe.setOptional(L,F,"bindMatrix"),xe.setOptional(L,F,"bindMatrixInverse");let an=F.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),xe.setValue(L,"boneTexture",an.boneTexture,R))}F.isBatchedMesh&&(xe.setOptional(L,F,"batchingTexture"),xe.setValue(L,"batchingTexture",F._matricesTexture,R),xe.setOptional(L,F,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",F._indirectTexture,R),xe.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",F._colorsTexture,R));let hs=H.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Tt.update(F,H,cn),(tn||Zt.receiveShadow!==F.receiveShadow)&&(Zt.receiveShadow=F.receiveShadow,xe.setValue(L,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(gn.envMap.value=Pt,gn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(gn.envMapIntensity.value=N.environmentIntensity),tn&&(xe.setValue(L,"toneMappingExposure",u.toneMappingExposure),Zt.needsLights&&te(gn,cs),nt&&q.fog===!0&&J.refreshFogUniforms(gn,nt),J.refreshMaterialUniforms(gn,q,$,dt,p.state.transmissionRenderTarget[x.id]),Wi.upload(L,ct(Zt),gn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Wi.upload(L,ct(Zt),gn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(L,"center",F.center),xe.setValue(L,"modelViewMatrix",F.modelViewMatrix),xe.setValue(L,"normalMatrix",F.normalMatrix),xe.setValue(L,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let an=q.uniformsGroups;for(let zn=0,kn=an.length;zn<kn;zn++){let Rl=an[zn];k.update(Rl,cn),k.bind(Rl,cn)}}return cn}function te(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function ut(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,N,H){Ot.get(x.texture).__webglTexture=N,Ot.get(x.depthTexture).__webglTexture=H;let q=Ot.get(x);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=H===void 0,q.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,N){let H=Ot.get(x);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,H=0){D=x,C=N,P=H;let q=!0,F=null,nt=!1,_t=!1;if(x){let Pt=Ot.get(x);if(Pt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(x);else if(Pt.__hasExternalTextures)R.rebindTextures(x,Ot.get(x.texture).__webglTexture,Ot.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Xt=x.depthTexture;if(Pt.__boundDepthTexture!==Xt){if(Xt!==null&&Ot.has(Xt)&&(x.width!==Xt.image.width||x.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(x)}}let Gt=x.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(_t=!0);let jt=Ot.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(jt[N])?F=jt[N][H]:F=jt[N],nt=!0):x.samples>0&&R.useMultisampledRTT(x)===!1?F=Ot.get(x).__webglMultisampledFramebuffer:Array.isArray(jt)?F=jt[H]:F=jt,U.copy(x.viewport),Y.copy(x.scissor),V=x.scissorTest}else U.copy(Q).multiplyScalar($).floor(),Y.copy(at).multiplyScalar($).floor(),V=mt;if(At.bindFramebuffer(L.FRAMEBUFFER,F)&&q&&At.drawBuffers(x,F),At.viewport(U),At.scissor(Y),At.setScissorTest(V),nt){let Pt=Ot.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,H)}else if(_t){let Pt=Ot.get(x.texture),Gt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,H||0,Gt)}T=-1},this.readRenderTargetPixels=function(x,N,H,q,F,nt,_t){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ot.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_t!==void 0&&(Nt=Nt[_t]),Nt){At.bindFramebuffer(L.FRAMEBUFFER,Nt);try{let Pt=x.texture,Gt=Pt.format,jt=Pt.type;if(!Ct.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-q&&H>=0&&H<=x.height-F&&L.readPixels(N,H,q,F,kt.convert(Gt),kt.convert(jt),nt)}finally{let Pt=D!==null?Ot.get(D).__webglFramebuffer:null;At.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(x,N,H,q,F,nt,_t){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ot.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_t!==void 0&&(Nt=Nt[_t]),Nt){let Pt=x.texture,Gt=Pt.format,jt=Pt.type;if(!Ct.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=x.width-q&&H>=0&&H<=x.height-F){At.bindFramebuffer(L.FRAMEBUFFER,Nt);let Xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),L.readPixels(N,H,q,F,kt.convert(Gt),kt.convert(jt),0);let oe=D!==null?Ot.get(D).__webglFramebuffer:null;At.bindFramebuffer(L.FRAMEBUFFER,oe);let pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nu(L,pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer(Xt),L.deleteSync(pe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,N=null,H=0){x.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,x=arguments[1]);let q=Math.pow(2,-H),F=Math.floor(x.image.width*q),nt=Math.floor(x.image.height*q),_t=N!==null?N.x:0,Nt=N!==null?N.y:0;R.setTexture2D(x,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,_t,Nt,F,nt),At.unbindTexture()},this.copyTextureToTexture=function(x,N,H=null,q=null,F=0){x.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,x=arguments[1],N=arguments[2],F=arguments[3]||0,H=null);let nt,_t,Nt,Pt,Gt,jt,Xt,oe,pe,me=x.isCompressedTexture?x.mipmaps[F]:x.image;H!==null?(nt=H.max.x-H.min.x,_t=H.max.y-H.min.y,Nt=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,Gt=H.min.y,jt=H.isBox3?H.min.z:0):(nt=me.width,_t=me.height,Nt=me.depth||1,Pt=0,Gt=0,jt=0),q!==null?(Xt=q.x,oe=q.y,pe=q.z):(Xt=0,oe=0,pe=0);let Fe=kt.convert(N.format),he=kt.convert(N.type),Zt;N.isData3DTexture?(R.setTexture3D(N,0),Zt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Zt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Zt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Sn=L.getParameter(L.UNPACK_ROW_LENGTH),ue=L.getParameter(L.UNPACK_IMAGE_HEIGHT),cn=L.getParameter(L.UNPACK_SKIP_PIXELS),bi=L.getParameter(L.UNPACK_SKIP_ROWS),tn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,jt);let cs=x.isDataArrayTexture||x.isData3DTexture,xe=N.isDataArrayTexture||N.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let gn=Ot.get(x),hs=Ot.get(N),an=Ot.get(gn.__renderTarget),zn=Ot.get(hs.__renderTarget);At.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let kn=0;kn<Nt;kn++)cs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(x).__webglTexture,F,jt+kn),x.isDepthTexture?(xe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,F,pe+kn),L.blitFramebuffer(Pt,Gt,nt,_t,Xt,oe,nt,_t,L.DEPTH_BUFFER_BIT,L.NEAREST)):xe?L.copyTexSubImage3D(Zt,F,Xt,oe,pe+kn,Pt,Gt,nt,_t):L.copyTexSubImage2D(Zt,F,Xt,oe,pe+kn,Pt,Gt,nt,_t);At.bindFramebuffer(L.READ_FRAMEBUFFER,null),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xe?x.isDataTexture||x.isData3DTexture?L.texSubImage3D(Zt,F,Xt,oe,pe,nt,_t,Nt,Fe,he,me.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Zt,F,Xt,oe,pe,nt,_t,Nt,Fe,me.data):L.texSubImage3D(Zt,F,Xt,oe,pe,nt,_t,Nt,Fe,he,me):x.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Xt,oe,nt,_t,Fe,he,me.data):x.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Xt,oe,me.width,me.height,Fe,me.data):L.texSubImage2D(L.TEXTURE_2D,F,Xt,oe,nt,_t,Fe,he,me);L.pixelStorei(L.UNPACK_ROW_LENGTH,Sn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue),L.pixelStorei(L.UNPACK_SKIP_PIXELS,cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,bi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,tn),F===0&&N.generateMipmaps&&L.generateMipmap(Zt),At.unbindTexture()},this.copyTextureToTexture3D=function(x,N,H=null,q=null,F=0){return x.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,q=arguments[1]||null,x=arguments[2],N=arguments[3],F=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,N,H,q,F)},this.initRenderTarget=function(x){Ot.get(x).__webglFramebuffer===void 0&&R.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?R.setTextureCube(x,0):x.isData3DTexture?R.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?R.setTexture2DArray(x,0):R.setTexture2D(x,0),At.unbindTexture()},this.resetState=function(){C=0,P=0,D=null,At.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Bo=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,h=sn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bi=new ge,Rc=new ge,ir=[],Pc=new Nn,Qm=new ge,gs=new $t,_s=new jn,Pr=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Pc.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Pc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),_s.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Rc.multiplyMatrices(n,Bi),gs.matrixWorld=Rc,gs.raycast(t,ir);for(let a=0,o=ir.length;a<o;a++){let l=ir[a];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,_l,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Es=class extends ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ic=new ge,zo=new yr,sr=new jn,rr=new z,ji=class extends Ue{constructor(t=new de,e=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=r,t.ray.intersectsSphere(sr)===!1)return;Ic.copy(s).invert(),zo.copy(t.ray).applyMatrix4(Ic);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=d,M=m;_<M;_++){let g=c.getX(_);rr.fromBufferAttribute(f,g),Lc(rr,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,M=m;_<M;_++)rr.fromBufferAttribute(f,_),Lc(rr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(i,t,e,n,s,r,a){let o=zo.distanceSqToPoint(i);if(o<e){let l=new z;zo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ei=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],a=[],o=new z,l=new ge;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Oe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Oe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},As=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*f+this.aX,c=d*f+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ar=new z,Ia=new Sl,La=new Sl,Da=new Sl,Vo=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ar.subVectors(s[0],s[1]).add(s[0]),c=ar);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(h),m);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),Ia.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,M,g),La.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,M,g),Da.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,M,g)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),La.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Da.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ia.calc(l),La.calc(l),Da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function jm(i,t){let e=1-i;return e*e*t}function tg(i,t){return 2*(1-i)*i*t}function eg(i,t){return i*i*t}function Ms(i,t,e,n){return jm(i,t)+tg(i,e)+eg(i,n)}function ng(i,t){let e=1-i;return e*e*e*t}function ig(i,t){let e=1-i;return 3*e*e*i*t}function sg(i,t){return 3*(1-i)*i*i*t}function rg(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return ng(i,t)+ig(i,e)+sg(i,n)+rg(i,s)}var Ir=class extends ln{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,s.x,r.x,a.x,o.x),Ss(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends ln{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,s.x,r.x,a.x,o.x),Ss(t,s.y,r.y,a.y,o.y),Ss(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends ln{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends ln{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends ln{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,s.x,r.x,a.x),Ms(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends ln{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,s.x,r.x,a.x),Ms(t,s.y,r.y,a.y),Ms(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Dc(o,l.x,c.x,h.x,f.x),Dc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Vo,CubicBezierCurve:Ir,CubicBezierCurve3:Ho,EllipseCurve:As,LineCurve:Lr,LineCurve3:Go,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Wo,SplineCurve:Ur}),qo=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xo[s.type]().fromJSON(s))}return this}},ts=class extends qo{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lr(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ir(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ni=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],m=[],_=0,M=[],g=n/2,p=0;E(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(m,2));function E(){let u=new z,I=new z,C=0,P=(e-t)/n;for(let D=0;D<=r;D++){let T=[],y=D/r,U=y*(e-t)+t;for(let Y=0;Y<=s;Y++){let V=Y/s,G=V*l+o,tt=Math.sin(G),K=Math.cos(G);I.x=U*tt,I.y=-y*n+g,I.z=U*K,f.push(I.x,I.y,I.z),u.set(tt,P,K).normalize(),d.push(u.x,u.y,u.z),m.push(V,1-y),T.push(_++)}M.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let y=M[T][D],U=M[T+1][D],Y=M[T+1][D+1],V=M[T][D+1];(t>0||T!==0)&&(h.push(y,U,V),C+=3),(e>0||T!==r-1)&&(h.push(U,Y,V),C+=3)}c.addGroup(p,C,0),p+=C}function v(u){let I=_,C=new yt,P=new z,D=0,T=u===!0?t:e,y=u===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,g*y,0),d.push(0,y,0),m.push(.5,.5),_++;let U=_;for(let Y=0;Y<=s;Y++){let G=Y/s*l+o,tt=Math.cos(G),K=Math.sin(G);P.x=T*K,P.y=g*y,P.z=T*tt,f.push(P.x,P.y,P.z),d.push(0,y,0),C.x=tt*.5+.5,C.y=K*.5*y+.5,m.push(C.x,C.y),_++}for(let Y=0;Y<s;Y++){let V=I+Y,G=U+Y;u===!0?h.push(G,G+1,V):h.push(G+1,G,V),D+=3}c.addGroup(p,D,u===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let v=new z,u=new z,I=new z;for(let C=0;C<e.length;C+=3)m(e[C+0],v),m(e[C+1],u),m(e[C+2],I),l(v,u,I,E)}function l(E,v,u,I){let C=I+1,P=[];for(let D=0;D<=C;D++){P[D]=[];let T=E.clone().lerp(u,D/C),y=v.clone().lerp(u,D/C),U=C-D;for(let Y=0;Y<=U;Y++)Y===0&&D===C?P[D][Y]=T:P[D][Y]=T.clone().lerp(y,Y/U)}for(let D=0;D<C;D++)for(let T=0;T<2*(C-D)-1;T++){let y=Math.floor(T/2);T%2===0?(d(P[D][y+1]),d(P[D+1][y]),d(P[D][y])):(d(P[D][y+1]),d(P[D+1][y+1]),d(P[D+1][y]))}}function c(E){let v=new z;for(let u=0;u<r.length;u+=3)v.x=r[u+0],v.y=r[u+1],v.z=r[u+2],v.normalize().multiplyScalar(E),r[u+0]=v.x,r[u+1]=v.y,r[u+2]=v.z}function h(){let E=new z;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];let u=g(E)/2/Math.PI+.5,I=p(E)/Math.PI+.5;a.push(u,1-I)}_(),f()}function f(){for(let E=0;E<a.length;E+=6){let v=a[E+0],u=a[E+2],I=a[E+4],C=Math.max(v,u,I),P=Math.min(v,u,I);C>.9&&P<.1&&(v<.2&&(a[E+0]+=1),u<.2&&(a[E+2]+=1),I<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function m(E,v){let u=E*3;v.x=t[u+0],v.y=t[u+1],v.z=t[u+2]}function _(){let E=new z,v=new z,u=new z,I=new z,C=new yt,P=new yt,D=new yt;for(let T=0,y=0;T<r.length;T+=9,y+=6){E.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),u.set(r[T+6],r[T+7],r[T+8]),C.set(a[y+0],a[y+1]),P.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),I.copy(E).add(v).add(u).divideScalar(3);let U=g(I);M(C,y+0,E,U),M(P,y+2,v,U),M(D,y+4,u,U)}}function M(E,v,u,I){I<0&&E.x===1&&(a[v]=E.x-1),u.x===0&&u.z===0&&(a[v]=I/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fn=class extends ts{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ts().fromJSON(s))}return this}},ag={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,d,m;if(n&&(r=ug(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let _=e;_<s;_+=e)f=i[_],d=i[_+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return Cs(r,a,e,o,l,m,0),a}};function lh(i,t,e,n,s){let r,a;if(s===Sg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Uc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Uc(r,i[r],i[r+1],a);return a&&Zr(a,a.next)&&(Ps(a),a=a.next),a}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||we(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&gg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?lg(i,n,s,r):og(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ps(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cg(vi(i),t,e),Cs(i,t,e,n,s,r,2)):a===2&&hg(i,t,e,n,s,r):Cs(vi(i),t,e,n,s,r,1);break}}}function og(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=f&&_.y<=m&&ki(s,o,r,l,a,c,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function lg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,m=o<l?o<c?o:c:l<c?l:c,_=h<f?h<d?h:d:f<d?f:d,M=o>l?o>c?o:c:l>c?l:c,g=h>f?h>d?h:d:f>d?f:d,p=Zo(m,_,t,e,n),E=Zo(M,g,t,e,n),v=i.prevZ,u=i.nextZ;for(;v&&v.z>=p&&u&&u.z<=E;){if(v.x>=m&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&ki(o,h,l,f,c,d,v.x,v.y)&&we(v.prev,v,v.next)>=0||(v=v.prevZ,u.x>=m&&u.x<=M&&u.y>=_&&u.y<=g&&u!==s&&u!==a&&ki(o,h,l,f,c,d,u.x,u.y)&&we(u.prev,u,u.next)>=0))return!1;u=u.nextZ}for(;v&&v.z>=p;){if(v.x>=m&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&ki(o,h,l,f,c,d,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;u&&u.z<=E;){if(u.x>=m&&u.x<=M&&u.y>=_&&u.y<=g&&u!==s&&u!==a&&ki(o,h,l,f,c,d,u.x,u.y)&&we(u.prev,u,u.next)>=0)return!1;u=u.nextZ}return!0}function cg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Zr(s,r)&&ch(s,n,n.next,r)&&Rs(s,r)&&Rs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ps(n),Ps(n.next),n=i=r),n=n.next}while(n!==i);return vi(n)}function hg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vg(a,o)){let l=hh(a,o);a=vi(a,a.next),l=vi(l,l.next),Cs(a,t,e,n,s,r,0),Cs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ug(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(xg(c));for(s.sort(fg),r=0;r<s.length;r++)e=dg(s[r],e);return e}function fg(i,t){return i.x-t.x}function dg(i,t){let e=pg(i,t);if(!e)return t;let n=hh(e,i);return vi(n,n.next),vi(e,e.next)}function pg(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ki(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Rs(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&mg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function mg(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function gg(i,t,e,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_g(s)}function _g(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Zo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ki(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yg(i,t)&&(Rs(i,t)&&Rs(t,i)&&Mg(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Zr(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function ch(i,t,e,n){let s=lr(we(i,t,e)),r=lr(we(i,t,n)),a=lr(we(e,n,i)),o=lr(we(e,n,t));return!!(s!==r&&a!==o||s===0&&or(i,e,t)||r===0&&or(i,n,t)||a===0&&or(e,i,n)||o===0&&or(e,t,n))}function or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lr(i){return i>0?1:i<0?-1:0}function yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rs(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Mg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hh(i,t){let e=new Jo(i.i,i.x,i.y),n=new Jo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uc(i,t,e,n){let s=new Jo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nc(t),Fc(n,t);let a=t.length;e.forEach(Nc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fc(n,e[l]);let o=ag.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends de{constructor(t=new Fn([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:bg,v,u=!1,I,C,P,D;p&&(v=p.getSpacedPoints(h),u=!0,d=!1,I=p.computeFrenetFrames(h,!1),C=new z,P=new z,D=new z),d||(g=0,m=0,_=0,M=0);let T=o.extractPoints(c),y=T.shape,U=T.holes;if(!Jn.isClockWise(y)){y=y.reverse();for(let ot=0,wt=U.length;ot<wt;ot++){let L=U[ot];Jn.isClockWise(L)&&(U[ot]=L.reverse())}}let V=Jn.triangulateShape(y,U),G=y;for(let ot=0,wt=U.length;ot<wt;ot++){let L=U[ot];y=y.concat(L)}function tt(ot,wt,L){return wt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(wt,L)}let K=y.length,dt=V.length;function $(ot,wt,L){let Wt,gt,Ct,At=ot.x-wt.x,qt=ot.y-wt.y,Ot=L.x-ot.x,R=L.y-ot.y,S=At*At+qt*qt,b=At*R-qt*Ot;if(Math.abs(b)>Number.EPSILON){let w=Math.sqrt(S),O=Math.sqrt(Ot*Ot+R*R),B=wt.x-qt/w,X=wt.y+At/w,J=L.x-R/O,it=L.y+Ot/O,Mt=((J-B)*R-(it-X)*Ot)/(At*R-qt*Ot);Wt=B+At*Mt-ot.x,gt=X+qt*Mt-ot.y;let j=Wt*Wt+gt*gt;if(j<=2)return new yt(Wt,gt);Ct=Math.sqrt(j/2)}else{let w=!1;At>Number.EPSILON?Ot>Number.EPSILON&&(w=!0):At<-Number.EPSILON?Ot<-Number.EPSILON&&(w=!0):Math.sign(qt)===Math.sign(R)&&(w=!0),w?(Wt=-qt,gt=At,Ct=Math.sqrt(S)):(Wt=At,gt=qt,Ct=Math.sqrt(S/2))}return new yt(Wt/Ct,gt/Ct)}let bt=[];for(let ot=0,wt=G.length,L=wt-1,Wt=ot+1;ot<wt;ot++,L++,Wt++)L===wt&&(L=0),Wt===wt&&(Wt=0),bt[ot]=$(G[ot],G[L],G[Wt]);let Dt=[],Q,at=bt.concat();for(let ot=0,wt=U.length;ot<wt;ot++){let L=U[ot];Q=[];for(let Wt=0,gt=L.length,Ct=gt-1,At=Wt+1;Wt<gt;Wt++,Ct++,At++)Ct===gt&&(Ct=0),At===gt&&(At=0),Q[Wt]=$(L[Wt],L[Ct],L[At]);Dt.push(Q),at=at.concat(Q)}for(let ot=0;ot<g;ot++){let wt=ot/g,L=m*Math.cos(wt*Math.PI/2),Wt=_*Math.sin(wt*Math.PI/2)+M;for(let gt=0,Ct=G.length;gt<Ct;gt++){let At=tt(G[gt],bt[gt],Wt);ht(At.x,At.y,-L)}for(let gt=0,Ct=U.length;gt<Ct;gt++){let At=U[gt];Q=Dt[gt];for(let qt=0,Ot=At.length;qt<Ot;qt++){let R=tt(At[qt],Q[qt],Wt);ht(R.x,R.y,-L)}}}let mt=_+M;for(let ot=0;ot<K;ot++){let wt=d?tt(y[ot],at[ot],mt):y[ot];u?(P.copy(I.normals[0]).multiplyScalar(wt.x),C.copy(I.binormals[0]).multiplyScalar(wt.y),D.copy(v[0]).add(P).add(C),ht(D.x,D.y,D.z)):ht(wt.x,wt.y,0)}for(let ot=1;ot<=h;ot++)for(let wt=0;wt<K;wt++){let L=d?tt(y[wt],at[wt],mt):y[wt];u?(P.copy(I.normals[ot]).multiplyScalar(L.x),C.copy(I.binormals[ot]).multiplyScalar(L.y),D.copy(v[ot]).add(P).add(C),ht(D.x,D.y,D.z)):ht(L.x,L.y,f/h*ot)}for(let ot=g-1;ot>=0;ot--){let wt=ot/g,L=m*Math.cos(wt*Math.PI/2),Wt=_*Math.sin(wt*Math.PI/2)+M;for(let gt=0,Ct=G.length;gt<Ct;gt++){let At=tt(G[gt],bt[gt],Wt);ht(At.x,At.y,f+L)}for(let gt=0,Ct=U.length;gt<Ct;gt++){let At=U[gt];Q=Dt[gt];for(let qt=0,Ot=At.length;qt<Ot;qt++){let R=tt(At[qt],Q[qt],Wt);u?ht(R.x,R.y+v[h-1].y,v[h-1].x+L):ht(R.x,R.y,f+L)}}}W(),st();function W(){let ot=s.length/3;if(d){let wt=0,L=K*wt;for(let Wt=0;Wt<dt;Wt++){let gt=V[Wt];Ht(gt[2]+L,gt[1]+L,gt[0]+L)}wt=h+g*2,L=K*wt;for(let Wt=0;Wt<dt;Wt++){let gt=V[Wt];Ht(gt[0]+L,gt[1]+L,gt[2]+L)}}else{for(let wt=0;wt<dt;wt++){let L=V[wt];Ht(L[2],L[1],L[0])}for(let wt=0;wt<dt;wt++){let L=V[wt];Ht(L[0]+K*h,L[1]+K*h,L[2]+K*h)}}n.addGroup(ot,s.length/3-ot,0)}function st(){let ot=s.length/3,wt=0;It(G,wt),wt+=G.length;for(let L=0,Wt=U.length;L<Wt;L++){let gt=U[L];It(gt,wt),wt+=gt.length}n.addGroup(ot,s.length/3-ot,1)}function It(ot,wt){let L=ot.length;for(;--L>=0;){let Wt=L,gt=L-1;gt<0&&(gt=ot.length-1);for(let Ct=0,At=h+g*2;Ct<At;Ct++){let qt=K*Ct,Ot=K*(Ct+1),R=wt+Wt+qt,S=wt+gt+qt,b=wt+gt+Ot,w=wt+Wt+Ot;vt(R,S,b,w)}}}function ht(ot,wt,L){l.push(ot),l.push(wt),l.push(L)}function Ht(ot,wt,L){Lt(ot),Lt(wt),Lt(L);let Wt=s.length/3,gt=E.generateTopUV(n,s,Wt-3,Wt-2,Wt-1);ee(gt[0]),ee(gt[1]),ee(gt[2])}function vt(ot,wt,L,Wt){Lt(ot),Lt(wt),Lt(Wt),Lt(wt),Lt(L),Lt(Wt);let gt=s.length/3,Ct=E.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);ee(Ct[0]),ee(Ct[1]),ee(Ct[3]),ee(Ct[1]),ee(Ct[2]),ee(Ct[3])}function Lt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ee(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xo[s.type]().fromJSON(s)),new i(n,t.options)}},bg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],_=t[s*3+2],M=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-f),new yt(d,1-_),new yt(M,1-p)]:[new yt(o,1-l),new yt(h,1-f),new yt(m,1-_),new yt(g,1-p)]}};function Tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fr=class i extends Yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Or=class i extends de{constructor(t=new Fn([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){let f=s.length/3,d=h.extractPoints(e),m=d.shape,_=d.holes;Jn.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=_.length;g<p;g++){let E=_[g];Jn.isClockWise(E)===!0&&(_[g]=E.reverse())}let M=Jn.triangulateShape(m,_);for(let g=0,p=_.length;g<p;g++){let E=_[g];m=m.concat(E)}for(let g=0,p=m.length;g<p;g++){let E=m[g];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let g=0,p=M.length;g<p;g++){let E=M[g],v=E[0]+f,u=E[1]+f,I=E[2]+f;n.push(v,u,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return wg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function wg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var es=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,d=new z,m=[],_=[],M=[],g=[];for(let p=0;p<=n;p++){let E=[],v=p/n,u=0;p===0&&a===0?u=.5/e:p===n&&l===Math.PI&&(u=-.5/e);for(let I=0;I<=e;I++){let C=I/e;f.x=-t*Math.cos(s+C*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+C*r)*Math.sin(a+v*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),g.push(C+u,1-v),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let v=h[p][E+1],u=h[p][E],I=h[p+1][E],C=h[p+1][E+1];(p!==0||a>0)&&m.push(v,u,C),(p!==n-1||l<Math.PI)&&m.push(u,I,C)}this.setIndex(m),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(M,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ns=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,f=new z,d=new z;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let M=_/s*r,g=m/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let M=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,E=(s+1)*m+_;a.push(M,g,E),a.push(g,p,E)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Br=class extends be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ve=class extends ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zr=class extends ve{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function cr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$o=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,o=2*e-n;break;case Nl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:a=t,l=2*n-e;break;case Nl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,p=-d*g+2*d*M-d*_,E=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*_+1,v=(-1-m)*g+(1.5+m)*M+.5*_,u=m*g-m*M;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+E*a[c+I]+v*a[l+I]+u*a[f+I];return r}},Ko=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Qo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Eg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,m=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[d+_]||M!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=yo;var yi=class extends pn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=mr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends pn{};jo.prototype.ValueTypeName="color";var tl=class extends pn{};tl.prototype.ValueTypeName="number";var el=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends pn{InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends pn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=mr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends pn{};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},Ag=new il,sl=class{constructor(t){this.manager=t!==void 0?t:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hr=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ua=new ge,Oc=new z,Bc=new z,rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bc),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var al=class extends rl{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function zc(){return performance.now()}var bl="\\[\\]\\.:\\/",Cg=new RegExp("["+bl+"]","g"),Tl="[^"+bl+"]",Rg="[^"+bl.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Ig=/(WCOD+)?/.source.replace("WCOD",Rg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Ug=new RegExp("^"+Pg+Ig+Lg+Dg+"$"),Ng=["material","materials","bones","map"],ol=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=ol;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fg=new Ki(-1,1,1,-1,0,1),El=class extends de{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},Og=new El,si=class{constructor(t){this._mesh=new $t(Og,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var $r=class extends rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ii.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new si(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ds=class extends rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Kr=class extends rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Qr=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(Jr),this.copyPass.material.blending=yn,this.clock=new Wr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ds!==void 0&&(a instanceof Ds?n=!0:a instanceof Kr&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jr=class extends rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Jt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var uh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Jt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var os=class i extends rn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new Jt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,a,{type:mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new qe(r,a,{type:mn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new qe(r,a,{type:mn});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=uh;this.highPassUniforms=ii.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new yt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Jr;this.copyUniforms=ii.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Jt,this.oldClearAlpha=1,this.basic=new Se,this.fsQuad=new si(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};os.BlurDirectionX=new yt(1,0);os.BlurDirectionY=new yt(0,1);var fh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ta=class extends rn{constructor(){super();let t=fh;this.uniforms=ii.clone(t.uniforms),this.material=new Br({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new si(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Al(i,t,e){let n=[],s=[],r=t;for(let[o,l,c,h]of i)for(let f=0;f<r;f++){let d=f/r*Math.PI*2,m=Math.cos(d),_=Math.sin(d),M=2/e;n.push(o,(c+h)/2+(h-c)/2*Math.sign(_)*Math.abs(_)**M,l*Math.sign(m)*Math.abs(m)**M)}for(let o=0;o+1<i.length;o++)for(let l=0;l<r;l++){let c=o*r+l,h=o*r+(l+1)%r;s.push(c,c+r,h,h,c+r,h+r)}for(let[o,l]of[[0,0],[i.length-1,1]]){let c=n.length/3,[h,,f,d]=i[o];n.push(h,(f+d)/2,0);for(let m=0;m<r;m++){let _=o*r+m,M=o*r+(m+1)%r;l?s.push(c,M,_):s.push(c,_,M)}}let a=new de;return a.setAttribute("position",new ne(n,3)),a.setIndex(s),a.computeVertexNormals(),a}var dh=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],a=i[n+1],o=i[Math.min(i.length-1,n+2)];for(let l=0;l<t;l++){let c=l/t;e.push(r.map((h,f)=>.5*(2*r[f]+(a[f]-s[f])*c+(2*s[f]-5*r[f]+4*a[f]-o[f])*c*c+(3*r[f]-s[f]-3*a[f]+o[f])*c*c*c)))}}return e.push(i[i.length-1]),e},ph={p:{L:4.5,w:.98,b:[[-1,.8,.42,.8],[-.93,.95,.26,.95],[-.62,1,.18,.98],[-.2,.94,.16,.8],[.2,.94,.16,.77],[.58,1,.17,.8],[.86,.94,.17,.62],[1,.72,.22,.44]],g:[[-.72,.5,.78,.92],[-.42,.68,.76,1.13],[-.1,.7,.72,1.2],[.14,.68,.7,1.1],[.45,.6,.68,.8]],wr:.345,fx:.6,rx:-.6,wing:1},x:{L:4.65,w:1.03,b:[[-1,.78,.4,.76],[-.92,.97,.22,.92],[-.6,1.02,.15,.96],[-.2,.9,.13,.74],[.22,.92,.13,.72],[.6,1.02,.14,.77],[.87,.95,.13,.54],[1,.66,.17,.34]],g:[[-.82,.3,.8,.9],[-.45,.58,.74,1.06],[-.05,.66,.68,1.13],[.2,.64,.66,1.02],[.52,.52,.64,.74]],wr:.355,fx:.62,rx:-.6,wing:2},s:{L:4.8,w:.95,b:[[-1,.82,.38,.92],[-.95,.94,.26,1],[-.6,.98,.21,1.02],[-.1,.98,.2,.97],[.35,.98,.2,.94],[.7,.97,.21,.88],[.94,.9,.23,.74],[1,.76,.3,.62]],g:[[-.78,.66,.96,1.02],[-.5,.76,.94,1.38],[-.1,.78,.92,1.45],[.15,.77,.92,1.38],[.45,.7,.9,.96]],wr:.34,fx:.6,rx:-.58,wing:0},g:{L:5.3,w:1,b:[[-1,.8,.4,.98],[-.95,.94,.28,1.08],[-.6,.99,.23,1.12],[-.1,.99,.22,1.1],[.35,.98,.22,1.08],[.75,.97,.23,1.04],[.96,.92,.25,.94],[1,.82,.32,.84]],g:[[-.74,.68,1.04,1.1],[-.5,.77,1.02,1.5],[-.1,.79,1.02,1.58],[.12,.78,1.02,1.5],[.36,.72,1,1.08]],wr:.38,fx:.64,rx:-.6,wing:0},v:{L:4.8,w:1,b:[[-1,.84,.48,1.1],[-.96,.95,.36,1.18],[-.6,1,.32,1.16],[-.1,1,.31,1.12],[.35,1,.31,1.1],[.75,.98,.32,1.04],[.95,.92,.34,.92],[1,.8,.42,.8]],g:[[-.92,.72,1.12,1.42],[-.7,.8,1.1,1.68],[-.1,.82,1.08,1.74],[.14,.81,1.08,1.64],[.42,.76,1.06,1.12]],wr:.4,fx:.62,rx:-.6,wing:0},c:{L:3.7,w:.84,b:[[-1,.84,.42,1],[-.94,.96,.28,1.06],[-.5,1,.23,1.04],[0,1,.22,1],[.45,1,.22,.97],[.8,.97,.24,.88],[.96,.88,.27,.74],[1,.74,.34,.62]],g:[[-.93,.72,1,1.28],[-.7,.8,.98,1.5],[-.1,.82,.96,1.55],[.2,.8,.95,1.42],[.56,.74,.93,1]],wr:.31,fx:.64,rx:-.62,wing:0},t:{L:5.3,w:1,b:[[-1,.92,.48,1.12],[-.97,.98,.42,1.18],[-.4,1,.4,1.2],[.1,1,.38,1.18],[.4,1,.38,1.12],[.8,.98,.4,1.02],[.96,.94,.42,.92],[1,.86,.48,.82]],g:[[-.3,.76,1.14,1.6],[-.1,.8,1.12,1.8],[.1,.8,1.1,1.8],[.3,.78,1.1,1.5],[.52,.72,1.08,1.14]],wr:.42,fx:.62,rx:-.62,wing:0}},mh={};function Bg(i,t,e){let n=[i,t,e].map(s=>s.toFixed(3)).join();return mh[n]||(mh[n]=new Ne(i,t,e))}var gh={},On=(i,t)=>gh[i]||(gh[i]=new ve(t)),Us;function zg(i){Us||(Us=kg());let t=new Xe,e=new $t(Us[0],On("tire",{color:1052691,roughness:.85})),n=new $t(Us[1],On("rim",{color:13225172,metalness:.95,roughness:.22})),s=new $t(Us[2],On("disc",{color:3816514,metalness:.8,roughness:.4}));return t.add(e,n,s),t.scale.set(i/.35,i/.35,i/.35),e.castShadow=!0,t}function kg(){let i=new ns(.265,.09,10,26);i.scale(1,1,1.45);let t=[],e=[],n=[];for(let h=0;h<5;h++)for(let f of[-1,1]){let d=h/5*Math.PI*2+f*.13,m=h/5*Math.PI*2+f*.3,_=e.length/3,M=.028;for(let[g,p]of[[.125,1],[.07,1.1]])for(let[E,v,u]of[[.04,d,-1],[.04,d,1],[.225,m,1],[.225,m,-1]]){let I=Math.cos(v),C=Math.sin(v);e.push(I*E-C*M*u*p,C*E+I*M*u*p,g)}for(let g of[[0,1,2],[0,2,3],[4,6,5],[4,7,6],[0,4,1],[1,4,5],[2,6,3],[3,6,7],[1,5,2],[2,5,6],[0,3,4],[3,7,4]])n.push(...g.map(p=>p+_))}let s=new ns(.222,.018,6,26),r=s.attributes.position,a=s.index,o=e.length/3;for(let h=0;h<r.count;h++)e.push(r.getX(h),r.getY(h),r.getZ(h)+.11);for(let h=0;h<a.count;h++)n.push(a.getX(h)+o);let l=new de;l.setAttribute("position",new ne(e,3)),l.setIndex(n),l.computeVertexNormals();let c=new Ye(.215,.215,.08,20);return c.rotateX(Math.PI/2),[i,l,c]}function _h(i){let t=ph[i.kind]||ph.p,e=new Xe,n=new Xe,s=t.L/2,r=t.w;e.add(n);let a=new zr({color:i.color||"#c22",metalness:.35,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.15}),o=On("glass",{color:658708,metalness:.7,roughness:.08,envMapIntensity:1.6}),l=On("blk",{color:723726,roughness:.55,metalness:.3}),c=(Q,at,mt,W,st,It)=>{let ht=new $t(Q,at);return ht.position.set(mt||0,W||0,st||0),(It||n).add(ht),ht},h=dh(t.b.map(([Q,at,mt,W])=>[Q*s,at*r,mt,W]),5),f=c(Al(h,36,5.4),a);f.castShadow=!0;let d=dh(t.g.map(([Q,at,mt,W])=>[Q*s,at*r,mt-.12,W]),5),m=c(Al(d,24,3.2),o);m.castShadow=!0;let _=Math.max(...t.g.map(Q=>Q[3])),M=d.filter(Q=>Q[3]>_-.13).map(([Q,at,,mt])=>[Q,at*.8,mt-.035,mt+.012]);M.length>2&&i.kind!=="x"&&c(Al(M,20,3.2),a);let g=Q=>{let at=0;for(;at<h.length-2&&h[at+1][0]<Q;)at++;let mt=h[at],W=h[at+1],st=Math.min(1,Math.max(0,(Q-mt[0])/(W[0]-mt[0])));return mt.map((It,ht)=>It+(W[ht]-It)*st)},p=(Q,at,mt,W,st,It,ht,Ht)=>c(Bg(W,st,It),ht,Q,at,mt,Ht),E=g(s*.965),v=(E[2]+E[3])/2;p(s*.95,E[2]-.015,0,.24,.03,E[1]*1.9,l);let u=On("hl",{color:16777215,emissive:15397631,emissiveIntensity:3.2}),I=new ve({color:5244168,emissive:16712976,emissiveIntensity:.95}),C=g(s),P=C[3]-C[2],D=(C[2]+C[3])/2,T=(Q,at,mt)=>{let W=new Fn;W.moveTo(-Q+mt,-at),W.lineTo(Q-mt,-at),W.quadraticCurveTo(Q,-at,Q,-at+mt),W.lineTo(Q,at-mt),W.quadraticCurveTo(Q,at,Q-mt,at),W.lineTo(-Q+mt,at),W.quadraticCurveTo(-Q,at,-Q,at-mt),W.lineTo(-Q,-at+mt),W.quadraticCurveTo(-Q,-at,-Q+mt,-at);let st=new Is(W,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:5});return st.rotateY(Math.PI/2),st},y=On("chr",{color:14080482,metalness:1,roughness:.18});if(i.kind==="p"||i.kind==="x"){c(T(C[1]*.4,P*.24,.03),l,s-.02,C[2]+P*.34,0);for(let Q of[-1,1])c(T(C[1]*.2,P*.3,.04),l,s-.035,C[2]+P*.4,Q*C[1]*.74)}else{let Q=i.kind==="g"?.34:.5,at=i.kind==="g"?.4:.24,mt=C[2]+P*(i.kind==="g"?.52:.62);c(T(C[1]*Q+.02,P*at+.02,.05),y,s-.045,mt,0),c(T(C[1]*Q,P*at,.04),l,s-.03,mt,0);let W=i.kind==="g"?9:0;for(let st=0;st<W;st++)p(s+.035,mt,(st-(W-1)/2)*C[1]*Q*.21,.012,P*at*1.85,.018,y);if(!W)for(let st=-1;st<2;st++)p(s+.035,mt+st*P*.13,0,.012,.016,C[1]*Q*1.9,y);c(T(C[1]*.62,P*.1,.02),l,s-.03,C[2]+P*.13,0)}{let Q=i.kind==="p"||i.kind==="x"?s*.9:s*.972,at=g(Q),mt=i.kind==="p"||i.kind==="x";for(let W of[-1,1]){let st=at[2]+(at[3]-at[2])*(mt?.8:.7),It=W*at[1]*.8,ht=p(Q,st,It,.16,mt?.09:.17,.4,l);ht.rotation.y=W*(mt?.5:.24);for(let Ht of mt?[0]:[-.045,.045]){let vt=p(Q+(mt?.02:.012),st+Ht,It,.15,mt?.035:.04,.36,u);vt.rotation.y=ht.rotation.y}}}let U=g(-s*.985),Y=g(-s*.95),V=U[2]+(U[3]-U[2])*.66,G=U[1]*.94,tt=-s*1.004;{let Q=new Fn,at=G*.98,mt=.105,W=.07;Q.moveTo(-at+W,-mt),Q.lineTo(at-W,-mt),Q.quadraticCurveTo(at,-mt,at,-mt+W),Q.lineTo(at,mt-W),Q.quadraticCurveTo(at,mt,at-W,mt),Q.lineTo(-at+W,mt),Q.quadraticCurveTo(-at,mt,-at,mt-W),Q.lineTo(-at,-mt+W),Q.quadraticCurveTo(-at,-mt,-at+W,-mt);let st=new Is(Q,{depth:.09,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:5});st.rotateY(-Math.PI/2),c(st,l,tt+.075,V,0);let It=i.kind==="x"?1:i.kind==="v"||i.kind==="c"||i.kind==="t"?2:i.kind==="p"?0:3;for(let ht of[-1,1])if(It===0)for(let Ht of[.8,.52]){let vt=new ns(.066,.021,8,22);vt.rotateY(Math.PI/2),c(vt,I,tt-.028,V,ht*G*Ht);let Lt=new ni(.03,14);Lt.rotateY(-Math.PI/2),c(Lt,I,tt-.03,V,ht*G*Ht)}else if(It===1)p(tt-.02,V+.035,ht*G*.6,.03,.026,G*.66,I),p(tt-.02,V-.035,ht*G*.74,.03,.026,G*.38,I);else if(It===2)p(tt-.02,V,ht*G*.8,.03,.15,G*.28,I),p(tt-.02,V,ht*G*.62,.032,.05,G*.1,u);else{for(let Ht=0;Ht<4;Ht++)p(tt-.02,V,ht*G*(.9-Ht*.1),.03,.13,G*.07,I);p(tt-.02,V+.055,ht*G*.45,.03,.016,G*.5,I)}}p(-s*.96,Y[2]+.05,0,.24,.2,Y[1]*1.6,l);for(let Q=-2;Q<3;Q++)p(-s*.99,Y[2]-.02,Q*.24*r,.26,.14,.025,l);let K=[];for(let Q of[-1,1]){let at=c(new Ye(.058,.058,.16,12),On("exh",{color:12106950,metalness:1,roughness:.25}),-s*1,Y[2]+.1,Q*.42*r);at.rotation.z=Math.PI/2,K.push(new z(-s*1.04,Y[2]+.1,Q*.42*r))}let dt=c(new He(.52,.13),new ve({map:Hg(i.plate||"\uCE90\uC2AC 7272"),roughness:.6,emissive:2236962}),-s*1.012,V-.235,0);dt.rotation.y=-Math.PI/2;for(let Q of[-1,1]){p(0,.17+(t.b[3][2]-.16),Q*r*.96,t.L*.46,.06,.1,l);let at=t.g[3],mt=p(at[0]*s+.18,at[2]+.1,Q*(r*.86),.13,.09,.2,a);mt.castShadow=!1}if(t.wing||i.gt){let Q=t.wing===2?1.12:1.1,at=r*.93,mt=p(-s*.9,Q,0,.34,.035,at*2,t.wing===2||i.gt?l:a);mt.rotation.z=.12;for(let W of[-1,1])p(-s*.86,Q-.13,W*.52,.12,.26,.035,l),p(-s*.9,Q,W*at,.38,.13,.025,l)}if(i.gt)for(let Q of[-1,1]){let at=new $t(Vg(h,Q*.2,.12),On("stripe",{color:16053492,roughness:.3,metalness:.2}));n.add(at)}let $=[],bt=r*.99-.1,Dt=new Ye(t.wr*1.16,t.wr*1.16,.16,24);Dt.rotateX(Math.PI/2);for(let[Q,at]of[[t.fx*s,1],[t.rx*s,0]])for(let mt of[-1,1]){let W=c(Dt,l,Q,t.wr*1.05,mt*(g(Q)[1]-.215)),st=new Xe;st.position.set(Q,t.wr,mt*(g(Q)[1]-.165));let It=zg(t.wr);mt<0&&(It.rotation.y=Math.PI),st.add(It),e.add(st),$.push({st,w:It,fr:at,s:mt})}return e.userData={body:n,wh:$,TL:I,ex:K,len:t.L,wid:r*2,paint:a,wr:t.wr,hl:s},e}function Vg(i,t,e){let n=[],s=[];i.forEach(([a,,,o],l)=>{let c=1-Math.abs(a)*0;if(n.push(a,o+.006,t-e/2,a,o+.006,t+e/2),l){let h=l*2;s.push(h-2,h-1,h,h-1,h+1,h)}});let r=new de;return r.setAttribute("position",new ne(n,3)),r.setIndex(s),r.computeVertexNormals(),r}var Cl={};function Hg(i){if(Cl[i])return Cl[i];let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="#f2f2ee",e.fillRect(0,0,256,64),e.fillStyle="#1d4fa3",e.fillRect(0,0,24,64),e.fillStyle="#111",e.font="bold 38px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,140,34);let n=new ei(t);return n.colorSpace=De,Cl[i]=n}var Ze=8,Te=15,Qe=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ei(n);return s.colorSpace=De,s.wrapS=s.wrapT=_i,s.anisotropy=8,s};function Gg(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}function xh(i,t){let e=i.length,n=i.map(v=>v[0]),s=i.map(v=>v[1]),r=(Math.min(...n)+Math.max(...n))/2,a=(Math.min(...s)+Math.max(...s))/2,o=i.map(v=>[(v[0]-r)*t,(v[1]-a)*t]);for(let v=0;v<12;v++)o=o.map((u,I)=>{let C=o[(I+e-1)%e],P=o[(I+1)%e];return[(C[0]+2*u[0]+P[0])/4,(C[1]+2*u[1]+P[1])/4]});for(let v=0;v<160;v++){let u=o.map((I,C)=>{let P=o[(C+e-1)%e],D=o[(C+1)%e],T=Math.atan2(I[1]-P[1],I[0]-P[0]),y=Math.atan2(D[1]-I[1],D[0]-I[0]),U=Math.abs(Math.atan2(Math.sin(y-T),Math.cos(y-T))),Y=Math.hypot(D[0]-P[0],D[1]-P[1])/2;return U/Y>.021739130434782608});if(!u.some(I=>I))break;o=o.map((I,C)=>{let P=0;for(let y=-5;y<6;y++)u[(C+y+e)%e]&&(P=1);if(!P)return I;let D=o[(C+e-1)%e],T=o[(C+1)%e];return[(D[0]+2*I[0]+T[0])/4,(D[1]+2*I[1]+T[1])/4]})}let l=[];for(let v=0;v<e;v++){let u=o[(v+e-1)%e],I=o[v],C=o[(v+1)%e],P=o[(v+2)%e];for(let D=0;D<12;D++){let T=D/12;l.push([0,1].map(y=>.5*(2*I[y]+(C[y]-u[y])*T+(2*u[y]-5*I[y]+4*C[y]-P[y])*T*T+(3*I[y]-u[y]-3*C[y]+P[y])*T*T*T)))}}let c=0,h=l.map((v,u)=>{let I=l[(u+1)%l.length],C=Math.hypot(I[0]-v[0],I[1]-v[1]),P=c;return c+=C,P}),f=Math.round(c/3),d=c/f,m=[],_=0;for(let v=0;v<f;v++){let u=v*d;for(;_<l.length-1&&h[_+1]<=u;)_++;let I=l[_],C=l[(_+1)%l.length],P=(_+1<l.length?h[_+1]:c)-h[_],D=(u-h[_])/P;m.push({x:I[0]+(C[0]-I[0])*D,z:I[1]+(C[1]-I[1])*D})}let M=v=>Math.atan2(Math.sin(v),Math.cos(v));m.forEach((v,u)=>{let I=m[(u+f-1)%f],C=m[(u+1)%f];v.h=Math.atan2(C.z-I.z,C.x-I.x)}),m.forEach((v,u)=>{let I=0;for(let C=-3;C<3;C++)I+=M(m[(u+C+1+f)%f].h-m[(u+C+f)%f].h);v.k=I/(6*d)});let g=(v,u)=>6.5*Math.sin(v*.0085+1.1)*Math.cos(u*.0102-.6)+2.6*Math.sin(v*.017+u*.013);return m.forEach(v=>{v.y=g(v.x,v.z)}),{S:m,N:f,L:c,ds:d,at:(v,u)=>{v=(v%c+c)%c;let I=v/d,C=Math.floor(I)%f,P=I-Math.floor(I),D=m[C],T=m[(C+1)%f];return u=u||{},u.i=C,u.x=D.x+(T.x-D.x)*P,u.z=D.z+(T.z-D.z)*P,u.y=D.y+(T.y-D.y)*P,u.h=D.h+M(T.h-D.h)*P,u.k=D.k+(T.k-D.k)*P,u},find:(v,u,I)=>{let C=0,P=1e18,D=I===void 0?f:18;for(let tt=I===void 0?0:-D;tt<D;tt++){let K=((I||0)+tt+f*2)%f,dt=m[K],$=(dt.x-v)**2+(dt.z-u)**2;$<P&&(P=$,C=K)}let T=m[C],y=v-T.x,U=u-T.z,Y=Math.cos(T.h),V=Math.sin(T.h),G=y*Y+U*V;return{i:C,s:((C*d+G)%c+c)%c,d:-y*V+U*Y,h:T.h+T.k*G}},hy:g,wrap:M}}function Ns(i,t,e,n,s,r,a,o,l,c){let h=[],f=[],d=[],m=a===void 0,_=m?0:a,M=m?i.N:o;for(let p=_;p<=M;p++){let E=i.S[(p+i.N)%i.N],v=Math.cos(E.h),u=Math.sin(E.h);for(let[I,C,P]of[[t,n,l||0],[e,s,c===void 0?1:c]])h.push(E.x-u*I,E.y+C,E.z+v*I),f.push(P,p*i.ds/r);if(p>_){let I=(p-_)*2;e>t?d.push(I-2,I-1,I,I-1,I+1,I):d.push(I-2,I,I-1,I-1,I,I+1)}}let g=new de;return g.setAttribute("position",new ne(h,3)),g.setAttribute("uv",new ne(f,2)),g.setIndex(d),g.computeVertexNormals(),g}var Wg=["\uB178\uB798\uBC29","\uCE58\uD0A8","PC\uBC29","\uB2F9\uAD6C\uC7A5","\uD638\uD154","\uD3EC\uCC28","24\uC2DC","\uCE90\uC2AC","\uACE0\uAE43\uC9D1","\uC57C\uC2DD","\uD55C\uAC15","\uC11C\uC6B8","\uB9E5\uC8FC","\uC624\uB77D\uC2E4","\uC0AC\uC6B0\uB098","\uAD6D\uBC25"],Xg=["CASTLE GP","SEOUL NIGHT","\uD55C\uAC15 \uB808\uC774\uC2A4","\uCE90\uC2AC \uD0C0\uC774\uC5B4","DRIFT!","\uC624\uB77D\uC2E4 72","NITRO","\uB0A8\uC0B0 \uBAA8\uD130\uC2A4"];function vh(i,t,e){let n=Gg(e.seed||7),s=!!e.low,r=(b,w)=>b+(w-b)*n(),a=[],o=t.S,l=t.N,c=o.map(b=>b.x),h=o.map(b=>b.z),f=Math.min(...c)-420,d=Math.max(...c)+420,m=Math.min(...h)-420,_=Math.max(...h)+420,M=(b,w)=>{let O=1e18;for(let B=0;B<l;B+=3){let X=o[B],J=(X.x-b)**2+(X.z-w)**2;J<O&&(O=J)}return Math.sqrt(O)},g=new $t(new es(1900,24,14),new be({side:Ve,depthWrite:!1,fog:!1,uniforms:{a:{value:new Jt(e.sky[0])},b:{value:new Jt(e.sky[1])},c:{value:new Jt(e.sky[2])}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c;float h(vec3 q){return fract(sin(dot(floor(q),vec3(12.9,78.2,37.7)))*43758.5);}void main(){float y=max(p.y,0.);vec3 k=mix(c,b,smoothstep(0.,.16,y));k=mix(k,a,smoothstep(.1,.6,y));float s=step(.9975,h(p*220.))*smoothstep(.12,.4,y);k+=vec3(s*.8);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));g.renderOrder=-10,i.add(g);let p=new $t(new ni(60,40),new Se({color:16774096,fog:!1}));p.position.set(-900,760,-1300),p.lookAt(0,0,0),i.add(p);let E=s?50:90,v=new He(d-f+1600,_-m+1600,E,E);v.rotateX(-Math.PI/2),v.translate((f+d)/2,0,(m+_)/2);{let b=v.attributes.position;for(let w=0;w<b.count;w++)b.setY(w,t.hy(b.getX(w),b.getZ(w))-.9)}v.computeVertexNormals();let u=Qe(256,256,(b,w,O)=>{b.fillStyle=e.ground,b.fillRect(0,0,w,O);for(let B=0;B<2600;B++)b.fillStyle="rgba("+(n()<.5?"0,0,0":"120,190,130")+","+r(.03,.12)+")",b.fillRect(n()*w,n()*O,2,r(2,6))});u.repeat.set(160,160);let I=new $t(v,new ve({map:u,roughness:1}));I.receiveShadow=!0,i.add(I);let C=Qe(1024,1024,(b,w,O)=>{b.fillStyle="#3a3c45",b.fillRect(0,0,w,O);for(let X=0;X<26e3;X++){let J=r(-20,24);b.fillStyle=J>0?"rgba(255,255,255,"+J/420+")":"rgba(0,0,0,"+-J/160+")",b.fillRect(n()*w,n()*O,2,2)}let B=b.createLinearGradient(0,0,w,0);for(let X of[.31,.69])B.addColorStop(X-.12,"rgba(0,0,0,0)"),B.addColorStop(X,"rgba(8,8,12,.38)"),B.addColorStop(X+.12,"rgba(0,0,0,0)");b.fillStyle=B,b.fillRect(0,0,w,O),b.fillStyle="#f2f2f2",b.fillRect(16,0,12,O),b.fillRect(w-28,0,12,O),b.fillStyle="rgba(245,245,245,.9)";for(let X of[.25,.5,.75])for(let J=0;J<2;J++)b.fillRect(w*X-5,J*O/2,10,O*.21)}),P=new $t(Ns(t,-Ze,Ze,0,0,24),new ve({map:C,roughness:.62,metalness:.12,envMapIntensity:.55}));P.receiveShadow=!0,i.add(P);let D=Qe(32,128,(b,w,O)=>{b.fillStyle="#e9e9ea",b.fillRect(0,0,w,O),b.fillStyle="#d81f2a",b.fillRect(0,0,w,O/2)}),T=Qe(256,256,(b,w,O)=>{b.fillStyle=e.run,b.fillRect(0,0,w,O);for(let B=0;B<3e3;B++)b.fillStyle="rgba(0,0,0,"+r(.03,.12)+")",b.fillRect(n()*w,n()*O,3,3)}),y=new ve({map:D,roughness:.6}),U=new ve({map:T,roughness:.95}),Y=Qe(2048,64,(b,w,O)=>{b.fillStyle="#e8e9ee",b.fillRect(0,0,w,O);let B=["#1d3fae","#c8202b","#f0b400","#151823","#0c8f6a","#7a2bd0"];Xg.forEach((X,J)=>{b.fillStyle=B[J%6],b.fillRect(J*256,0,254,O),b.fillStyle=J%6===2?"#111":"#fff",b.font="italic 900 40px sans-serif",b.textAlign="center",b.textBaseline="middle",b.fillText(X,J*256+127,34,236)})}),V=Y.clone();V.rotation=Math.PI/2,V.center.set(0,0);for(let b of[-1,1]){let w=Ns(t,b*Ze,b*(Ze+1.3),.015,.07,4),O=new $t(w,y);O.receiveShadow=!0,i.add(O);let B=Ns(t,b*(Ze+1.3),b*Te,.04,-.05,12),X=new $t(B,U);X.receiveShadow=!0,i.add(X);let J=[],it=[],Mt=[];for(let Et=0;Et<=l;Et++){let Tt=o[Et%l],pt=Math.cos(Tt.h),Yt=Math.sin(Tt.h);J.push(Tt.x-Yt*b*Te,Tt.y-.6,Tt.z+pt*b*Te,Tt.x-Yt*b*Te,Tt.y+1.05,Tt.z+pt*b*Te);let kt=Et*t.ds/64*-b;if(it.push(kt,-.4,kt,1),Et){let Qt=Et*2;Mt.push(Qt-2,Qt,Qt-1,Qt-1,Qt,Qt+1)}}let j=new de;j.setAttribute("position",new ne(J,3)),j.setAttribute("uv",new ne(it,2)),j.setIndex(Mt),j.computeVertexNormals(),Y.wrapT=Pn,i.add(new $t(j,new ve({map:Y,side:Ce,roughness:.5,emissive:16777215,emissiveMap:Y,emissiveIntensity:.22})));let xt=Ns(t,b*Te,b*(Te+.12),1.12,1.2,10);i.add(new $t(xt,new Se({color:b<0?e.neon[0]:e.neon[1],side:Ce})))}let G=new Ue,tt=(b,w,O,B)=>{if(!O.length)return;let X=new Pr(b,w,O.length);return O.forEach((J,it)=>{G.position.set(J[0],J[1],J[2]),G.rotation.set(0,J[3]||0,0),G.scale.set(J[4]||1,J[5]||1,J[6]||1),G.updateMatrix(),X.setMatrixAt(it,G.matrix),J[7]&&X.setColorAt(it,new Jt(J[7]))}),X.castShadow=!!B,X.frustumCulled=!1,i.add(X),X},K=[],dt=[],$=[];for(let b=0;b<l;b+=14){let w=o[b],O=b/14%2?1:-1,B=Math.cos(w.h),X=Math.sin(w.h),J=xt=>[w.x-X*O*xt,w.z+B*O*xt],it=J(Te+1),Mt=J(Te-2),j=J(Te-5);K.push([it[0],w.y+4.5,it[1],0]),dt.push([Mt[0],w.y+9.4,Mt[1],-w.h]),$.push([j[0],w.y+9.3,j[1],-w.h])}let bt=new ve({color:2829880,metalness:.7,roughness:.4});tt(new Ye(.11,.16,10.4,6),bt,K),tt(new Ne(.14,.14,6.4),bt,dt),tt(new Ne(.5,.12,1.5),new Se({color:16773839}),$);let Dt=Qe(128,128,b=>{let w=b.createRadialGradient(64,64,0,64,64,64);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.25,"rgba(255,255,255,.35)"),w.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=w,b.fillRect(0,0,128,128)});{let b=new de,w=[];$.forEach(it=>w.push(it[0],it[1]-.1,it[2])),b.setAttribute("position",new ne(w,3));let O=new ji(b,new Es({map:Dt,color:16768926,size:9,transparent:!0,opacity:.75,depthWrite:!1,blending:Dn}));i.add(O);let B=new He(17,24);B.rotateX(-Math.PI/2);let X=$.map((it,Mt)=>{let j=o[Mt*14];return[it[0],j.y+.09,it[2],-j.h]}),J=tt(B,new Se({map:Dt,color:16767386,transparent:!0,opacity:.2,depthWrite:!1,blending:Dn,polygonOffset:!0,polygonOffsetFactor:-2}),X);J.renderOrder=2}let Q=(b,w,O,B)=>Qe(256,512,(X,J,it)=>{X.fillStyle="#000",X.fillRect(0,0,J,it);let Mt=J/b,j=it/w;for(let xt=0;xt<w;xt++)for(let Et=0;Et<b;Et++)n()<O&&(X.fillStyle=n()<.7?["#ffd98a","#ffe9b8","#ffc466"][n()*3|0]:["#9fd0ff","#cfe6ff"][n()*2|0],X.globalAlpha=r(.35,1),X.fillRect(Et*Mt+Mt*.18,xt*j+j*.22,Mt*.64,j*.55));X.globalAlpha=1}),at=[[8,16,.55],[12,28,.42],[6,12,.6],[16,40,.35]].map(([b,w,O])=>{let B=Q(b,w,O);return new ve({color:5922936,emissive:16777215,emissiveMap:B,emissiveIntensity:1.05,roughness:.6,metalness:.25})}),mt=new Ne(1,1,1);{let b=mt.attributes.uv;for(let w=8;w<12;w++)b.setXY(w,0,0);for(let w=12;w<16;w++)b.setXY(w,0,0)}mt.translate(0,.5,0);let W=[[],[],[],[]],st=[],It=[],ht=(b,w,O,B,X,J,it)=>{for(let Mt of It)if((Mt[0]-b)**2+(Mt[1]-w)**2<(Mt[2]+Math.max(O,B)*.62)**2)return!1;return It.push([b,w,Math.max(O,B)*.62]),W[it].push([b,t.hy(b,w)-3,w,J,O,X+3,B,["#8c93ad","#a58f8a","#76839c","#9a9aa8","#8f7d92"][n()*5|0]]),!0};for(let b=0;b<(s?2:3);b++)for(let w=0;w<l;w+=5){let O=o[w],B=n()<.5?-1:1;for(let X of b?[B]:[-1,1]){let J=r(14,26),it=r(13,22),Mt=Te+10+it/2+b*32+r(0,8),j=O.x-Math.sin(O.h)*X*Mt,xt=O.z+Math.cos(O.h)*X*Mt;if(M(j,xt)<Te+6+Math.max(J,it)*.6)continue;let Et=b===0?r(14,38):r(24,b===1?70:110),Tt=Et<24?2:Et<46?0:Et<80?1:3;ht(j,xt,J,it,Et,-O.h,Tt)&&b===0&&n()<.8&&st.push([j+Math.sin(O.h)*X*(it/2+.35),t.hy(j,xt)+r(5,Math.min(Et-3,16)),xt-Math.cos(O.h)*X*(it/2+.35),-O.h+(X>0?Math.PI:0)])}}for(let b=0;b<(s?120:260);b++){let w=n()*Math.PI*2,O=(f+d)/2+Math.cos(w)*((d-f)/2+r(20,420)),B=(m+_)/2+Math.sin(w)*((_-m)/2+r(20,420));if(M(O,B)<90)continue;let X=r(24,46);ht(O,B,X,r(22,40),r(50,190),n()*3,n()<.6?3:1)}W.forEach((b,w)=>tt(mt,at[w],b));let Ht=Qe(1024,1024,b=>{let w=["#ff3d81","#39e6ff","#ffd23d","#7dff6a","#ff7a2f","#b56bff"];Wg.forEach((O,B)=>{let X=B%4*256,J=(B>>2)*256;b.fillStyle="#0b0c14",b.fillRect(X+6,J+70,244,116),b.strokeStyle=w[B%6],b.lineWidth=9,b.strokeRect(X+13,J+77,230,102),b.fillStyle=w[(B+2)%6],b.font="900 64px sans-serif",b.textAlign="center",b.textBaseline="middle",b.fillText(O,X+128,J+130,206)})});{let b=[],w=[],O=[];st.forEach((X,J)=>{let j=Math.cos(X[3]),xt=-Math.sin(X[3]),Et=b.length/3,Tt=n()*16|0,pt=Tt%4/4,Yt=1-(Tt>>2)/4;for(let[kt,Qt]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.push(X[0]+j*kt*5.4,X[1]+Qt*2.6,X[2]+xt*kt*5.4),w.push(pt+(kt+1)/2*.244+.003,Yt-.25+.0668+(Qt+1)/2*.1172);O.push(Et,Et+1,Et+2,Et,Et+2,Et+3)});let B=new de;B.setAttribute("position",new ne(b,3)),B.setAttribute("uv",new ne(w,2)),B.setIndex(O),i.add(new $t(B,new Se({map:Ht,side:Ce})))}let vt=[],Lt=[];for(let b=0;b<l;b+=s?9:5){let w=o[b];for(let O of[-1,1]){if(n()<.35)continue;let B=Te+r(2.5,6),X=w.x-Math.sin(w.h)*O*B,J=w.z+Math.cos(w.h)*O*B;if(M(X,J)<Te+1.6)continue;let it=t.hy(X,J),Mt=r(.8,1.35),j=qg(n,e.trees);vt.push([X,it+1.2,J,0,Mt,Mt,Mt]);for(let[xt,Et,Tt,pt]of[[0,3.6,0,1],[.95,3,.5,.72],[-.8,3.1,-.6,.76]])Lt.push([X+xt*Mt,it+Et*Mt,J+Tt*Mt,n()*6,pt*Mt,pt*Mt*.86,pt*Mt,j])}}tt(new Ye(.16,.24,3.4,5),new ve({color:3877410,roughness:1}),vt),tt(new Fr(1.7,1),new ve({roughness:1,flatShading:!0,emissive:1708054}),Lt);let ee=Qe(256,128,b=>{b.fillStyle="#d81f2a",b.fillRect(0,0,256,128),b.fillStyle="#fff";for(let w=0;w<3;w++){let O=w*82+14;b.beginPath(),b.moveTo(O,14),b.lineTo(O+34,14),b.lineTo(O+66,64),b.lineTo(O+34,114),b.lineTo(O,114),b.lineTo(O+32,64),b.fill()}}),ot=[],wt=[];for(let b=0;b<l;b+=7){let w=o[b];if(Math.abs(w.k)<.0085)continue;let O=w.k>0?-1:1,B=Te+1.8;(w.k>0?wt:ot).push([w.x-Math.sin(w.h)*O*B,w.y+2.7,w.z+Math.cos(w.h)*O*B,-w.h-Math.PI/2+(O>0?-0:0)])}let L=new He(4.4,2),Wt=L.clone();{let b=Wt.attributes.uv;for(let w=0;w<4;w++)b.setX(w,1-b.getX(w))}let gt=new Se({map:ee,side:Ce});tt(L,gt,wt),tt(Wt,gt,ot);let Ct=Qe(1024,512,(b,w,O)=>{b.fillStyle="#14161f",b.fillRect(0,0,w,O);for(let B=0;B<7;B++){let X=B*73;b.fillStyle="#272b3a",b.fillRect(0,X+60,w,13);for(let J=0;J<22;J++){if(n()<.12)continue;let it=J*46.5+14+r(-5,5),Mt=X+16+r(-3,5),j=["#c9384a","#3a6fc4","#d9ae34","#d8d8dc","#3a9a63","#7a4ac0","#2a2d38","#d97a3a"][n()*8|0];b.fillStyle=j,b.beginPath(),b.ellipse(it+9,Mt+40,17,24,0,Math.PI,0),b.fill(),b.fillRect(it-8,Mt+39,34,8),n()<.3&&(b.lineWidth=6,b.strokeStyle=j,b.beginPath(),b.moveTo(it-5,Mt+30),b.lineTo(it-9,Mt+2),b.moveTo(it+23,Mt+30),b.lineTo(it+27,Mt+2),b.stroke()),b.fillStyle=["#e8b796","#d9a07c","#f0c6a4"][n()*3|0],b.beginPath(),b.arc(it+9,Mt+9,9,0,7),b.fill(),b.fillStyle=["#1c1512","#3a2418","#111"][n()*3|0],b.beginPath(),b.arc(it+9,Mt+6,9.5,Math.PI,0),b.fill(),n()<.22&&(b.fillStyle=n()<.5?"#8ff4ff":"#ff9ad0",b.fillRect(it+26,Mt-6,4,22))}}}),At=(b,w,O)=>{let B=o[(b+l)%l],X=new Xe,J=Te+4;X.position.set(B.x-Math.sin(B.h)*w*J,B.y,B.z+Math.cos(B.h)*w*J),X.rotation.y=-B.h+(w<0?Math.PI:0);let it=Ct.clone();it.repeat.set(O/16,1);let Mt=new $t(new He(O,13),new ve({map:it,emissive:16777215,emissiveMap:it,emissiveIntensity:.38,side:Ce}));Mt.position.set(0,5,5),Mt.rotation.x=.62,Mt.rotation.order="YXZ",Mt.rotation.y=Math.PI;let j=new $t(new Ne(O+2,.3,13),new ve({color:14277862,roughness:.5}));j.position.set(0,12.5,6);let xt=new $t(new Ne(O+2,12,.4),bt);xt.position.set(0,6,11);let Et=new $t(new Ne(O+2,.35,.2),new Se({color:e.neon[0]}));Et.position.set(0,12.5,-.6),X.add(Mt,j,xt,Et),i.add(X),It.push([X.position.x,X.position.z,O/2])};At(-14,-1,64),At(8,-1,48),At(-12,1,56);let qt=(b,w,O,B)=>{let X=t.at(b),J=new Xe;J.position.set(X.x,X.y,X.z),J.rotation.y=-X.h;let it=Qe(1024,128,(j,xt,Et)=>{if(j.fillStyle="#0c0e18",j.fillRect(0,0,xt,Et),B)for(let Tt=0;Tt<64;Tt++)for(let pt=0;pt<2;pt++)j.fillStyle=(Tt+pt)%2?"#fff":"#111",j.fillRect(Tt*16,pt*12,16,12),j.fillRect(Tt*16,Et-24+pt*12,16,12);j.fillStyle=O,j.font="italic 900 76px sans-serif",j.textAlign="center",j.textBaseline="middle",j.fillText(w,xt/2,Et/2+2,xt-60)}),Mt=new $t(new Ne(1,3.4,2*Ze+6),[new Se({map:it}),new Se({map:it}),bt,bt,bt,bt]);Mt.position.y=8,J.add(Mt);for(let j of[-1,1]){let xt=new $t(new Ne(1,9.4,1),bt);xt.position.set(0,4.5,j*(Ze+3)),J.add(xt);let Et=new $t(new Ne(.2,9,.2),new Se({color:O}));Et.position.set(-.6,4.5,j*(Ze+2.4)),J.add(Et)}return i.add(J),J},Ot=qt(0,"CASTLE  GP","#ffd23d",1),R=[];for(let b=0;b<5;b++){let w=new $t(new es(.45,14,10),new Se({color:2753798}));w.position.set(-.8,5.6,(b-2)*1.5),Ot.add(w),R.push(w)}let S=new $t(new Ne(.4,1.3,8.4),bt);S.position.set(-.4,5.6,0),Ot.add(S);{let b=Qe(256,64,O=>{for(let B=0;B<16;B++)for(let X=0;X<4;X++)O.fillStyle=(B+X)%2?"#f4f4f4":"#101014",O.fillRect(B*16,X*16,16,16)}),w=Ns(t,-Ze,Ze,.02,.02,6,0,1);i.add(new $t(w,new ve({map:b,roughness:.6})))}e.cps.forEach((b,w)=>qt(b,"CHECK POINT","#39e6ff"));for(let[b,w]of e.tunnels||[]){let O=Math.round(b/t.ds),B=Math.round(w/t.ds),X=14,J=[],it=[],Mt=[];for(let Tt=O;Tt<=B;Tt++){let pt=o[(Tt+l)%l],Yt=Math.cos(pt.h),kt=Math.sin(pt.h);for(let Qt=0;Qt<=X;Qt++){let k=Qt/X*Math.PI,Ut=-Math.cos(k)*(Te-.2),et=Math.sin(k)*9.5;if(J.push(pt.x-kt*Ut,pt.y+et-.2,pt.z+Yt*Ut),it.push(Qt/X,(Tt-O)*t.ds/12),Tt>O&&Qt){let rt=(Tt-O)*(X+1)+Qt;Mt.push(rt-1,rt,rt-X-2,rt,rt-X-1,rt-X-2)}}}let j=new de;j.setAttribute("position",new ne(J,3)),j.setAttribute("uv",new ne(it,2)),j.setIndex(Mt),j.computeVertexNormals();let xt=Qe(512,256,(Tt,pt,Yt)=>{Tt.fillStyle="#6d6f7a",Tt.fillRect(0,0,pt,Yt),Tt.fillStyle="#565864";for(let kt=0;kt<8;kt++)Tt.fillRect(0,kt*32,pt,2);for(let kt=0;kt<16;kt++)Tt.fillRect(kt*32,0,2,Yt)}),Et=Qe(512,256,(Tt,pt,Yt)=>{Tt.fillStyle="#0a0a0c",Tt.fillRect(0,0,pt,Yt),Tt.fillStyle="#ffc56b";for(let kt of[.32,.68])Tt.fillRect(pt*kt-9,40,18,150);Tt.fillStyle=e.neon[1],Tt.fillRect(pt*.09,0,6,Yt),Tt.fillRect(pt*.91,0,6,Yt)});i.add(new $t(j,new ve({map:xt,emissiveMap:Et,emissive:16777215,emissiveIntensity:1.8,side:Ce,roughness:.7})));for(let Tt of[O,B]){let pt=o[(Tt+l)%l],Yt=new Fn;Yt.moveTo(-24,-2),Yt.lineTo(24,-2),Yt.lineTo(24,14),Yt.lineTo(-24,14);let kt=new ts;kt.moveTo(-(Te-.4),-2);for(let k=0;k<=16;k++){let Ut=Math.PI-k/16*Math.PI;kt.lineTo(Math.cos(Ut)*(Te-.4),Math.sin(Ut)*9.3)}kt.lineTo(Te-.4,-2),Yt.holes.push(kt);let Qt=new $t(new Or(Yt),new ve({color:4869208,side:Ce,roughness:.9}));Qt.position.set(pt.x,pt.y,pt.z),Qt.rotation.y=-pt.h-Math.PI/2,i.add(Qt)}}{let b=new Xe,w=e.tower[0],O=e.tower[1],B=new $t(new es(150,28,12,0,7,0,1.4),new ve({color:1848102,roughness:1}));B.scale.y=.62,B.position.y=-8;let X=new $t(new Ye(3,5,90,14),new ve({color:14672876,emissive:8369407,emissiveIntensity:.5}));X.position.y=130;let J=new $t(new Ye(13,9,14,22),new ve({color:15659512,emissive:5884159,emissiveIntensity:.9}));J.position.y=172;let it=new $t(new Ye(.6,1.8,56,8),new Se({color:16735324}));it.position.y=206,b.add(B,X,J,it),b.position.set(w,t.hy(w,O),O),i.add(b)}return{lights:R,anim:a,glow:Dt,sky:g}}var qg=(i,t)=>t[i()*t.length|0];var _e=(i,t,e)=>i<t?t:i>e?e:i,Yg=(i,t,e)=>i+(t-i)*e,ls=i=>Math.atan2(Math.sin(i),Math.cos(i)),ae=(i,t)=>i+Math.random()*(t-i),Zg=[{scale:.55,laps:2,seed:11,sky:["#050a24","#1c1f52","#a8457c"],ground:"#1f3a2c",run:"#3c4a63",neon:["#ff3d81","#39e6ff"],trees:["#ff9cc4","#ffb6d2","#f27fae","#5fae6a"],tower:[-120,-560],cir:{city:1,bg:"city",top:"#04101f",fog:"#16263c",fog0:150,fog1:900,hemi:["#8fa6cf","#2a3322",1.25],sun:["#e6eeff",2.2],grass:"#8a9a92",road:"#b9bdc8",run:"#8d93a0",grav:"#9a958c",wall:"#b8bcc6",line:"#f0f2f6",ad:.5,fence:"#aab4c4",steel:"#3a4250",panel:"#aeb4c0",crowd:.42,win:.6,flood:"#ffffff",cut:"#c8ccd6",tree:"#56685c",tun:"#a8a49a",glowC:"#dce8ff",glowS:26,glowO:.85,pool:.13},pads:[.07,.33,.56,.82],tun:[.4,.47]},{scale:.7,laps:3,seed:29,sky:["#03101f","#0d3350","#e08a4a"],ground:"#1c3a38",run:"#4a3f55",neon:["#ffb02e","#5dff9c"],trees:["#e0a02c","#f0c04a","#d9772c","#4f9a5c"],tower:[520,-420],cir:{bg:"bg_sunset",top:"#5386b7",fog:"#cfa98c",fog0:220,fog1:1250,hemi:["#bcd4f2","#6a5a3a",1.5],sun:["#ffd2a0",3],grass:"#d8cfa8",road:"#c2c4cc",run:"#c4c2c2",grav:"#e0d2c0",wall:"#dcd4cc",line:"#fbf6ee",ad:.2,fence:"#c8ccd0",steel:"#5a5f68",panel:"#dcd8d2",crowd:.18,win:.28,flood:"#d8d0c8",cut:"#f4ece2",tree:"#e2d2a6",tun:"#c0b8a8",glowC:"#fff0d8",glowS:9,glowO:.35,pool:0},pads:[.1,.46,.75],tun:[.24,.32]}],Jg=`#r3{position:absolute;inset:0;z-index:20;overflow:hidden;background:#05070f;color:#fff;font-family:"Galmuri11","Apple SD Gothic Neo","Malgun Gothic",sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
#r3 canvas.v{position:absolute;inset:0;width:100%;height:100%;display:block}#r3 .fx{position:absolute;inset:0;pointer-events:none;width:100%;height:100%}
#r3 b,#r3 .bg{font-weight:900}#r3 .o{text-shadow:0 0 2px #000,0 3px 0 #10131f,2px 0 0 #10131f,-2px 0 0 #10131f,0 -2px 0 #10131f}
#r3 .pos{position:absolute;left:calc(20px + env(safe-area-inset-left,0px));top:calc(12px + env(safe-area-inset-top,0px));font-size:30px;line-height:1}#r3 .pos b{font-size:84px;font-style:italic;color:#ffd23d;margin-right:4px}
#r3 .rk{position:absolute;left:calc(20px + env(safe-area-inset-left,0px));top:calc(112px + env(safe-area-inset-top,0px));width:158px;font-size:14px}#r3 .rk div{display:flex;gap:7px;align-items:center;height:25px;padding:0 8px;margin-bottom:2px;background:rgba(8,12,28,.62);border-left:4px solid var(--c)}#r3 .rk div.me{background:#ffd23d;color:#141414;font-weight:bold}#r3 .rk i{font-style:normal;width:16px;font-weight:bold}
#r3 .top{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);text-align:center;font-size:17px}#r3 .top b{display:block;font-size:34px;font-variant-numeric:tabular-nums}
#r3 .map{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));top:calc(56px + env(safe-area-inset-top,0px));width:190px;height:130px}
#r3 .quit{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));top:calc(12px + env(safe-area-inset-top,0px));background:rgba(8,12,28,.7);color:#fff;border:2px solid rgba(255,255,255,.4);border-radius:9px;font:inherit;font-size:14px;padding:6px 14px;min-height:36px;cursor:pointer}
#r3 .sp{position:absolute;right:calc(22px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:230px;height:170px}
#r3 .bs{position:absolute;left:calc(24px + env(safe-area-inset-left,0px));bottom:calc(24px + env(safe-area-inset-bottom,0px));width:min(280px,40vw);text-align:center}#r3 .bs .g{height:18px;border-radius:10px;background:rgba(6,9,22,.75);border:3px solid #fff;overflow:hidden}#r3 .bs .g u{display:block;height:100%;width:0;background:linear-gradient(90deg,#29b6ff,#7df9ff)}#r3 .bs .g.f u{background:linear-gradient(90deg,#ff7a2f,#ffe14a)}
#r3 .sl{display:flex;gap:10px;justify-content:flex-start;margin-bottom:8px}#r3 .sl i{width:52px;height:52px;border-radius:13px;border:3px solid rgba(255,255,255,.55);background:rgba(6,9,22,.65);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:28px;filter:grayscale(1);opacity:.6}#r3 .sl i.on{filter:none;opacity:1;border-color:#5fe3ff;background:rgba(190,225,255,.55);box-shadow:0 0 14px #2f9bff}
#r3 .msg{position:absolute;left:0;right:0;top:27%;text-align:center;font-size:min(110px,20vw);line-height:1;font-style:italic;pointer-events:none}#r3 .msg.pop{animation:r3p .45s cubic-bezier(.2,1.6,.4,1)}@keyframes r3p{from{transform:scale(2.4);opacity:0}}
#r3 .sub{position:absolute;left:0;right:0;top:21%;text-align:center;font-size:19px;pointer-events:none}#r3 .tc{display:none}#r3.touch .tc{display:block}
#r3 .tc button{position:absolute;border:3px solid rgba(255,255,255,.65);background:rgba(10,14,32,.45);color:#fff;border-radius:50%;font:bold 17px "Galmuri11",sans-serif;padding:0;touch-action:none}#r3 .tc button.on{background:rgba(255,210,61,.85);color:#111}
#r3 .tL,#r3 .tR{width:84px;height:84px;bottom:calc(26px + env(safe-area-inset-bottom,0px));font-size:34px!important}#r3 .tL{left:calc(16px + env(safe-area-inset-left,0px))}#r3 .tR{left:calc(112px + env(safe-area-inset-left,0px))}
#r3 .tD{width:96px;height:96px;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(24px + env(safe-area-inset-bottom,0px))}#r3 .tB{width:82px;height:82px;right:calc(24px + env(safe-area-inset-right,0px));bottom:calc(132px + env(safe-area-inset-bottom,0px));border-color:#ffb02e!important}#r3 .tS{width:60px;height:60px;right:calc(122px + env(safe-area-inset-right,0px));bottom:calc(24px + env(safe-area-inset-bottom,0px));font-size:13px!important;white-space:nowrap}
#r3.touch .bs .sl{justify-content:center;gap:6px;margin-bottom:5px}#r3.touch .bs .sl i{width:30px;height:30px;border-radius:9px;border-width:2px;font-size:16px}#r3.touch .bs{left:50%;transform:translateX(-50%);width:150px;bottom:calc(126px + env(safe-area-inset-bottom,0px))}#r3.touch .sp{transform:scale(.62);transform-origin:right bottom;bottom:calc(218px + env(safe-area-inset-bottom,0px))}#r3.touch .rk{display:none}#r3.touch .pos b{font-size:58px}#r3.touch .map{width:120px;height:82px}
#r3 .bs .g u{transition:width .08s linear}#r3 .bs.d .g{border-color:#ffe14a;box-shadow:0 0 14px #ffb02e}#r3 .bs .tw{height:6px;margin-top:4px;border-radius:4px;background:rgba(6,9,22,.75);overflow:hidden;opacity:0}#r3 .bs.b .tw{opacity:1}#r3 .bs .t{height:100%;width:0;background:#5fe3ff}
#r3 .tc .tB{opacity:.55}#r3 .tc .tB.rdy{opacity:1;background:rgba(211,72,28,.8);box-shadow:0 0 16px #ff8a3c}#r3 .tc .tD.act{border-color:#ffe14a;box-shadow:0 0 16px #ffb02e}
@media(max-height:520px){#r3.touch .bs{left:calc(20px + env(safe-area-inset-left,0px));transform:none;width:168px;bottom:calc(120px + env(safe-area-inset-bottom,0px));opacity:.9}#r3.touch .bs .sl{justify-content:flex-start}#r3.touch .bs .g{height:10px;border-width:2px}#r3.touch .sp{right:calc(200px + env(safe-area-inset-right,0px));bottom:4px;transform:scale(.6)}#r3 .msg{font-size:72px}}@media(max-height:520px) and (max-width:760px){#r3.touch .sp{transform:scale(.46);right:190px}}`;/* ===== 서킷 배경 (race_circuit.py가 race3d 파일에 넣는다) =====
   그림은 이 파일 옆 race/ 폴더에서 읽는다. 못 읽은 그림은 단색으로 대신한다. */
const CIR_IMG={};
/* ===== 부스터 불꽃 ===== */
function boostFX(scene,max){const im=CIR_IMG.boost;if(!im)return null;const t=new ei(im);t.colorSpace=De;const Q=max*8,P=new ne(new Float32Array(Q*12),3),U=new ne(new Float32Array(Q*8),2),C=new ne(new Float32Array(Q*12),3),I=[];for(let i=0;i<Q;i++){const q=i*4;I.push(q,q+1,q+2,q,q+2,q+3);}
  const g=new de;g.setAttribute("position",P);g.setAttribute("uv",U);g.setAttribute("color",C);g.setIndex(I);g.setDrawRange(0,0);const M=new $t(g,new Se({map:t,vertexColors:!0,transparent:!0,blending:Dn,depthWrite:!1,side:Ce,fog:!1}));M.frustumCulled=!1;M.renderOrder=4;scene.add(M);
  let n=0;const quad=(x,y,z,a,b,r,k,f)=>{const s=f?-1:1;[[-1,-1,0,1],[1,-1,1,1],[1,1,1,0],[-1,1,0,0]].forEach((c,i)=>{const j=n*4+i;P.setXYZ(j,x+a[0]*c[0]+b[0]*c[1]*s,y+a[1]*c[0]+b[1]*c[1]*s,z+a[2]*c[0]+b[2]*c[1]*s);U.setXY(j,(r[0]+.5+c[2]*(r[2]-1))/2048,1-(r[1]+.5+c[3]*(r[3]-1))/1280);C.setXYZ(j,k,k,k);});n++;};
  /* 아래 절반은 길 위로 눕혀서, 길에 잘리지 않고 빛이 바닥에 번지게 */
  const fold=(x,y,z,X,hx,r,dx,dz,q,k,f)=>{const w=f?-hx:hx,A=[X[0]*w,X[1]*w,X[2]*w];quad(x,y+r/2,z,A,[0,r/2,0],[q[0],q[1],q[2],q[3]/2],k);const g=Math.min(r,y-.04),o=Math.sqrt(r*r-g*g);quad(x-dx*o/2,y-g/2,z-dz*o/2,A,[dx*o/2,g/2,dz*o/2],[q[0],q[1]+q[3]/2,q[2],q[3]/2],k);};
  return{up(L,cam,dt){n=0;cam.updateMatrixWorld();const E=cam.matrixWorld.elements,X=[E[0],E[1],E[2]],ml=(v,k)=>[v[0]*k,v[1]*k,v[2]*k];
    for(const F of L){if(!(F.bo>0)){F.bt=0;F.bL=0;continue;}if(!F.bt||F.bo>F.bL+.5)F.bt=0;F.bL=F.bo;F.bt+=dt;const T=F.bt,c=Math.cos(F.h),s=Math.sin(F.h),ud=F.m.userData,hl=ud.hl,y=F.m.position.y+.3,cx=F.x-cam.position.x,cz=F.z-cam.position.z,D=Math.hypot(cx,cz)||1,cr=(cx*c+cz*s)/D,sr=Math.abs(cx*s-cz*c)/D;
      F.bf=(F.bf||0)-dt;if(F.bf<0){F.bf=.045;F.bj=Math.random();F.bq=((F.bq||0)+1+(F.bj*3|0))%4;}const on=Math.min(1,T/.22)*Math.min(1,F.bo/.3),f=on>.9?4+(F.bq||0):on*4.4|0,j=.9+.2*F.bj,fl=F.bj*8&1;
      for(const o of[-1,1]){const w=o*(ud.wid||1.9)*.27,x=F.x-c*hl-s*w,z=F.z-s*hl+c*w,bw=Math.min(1,Math.max(0,(cr-.15)*1.5)),sw=Math.min(1,Math.max(0,(sr-.12)*2.4));
        if(bw>0)fold(x-cx/D*.12,y,z-cz/D*.12,X,.56*j,.56*j,cx/D,cz/D,[f*256,0,256,256],bw*.8,fl);
        if(sw>0){const len=1.45*j,a=[-c*len,0,-s*len];let v=[a[1]*cz-a[2]*(y-cam.position.y),a[2]*cx-a[0]*cz,a[0]*(y-cam.position.y)-a[1]*cx];const q=.36/(Math.hypot(...v)||1);quad(x+c*.55+a[0],y,z+s*.55+a[2],a,ml(v,q),[(f&3)*512,1024+(f>>2)*128,512,128],sw*.9,fl);}}
      const k=T/.042|0;if(k<10){fold(F.x-c*hl-cx/D*.3,y+.05,F.z-s*hl-cz/D*.3,X,1.15,1.15,cx/D,cz/D,[(k%5)*384,256+(k/5|0)*384,384,384],.55);}}
    g.setDrawRange(0,n*6);if(n){P.needsUpdate=U.needsUpdate=C.needsUpdate=!0;}}};}
/* ===== 실제 녹음으로 만든 차 소리 ===== */
const SND={},SND_L={"idle": 3.87497, "low": 3.84406, "mid": 3.80828, "high": 3.81776, "drift": 3.34982};let sndP=null;
function sndLoad(ctx){return sndP||(sndP=Promise.all([...Object.keys(SND_L),"pop"].map(n=>fetch(new URL((globalThis.R3IMG||"race/")+"s/"+n+".mp3?2",import.meta.url)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((s,f)=>ctx.decodeAudioData(b,s,f))).then(b=>{SND[n]=b;}))).then(()=>!0).catch(()=>{sndP=null;return!1;}));}
/* 차마다 다른 소리: [높이, 크기, 밝기] · 전기차는 모터 소리 */
function carVoice(n){n=n||"";if(/테슬라|EV|타이칸|아이오닉|트위지/.test(n))return{ev:1,k:1,v:.5,b:3000};
  if(/람보르기니(?! 우루스)|페라리|애스턴마틴 발키리|파가니|GT3|GT2|919|963|918|맥라렌 P1|아우디 R8/.test(n))return{k:1.08,v:1,b:12000};
  if(/부가티|코닉세그|맥라렌|마세라티|애스턴|재규어|포르쉐|GT-R|M4|AMG|리막/.test(n))return{k:.96,v:.95,b:9000};
  if(/포터|봉고/.test(n))return{k:.55,v:.75,b:1500};
  if(/롤스|벤틀리|우루스|벤테이가|G바겐|팰리|레인지|GV80|X5|GLE|토레스|카니발|쏘렌토/.test(n))return{k:.78,v:.72,b:3200};
  return{k:.84,v:.62,b:3000};}
function raceSound(ctx,dest,low){
  const G=(v,to)=>{const g=ctx.createGain();g.gain.value=v;to&&g.connect(to);return g;},src=(n,to)=>{const s=ctx.createBufferSource();s.buffer=SND[n];s.loop=!0;s.loopStart=.2;s.loopEnd=.2+SND_L[n];s.connect(to);s.start(0,.2+Math.random()*SND_L[n]*.9);all.push(s);return s;},all=[];
  const bus=G(1.35,dest),dry=G(1,bus),send=G(0),out=G(1.25,bus);
  /* 터널 울림: 벽에 부딪혀 돌아오는 소리 */
  const conv=ctx.createConvolver();{const T=low?1.3:1.9,N=ctx.sampleRate*T|0,b=ctx.createBuffer(low?1:2,N,ctx.sampleRate);for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<N;i++){const t=i/ctx.sampleRate,k=Math.min(.9,.25+t*.5);p=p*k+(Math.random()*2-1)*(1-k);d[i]=p*Math.exp(-t*3.1)*(t<.012?.2:1);}for(const[t,a]of[[.021,.9],[.037,.7],[.058,.55],[.083,.4]])d[(t+c*.004)*ctx.sampleRate|0]+=a*.35;}conv.buffer=b;}
  conv.connect(out);let wet=0,wetT=-9;
  const all2=G(1);all2.connect(dry);all2.connect(send);
  const AN={idle:58,low:140,mid:230,high:319};
  function voice(vc,lay,pan){const o=G(0),f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=vc.b;f.Q.value=.3;f.connect(o);let pn=null;if(pan&&ctx.createStereoPanner){pn=ctx.createStereoPanner();o.connect(pn).connect(all2);}else o.connect(all2);
    const L=lay.map(n=>{const g=G(0,f);return{n,g,s:src(n,g),a:AN[n]};});let ev=null;{const w=ctx.createOscillator(),w2=ctx.createOscillator(),g=G(0,o);w.type="triangle";w2.type="sine";w.connect(g);w2.connect(g);w.start();w2.start();all.push(w,w2);ev={w,w2,g};}
    return{vc,o,pn,set(hz,vol,load,t,tc){const T=tc||.05,vc=this.vc;o.gain.setTargetAtTime(vol*vc.v,t,T);if(vc.ev){L.forEach(l=>l.g.gain.setTargetAtTime(0,t,.05));const q=Math.max(0,hz-60)*4.2+120;ev.w.frequency.setTargetAtTime(q,t,.06);ev.w2.frequency.setTargetAtTime(q*1.51,t,.06);ev.g.gain.setTargetAtTime(.10,t,.1);return;}ev.g.gain.setTargetAtTime(0,t,.05);
      hz*=vc.k*1.1;f.frequency.setTargetAtTime(Math.min(16000,vc.b*(.22+.78*load)+300),t,T);const x=Math.log2(hz);
      L.forEach((l,i)=>{const a=Math.log2(l.a),p=i?Math.log2(L[i-1].a):-99,n=i<L.length-1?Math.log2(L[i+1].a):99;let w=x<=a?(i?Math.max(0,(x-p)/(a-p)):1):(i<L.length-1?Math.max(0,1-(x-a)/(n-a)):1);l.g.gain.setTargetAtTime(Math.sin(w*Math.PI/2)*(l.n==="idle"?1.15:1),t,T);l.s.playbackRate.setTargetAtTime(Math.max(.4,Math.min(2.2,hz/l.a)),t,T);});}};}
  const me=voice(carVoice(""),["idle","low","mid","high"]),ot=[voice(carVoice(""),["mid","high"],!0)];low||ot.push(voice(carVoice(""),["mid","high"],!0));
  const dr=G(0,all2),df=ctx.createBiquadFilter();df.type="lowpass";df.frequency.value=2600;df.Q.value=.3;df.connect(dr);const da=G(.8,df),db=G(.75,df),ds=src("drift",da),ds2=src("drift",db);let sl=0,dk=0; /* 높은 마찰음과 낮은 마찰음 두 겹 */
  const pop=(v,r,at)=>{const s=ctx.createBufferSource();s.buffer=SND.pop;s.playbackRate.value=r||1;s.connect(G(v,all2));s.start(at||ctx.currentTime);};
  let gear=0,hz=60,cut=0,thr=0,bo=0,popT=0,dv=0,seen=[null,null];
  return{pop,up(q,t,dt){me.vc=q.vc;const r=Math.max(0,q.r);let tg,vol,load;
      if(q.cd){tg=q.gas?190+95*Math.abs(Math.sin(t*7.3)):62;vol=q.gas?.62:.5;load=q.gas?.8:.35;gear=0;}
      else{const S=[0,.17,.33,.5,.68,.86],g0=gear;while(gear<5&&r>S[gear+1]+.012)gear++;while(gear>0&&r<S[gear]-.03)gear--;const a=S[gear],b=S[gear+1]||1.04,k=Math.max(0,Math.min(1,(r-a)/(b-a)));tg=gear?[0,205,222,236,248,258][gear]+k*(330-[0,205,222,236,248,258][gear]):72+k*258;
        if(gear>g0&&q.gas){cut=.075;if(!q.vc.ev&&t>popT){popT=t+.35;pop(.16*q.vc.v,1.15);}}else if(gear<g0&&!q.gas)tg+=25;
        vol=q.gas?.92:.5;load=q.gas?1:.25;
        if(thr&&!q.gas&&hz>210&&!q.vc.ev&&t>popT){popT=t+1.1;pop(.5*q.vc.v,1);}
        dk+=((q.drift?1:0)-dk)*(1-Math.exp(-dt*3));tg*=1+.03*dk;
        if(q.bo){tg*=1.17;vol*=1.32;load=1;}else if(q.ib){tg*=1.07;vol*=1.14;}}
      if(q.bo&&!bo){pop(.95,.82);popT=t+.6;}if(!q.bo&&bo&&!q.vc.ev){pop(.75,1.05);popT=t+.8;}bo=q.bo;thr=q.gas;
      cut=Math.max(0,cut-dt);hz+=(tg-hz)*(1-Math.exp(-dt*(tg<hz?16:q.cd?9:11)));
      me.set(hz,vol*(cut>0?.3:1),load,t,cut>0?.015:.035);
      {const S=q.drift?.35+.65*Math.min(1,Math.abs(q.sl||0)/.42):0;dv+=(S-dv)*(1-Math.exp(-dt*(q.drift?8:4)));sl+=((q.drift?Math.abs(q.sl||0):0)-sl)*(1-Math.exp(-dt*5));const R=.9+r*.14+sl*.14+Math.sin(t*1.7)*.012+Math.sin(t*2.9+1)*.01;
      dr.gain.setTargetAtTime(dv*.62*Math.min(1,r*2.2),t,.04);df.frequency.setTargetAtTime(1500+2600*dv,t,.06);ds.playbackRate.setTargetAtTime(R,t,.08);ds2.playbackRate.setTargetAtTime(R*.66,t,.08);}
      /* 가까운 상대 차: 좌우 위치, 거리, 지나갈 때 음이 떨어지는 것까지 */
      const N=q.near||[];ot.forEach((v,i)=>{const c=N.find(c=>c.id===seen[i])||N.find(c=>!seen.includes(c.id));if(!c){seen[i]=null;v.set(200,0,.5,t,.12);return;}if(seen[i]!==c.id){seen[i]=c.id;v.vc=c.vc;}const gk=(c.r*6)%1,h=(c.r<.17?80+c.r*1400:215+gk*105)*(c.bo?1.15:1)*(1+Math.max(-.16,Math.min(.16,c.cl/200)));v.set(h,(c.bo?1.1:.85)/(1+Math.pow(c.d/8,1.6)),.9,t,.07);v.pn&&v.pn.pan.setTargetAtTime(Math.max(-.85,Math.min(.85,c.pan)),t,.06);});
      /* 터널 */
      if(q.tun&&!wet){send.connect(conv);wet=1;}if(q.tun)wetT=t;else if(wet&&t-wetT>2.6){send.disconnect();wet=0;}
      send.gain.setTargetAtTime(q.tun?.95:0,t,q.tun?.05:.12);dry.gain.setTargetAtTime(q.tun?1.08:1,t,.08);return{hz,gear};},
    stop(){all.forEach(s=>{try{s.stop();}catch{}});bus.disconnect();send.disconnect();conv.disconnect();}};}

/* ===== 차 사진 =====  이름:[파일, 네 각도 다 있나, 뒷모습 폭(px)] */
const RC={"BMW 5시리즈":["c0bae9e1b",1,425,0],"BMW M4":["cc2740a3e",1,399,0],"BMW X5":["c02107cf0",1,404,0],"닛산 GT-R":["ce4de518f",1,425,0],"레인지로버":["c5941b602",1,425,0],"롤스로이스 라 로즈 누아르 드롭테일":["c796575b0",1,425,0],"롤스로이스 보트 테일":["c86628436",1,359,0],"롤스로이스 팬텀":["c4a466576",1,417,0],"리막 네베라":["cca147610",1,424,0],"마세라티 기블리":["c9114ffab",1,390,0],"맥라렌 720S":["c1257a9be",1,366,1],"맥라렌 765LT":["c34fb4dab",1,354,0],"맥라렌 P1":["c20e564f3",1,396,1],"맥라렌 스피드테일":["cab515a94",1,304,0],"맥라렌 아투라":["ca8040e0c",1,378,0],"메르세데스 AMG GT":["cb37bca53",1,413,1],"메르세데스 E클래스":["ca10422e7",1,425,0],"메르세데스 GLE":["c3759eca2",1,425,0],"메르세데스 G바겐":["c5e32940f",1,425,0],"부가티 디보":["c3c62b7be",1,424,0],"부가티 라 부아튀르 누아르":["c04bd4f09",1,425,0],"부가티 볼리드":["c66c739c1",1,435,0],"부가티 센토디에치":["c37e28d56",1,425,0],"부가티 시론":["cb46fead9",1,425,0],"승용차":["c95bd5965",1,425,0],"아우디 A6":["c93dba999",1,425,0],"아우디 R8":["cfe31a4cf",1,380,0],"애스턴마틴 DB12":["ca46a6089",1,424,0],"애스턴마틴 발키리":["ced4f65c4",1,424,0],"재규어 F타입":["c69f909a3",1,425,0],"중고 승용차":["c7e62cbe9",1,425,0],"코닉세그 레제라":["c4933ab43",1,386,0],"코닉세그 아제라":["c0775db7c",1,425,1],"코닉세그 제스코":["c474109da",1,425,0],"테슬라 로드스터":["c1e1ab784",1,425,0],"테슬라 로드스터 2020":["cb231bc8e",1,424,0],"테슬라 모델3":["c887c7aee",1,425,0],"테슬라 모델S":["c0aa53de2",1,394,0],"테슬라 모델S 플래드":["c537645e7",1,425,1],"테슬라 모델X":["c42ca1414",1,425,0],"테슬라 모델X 플래드":["c16c3bb3d",1,425,0],"테슬라 모델Y":["ca2687d69",1,394,0],"테슬라 사이버트럭":["c6adfd9f4",1,434,0],"테슬라 사이버트럭 사이버비스트":["cc8b85929",1,425,0],"테슬라 세미":["ceaf72483",1,264,1],"토요타 코롤라":["c04812dde",1,394,0],"파가니 와이라":["cc3f12854",1,425,0],"파가니 존다":["c704c0b60",1,425,0],"페라리 296 GTB":["c28afff62",1,366,1],"페라리 812":["c45db891b",1,366,1],"페라리 SF90":["c06d8ffb4",1,364,1],"페라리 데이토나 SP3":["c8d768aec",1,374,1],"페라리 라페라리":["c0e392231",1,364,1],"페라리 로마":["cca12662d",1,354,1],"포르쉐 718 박스터":["cf04d2a22",1,405,1],"포르쉐 718 스파이더":["c80996147",1,423,0],"포르쉐 718 카이맨":["ce8f83800",1,423,0],"포르쉐 911":["ce46eb361",1,384,0],"포르쉐 911 GT2 RS":["c1d10555d",1,423,0],"포르쉐 911 GT3":["c9b30c07b",1,423,0],"포르쉐 911 GT3 RS":["c605e8cf6",1,453,0],"포르쉐 911 GT3 투어링":["c443d4e5c",1,424,0],"포르쉐 911 다카르":["c8c4b8f3a",1,424,0],"포르쉐 911 카레라":["c31316ec4",1,425,0],"포르쉐 911 카레라S":["c253244b2",1,424,1],"포르쉐 911 타르가":["cc82b4f6e",1,425,0],"포르쉐 911 터보":["c84c46cb2",1,424,1],"포르쉐 911 터보S":["cdb4a2ada",1,423,0],"포르쉐 918":["c3c93c8d7",1,424,0],"포르쉐 919":["cc568c754",1,437,0],"포르쉐 963":["c145f2d48",1,432,0],"포르쉐 마칸":["c4b2bf47a",1,424,0],"포르쉐 마칸 EV":["c07370605",1,397,0],"포르쉐 카이엔":["c7ec685eb",1,425,0],"포르쉐 카이엔 터보GT":["c34c67a17",1,400,0],"포르쉐 타이칸":["cc12fd5eb",1,424,0],"포르쉐 타이칸 터보S":["c46e4d0f2",1,425,0],"포르쉐 파나메라":["c8e5d1bec",1,424,0],"폭스바겐 골프":["c275902af",1,397,0],"피아트 500":["cbfe9ed91",1,374,0],"혼다 시빅":["cd9dc7d0b",1,379,1],"람보르기니 가야르도":["c3523817d",1,424,0],"람보르기니 레부엘토":["c825a99e2",1,425,1],"람보르기니 무르시엘라고":["c36cce5c2",1,425,0],"람보르기니 베네노":["c5314e3ff",1,466,0],"람보르기니 센테나리오":["c279307ec",1,425,0],"람보르기니 시안":["c9a0152ed",1,428,0],"람보르기니 아벤타도르":["c3f6e9b3a",1,424,1],"람보르기니 우라칸 STO":["cfc24e704",1,424,1],"람보르기니 우라칸 에보":["c09a7b74d",1,425,0],"람보르기니 우라칸 테크니카":["c5972e4fb",1,424,0],"람보르기니 우라칸":["c4ac9d1a2",1,424,0],"람보르기니 우루스 퍼포만테":["c239bb168",1,424,0],"람보르기니 우루스":["c2cf536fc",1,424,0],"람보르기니 쿤타치 LPI":["cfee6dacd",1,424,0],"벤틀리 EXP 100 GT":["c85e3f536",1,425,0],"벤틀리 뮬산":["c4fa1fe0c",1,425,1],"벤틀리 바칼라":["cc252230d",1,424,0],"벤틀리 바투르":["c66cc1ce1",1,425,0],"벤틀리 벤테이가 EWB":["cb07c9267",1,424,0],"벤틀리 벤테이가":["c45f00375",1,425,1],"벤틀리 컨티넨탈 GT 스피드":["cd99ad922",1,424,1],"벤틀리 컨티넨탈 GT3":["ca31bff3d",1,476,0],"벤틀리 컨티넨탈 GTC":["c77f19bc5",1,425,0],"벤틀리 컨티넨탈 GT":["cab83930b",1,426,0],"벤틀리 플라잉스퍼":["c6b134c77",1,425,0],"제네시스 G70":["cd98a734c",1,424,0],"제네시스 G80":["c87668f9d",1,425,0],"제네시스 G90":["ce3675424",1,424,0],"제네시스 GV70":["cae4ca36e",1,425,0],"제네시스 GV80":["cc00424c0",1,424,0],"현대 아반떼N":["ca52103f9",1,424,0],"현대 아반떼":["c635bef3d",1,424,0],"현대 아이오닉5":["c897e861b",1,425,0],"현대 아토스":["c72912b05",1,425,0],"현대 엑센트":["caf4c3123",1,424,0],"현대 캐스퍼":["c960adab9",1,423,0],"현대 코나":["c042f55b7",1,425,0],"현대 투싼":["c4d71c327",1,424,0],"현대 팰리세이드":["cd52de397",1,424,0],"현대 포터":["cbbc9a627",1,424,0],"KG 토레스":["c5a5e3d19",1,415,0],"기아 EV6":["c6d149391",1,369,0],"기아 K3":["ce68e592c",1,393,0],"기아 K4":["c17674d01",1,405,0],"기아 K5 왜건":["c8ec11c66",1,405,0],"기아 K5":["c8e5aac45",1,355,1],"기아 K8":["c58b04ee2",1,413,0],"기아 니로":["cb1bc2037",1,425,0],"기아 레이":["c7a6552dd",1,425,0],"기아 모닝":["c5725eb7f",1,425,0],"기아 봉고":["c77b08b69",1,383,0],"기아 셀토스":["c6551ad62",1,420,0],"기아 스포티지":["c030cb919",1,425,0],"기아 쏘렌토":["c9ee82a48",1,425,0],"기아 카니발":["c954731f5",1,424,0],"기아 프라이드":["c39a248df",1,425,0],"대우 마티즈":["c3b36b4cb",1,425,0],"르노 아르카나":["c8701ad0b",1,425,0],"르노 클리오":["ca59c0f12",1,425,0],"르노 트위지":["c5529cbea",1,369,0],"쉐보레 말리부":["cfebcd203",1,423,0],"쉐보레 스파크":["c8fc36fa5",1,425,0],"쉐보레 아베오":["c9aba54d7",1,425,0],"쉐보레 트랙스":["cc7fa0d7d",1,425,1]},RCT={};
const hasCar=n=>RC[n]?RC[n][1]+1:0;
const ckey=a=>(a.ph||a.car)+"|"+(a.pc||"");
/* 도색한 차: 몸통 색만 새 색으로. 몸통 색을 가려낼 수 없는 검은 차는 null */
function repaint(im,col){const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0);const I=g.getImageData(0,0,c.width,c.height),D=I.data,hue=(r,g,b)=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;return d<1?0:(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60;};
  const H=new Float64Array(36);let n=0,sat=0,wh=0;for(let i=0;i<D.length;i+=28){if(D[i+3]<200)continue;n++;const M=Math.max(D[i],D[i+1],D[i+2]),m=Math.min(D[i],D[i+1],D[i+2]);if(M>45&&(M-m)/M>.4){H[hue(D[i],D[i+1],D[i+2])/10|0]++;sat++;}else if(M>125)wh++;}
  let k=0;for(let i=1;i<36;i++)if(H[i]>H[k])k=i;const top=H[k]+H[(k+1)%36]+H[(k+35)%36],colr=top>n*.16;if(!colr&&wh<n*.3)return null;
  const hc=k*10+5,is=i=>{const r=D[i],g=D[i+1],b=D[i+2],M=Math.max(r,g,b),m=Math.min(r,g,b);if(!colr)return Math.min(1,Math.max(0,(M-70)/50))*Math.min(1,Math.max(0,(.34-(M-m)/Math.max(1,M))/.1));const q=Math.abs((hue(r,g,b)-hc+540)%360-180);return Math.min(1,Math.max(0,((M-m)/Math.max(1,M)-.22)/.15))*Math.min(1,Math.max(0,(44-q)/14))*Math.min(1,Math.max(0,(M-14)/16));};
  const lum=(r,g,b)=>r*.3+g*.59+b*.11,L=[],Q=[],chr=i=>Math.max(D[i],D[i+1],D[i+2])-Math.min(D[i],D[i+1],D[i+2]);for(let i=0;i<D.length;i+=52)if(D[i+3]>200&&is(i)>.8){L.push(lum(D[i],D[i+1],D[i+2]));Q.push(chr(i));}L.sort((a,b)=>a-b);Q.sort((a,b)=>a-b);const rc=Q[Q.length*.75|0]||90;const SM=[],sa=i=>chr(i)/Math.max(1,D[i],D[i+1],D[i+2]);for(let i=0;i<D.length;i+=52)if(D[i+3]>200&&is(i)>.8)SM.push(sa(i));SM.sort((a,b)=>a-b);const sm=SM[SM.length*.75|0]||0;let GT=null;if(sm>.72&&hc>200&&hc<250){const w=c.width,h=c.height,R=Math.max(2,Math.round(w/150)),A=GT=new Float32Array(w*h),B=new Float32Array(w*h);for(let i=0;i<D.length;i+=4)A[i>>2]=D[i+3]?Math.max(Math.min(1,Math.max(0,(sa(i)/sm-.7)/.1)),Math.min(1,Math.max(0,(chr(i)-58)/16)),Math.min(1,Math.max(0,(hue(D[i],D[i+1],D[i+2])-220)/4))):1;const bl=(A,B,n,m,p,q)=>{for(let y=0;y<m;y++){let s=0;const o=y*q,at=x=>A[o+Math.min(n-1,Math.max(0,x))*p];for(let x=-R;x<=R;x++)s+=at(x);for(let x=0;x<n;x++){B[o+x*p]=s/(2*R+1);s+=at(x+R+1)-at(x-R);}}};bl(A,B,w,h,1,w);bl(B,A,h,w,w,1);}const ref=Math.max(30,L[L.length*.6|0]||90),T=[1,3,5].map(i=>parseInt(col.substr(i,2),16)),tl=lum(...T);
  for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;let w=is(i);if(w<=0)continue;if(colr){w*=Math.min(1,Math.max(0,(chr(i)/rc-.16)/.2));if(GT)w*=Math.min(1,Math.max(0,(GT[i>>2]-.42)/.22));}let m=lum(D[i],D[i+1],D[i+2])/ref;if(m<1)m=Math.pow(m,tl>150?.42:tl>60?.8:1);for(let c=0;c<3;c++){const t=T[c],v=m<=1?t*(tl<60?.5+.5*m:m):t+(255-t)*Math.min(.75,(m-1)*(tl<60?.35:.6));D[i+c]+=(v-D[i+c])*w;}}
  g.putImageData(I,0,0);return c;}
function preload(list,low){const ks=list.map(ckey);for(const k in RCT)if(!ks.includes(k))delete RCT[k];
  const J=list.map(async(a,i)=>{const n=a.ph||a.car,k=ks[i];if(!RC[n]||RCT[k])return;try{const r=await fetch(new URL((globalThis.R3IMG||"race/")+"c/"+RC[n][0]+".webp?7",import.meta.url));if(!r.ok)throw 0;const im=new Image();im.src=URL.createObjectURL(await r.blob());await im.decode();let c=im;
    if(a.pc){c=repaint(im,a.pc);if(!c)return;}
    if(low&&i){c=document.createElement("canvas");c.width=im.width>>1;c.height=im.height>>1;c.getContext("2d").drawImage(im,0,0,c.width,c.height);}URL.revokeObjectURL(im.src);RCT[k]=c;}catch(e){console.warn("race car",n);}});
  return Promise.race([Promise.all(J),new Promise(r=>setTimeout(r,9000))]);}
const PHG=(()=>{let g=null;return()=>{if(!g){g=new He(7.6,4.4);g.translate(0,2.16,0);}return g.clone();};})();
const PA=[0,.27,.74,2.3];
/* 사진마다 차가 차지하는 폭: 사진이 바뀔 때 폭이 이어지게 */
function phW(im,full){const k=6,W=(full?1440:720)/k,H=(full?1200:600)/k,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,W,H);const D=g.getImageData(0,0,W,H).data,R=[];for(let q=0;q<4;q++){if(!full){R.push(1);continue;}let a=999,b=0;const X=(q&1)*120,Y=(q>>1)*100;for(let y=0;y<100;y+=2)for(let x=0;x<120;x++)if(D[((Y+y)*W+X+x)*4+3]>120){if(x<a)a=x;if(x>b)b=x;}R.push(Math.max(10,b-a));}return R;}
function photo(A,tone,low){const c=RC[A.ph||A.car],im=c&&RCT[ckey(A)];if(!im)return null;const t=new ei(im);t.colorSpace=De;t.anisotropy=low?2:4;
  const full=c[1],u={m:{value:t},S:{value:new yt(full?1440:720,full?1200:600)},A:{value:[0,0,1,0]},B:{value:[0,0,1,0]},t:{value:0},k:{value:c[2]/((A.wd||1.95)*(full?1.04:1.16))},q:{value:1},c:{value:tone},br:{value:0}};
  const m=new $t(PHG(),new be({transparent:!0,uniforms:u,vertexShader:"varying vec2 p;uniform float q;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,position.y*q,0.,1.);}",
    fragmentShader:"uniform sampler2D m;uniform vec2 S;uniform vec4 A,B;uniform float t,k,c,br;varying vec2 p;vec4 s(vec4 a){vec2 o=vec2((p.x*a.z+a.w*p.y)*k+360.,p.y*k+7.);vec2 i=clamp(o,vec2(1.5),vec2(718.5,598.5));vec4 r=texture2D(m,vec2((a.x*720.+i.x)/S.x,1.-((a.y+1.)*600.-i.y)/S.y));r.a*=step(length(i-o),.01);return vec4(r.rgb*r.a,r.a);}void main(){vec4 a=mix(s(A),s(B),t);if(a.a<.06)discard;vec3 g=a.rgb/a.a;float d=clamp((g.r-max(g.g,g.b)*2.2)*1.6,0.,1.);gl_FragColor=vec4(g*c+vec3(1.,.05,.02)*d*br,a.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"}));
  m.renderOrder=2;m.frustumCulled=!1;m.userData={u,full,W:phW(im,full),red:c[3],v:full?0:1,sg:1,pv:full?0:1,ps:1,dispose(){t.dispose();}};return m;}
function photoUp(F,cam,dt,y,hl,slope){const m=F.ph,P=m.userData,u=P.u,cx=F.x-cam.position.x,cz=F.z-cam.position.z,D=Math.hypot(cx,cz)||1,rel=ls(F.h-Math.atan2(cz,cx)),a=Math.abs(rel),e=Math.atan2(cam.position.y-y-.6,D);
  let v=P.v,sg=rel>0?-1:1;if(P.full){const E=.035;v=v===0?(a>.16?1:0):v===1?(a<.08?0:a>.68+E?2:1):v===2?(a<.58-E?1:a>1.35+E?3:2):(a<1.35-E?2:3);if(a<.45&&v>1)v=a<.2?0:1;if(a>.76)v=a>1.35+E?3:v<2?2:v;if(v===0)sg=1;else if(a>2.9)sg=P.sg;}else{v=1;if(a<.1)sg=P.sg;}
  P.w=(P.w||0)-dt;if((v!==P.v||(v&&sg!==P.sg))&&(P.w<0||Math.abs(v-P.v)>1)){P.w=.2;P.pv=P.v;P.ps=P.sg;P.v=v;P.sg=sg;P.tt=1;}
  P.tt=Math.max(0,(P.tt||0)-dt/.15);const mo=P.tt*P.tt*(3-2*P.tt);u.t.value=_e((mo-.34)/.32,0,1);
  const WN=P.W[P.v]+(P.W[P.pv]-P.W[P.v])*mo;
  const set=(U,w,g)=>{const q=P.full?w:0,tr=(w?-rel*g:-rel)-PA[w],K=w===0?.6:w===1?(P.full?.6:.8):w===2?.35:0,o=U.value,L=P.full?.1:.3;o[0]=q&1;o[1]=q>>1;o[2]=g*P.W[q]/WN;o[3]=L*Math.tanh(tr*K/L);};
  set(u.A,P.v,P.v?P.sg:1);set(u.B,P.pv,P.pv?P.ps:1);
  const ext=hl*.94*Math.abs(Math.cos(rel))+.8*Math.abs(Math.sin(rel));m.position.set(F.x-cx/D*ext,y+.02,F.z-cz/D*ext);
  const E=Math.atan2(cam.position.y-y,Math.max(1,D-ext));u.q.value=_e(.5+.5*Math.sin(Math.max(0,e))/.47,.66,1.02);
  m.rotation.set(-Math.min(E,.6)*.92,Math.atan2(-cx,-cz),F.rl||0,"YXZ");
  const r=F.drift?-Math.sign(F.dr)*.05:-(F.st||0)*.03*Math.min(1,F.v/30);F.rl=(F.rl||0)+(r-(F.rl||0))*Math.min(1,dt*8);u.br.value+=((F.brk&&!P.red?1.6:0)-u.br.value)*Math.min(1,dt*14);}
await Promise.all("city bg_sunset b1 b2 b3 b4 b5 b6 b7 b8 b9 b10 pit3 back3 tunnel2 ctower side kerb pit2 back roof wall fence portal gate screen truck lounge pine tree2 flame boost nos smoke road runoff grass gravel tire concrete tunnel crowd pit club tower flood tree marshal".split(" ").map(async k=>{
  try{const r=await fetch(new URL((globalThis.R3IMG||"race/")+k+".webp?7",import.meta.url));if(!r.ok)throw 0;const im=new Image();im.src=URL.createObjectURL(await r.blob());await im.decode();CIR_IMG[k]=im;}catch(e){console.warn("race img",k);}
}));
const GLY=.61,GLX=[-.182,-.091,-.001,.088,.179];
function circuit(scene,T,e){
  const rnd=Gg(e.seed||7),rr=(a,b)=>a+(b-a)*rnd(),S=T.S,N=T.N,low=!!e.low,V=e.cir,ROAD=Ze,WALL=Te,ds=T.ds;
  const TX=(k,rx=1,ry=1,col="#777")=>{let c=CIR_IMG[k];if(!c){c=document.createElement("canvas");c.width=c.height=4;const g=c.getContext("2d");g.fillStyle=col;g.fillRect(0,0,4,4);}
    const t=new ei(c);t.colorSpace=De;t.wrapS=t.wrapT=_i;t.repeat.set(rx,ry);t.anisotropy=low?4:8;return t;};
  const add=(g,m)=>{const o=new $t(g,m);scene.add(o);return o;};
  const mat=(map,o)=>new ve(Object.assign({map,roughness:.95,side:Ce},o));
  const lit=(map,k,o)=>mat(map,Object.assign({emissive:16777215,emissiveMap:map,emissiveIntensity:k,roughness:.8},o));
  /* 트랙을 따라가는 띠. pts=[옆거리,높이,그림세로], 그림 가로는 길이 방향 */
  const strip=(a,b,pts,len,flip)=>{const P=[],U=[],I=[],m=pts.length;for(let i=a;i<=b;i++){const s=S[((i%N)+N)%N],c=Math.cos(s.h),n=Math.sin(s.h);for(const[d,y,v]of pts){P.push(s.x-n*d,s.y+y,s.z+c*d);U.push((flip?-1:1)*i*ds/len,v);}
    if(i>a)for(let k=1;k<m;k++){const q=(i-a)*m+k;I.push(q-1-m,q-m,q-1,q-1,q-m,q);}}
    const g=new de;g.setAttribute("position",new ne(P,3));g.setAttribute("uv",new ne(U,2));g.setIndex(I);g.computeVertexNormals();return g;};
  /* 바닥 띠: 그림이 가로세로 같은 크기로 깔린다 */
  const floor=(a,b,d0,d1,y0,y1,len)=>strip(a,b,d0<d1?[[d0,y0,d0/len],[d1,y1,d1/len]]:[[d1,y1,d1/len],[d0,y0,d0/len]],len);
  const near=(x,z)=>{let o=1e18,j=0;for(let i=0;i<N;i+=3){const q=(S[i].x-x)**2+(S[i].z-z)**2;if(q<o){o=q;j=i;}}return[Math.sqrt(o),j];};
  const gy=(x,z)=>{const[d,j]=near(x,z),t=Math.min(1,Math.max(0,(d-34)/50)),w=t*t*(3-2*t);return(S[j].y-1)*(1-w)+(T.hy(x,z)-.6)*w;};
  const at=(i,d)=>{const s=S[((i%N)+N)%N];return[s.x-Math.sin(s.h)*d,s.y,s.z+Math.cos(s.h)*d,s.h];};
  const runs=(f,g)=>{let a=-1;for(let i=0;i<=N;i++){const k=i<N&&f(i);if(k&&a<0)a=i;if(!k&&a>=0){g(a,Math.min(i,N));a=-1;}}};
  const inTun=(i,p=0)=>(e.tunnels||[]).some(([a,b])=>{const s=((i%N)+N)%N*ds;return s>a-p&&s<b+p;});
  const xs=S.map(s=>s.x),zs=S.map(s=>s.z),x0=Math.min(...xs)-420,x1=Math.max(...xs)+420,z0=Math.min(...zs)-420,z1=Math.max(...zs)+420;
  /* 하늘과 먼 산 */
  const sky=new $t(new es(1900,24,14),new Se({color:V.top,side:Ve,depthWrite:false,fog:false,toneMapped:false}));sky.renderOrder=-10;scene.add(sky);
  {const im=CIR_IMG[V.bg],pan=V.bg==="city",t=pan&&im?(()=>{const t=new ei(im);t.colorSpace=De;t.wrapS=_i;return t;})():Qe(low?2048:3072,low?683:1024,(g,w,h)=>{if(!im)return;g.drawImage(im,0,0,w/2+1,h);g.save();g.translate(w,0);g.scale(-1,1);g.drawImage(im,0,0,w/2+1,h);g.restore();
      const f=g.createLinearGradient(0,0,0,h*.4);f.addColorStop(0,"rgba(0,0,0,1)");f.addColorStop(1,"rgba(0,0,0,0)");g.globalCompositeOperation="destination-out";g.fillStyle=f;g.fillRect(0,0,w,h*.4);});
    t.repeat.set(pan?1:2,1);const H=pan?1261:1500,m=new $t(new Ye(1500,1500,H,48,1,true),new Se({map:t,side:Ve,transparent:true,depthWrite:false,fog:false,toneMapped:false}));m.position.y=pan?H/2-H*.17:H/2-H*.225;m.renderOrder=-9;sky.add(m);
    if(pan){const g=Qe(4,256,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,"#020812");f.addColorStop(.5,"#04101f");f.addColorStop(1,"rgba(4,16,31,0)");g.fillStyle=f;g.fillRect(0,0,w,h);}),n=new $t(new Ye(1480,1480,1100,32,1,true),new Se({map:g,side:Ve,transparent:true,depthWrite:false,fog:false,toneMapped:false}));n.position.y=H*.83-60+190;n.renderOrder=-8;sky.add(n);}}
  /* 땅 */
  const gGrass=TX("grass",1,1,"#3d6b2a"),grass=mat(gGrass,{color:V.grass,roughness:1});
  {const E=low?90:130,g=new He(x1-x0+1600,z1-z0+1600,E,E);g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,(z0+z1)/2);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,gy(x,z));u.setXY(i,x/9,z/9);}g.computeVertexNormals();add(g,grass).receiveShadow=true;}
  /* 구간 나누기: 코너 바깥은 자갈과 타이어 벽, 출발선 둘레는 피트 */
  const K=S.map((_,i)=>{let m=0;for(let j=-9;j<10;j++){const k=S[(i+j+N)%N].k;if(Math.abs(k)>Math.abs(m))m=k;}return m;});
  const COR=.0066,zone=b=>i=>{if(Math.min(i,N-i)<34||inTun(i,24))return"a";const k=K[i];return Math.abs(k)>COR?(Math.sign(k)===b?"r":"g"):"r";};
  const corner=i=>Math.abs(K[i])>COR;
  /* 아스팔트 */
  const road=add(strip(0,N,[[-ROAD,0,-ROAD/5],[0,0,0],[ROAD,0,ROAD/5]],5),mat(TX("road",1,1,"#444"),{color:V.road,roughness:.7,metalness:.05,envMapIntensity:.5}));road.receiveShadow=true;
  const over=o=>Object.assign({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:Ce},o);
  {/* 차들이 지나다닌 검은 고무길: 코너 안쪽으로 붙는다 */
    const tx=Qe(64,256,(g,w,h)=>{const d=g.createLinearGradient(0,0,0,h);for(const[p,a]of[[0,0],[.18,.3],[.3,.62],[.42,.34],[.58,.34],[.7,.62],[.82,.3],[1,0]])d.addColorStop(p,"rgba(8,8,10,"+a+")");g.fillStyle=d;g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle="rgba(0,0,0,"+rr(.03,.12)+")";g.fillRect(0,rr(.15,.85)*h,w,rr(1,3));}});
    const off=S.map((_,i)=>{let a=0,c=0;for(let j=-16;j<17;j++){a+=S[(i+j+N)%N].k;c++;}return Math.max(-3.6,Math.min(3.6,a/c*260));}),P=[],U=[],I=[];
    for(let i=0;i<=N;i++){const s=S[i%N],o=off[i%N];[[-3.4,0],[3.4,1]].forEach(([d,v])=>{P.push(s.x-Math.sin(s.h)*(o+d),s.y+.012,s.z+Math.cos(s.h)*(o+d));U.push(i*ds/8,v);});if(i){const q=i*2;I.push(q-2,q-1,q,q,q-1,q+1);}}
    const g=new de;g.setAttribute("position",new ne(P,3));g.setAttribute("uv",new ne(U,2));g.setIndex(I);g.computeVertexNormals();add(g,new ve(over({map:tx,roughness:.5})));}
  const white=new ve({color:V.line,roughness:.6,side:Ce,polygonOffset:true,polygonOffsetFactor:-3});
  const kerbT=Qe(128,32,(g,w,h)=>{g.fillStyle="#ececec";g.fillRect(0,0,w,h);g.fillStyle="#c9151e";g.fillRect(0,0,w/2,h);g.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<w;i+=8)g.fillRect(i,0,2,h);});
  const kerb=CIR_IMG.kerb?mat(TX("kerb"),{roughness:.7,color:V.city?"#b4b6bc":"#e4e0da"}):mat(kerbT,{roughness:.6}),run=mat(TX("runoff",1,1,"#999"),{color:V.run}),grav=mat(TX("gravel",1,1,"#a98"),{color:V.grav}),tire=mat(TX("tire",1,1,"#222"),{color:V.wall}),conc=mat(TX("concrete",1,1,"#aaa"),{color:V.wall});
  const adT=Qe(2048,128,(g,w,h)=>{const bg=["#0e2a8a","#b3141d","#f2f2f2","#101318","#0a6b4c","#e0a800"],fg=["#fff","#fff","#b3141d","#fff","#fff","#111"];Xg.forEach((x,j)=>{const q=j%6;g.fillStyle=bg[q];g.fillRect(j*256,0,256,h);g.fillStyle="rgba(255,255,255,.14)";g.fillRect(j*256,0,256,8);g.fillStyle=fg[q];g.font="italic 900 52px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(x,j*256+128,h/2+6,226);});});
  const ad=lit(adT,V.ad);
  /* 콘크리트 벽과 광고판: 그림 두 장을 이어 붙이고 판마다 이름을 넣는다 */
  const wallT=CIR_IMG.wall?Qe(low?2048:4096,low?256:512,(g,w,h)=>{const W=w/2,c=["#fff","#fff","#b3141d","#151515","#fff"];for(let q=0;q<2;q++)g.drawImage(CIR_IMG.wall,q*W,0,W,h);g.textAlign="center";g.textBaseline="middle";for(let i=0;i<20;i++){const x=(i%10+.5)*W*.1+(i/10|0)*W;g.fillStyle=c[i%5];g.font="italic 900 "+h*.155+"px sans-serif";g.fillText(Xg[i%Xg.length],x,h*.32,W*.088);}}):null;
  if(wallT)wallT.anisotropy=low?4:12;const wallM=wallT&&lit(wallT,V.city?.34:.12,{roughness:.75,color:V.city?"#c4c8d2":"#efe9e0"}),WH=wallM?1.62:1.2;
  const fenT=Qe(128,128,(g,w,h)=>{g.strokeStyle="rgba(190,200,212,.5)";g.lineWidth=2;for(let i=0;i<=w;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke();}g.fillStyle="rgba(120,128,140,1)";g.fillRect(0,0,7,h);g.fillRect(0,0,w,5);});
  const fence=new Se({map:CIR_IMG.fence?TX("fence"):fenT,color:CIR_IMG.fence?(V.city?"#aeb6c2":"#f0f0f0"):V.fence,transparent:true,depthWrite:false,side:Ce});
  for(const b of[-1,1]){const z=S.map((_,i)=>zone(b)(i)),O=b*(ROAD+1.3),W=b*WALL;
    add(strip(0,N,[[b*(ROAD-.42),.016,0],[b*(ROAD-.2),.016,1]],4),white);
    runs(corner,(a,c)=>add(strip(a,c,[[b*ROAD,.01,0],[O,.075,1]],CIR_IMG.kerb?6.4:3.2),kerb).receiveShadow=true);
    runs(i=>!corner(i),(a,c)=>add(floor(a,c,b*ROAD,O,0,.01,4),run).receiveShadow=true);
    for(const[k,m,len]of[["a",run,4],["g",grav,2.6],["r",grass,5]])runs(i=>z[i]===k,(a,c)=>add(floor(a,c,O-b*.12,W+b*.1,.008,-.04,len),m).receiveShadow=true);
    /* 벽 */
    runs(i=>z[i]==="g",(a,c)=>{add(strip(a,c,[[W,-1.8,-.65],[W,1.35,1]],2.8),tire);add(strip(a,c,[[W,1.35,0],[b*(WALL+.8),1.35,1]],2),conc);});
    runs(i=>z[i]!=="g",(a,c)=>{if(wallM){add(strip(a,c,[[W,-1.8,-.3],[W,0,.1]],4),conc);add(strip(a,c,[[W,-.03,0],[W,WH,1]],26.4,b>0),wallM);}else{add(strip(a,c,[[W,-1.8,-.3],[W,.3,.3]],4),conc);add(strip(a,c,[[W,.3,0],[W,1.2,1]],57.6,b>0),ad);}add(strip(a,c,[[W,WH,0],[b*(WALL+.35),WH,.1]],4),conc);});
    runs(i=>!inTun(i),(a,c)=>add(strip(a,c,[[b*(WALL+.3),1.2,0],[b*(WALL+.3),CIR_IMG.fence?4.9:4.1,1]],CIR_IMG.fence?7.4:3),fence).renderOrder=3);
    add(strip(0,N,[[b*(WALL+.35),1.2,0],[b*(WALL+9),-1.3,1.6]],5),grass);
  }
  const dark=new ve({color:V.steel,metalness:.5,roughness:.5,side:Ce}),panel=new ve({color:V.panel,roughness:.55,side:Ce});
  /* 건물과 관중석이 들어갈 자리 찾기 */
  const used=[],free=(a,c,b,dep)=>{for(let i=a;i<=c;i+=2){if(inTun(i,30))return false;for(const d of[WALL+5,WALL+dep]){const p=at(i,b*d);if(near(p[0],p[2])[0]<d-1.5)return false;if(d>WALL+6&&used.some(u=>(u[0]-p[0])**2+(u[1]-p[2])**2<u[2]))return false;}}return true;};
  const take=(a,c,b,dep)=>{for(let i=a;i<=c;i+=2){const p=at(i,b*(WALL+dep/2));used.push([p[0],p[2],(dep/2+7)**2]);}};
  const crowdT=TX("crowd",1,1,"#665"),crowd=lit(crowdT,V.crowd);
  const poles=[];
  const backM=CIR_IMG.back&&lit(TX(!V.city&&CIR_IMG.back3?"back3":"back"),V.win+.1),roofM=CIR_IMG.roof&&new Se({map:TX("roof"),color:V.city?"#b9c2d0":"#a8a8a6",side:Ce});
  const sideM=CIR_IMG.side&&new Se({map:TX("side"),alphaTest:.4,side:Ce,color:V.city?"#a4acba":"#f4e8da"});const stand=(a,c,b)=>{const y=2.2,w=WALL+2.5,g=10.5;take(a,c,b,15);
    add(strip(a,c,[[b*w,y,0],[b*(w+g),y+7,1.35]],14,b<0),crowd);
    add(strip(a,c,[[b*w,-1.5,0],[b*w,y+.9,1]],6),panel);add(strip(a,c,[[b*(w+g+.4),-2,0],[b*(w+g+.4),y+13,1]],CIR_IMG.back?69:8),CIR_IMG.back?backM:dark);if(CIR_IMG.roof)add(strip(a,c,[[b*(w-.7),y+11.1,0],[b*(w+g+.3),y+13,1]],36),roofM);
    add(strip(a,c,[[b*(w-.8),y+11.2,0],[b*(w+g+.8),y+13.2,1]],8),panel);add(strip(a,c,[[b*(w-.8),y+10.5,0],[b*(w-.8),y+11.3,1]],57.6,b>0),ad);
    for(const i of[a,c]){if(CIR_IMG.side){const[A,B]=[w-.8,w+g+.8].map(d=>at(i,b*d)),q=new de;q.setAttribute("position",new ne([A[0],A[1]-1.5,A[2],B[0],B[1]-1.5,B[2],B[0],B[1]+16.2,B[2],A[0],A[1]+16.2,A[2]],3));q.setAttribute("uv",new ne([0,0,1,0,1,1,0,1],2));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();add(q,sideM);continue;}const P=[w,w+g+.4].map(d=>at(i,b*d)),q=new de;q.setAttribute("position",new ne([P[0][0],P[0][1]-1.5,P[0][2],P[1][0],P[1][1]-1.5,P[1][2],P[1][0],P[1][1]+y+7,P[1][2],P[0][0],P[0][1]+y+.9,P[0][2]],3));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();add(q,panel);}
    for(let i=a;i<=c;i+=7){const p=at(i,b*(w+g-.4));poles.push([p[0],p[1]+y+9.4,p[2],0,1,6.6,1]);}};
  const build=(a,c,b,map,h,len,dep,back)=>{const w=WALL+back;take(a,c,b,back+dep);add(strip(a,c,[[b*w,0,0],[b*w,h,1]],len,b>0),lit(map,V.win));add(strip(a,c,[[b*(w-1.2),h,0],[b*(w+dep),h+.5,1]],8),panel);add(strip(a,c,[[b*(w-1.2),h-.5,0],[b*(w-1.2),h+.02,1]],8),panel);add(strip(a,c,[[b*(w+dep),-3,0],[b*(w+dep),h+.5,1]],8),panel);
    for(const i of[a,c]){const A=at(i,b*w),B=at(i,b*(w+dep)),q=new de;q.setAttribute("position",new ne([A[0],A[1]-3,A[2],B[0],B[1]-3,B[2],B[0],B[1]+h+.4,B[2],A[0],A[1]+h,A[2]],3));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();add(q,panel);}
    add(floor(a-3,c+3,b*(WALL+.5),b*w,-.02,-.02,4),run);};
  /* 출발선 피트 건물과 맞은편 관중석. 자리가 좁으면 길이를 줄인다 */
  const fit=(a,c,b,dep,min)=>{while(c-a>=min){if(free(a,c,b,dep))return[a,c];a+=2;c-=2;}return null;};
  let pit=null,pb=1;for(const len of[56,46,36,28,20,14]){for(const sh of[0,8,-8,16,-16,24,-24,32])for(const b of[1,-1])if(!pit&&free(sh-len/2,sh+len/2,b,21)){pit=[sh-len/2,sh+len/2];pb=b;}if(pit)break;}
  if(pit)build(pit[0],pit[1],pb,TX(!V.city&&CIR_IMG.pit3?"pit3":CIR_IMG.pit2?"pit2":"pit",1,1,"#ccc"),CIR_IMG.pit2?11.5:13,CIR_IMG.pit2?52.6:15,9,10);scene.userData.pit=[pit,pb];
  {let s=null;for(const sh of[0,10,-10,20,-20]){s=fit(sh-28,sh+28,-pb,16,20);if(s)break;}if(s)stand(s[0],s[1],-pb);}
  /* 관제탑 */
  const tower=(i,b)=>{for(let j=0;j<40;j+=2)if(free(i+j,i+j+4,b,24)){const p=at(i+j+2,b*(WALL+15));if(CIR_IMG.ctower){const im=CIR_IMG.ctower,h=33,g=new He(h*im.width/im.height,h);g.translate(0,h/2,0);const m=add(g,new Se({map:TX("ctower"),alphaTest:.4,side:Ce,color:V.city?"#d4dae4":"#f6ece0"}));m.position.set(p[0],p[1]-.8,p[2]);m.rotation.y=-p[3]-Math.PI/2;scene.userData.bill=m;used.push([p[0],p[2],300]);return;}const t=lit(TX("tower",1,1,"#ccc"),V.win),m=new $t(new Ne(13,25,13),[t,t,panel,panel,t,t]);m.position.set(p[0],p[1]+12,p[2]);m.rotation.y=-p[3];scene.add(m);used.push([p[0],p[2],260]);const c=new $t(new Ne(14.6,.7,14.6),dark);c.position.set(p[0],p[1]+24.8,p[2]);c.rotation.y=-p[3];scene.add(c);return;}};
  tower((pit?pit[1]:20)+5,pb);
  /* 코너마다 관중석이나 라운지 */
  let turn=0;runs(corner,(a,c)=>{if(a<30||c>N-34)return;const k=K[(a+c)>>1],b=-Math.sign(k),m=(a+c)>>1;turn++;
    for(const sh of[0,-10,10,-20]){const L=turn%3===0?11:13;if(free(m+sh-L,m+sh+L,b,turn%3===0?22:16)){if(turn%3===0)build(m+sh-L,m+sh+L,b,TX("club",1,1,"#a86"),12,17,10,7);else stand(m+sh-L,m+sh+L,b);return;}}});
  for(let i=60;i<N-50;i+=46){const b=i/46%2<1?1:-1;if(!corner(i)&&free(i-12,i+12,b,16))stand(i-12,i+12,b);}
  const O3=new Ue,inst=(g,m,L)=>{if(!L.length)return;const I=new Pr(g,m,L.length);L.forEach((p,i)=>{O3.position.set(p[0],p[1],p[2]);O3.rotation.set(0,p[3]||0,0);O3.scale.set(p[4]||1,p[5]||1,p[6]||1);O3.updateMatrix();I.setMatrixAt(i,O3.matrix);if(p[7])I.setColorAt(i,new Jt(p[7]));});I.frustumCulled=false;scene.add(I);return I;};
  /* 밤 서킷 둘레의 서울 건물 */
  const towers=[];if(V.city){const B=[[21,44],[17,36],[24,16.5],[20,37],[17,46],[30,19.6],[17,23.4],[14,21.4],[24,37.5],[11.5,46]],roof=new ve({color:"#11151d",roughness:.9}),L=B.map(()=>[]);
    for(let i=0;i<N;i+=low?9:6)for(const b of[-1,1])for(const[lo,hi]of[[36,60],[75,150]]){const p=at(i+rr(0,5)|0,b*(WALL+rr(lo,hi))),[d,j]=near(p[0],p[2]);if(d<WALL+19)continue;const k=lo<70?[6,2,7,8,9,7,6,1,5,0,3,8][rnd()*12|0]:rnd()*9|0,q=B[k],sc=rr(.95,1.35)*(lo>70?1.35:1),r=q[0]*sc*.75;
      if(towers.some(u=>Math.hypot(u[0]-p[0],u[1]-p[2])<u[2]+r+2)||used.some(u=>(u[0]-p[0])**2+(u[1]-p[2])**2<u[2]+r*r))continue;towers.push([p[0],p[2],r]);L[k].push([p[0],gy(p[0],p[2])-1,p[2],-S[j].h+(rnd()<.5?0:Math.PI),q[0]*sc,q[1]*sc,q[0]*sc*.8]);}
    towers.forEach(u=>used.push([u[0],u[1],(u[2]+3)**2]));
    L.forEach((l,k)=>{const g=new Ne(1,1,1);g.translate(0,.5,0);const f=lit(TX("b"+(k+1),1,1,"#223"),.95,{color:"#8a90a0"});const ix=Array.from(g.index.array),J=[];for(const q of[0,1,4,5,2])J.push(...ix.slice(q*6,q*6+6));g.setIndex(J);g.clearGroups();g.addGroup(0,24,0);g.addGroup(24,6,1);inst(g,[f,roof],l);});}

  inst(new Ne(.3,1,.3),dark,poles);
  const plane=(w,h,n=1)=>{const P=[],U=[],I=[];for(let k=0;k<n;k++){const a=k*Math.PI/n,c=Math.cos(a)*w/2,s=Math.sin(a)*w/2,q=k*4;P.push(-c,0,-s,c,0,s,c,h,s,-c,h,-s);U.push(0,0,1,0,1,1,0,1);I.push(q,q+1,q+2,q,q+2,q+3);}const g=new de;g.setAttribute("position",new ne(P,3));g.setAttribute("uv",new ne(U,2));g.setIndex(I);g.computeVertexNormals();return g;};
  const cutM=(k,c)=>new Se({map:TX(k),color:c,alphaTest:.45,side:Ce});
  const fl=[],gl=[];for(let i=8;i<N-4;i+=17){const b=(i-8)/17%2?1:-1;if(inTun(i,16))continue;let d=b*(WALL+1.6),p=at(i,d);if(near(p[0],p[2])[0]<WALL+.8)continue;fl.push([p[0],p[1]-.4,p[2],-p[3]+Math.PI/2]);gl.push([p[0]-Math.cos(p[3])*.3,p[1]+16.3,p[2]-Math.sin(p[3])*.3]);}
  inst(plane(7.4,17.9),cutM("flood",V.flood),fl);
  const glow=Qe(128,128,g=>{const w=g.createRadialGradient(64,64,0,64,64,64);w.addColorStop(0,"rgba(255,255,255,1)");w.addColorStop(.25,"rgba(255,255,255,.35)");w.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=w;g.fillRect(0,0,128,128);});
  {const g=new de;g.setAttribute("position",new ne(gl.flat(),3));scene.add(new ji(g,new Es({map:glow,color:V.glowC,size:V.glowS,transparent:true,opacity:V.glowO,depthWrite:false,blending:Dn})));
    if(V.pool){const m=add(strip(0,N,[[-WALL,.045,0],[-7,.045,.27],[0,.045,.5],[7,.045,.73],[WALL,.045,1]],N*ds/Math.round(N/17)),new Se(over({map:glow,color:"#dfe9ff",opacity:V.pool,blending:Dn})));m.renderOrder=1;}}
  const post=[];runs(corner,(a,c)=>{if(a<30)return;const b=Math.sign(K[(a+c)>>1]),p=at(a-3,b*(WALL+4));if(near(p[0],p[2])[0]>WALL+3&&!used.some(u=>(u[0]-p[0])**2+(u[1]-p[2])**2<u[2])&&!inTun(a,12))post.push([p[0],p[1]+.9,p[2],-p[3]+Math.PI/2-b*.5]);});
  inst(plane(5.2,4.2),cutM("marshal",V.cut),post);
  const tr=[],TRP=0,put=(x,z,far)=>{const[d]=near(x,z);if(d<WALL+(far?16:8))return;if(used.some(u=>(u[0]-x)**2+(u[1]-z)**2<u[2]))return;const h=far?rr(11,20):rr(8,14),t=rr(.72,1.05);tr.push([x,gy(x,z)-.3,z,rnd()*6,h*rr(.85,1.15),h,h*rr(.85,1.15),new Jt(V.tree).multiplyScalar(t)]);};
  for(let i=0;i<N;i+=low?3:2)for(const b of[-1,1]){if(Math.sin(i*.11+b*2)+Math.sin(i*.043)<.1||rnd()<.35)continue;const p=at(i,b*(WALL+rr(12,28)));put(p[0],p[2]);if(rnd()<.6){const q=at(i,b*(WALL+rr(24,80)));put(q[0],q[2],1);}}
  for(let i=0;i<(low?110:260);i++)put(rr(x0+100,x1-100),rr(z0+100,z1-100),1);
  {const g=plane(1,1,2),T3=[[],[],[]];tr.forEach((p,i)=>{const k=V.city?(i%5===0?1:0):i%3;if(k===1){p[4]*=.62;p[6]*=.62;p[5]*=1.15;}if(k===2){p[4]*=.76;p[6]*=.76;p[5]*=1.05;}T3[k].push(p);});["tree","pine","tree2"].forEach((k,i)=>inst(g,cutM(k,"#fff"),T3[i]));}
  /* 트럭과 라운지 천막 */
  {const Q=[[],[]];let n=0;for(let i=26;i<N-20;i+=9){const b=n%2?1:-1,k=n%3===1?1:0,hw=k?5:8,d=b*(WALL+(k?9:7.5)),p=at(i,d);if(corner(i)||inTun(i,20)||!free(i-3,i+3,b,13))continue;Q[k].push([p[0],p[1]-1.2,p[2],-p[3]+(b>0?Math.PI:0)]);used.push([p[0],p[2],hw*hw+30]);n++;i+=30;}
    inst(plane(14,4.7),cutM("truck",V.cut),Q[0]);inst(plane(9.4,7.1),cutM("lounge",V.cut),Q[1]);}
  /* 코너 화살표와 거리 표지판 */
  const arr=Qe(256,128,g=>{g.fillStyle="#111";g.fillRect(0,0,256,128);g.fillStyle="#fff";for(let w=0;w<3;w++){const o=w*82+14;g.beginPath();g.moveTo(o,14);g.lineTo(o+34,14);g.lineTo(o+66,64);g.lineTo(o+34,114);g.lineTo(o,114);g.lineTo(o+32,64);g.fill();}}),A=[],B=[];
  for(let i=0;i<N;i+=6){const s=S[i];if(Math.abs(s.k)<.0095||inTun(i,10))continue;const o=s.k>0?-1:1,p=at(i,o*(WALL+.15));(s.k>0?B:A).push([p[0],p[1]+2.25,p[2],-s.h-Math.PI/2]);}
  {const g=new He(3.6,1.7),h=g.clone(),u=h.attributes.uv;for(let i=0;i<4;i++)u.setX(i,1-u.getX(i));const m=new Se({map:arr,color:V.cut,side:Ce});inst(g,m,B);inst(h,m,A);}
  const num=Qe(256,128,g=>{["150","100","50"].forEach((t,i)=>{g.fillStyle="#fff";g.fillRect(i*85,0,84,128);g.fillStyle="#111";g.font="900 46px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(t,i*85+42,66,76);});});
  runs(corner,(a)=>{const k=K[a+3<N?a+3:a];for(let q=0;q<3;q++){const i=a-Math.round([48,32,16][q]/ds);if(i<14||corner(i)||inTun(i,8))continue;const b=-Math.sign(k),p=at(i,b*(WALL-.9)),g=new He(1.5,2),u=g.attributes.uv;for(let j=0;j<4;j++)u.setX(j,(q+u.getX(j))*.332);const m=new $t(g,new Se({map:num,color:V.cut,side:Ce}));m.position.set(p[0],p[1]+1.5,p[2]);m.rotation.y=-p[3]-Math.PI/2;scene.add(m);}});
  /* 출발 문과 신호등, 출발 칸 */
  const gate=(s,txt,col,ck)=>{const q=T.at(s),G=new Xe;G.position.set(q.x,q.y,q.z);G.rotation.y=-q.h;const t=Qe(1024,128,(g,w,h)=>{g.fillStyle="#10141c";g.fillRect(0,0,w,h);if(ck)for(let i=0;i<64;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?"#fff":"#111";g.fillRect(i*16,j*12,16,12);g.fillRect(i*16,h-24+j*12,16,12);}g.fillStyle=col;g.font="italic 900 76px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,w/2,h/2+2,w-60);});
    const f=new Se({map:t}),m=new $t(new Ne(1,3,2*WALL+1),[f,f,dark,dark,dark,dark]);m.position.y=8.6;G.add(m);for(const b of[-1,1]){const c=new $t(new Ne(1.1,10.2,1.1),panel);c.position.set(0,5,b*(WALL+.9));G.add(c);}scene.add(G);return G;};
  const gs=(()=>{const q=T.at(0),G=new Xe,w=2*WALL+6,h=w*716/1536;G.position.set(q.x,q.y,q.z);G.rotation.y=-q.h;const g=new He(w,h);g.rotateY(-Math.PI/2);g.translate(0,h/2-.5,0);for(const o of[0,.5]){const m=new $t(g,new Se({map:TX("gate",1,1,"#889"),color:V.cut,alphaTest:.4,side:Ce}));m.position.x=o;G.add(m);}scene.add(G);return{G,w,h};})(),G=gs.G,lights=[];
  {const t=Qe(1024,96,(g,w,h)=>{g.fillStyle="#10141c";g.fillRect(0,0,w,h);g.fillStyle="#fff";g.font="italic 900 72px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("CASTLE  GP",w/2,h/2+4);}),m=new $t(new He(13,1.25),new Se({map:t}));m.rotation.y=-Math.PI/2;m.position.set(-.12,gs.h*.885-.5,0);G.add(m);}for(let i=0;i<5;i++){const o=new $t(new es(gs.w*.0235,14,10),new Se({color:2753798}));o.position.set(-.25,gs.h*GLY-.5,gs.w*GLX[i]);o.scale.x=.25;G.add(o);lights.push(o);}
  {const t=Qe(64,256,g=>{for(let y=0;y<16;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?"#f4f4f4":"#101014";g.fillRect(x*16,y*16,16,16);}});const p=T.at(0),m=add(new He(3,2*ROAD),new ve({map:t,color:"#a4a8b0",roughness:.6,polygonOffset:true,polygonOffsetFactor:-4}));m.geometry.rotateX(-Math.PI/2);m.position.set(p.x,p.y+.03,p.z);m.rotation.y=-p.h;}
  {const L=[];for(let j=0;j<10;j++){const s=-(7+j*6.2)+2.9,d=j%2?3.4:-3.4,p=T.at(s);for(const[a,c,w,h]of[[0,0,.2,2.8],[-.9,-1.4,1.8,.16],[-.9,1.4,1.8,.16]]){const D=d+c;L.push([p.x+Math.cos(p.h)*a-Math.sin(p.h)*D,p.y+.025,p.z+Math.sin(p.h)*a+Math.cos(p.h)*D,-p.h,w,1,h]);}}const g=new He(1,1);g.rotateX(-Math.PI/2);inst(g,white,L);}
  /* 터널 */
  for(const[a0,b0]of e.tunnels||[]){const TH=CIR_IMG.portal?13:9.5,HU=TH-9.5,a=Math.round(a0/ds),b=Math.round(b0/ds),X=14,pts=[];for(let q=0;q<=X;q++){const k=q/X*Math.PI;pts.push([-Math.cos(k)*(WALL-.1),Math.sin(k)*TH-.2,CIR_IMG.tunnel2?1-Math.abs(q/X*2-1):q/X*5]);}
    add(strip(a,b,pts,CIR_IMG.tunnel2?34:7),lit(TX(CIR_IMG.tunnel2?"tunnel2":"tunnel",1,1,"#ccc"),CIR_IMG.tunnel2?.62:.3,{color:V.tun,roughness:.6}));
    for(const k of CIR_IMG.tunnel2?[.305,.695]:[.34,.66]){const t=k*Math.PI,L=[];for(let i=a+1;i<b;i+=3){const s=S[(i+N)%N],d=-Math.cos(t)*(WALL-.5);L.push([s.x-Math.sin(s.h)*d,s.y+Math.sin(t)*(TH-.4)-.25,s.z+Math.cos(s.h)*d,-s.h]);}inst(new Ne(4.6,.14,.8),new Se({color:"#fff4dc"}),L);}
    for(const i of[a,b]){const s=S[(i+N)%N];if(CIR_IMG.portal){const g=new He(52.2,18.9),m=add(g,new Se({map:TX("portal"),alphaTest:.45,side:Ce,color:V.city?"#b8bec8":"#f4efe6"}));m.position.set(s.x,s.y+9.3,s.z);m.rotation.y=-s.h-Math.PI/2;continue;}const F=new Fn;F.moveTo(-24,-2);F.lineTo(24,-2);F.lineTo(24,13);F.lineTo(-24,13);const H=new ts;H.moveTo(-(WALL-.2),-2);for(let q=0;q<=20;q++){const k=Math.PI-q/20*Math.PI;H.lineTo(Math.cos(k)*(WALL-.2),Math.sin(k)*(TH-.2));}H.lineTo(WALL-.2,-2);F.holes.push(H);const t=TX("concrete",.12,.12,"#aaa"),m=new $t(new Or(F),mat(t,{color:V.wall}));m.position.set(s.x,s.y,s.z);m.rotation.y=-s.h-Math.PI/2;scene.add(m);}
    /* 터널 위 언덕 */
    add(strip(a,b,[[-26,-1,0],[-20,10.5+HU,2],[0,12.8+HU,5],[20,10.5+HU,8],[26,-1,10]],5),grass);}
  const bc=document.createElement("canvas");bc.width=768;bc.height=553;const bt=new ei(bc);bt.colorSpace=De;let bk="";
  const board=(A,lap)=>{const k=lap+A.map(x=>x.name).join();if(k===bk)return;bk=k;const g=bc.getContext("2d");g.clearRect(0,0,768,553);if(CIR_IMG.screen)g.drawImage(CIR_IMG.screen,0,0,768,553);else{g.fillStyle="#111";g.fillRect(0,0,768,270);}
    g.textBaseline="middle";g.font='bold 40px "Galmuri11",sans-serif';g.fillStyle="#ffd23d";g.textAlign="left";g.fillText("CASTLE GP",34,42);g.textAlign="right";g.fillStyle="#9fe8ff";g.fillText(lap,734,42);
    A.slice(0,3).forEach((c,i)=>{const y=100+i*58;g.textAlign="left";g.font='bold 46px "Galmuri11",sans-serif';g.fillStyle=["#ffd23d","#dfe6f0","#e0a070"][i];g.fillText(i+1,40,y);g.fillStyle=c.me?"#ffd23d":"#fff";g.fillText(c.name,100,y,620);});bt.needsUpdate=true;};
  {const L=[],M=new Se({map:bt,alphaTest:.45,side:Ce,color:V.city?"#ffffff":"#f4f0ea"});let last=-99;for(let i=18;i<N-20;i+=3){if(i-last<85||inTun(i,45)||Math.abs(S[(i+20)%N].k)<.006&&i>40)continue;for(const b of[-1,1]){const p=at(i,b*(WALL+9.5));if(near(p[0],p[2])[0]<WALL+7||used.some(u=>(u[0]-p[0])**2+(u[1]-p[2])**2<u[2]+12))continue;L.push([p[0],p[1]-1,p[2],-p[3]-Math.PI/2+b*.28]);used.push([p[0],p[2],140]);last=i;break;}}
    inst(plane(14,10.1),M,L);}
  {/* 움직이지 않는 작은 물체는 재질이 같은 것끼리 하나로 묶어 그린다 */const H=new Map();for(const q of scene.children){if(!q.isMesh||q.isInstancedMesh||q===sky||q===board||q===scene.userData.bill||Array.isArray(q.material)||q.material.transparent||q.children.length||q.renderOrder||!q.visible||!q.geometry.index||q.geometry.attributes.position.count>700)continue;const A=Object.keys(q.geometry.attributes).sort().join(),key=q.material.uuid+A+q.castShadow+q.receiveShadow;(H.get(key)||H.set(key,[]).get(key)).push(q);} for(const L of H.values()){if(L.length<3)continue;const P={},I=[];let n=0;const g=new de,v=new z;for(const q of L){q.updateMatrix();const G=q.geometry,nm=q.matrix;for(const a in G.attributes){const t=G.attributes[a],o=P[a]||(P[a]={s:t.itemSize,d:[]});for(let i=0;i<t.count;i++){if(a==="position"||a==="normal"){v.fromBufferAttribute(t,i);a==="position"?v.applyMatrix4(nm):v.transformDirection(nm);o.d.push(v.x,v.y,v.z);}else for(let c=0;c<t.itemSize;c++)o.d.push(t.array[i*t.itemSize+c]);}}for(const i of G.index.array)I.push(i+n);n+=G.attributes.position.count;} for(const a in P)g.setAttribute(a,new ne(P[a].d,P[a].s));g.setIndex(I);const m=new $t(g,L[0].material);m.castShadow=L[0].castShadow;m.receiveShadow=L[0].receiveShadow;for(const q of L){scene.remove(q);}scene.add(m);}} return{lights,anim:[],glow,sky,board,bill:scene.userData.bill};
}

function U0(i){let t=Zg[i.map],e=xh(i.pts,t.scale),n=e.L,s=i.laps||t.laps;if(!document.getElementById("r3css")){let A=document.createElement("style");A.id="r3css",A.textContent=Jg,document.head.append(A)}let r=document.createElement("div");r.id="r3",i.touch&&(r.className="touch"),r.innerHTML='<canvas class="v"></canvas><canvas class="fx"></canvas><div class="pos o"></div><div class="rk"></div><div class="top o"></div><canvas class="map" width="380" height="260"></canvas><button class="quit" type="button">\uADF8\uB9CC\uD558\uAE30</button><canvas class="sp" width="460" height="340"></canvas><div class="bs"><div class="sl"><i>\u{1F525}</i><i>\u{1F525}</i></div><div class="g"><u></u></div><div class="tw"><div class="t"></div></div></div><div class="sub o"></div><div class="msg o bg"></div><div class="tc"><button class="tL" aria-label="\uC67C\uCABD">\u25C0</button><button class="tR" aria-label="\uC624\uB978\uCABD">\u25B6</button><button class="tD">\uB4DC\uB9AC\uD504\uD2B8</button><button class="tB">\uBD80\uC2A4\uD130</button><button class="tS">\uBE0C\uB808\uC774\uD06C</button></div>',i.root.append(r);CIR_IMG.nos&&r.querySelectorAll(".sl i").forEach(n=>{const m=CIR_IMG.nos.cloneNode();m.style.cssText="height:86%;width:auto";n.textContent="";n.append(m);});let a=A=>r.querySelector(A),o=new Ar({canvas:a(".v"),antialias:!i.low,powerPreference:"high-performance"});o.toneMapping=Ls,o.toneMappingExposure=1.15;let R3q=globalThis.R3Q||0,l=Math.min(devicePixelRatio||1,R3q>=2&&i.low?.75:R3q?1:i.low?1.25:1.75),c=new ws;c.fog=new Cr(new Jt(t.cir.fog),t.cir.fog0,t.cir.fog1);{let A=new ws;A.background=new Jt("#171c3c");let Z=(ct,Vt)=>{let Kt=new Se({color:ct,side:Ce});return Kt.color.multiplyScalar(Vt),Kt};for(let ct=0;ct<8;ct++){let Vt=ct/8*Math.PI*2,Kt=new $t(new He(2.6,7),Z(ct%2?"#ffe2ae":"#9cc4ff",3));Kt.position.set(Math.cos(Vt)*11,7,Math.sin(Vt)*11),Kt.lookAt(0,0,0),A.add(Kt)}let lt=new $t(new He(9,3),Z("#ffffff",4));lt.position.y=11,lt.rotation.x=Math.PI/2,A.add(lt);let Rt=new $t(new Ye(14,14,3,24,1,!0),Z(t.sky[2],1.1));Rt.position.y=.4,A.add(Rt);let St=new $t(new ni(14,24),Z("#23252e",1));St.rotation.x=-Math.PI/2,St.position.y=-1,A.add(St);let ft=new Qi(o);c.environment=ft.fromScene(A,.03).texture,c.environmentIntensity=.75}c.add(new Hr(...t.cir.hemi));let h=new Gr(...t.cir.sun);h.castShadow=!i.low,h.shadow.mapSize.set(1536,1536),Object.assign(h.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:120}),h.shadow.bias=-6e-4,h.shadow.normalBias=.04,o.shadowMap.enabled=!i.low,o.shadowMap.type=ll,c.add(h,h.target);let f=(A,Z)=>{let lt=0;for(let Rt=A*n;Rt<Z*n;Rt+=6)lt=Math.max(lt,Math.abs(e.at(Rt).k));return lt},d=circuit(c,e,{...t,low:i.low,cps:[],tunnels:[[t.tun[0]*n,t.tun[1]*n]]}),m=[];{let A=document.createElement("canvas");A.width=128,A.height=256;let Z=A.getContext("2d");Z.fillStyle="#ff7a18",Z.fillRect(0,0,128,256),Z.fillStyle="#fff36b";for(let St=0;St<3;St++){let ft=St*86+8;Z.beginPath(),Z.moveTo(8,ft+66),Z.lineTo(64,ft),Z.lineTo(120,ft+66),Z.lineTo(120,ft+36+48),Z.lineTo(64,ft+30),Z.lineTo(8,ft+84),Z.fill()}let lt=new ei(A);lt.colorSpace=De,lt.wrapT=_i;let Rt=new Se({map:lt,polygonOffset:!0,polygonOffsetFactor:-4});m.tex=lt,t.pads.forEach((St,ft)=>{let ct=St*n,Vt=e.at(ct),Kt=[-4,3.6,0,-3][ft%4],te=new He(4.4,9);te.rotateX(-Math.PI/2),te.rotateY(-Math.PI/2);let ut=new $t(te,Rt);ut.position.set(Vt.x-Math.sin(Vt.h)*Kt,Vt.y+.08,Vt.z+Math.cos(Vt.h)*Kt),ut.rotation.y=-Vt.h,c.add(ut),m.push({s:ct,d:Kt})})}let _=new We(66,1,.3,2600),M=null,g=null;i.low||(M=new Qr(o),M.addPass(new jr(c,_)),g=new os(new yt(256,256),.42,.55,.86),M.addPass(g),M.addPass(new ta));let p=()=>{let A=r.clientWidth||innerWidth,Z=r.clientHeight||innerHeight;o.setPixelRatio(l),o.setSize(A,Z,!1),M&&(M.setPixelRatio(l),M.setSize(A,Z)),_.aspect=A/Z,_.updateProjectionMatrix();let lt=a(".fx");lt.width=A,lt.height=Z};p(),addEventListener("resize",p);let FT=(()=>{let im=CIR_IMG.flame,t=im?new ei(im):Qe(8,32,g=>{g.fillStyle="#39f";g.fillRect(0,0,8,32)});t.colorSpace=De;return t})(),flameG=(w,h)=>{const P=[],U=[],I=[];for(let k=0;k<2;k++){const a=k?w/2:0,b=k?0:w/2,q=k*4;P.push(-a,-h/2,-b,a,-h/2,b,a,h/2,b,-a,h/2,-b);U.push(0,1,1,1,1,0,0,0);I.push(q,q+1,q+2,q,q+2,q+3);}const g=new de;g.setAttribute("position",new ne(P,3));g.setAttribute("uv",new ne(U,2));g.setIndex(I);return g};
let E=(A,Z)=>{let lt=_h(A);c.add(lt);let ph=photo(A,t.cir.city?.94:1,i.low);if(ph){lt.userData.body.children.forEach(o=>o.visible=!1);lt.userData.wh.forEach(o=>o.st.visible=!1);c.add(ph)}let Rt=new $t(new He(lt.userData.len*1.25,lt.userData.wid*1.5),new Se({map:d.glow,color:0,transparent:!0,opacity:.8,depthWrite:!1}));Rt.rotation.x=-Math.PI/2,Rt.position.y=.05,lt.add(Rt);let bg=new $t(new He(3.4,3.2),new Se({map:d.glow,color:"#ff2a14",transparent:!0,opacity:0,depthWrite:!1,blending:Dn}));bg.rotation.x=-Math.PI/2;bg.position.set(-lt.userData.hl-.7,.07,0);bg.renderOrder=1;lt.add(bg);let St=[];for(let Kt of lt.userData.ex)for(let[te,ut,x]of[[16777215,.5,1.9],[10540031,.3,1.1]]){let N=new $t(flameG(ut,x),new Se({map:FT,color:te,transparent:!0,opacity:.95,blending:Dn,depthWrite:!1,side:Ce}));N.geometry.translate(0,x/2,0),N.rotation.z=Math.PI/2,N.position.copy(Kt),N.visible=!1,lt.userData.body.add(N),St.push(N)}let ft=Z>>1,ct=-(7+Z*6.2),Vt=Z%2?3.4:-3.4;return{...A,m:lt,ph:ph,bg,fl:St,s:0,p:ct,d:Vt,v:0,h:0,fin:0,dr:0,spin:0,yaw:0,row:ft}},v=i.rivals.map((A,Z)=>E(A,Z)),u=E(i.me,v.length),I=[...v,u],BFX=boostFX(c,I.length);u.me=1;let C=u.top/3.6;v.forEach((A,Z)=>{A.sk=[1,.985,.97,.955,.94,.93,.92,.91,.9][Z%9]*(i.hard||1),A.vm=Yg(A.top/3.6,C,.72)*A.sk*1.02,A.lane=A.d,A.want=A.d,A.t=ae(1,3),A.bt=ae(6,14),A.bo=0});{let A=e.at(u.p);u.x=A.x-Math.sin(A.h)*u.d,u.z=A.z+Math.cos(A.h)*u.d,u.vh=u.h=A.h,u.i=A.i}let P=31,D=new Float32Array(e.N);for(let A=0;A<e.N;A++)D[A]=Math.min(140,Math.sqrt(P*1.12/Math.max(1e-4,Math.abs(e.S[A].k))));for(let A=0;A<2;A++)for(let Z=e.N-1;Z>=0;Z--)D[Z]=Math.min(D[Z],Math.sqrt(D[(Z+1)%e.N]**2+44*e.ds));let T=i.low?180:420,y=[],U=new de,Y=new Float32Array(T*3).fill(-999),V=new Float32Array(T*3),G=new Float32Array(T),tt=new Float32Array(T);for(let[A,Z,lt]of[["position",Y,3],["color",V,3],["sz",G,1],["op",tt,1]])U.setAttribute(A,new Be(Z,lt));let K=new be({transparent:!0,depthWrite:!1,uniforms:{m:{value:d.glow},h:{value:600},n:{value:(()=>{let t=CIR_IMG.smoke?new ei(CIR_IMG.smoke):d.glow;return t})()}},vertexShader:"attribute float sz,op;varying float w;attribute vec3 color;varying float a;varying vec3 c;uniform float h;void main(){a=op;c=color;w=step(.75,sz)*step(max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),.32);vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(sz*h/max(.1,-p.z),220.);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D m,n;varying float a,w;varying vec3 c;void main(){float t=mix(texture2D(m,gl_PointCoord).a,texture2D(n,gl_PointCoord).r*1.5,w);gl_FragColor=vec4(c,t*a);}"}),dt=new ji(U,K);dt.frustumCulled=!1,dt.renderOrder=5,c.add(dt);let $=0,bt=new Jt,Dt=(A,Z,lt,Rt,St,ft,ct,Vt,Kt,te,ut)=>{y[$]={x:A,y:Z,z:lt,vx:Rt,vy:St,vz:ft,s:ct,g:Vt,l:Kt,t:0,op:ut},bt.set(te),V[$*3]=bt.r,V[$*3+1]=bt.g,V[$*3+2]=bt.b,$=($+1)%T},Q=700,at=new de,mt=new Float32Array(Q*18),W=new Float32Array(Q*6);at.setAttribute("position",new Be(mt,3)),at.setAttribute("op",new Be(W,1));let st=new $t(at,new be({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:"attribute float op;varying float a;void main(){a=op;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.02,.02,.03,a);}"}));st.frustumCulled=!1,st.renderOrder=1,c.add(st);let It=0,ht=[null,null],Ht=(A,Z,lt,Rt)=>{let St=ht[A];if(ht[A]=[Z,lt,Rt],!St)return;let ft=Z-St[0],ct=Rt-St[2],Vt=Math.hypot(ft,ct);if(Vt<.3){ht[A]=St;return}if(Vt>4)return;let Kt=-ct/Vt*.14,te=ft/Vt*.14,ut=[St[0]-Kt,St[1],St[2]-te,St[0]+Kt,St[1],St[2]+te,Z+Kt,lt,Rt+te,St[0]-Kt,St[1],St[2]-te,Z+Kt,lt,Rt+te,Z-Kt,lt,Rt-te];mt.set(ut,It*18),W.fill(.55,It*6,It*6+6),It=(It+1)%Q,at.attributes.position.needsUpdate=at.attributes.op.needsUpdate=!0},vt=null,SX=null,SXt=0,Lt=i.audio;if(Lt)try{let A=Lt.createGain();A.gain.value=.5;let Z=Lt.createDynamicsCompressor();A.connect(Z).connect(Lt.destination);let lt=x=>{let N=Lt.createOscillator();return N.type=x,N.start(),N},Rt=lt("sawtooth"),St=lt("square"),ft=Lt.createBiquadFilter(),ct=Lt.createGain();ft.type="lowpass",ft.frequency.value=700,ct.gain.value=0;let Vt=Lt.createGain();Vt.gain.value=.35,Rt.connect(ft),St.connect(Vt).connect(ft),ft.connect(ct).connect(A);let Kt=Lt.createBuffer(1,Lt.sampleRate*2,Lt.sampleRate),te=Kt.getChannelData(0);for(let x=0;x<te.length;x++)te[x]=Math.random()*2-1;let ut=(x,N,H)=>{let q=Lt.createBufferSource();q.buffer=Kt,q.loop=!0;let F=Lt.createBiquadFilter();F.type=x,F.frequency.value=N,F.Q.value=H;let nt=Lt.createGain();return nt.gain.value=0,q.connect(F).connect(nt).connect(A),q.start(),{s:q,b:F,a:nt}};vt={g:A,e1:Rt,e2:St,f:ft,eg:ct,sq:ut("bandpass",1500,5),wi:ut("highpass",900,.4),bo:ut("lowpass",620,.8),nb:Kt,mus:Lt.createGain(),step:0,next:0},vt.mus.gain.value=.16,vt.mus.connect(A),sndLoad(Lt).then(ok=>{if(ok&&vt){try{SX=raceSound(Lt,A,i.low);vt.mus.gain.value=.085;}catch(e){SX=null;console.warn("race sound",e);}}})}catch{vt=null}let ee=(A,Z,lt,Rt,St,ft)=>{if(!vt)return;let ct=ft||Lt.currentTime,Vt=Lt.createOscillator(),Kt=Lt.createGain();Vt.type=lt,Vt.frequency.value=A,Kt.gain.setValueAtTime(Rt,ct),Kt.gain.exponentialRampToValueAtTime(8e-4,ct+Z),Vt.connect(Kt).connect(St||vt.g),Vt.start(ct),Vt.stop(ct+Z+.02)},ot=(A,Z,lt,Rt,St)=>{let ft=Rt||Lt.currentTime,ct=Lt.createBufferSource(),Vt=Lt.createBiquadFilter(),Kt=Lt.createGain();ct.buffer=vt.nb,Vt.type="highpass",Vt.frequency.value=Z,Kt.gain.setValueAtTime(lt,ft),Kt.gain.exponentialRampToValueAtTime(8e-4,ft+A),ct.connect(Vt).connect(Kt).connect(St||vt.g),ct.start(ft,Math.random()),ct.stop(ft+A+.02)},wt=[45,45,57,45,41,41,53,41,48,48,60,48,43,43,55,47],L=[69,0,72,76,0,74,72,0,69,0,65,69,0,72,69,0,67,0,72,76,0,79,76,0,74,0,71,67,0,71,74,76],Wt=A=>440*2**((A-69)/12),gt=()=>{if(!vt)return;let A=60/158/2;for(vt.next<Lt.currentTime&&(vt.next=Lt.currentTime+.06);vt.next<Lt.currentTime+.25;){let Z=vt.step++,lt=vt.next,Rt=wt[(Z>>2)%16];if(ee(Wt(Z%2?Rt+12:Rt),.13,"sawtooth",.5,vt.mus,lt),Z%4===0){let ft=Lt.createOscillator(),ct=Lt.createGain();ft.frequency.setValueAtTime(150,lt),ft.frequency.exponentialRampToValueAtTime(42,lt+.12),ct.gain.setValueAtTime(1.3,lt),ct.gain.exponentialRampToValueAtTime(.001,lt+.16),ft.connect(ct).connect(vt.mus),ft.start(lt),ft.stop(lt+.18)}Z%8===4&&ot(.13,1400,.55,lt,vt.mus),Z%2&&ot(.04,7e3,.3,lt,vt.mus);let St=L[Z%32];St&&Z>=64&&ee(Wt(St),.2,"square",.26,vt.mus,lt),vt.next+=A}},Ct={l:0,r:0,u:0,d:0,dr:0},At=-9,qt=0,Ot={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ShiftLeft:"dr",ShiftRight:"dr"},R=A=>{if(B()||A.target&&/INPUT|TEXTAREA/.test(A.target.tagName))return;let Z=Ot[A.code];if(Z)Z==="u"&&!Ct.u&&(At=w.t),Ct[Z]=1;else if(/Control|Space/.test(A.code))A.repeat||(qt=1);else if(A.code==="Escape")A.repeat||i.onQuit&&i.onQuit();else return;A.preventDefault(),A.stopPropagation()},S=A=>{let Z=Ot[A.code];Z&&(Ct[Z]=0,A.stopPropagation())},b=()=>{for(let A in Ct)Ct[A]=0};addEventListener("keydown",R,!0),addEventListener("keyup",S,!0),addEventListener("blur",b);for(let[A,Z]of[[".tL","l"],[".tR","r"],[".tD","dr"],[".tS","d"],[".tB","b"]]){let lt=a(A),Rt=ft=>{ft.preventDefault(),ft.stopPropagation();try{lt.setPointerCapture(ft.pointerId)}catch{}lt.classList.add("on"),Z==="b"?qt=1:Ct[Z]=1},St=ft=>{ft.preventDefault(),lt.classList.remove("on"),Z!=="b"&&(Ct[Z]=0)};lt.addEventListener("pointerdown",Rt),lt.addEventListener("pointerup",St),lt.addEventListener("pointercancel",St),lt.addEventListener("lostpointercapture",St)}a(".quit").onclick=A=>{A.stopPropagation(),i.onQuit&&i.onQuit()};for(let A of["pointerdown","mousedown","touchstart","click","contextmenu"])r.addEventListener(A,Z=>{Z.stopPropagation(),A==="contextmenu"&&Z.preventDefault()});let w={t:-4.2,msg:"",mT:0,sub:"",sT:0,lap:0,lapT:0,laps:[],rank:I.length,endT:0,done:!1,firstT:0,shake:0},O=!1,B=()=>O,X=(A,Z,lt)=>{w.msg=A,w.mT=Z;let Rt=a(".msg");Rt.textContent=A,Rt.style.color=lt||"#ffd23d",Rt.classList.remove("pop"),Rt.offsetWidth,Rt.classList.add("pop")},J=(A,Z)=>{w.sub=A,w.sT=Z,a(".sub").textContent=A};Object.assign(u,{gauge:0,stock:0,bo:0,ib:0,ibW:0,drift:0,dT:0,st:0,boT:0,slip:0,dB:0,hD:1,pD:0,sw:0,qB:0,wl:0,ibP:!1});let it=()=>[...I].sort((A,Z)=>A.fin&&Z.fin?A.fin-Z.fin:A.fin?-1:Z.fin?1:Z.p-A.p);function Mt(A,Z){u.bo=Math.max(u.bo,A),u.bk=Z,w.shake=.5,vt&&(ot(.7,300,SX?.4:.7),SX||ee(180,.5,"sawtooth",.12))}function j(A){let Z=(Ct.r?1:0)-(Ct.l?1:0),lt=i.touch?!Ct.d:!!Ct.u,Rt=!!Ct.d;if(i.auto){let Pt=xt();Z=Pt.s,lt=!0,Rt=!1,Ct.dr=Pt.dr,Pt.b&&(qt=1);for(let Gt=0;Gt<9;Gt++)u.v>D[(u.i+4+Gt*3)%e.N]*1.18+Gt*2.2&&(Rt=!0);Rt&&!u.drift&&(lt=!1)}let St=!!u.fin;if(St){let Pt=e.at(u.p+22),Gt=ls(Math.atan2(Pt.z-u.z,Pt.x-u.x)-u.vh);Z=_e(Gt*4,-1,1),lt=u.v<28,Rt=u.v>40,Ct.dr=0,qt=0}u.st+=_e(Z-u.st,-A*(Z?6.5:9),A*(Z?6.5:9));let ft=Math.abs(u.d)>Ze+.9,ct=u.v;if(Ct.dr?(u.pD||(u.hD=0),u.hD+=A,u.dB=.35):u.dB=u.hD<.25?Math.max(0,u.dB-A):0,u.pD=Ct.dr,u.wl=Math.max(0,u.wl-A),!u.drift&&u.dB>0&&Math.abs(u.st)>.25&&ct>11&&!St&&(u.drift=Math.sign(u.st),u.dT=0,u.sw=0),u.drift){u.dT+=A;Ct.dr&&u.st*u.drift<-.6&&e.S[u.i].k*u.drift<-.004?(u.sw+=A)>.2&&(u.drift=-u.drift,u.sw=0):u.sw=0;(St||ct<8||!Ct.dr&&(u.hD<.25?u.dT>.3&&Math.sign(Z)!==u.drift:u.dT>.18))&&(u.dT>.45&&!St&&(u.ibW=.45,u.ibP=u.dT>1.3),u.drift=0,u.dB=0)}u.drift&&!St&&!u.wl&&(u.gauge+=A*(.34+.3*Math.min(1,Math.abs(u.dr)/.46))*Math.min(1,ct/30),u.gauge>=1&&(u.stock<2?(u.stock++,u.gauge-=1,ee(880,.1,"square",.12),ee(1320,.16,"square",.12,0,Lt?Lt.currentTime+.08:0),J("\uBD80\uC2A4\uD130 \uC900\uBE44!",1)):u.gauge=1)),u.ibW=Math.max(0,u.ibW-A),u.ibW>0&&!u.drift&&lt&&(i.touch||i.auto||w.t-At<.4||u.ibW<.32)&&(u.ibW=0,u.ib=u.ibP?1:.62,w.sT<=0&&J(u.ibP?"순간 부스터! 강하게":"순간 부스터!",.7),w.shake=.25,vt&&ot(.35,700,.5)),u.qB=qt?.4:Math.max(0,u.qB-A),u.qB>0&&!St&&u.stock>0&&u.bo<=.2&&(u.qB=0,u.stock--,Mt(2.9,1.3),X("\uBD80\uC2A4\uD130!",.7,"#5fe3ff")),qt=0,u.bo=Math.max(0,u.bo-A),u.ib=Math.max(0,u.ib-A);let Vt=0;for(let Pt of v){let Gt=Pt.p-u.p;Gt>4&&Gt<24&&Math.abs(Pt.d-u.d)<2&&ct>25&&(Vt=1)}u.slip=_e(u.slip+(Vt?A*1.4:-A*2),0,1);let Kt=C*(1+.07*(u.slip>.5))*(u.bo>0?u.bk||1.3:u.ib>0?1.13:1)*(ft?u.bo>0?.8:.55:1)*(u.drift?.965:1),te=lt?(u.bo>0?44:u.ib>0?34:21*u.acc)*(1-Math.min(1,ct/Kt)**2.2):-5;ct>Kt&&(te=-(ft?24:9)),Rt&&!u.drift&&(te=ct>0?-34:ct>-9?-9:0),u.brk=Rt&&ct>1,w.t<0&&(te=0),u.v=ct+te*A,!Rt&&u.v<0&&(u.v=Math.min(0,u.v+20*A));let ut=P*u.grip*(ft?.6:1)*(1+.12*(u.bo>0)),x=Math.max(6,Math.abs(u.v)),N=u.st*Math.min(1.75,ut/x)*Math.min(1,Math.abs(u.v)/7);u.drift&&(u.cp=Math.min(2.1,ut*1.28/x),N=_e(u.drift*Math.max((Math.abs(e.S[u.i].k)<.004?.12:.26)*u.cp,.95*e.S[u.i].k*u.drift*x)+u.st*u.cp*(u.st*u.drift>0?.28:.6),-1.6*u.cp,1.6*u.cp),(()=>{let q=e.S[u.i],o=Math.sin(u.vh-q.h)*Math.sign(u.d);o>0&&(N-=Math.sign(u.d)*_e((Math.abs(u.d)-6.5)/5,0,1)*_e(o*6,0,1)*1.15*u.cp)})()),u.v<0&&(N=-N);let H=e.S[u.i],q=ls(H.h-u.vh);!St&&u.v>12&&Math.abs(u.d)<Ze+1&&(N+=H.k*u.v*(u.drift?0:.34)+_e(q*.55,-.25,.25)*(1-Math.abs(u.st)*.7)),u.vh+=N*A;let F=u.drift?u.drift*(.4+.1*(u.st*u.drift)):u.st*.05;u.dw=(u.dw||0)+((F-u.dr)*58-(u.dw||0)*15)*A;u.dr+=u.dw*A,u.h=u.vh+u.dr,u.x+=Math.cos(u.vh)*u.v*A,u.z+=Math.sin(u.vh)*u.v*A;let nt=e.find(u.x,u.z,u.i),_t=nt.s-(u.p%n+n)%n;_t>n/2&&(_t-=n),_t<-n/2&&(_t+=n),u.p+=_t,u.i=nt.i,u.d=nt.d,w.wrong=_t<-.04&&u.v>6?(w.wrong||0)+A:0;let Nt=Te-1.35;if(Math.abs(u.d)>Nt){let Pt=Math.sign(u.d),Gt=-Math.sin(nt.h)*Pt,jt=Math.cos(nt.h)*Pt,Xt=Math.abs(u.d)-Nt,oe=(Math.cos(u.vh)*Gt+Math.sin(u.vh)*jt)*u.v;if(u.x-=Gt*Xt,u.z-=jt*Xt,u.d=Pt*Nt,oe>0){let pe=ls(nt.h-u.vh),me=Math.abs(pe)<Math.PI/2?nt.h:nt.h+Math.PI;if(u.vh=me-Pt*.045,u.v*=1-_e(oe/60,.02,.42),oe>5){w.shake=Math.min(1,oe/22),u.wl=.4,oe>16&&(u.drift=0,u.ibW=0,u.dB=0),vt&&ot(.22,220,.8);for(let Fe=0;Fe<10;Fe++)Dt(u.x+Gt*1,H.y+.6,u.z+jt*1,ae(-6,6)-Gt*4,ae(1,6),ae(-6,6)-jt*4,.28,0,ae(.25,.5),"#ffcf5a",1)}}}for(let Pt of m)((u.p-Pt.s)%n+n)%n<5&&Math.abs(u.d-Pt.d)<2.9&&!(u.pdT>w.t)&&(u.pdT=w.t+1,Mt(1.5,1.24),X("\uAC00\uC18D!",.6,"#ffb02e"));return ft}function xt(){let A=u.v,Z=e.at(u.p+_e(A*.42,9,34)),lt=_e(-Z.k*0,-4,4),Rt=e.at(u.p+A*.7),St=Z.x-Math.sin(Z.h)*(_e(Rt.k*260,-4.5,4.5)+lt),ft=Z.z+Math.cos(Z.h)*(_e(Rt.k*260,-4.5,4.5)+lt),ct=ls(Math.atan2(ft-u.z,St-u.x)-u.vh),Vt=Math.abs(Rt.k);return{s:Math.abs(ct)<.012?0:_e(ct*7,-1,1),dr:Vt>.0095&&A>24||u.drift&&Math.abs(e.S[u.i].k)>.006?1:0,b:u.stock>0&&Math.abs(e.at(u.p+A*1.4).k)<.004&&Vt<.004}}let Et={};function Tt(A,Z){let lt=e.N,Rt=(Math.floor(A.p/e.ds)%lt+lt)%lt,St=Math.min(A.vm,D[Rt]*(A.sk*.5+.52)*1.1),ft=A.p-u.p;St*=1-_e(ft/260,-1,1)*(ft>0?.1:.085),A.bt-=Z,A.bt<0&&Math.abs(e.at(A.p+80,Et).k)<.004&&(A.bo=2.3,A.bt=ae(12,20)),A.bo=Math.max(0,A.bo-Z),A.bo>0&&(St=Math.min(St*1.17,D[Rt]*1.12)),(A.t-=Z)<0&&(A.t=ae(1.5,4),A.lane=ae(-5,5));let ct=e.at(A.p+34,Et).k,Vt=_e(A.lane*.6+_e(ct*300,-4.6,4.6),-6.2,6.2);for(let x of I){if(x===A)continue;let N=x.p-A.p,H=x.d-A.d;N>0&&N<17&&Math.abs(H)<2.5?x.v<A.v+2&&(Vt=_e(x.d+(x.d>.5?-3.4:x.d<-.5?3.4:H>0?-3.4:3.4),-6.6,6.6),N<7.5&&Math.abs(H)<2.1&&(St=Math.min(St,x.v*.97))):Math.abs(N)<5.4&&Math.abs(H)<2.7&&(Vt=A.d-Math.sign(H||1)*2)}A.fin&&(St*=.6),A.brk=A.v>St+2,A.v+=_e(St-A.v,-32*Z,(A.bo>0?30:20*(A.acc||1))*(1-Math.min(.9,A.v/(St*1.12+1)))*Z*1.6);let Kt=A.d;A.d=_e(A.d+(_e((Vt-A.d)*1.7,-5.5,5.5)*Math.min(1,A.v/14)+(A.push||0))*Z,-Ze-.4,Ze+.4),A.push=(A.push||0)*Math.exp(-Z*4),A.p+=A.v*Z/_e(1-A.d*e.S[Rt].k,.6,1.5);let te=e.at(A.p,Et);A.i=te.i,A.x=te.x-Math.sin(te.h)*A.d,A.z=te.z+Math.cos(te.h)*A.d,A.vh=te.h+(A.v>3?Math.atan2((A.d-Kt)/Z,A.v):0);let ut=Math.abs(te.k)>.0098&&A.v>24?Math.sign(te.k)*.42:0;A.dr+=(ut-A.dr)*Math.min(1,Z*4),A.drift=Math.abs(A.dr)>.2?1:0,A.h=A.vh+A.dr,A.st=_e(te.k*60,-1,1)}function pt(){for(let A of v){let Z=A.p-u.p,lt=A.d-u.d;if(Math.abs(Z)>4.4||Math.abs(lt)>1.95)continue;let Rt=1.95-Math.abs(lt),St=4.4-Math.abs(Z),ft=e.S[u.i];if(Rt<St*.7){let ct=Math.sign(lt||1);A.d+=ct*Rt*.6,A.push=(A.push||0)+ct*3.2,u.x+=Math.sin(ft.h)*ct*Rt*.45,u.z-=Math.cos(ft.h)*ct*Rt*.45,u.vh-=ct*.012}else if(Z>0){u.x-=Math.cos(ft.h)*St*.6,u.z-=Math.sin(ft.h)*St*.6;let ct=u.v-A.v;ct>0&&(u.v-=ct*.55,A.v+=ct*.5)}else{A.p-=St*.7;let ct=A.v-u.v;ct>0&&(A.v-=ct*.7,u.v+=ct*.3)}if(!(u.hT>w.t)){u.hT=w.t+.4,w.shake=Math.max(w.shake,.35),vt&&ot(.16,260,.6);for(let ct=0;ct<6;ct++)Dt((u.x+A.x)/2,ft.y+.6,(u.z+A.z)/2,ae(-5,5),ae(1,5),ae(-5,5),.24,0,.35,"#ffe08a",1)}}}function Yt(A){if(O||w.done)return;let Z=w.t;if(w.t+=A,w.mT-=A,w.sT-=A,w.mT<=0&&w.msg&&(w.msg="",a(".msg").textContent=""),w.sT<=0&&w.sub&&(w.sub="",a(".sub").textContent=""),w.t<0){let ut=Math.ceil(-w.t);ut!==Math.ceil(-Z)&&ut<=3&&ut>0&&(X(String(ut),.9),ee(440,.25,"square",.2),d.lights.forEach((x,N)=>x.material.color.set(N<(4-ut)*2-1?16718892:2753798))),Z<-4&&!w.h1&&(w.h1=1,J(i.touch?"\u25C0 \u25B6 \uBC29\uD5A5 \xB7 \uB4DC\uB9AC\uD504\uD2B8\uB85C \uAC8C\uC774\uC9C0\uB97C \uBAA8\uC544 \uBD80\uC2A4\uD130!":"\u2191 \uC545\uC140 \xB7 \u2190 \u2192 \uBC29\uD5A5 \xB7 Shift \uB4DC\uB9AC\uD504\uD2B8 \xB7 Ctrl \uB610\uB294 Space \uBD80\uC2A4\uD130",4))}else if(Z<0){X("GO!",1,"#7dff6a"),ee(880,.7,"square",.22),d.lights.forEach(x=>x.material.color.set(3735402));let ut=-At;(i.touch||i.auto?Math.random()<.5:At>-.62&&At<=0&&Ct.u)?(Mt(1.3,1.18),J("\uCD9C\uBC1C \uBD80\uC2A4\uD130!",1.2)):w.sb=1}else w.sb&&w.t<.28&&Ct.u&&At>=0&&(w.sb=0,Mt(1.2,1.16),J("\uCD9C\uBC1C \uBD80\uC2A4\uD130!",1.2));let lt=Math.floor(u.p/n),Rt=j(A);w.t>=0?(v.forEach(ut=>Tt(ut,A)),pt()):v.forEach(ut=>{let x=e.at(ut.p,Et);ut.x=x.x-Math.sin(x.h)*ut.d,ut.z=x.z+Math.cos(x.h)*ut.d,ut.h=ut.vh=x.h,ut.i=x.i});for(let ut of v)!ut.fin&&ut.p>=n*s&&(ut.fin=w.t,w.firstT||(w.firstT=w.t));let St=Math.floor(u.p/n);if(!u.fin&&St>lt&&St>w.laps.length&&(St>0,St>=1&&(w.laps.push(w.t-w.lapT),w.lapT=w.t),St>=s?(u.fin=w.t,w.firstT||(w.firstT=w.t),w.rank=it().indexOf(u)+1,X(w.rank+"\uB4F1!",3,w.rank===1?"#ffd23d":"#fff"),w.endT=3.4,vt&&[523,659,784,1046].forEach((ut,x)=>ee(ut,.4,"square",.16,0,Lt.currentTime+x*.13)),w.rank<=3&&(w.fw=3)):St>=1&&(X(St===s-1?"\uB9C8\uC9C0\uB9C9 \uBC14\uD034!":St+1+"\uBC14\uD034",1.5),ee(660,.2,"square",.16))),w.firstT&&!u.fin){let ut=20-(w.t-w.firstT);ut<=10&&Math.ceil(ut)!==w.cd&&(w.cd=Math.ceil(ut),ut>0&&(X(String(w.cd),.8,"#ff6b6b"),ee(500,.12,"square",.14))),ut<=0&&(u.fin=1e9,w.rank=it().indexOf(u)+1,w.retire=1,X("\uC2DC\uAC04 \uB05D!",2.5,"#ff6b6b"),w.endT=2.6)}w.wrong>.7&&w.mT<=0&&X("\uBC18\uB300 \uBC29\uD5A5!",.6,"#ff6b6b"),w.endT>0&&(w.endT-=A)<=0&&(w.done=!0,i.onEnd&&i.onEnd({rank:w.rank,time:u.fin,retire:!!w.retire,laps:w.laps,list:it().map((ut,x)=>({name:ut.name,car:ut.car||"",me:!!ut.me,time:ut.fin&&ut.fin<1e8?ut.fin:ut.me?0:w.t+(n*s-ut.p)/(ut.vm*.86)}))}));let ft=e.S[u.i].y,ct=Math.cos(u.h),Vt=Math.sin(u.h),Kt=u.m.userData,te=ut=>[u.x-ct*Kt.hl*.6-Vt*ut*Kt.wid*.44,u.z-Vt*Kt.hl*.6+ct*ut*Kt.wid*.44];if(u.drift&&u.v>12)for(let ut of[-1,1]){let[x,N]=te(ut);Ht(ut>0?1:0,x,ft+.03,N),Math.random()<A*46&&Dt(x,ft+.25,N,ae(-1,1),ae(.6,1.8),ae(-1,1),ae(.8,1.3),2.6,ae(.4,.75),"#d8dcea",.34),Math.random()<A*34&&Dt(x,ft+.12,N,-ct*8+ae(-3,3),ae(1,4),-Vt*8+ae(-3,3),.17,0,.28,u.dT>1.3?"#ff9a2e":"#59d4ff",1)}else ht[0]=ht[1]=null;if(Rt&&u.v>10&&Math.random()<A*30){let[ut,x]=te(ae(-1,1));Dt(ut,ft+.2,x,ae(-1,1),ae(1,3),ae(-1,1),.8,2,.6,"#8a7a5c",.4)}for(let ut of v)ut.drift&&Math.abs(ut.p-u.p)<90&&Math.random()<A*14&&Dt(ut.x-Math.cos(ut.h)*2,e.S[ut.i].y+.3,ut.z-Math.sin(ut.h)*2,0,1,0,1,2.4,.55,"#cfd4e4",.28);if(w.fw&&Math.random()<A*3.2){let ut=e.at(u.p+70),x=ut.x+ae(-30,30),N=ut.y+ae(20,34),H=ut.z+ae(-30,30),q=["#ff5c8a","#5fe3ff","#ffd23d","#8dff7a"][Math.random()*4|0];for(let F=0;F<34;F++){let nt=ae(0,6.28),_t=ae(-1,1),Nt=Math.sqrt(1-_t*_t)*14;Dt(x,N,H,Math.cos(nt)*Nt,_t*14,Math.sin(nt)*Nt,1.1,-.5,ae(.8,1.3),q,1)}}for(let ut=0;ut<T;ut++){let x=y[ut];if(!x){tt[ut]=0;continue}if(x.t+=A,x.t>x.l){y[ut]=null,tt[ut]=0,G[ut]=0;continue}x.x+=x.vx*A,x.y+=x.vy*A,x.z+=x.vz*A,x.vy-=x.g>0?0:9*A,Y[ut*3]=x.x,Y[ut*3+1]=x.y,Y[ut*3+2]=x.z,G[ut]=Math.max(.05,x.s+x.g*x.t),tt[ut]=x.op*(1-x.t/x.l)}w.shake=Math.max(0,w.shake-A*1.8),u.fin||(w.rank=it().indexOf(u)+1)}let kt=new z,Qt=new z,k=u.h,Ut=66,et=!0,rt=0,zt=(A,Z)=>{let lt=A.m.userData,Rt=e.S[A.i||0],St=e.S[((A.i||0)+1)%e.N],ft=(St.y-Rt.y)/e.ds,ct=e.at(A.p).y;A.m.position.set(A.x,ct+(A.bo>0?.01:0),A.z),A.m.rotation.set(0,-A.h,Math.atan(ft)*Math.cos(ls(A.h-Rt.h)),"YXZ");let Vt=A.st||0;lt.body.rotation.x+=((A.drift?-Math.sign(A.dr)*.055:-Vt*.035*Math.min(1,A.v/30))-lt.body.rotation.x)*Math.min(1,Z*8);let Kt=A.brk?-.028:A.bo>0?.035:0;lt.body.rotation.z+=(Kt-lt.body.rotation.z)*Math.min(1,Z*7),A.spin-=A.v*Z/lt.wr;for(let ut of lt.wh)ut.w.rotation.z=(ut.s<0?-1:1)*A.spin,ut.fr&&(ut.st.rotation.y=-(A.drift?-Math.sign(A.dr)*.35:Vt*.42));lt.TL.emissiveIntensity=A.brk?3.2:.95;A.bg.material.opacity+=((A.brk?.55:.1)-A.bg.material.opacity)*Math.min(1,Z*14);let te=A.bo>0&&!BFX||A.ib>0&&!(A.bo>0);for(let ut of A.fl)ut.visible=te,te&&ut.scale.set(1,(A.bo>0?1.25:.7)*ae(.75,1.3),1)};function Bt(A){A=A||1/60,m.tex.offset.y-=A*1.6,I.forEach(F=>zt(F,A));let Z=u.m.position.y,lt=u.bo>0?1:u.ib>0?.45:0,Rt=Math.min(1.35,u.v/C);k+=ls(u.vh+u.dr*.42-k)*(et?1:1-Math.exp(-A*7.5)),Ut+=(64+12*Rt*Rt+lt*13-Ut)*(et?1:1-Math.exp(-A*5));let St=_.aspect<.8?1.35:1,ft=(6.5+lt*.9)*St,ct=3.35*St,Vt=Math.cos(k),Kt=Math.sin(k),te=e.find(u.x-Vt*ft,u.z-Kt*ft,u.i),ut=(()=>{let F=e.S[te.i],nt=u.x-Vt*ft-F.x,_t=u.z-Kt*ft-F.z,Nt=-nt*Math.sin(F.h)+_t*Math.cos(F.h),Pt=Nt-_e(Nt,-Te+2.2,Te-2.2);return[u.x-Vt*ft+Math.sin(F.h)*Pt,u.z-Kt*ft-Math.cos(F.h)*Pt]})();kt.set(ut[0],Math.max(Z+ct,e.hy(ut[0],ut[1])+1.1),ut[1]),et&&_.position.copy(kt),_.position.x=kt.x,_.position.z=kt.z,_.position.y+=(kt.y-_.position.y)*(et?1:1-Math.exp(-A*16));let x=w.shake*.22+lt*.03+(Rt>.9?.012:0);if(_.position.x+=ae(-x,x),_.position.y+=ae(-x,x),Qt.set(u.x+Vt*9,Z+1,u.z+Kt*9),_.lookAt(Qt),_.rotateZ(-u.dr*.05),_.fov=Ut,_.updateProjectionMatrix(),et=!1,w.intro!==0&&w.t<-3){let F=_e((-3-w.t)/1.2,0,1),nt=u.h+Math.PI+F*(u.ph&&!u.ph.userData.full?.5:2.4);_.position.set(u.x+Math.cos(nt)*(6.1+F*5),Z+2.4+F*2.2,u.z+Math.sin(nt)*(6.1+F*5)),_.lookAt(u.x,Z+.8,u.z)}h.position.set(u.x-18,Z+42,u.z-14),h.target.position.set(u.x,Z,u.z),d.sky.position.set(u.x,_.position.y-2,u.z),d.bill&&(d.bill.rotation.y=Math.atan2(_.position.x-d.bill.position.x,_.position.z-d.bill.position.z)),I.forEach(F=>{F.ph&&photoUp(F,_,A,F.m.position.y,F.m.userData.hl)}),BFX&&BFX.up(I,_,A),K.uniforms.h.value=o.domElement.height*.9;for(let F of["position","color","sz","op"])U.attributes[F].needsUpdate=!0;M?M.render():o.render(c,_);let N=a(".fx"),H=N.getContext("2d");H.clearRect(0,0,N.width,N.height);let q=_e((Rt-.82)*1.6,0,.5)+lt*.6;if(q>.05&&w.t>0){H.strokeStyle="#fff";let F=N.width,nt=N.height,_t=Math.hypot(F,nt)/2;for(let Nt=0;Nt<34*q+6;Nt++){let Pt=ae(0,6.28),Gt=_t*ae(.62,.8),jt=Gt+_t*ae(.08,.3);H.globalAlpha=ae(.08,.38)*q,H.lineWidth=ae(1,3.4),H.beginPath(),H.moveTo(F/2+Math.cos(Pt)*Gt,nt/2+Math.sin(Pt)*Gt),H.lineTo(F/2+Math.cos(Pt)*jt,nt/2+Math.sin(Pt)*jt),H.stroke()}H.globalAlpha=1}(rt-=A)<=0&&(rt=.066,Ie()),ce()}let ie=(()=>{let A=e.S.map(Vt=>Vt.x),Z=e.S.map(Vt=>Vt.z),lt=Math.min(...A),Rt=Math.max(...A),St=Math.min(...Z),ft=Math.max(...Z),ct=Math.min(340/(Rt-lt),220/(ft-St));return Vt=>[190+(Vt.x-(lt+Rt)/2)*ct,130+(Vt.z-(St+ft)/2)*ct]})(),ye=A=>Math.floor(A/60)+":"+String((A%60).toFixed(2)).padStart(5,"0");function Ie(){let A=it(),Z=w.rank;d.board(A,_e(Math.floor(u.p/n)+1,1,s)+"/"+s);a(".pos").innerHTML="<b>"+Z+"</b>/"+I.length;let lt=_e(Math.floor(u.p/n)+1,1,s);a(".top").innerHTML="<b>"+ye(_e(u.fin&&u.fin<1e8?u.fin:w.t,0,5999))+"</b>"+lt+" / "+s+" \uBC14\uD034";let Rt=A.indexOf(u),St=_e(Rt-2,0,A.length-5);a(".rk").innerHTML=A.slice(St,St+5).map((nt,_t)=>'<div class="'+(nt.me?"me":"")+'" style="--c:'+nt.color+'"><i>'+(St+_t+1)+"</i>"+nt.name+"</div>").join(""),a(".bs u").style.width=Math.round(u.gauge*100)+"%",a(".bs .g").classList.toggle("f",u.gauge>.66),a(".bs").classList.toggle("d",!!u.drift),a(".bs").classList.toggle("b",u.bo>0),a(".bs .t").style.width=Math.round(_e(u.bo/2.9,0,1)*100)+"%",r.querySelectorAll(".sl i").forEach((nt,_t)=>nt.classList.toggle("on",u.stock>_t)),i.touch&&(a(".tB").textContent="\uBD80\uC2A4\uD130 "+u.stock,a(".tB").classList.toggle("rdy",u.stock>0),a(".tD").classList.toggle("act",!!u.drift));let ft=a(".map").getContext("2d");ft.clearRect(0,0,380,260),ft.lineJoin="round";for(let[nt,_t]of[[20,"rgba(6,9,22,.75)"],[11,"#fff"]]){ft.lineWidth=nt,ft.strokeStyle=_t,ft.beginPath();for(let Nt=0;Nt<e.N;Nt+=4){let[Pt,Gt]=ie(e.S[Nt]);Nt?ft.lineTo(Pt,Gt):ft.moveTo(Pt,Gt)}ft.closePath(),ft.stroke()}{let[nt,_t]=ie(e.S[0]);ft.fillStyle="#111",ft.fillRect(nt-3,_t-9,6,18)}for(let nt of[...v,u]){let[_t,Nt]=ie(nt);ft.beginPath(),ft.arc(_t,Nt,nt.me?12:8,0,7),ft.fillStyle=nt.me?"#ffd23d":nt.color,ft.fill(),ft.lineWidth=3,ft.strokeStyle="#0a0d1a",ft.stroke()}let ct=a(".sp").getContext("2d"),Vt=Math.abs(u.v)*3.6,Kt=Math.ceil(u.top*1.35/40)*40;ct.clearRect(0,0,460,340);let te=Math.PI*.8,ut=Math.PI*2.08,x=250,N=190,H=nt=>te+(ut-te)*_e(nt/Kt,0,1);ct.lineCap="round",ct.lineWidth=30,ct.strokeStyle="rgba(6,9,22,.72)",ct.beginPath(),ct.arc(x,N,140,te,ut),ct.stroke();let q=ct.createLinearGradient(100,0,400,0);q.addColorStop(0,"#29b6ff"),q.addColorStop(.6,"#ffe14a"),q.addColorStop(1,"#ff3d3d"),ct.lineWidth=18,ct.strokeStyle=u.bo>0?"#5fe3ff":q,ct.beginPath(),ct.arc(x,N,140,te,H(Math.max(2,Vt))),ct.stroke(),ct.textAlign="center",ct.lineJoin="round",ct.strokeStyle="#10131f",ct.fillStyle="#fff",ct.font='italic 900 96px "Galmuri11",sans-serif',ct.lineWidth=14;let F=String(Math.round(Vt));ct.strokeText(F,x,N+32),ct.fillText(F,x,N+32),ct.font='bold 26px "Galmuri11",sans-serif',ct.lineWidth=8,ct.strokeText("km/h",x,N+72),ct.fillText("km/h",x,N+72)}function ce(){if(!vt)return;let A=!O&&!w.done&&(!i.sound||i.sound()),Z=Lt.currentTime;if(vt.g.gain.setTargetAtTime(A?.5:0,Z,.05),!A)return;if(SX){const dt=Math.min(.1,Math.max(.001,Z-SXt)),L=e.L,pm=((u.p%L)+L)%L/L,nr=[];SXt=Z;u.vc=u.vc||carVoice(u.ph0||u.car);for(const a of v){let dp=a.p-u.p;const dd=a.d-u.d,D=Math.hypot(dp,dd);if(D>48||w.t<0)continue;a.vc=a.vc||carVoice(a.ph0||a.car);nr.push({id:a,vc:a.vc,d:D,r:Math.abs(a.v)/C,bo:a.bo>0,pan:dd/Math.max(3.5,D)*1.1,cl:(u.v-a.v)*(dp>0?1:-1)});}nr.sort((a,b)=>a.d-b.d);SX.up({vc:u.vc,r:Math.abs(u.v)/C,cd:w.t<0,gas:i.touch&&w.t>=0?!Ct.d:!!Ct.u,drift:!!u.drift,sl:u.dr,bo:u.bo>0,ib:u.ib>0,near:nr.slice(0,3),tun:pm>t.tun[0]-.002&&pm<t.tun[1]+.001},Z,dt);for(const g of[vt.eg,vt.sq.a])g.gain.setTargetAtTime(0,Z,.05);const lt=Math.abs(u.v)/C;vt.wi.a.gain.setTargetAtTime(.035*lt*lt,Z,.1);vt.bo.a.gain.setTargetAtTime(u.bo>0?.22:0,Z,.08);w.t>-3.2&&gt();return;}let lt=Math.abs(u.v)/C,Rt=Math.min(5,Math.floor(lt*5.6)),St=lt*5.6-Rt,ft=(w.t<0?Ct.u?.6+.1*Math.random():.18:.34+St*.6)+(u.bo>0?.15:0),ct=48+ft*118;vt.e1.frequency.setTargetAtTime(ct,Z,.04),vt.e2.frequency.setTargetAtTime(ct*.5,Z,.04),vt.f.frequency.setTargetAtTime(420+ft*1500,Z,.05),vt.eg.gain.setTargetAtTime(.11+.05*ft,Z,.05),vt.sq.a.gain.setTargetAtTime(u.drift?.13:0,Z,.05),vt.sq.b.frequency.setTargetAtTime(1300+Math.sin(w.t*21)*120,Z,.03),vt.wi.a.gain.setTargetAtTime(.05*lt*lt,Z,.1),vt.bo.a.gain.setTargetAtTime(u.bo>0?.5:0,Z,.08),w.t>-3.2&&gt()}function je(){if(removeEventListener("resize",p),removeEventListener("keydown",R,!0),removeEventListener("keyup",S,!0),removeEventListener("blur",b),vt)try{vt.g.gain.value=0,SX&&SX.stop(),SX=null,vt.e1.stop(),vt.e2.stop();for(let A of["sq","wi","bo"])vt[A].s.stop();vt.g.disconnect()}catch{}c.traverse(A=>{A.geometry&&A.geometry.dispose();let Z=A.material;Z&&(Array.isArray(Z)?Z:[Z]).forEach(lt=>{for(let Rt of["map","emissiveMap"])lt[Rt]&&lt[Rt].dispose();lt.dispose()})}),I.forEach(F=>F.ph&&F.ph.userData.dispose()),M&&M.dispose(),o.dispose(),o.forceContextLoss(),r.remove()}let Je=0,Si=0,ri=R3q;{/* 처음 보이는 순간 멈칫하지 않게, 시작 전에 모든 그림과 재질을 한 번 그려 둔다 */const F=[],V=[];c.traverse(q=>{if(!q.isMesh&&!q.isPoints)return;if(q.frustumCulled){q.frustumCulled=!1;F.push(q)}if(!q.visible&&q.material.map===FT){q.visible=!0;V.push(q)}});try{M?M.render():o.render(c,_)}catch{}F.forEach(q=>q.frustumCulled=!0);V.forEach(q=>q.visible=!1);}return{scene:c,step:Yt,render:Bt,destroy:je,quality:A=>{if(Je+=A,Si++,Je>=2){let Z=Si/Je;Je=Si=0,Z<44&&w.t>0&&ri<3&&(ri++,ri===1?l=Math.min(l,1):ri===2&&!i.low?(M=null,o.shadowMap.enabled=!1,h.castShadow=!1,c.traverse(lt=>{let Rt=lt.material;Rt&&(Array.isArray(Rt)?Rt:[Rt]).forEach(St=>St.needsUpdate=!0)})):l=.75,globalThis.R3Q=ri,p())}},pause:A=>{O=A,A&&b(),ce()},R:w,me:u,ai:v,K:Ct,Tk:e,cam:_,info:o.info,el:r,pitInfo:c.userData.pit}}const thumb=n=>RC[n]?RC[n][0]:"";export{thumb,repaint,Zg as MAPS,U0 as start,preload,hasCar};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
