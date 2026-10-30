const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/transformers-CPyNVnjY.js","assets/index-VshC62E5.js","assets/index-VPbx6NSj.css"])))=>i.map(i=>d[i]);
import{j as e,o as Fa,_ as Cs,f as As,a as Ms,u as Is,r as f,W as Rs,X as Es,Q as jt,p as Fs,Y as Ps,$ as Ds,L as Ls,C as ta,d as Ws,w as Bs}from"./index-VshC62E5.js";import{u as zs,g as lr,a as ur,b as ea,r as _s,D as $s,P as Os,c as Hs}from"./DictationModeGuide-k_CAAedA.js";import{e as Us,h as Gs}from"./dictationVideoLibrary-F7sPhaiX.js";const $t={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19},_e={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90},kr={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12,thirteenth:13,fourteenth:14,fifteenth:15,sixteenth:16,seventeenth:17,eighteenth:18,nineteenth:19,twentieth:20,thirtieth:30,fortieth:40,fiftieth:50,sixtieth:60,seventieth:70,eightieth:80,ninetieth:90,hundredth:100,thousandth:1e3},$e={hundred:100,thousand:1e3,million:1e6},na=new Set(["i","you","he","she","it","we","they","that","there","here","what","where","who","how","when","why"]),Pa=new Set(["he","she","it","that","there","here","what","where","who","how","when","why"]),ra={wanna:["want","to"],gonna:["going","to"],gotta:["got","to"],gimme:["give","me"],lemme:["let","me"],cannot:["can","not"],cant:["can","not"],wont:["will","not"],dont:["do","not"],doesnt:["does","not"],didnt:["did","not"],isnt:["is","not"],arent:["are","not"],wasnt:["was","not"],werent:["were","not"],havent:["have","not"],hasnt:["has","not"],hadnt:["had","not"],wouldnt:["would","not"],shouldnt:["should","not"],couldnt:["could","not"],mustnt:["must","not"],neednt:["need","not"],lets:["let","us"]},ia={"can't":["can","not"],"won't":["will","not"],"shan't":["shall","not"],"ain't":["is","not"]},Ks={"'ve":"have","'ll":"will","'re":"are","'m":"am"},Da="s*",La="d*";function vr(t){return String(t||"").toLowerCase().replace(/[‘’ʼ`]/g,"'").replace(/(\d),(?=\d)/g,"$1").replace(/[^\p{L}\p{N}']/gu,"").replace(/^'+|'+$/g,"")}function Ys(t){return String(t||"").replace(/[‘’ʼ`]/g,"'").split(/[\s\-‐-―\/]+/u).flatMap(r=>{const i=vr(r);if(!i)return[];const a=i.match(/^(\d+)(st|nd|rd|th|am|pm|[a-z]+)$/);return a?/^(st|nd|rd|th)$/.test(a[2])?[a[1]]:[a[1],a[2]]:[i]})}function Vs(t){if(ia[t])return ia[t];if(ra[t])return ra[t];if(t.endsWith("n't")&&t.length>3)return[t.slice(0,-3),"not"];for(const[r,i]of Object.entries(Ks))if(t.endsWith(r)&&t.length>r.length)return[t.slice(0,-r.length),i];return t.endsWith("'d")&&t.length>2?[t.slice(0,-2),La]:t.endsWith("'s")&&Pa.has(t.slice(0,-2))?[t.slice(0,-2),Da]:t==="let's"?["let","us"]:[t]}function aa(t){let r=0,i=0,a=0,s=!1,c=!1;for(let l=0;l<t.length;l+=1){const p=t[l];if(p==="and"&&c&&l+1<t.length&&(t[l+1]in $t||t[l+1]in _e)){a+=1;continue}if(p in $t)i+=$t[p];else if(p in _e)i+=_e[p];else if(p in kr){i+=kr[p],s=!0,c=!0,a+=1;break}else if(p in $e){if(!c&&i===0)break;$e[p]===100?i=(i||1)*100:(r+=(i||1)*$e[p],i=0)}else break;c=!0,a+=1}return c?{value:r+i,used:a,ordinal:s}:null}function Xs(t){return t in $t||t in _e||t in kr||t in $e}function qs(t,r){const i=t[r];if(i in $t&&$t[i]>=13||i==="twenty"){const s=aa(t.slice(r+1));if(s&&!s.ordinal&&s.value>=10&&s.value<=99&&s.used>=1&&!t.slice(r+1,r+1+s.used).some(c=>c in $e))return{text:`${i in $t?$t[i]:_e[i]}${String(s.value).padStart(2,"0")}`,used:1+s.used}}const a=aa(t.slice(r));return a?{text:String(a.value),used:a.used}:null}function Oe(t){const r=[];for(const s of t)for(const c of Ys(s))r.push(...Vs(c));const i=[];for(let s=0;s<r.length;){if(Xs(r[s])){const c=qs(r,s);if(c){i.push(c.text),s+=c.used;continue}}i.push(r[s]),s+=1}const a=[];for(let s=0;s<i.length;s+=1){const c=i[s],l=a[a.length-1];if(/^\d+$/.test(l||"")&&(c==="p"||c==="a")&&i[s+1]==="m"){a.push(`${c}m`),s+=1;continue}if(na.has(l||"")&&(c==="is"||c==="has")&&Pa.has(l)){a.push(Da);continue}if(na.has(l||"")&&(c==="would"||c==="had")){a.push(La);continue}a.push(c)}return a}const pr=4;function oa(t){return String(t||"").trim().split(/\s+/).filter(Boolean)}function Sr(t,r){return t.length!==r.length||!t.length?!1:t.every((i,a)=>i===r[a])}function Zs(t,r){return Sr(Oe([t]),Oe([r]))}function te(t,r){const i=String(t||""),a=oa(i),s=oa(r);if(!a.length||!s.length)return i;if(a.length===s.length&&a.every((j,N)=>j===s[N]))return a.join(" ");const c=a.map(j=>Oe([j])),l=s.map(j=>Oe([j])),p=j=>j.map((N,R)=>{const D=[];for(let F=1;F<=pr&&R+F<=j.length;F+=1)D[F]=Oe(j.slice(R,R+F));return D}),b=p(s),w=p(a),S=s.length+1,M=a.length+1,I=Array.from({length:S},()=>Array(M).fill(1/0)),E=Array.from({length:S},()=>Array(M).fill(null));I[0][0]=0;const _=(j,N,R,D,F)=>{D<I[R.i][R.j]&&(I[R.i][R.j]=D,E[R.i][R.j]=F)};for(let j=0;j<S;j+=1)for(let N=0;N<M;N+=1){const R=I[j][N];if(R!==1/0){if(j<s.length&&N<a.length){const D=Sr(l[j],c[N]);_(j,N,{i:j+1,j:N+1},R+(D?0:1),{i:j,j:N,kind:D?"same":"sub",a:1,b:1})}j<s.length&&_(j,N,{i:j+1,j:N},R+1,{i:j,j:N,kind:"skip",a:1,b:0}),N<a.length&&_(j,N,{i:j,j:N+1},R+1,{i:j,j:N,kind:"extra",a:0,b:1});for(let D=1;D<=pr&&j+D<=s.length;D+=1)for(let F=1;F<=pr&&N+F<=a.length;F+=1)D===1&&F===1||Sr(b[j][D],w[N][F])&&_(j,N,{i:j+D,j:N+F},R+.01,{i:j,j:N,kind:"group",a:D,b:F})}}const $=[];let rt=s.length,Y=a.length;for(;rt>0||Y>0;){const j=E[rt][Y];if(!j)return i;if(j.kind==="group")$.push(s.slice(j.i,j.i+j.a).join(" "));else if(j.kind==="same"){const N=a[j.j];$.push(vr(N)===vr(s[j.i])?N:s[j.i])}else(j.kind==="sub"||j.kind==="extra")&&$.push(a[j.j]);rt=j.i,Y=j.j}return $.reverse().join(" ")}const Js=500,Qs=1e3,tc=.05;function jr(t){const r=Number(t);return Number.isFinite(r)?Math.max(0,r):0}function hr({studyMode:t,line:r,isYoutubeLesson:i}){if(t!=="single"||!r)return!1;if(r.audioUrl)return!0;if(!i)return!1;const a=Number(r.startTime),s=Number(r.endTime);return Number.isFinite(a)&&Number.isFinite(s)&&s>a}function ec({currentTime:t,duration:r}){return{currentTime:jr(t),duration:jr(r)}}function nc({currentTime:t,line:r}){const i=Number(r==null?void 0:r.startTime),a=Number(r==null?void 0:r.endTime),s=jr(t);if(!Number.isFinite(i)||!Number.isFinite(a)||a<=i)return{currentTime:s,duration:0,reachedEnd:!1,absoluteStartTime:null,absoluteEndTime:null};const c=Math.max(0,i),l=Math.max(c,a),p=l-c;return{currentTime:Math.max(0,Math.min(s-c,p)),duration:p,reachedEnd:s>=l-tc,absoluteStartTime:c,absoluteEndTime:l}}const sa={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9},ca={ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19},da={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90},Nr={hundred:100,thousand:1e3,million:1e6,billion:1e9},la={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12,thirteenth:13,fourteenth:14,fifteenth:15,sixteenth:16,seventeenth:17,eighteenth:18,nineteenth:19,twentieth:20,thirtieth:30,fortieth:40,fiftieth:50,sixtieth:60,seventieth:70,eightieth:80,ninetieth:90,hundredth:100,thousandth:1e3},rc=/^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(one|two|three|four|five|six|seven|eight|nine|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)$/,ic=/^\d+$/,ac={"£":"pounds",$:"dollars","€":"euros"},ua={pound:"pounds",dollar:"dollars",euro:"euros"},oc=/^(\d+)(st|nd|rd|th)$/,pa={tens:10,twenties:20,thirties:30,forties:40,fifties:50,sixties:60,seventies:70,eighties:80,nineties:90},sc=/^(\d+)s$/;function ha(t){const r=t%100;if(r>=11&&r<=13)return"th";const i=t%10;return i===1?"st":i===2?"nd":i===3?"rd":"th"}function He(t){return t.replace(/^0+(?=\d)/,"")}function ga(t){if(Object.prototype.hasOwnProperty.call(sa,t))return{kind:"unit",value:sa[t]};if(Object.prototype.hasOwnProperty.call(ca,t))return{kind:"teen",value:ca[t]};if(Object.prototype.hasOwnProperty.call(da,t))return{kind:"tens",value:da[t]};if(Object.prototype.hasOwnProperty.call(Nr,t))return{kind:"scale",value:Nr[t]};if(Object.prototype.hasOwnProperty.call(pa,t))return{kind:"ordinal",base:"tens",value:pa[t],suffix:"s"};if(Object.prototype.hasOwnProperty.call(la,t)){const a=la[t];let s="unit";return a>=100?s="scale":a>=20?s="tens":a>=10&&(s="teen"),{kind:"ordinal",base:s,value:a}}if(ic.test(t))return{kind:"digit",value:t};const r=t.match(oc);if(r)return{kind:"digitOrdinal",value:Number(He(r[1])),suffix:""};const i=t.match(sc);return i?{kind:"digitOrdinal",value:Number(He(i[1])),suffix:"s"}:null}function cc(t,r){return t===null?!0:r==="unit"?t==="tens"||t==="scale":r==="teen"||r==="tens"?t==="scale":r==="scale"}function dc(t){const r=[];let i="",a=0,s=0,c=null,l=null,p=!1;const b=()=>{if(!p)return;const S=l!==null&&a===0&&s===0?l:String(a+s);i+=S,a=0,s=0,c=null,l=null,p=!1},w=()=>{i&&r.push(He(i)),i=""};for(const S of t){if(S.kind==="digitOrdinal"){b(),w(),r.push(`${S.value}${S.suffix||ha(S.value)}`);continue}if(S.kind==="digit"){b(),l=S.value,s=0,c="digit",p=!0;continue}const M=S.kind==="ordinal"?S.base:S.kind;if(c==="digit"?M==="scale"?(s=Number(He(l)),l=null):b():cc(c,M)||b(),M==="scale"?S.value===100?s=(s||1)*100:(a+=(s||1)*S.value,s=0):s+=S.value,c=M,p=!0,S.kind==="ordinal"){const I=a+s;a=0,s=0,c=null,p=!1,S.suffix?(r.push(`${He(i+I)}${S.suffix}`),i=""):(w(),r.push(`${I}${ha(I)}`))}}return b(),w(),r}function lc(t){const r=[];for(const s of t){const c=s.match(rc);c?r.push(c[1],c[2]):r.push(s)}const i=[];let a=0;for(;a<r.length;){const s=[];let c=a;for(;c<r.length;){const l=r[c],p=r[c+1];if(l==="a"&&p&&Nr[p]&&!s.length){s.push({kind:"unit",value:1}),c+=1;continue}if(l==="and"&&s.some(w=>w.kind==="scale")&&p){const w=ga(p);if(w&&w.kind!=="digit"&&w.kind!=="digitOrdinal"){c+=1;continue}}const b=ga(l);if(!b)break;s.push(b),c+=1}if(s.length){const l=dc(s);r[c]==="oclock"&&/^\d{1,2}$/.test(l[l.length-1])&&(l[l.length-1]+="00",c+=1),i.push(...l),a=c}else ua[r[a]]?(i.push(ua[r[a]]),a+=1):(i.push(r[a]),a+=1)}return i}function jn(t){const r=String(t||"").toLowerCase().replace(/%/g," percent ").replace(/([£$€])\s*(\d[\d,.]*)/g,(i,a,s)=>`${s} ${ac[a]}`).replace(/[-\u2010-\u2015/]/g," ").replace(/[^\p{L}\p{N}\s]/gu,"").replace(/\s+/g," ").trim().split(" ").filter(Boolean);return lc(r).join(" ")}function fa(t){return jn(t).replace(/\s+/g,"")}function uc(t,r){const i=jn(t),a=jn(r);if(!a)return{percent:0,exactMatch:!1};const s=i?i.split(" "):[],c=a.split(" ");let l=0;return c.forEach((p,b)=>{s[b]===p&&(l+=1)}),{percent:Math.round(l/c.length*100),exactMatch:i===a}}const Tr={easy:{id:"easy",label:"Dễ",revealRatio:0,hintPrefixLength:2,hideAnswerInput:!1,bilingual:!1},medium:{id:"medium",label:"Vừa",revealRatio:0,hintPrefixLength:1,hideAnswerInput:!1,bilingual:!1},hard:{id:"hard",label:"Khó",revealRatio:0,hintPrefixLength:0,hideAnswerInput:!1,bilingual:!1},bilingual:{id:"bilingual",label:"Song ngữ",revealRatio:1,hintPrefixLength:0,hideAnswerInput:!0,bilingual:!0}},pc="hard",hc=[2,1],ma="•",gc=[.7,.3];function me(t){return Tr[t]||Tr.easy}function fc(t){var r;return((r=Tr[t==null?void 0:t.practiceMode])==null?void 0:r.id)||pc}function Wa(t,r){return mc(t,r,Ke)}function xa(t,r,i){const a=Ot(t),s=a.filter(p=>p.hasWord).length;if(!s||r<=0)return"";const c=Fr(s,r);let l=0;return a.map(p=>{if(!p.hasWord)return p.value;const b=c.has(l);return l+=1,b?p.value:i(p)}).join("")}function mc(t,r,i){const a=me(r);if(a.hideAnswerInput)return"";const s=Ot(t),c=s.filter(b=>b.hasWord).length;if(!c||a.revealRatio<=0)return"";const l=Fr(c,a.revealRatio);let p=0;return s.map(b=>{if(!b.hasWord)return b.value;const w=l.has(p);return p+=1,w?b.value:i(b)}).join("")}function xc(t,r){const i=String(r||"").trim();if(!i)return!1;const a=String(t||"").trim();return hc.some(c=>{const l=jc(t,c).trim();return l!==a&&l===i})?!0:gc.some(c=>xa(t,c,Ke).trim()===i||xa(t,c,l=>Pr(l.value,"____")).trim()===i)}function Ba(t,r){const i=Ot(t).filter(s=>s.hasWord).length,a=String(r||"").trim().match(/[^,\s]+/gu)||[];return Array.from({length:i},(s,c)=>{const l=a[c]||"";return Dr(l)?"":l})}function Cr(t){return Ot(t).filter(r=>r.hasWord).map(r=>r.value)}function za(t,r){const i=Cr(t),a=Cr(te(r,t));let s=0;for(;s<i.length&&s<a.length&&!(!xe(i[s])||!$a(i[s],a[s]));)s+=1;return s}function bc(t,r={}){const i=Cr(t),a=za(t,r.answer),s=Math.max(a,Math.min(Math.max(0,Math.floor(Number(r.revealCount)||0)),i.length));return i.map((c,l)=>({value:c,masked:Ke(c),matched:l<a,revealed:l>=a&&l<s}))}function yc(t,r,i={}){const a=me(r),s=Ot(t),c=s.filter(M=>M.hasWord).length,l=Array.isArray(i.answerSlots)?i.answerSlots:Ba(t,i.answer),p=_a(c,a),b=i.revealedWordMap||{},w=!!i.revealAll;let S=0;return s.map(M=>{if(!M.hasWord)return{type:"separator",value:M.value};const I=S;S+=1;const E=Dr(l[I])?"":String(l[I]||""),_=M.value,$=xe(E),rt=xe(_),Y=$.length>0&&($a(_,E)||Zs(_,E)),j=w||a.bilingual||p.has(I)||Y,N=!j&&$.length>0,R=N&&rt.startsWith($),D=N&&!R,F=a.hintPrefixLength>0?Ar(M.value,a.hintPrefixLength):Ke(M),Q=w||a.bilingual||!!b[I]||Y,Tt=R?Array.from($).length:0,dt=Math.max(a.hintPrefixLength,Tt),lt=dt>0?Ar(M.value,dt,ma):Pr(M.value,ma.repeat(Math.max(1,Array.from(rt).length))),it=!Q&&Tt>a.hintPrefixLength,ut=w||a.bilingual||p.has(I);return{type:"word",wordIndex:I,value:_,inputValue:ut?_:E,placeholder:F,display:j?_:F,hintDisplay:Q?_:lt,hintRevealed:Q,hintProgress:it,revealed:j,matched:Y,hasProgress:N,isCorrectProgress:R,isWrongProgress:D}})}function wc(t,r,i,a={}){const s=me(r),c=Ot(t),l=c.filter(S=>S.hasWord).length,p=_a(l,s);a.revealedWordMap;const b=!!a.revealAll;let w=0;return c.map(S=>{if(!S.hasWord)return S.value;const M=w;w+=1;const I=Dr(i==null?void 0:i[M])?"":String((i==null?void 0:i[M])||"").trim();return b||s.bilingual||p.has(M)?S.value:I||Ke(S)}).join("")}function kc(t,r,i={}){const a=me(r);return i.solved||a.bilingual?String(t||"").trim():a.hintPrefixLength>0?Sc(t,a.hintPrefixLength):a.revealRatio<=0?vc(t):Wa(t,r)}function vc(t){return Array.from(String(t||"").trim()).map(r=>/[\p{L}\p{N}]/u.test(r)?"*":r).join("")}function Ot(t){const r=String(t||"").trim();return r?(r.match(/,+|\s+|[^,\s]+/gu)||[]).map(a=>({value:a,hasWord:/[\p{L}\p{N}]/u.test(a)})):[]}function Fr(t,r){const i=Math.max(0,Math.min(Number(r)||0,1));if(i>=1)return new Set(Array.from({length:t},(c,l)=>l));const a=i>=.5?Math.ceil(t*i):Math.round(t*i);if(a<=0)return new Set;if(i>=.5){const c=Math.max(0,t-a),l=new Set;for(let p=0;p<c;p+=1)l.add(Math.max(0,Math.min(t-1,Math.round((p+1)*t/(c+1))-1)));return new Set(Array.from({length:t},(p,b)=>b).filter(p=>!l.has(p)))}const s=new Set;for(let c=0;c<a;c+=1)s.add(Math.max(0,Math.min(t-1,Math.floor((c+.5)*t/a))));return s}function _a(t,r){return r.hideAnswerInput||r.hintPrefixLength>0||r.revealRatio<=0?new Set:Fr(t,r.revealRatio)}function Sc(t,r){return Ot(t).map(i=>i.hasWord?Ar(i.value,r):i.value).join("")}function jc(t,r){return Ot(t).map(i=>i.hasWord?Nc(i.value,r):i.value).join("")}function Pr(t,r){return Tc(t,r)}function Ke(t){const r=typeof t=="string"?t:t==null?void 0:t.value,i=Math.max(1,Array.from(xe(r)).length);return Pr(r,"*".repeat(i))}function Nc(t,r){return Array.from(String(t||"")).filter(a=>/[\p{L}\p{N}]/u.test(a)).slice(0,Math.max(0,Number(r)||0)).join("")}function Ar(t,r,i="*"){let a=0;return Array.from(String(t||"")).map(s=>/[\p{L}\p{N}]/u.test(s)?(a+=1,a<=r?s:i):s).join("")}function Tc(t,r){const i=Array.from(t),a=i.findIndex(b=>/[\p{L}\p{N}]/u.test(b));if(a<0)return t;let s=a;for(let b=i.length-1;b>=a;b-=1)if(/[\p{L}\p{N}]/u.test(i[b])){s=b;break}const c=i.slice(0,a).join(""),l=i.slice(s+1).join("");let p=String(r||"");return c&&p.startsWith(c)&&(p=p.slice(c.length)),l&&p.endsWith(l)&&(p=p.slice(0,-l.length)),`${c}${p}${l}`}function Dr(t){return!/[\p{L}\p{N}]/u.test(String(t||""))}function $a(t,r){const i=xe(r);return i?i===xe(t)||fa(r)===fa(t):!1}function xe(t){return String(t||"").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"")}function Cc(t,r){if(!t||!r)return 0;const i=Math.max(0,Number(t.clientHeight)||0),a=Math.max(i,Number(t.scrollHeight)||0),s=Math.max(0,Number(t.scrollTop)||0),l=typeof t.getBoundingClientRect=="function"&&typeof r.getBoundingClientRect=="function"?s+r.getBoundingClientRect().top-t.getBoundingClientRect().top:Number(r.offsetTop)||0,p=Math.max(0,a-i);return Math.max(0,Math.min(Math.max(0,l),p))}function Ac(t,r,i={}){if(!t||!r||typeof t.scrollTo!="function"||(Number(t.scrollHeight)||0)<=(Number(t.clientHeight)||0))return;const a=i.leadingItem||r;t.scrollTo({top:Cc(t,a),behavior:i.behavior||"smooth"})}function Mc(t){return String(t||"").replace(/[’‘`]/g,"'").replace(/[^A-Za-z' -]/g," ").replace(/\s+/g," ").trim().slice(0,60)}function Ic({fetchAudio:t,createObjectUrl:r=c=>URL.createObjectURL(c),createAudio:i=c=>new Audio(c),speechSynthesis:a=typeof window<"u"?window.speechSynthesis:null,createUtterance:s=c=>new SpeechSynthesisUtterance(c)}={}){const c=new Map;if(a&&typeof a.getVoices=="function")try{a.getVoices()}catch{}function l(b){if(!a||typeof a.getVoices!="function")return!1;const w=String(b||"en").slice(0,2).toLowerCase();return a.getVoices().some(S=>String((S==null?void 0:S.lang)||"").toLowerCase().startsWith(w))}async function p(b,w){if(!a)return!1;try{a.cancel();const S=s(b);return S.lang=w,S.rate=.85,a.speak(S),!0}catch{return!1}}return{async play(b,w="en-US"){const S=Mc(b);if(!S)return"none";if(l(w)&&await p(S,w))return"browser";const M=`${w}|${S.toLowerCase()}`;try{let I=c.get(M);if(!I){const _=await t(S,w);if(!_||!_.size)throw new Error("empty audio");I=r(_),c.set(M,I)}return await i(I).play(),"azure"}catch{return await p(S,w)?"browser":"none"}}}}function Rc(t,r){if(!Array.isArray(t)||t.length===0)return-1;const i=Math.max(0,Number(r)||0);let a=0,s=-1/0;return t.forEach((c,l)=>{const p=Number(c==null?void 0:c.startTime);Number.isFinite(p)&&p<=i&&p>=s&&(a=l,s=p)}),a}function Ec({words:t=[],showIpa:r=!0,translation:i="",showTranslation:a=!0}){return e.jsxs("div",{className:"sh-sentence-block",children:[e.jsx("p",{className:"sh-sentence",lang:"en",children:t.map((s,c)=>e.jsxs("span",{className:"sh-word",children:[e.jsx("span",{className:"sh-word-text",children:s.text}),r&&s.ipa&&e.jsx("span",{className:"sh-word-ipa","data-known":s.known?"true":"false",children:s.ipa})]},`${s.text}-${c}`))}),a&&i&&e.jsx("p",{className:"sh-sentence-translation",children:i})]})}const ba={a:"ə",about:"əˈbaʊt",ahead:"əˈhed",and:"ænd",are:"ɑːr",at:"æt",can:"kæn",children:"ˈtʃɪldrən","children's":"ˈtʃɪldrənz",city:"ˈsɪti",cool:"kuːl",christmas:"ˈkrɪsməs",deliver:"dɪˈlɪvər",do:"duː",during:"ˈdʊrɪŋ",easter:"ˈiːstər",english:"ˈɪŋglɪʃ",extended:"ɪkˈstendɪd",family:"ˈfæməli",for:"fɔːr",go:"ɡoʊ",grandparents:"ˈɡrænperənts",have:"hæv",hello:"həˈloʊ",here:"hɪr",holidays:"ˈhɑːlədeɪz",husband:"ˈhʌzbənd","husband's":"ˈhʌzbəndz",i:"aɪ",includes:"ɪnˈkluːdz",is:"ɪz",it:"ɪt",kiki:"ˈkiːki",like:"laɪk",look:"lʊk",may:"meɪ",me:"miː",my:"maɪ",name:"neɪm",our:"aʊr",parents:"ˈperənts",please:"pliːz",right:"raɪt",second:"ˈsekənd",see:"siː",sit:"sɪt",class:"klæs",speak:"spiːk",something:"ˈsʌmθɪŋ",that:"ðæt",the:"ðə",there:"ðer",these:"ðiːz",this:"ðɪs",think:"θɪŋk",to:"tə",tonight:"təˈnaɪt",two:"tuː",very:"ˈveri",we:"wi",well:"wel",witch:"wɪtʃ",with:"wɪð",wrong:"rɔːŋ",yes:"jes",you:"juː"},Fc=80,Oa=70,Ha=6,Lr="từ thừa",Pc=new Set(["a","an","and","are","am","be","i","is","it","my","our","the","these","this","to","we","you"]),Dc={aa:"ɑː",ae:"æ",ah:"ʌ",ao:"ɔː",aw:"aʊ",ax:"ə",ay:"aɪ",b:"b",ch:"tʃ",d:"d",dh:"ð",eh:"e",er:"ɝ",ey:"eɪ",f:"f",g:"ɡ",hh:"h",ih:"ɪ",iy:"iː",jh:"dʒ",k:"k",l:"l",m:"m",n:"n",ng:"ŋ",ow:"oʊ",oy:"ɔɪ",p:"p",r:"r",s:"s",sh:"ʃ",t:"t",th:"θ",uh:"ʊ",uw:"uː",v:"v",w:"w",y:"j",z:"z",zh:"ʒ"};function ct(t){return String(t||"").toLowerCase().replace(/[^\p{L}\p{N}\s']/gu," ").replace(/\s+/g," ").trim()}function Nt(t){const r=ct(t);return r?r.split(" "):[]}function ya(t){return t.filter(r=>r&&!Pc.has(r))}function Ua(t,r){const i=ya(r);if(!i.length)return!0;const a=new Set(ya(t));return i.some(s=>a.has(s))}function Mr(t,r){const i=ct(te(t,r)),a=ct(r);if(!a)return{percent:0,exactMatch:!1};const s=i?i.split(" "):[],c=a.split(" ");if(i&&i!==a&&!Ua(s,c))return{percent:0,exactMatch:!1};const l=c.reduce((p,b,w)=>s[w]===b?p+1:p,0);return{percent:Math.round(l/c.length*100),exactMatch:i===a}}function Lc({streamTranscript:t="",backendTranscript:r="",referenceText:i=""}={}){const a=String(t||"").trim(),s=String(r||"").trim(),c=a?Mr(a,i).percent:0,l=s?Mr(s,i).percent:0;return a&&(!s||c>=l)?{transcript:a,source:"stream",streamScore:c,backendScore:l}:{transcript:s||a,source:s?"backend":"stream",streamScore:c,backendScore:l}}function Wc(t,r,i){const a=Nt(t),s=Nt(r),c=Array.isArray(i==null?void 0:i.words)?i.words:[];if(!c.length||!a.length||!s.length)return!0;let l=0,p=0;return Br(a,s).forEach(b=>{var I;if(b.heardIndex<0||b.type==="missing")return;const w=ct(((I=c[b.heardIndex])==null?void 0:I.word)||"");if(!w)return;l+=1;const S=ct(b.expected||""),M=ct(b.heard||"");w!==M&&w!==S&&(p+=1)}),l===0||p/l<=.34}function Bc(t){var s;const r=(t==null?void 0:t.pronunciation)||t||{},i=Array.isArray(r==null?void 0:r.words)?r.words:[],a=Number(((s=t==null?void 0:t.score)==null?void 0:s.percent)??(t==null?void 0:t.percent));return i.length>0||Number.isFinite(a)&&a>0||["accuracy","fluency","completeness","prosody"].some(c=>{const l=Number(r==null?void 0:r[c]);return Number.isFinite(l)&&l>0})}function be(t){const r=String(t||"").toLowerCase().match(/[a-z']+|[0-9]+|[^\s\w]/g)||[];return r.length?`/${r.map(a=>{const s=a.replace(/^'+|'+$/g,"");return ba[s]?ba[s]:/^[^\s\w]+$/.test(a)?a:s.replace(/tion$/g,"ʃən").replace(/ing$/g,"ɪŋ").replace(/th/g,"θ").replace(/sh/g,"ʃ").replace(/ch/g,"tʃ").replace(/oo/g,"uː").replace(/ee/g,"iː")}).join(" ").replace(/\s+([.,!?;:])/g,"$1")}/`:"/.../"}function Wr(t,r){return t&&t!=="None"?t==="Omission"?"Thiếu từ này":t==="Insertion"?"Thừa hoặc lệch từ":"Phát âm chưa chuẩn":Number.isFinite(r)&&r<Fc?"Độ chính xác thấp":""}function Ga(t){const r=String(t||"").trim();return r?`/${r}/`:""}function zc(t){return String(t||"").trim().replace(/^\/+|\/+$/g,"").replace(/^\[+|\]+$/g,"").split(/\s+/).map(r=>r.replace(/^[,.;:!?]+|[,.;:!?]+$/g,"").trim()).filter(Boolean)}function _c(t,r){const i=Nt(t),a=zc(r);return!i.length||i.length!==a.length?new Map:new Map(a.map((s,c)=>[c,Ga(s)]))}function Ge(t){const r=String(t||"").trim(),i=r.toLowerCase();return Dc[i]||r}function $c(t){const r=Ge(t);return{θ:"Đặt đầu lưỡi giữa hai răng, thổi hơi nhẹ ra ngoài, không đọc thành /s/ hoặc /t/.",ð:"Đặt đầu lưỡi giữa hai răng và rung dây thanh nhẹ, không đọc thành /d/ hoặc /z/.",ŋ:'Nâng cuống lưỡi chạm vòm mềm như âm cuối trong "sing", không thêm /g/.',ɪ:'Miệng thả lỏng, âm ngắn hơn /iː/, không kéo dài thành "ee".',iː:'Kéo dài âm "ee", môi hơi căng sang hai bên.',æ:'Mở miệng rộng hơn /e/, lưỡi thấp, âm như trong "cat".',ʌ:"Âm ngắn, miệng mở vừa, không đọc thành /ɑː/.",ə:"Âm schwa rất nhẹ, nhanh, không nhấn mạnh.",ʃ:'Chu môi nhẹ và đẩy hơi như "sh", không đọc thành /s/.',tʃ:'Bật /t/ rồi chuyển ngay sang /ʃ/, như "ch".',dʒ:"Bật /d/ rồi chuyển sang /ʒ/, có rung dây thanh.",r:"Cong nhẹ lưỡi, không chạm mạnh vào vòm miệng.",l:"Đầu lưỡi chạm lợi trên sau răng, thả âm rõ.",k:"Bật âm ở cuống lưỡi phía sau, không thay bằng /t/.",t:"Bật đầu lưỡi ở lợi trên, âm ngắn và rõ.",p:"Khép môi rồi bật hơi, tránh đọc thành /b/.",b:"Khép môi rồi bật âm có rung dây thanh.",v:"Răng trên chạm môi dưới và rung dây thanh, không đọc thành /w/.",w:"Chu môi tròn nhanh, không để răng chạm môi."}[r]||`Luyện riêng âm /${r}/ chậm trước, sau đó ghép lại vào từ.`}function Ka(t=[]){return t.map(r=>{const i=Ge(r.phoneme||r.expected),a=Ge(r.heard),s=Number(r.accuracy),c=String(r.errorType||"None"),l=a&&i&&a!==i,p=Number.isFinite(s)&&s<Oa;return!i||!l&&c==="None"&&!p?null:{expected:i,heard:a||"",accuracy:Number.isFinite(s)?Math.round(s):null,issue:Wr(c,s)||"Âm này chưa rõ",tip:$c(i)}}).filter(Boolean).slice(0,2)}function Br(t=[],r=[]){const i=t.length+1,a=r.length+1,s=Array.from({length:i},()=>Array(a).fill(0));for(let b=0;b<i;b+=1)s[b][0]=b;for(let b=0;b<a;b+=1)s[0][b]=b;for(let b=1;b<i;b+=1)for(let w=1;w<a;w+=1){const S=t[b-1]===r[w-1]?0:1;s[b][w]=Math.min(s[b-1][w-1]+S,s[b-1][w]+1,s[b][w-1]+1)}const c=[];let l=t.length,p=r.length;for(;l>0||p>0;)l>0&&p>0&&t[l-1]===r[p-1]&&s[l][p]===s[l-1][p-1]?(c.push({expected:t[l-1],heard:r[p-1],expectedIndex:l-1,heardIndex:p-1,type:"match"}),l-=1,p-=1):l>0&&s[l][p]===s[l-1][p]+1?(c.push({expected:t[l-1],heard:"",expectedIndex:l-1,heardIndex:-1,type:"missing"}),l-=1):p>0&&s[l][p]===s[l][p-1]+1?(c.push({expected:"",heard:r[p-1],expectedIndex:-1,heardIndex:p-1,type:"extra"}),p-=1):(c.push({expected:t[l-1],heard:r[p-1],expectedIndex:l-1,heardIndex:p-1,type:"substitute"}),l-=1,p-=1);return c.reverse()}function Oc(t,r=[]){const i=r.map(a=>{const s=Ge(a.heard);if(s)return s;const c=Number(a.accuracy);return String(a.errorType||"None")==="Omission"||Number.isFinite(c)&&c<Oa?"":Ge(a.phoneme||a.expected)}).join("");return i?Ga(i):be(t)}function Hc(t,r,i,a=[],s=""){if(t===Lr)return`Bạn nói thêm "${s}". Bỏ từ này để khớp câu mẫu.`;if(!s)return`Bạn chưa nói từ "${t}". Đúng là ${r}. Nghe mẫu rồi đọc đủ từ này.`;const c=a.map(l=>l.heard&&l.heard!==l.expected?`/${l.heard}/ → /${l.expected}/`:`/${l.expected}/ chưa rõ`).join(", ");return c?`Bạn nói "${s}" cho từ "${t}". Đúng là ${r}; đang lệch ở ${c}. Hãy luyện âm sai riêng rồi đọc lại cả từ.`:i&&i!==r?`Bạn nói "${s}" gần ${i}. Từ "${t}" đúng là ${r}. Nghe mẫu rồi đọc chậm từng âm.`:`Từ "${t}" nên đọc ${r}. Đọc chậm hơn và nhấn rõ từng âm chính.`}function Ir(t,r,i,a=null,s=null,c=""){const l=t===Lr?"":c||be(t),p=Ka(Array.isArray(s==null?void 0:s.phonemes)?s.phonemes:[]),b=r||"",w=Oc(b,Array.isArray(s==null?void 0:s.phonemes)?s.phonemes:[]);return{expected:t,heard:b||"...",ipa:l,heardIpa:w,issue:i,accuracy:a,correction:Hc(t,l,w,p,b),phonemes:p}}function Uc(t,r,i=new Map){return t.map((a,s)=>{if(s>=Ha)return null;const c=r[s]||"";return Ir(a,c,c===a?"Từ này khớp nhưng cả câu đang lệch":"Không đúng từ trong câu mẫu")}).filter(Boolean).map((a,s)=>i.has(s)?{...a,ipa:i.get(s)}:a)}function Gc(t,r,i){return t.type==="missing"?"Thiếu từ này":t.type==="extra"?"Thừa từ này":Wr((r==null?void 0:r.errorType)||"",i)||"Không đúng từ trong câu mẫu"}function Kc(t,r=[]){if(t.heardIndex<0)return{};const i=r[t.heardIndex]||{},a=ct(i.word||"");if(!a)return i;const s=ct(t.expected||""),c=ct(t.heard||"");return a===c||a===s?i:{}}function Yc(t){return Ka(Array.isArray(t==null?void 0:t.phonemes)?t.phonemes:[]).length>0}function Vc(t,r,i=[],a=new Map){const s=[];return Br(t,r).forEach(l=>{if(s.length>=Ha)return;const p=Kc(l,i),b=ct(l.heard||p.word||""),w=Number(p.accuracy);if(l.type==="match"){const S=Wr(p.errorType||"",w)||(Yc(p)?"Có âm chưa rõ":"");if(!S)return;s.push(Ir(l.expected,b||l.heard,S,Number.isFinite(w)?Math.round(w):null,p,a.get(l.expectedIndex)||""));return}s.push(Ir(l.type==="extra"?Lr:l.expected,b,Gc(l,p,w),Number.isFinite(w)?Math.round(w):null,p,l.type==="extra"?"":a.get(l.expectedIndex)||""))}),s}function Xc({referenceText:t,referenceIpa:r,transcript:i,pronunciation:a}={}){const s=Nt(t),c=Nt(te(i,t)),l=Array.isArray(a==null?void 0:a.words)?a.words:[],p=_c(t,r);if(s.length&&c.length&&ct(t)!==ct(te(i,t))&&!Ua(c,s))return{status:"off-target",summary:"Bạn đang nói lệch câu mẫu. Hãy nghe lại câu mẫu rồi đọc đúng câu trước khi luyện từng âm.",words:Uc(s,c,p)};const b=Vc(s,c,l,p);return s.length?b.length?{status:"needs-work",summary:"Các từ nên luyện lại:",words:b}:{status:"good",summary:"Phát âm khớp tốt với câu mẫu.",words:[]}:{status:"empty",summary:"Chưa có câu mẫu để so sánh.",words:[]}}const qc=new Set(["AA","AE","AH","AO","AW","AY","EH","ER","EY","IH","IY","OW","OY","UH","UW"]),J={correct:"correct",near:"near",wrong:"wrong"},wa={consonant:"Lệch phụ âm",vowel:"Lệch nguyên âm",mixed:"Sai từ",letters:"Gần đúng",missing:"Thiếu từ",extra:"Thừa từ"};function ee(t){return String(t||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9'-]/g,"").replace(/^'+|'+$/g,"")}function Ya(t){return String(t||"").split(/\s+/).filter(Boolean).map(r=>({text:r,key:ee(r)}))}function Rr(t){return(String(t||"").match(/[\p{L}\p{N}']+/gu)||[]).map(i=>({text:i,key:i.toLowerCase()}))}function Zc(t=[]){const r=new Set;return t.forEach(i=>{Ya(i==null?void 0:i.text).forEach(({key:a})=>{a&&r.add(a)}),Rr(i==null?void 0:i.text).forEach(({key:a})=>{const s=ee(a);s&&r.add(s)})}),Array.from(r)}function Va(t){return String(t||"").trim().replace(/^\/+|\/+$/g,"").split(/\s+/).map(r=>r.replace(/^[,.;:!?]+|[,.;:!?]+$/g,"").trim()).filter(Boolean)}function Xa(t){const r=String(t||"").trim().replace(/^\/+|\/+$/g,"");return r?`/${r}/`:""}function Nn(t,r={}){const i=ee(t);return i&&(r==null?void 0:r[i])||null}function Jc(t,r={}){const i=Ya(t==null?void 0:t.text),a=Va(t==null?void 0:t.ipa),s=a.length===i.length;return i.map((c,l)=>{const p=Nn(c.key,r),b=(p==null?void 0:p.ipa)||(s?Xa(a[l]):"")||(c.key?be(c.key):"");return{...c,ipa:b,known:!!(p!=null&&p.ipa)}})}function Er(t){return String(t||"").replace(/[0-2]$/,"")}function xn(t){return qc.has(Er(t))}function ka(t=[],r=[]){const i=t.length+1,a=r.length+1,s=Array.from({length:i},()=>Array(a).fill(0));for(let c=0;c<i;c+=1)s[c][0]=c;for(let c=0;c<a;c+=1)s[0][c]=c;for(let c=1;c<i;c+=1)for(let l=1;l<a;l+=1)s[c][l]=Math.min(s[c-1][l-1]+(t[c-1]===r[l-1]?0:1),s[c-1][l]+1,s[c][l-1]+1);return s[t.length][r.length]}function gr(t,r){return t.length===r.length&&t.every((i,a)=>i===r[a])}function Qc(t,r,i="",a=""){const s=Array.isArray(t)?t.map(Er):[],c=Array.isArray(r)?r.map(Er):[];if(s.length&&c.length){if(gr(s,c))return{status:J.correct,issue:""};const b=s.filter(xn),w=c.filter(xn),S=s.filter(I=>!xn(I)),M=c.filter(I=>!xn(I));return gr(b,w)?ka(S,M)<=2?{status:J.near,issue:"consonant"}:{status:J.wrong,issue:"consonant"}:gr(S,M)?{status:J.wrong,issue:"vowel"}:{status:J.wrong,issue:"mixed"}}const l=ee(i),p=ee(a);return l&&p&&l===p?{status:J.correct,issue:""}:l.length>=3&&p.length>=3&&ka([...l],[...p])<=1?{status:J.near,issue:"letters"}:{status:J.wrong,issue:"mixed"}}function va(t,r,i,a){const s=Nn(t,r);return s!=null&&s.ipa?s.ipa:i&&a>=0&&i[a]?i[a]:t?be(ee(t)):""}function Sa({referenceText:t="",transcript:r="",entries:i={},referenceIpa:a=""}={}){const s=Rr(t),c=te(r,t),l=Rr(c),p=Nt(t),b=Nt(c);if(!p.length)return{words:[],percent:0,correct:0,near:0,wrong:0,total:0};const w=Va(a),S=w.length===p.length?w.map(Xa):null,M=Br(p,b);let I=0,E=0,_=0,$=0,rt=0;const Y=M.map(N=>{var it,ut;const R=s[N.expectedIndex]||null,D=l[N.heardIndex]||null,F=(R==null?void 0:R.text)||N.expected||"",Q=(D==null?void 0:D.text)||N.heard||"",Tt=N.expectedIndex>=0?va(N.expected,i,S,N.expectedIndex):"",dt=N.heardIndex>=0?va(N.heard,i,null,-1):"";if(N.type==="missing")return $+=1,{type:"missing",status:J.wrong,issue:"missing",expected:F,heard:"",expectedIpa:Tt,heardIpa:"",text:F,ipa:Tt};if(N.type==="extra")return $+=1,rt+=1,{type:"extra",status:J.wrong,issue:"extra",expected:"",heard:Q,expectedIpa:"",heardIpa:dt,text:Q,ipa:dt};const lt=N.type==="match"?{status:J.correct,issue:""}:Qc((it=Nn(N.expected,i))==null?void 0:it.phones,(ut=Nn(N.heard,i))==null?void 0:ut.phones,N.expected,N.heard);return lt.status===J.correct?(I+=1,E+=1):lt.status===J.near?(I+=.5,_+=1):$+=1,{type:N.type,status:lt.status,issue:lt.issue,expected:F,heard:Q,expectedIpa:Tt,heardIpa:dt,text:Q,ipa:dt}}),j=p.length+rt;return{words:Y,percent:Math.round(I/j*100),correct:E,near:_,wrong:$,total:j}}function td(t){return!t||t.status===J.correct?"":wa[t.issue]||wa.mixed}const ed={correct:"✓",near:"~",wrong:"✕"},nd={correct:"chính xác",near:"gần đúng",wrong:"thử lại"};function rd(t){return t>=80?"good":t>=50?"mid":"low"}function id({percent:t}){const i=2*Math.PI*30,a=Math.max(0,Math.min(100,Number(t)||0)),s=i*(1-a/100);return e.jsxs("div",{className:"sh-gauge",role:"img","aria-label":`Điểm ${a} trên 100`,children:[e.jsxs("svg",{viewBox:"0 0 76 76","aria-hidden":"true",children:[e.jsx("circle",{className:"sh-gauge-track",cx:"38",cy:"38",r:30}),e.jsx("circle",{className:"sh-gauge-fill",cx:"38",cy:"38",r:30,strokeDasharray:i,strokeDashoffset:s,transform:"rotate(-90 38 38)"})]}),e.jsx("strong",{className:"sh-gauge-value",children:a})]})}function ad({report:t,percent:r=null,aiFeedback:i=null,onListenWord:a,listeningWord:s=""}){var b;if(!((b=t==null?void 0:t.words)!=null&&b.length))return null;const c=t.words.filter(w=>w.status!=="correct"),l=Number.isFinite(Number(r))?Number(r):t.percent,p=rd(l);return e.jsxs("section",{className:"sh-result","data-band":p,"aria-label":"Kết quả phát âm",children:[e.jsxs("div",{className:"sh-result-top",children:[e.jsx("ul",{className:"sh-chips",children:t.words.map((w,S)=>e.jsxs("li",{className:"sh-chip","data-status":w.status,"data-type":w.type,children:[e.jsx("span",{className:"sh-chip-mark","aria-hidden":"true",children:ed[w.status]}),e.jsx("span",{className:"sh-chip-word",children:w.text}),w.ipa&&e.jsx("span",{className:"sh-chip-ipa",children:w.ipa}),e.jsx("span",{className:"sh-visually-hidden",children:nd[w.status]})]},`${w.text}-${S}`))}),e.jsx(id,{percent:l})]}),c.length>0&&e.jsx("ul",{className:"sh-issues dt-speaking-feedback",children:c.map((w,S)=>{const M=w.expected||"";return e.jsxs("li",{className:"sh-issue","data-status":w.status,"data-issue":w.issue,children:[e.jsxs("span",{className:"sh-issue-pair",children:[w.expected?e.jsxs(e.Fragment,{children:[e.jsx("b",{className:"sh-issue-expected",children:w.expected}),w.expectedIpa&&e.jsx("i",{className:"sh-issue-ipa",children:w.expectedIpa})]}):e.jsx("b",{className:"sh-issue-none",children:"(không có trong câu mẫu)"}),e.jsx("span",{className:"sh-issue-arrow","aria-hidden":"true",children:"→"}),w.heard?e.jsxs(e.Fragment,{children:[e.jsx("b",{className:"sh-issue-heard",children:w.heard}),w.heardIpa&&e.jsx("i",{className:"sh-issue-ipa sh-issue-ipa-heard",children:w.heardIpa})]}):e.jsx("b",{className:"sh-issue-none",children:"(không nghe thấy)"})]}),M&&a&&e.jsx("button",{type:"button",className:"sh-issue-listen",onClick:()=>a(M),disabled:!!s,"aria-label":`Nghe từ ${M} đọc chuẩn`,title:"Nghe phát âm chuẩn",children:s===M?e.jsx("span",{"aria-hidden":"true",children:"…"}):e.jsx(Fa,{})}),e.jsx("span",{className:"sh-issue-label",children:td(w)})]},`${w.expected}-${w.heard}-${S}`)})}),e.jsxs("ul",{className:"sh-legend","aria-label":"Chú giải màu",children:[e.jsxs("li",{children:[e.jsx("span",{className:"sh-legend-dot","data-status":"correct","aria-hidden":"true"}),"Chính xác"]}),e.jsxs("li",{children:[e.jsx("span",{className:"sh-legend-dot","data-status":"near","aria-hidden":"true"}),"Gần đúng, sai nhẹ"]}),e.jsxs("li",{children:[e.jsx("span",{className:"sh-legend-dot","data-status":"wrong","aria-hidden":"true"}),"Thử lại"]})]}),(i==null?void 0:i.summary)&&e.jsxs("div",{className:"sh-ai-note dt-speaking-ai-feedback",children:[e.jsx("strong",{children:"Nhận xét"}),e.jsx("p",{children:i.summary}),Array.isArray(i.tips)&&i.tips.length>0&&e.jsx("ul",{children:i.tips.slice(0,3).map((w,S)=>e.jsx("li",{children:w},`sh-ai-tip-${S}`))})]})]})}const qa=60*1e3,ja="Câu nói cần dưới 1 phút. Hãy ghi âm lại ngắn hơn.";function od(t){const r=Number(t);return Number.isFinite(r)&&r>qa}const Za="Xenova/whisper-tiny.en",sd="Xenova/whisper-base.en",cd=30;let fr=null,Sn="",ze=null;function dd(t={}){const r=String(t.userAgent||"").toLowerCase(),i=Number(t.hardwareConcurrency||0),a=Number(t.maxTouchPoints||0),s=/android|iphone|ipad|ipod|mobile|tablet/.test(r)||a>1,c=i>0&&i<=4;return s||c?Za:sd}function Ja(){return typeof navigator>"u"?Za:dd({userAgent:navigator.userAgent,hardwareConcurrency:navigator.hardwareConcurrency,maxTouchPoints:navigator.maxTouchPoints})}function ld(t={}){const r=String(t.status||"").toLowerCase();return r==="progress"?`Đang tải Whisper (${Math.max(0,Math.min(100,Math.round(Number(t.progress)||0)))}%)...`:r==="ready"?"Whisper đã sẵn sàng.":"Đang tải Whisper lần đầu..."}async function ud(t={}){const r=Ja();return fr&&Sn===r?fr:(ze&&Sn===r||(Sn=r,ze=(async()=>{var c,l;const{pipeline:i,env:a}=await Cs(async()=>{const{pipeline:p,env:b}=await import("./transformers-CPyNVnjY.js");return{pipeline:p,env:b}},__vite__mapDeps([0,1,2]));(l=(c=a==null?void 0:a.backends)==null?void 0:c.onnx)!=null&&l.wasm&&(a.backends.onnx.wasm.numThreads=1),a&&(a.allowLocalModels=!1,a.useBrowserCache=!0);const s=await i("automatic-speech-recognition",r,{progress_callback:p=>{var b;(b=t.onStatus)==null||b.call(t,ld(p))}});return fr=s,s})().finally(()=>{ze=null})),ze)}function pd(t){return String(t||"").replace(/\[[^\]]+]/g," ").replace(/\((?:music|applause|laughter|silence|noise)[^)]+\)/gi," ").replace(/\s+/g," ").trim()}function hd(t){const r=String(t||"").trim();return!r||/^\[[^\]]+]$/.test(r)?!0:/^\((?:music|applause|laughter|silence|noise)[^)]*\)$/i.test(r)}async function gd(t,r={}){var s,c;if(!(t!=null&&t.size))throw new Error("No speaking audio to transcribe");if(typeof URL>"u"||typeof URL.createObjectURL!="function")throw new Error("Browser audio URL API is not available");(s=r.onStatus)==null||s.call(r,"Đang nhận dạng bằng Whisper...");const i=await ud(r),a=URL.createObjectURL(t);try{(c=r.onStatus)==null||c.call(r,"Whisper đang nghe lại file ghi âm...");const l=await i(a,{task:"transcribe",chunk_length_s:cd}),p=Array.isArray(l)?l.map(w=>(w==null?void 0:w.text)||"").join(" "):String((l==null?void 0:l.text)||"");if(hd(p))throw new Error("Whisper did not detect speech");const b=pd(p);if(!b)throw new Error("Whisper returned an empty transcript");return{text:b,rawText:p,provider:"local-whisper",model:Sn||Ja()}}finally{URL.revokeObjectURL(a)}}const fd={border:"none",borderRadius:14,background:"#F1F5F9",color:"#0F172A",width:46,height:46,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},md={background:"#2563EB",color:"white"},xd={background:"#E2E8F0",color:"#64748B",opacity:.45,cursor:"not-allowed"};function _t({type:t}){const r={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return t==="prev"?e.jsxs("svg",{...r,children:[e.jsx("path",{d:"M6 5v14"}),e.jsx("path",{d:"M18 6 10 12l8 6Z",fill:"currentColor",stroke:"none"})]}):t==="replay"?e.jsxs("svg",{...r,children:[e.jsx("path",{d:"M3 11a8 8 0 1 1 2.3 5.7"}),e.jsx("path",{d:"M3 5v6h6"})]}):t==="pause"?e.jsxs("svg",{...r,children:[e.jsx("rect",{x:"6",y:"5",width:"4",height:"14",rx:"1.5",fill:"currentColor",stroke:"none"}),e.jsx("rect",{x:"14",y:"5",width:"4",height:"14",rx:"1.5",fill:"currentColor",stroke:"none"})]}):t==="next"?e.jsxs("svg",{...r,children:[e.jsx("path",{d:"M18 5v14"}),e.jsx("path",{d:"M6 6l8 6-8 6Z",fill:"currentColor",stroke:"none"})]}):e.jsx("svg",{...r,children:e.jsx("path",{d:"M8 6l10 6-10 6Z",fill:"currentColor",stroke:"none"})})}function mr(){return e.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]})}function bd(){return e.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M4 6.5A2.5 2.5 0 0 1 6.5 4h6A2.5 2.5 0 0 1 15 6.5v4A2.5 2.5 0 0 1 12.5 13H9l-3 2v-2H6.5A2.5 2.5 0 0 1 4 10.5Z"}),e.jsx("path",{d:"M8 7.5h4"}),e.jsx("path",{d:"M8 10h2.5"}),e.jsx("path",{d:"M18 9.5 16.8 12l-1.2-2.5"}),e.jsx("path",{d:"M15.5 16h5"}),e.jsx("path",{d:"M18 9.5V19"})]})}function yd({size:t=22}){return e.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"}),e.jsx("path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}),e.jsx("path",{d:"M12 19v3"}),e.jsx("path",{d:"M8 22h8"})]})}function bn({label:t,icon:r,active:i,style:a,className:s="",...c}){const l=!!c.disabled;return e.jsx("button",{type:"button",className:`dt-control-button ${i&&!l?"is-active":""} ${s}`.trim(),"aria-label":t,title:t,style:{...fd,...i&&!l?md:null,...l?xd:null,...a},...c,children:e.jsx(_t,{type:r})})}let yn=null;function wd(){var t;return typeof window>"u"?Promise.reject(new Error("YouTube player is only available in the browser.")):(t=window.YT)!=null&&t.Player?Promise.resolve(window.YT):yn||(yn=new Promise(r=>{const i=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{typeof i=="function"&&i(),r(window.YT)},!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){const a=document.createElement("script");a.src="https://www.youtube.com/iframe_api",a.async=!0,document.head.appendChild(a)}}),yn)}const Ue=jn;function fe(t,r){return uc(te(t,r),r)}function kd(t,r){const i=Ue(t).split(" ").filter(Boolean),a=String(te(r,t)||"").trim().split(/\s+/).filter(c=>Ue(c)),s=a.map((c,l)=>({value:c,matched:!!i[l]&&i[l]===Ue(c)}));return{tokens:s,matchedCount:s.filter(c=>c.matched).length,expectedCount:i.length,missingCount:Math.max(0,i.length-a.length),extraCount:Math.max(0,a.length-i.length)}}const xr=[.5,.75,1,1.25,1.5,2],vd=48;function wn(t){const r=Math.max(0,Math.floor(Number(t)||0)),i=Math.floor(r/60),a=r%60;return`${i}:${String(a).padStart(2,"0")}`}function Sd(t){let r=Number(t==null?void 0:t.pronunciationScore);return Number.isFinite(r)||(r=Number(t==null?void 0:t.pronunciationPercent)/10),Number.isFinite(r)||(r=Number(t==null?void 0:t.percent)/10),Number.isFinite(r)?r%1===0?String(r):r.toFixed(1):"0"}function Na(t){const r=Math.max(0,Math.floor(t||0)),i=Math.floor(r/60),a=String(r%60).padStart(2,"0");return`${i}:${a}`}function br(t={},r=null){return(t==null?void 0:t.learningMode)==="dictation"||(t==null?void 0:t.learningMode)==="speaking"?t.learningMode:(r==null?void 0:r.learningMode)==="dictation"||(r==null?void 0:r.learningMode)==="speaking"?r.learningMode:""}const jd=["easy","medium","hard"];function Ta({value:t,onChange:r}){return e.jsx("div",{className:"dt-mode-icons",role:"radiogroup","aria-label":"Chọn chế độ luyện nghe",children:Os.map(i=>e.jsx("button",{type:"button",role:"radio","aria-checked":t===i.id,"aria-label":i.title,title:i.title,className:`dt-mode-icon-btn ${t===i.id?"is-active":""}`,onClick:()=>r(i.id),children:e.jsx(Hs,{id:i.id,size:19})},i.id))})}const kn="hard",Qa="dictation.practice.columnSplit",Ca=.04,Nd=260,Td=250,Aa=500,to="dictation.practice.hintsEnabled",Qt={left:36,mid:32,right:32},zt=16,Cd=9;function Ma(t,r,i){const{left:a,mid:s,right:c}=t;if(r===1){const l=a+s,p=Math.max(zt,Math.min(i,l-zt));return{left:p,mid:l-p,right:c}}if(r===2){let l=Math.max(a+zt,Math.min(i,100)),p=100-l;return p<Cd?(p=0,l=100):p<zt&&a+zt<=100-zt&&(p=zt,l=100-zt),{left:a,mid:l-a,right:p}}return t}function Ad(t){const r=Number(t==null?void 0:t.left),i=Number(t==null?void 0:t.mid),a=Number(t==null?void 0:t.right);if(![r,i,a].every(c=>Number.isFinite(c)&&c>=0))return{...Qt};const s=r+i+a;return s<=0?{...Qt}:{left:r/s*100,mid:i/s*100,right:a/s*100}}function Md(){if(typeof window>"u")return{...Qt};try{const t=window.localStorage.getItem(Qa);return t?Ad(JSON.parse(t)):{...Qt}}catch{return{...Qt}}}function Id(){return typeof window>"u"?!0:window.localStorage.getItem(to)!=="off"}const Rd="dictation.practice.modeGuide.lastShownAt";function yr(){typeof window>"u"||window.localStorage.setItem(Rd,String(Date.now()))}function Ia(t,r,i){if(!Array.isArray(t)||t.length===0)return 0;const a=t.some(p=>String((r==null?void 0:r[p.index])||"").trim().length>0),s=Math.floor(Number(i==null?void 0:i.currentLineIndex)||0);if(a&&s>0){const p=t.findIndex(b=>b.index===s);if(p>=0)return p}const c=t.findIndex(p=>{const b=String((r==null?void 0:r[p.index])||"").trim();return b.length>0&&!fe(b,p.text).exactMatch});if(c>=0)return c;const l=t.findIndex(p=>String((r==null?void 0:r[p.index])||"").trim().length===0);return l>=0?l:t.length-1}function Ed(t=[]){return Array.isArray(t)?t.reduce((r,i)=>{const a=Math.floor(Number(i==null?void 0:i.lineIndex)||0),s=Number(i==null?void 0:i.speakingScore);if(a<=0||!Number.isFinite(s))return r;const c=Math.max(0,Math.min(100,Math.round(Number(i==null?void 0:i.speakingMatchPercent)||0))),l=Math.max(0,Math.min(100,Math.round(Number(i==null?void 0:i.speakingPronunciationPercent)||s*10||0))),p=(i==null?void 0:i.speakingFeedback)||{};return r[a]={percent:l,matchPercent:c,pronunciationPercent:l,pronunciationScore:Math.max(0,Math.min(10,Math.round(s*10)/10)),exactMatch:c>=100,transcript:String((i==null?void 0:i.speakingTranscript)||"").trim(),feedback:(p==null?void 0:p.feedback)||null,aiFeedback:(p==null?void 0:p.aiFeedback)||null},r},{}):{}}function Ra(t,r){if(!Array.isArray(t)||t.length===0)return 0;const i=t.findIndex(a=>!(r!=null&&r[a.index]));return i>=0?i:t.length-1}function Gd({setUser:t}){const{id:r}=As(),i=Ms(),[a,s]=zs(i),c=Is(),l=f.useRef(null),p=f.useRef(null),b=f.useRef(null),w=f.useRef(null),S=f.useRef(new Map),M=f.useRef({}),I=f.useRef("hard"),E=f.useRef(null),_=f.useRef(`youtube-dictation-${Math.random().toString(36).slice(2)}`),$=f.useRef(null),rt=f.useRef(null),Y=f.useRef(0),j=f.useRef(!1),N=f.useRef(br(c.state)),R=f.useRef(0),D=f.useRef(0),F=f.useRef(!1),Q=f.useRef(null),Tt=f.useRef(Rs()),dt=f.useRef(0),lt=f.useRef(0),it=f.useRef(0),ut=f.useRef(null),Tn=f.useRef(new Set),yt=f.useRef(null),ye=f.useRef(null),Ye=f.useRef([]),we=f.useRef(""),pt=f.useRef(null),Ve=f.useRef(null),Cn=f.useRef(null),zr=f.useRef(null),Xe=f.useRef(null),Ht=f.useRef(null),ht=f.useRef(""),ke=f.useRef(0),ve=f.useRef(null),Se=f.useRef(!1),_r=f.useRef(null),$r=f.useRef(null),An=f.useRef(null),[x,Or]=f.useState(null),[ne,Hr]=f.useState(!0),[Ur,Gr]=f.useState(""),[qe,Ut]=f.useState({}),[je,Ne]=f.useState({}),[re,Ze]=f.useState({}),[L,Gt]=f.useState(0),[V,Kr]=f.useState(()=>br(c.state)||"dictation"),[Je,Qe]=f.useState(!1),[_d,tn]=f.useState(null),[wt,Mn]=f.useState("single"),[at,en]=f.useState("hard"),Te=f.useRef(kn),[gt,Yr]=f.useState(1),[eo,no]=f.useState(!1),[ro,In]=f.useState(!1),[Vr,Rn]=f.useState(!1),[Kt,Xr]=f.useState(!1),[qr,Ce]=f.useState(null),[Et,io]=f.useState(Id),[ie,nn]=f.useState(Md),[En,Zr]=f.useState(0),[ao,oo]=f.useState(!1),[so,Jr]=f.useState({}),[co,Qr]=f.useState({}),[lo,Fn]=f.useState(!1),[O,ft]=f.useState(null),[kt,ti]=f.useState(null),[ei,ni]=f.useState(!1),Pn=f.useRef(""),[vt,X]=f.useState(!1),[Dn,Ct]=f.useState(0),[Yt,At]=f.useState(0),[Ae,q]=f.useState(""),[ri,ae]=f.useState(!1),Ln=f.useRef(null),[oe,ii]=f.useState(null),[Wn,Bn]=f.useState({}),[Me,uo]=f.useState(!1),[se,ai]=f.useState(!1),[ce,oi]=f.useState(!0),[rn,po]=f.useState({}),an=f.useRef({}),[si,ho]=f.useState(!0),ci=f.useRef(!0),[zn,go]=f.useState(!1),di=f.useRef(!1),[_n,fo]=f.useState(!0),[li,ui]=f.useState(0),[$n,pi]=f.useState(!1),[mo,on]=f.useState(!1),[W,Ie]=f.useState(!1),[Vt,Xt]=f.useState(""),[hi,U]=f.useState(""),[xo,Ft]=f.useState(0),[bo,gi]=f.useState([]),On=f.useRef(0),[Re,ot]=f.useState(""),[Ee,Pt]=f.useState(""),[qt,Dt]=f.useState(null),[fi,mi]=f.useState(""),Hn=f.useRef(null);f.useEffect(()=>{Hn.current=Ic({fetchAudio:async(n,o)=>(await jt.getSpeakingWordAudio(n,o)).data})},[]);const[Un,Fe]=f.useState({}),[tt,Lt]=f.useState(!1),xi=c.pathname.startsWith("/dictation/youtube/");f.useEffect(()=>{let n=!0;async function o(){var d,h,y;Hr(!0),Gr("");try{const m=xi?await jt.getYoutubeLesson(r):await jt.getLesson(r);if(!n)return;const u=m.data||null,v=u!=null&&u.id?localStorage.getItem(lr(u.id)):null,k=u!=null&&u.id?localStorage.getItem(ea(u.id)):null,A=u!=null&&u.id?localStorage.getItem(ur(u.id)):null;let T={},z={},St={};if(v)try{T=JSON.parse(v)||{}}catch{T={}}if(k)try{z=JSON.parse(k)||{}}catch{z={}}if(A)try{St=JSON.parse(A)||{}}catch{St={}}const nt=(d=c.state)==null?void 0:d.practiceFamily;let Z=fc(z);nt==="bilingual"?Z="bilingual":nt==="speaking"?Z="hard":nt&&Z==="bilingual"&&(Z=kn);const Bt=nt?nt==="speaking"?"speaking":"dictation":br(c.state,z),ar=Bt==="speaking"?Ra((u==null?void 0:u.practiceLines)||[],{}):Ia((u==null?void 0:u.practiceLines)||[],T,z);Or(u),Ut(T),Ne({}),Ze({}),M.current={},Gt(ar),Kr(Bt||"dictation"),Qe(!1),Mn("single"),en(Z),Z!=="bilingual"&&(Te.current=Z),ft(null),X(!1),Ct(0),At(0),q(""),ae(!1),U(""),Xt(""),Ft(0),ot(""),ht.current="",Pt(""),Dt(null),Fe({}),Lt(!1),Bn(St),u!=null&&u.id&&localStorage.getItem("token")&&(async()=>{var Qi;let Rt=null;try{const H=await jt.getLessonProgress(u.id);Rt=(H==null?void 0:H.data)||null}catch{Rt=null}if(!n)return;const Xi=new Set(((Rt==null?void 0:Rt.lines)||[]).filter(H=>H==null?void 0:H.isCorrect).map(H=>Number(H.lineIndex))),or=((u==null?void 0:u.practiceLines)||[]).filter(H=>Xi.has(H.index)&&!fe(String(T[H.index]||""),H.text).exactMatch);if(or.length){const H={...T};if(or.forEach(bt=>{H[bt.index]=bt.text}),Ut(bt=>{const dr={...bt};return or.forEach(mn=>{fe(String(dr[mn.index]||""),mn.text).exactMatch||(dr[mn.index]=mn.text)}),dr}),N.current!=="speaking"&&Y.current===ar){const bt=Ia((u==null?void 0:u.practiceLines)||[],H,{});bt!==Y.current&&Gt(bt)}}if(Rt){const H=((u==null?void 0:u.practiceLines)||[]).filter(bt=>!Xi.has(bt.index)&&fe(String(T[bt.index]||""),bt.text).exactMatch);H.length&&Ro(u.id,H,T)}const sr=Ed(Rt==null?void 0:Rt.lines);if(Fe(sr),N.current!=="speaking")return;const cr=Ra((u==null?void 0:u.practiceLines)||[],sr),qi=Bt==="speaking"&&Y.current===ar,Ts=qi?cr:Y.current,Zi=((Qi=u==null?void 0:u.practiceLines)==null?void 0:Qi[Ts])||null,fn=Zi&&sr[Zi.index]||null,Ji=(fn==null?void 0:fn.transcript)||"";qi&&cr!==Y.current&&Gt(cr),ht.current=Ji,Pt(Ji),Dt(fn)})()}catch(m){if(!n)return;Gr(((y=(h=m==null?void 0:m.response)==null?void 0:h.data)==null?void 0:y.message)||"Không tải được bài nghe."),Or(null)}finally{n&&Hr(!1)}}return o(),()=>{n=!1}},[xi,r,c.state]),f.useEffect(()=>{x!=null&&x.id&&localStorage.setItem(lr(x.id),JSON.stringify(qe))},[qe,x]),f.useEffect(()=>{x!=null&&x.id&&localStorage.setItem(ur(x.id),JSON.stringify(Wn))},[x,Wn]),f.useEffect(()=>()=>{var n;ut.current&&window.clearTimeout(ut.current),window.clearTimeout(Ln.current),$.current&&(window.clearInterval($.current),$.current=null),(n=E.current)!=null&&n.destroy&&(E.current.destroy(),E.current=null),yt.current&&(window.clearTimeout(yt.current),yt.current=null),he(),Ht.current&&(window.clearTimeout(Ht.current),Ht.current=null),ye.current&&ye.current.state!=="inactive"&&ye.current.stop(),ge(),pt.current&&(pt.current.getTracks().forEach(o=>o.stop()),pt.current=null),we.current&&typeof URL<"u"&&(URL.revokeObjectURL(we.current),we.current=""),Ri(),Ei(),Es()},[]),f.useEffect(()=>{const n=we.current;n&&n!==Vt&&typeof URL<"u"&&URL.revokeObjectURL(n),we.current=Vt},[Vt]);const bi=f.useRef(new Map),G=f.useMemo(()=>{const n=bi.current,o=new Map,d=((x==null?void 0:x.practiceLines)||[]).map(h=>{const y=qe[h.index]||"",m=n.get(h.index),u=m&&m.answer===y&&m.line===h?m.result:{...h,answer:y,...fe(y,h.text)};return o.set(h.index,{answer:y,line:h,result:u}),u});return bi.current=o,d},[qe,x]),g=G[L]||null,B=!!(x!=null&&x.isYoutube&&(x!=null&&x.videoId)),yi=String((x==null?void 0:x.id)||"").startsWith("admin-youtube-");f.useEffect(()=>{if(ti(null),!yi||!(x!=null&&x.id))return;let n=!1;return jt.getCatalog().then(o=>{if(n)return;const d=(o==null?void 0:o.data)||{},h=Array.isArray(d)?d:d.categories||[];ti(Us(h,x.id,{getSectionLabel}))}).catch(()=>{}),()=>{n=!0}},[yi,x==null?void 0:x.id]);const wi=()=>{if(kt!=null&&kt.id){a(kt.id,`/dictation/${kt.id}`,{fromAdminCatalog:!0});return}un()},sn=(x==null?void 0:x.mediaSource)==="video",K=!!(!B&&(x!=null&&x.hasFullAudio)&&(x!=null&&x.audioUrl)),de=me(at),C=!!de.bilingual,Pe=!C,P=V==="speaking",yo=de.id==="hard",Gn=Pe&&!P,ki=C&&eo,le=C&&ro;f.useEffect(()=>{(!B||V!=="dictation"||!Pe)&&Xr(!1)},[Pe,B,V]),f.useEffect(()=>{typeof window>"u"||window.localStorage.setItem(to,Et?"on":"off")},[Et]),f.useEffect(()=>{typeof window>"u"||window.localStorage.setItem(Qa,JSON.stringify(ie))},[ie]),f.useEffect(()=>{var d;if(typeof window>"u"||!window.matchMedia)return;const n=window.matchMedia("(min-width: 1321px)"),o=()=>oo(n.matches);return o(),(d=n.addEventListener)==null||d.call(n,"change",o),()=>{var h;(h=n.removeEventListener)==null||h.call(n,"change",o)}},[]);const Zt=ao&&V==="dictation"&&wt==="single"&&!C,wo=Zt&&ie.right<=.5,ko=n=>o=>{Zt&&(o.preventDefault(),An.current=n,Zr(n))},vi=(n,o)=>{nn(d=>{const h=n===1?d.left+o:d.left+d.mid+o;return Ma(d,n,h)})},vo=()=>{nn(n=>{const o=Qt.right,d=100-o,h=Math.max(1,n.left+n.mid);return{left:n.left/h*d,mid:n.mid/h*d,right:o}})};f.useEffect(()=>{if(!En||typeof window>"u")return;const n=y=>{const m=$r.current;if(!m)return;const u=m.getBoundingClientRect();if(!u.width)return;const v=(y.clientX-u.left)/u.width*100;nn(k=>Ma(k,An.current,v))},o=()=>{An.current=null,Zr(0)};window.addEventListener("pointermove",n),window.addEventListener("pointerup",o),window.addEventListener("pointercancel",o);const d=document.body.style.cursor,h=document.body.style.userSelect;return document.body.style.cursor="col-resize",document.body.style.userSelect="none",()=>{window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",o),window.removeEventListener("pointercancel",o),document.body.style.cursor=d,document.body.style.userSelect=h}},[En]),f.useEffect(()=>{C||Ce(null)},[C]);const st=g&&K?{...g,audioUrl:x.audioUrl}:g,De=hr({studyMode:"single",line:st,isYoutubeLesson:B})||C&&B,Si=G.filter(n=>n.exactMatch).length,et=G.length,Kn=et>0&&Si===et;f.useEffect(()=>{if(!Kn||P||!(x!=null&&x.id)){ni(!1);return}ni(!0),!(Pn.current===x.id||!localStorage.getItem("token"))&&(Pn.current=x.id,Fs.markCompletion("listening",x.id).catch(()=>{Pn.current=""}))},[Kn,P,x==null?void 0:x.id]);const ji=et?Math.round(Si/et*100):0,Ni=et?Math.round(L/et*100):0,Ti=!!(g&&re[g.index]),Ci=!!(!!(g&&(Ti||O||co[g.index]))&&L<et-1),Ai=(O==null?void 0:O.kind)==="success",Wt=f.useMemo(()=>kd((g==null?void 0:g.text)||"",(O==null?void 0:O.answer)||""),[g==null?void 0:g.text,O==null?void 0:O.answer]);f.useMemo(()=>(g==null?void 0:g.ipa)||be((g==null?void 0:g.text)||""),[g==null?void 0:g.ipa,g==null?void 0:g.text]);const So=f.useMemo(()=>g?Jc(g,rn):[],[g,rn]),Mi=f.useMemo(()=>!qt||!g?null:Sa({referenceText:g.text,referenceIpa:g.ipa||"",transcript:Ee,entries:rn}),[qt,g,Ee,rn]),ue=f.useMemo(()=>g?yc(g.text,at,{answer:g.answer,revealedWordMap:je[g.index],revealAll:re[g.index]}):[],[g,at,re,je]),jo=f.useRef(ue);f.useEffect(()=>{jo.current=ue},[ue]),f.useEffect(()=>{I.current=at},[at]),rt.current=g,Y.current=L,j.current=P,ci.current=si,di.current=zn,N.current=V,f.useEffect(()=>{if(!P||!g)return;const n=Un[g.index]||null,o=(n==null?void 0:n.transcript)||"";o&&pn(Nt(o)),ht.current=o,Dt(n||null),Pt(o),Xt("")},[g==null?void 0:g.index,P]),f.useEffect(()=>{var d;if(typeof window>"u"||!window.matchMedia)return;const n=window.matchMedia("(max-width: 720px)"),o=()=>no(n.matches);return o(),(d=n.addEventListener)==null||d.call(n,"change",o),()=>{var h;(h=n.removeEventListener)==null||h.call(n,"change",o)}},[]),f.useEffect(()=>{var o,d;const n=b.current;n&&(n.playbackRate=gt),(d=(o=E.current)==null?void 0:o.setPlaybackRate)==null||d.call(o,gt)},[gt,B,g==null?void 0:g.audioUrl]),f.useEffect(()=>{if(P||!g||de.hideAnswerInput)return;const n=Wa(g.text,at),o=g.index;Ut(d=>{const h=d[o]??"",y=M.current[o]??null,m=h===y||xc(g.text,h);return h&&!m||(M.current[o]=n,h===n)?d:{...d,[o]:n}})},[g==null?void 0:g.index,g==null?void 0:g.text,P,at,de.hideAnswerInput]),f.useEffect(()=>{const n=w.current,o=g?S.current.get(g.index):null;if(!n||!o)return;const d=!C&&L>0?G[L-1]:null,h=d?S.current.get(d.index):null,y=window.requestAnimationFrame(()=>{if(C){const m=G[G.length-1],u=m?S.current.get(m.index):null,v=Math.max(0,n.clientHeight-((u==null?void 0:u.offsetHeight)||0)-8);n.style.setProperty("padding-bottom",`${v}px`,"important"),n.style.setProperty("scroll-padding-bottom",`${v}px`,"important")}Ac(n,o,{behavior:C?"auto":"smooth",leadingItem:h})});return()=>window.cancelAnimationFrame(y)},[L,g==null?void 0:g.index,C,G.length,at]),f.useEffect(()=>{var n;!P||!((n=x==null?void 0:x.practiceLines)!=null&&n.length)||pn(Zc(x.practiceLines))},[P,x]),f.useEffect(()=>{if(!P)return;ui(0);const n=window.setInterval(()=>{ui(o=>o+1)},1e3);return()=>window.clearInterval(n)},[P,x==null?void 0:x.id]),f.useEffect(()=>{P&&(Dt(null),Pt(""),ht.current="",Xt(""))},[P,g==null?void 0:g.index]);const Ii=f.useCallback(()=>{if(!g)return;const n=String(g.text||"").trim().split(/\s+/).filter(Boolean),o=Ue(g.answer).split(" ").filter(Boolean),d=je[g.index]||{},h=n.findIndex((y,m)=>!d[m]&&o[m]!==Ue(y));h<0||(ft(null),Ne(y=>({...y,[g.index]:{...y[g.index]||{},[h]:!0}})),window.requestAnimationFrame(()=>{var y;(y=l.current)==null||y.focus({preventScroll:!0})}))},[g,je]);f.useEffect(()=>{!(x!=null&&x.id)||!g||!V||localStorage.setItem(ea(x.id),JSON.stringify({currentLineIndex:g.index,practiceMode:I.current,learningMode:V}))},[g==null?void 0:g.index,V,x==null?void 0:x.id,at]),f.useEffect(()=>{var n;ne||!x||(n=c.state)!=null&&n.practiceFamily||(Qe(!0),yr())},[x,ne]);const pe=f.useCallback(()=>{if(typeof window>"u"){tn(null);return}const n=_r.current;if(!n){tn(null);return}const o=n.getBoundingClientRect(),d=window.innerWidth,h=window.innerHeight,y=Math.min(o.width+8,d-24),m=o.height+8,u=Math.min(Math.max(o.left-4,12),Math.max(d-y-12,12)),v=Math.min(Math.max(o.top-4,12),Math.max(h-m-12,12));tn({top:v,left:u,width:y,height:m,anchorTop:o.top,anchorLeft:o.left,anchorBottom:o.bottom,anchorWidth:o.width,viewportWidth:d,viewportHeight:h})},[]);f.useEffect(()=>{if(!Je){tn(null);return}const n=window.requestAnimationFrame(pe);return window.addEventListener("resize",pe),window.addEventListener("scroll",pe,!0),()=>{window.cancelAnimationFrame(n),window.removeEventListener("resize",pe),window.removeEventListener("scroll",pe,!0)}},[Je,pe]),f.useEffect(()=>{const n=o=>{var d,h,y;if(!(wt!=="single"||P||I.current==="bilingual")){if(o.key==="Enter"&&!o.shiftKey&&!o.ctrlKey&&!o.altKey){if(o.repeat){o.preventDefault();return}const m=(h=(d=o.target)==null?void 0:d.tagName)==null?void 0:h.toLowerCase();if(m==="button"||m==="a"||m==="select")return;o.preventDefault(),(y=p.current)==null||y.call(p);return}if(o.ctrlKey&&(o.code==="Space"||o.key===" ")){o.preventDefault(),yt.current&&(window.clearTimeout(yt.current),yt.current=null),Ii();return}o.key!=="Control"||o.repeat||(o.preventDefault(),yt.current&&window.clearTimeout(yt.current),yt.current=window.setTimeout(()=>{yt.current=null,xt(!0)},120))}};return window.addEventListener("keydown",n),()=>{window.removeEventListener("keydown",n)}},[g,P,Ii,wt]);const No=()=>{Tt.current.start()},Ri=()=>{const n=Tt.current.stop();n<=0||(Ps(n),_s(Math.round(n/1e3)))},cn=(n,o)=>{o.current=Math.floor((n==null?void 0:n.currentTime)||0)};f.useEffect(()=>{vt?No():Ri()},[vt]);const Ei=()=>{const n=dt.current;dt.current=0,lt.current=0,it.current=0,n>0&&Ds(n)},Jt=n=>{Ct(Number.isFinite(n==null?void 0:n.currentTime)?n.currentTime:0),At(Number.isFinite(n==null?void 0:n.duration)?n.duration:0)},Mt=(n,o={})=>{const d=o.line||g;if(!C&&d){const m=nc({currentTime:n==null?void 0:n.currentTime,line:d});Ct(m.currentTime),At(m.duration),m.reachedEnd&&(n&&!n.paused&&n.pause(),n&&m.absoluteEndTime!==null&&Math.abs((Number(n.currentTime)||0)-m.absoluteEndTime)>.01&&(n.currentTime=m.absoluteEndTime),X(!1));return}const h=ec({currentTime:n==null?void 0:n.currentTime,duration:n==null?void 0:n.duration});if(Ct(h.currentTime),At(h.duration),o.followLine===!1)return;const y=Fi(h.currentTime);y>=0&&Gt(m=>m===y?m:y)},It=()=>{$.current&&(window.clearInterval($.current),$.current=null)},Yn=(n,o=g)=>{const d=Number(o==null?void 0:o.startTime)||0,h=Number(o==null?void 0:o.endTime)||d,y=Math.max(0,h-d),m=Math.max(0,Math.min((Number(n)||d)-d,y));Ct(m),At(y)},dn=n=>{It(),Yn(Number(n==null?void 0:n.startTime)||0,n),$.current=window.setInterval(()=>{var h,y;const o=E.current;if(!(o!=null&&o.getCurrentTime)||!n)return;const d=Number(o.getCurrentTime())||0;if(cn({currentTime:d},R),Yn(d,n),d>=Number(n.endTime||0)-.05){if(j.current&&di.current){(h=o.seekTo)==null||h.call(o,Number(n.startTime)||0,!0);return}if(j.current&&!ci.current){const m=Y.current+1,u=G[m];if(u&&Number(u.endTime)>Number(u.startTime)){It(),Gt(m),ft(null),dn(u);return}}(y=o.pauseVideo)==null||y.call(o),It(),X(!1),Yn(Number(n.endTime)||d,n)}},250)},Vn=()=>{var d,h;const n=Math.max(0,...G.map(y=>Number(y.endTime)||0)),o=Number((h=(d=E.current)==null?void 0:d.getDuration)==null?void 0:h.call(d))||0;return Math.max(n,o)},Fi=n=>Rc(G,n),Pi=()=>{It(),$.current=window.setInterval(()=>{const n=E.current;if(!(n!=null&&n.getCurrentTime))return;const o=Number(n.getCurrentTime())||0;cn({currentTime:o},R),Ct(o),At(Vn());const d=Fi(o);d>=0&&Gt(h=>h===d?h:d)},250)},Le=()=>{var n,o;It(),(o=(n=E.current)==null?void 0:n.pauseVideo)==null||o.call(n),X(!1)};function Xn(){var n,o;Le(),(o=(n=b.current)==null?void 0:n.pause)==null||o.call(n),X(!1)}f.useEffect(()=>{if(!B||!(x!=null&&x.videoId)||!V)return;let n=!0;return q(""),Rn(!1),wd().then(o=>{var d;!n||!(o!=null&&o.Player)||((d=E.current)!=null&&d.destroy&&E.current.destroy(),E.current=new o.Player(_.current,{videoId:x.videoId,playerVars:{controls:1,disablekb:0,modestbranding:1,rel:0},events:{onReady:h=>{var y,m,u,v,k,A;n&&((m=(y=h.target)==null?void 0:y.unMute)==null||m.call(y),(v=(u=h.target)==null?void 0:u.setVolume)==null||v.call(u,100),(A=(k=h.target)==null?void 0:k.setPlaybackRate)==null||A.call(k,gt),Rn(!0))},onAutoplayBlocked:()=>{n&&(X(!1),It(),ae(!0))},onStateChange:h=>{var y,m;if(h.data===o.PlayerState.PLAYING){X(!0),ae(!1);const u=rt.current,v=h.target||E.current;if(j.current){const T=Number(u==null?void 0:u.startTime),z=Number(u==null?void 0:u.endTime);if(u&&(v!=null&&v.seekTo)&&Number.isFinite(T)&&Number.isFinite(z)&&z>T){const St=Number((y=v.getCurrentTime)==null?void 0:y.call(v))||0;(St<T-.1||St>=z)&&(v.seekTo(T,!0),R.current=Math.floor(T)),dn(u)}return}if(I.current==="bilingual"){Pi();return}const k=Number(u==null?void 0:u.startTime),A=Number(u==null?void 0:u.endTime);if(u&&(v!=null&&v.seekTo)&&Number.isFinite(k)&&Number.isFinite(A)&&A>k){const T=Number((m=v.getCurrentTime)==null?void 0:m.call(v))||0;(T<k-.1||T>=A)&&(v.seekTo(k,!0),R.current=Math.floor(k)),dn(u)}}(h.data===o.PlayerState.PAUSED||h.data===o.PlayerState.ENDED)&&(X(!1),It())}}}))}).catch(()=>{n&&q("Không tải được trình phát YouTube.")}),()=>{var o;n=!1,It(),Rn(!1),(o=E.current)!=null&&o.destroy&&(E.current.destroy(),E.current=null)}},[B,V,x==null?void 0:x.videoId]);const mt=(n,o={})=>{var u,v;if(!G.length)return;F.current=!0;const d=Math.max(0,Math.min(n,G.length-1)),h=G[d];if(Fn(!1),h&&!C&&!P&&(yo||h.exactMatch)){const k=h.index;Ut(A=>{const T={...A};return delete T[k],T}),Ze(A=>{const T={...A};return delete T[k],T}),Ne(A=>{const T={...A};return delete T[k],T}),Jr(A=>{const T={...A};return delete T[k],T}),Qr(A=>{const T={...A};return delete T[k],T}),delete M.current[k]}let m=!1;if(B){if(Le(),C){const k=Number(h==null?void 0:h.startTime);Number.isFinite(k)&&((v=(u=E.current)==null?void 0:u.seekTo)==null||v.call(u,k,!0),Ct(k),At(Vn()))}}else if(K){const k=b.current,A=Number(h==null?void 0:h.startTime);k&&Number.isFinite(A)&&(k.currentTime=Math.max(0,A),Mt(k,{followLine:!1,line:h}),m=!k.paused)}Gt(d),Mn("single"),ft(null),X(m),!C&&!K&&(Ct(0),At(0)),q(""),o.autoplay&&h&&xt(!0,{line:h})},ln=n=>{if(le){const o=G[n];Ce((o==null?void 0:o.index)??null)}mt(n,{autoplay:!0})},To=()=>{In(n=>{const o=!n;return Ce(null),o})},Co=n=>{Ce(o=>o===n?null:n)},xt=async(n=!1,o={})=>{var m,u,v;if(P&&W){Xn();return}const d=o.line||g;if(B){const k=E.current,A=Number(d==null?void 0:d.startTime),T=Number(d==null?void 0:d.endTime);if(!(k!=null&&k.seekTo)||!Number.isFinite(A)||!C&&(!Number.isFinite(T)||T<=A)){q("Chưa sẵn sàng phát đoạn YouTube này."),Be();return}q("");try{const z=Number((m=k.getCurrentTime)==null?void 0:m.call(k))||0;(u=k.setPlaybackRate)==null||u.call(k,gt),(n||z<A||!C&&z>=T)&&(k.seekTo(A,!0),R.current=Math.floor(A)),(v=k.playVideo)==null||v.call(k),X(!0),C?(Pi(),At(Vn())):dn(d)}catch{q("Không phát được đoạn YouTube này. Hãy thử bấm Phát lại.")}Be();return}const h=b.current,y=K?x==null?void 0:x.audioUrl:d==null?void 0:d.audioUrl;if(!h||!y){Be();return}if(K){const k=Number(d==null?void 0:d.startTime),A=Number(d==null?void 0:d.endTime),T=Number(h.currentTime)||0,z=Number.isFinite(k)?Math.max(0,k):0;(n||Number.isFinite(k)&&T<k||!C&&Number.isFinite(A)&&T>=A)&&(h.currentTime=z)}else n&&(h.currentTime=0);h.playbackRate=gt,q("");try{await h.play(),ae(!1),K&&Mt(h,{followLine:!1,line:d})}catch(k){const A=k instanceof Error?k.message:"";A.toLowerCase().includes("user")||A.toLowerCase().includes("gesture")?(X(!1),ae(!0)):q("Không phát được âm thanh cho dòng này. Hãy thử nghe lại.")}Be()};f.useEffect(()=>{var o;if(P||C||!hr({studyMode:wt,line:st,isYoutubeLesson:B})||B&&!((o=E.current)!=null&&o.seekTo))return;const n=window.setTimeout(()=>{xt(!0)},Js);return()=>{window.clearTimeout(n)}},[L,g==null?void 0:g.audioUrl,g==null?void 0:g.endTime,g==null?void 0:g.startTime,C,K,B,P,x==null?void 0:x.audioUrl,x==null?void 0:x.id,st==null?void 0:st.audioUrl,wt]),f.useEffect(()=>{Q.current=xt}),f.useEffect(()=>{F.current=!1},[x==null?void 0:x.id]),f.useEffect(()=>{if(!B||!Vr||ne||P||C||F.current||!hr({studyMode:wt,line:st,isYoutubeLesson:B}))return;const n=window.setTimeout(()=>{var o;F.current||(F.current=!0,(o=Q.current)==null||o.call(Q,!0),window.clearTimeout(Ln.current),Ln.current=window.setTimeout(()=>{var h,y;const d=(y=(h=E.current)==null?void 0:h.getPlayerState)==null?void 0:y.call(h);d!==1&&d!==3&&(X(!1),It(),ae(!0))},1500))},Qs);return()=>{window.clearTimeout(n)}},[C,P,B,x==null?void 0:x.id,ne,st==null?void 0:st.endTime,st==null?void 0:st.startTime,wt,Vr]);const Ao=()=>{if(F.current=!0,B){const d=E.current;if(!(d!=null&&d.getPlayerState)){q("Trình phát YouTube chưa sẵn sàng.");return}d.getPlayerState()===1?Le():xt(!1);return}const n=b.current,o=K?x==null?void 0:x.audioUrl:g==null?void 0:g.audioUrl;!n||!o||(n.paused?xt(!1):n.pause())},Mo=n=>{!n||(n.coinsEarned||0)<=0&&(n.expGained||0)<=0||(ii({exp:n.expGained||0,coins:n.coinsEarned||0,levelUp:!!n.levelUp}),ut.current&&window.clearTimeout(ut.current),ut.current=window.setTimeout(()=>{ii(null),ut.current=null},3e3))},Io=async n=>{var h,y;if(!localStorage.getItem("token")||!(x!=null&&x.id)||!(n!=null&&n.index))return;const d=`${x.id}:${n.index}`;if(!Tn.current.has(d)){Tn.current.add(d);try{const m=await jt.saveLessonProgress(x.id,n.index,n.answer||""),u=((h=m==null?void 0:m.data)==null?void 0:h.rewards)||null;if(!u)return;if(Bn(v=>({...v,[n.index]:{exp:u.expGained||0,coins:u.coinsEarned||0}})),Mo(u),t){t(v=>v&&{...v,coins:u.totalCoins??(v.coins??0)+(u.coinsEarned||0),totalExp:u.totalExp??(v.totalExp??0)+(u.expGained||0),level:u.newLevel??v.level??1});try{const v=await Bs.me(),k=((y=v==null?void 0:v.data)==null?void 0:y.user)||(v==null?void 0:v.data)||null;if(k){t(k);return}}catch{}t(v=>v&&{...v,coins:u.totalCoins??v.coins??0,totalExp:u.totalExp??v.totalExp??0,level:u.newLevel??v.level??1})}}catch{}finally{Tn.current.delete(d)}}},Ro=async(n,o,d)=>{for(const h of o)try{await jt.saveLessonProgress(n,h.index,d[h.index]||"",{resync:!0})}catch{}},Eo=async(n,o)=>{if(!(!localStorage.getItem("token")||!(x!=null&&x.id)||!(n!=null&&n.index)||!o))try{await jt.saveSpeakingLessonProgress(x.id,n.index,{transcript:o.transcript||"",score:o.pronunciationScore,matchPercent:o.matchPercent??o.percent,pronunciationPercent:o.pronunciationPercent,feedback:o.feedback||null,aiFeedback:o.aiFeedback||null})}catch{}},qn=()=>{if(!g||P||C)return;const n=$o();if(Gn&&!n.trim())return;const o=Ti||g.exactMatch&&(O==null?void 0:O.kind)==="success";if(o&&L<et-1){mt(L+1);return}if(o&&Kn){wi();return}const d={...g,answer:n,...fe(n,g.text)};if(n!==g.answer&&Ut(h=>({...h,[g.index]:n})),Io(d),!d.exactMatch){if(Gn&&!Et){const h=za(g.text,n);Jr(y=>({...y,[g.index]:Math.max(y[g.index]||0,h+1)})),Fn(!0)}Qr(h=>({...h,[g.index]:!0})),ft({kind:"error",message:"Chưa đúng",answer:n});return}Ws(),ft({kind:"success",message:"Chính xác! Nhấn Enter để sang dòng tiếp theo."})};p.current=qn;const un=()=>{i(Gs({pathname:c.pathname,state:c.state,lesson:x}))},Zn=n=>{B&&n!==de.id&&Le(),n!=="bilingual"&&(Te.current=n),en(n),ft(null)},Jn=n=>{if(n==="speaking"){Qn("speaking");return}if(n==="bilingual"){Qn("dictation","bilingual"),Zn("bilingual");return}Qn("dictation",Te.current||kn),Zn(Te.current||kn)};function Fo(){typeof window>"u"||(Ht.current&&window.clearTimeout(Ht.current),Ht.current=window.setTimeout(()=>{ot(""),Ht.current=null},2200))}function he(){if(typeof window>"u"||!ve.current){ve.current=null;return}window.clearTimeout(ve.current),ve.current=null}const Qn=(n,o)=>{n!=="dictation"&&n!=="speaking"||(B&&Le(),hn(),Kr(n),Qe(!1),yr(),Mn("single"),o&&(en(o),o!=="bilingual"&&(Te.current=o)),ft(null),q(""),U(""),Xt(""),Ft(0),ht.current="",Pt(""),Dt(null),Fe({}),Lt(!1),n==="speaking"?(en("hard"),In(!1),ot("Ghi âm xong app sẽ nhận dạng và chấm ngay."),Fo()):(ot(""),In(!1)))},Di=()=>{Qe(!1),yr()},Li=()=>s||(!Je||ne||!x?null:e.jsx($s,{initialChoice:ir,onStart:n=>{Jn(n),Di()},onCancel:Di},x.id));function Po(n){if(typeof window>"u")return;const o=window.AudioContext||window.webkitAudioContext;if(!o){Ft(0);return}ge();const d=new o;d.state==="suspended"&&d.resume().catch(()=>{});const h=d.createMediaStreamSource(n),y=d.createAnalyser();y.fftSize=256,h.connect(y),Ve.current=d,Cn.current=h,zr.current=y;const m=new Uint8Array(y.fftSize);lt.current=0,it.current=0,On.current=0,gi([]);const u=()=>{y.getByteTimeDomainData(m);let v=0;for(const Z of m){const Bt=(Z-128)/128;v+=Bt*Bt}const k=Math.sqrt(v/m.length),A=20*Math.log10(Math.max(k,1e-6)),T=Math.max(0,Math.min(100,Math.round((A+45)/37*100)));Ft(T),performance.now()-On.current>=70&&(On.current=performance.now(),gi(Z=>[...Z.slice(-47),T]));const z=performance.now(),St=lt.current;lt.current=z;const nt=St?Math.min(Td,z-St):0;k>=Ca?it.current=Nd:it.current>0&&(it.current=Math.max(0,it.current-nt)),nt>0&&(k>=Ca||it.current>0)&&(dt.current+=nt),Xe.current=window.requestAnimationFrame(u)};u()}function ge(){var n,o,d,h;typeof window<"u"&&Xe.current&&(window.cancelAnimationFrame(Xe.current),Xe.current=null);try{(o=(n=Cn.current)==null?void 0:n.disconnect)==null||o.call(n)}catch{}Cn.current=null,zr.current=null,Ve.current&&((h=(d=Ve.current).close)==null||h.call(d),Ve.current=null),Ei(),Ft(0)}function Wi(){return"en-US"}async function Do(n){const o=String(n||"").trim();if(!(!o||fi)&&Hn.current){mi(o);try{await Hn.current.play(o,Wi())}finally{mi("")}}}function Lo(n="",o=""){const d=String(n||"").toLowerCase();return d.includes("quota")||d.includes("websocket error code: 1007")||d.includes("code: 1007")?"Máy chủ chấm phát âm đã hết lượt. Hãy nhắn quản trị viên nâng quota rồi thử lại.":d.includes("not configured")||d.includes("chua duoc cau hinh")?"Máy chủ chấm phát âm chưa được cấu hình.":d.includes("khong nhan duoc giong noi")||d.includes("no speech")?"Không nhận được giọng nói trong file ghi âm. Hãy ghi lại gần mic hơn, nói rõ hơn.":o}async function pn(n=[],{timeoutMs:o=0}={}){const d=an.current,h=Array.from(new Set((n||[]).map(ee).filter(Boolean))).filter(u=>!Object.prototype.hasOwnProperty.call(d,u));if(!h.length)return;const y=[];for(let u=0;u<h.length;u+=Aa)y.push(h.slice(u,u+Aa));const m=Promise.all(y.map(u=>jt.getSpeakingWordIpa(u).then(v=>{var T;const k=((T=v==null?void 0:v.data)==null?void 0:T.entries)||{},A={...an.current};u.forEach(z=>{A[z]=k[z]||null}),an.current=A,po(A)}).catch(()=>{})));if(o>0){let u=null;await Promise.race([m,new Promise(v=>{u=window.setTimeout(v,o)})]),window.clearTimeout(u)}else await m}function We(n=ht.current,o=null){var Z;const d=String(n||"").trim();if(Pt(d),!g){Dt(null);return}const h=(o==null?void 0:o.pronunciation)||null,y=Wc(g.text,d,h),m=Bc(o),u=m&&y&&((Z=o==null?void 0:o.score)==null?void 0:Z.provider)==="azure"?o.score:m&&y&&(o==null?void 0:o.provider)==="azure"?o:null,v=m&&y?h:null,k=d?Mr(d,g.text):{percent:0,exactMatch:!1},A=Xc({referenceText:g.text,referenceIpa:g.ipa||"",transcript:d,pronunciation:v}),z=Sa({referenceText:g.text,referenceIpa:g.ipa||"",transcript:d,entries:an.current}).percent,nt={...{...(u==null?void 0:u.provider)==="azure"?u:{},percent:z,matchPercent:k.percent,pronunciationPercent:z,pronunciationScore:Math.round(z)/10,exactMatch:k.exactMatch},feedback:A,pronunciation:v,aiFeedback:(o==null?void 0:o.aiFeedback)||null};Dt(nt),Fe(Bt=>({...Bt,[g.index]:{...nt,transcript:d}})),Eo(g,{...nt,transcript:d})}async function Wo(n){var o,d,h,y;if(!n)return!1;Lt(!0),ot("Đang chấm phát âm..."),U("");try{const m=String(ht.current||"").trim(),u=await jt.transcribeSpeakingAudio(n,(g==null?void 0:g.text)||"",Wi(),m),v=String(((o=u==null?void 0:u.data)==null?void 0:o.text)||"").trim();if(!v)return!1;const k=Lc({streamTranscript:m,backendTranscript:v,referenceText:(g==null?void 0:g.text)||""}),A=k.source==="backend"?u==null?void 0:u.data:{...u==null?void 0:u.data,text:k.transcript,aiFeedback:null};return ht.current=k.transcript,U(""),await pn(Nt(k.transcript),{timeoutMs:2500}),We(k.transcript,A),!0}catch(m){if(!String(ht.current||"").trim()){const u=(d=m==null?void 0:m.response)==null?void 0:d.status,v=Lo(((y=(h=m==null?void 0:m.response)==null?void 0:h.data)==null?void 0:y.message)||(m==null?void 0:m.message)||"");U(u===401||u===403?"Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại rồi ghi âm.":u===413?"File ghi âm quá lớn. Hãy ghi âm ngắn hơn rồi thử lại.":v||"Máy chủ chưa chép được lời. App đang thử nhận dạng ngay trên trình duyệt.")}return!1}finally{Lt(!1),ot("")}}async function Bo(n){if(!n)return!1;ot("Máy chủ không trả lời, đang nhận dạng bằng Whisper trên trình duyệt...");try{const o=await gd(n,{onStatus:ot}),d=String((o==null?void 0:o.text)||"").trim();return d?(ht.current=d,Pt(d),U(""),await pn(Nt(d),{timeoutMs:2500}),We(d,null),!0):!1}catch{return U("Chưa nhận được giọng nói trong file ghi âm. Hãy ghi lại gần mic hơn, nói to và rõ hơn."),!1}}async function zo(n){if(Lt(!0),ot("Đang nhận dạng giọng nói..."),await new Promise(h=>{typeof window<"u"?window.setTimeout(h,250):h()}),await Wo(n)){Lt(!1),ot("");return}await Bo(n)||We("",null),Lt(!1),ot("")}async function Bi(){var n;if(!W){if(typeof navigator>"u"||!((n=navigator.mediaDevices)!=null&&n.getUserMedia)||typeof MediaRecorder>"u"){U("Trình duyệt chưa hỗ trợ ghi âm. Hãy thử Chrome hoặc Edge mới hơn.");return}try{Xn();const o=await navigator.mediaDevices.getUserMedia({audio:!0}),d=new MediaRecorder(o);pt.current=o,Ye.current=[],ht.current="",Xt(""),Pt(""),Dt(null),g&&Fe(h=>{const y={...h};return delete y[g.index],y}),Lt(!1),Ft(0),U(""),Po(o),ot("Đang ghi âm. Bấm Dừng ghi âm để chấm phát âm."),d.ondataavailable=h=>{var y;((y=h.data)==null?void 0:y.size)>0&&Ye.current.push(h.data)},d.onstop=()=>{he(),ge(),o.getTracks().forEach(v=>v.stop()),pt.current===o&&(pt.current=null);const h=ke.current?Date.now()-ke.current:0,y=Se.current||od(h);ke.current=0,Se.current=!1;const m=Ye.current;if(Ye.current=[],Ie(!1),y){U(ja),Xt(""),We();return}if(!m.length){U("Chưa có dữ liệu ghi âm. Hãy thử ghi lại."),We();return}const u=new Blob(m,{type:d.mimeType||"audio/webm"});Xt(URL.createObjectURL(u)),zo(u)},d.onerror=()=>{ge(),o.getTracks().forEach(h=>h.stop()),pt.current===o&&(pt.current=null),Ie(!1),Ft(0),U("Không ghi âm được. Kiểm tra quyền micro rồi thử lại.")},ye.current=d,ke.current=Date.now(),Se.current=!1,he(),ve.current=window.setTimeout(()=>{Se.current=!0,U(ja),hn()},qa+250),d.start(),Ie(!0)}catch{he(),ke.current=0,Se.current=!1,ge(),Ie(!1),Ft(0),U("Không mở được micro. Kiểm tra quyền truy cập micro rồi thử lại.")}}}function hn(){const n=ye.current;if(!n||n.state==="inactive"){he(),ge(),pt.current&&(pt.current.getTracks().forEach(o=>o.stop()),pt.current=null),Ie(!1);return}he(),n.stop()}function _o(){if(!Vt)return;new Audio(Vt).play().catch(()=>{U("Không phát lại được ghi âm này. Hãy thử ghi lại.")})}function tr(){mt(L+1,{autoplay:!0})}const $o=()=>g?Gn?g.answer||"":wc(g.text,at,Ba(g.text,g.answer),{revealedWordMap:je[g.index],revealAll:re[g.index]}):"",Oo=n=>{g&&(ft(null),Fn(!1),re[g.index]&&Ze(o=>{const d={...o};return delete d[g.index],d}),Ut(o=>({...o,[g.index]:n})))},Be=()=>{if(P||C)return;const n=()=>{var o;(o=l.current)==null||o.focus({preventScroll:!0})};typeof window<"u"&&typeof window.requestAnimationFrame=="function"?window.requestAnimationFrame(n):n()};f.useEffect(()=>{P||C||!ue.length||Be()},[g==null?void 0:g.index,P,C,ue.length,at]);const Ho={maxWidth:1660,margin:"0 auto",display:"flex",flexDirection:"column",gap:10},gn={background:"var(--panel, white)",border:"1px solid rgba(148,163,184,.18)",borderRadius:16,padding:12,boxShadow:"0 14px 30px rgba(15,23,42,.05)"},Uo=Zt?{display:"flex",alignItems:"flex-start",gap:0}:{display:"grid",gridTemplateColumns:C?"minmax(0, 1fr)":"minmax(360px, 1fr) minmax(340px, .92fr) minmax(340px, .88fr)",gap:12,alignItems:"start",...C?{maxWidth:1120,width:"100%",margin:"0 auto"}:null},er=n=>Zt?{flex:`${Math.max(n,0)} 1 0%`,minWidth:0}:null,Go={...gn,width:"100%",justifySelf:"stretch"},Ko={...gn,width:"100%",justifySelf:"stretch"},Yo={...gn,width:"100%",justifySelf:"stretch",background:"var(--dt-transcript-panel, var(--panel, white))",borderColor:"var(--dt-transcript-panel-border, rgba(148,163,184,.18))",boxShadow:"var(--dt-transcript-panel-shadow, 0 14px 30px rgba(15,23,42,.05))"},nr={width:"100%",aspectRatio:"16 / 9",maxHeight:"min(64vh, 680px)",borderRadius:16,overflow:"hidden",background:"#0F172A"},zi={width:"100%",height:"100%",maxHeight:"min(64vh, 680px)",display:"block",objectFit:"contain",background:"#0F172A"},Vo={display:"flex",flexDirection:"column",alignItems:"stretch",gap:14},Xo={display:"flex",justifyContent:"space-between",alignItems:"center",gap:10},qo={width:"100%",minWidth:0},Zo={display:"flex",flexDirection:"column",gap:12,alignItems:"stretch",marginTop:14},Jo={marginTop:10,padding:0,borderRadius:0,background:"transparent",border:"none"},Qo={display:"flex",flexDirection:"column",gap:10},ts={padding:0,borderRadius:0,border:"none",background:"transparent"},es={width:"100%",minHeight:92,resize:"vertical",border:"1px solid rgba(14,165,233,.28)",borderRadius:10,background:"#FFFFFF",color:"#0F172A",padding:"12px 14px",fontSize:20,fontWeight:600,lineHeight:1.6,fontFamily:"inherit",outline:"none"},ns={display:"flex",flexWrap:"wrap",gap:10,alignItems:"center",marginTop:12,color:"var(--text-light, #64748b)",fontSize:12,fontWeight:700},_i={display:"inline-flex",alignItems:"center",padding:"3px 7px",borderRadius:8,background:"#EEF2FF",border:"1px solid #C7D2FE",color:"#3730A3",fontSize:11,fontWeight:900,lineHeight:1},rs={display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,marginTop:12},is={flex:"1 1 240px",minWidth:0,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},as={display:"flex",justifyContent:"flex-end",flexWrap:"wrap",gap:8,flex:"0 0 auto"},os={...vn,flex:"0 0 auto",minWidth:104,background:"#16A34A",color:"white"},ss={...vn,flex:"0 0 auto",minWidth:104,background:"#DCFCE7",color:"#166534",border:"1px solid #86EFAC"},rr={display:"flex",alignItems:"center",justifyContent:"flex-end",gap:8,minWidth:0,flexWrap:"nowrap"},ir=V==="speaking"?"speaking":C?"bilingual":"dictation",$i={border:"1px solid rgba(148,163,184,.28)",borderRadius:12,background:"#FFFFFF",color:"#0F172A",minHeight:40,padding:"0 10px",font:"inherit",fontSize:13,fontWeight:800},cs={...$i,width:136,minHeight:42,padding:"0 12px",background:"var(--dt-mode-select-bg, #FFFFFF)",color:"var(--dt-mode-select-text, #0F172A)",borderColor:"var(--dt-mode-select-border, rgba(148,163,184,.34))",boxShadow:"none"},Oi=C?"min(38vh, 320px)":112,ds={position:"relative",display:"flex",flexDirection:"column",gap:C?7:5,maxHeight:C?"min(34vh, 300px)":"72vh",overflowY:"auto",overflowAnchor:"none",paddingRight:2,paddingBottom:Oi,scrollPaddingBottom:Oi},ls={margin:0,color:"var(--dt-transcript-text, #0F172A)",fontSize:C?12:11,fontWeight:C?800:700,lineHeight:1.35},us={...Bd,fontSize:C?11:10,lineHeight:1.3},ps={gridTemplateColumns:Me?"minmax(0, 1.35fr) minmax(340px, .65fr)":"minmax(0, 1fr) minmax(380px, .78fr)"},Hi={...nr,position:"relative",borderRadius:14,maxHeight:Me?"min(58vh, 640px)":"min(42vh, 440px)"},hs={...zi,maxHeight:Me?"min(58vh, 640px)":"min(42vh, 440px)"},gs={display:"flex",flexDirection:"column",alignItems:"stretch",gap:8,minHeight:0,overflowY:"auto",overscrollBehavior:"contain",paddingRight:4,maxHeight:"calc(100vh - 150px)"},Ui=n=>!!(n&&(n.exactMatch||re[n.index])),Gi=n=>e.jsx("div",{className:`dt-column-splitter ${En===n?"is-dragging":""}`.trim(),role:"separator","aria-orientation":"vertical","aria-label":n===1?"Kéo để chỉnh bề rộng vùng video":"Kéo để chỉnh bề rộng bản chép",title:"Kéo để chỉnh bề rộng · nhấn đúp để về mặc định",tabIndex:0,onPointerDown:ko(n),onDoubleClick:()=>nn({...Qt}),onKeyDown:o=>{o.key==="ArrowLeft"?(o.preventDefault(),vi(n,-2)):o.key==="ArrowRight"&&(o.preventDefault(),vi(n,2))},children:e.jsx("span",{className:"dt-column-splitter-grip","aria-hidden":"true"})},`dt-column-splitter-${n}`),fs=()=>e.jsxs("button",{type:"button",className:"dt-transcript-rail",onClick:vo,title:"Mở lại bản chép",children:[e.jsxs("span",{className:"dt-transcript-rail-percent",children:[ji,"%"]}),e.jsx("span",{className:"dt-transcript-rail-label",children:"Bản chép"})]}),Ki=(n,o=null)=>e.jsxs("aside",{className:n,style:{...Yo,...o||{}},children:[e.jsxs("div",{className:"dt-transcript-header",style:{display:"grid",gridTemplateColumns:"1fr auto",alignItems:"center",gap:10,marginBottom:11},children:[e.jsx("h2",{style:{margin:0,color:"var(--dt-transcript-heading, var(--text, #0f172a))",fontSize:16},children:"Bản chép"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[C&&e.jsx("button",{type:"button",onClick:To,title:le?"Hiện toàn bộ bản dịch":"Ẩn bản dịch",style:{border:"none",borderRadius:9,padding:"5px 10px",background:"var(--dt-transcript-chip-bg, #F1F5F9)",color:"var(--dt-transcript-muted, #64748B)",fontSize:11,fontWeight:700,cursor:"pointer"},children:le?"Hiện":"Ẩn"}),e.jsxs("span",{style:{padding:"5px 9px",borderRadius:11,background:"var(--dt-transcript-chip-bg, #FFFFFF)",border:"1px solid var(--dt-transcript-chip-border, rgba(148,163,184,.22))",color:"var(--dt-transcript-text, #0F172A)",fontSize:11,fontWeight:800},children:[ji,"%"]})]})]}),e.jsx("div",{ref:w,className:"dt-transcript-list",style:ds,children:G.map((d,h)=>{const y=h===L,m=!!d.exactMatch,u=Wn[d.index],v=!!d.translation&&(C&&!le||le&&qr===d.index||Ui(d));return e.jsxs("div",{className:`dt-transcript-line ${y?"is-active":""} ${m?"is-done":""}`.trim(),ref:k=>{k?S.current.set(d.index,k):S.current.delete(d.index)},role:"button",tabIndex:0,"aria-current":y?"true":void 0,onClick:()=>ln(h),onKeyDown:k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),ln(h))},children:[e.jsx("span",{className:`dt-transcript-status ${m?"is-done":y?"is-active":"is-pending"}`,"aria-hidden":"true",children:m&&e.jsx("svg",{viewBox:"0 0 24 24",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"3.4",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M20 6 9 17l-5-5"})})}),e.jsxs("div",{className:"dt-transcript-content",children:[e.jsxs("div",{className:"dt-transcript-meta",children:[e.jsxs("span",{className:"dt-transcript-index",children:["#",h+1]}),y&&e.jsx("span",{className:"dt-transcript-active-badge",children:"ĐANG HỌC"}),le&&d.translation&&e.jsx("button",{type:"button",className:"dt-transcript-translation-toggle",onClick:k=>{k.stopPropagation(),Co(d.index)},title:qr===d.index?"Ẩn bản dịch câu này":"Xem bản dịch câu này",children:e.jsx(bd,{})}),m&&!!u&&e.jsxs("span",{className:"dt-transcript-rewards",children:[u.exp>0&&e.jsxs("span",{style:Ea,children:["+",u.exp," EXP"]}),u.coins>0&&e.jsxs("span",{style:{...Ea,...Wd,display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ta,{size:13}),e.jsxs("span",{children:["+",u.coins]})]})]})]}),e.jsx("p",{className:"dt-transcript-line-text",style:ls,children:kc(d.text,at,{solved:Ui(d)})}),v&&e.jsx("p",{className:"dt-transcript-line-translation",style:us,children:d.translation})]})]},`line-${d.index}`)})})]}),ms=()=>e.jsxs("aside",{className:"dt-speaking-transcript-card sh-rail","aria-label":"Bản chép",children:[e.jsxs("div",{className:"sh-rail-head",children:[e.jsx("h2",{className:"sh-rail-title",children:"Phụ đề"}),e.jsxs("div",{className:"sh-rail-tools",children:[e.jsxs("button",{type:"button",className:"sh-eye-btn",onClick:()=>ai(n=>!n),"aria-pressed":se,title:se?"Ẩn phiên âm IPA trong bản chép":"Hiện phiên âm IPA trong bản chép",children:[e.jsx(mr,{}),"phiên âm"]}),e.jsxs("button",{type:"button",className:"sh-eye-btn",onClick:()=>oi(n=>!n),"aria-pressed":ce,title:ce?"Ẩn nghĩa tiếng Việt":"Hiện nghĩa tiếng Việt",children:[e.jsx(mr,{}),"bản dịch"]}),e.jsxs("span",{className:"sh-rail-percent",title:"Tiến độ bài",children:[Math.min(L+1,et)," / ",et]})]})]}),e.jsx("div",{className:"sh-rail-progress",role:"progressbar","aria-label":"Tiến độ bài","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Ni,children:e.jsx("span",{style:{width:`${Ni}%`}})}),e.jsx("div",{ref:w,className:"dt-speaking-transcript-list",style:gs,children:G.map((n,o)=>{const d=o===L,h=Un[n.index]||null,y=h?h.percent>=80?"good":h.percent>=50?"mid":"low":"";return e.jsxs("div",{ref:m=>{m?S.current.set(n.index,m):S.current.delete(n.index)},className:`dt-speaking-transcript-line dt-transcript-line ${d?"is-active":""} ${h?"is-done":""}`.replace(/\s+/g," ").trim(),role:"button",tabIndex:0,"aria-current":d?"true":void 0,onClick:()=>ln(o),onKeyDown:m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),ln(o))},children:[e.jsxs("div",{className:"sh-line-head",children:[e.jsxs("strong",{className:"sh-line-index",children:["#",n.index]}),h?e.jsxs("span",{className:"dt-speaking-line-score","data-band":y,title:h.transcript?`Bạn đã nói: ${h.transcript}`:void 0,children:[e.jsx("span",{className:"dt-speaking-line-pron-score",children:h.percent>=80?"✓":`${Sd(h)}/10`}),e.jsxs("span",{children:[h.percent,"%"]})]}):d&&tt?e.jsx("span",{className:"dt-speaking-line-score","aria-label":"Đang chấm",children:e.jsxs("span",{className:"dt-speaking-score-dots","aria-hidden":"true",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]})}):null]}),e.jsx("p",{className:"dt-speaking-transcript-text dt-transcript-line-text",children:n.text}),se&&e.jsxs("p",{className:"dt-speaking-transcript-ipa",children:[e.jsx("span",{className:"dt-speaking-transcript-label",children:"IPA"}),n.ipa||be(n.text)]}),ce&&n.translation&&e.jsxs("p",{className:"dt-speaking-transcript-translation dt-transcript-line-translation",children:[e.jsx("span",{className:"dt-speaking-transcript-label",children:"Nghĩa"}),n.translation]})]},`speaking-line-${n.index}`)})})]}),xs=(n="compact")=>{const d=n==="popup"?78:34;return Array.from({length:vd}).map((h,y)=>{const m=bo[y],u=m!==void 0,v=u?Math.max(3,Math.round(Math.min(100,m)/100*d)):3;return e.jsx("span",{className:`dt-speaking-wave-bar ${u?"is-filled":""}`,style:{height:`${v}px`}},`speaking-wave-${n}-${y}`)})};f.useEffect(()=>{if(!P||wt!=="single")return;const n=o=>{var h,y,m;const d=(y=(h=o.target)==null?void 0:h.tagName)==null?void 0:y.toLowerCase();if(!(["input","textarea","select","button","a"].includes(d)||(m=o.target)!=null&&m.isContentEditable)&&!(o.metaKey||o.ctrlKey||o.altKey||o.repeat)){if(o.code==="Space"){if(o.preventDefault(),W)return;Yi();return}if(o.key==="ArrowLeft"){o.preventDefault(),!W&&!tt&&mt(L-1,{autoplay:!0});return}if(o.key==="ArrowRight"){o.preventDefault(),!W&&!tt&&mt(L+1,{autoplay:!0});return}(o.key==="r"||o.key==="R")&&(o.preventDefault(),W?hn():tt||Bi())}};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)});function bs(){on(!0),xt(!0)}function Yi(){if(vt){Xn();return}on(!0),xt(!1)}function ys(){const n=xr.indexOf(gt),o=xr[(n+1)%xr.length]||1;Yr(o)}const ws=()=>{const n=mo||vt||!!qt||Object.keys(Un).length>0,o=L>0,d=L<et-1,h=W||tt,y=(Number(g==null?void 0:g.startTime)||0)+(Number(Dn)||0),m=Math.max(0,...G.map(u=>Number(u.endTime)||0));return e.jsxs("section",{className:"dt-speaking-practice sh-page","data-large-video":Me?"true":"false","data-rail-hidden":_n?"false":"true",children:[Li(),e.jsxs("header",{className:"sh-topbar",children:[e.jsx("button",{type:"button",className:"dt-speaking-back-button sh-round-btn sh-topbar-btn",onClick:un,"aria-label":"Quay lại",title:"Quay lại",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19 12H5"}),e.jsx("path",{d:"m12 19-7-7 7-7"})]})}),e.jsx("div",{className:"dt-mode-picker sh-topbar-modes",style:rr,children:e.jsx(Ta,{value:ir,onChange:Jn})}),e.jsxs("div",{className:"sh-settings",children:[e.jsx("button",{type:"button",className:`sh-round-btn sh-topbar-btn ${$n?"is-open":""}`,onClick:()=>pi(u=>!u),"aria-expanded":$n,"aria-controls":"sh-settings-panel","aria-label":"Cài đặt",title:"Cài đặt",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"3"}),e.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]})}),$n&&e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"sh-settings-backdrop","aria-label":"Đóng cài đặt",onClick:()=>pi(!1)}),e.jsxs("div",{id:"sh-settings-panel",className:"sh-settings-panel",role:"dialog","aria-label":"Cài đặt",children:[e.jsx("strong",{className:"sh-settings-title",children:"Cài đặt"}),e.jsxs("p",{className:"sh-settings-row","aria-label":`Đã luyện ${wn(li)}`,children:[e.jsx("span",{children:"Đã luyện"}),e.jsx("b",{children:wn(li)})]}),e.jsxs("label",{className:"sh-switch",children:[e.jsx("input",{type:"checkbox",checked:_n,onChange:u=>fo(u.target.checked)}),e.jsx("span",{className:"sh-switch-track","aria-hidden":"true"}),"Hiện bản chép"]}),B&&e.jsxs("label",{className:"sh-switch",children:[e.jsx("input",{type:"checkbox",checked:si,onChange:u=>ho(u.target.checked)}),e.jsx("span",{className:"sh-switch-track","aria-hidden":"true"}),"Tự động dừng"]}),e.jsxs("label",{className:"sh-switch sh-settings-desktop",children:[e.jsx("input",{type:"checkbox",checked:Me,onChange:u=>uo(u.target.checked)}),e.jsx("span",{className:"sh-switch-track","aria-hidden":"true"}),"Video kích thước lớn"]}),e.jsxs("button",{type:"button",className:"sh-settings-row",onClick:ys,children:[e.jsx("span",{children:"Tốc độ phát"}),e.jsxs("b",{children:[gt,"x"]})]}),e.jsxs("ul",{className:"sh-shortcuts-list sh-settings-desktop",children:[e.jsxs("li",{children:[e.jsx("span",{children:"Phát / dừng"}),e.jsx("kbd",{children:"Space"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Câu trước / sau"}),e.jsxs("span",{children:[e.jsx("kbd",{children:"←"})," ",e.jsx("kbd",{children:"→"})]})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Ghi âm / dừng ghi"}),e.jsx("kbd",{children:"R"})]})]})]})]})]})]}),e.jsxs("div",{className:"sh-body",style:ps,children:[e.jsxs("article",{className:"dt-speaking-stage sh-stage",children:[B?e.jsxs("div",{className:"dt-speaking-media-frame sh-media",style:Hi,children:[e.jsx("div",{id:_.current,style:{width:"100%",height:"100%"}}),W&&e.jsx("div",{className:"dt-speaking-recording-media-blocker",children:"Đang ghi âm"})]}):Vi(Hi,hs),e.jsxs("div",{className:"sh-sentence-card",children:[e.jsxs("div",{className:"sh-sentence-tabs",children:[e.jsx("button",{type:"button",className:`sh-sentence-tab ${ce?"is-on":""}`,"aria-pressed":ce,onClick:()=>oi(u=>!u),children:"Dịch nghĩa"}),e.jsx("button",{type:"button",className:`sh-sentence-tab ${se?"is-on":""}`,"aria-pressed":se,onClick:()=>ai(u=>!u),children:"Phiên âm"})]}),e.jsx(Ec,{words:So,showIpa:se,translation:g.translation,showTranslation:ce})]}),e.jsxs("div",{className:"sh-record-card",children:[e.jsxs("div",{className:"sh-record-main",children:[e.jsx("button",{type:"button",className:`sh-record-mic ${W?"is-recording":""}`.trim(),onClick:W?hn:Bi,disabled:tt,"aria-pressed":W,"aria-label":W?"Dừng ghi âm":"Ghi âm",children:W?e.jsx(_t,{type:"pause"}):e.jsx(yd,{size:26})}),e.jsxs("div",{className:"sh-record-text",children:[e.jsx("strong",{children:W?"Đang ghi âm…":Vt||qt?"Ghi âm lại":"Bắt đầu ghi âm"}),e.jsx("span",{children:W?"Bấm lần nữa để dừng và chấm":tt?"Đang chấm phát âm…":"Tối đa 30 giây"})]})]}),e.jsxs("div",{className:"sh-record-actions",children:[e.jsxs("button",{type:"button",className:"sh-outline-btn",onClick:()=>{on(!0),xt(!0)},disabled:!De||W,children:[e.jsx(Fa,{}),"Nghe mẫu"]}),e.jsxs("button",{type:"button",className:"sh-outline-btn",onClick:_o,disabled:!Vt||W,children:[e.jsx(_t,{type:"play"}),"Nghe lại"]})]})]}),(W||tt||Re)&&e.jsxs("div",{className:"dt-speaking-wave-card dt-speaking-wave-card-compact","data-active":W||tt?"true":"false","aria-live":"polite",children:[e.jsx("div",{className:"dt-speaking-waveform","aria-label":W?"Đang ghi âm phát âm":"Đang xử lý ghi âm phát âm",children:xs("compact")}),e.jsxs("div",{className:"dt-speaking-wave-caption",children:[e.jsx("span",{children:W?"Đang ghi âm":tt?"Đang chấm phát âm":"Nhận dạng lời nói"}),(W||tt)&&e.jsxs("strong",{children:[xo,"%"]})]}),e.jsxs("p",{style:{margin:"8px 0 0",color:"var(--speaking-text)",fontSize:12,lineHeight:1.45,fontWeight:600},children:["App nghe được: ",Ee||"Bắt đầu nói theo câu mẫu để app hiện lời bạn nói ở đây."]}),Re&&e.jsx("p",{style:{margin:"6px 0 0",color:"var(--speaking-muted)",fontSize:11,lineHeight:1.45,fontWeight:600},children:Re})]}),tt&&e.jsxs("div",{className:"dt-speaking-processing-indicator","aria-label":"Đang chấm phát âm",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{"aria-hidden":"true"})]}),qt&&Mi&&e.jsxs(e.Fragment,{children:[e.jsx(ad,{report:Mi,percent:qt.percent,aiFeedback:qt.aiFeedback,onListenWord:Do,listeningWord:fi}),e.jsx("p",{className:"sh-heard-line",children:Ee?e.jsxs(e.Fragment,{children:["Máy nghe được: ",e.jsx("q",{children:Ee})]}):"Chưa nhận dạng được lời nói. Hãy ghi lại gần mic hơn."})]}),Re&&!tt&&e.jsx("p",{className:"sh-heard-line",children:Re}),(Ae||hi)&&e.jsx("div",{className:"sh-error",role:"alert",children:hi||Ae}),e.jsxs("div",{className:"sh-action-row",children:[e.jsx("button",{type:"button",className:"sh-outline-btn",onClick:()=>mt(L-1,{autoplay:!0}),disabled:!o||h,children:"Câu trước"}),e.jsx("button",{type:"button",className:"sh-outline-btn",onClick:tr,disabled:!d||h,children:"Bỏ qua"}),e.jsxs("button",{type:"button",className:"sh-primary-btn is-next",onClick:tr,disabled:!d||h,children:["Tiếp theo",e.jsx(_t,{type:"next"})]})]})]}),_n&&ms()]}),e.jsxs("div",{className:"sh-player-bar",children:[e.jsx("div",{className:"sh-player-progress","aria-hidden":"true",children:e.jsx("span",{style:{width:`${m?Math.min(100,y/m*100):0}%`}})}),e.jsxs("div",{className:"sh-player-row",children:[e.jsxs("span",{className:"sh-player-time",children:[wn(y)," / ",wn(m)]}),e.jsxs("div",{className:"sh-player-buttons",children:[e.jsx("button",{type:"button",className:"sh-round-btn",onClick:()=>mt(L-1,{autoplay:!0}),disabled:!o||h,"aria-label":"Câu trước",title:"Câu trước (←)",children:e.jsx(_t,{type:"prev"})}),e.jsx("button",{type:"button",className:"sh-round-btn",onClick:()=>{on(!0),xt(!0)},disabled:!De||W,"aria-label":"Nghe lại câu mẫu",title:"Nghe lại câu mẫu",children:e.jsx(_t,{type:"replay"})}),e.jsx("button",{type:"button",className:"sh-round-btn is-main",onClick:n?Yi:bs,disabled:!De||W,"aria-label":vt?"Dừng":"Phát",title:vt?"Dừng (Space)":"Phát (Space)",children:e.jsx(_t,{type:vt?"pause":"play"})}),e.jsx("button",{type:"button",className:`sh-round-btn ${zn?"is-on":""}`,onClick:()=>go(u=>!u),"aria-pressed":zn,"aria-label":"Lặp lại câu này",title:"Lặp lại câu này",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"m17 2 4 4-4 4"}),e.jsx("path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}),e.jsx("path",{d:"m7 22-4-4 4-4"}),e.jsx("path",{d:"M21 13v1a4 4 0 0 1-4 4H3"})]})}),e.jsx("button",{type:"button",className:"sh-round-btn",onClick:tr,disabled:!d||h,"aria-label":"Câu tiếp theo",title:"Câu tiếp theo (→)",children:e.jsx(_t,{type:"next"})})]})]})]})]})},ks=n=>{ft(null),Ne(o=>({...o,[g.index]:{...o[g.index]||{},[n]:!0}}))},vs=()=>e.jsxs("button",{type:"button",className:`dt-hints-toggle ${Et?"is-on":""}`.trim(),role:"switch","aria-checked":Et,onClick:()=>io(n=>!n),title:Et?"Tắt gợi ý":"Bật gợi ý",children:[e.jsx("span",{className:"dt-hints-toggle-track","aria-hidden":"true",children:e.jsx("span",{className:"dt-hints-toggle-thumb"})}),e.jsx("span",{children:"Gợi ý"})]}),Ss=()=>{const n=so[g.index]||0;if(!n||!lo)return null;const o=bc(g.text,{answer:g.answer,revealCount:n});return e.jsx("div",{className:"dt-prefix-check",children:o.map((d,h)=>e.jsx("span",{className:d.matched?"is-matched":d.revealed?"is-revealed":"is-hidden",children:d.matched||d.revealed?d.value:d.masked},`prefix-${g.index}-${h}`))})},js=()=>e.jsx("div",{className:"dt-hint-row",children:ue.map((n,o)=>n.type!=="word"?null:e.jsx("button",{type:"button",className:`dt-hint-token ${n.hintRevealed?"is-revealed":""} ${n.hintProgress?"is-progress":""}`.replace(/\s+/g," ").trim(),onClick:()=>ks(n.wordIndex),"aria-label":n.hintRevealed?`Gợi ý từ ${n.wordIndex+1}`:`Hiện gợi ý từ ${n.wordIndex+1}`,title:n.hintRevealed?void 0:"Bấm để hiện từ này",children:n.hintDisplay},`hint-${g.index}-${n.wordIndex}-${o}`))}),Ns=()=>e.jsxs("div",{style:Qo,children:[Et&&e.jsx("div",{className:"dt-hint-panel dt-hard-hint-panel",style:Jo,children:js()}),e.jsxs("div",{className:"dt-hard-answer-box",style:ts,children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,marginBottom:8},children:[e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8,color:"#0EA5E9",fontSize:12,fontWeight:700,letterSpacing:".04em",textTransform:"uppercase",lineHeight:1.2},children:["Gõ những gì bạn nghe được",e.jsxs("span",{className:"dt-answer-progress-count",children:[L+1,"/",et]})]}),vs()]}),e.jsx("textarea",{className:"dt-hard-answer-textarea",ref:l,"aria-label":"Gõ những gì bạn nghe được",value:g.answer||"",onChange:n=>Oo(n.target.value),onKeyDown:n=>{if(!n.nativeEvent.isComposing&&n.key==="Enter"&&!n.shiftKey){if(n.repeat){n.preventDefault();return}n.preventDefault(),n.stopPropagation(),qn()}},spellCheck:!1,autoComplete:"off",placeholder:"Gõ câu trả lời của bạn ở đây...",style:es}),!Et&&Ss()]})]}),Vi=(n=nr,o=zi)=>{const d=K?x.audioUrl:g.audioUrl||g.index,h=(sn||K?x.audioUrl:g.audioUrl)||void 0,y={key:d,ref:b,preload:"metadata",src:h,onLoadedMetadata:m=>{m.currentTarget.playbackRate=gt,R.current=Math.floor(m.currentTarget.currentTime||0),K?Mt(m.currentTarget,{followLine:!1}):Jt(m.currentTarget),q("")},onPlay:m=>{m.currentTarget.playbackRate=gt,R.current=Math.floor(m.currentTarget.currentTime||0),K?Mt(m.currentTarget,{followLine:!1}):Jt(m.currentTarget),q(""),X(!0)},onPause:m=>{K?Mt(m.currentTarget,{followLine:!1}):Jt(m.currentTarget),X(!1)},onEnded:m=>{K?Mt(m.currentTarget):Jt(m.currentTarget),X(!1)},onSeeked:m=>{R.current=Math.floor(m.currentTarget.currentTime||0),K?Mt(m.currentTarget):Jt(m.currentTarget)},onTimeUpdate:m=>{const u=m.currentTarget;cn(u,R),K?Mt(u):Jt(u)},onError:()=>{X(!1),q(sn?"File video đang lỗi hoặc không tồn tại trên máy chủ.":"File âm thanh đang lỗi hoặc không tồn tại trên máy chủ.")}};return sn?e.jsxs("div",{className:"dt-direct-video-frame",style:n,children:[e.jsx("video",{...y,className:"dt-direct-video-player",controls:!W,playsInline:!0,src:(sn?x.audioUrl:void 0)||void 0,style:o}),P&&W&&e.jsx("div",{className:"dt-speaking-recording-media-blocker",children:"Đang ghi âm"})]}):e.jsx("audio",{...y})};return ne?e.jsx(Ls,{label:"Đang tải bài nghe..."}):Ur||!x?e.jsx("div",{style:{minHeight:"60vh",display:"grid",placeItems:"center"},children:Ur||"Không tìm thấy bài nghe."}):e.jsxs("div",{className:"dt-practice-page-frame",style:{minHeight:"100%",padding:24,background:"var(--bg, #f8fafc)"},children:[oe&&e.jsxs("div",{style:Pd,children:[e.jsx("style",{children:`
                        @keyframes dt-reward-pop {
                            from { opacity: 0; transform: translateX(10px) scale(0.95); }
                            to { opacity: 1; transform: translateX(0) scale(1); }
                        }
                        body.dark-mode .dt-reward-pill {
                            background: rgba(23, 32, 51, 0.92) !important;
                            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35) !important;
                        }
                    `}),oe.exp>0&&e.jsxs("div",{className:"dt-reward-pill",style:wr,children:["+",oe.exp," EXP"]}),oe.coins>0&&e.jsxs("div",{className:"dt-reward-pill",style:{...wr,...Dd,display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ta,{size:13})," ",e.jsxs("span",{children:["+",oe.coins]})]}),oe.levelUp&&e.jsx("div",{className:"dt-reward-pill",style:{...wr,...Ld},children:"Lên cấp"})]}),e.jsxs("div",{style:Ho,children:[e.jsx("style",{children:`
                    /* ── Công tắc gợi ý ── */
                    /* ── Hang o goi y ──
                       Moi tu mot o; noi dung la chuoi cham voi vai chu cai dau
                       lo san theo do kho. Bam vao o nao thi hien tu cua o do. */
                    .dt-answer-card {
                        --dt-hint-bg: #ffffff;
                        --dt-hint-border: #bae6fd;
                        --dt-hint-text: #64748b;
                        --dt-hint-hover-bg: #f0f9ff;
                        --dt-hint-hover-border: #38bdf8;
                        --dt-hint-revealed-bg: #ecfdf3;
                        --dt-hint-revealed-border: #bbf7d0;
                        --dt-hint-revealed-text: #166534;
                    }
                    body.dark-mode .dt-answer-card {
                        --dt-hint-bg: #0f1724;
                        --dt-hint-border: #3b556d;
                        --dt-hint-text: #cbd5e1;
                        --dt-hint-hover-bg: #16233a;
                        --dt-hint-hover-border: #7dd3fc;
                        --dt-hint-revealed-bg: #123024;
                        --dt-hint-revealed-border: #276749;
                        --dt-hint-revealed-text: #bbf7d0;
                    }
                    .dt-hint-row {
                        display: flex;
                        flex-wrap: wrap;
                        align-items: center;
                        gap: 8px;
                        margin-bottom: 10px;
                    }
                    .dt-hint-token {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        min-width: 42px;
                        min-height: 26px;
                        padding: 4px 8px;
                        border-radius: 10px;
                        border: 1px solid var(--dt-hint-border);
                        background: var(--dt-hint-bg);
                        color: var(--dt-hint-text);
                        font-family: inherit;
                        font-size: 12px;
                        font-weight: 700;
                        line-height: 1.05;
                        letter-spacing: .08em;
                        overflow-wrap: anywhere;
                        cursor: pointer;
                        transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ease;
                    }
                    /* Đang gõ đúng dở một từ: ô ngả xanh nhạt, chữ đã gõ lộ dần. */
                    .dt-hint-token.is-progress {
                        border-color: #86efac;
                        background: #f0fdf4;
                        color: #166534;
                    }
                    body.dark-mode .dt-hint-token.is-progress {
                        border-color: rgba(74, 222, 128, 0.5);
                        background: rgba(22, 101, 52, 0.35);
                        color: #bbf7d0;
                    }
                    .dt-hint-token.is-revealed {
                        background: var(--dt-hint-revealed-bg);
                        border-color: var(--dt-hint-revealed-border);
                        color: var(--dt-hint-revealed-text);
                        letter-spacing: normal;
                        cursor: default;
                    }
                    .dt-hint-token:focus-visible {
                        outline: 2px solid #38bdf8;
                        outline-offset: 2px;
                    }
                    @media (hover: hover) and (pointer: fine) {
                        .dt-hint-token:not(.is-revealed):hover {
                            background: var(--dt-hint-hover-bg);
                            border-color: var(--dt-hint-hover-border);
                            transform: translateY(-1px);
                        }
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .dt-hint-token {
                            transition: none !important;
                        }
                        .dt-hint-token:hover {
                            transform: none !important;
                        }
                    }
                    /* Chip "1/20" nam ngay sau nhan, dung mau nhat hon de khong
                       canh tranh voi nhan chinh. */
                    .dt-answer-progress-count {
                        display: inline-flex;
                        align-items: center;
                        padding: 2px 7px;
                        border-radius: 999px;
                        background: var(--dt-answer-count-bg, #E0F2FE);
                        color: var(--dt-answer-count-text, #0369A1);
                        font-size: 11px;
                        font-weight: 800;
                        line-height: 1.2;
                        letter-spacing: 0;
                        white-space: nowrap;
                    }
                    .dt-autoplay-hint {
                        margin-top: 14px;
                        padding: 10px 14px;
                        border-radius: 14px;
                        background: #EFF6FF;
                        border: 1px solid #BFDBFE;
                        color: #1D4ED8;
                        font-size: 13px;
                        font-weight: 600;
                    }
                    body.dark-mode .dt-autoplay-hint {
                        background: rgba(37, 99, 235, 0.16);
                        border-color: rgba(96, 165, 250, 0.35);
                        color: #BFDBFE;
                    }
                    .dt-play-nudge {
                        animation: dt-play-nudge 1.4s ease-in-out infinite;
                    }
                    @keyframes dt-play-nudge {
                        0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.45); }
                        50% { box-shadow: 0 0 0 8px rgba(37, 99, 235, 0); }
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .dt-play-nudge { animation: none; }
                    }
                    body.dark-mode .dt-answer-progress-count {
                        --dt-answer-count-bg: #16324a;
                        --dt-answer-count-text: #7dd3fc;
                    }
                    .dt-hints-toggle {
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                        border: 1px solid #e2e8f0;
                        border-radius: 999px;
                        padding: 5px 12px 5px 6px;
                        background: #f8fafc;
                        color: #64748b;
                        font: inherit;
                        font-size: 12px;
                        font-weight: 800;
                        cursor: pointer;
                        transition: background .16s ease, border-color .16s ease, color .16s ease;
                    }

                    .dt-hints-toggle:hover {
                        border-color: #cbd5e1;
                        background: #eef2f7;
                    }

                    .dt-hints-toggle.is-on {
                        border-color: #7dd3fc;
                        background: #f0f9ff;
                        color: #0369a1;
                    }

                    .dt-hints-toggle-track {
                        position: relative;
                        display: inline-block;
                        width: 32px;
                        height: 18px;
                        border-radius: 999px;
                        background: #cbd5e1;
                        transition: background .16s ease;
                    }

                    .dt-hints-toggle.is-on .dt-hints-toggle-track {
                        background: #0ea5e9;
                    }

                    .dt-hints-toggle-thumb {
                        position: absolute;
                        top: 2px;
                        left: 2px;
                        width: 14px;
                        height: 14px;
                        border-radius: 50%;
                        background: #ffffff;
                        box-shadow: 0 1px 3px rgba(15, 23, 42, .3);
                        transition: transform .16s ease;
                    }

                    .dt-hints-toggle.is-on .dt-hints-toggle-thumb {
                        transform: translateX(14px);
                    }

                    body.dark-mode .dt-hints-toggle {
                        border-color: #334155;
                        background: #0f172a;
                        color: #94a3b8;
                    }

                    body.dark-mode .dt-hints-toggle.is-on {
                        border-color: #0ea5e9;
                        background: #082f49;
                        color: #7dd3fc;
                    }

                    /* ── Báo làm đúng: dấu tích, chữ, kèm nghĩa tiếng Việt ── */
                    .dt-correct-panel {
                        margin-top: 10px;
                        padding: 10px 12px;
                        border-radius: 14px;
                        background: #F0FDF4;
                        border: 1px solid #BBF7D0;
                        animation: dt-correct-in .18s ease-out;
                    }

                    @keyframes dt-correct-in {
                        from { opacity: 0; transform: translateY(-3px); }
                        to { opacity: 1; transform: translateY(0); }
                    }

                    .dt-correct-head {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 8px;
                    }

                    .dt-correct-mark {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background: #16A34A;
                        flex: 0 0 auto;
                    }

                    .dt-correct-mark svg {
                        width: 14px;
                        height: 14px;
                        fill: none;
                        stroke: #ffffff;
                        stroke-width: 3;
                        stroke-linecap: round;
                        stroke-linejoin: round;
                    }

                    .dt-correct-head strong {
                        color: #15803D;
                        font-size: 14px;
                        font-weight: 900;
                    }

                    .dt-correct-hint {
                        color: #4D7C5A;
                        font-size: 11px;
                        font-weight: 700;
                    }

                    /* Thẻ "hoàn thành bài": hiện khi mọi dòng đã đúng, Enter hoặc bấm là sang bài kế. */
                    .dt-finish-card {
                        margin-top: 10px;
                        padding: 12px 14px;
                        border-radius: 14px;
                        background: linear-gradient(135deg, #ECFDF5, #F0F9FF);
                        border: 1px solid #A7F3D0;
                        animation: dt-correct-in .22s ease-out;
                    }
                    .dt-finish-head { display: flex; align-items: center; gap: 10px; }
                    .dt-finish-emoji { font-size: 26px; line-height: 1; }
                    .dt-finish-head strong { display: block; color: #065F46; font-size: 15px; }
                    .dt-finish-head p { margin: 2px 0 0; color: #4D7C5A; font-size: 12px; }
                    .dt-finish-next {
                        display: flex;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 2px;
                        width: 100%;
                        margin-top: 10px;
                        padding: 10px 12px;
                        border-radius: 12px;
                        border: 1px solid #6EE7B7;
                        background: #fff;
                        text-align: left;
                        cursor: pointer;
                        transition: transform .12s, box-shadow .12s;
                    }
                    .dt-finish-next:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(5, 150, 105, 0.18); }
                    .dt-finish-next-label { color: #059669; font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; }
                    .dt-finish-next-label kbd, .dt-finish-next-title kbd {
                        margin-left: 6px; padding: 1px 6px; border-radius: 6px; border: 1px solid #A7F3D0;
                        background: #ECFDF5; color: #047857; font-size: 10px; font-family: inherit; text-transform: none; letter-spacing: 0;
                    }
                    .dt-finish-next-title { color: #0F172A; font-size: 14px; font-weight: 700; }
                    .dt-finish-next-topic { color: #64748B; font-size: 12px; }
                    body.dark-mode .dt-finish-card { background: linear-gradient(135deg, rgba(6, 95, 70, 0.3), rgba(12, 74, 110, 0.3)); border-color: rgba(52, 211, 153, 0.35); }
                    body.dark-mode .dt-finish-head strong { color: #A7F3D0; }
                    body.dark-mode .dt-finish-head p, body.dark-mode .dt-finish-next-topic { color: #94A3B8; }
                    body.dark-mode .dt-finish-next { background: #0F172A; border-color: rgba(52, 211, 153, 0.4); }
                    body.dark-mode .dt-finish-next-title { color: #F1F5F9; }
                    body.dark-mode .dt-finish-next-label kbd, body.dark-mode .dt-finish-next-title kbd { background: rgba(6, 95, 70, 0.4); color: #A7F3D0; border-color: rgba(52, 211, 153, 0.4); }

                    .dt-correct-meaning {
                        margin: 7px 0 0;
                        color: #14532D;
                        font-size: 14px;
                        font-weight: 700;
                        line-height: 1.5;
                    }

                    body.dark-mode .dt-correct-panel {
                        background: rgba(22, 163, 74, .14);
                        border-color: rgba(34, 197, 94, .38);
                    }

                    /* Bao sai: cung khuon voi khoi "Chinh xac", doi sang mau ho phach
                       chu khong do gat - sai o day la chuyen binh thuong khi luyen. */
                    .dt-wrong-panel {
                        margin-top: 10px;
                        padding: 10px 12px;
                        border-radius: 14px;
                        background: #FFFBEB;
                        border: 1px solid #FDE68A;
                        animation: dt-correct-in .18s ease-out;
                    }

                    .dt-wrong-head {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 8px;
                    }

                    .dt-wrong-mark {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background: #D97706;
                        flex: 0 0 auto;
                    }

                    .dt-wrong-mark svg {
                        width: 14px;
                        height: 14px;
                        fill: none;
                        stroke: #ffffff;
                        stroke-width: 3;
                        stroke-linecap: round;
                        stroke-linejoin: round;
                    }

                    .dt-wrong-head strong {
                        color: #B45309;
                        font-size: 14px;
                        font-weight: 900;
                    }

                    .dt-wrong-hint {
                        color: #92700E;
                        font-size: 11px;
                        font-weight: 700;
                    }

                    /* Chi to lai chinh chu nguoi hoc vua go: tu dung mau xanh, tu sai
                       gach ngang. Khong he lo tu dung la gi. */
                    .dt-wrong-words {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 6px;
                        margin-top: 8px;
                    }

                    .dt-wrong-words span {
                        padding: 2px 7px;
                        border-radius: 7px;
                        font-size: 13px;
                        font-weight: 700;
                        line-height: 1.5;
                    }

                    .dt-wrong-words .is-matched {
                        background: #DCFCE7;
                        color: #166534;
                    }

                    .dt-wrong-words .is-wrong {
                        background: #FEE2E2;
                        color: #B91C1C;
                        text-decoration: line-through;
                    }

                    body.dark-mode .dt-wrong-panel {
                        background: rgba(217, 119, 6, .14);
                        border-color: rgba(245, 158, 11, .38);
                    }

                    body.dark-mode .dt-wrong-head strong { color: #FCD34D; }
                    body.dark-mode .dt-wrong-hint { color: #E7C77A; }

                    body.dark-mode .dt-wrong-words .is-matched {
                        background: rgba(22, 163, 74, .22);
                        color: #86EFAC;
                    }

                    body.dark-mode .dt-wrong-words .is-wrong {
                        background: rgba(185, 28, 28, .22);
                        color: #FCA5A5;
                    }

                    body.dark-mode .dt-correct-head strong {
                        color: #86EFAC;
                    }

                    body.dark-mode .dt-correct-hint {
                        color: #9CBBA6;
                    }

                    body.dark-mode .dt-correct-meaning {
                        color: #D1FAE5;
                    }

                    /* ── Kết quả so khớp khi tắt gợi ý ── */
                    .dt-prefix-check {
                        display: flex;
                        flex-wrap: wrap;
                        align-items: baseline;
                        column-gap: 7px;
                        row-gap: 4px;
                        margin-top: 10px;
                        padding: 9px 11px;
                        border-radius: 12px;
                        background: #f8fafc;
                        border: 1px solid #e2e8f0;
                        font-size: 15px;
                        line-height: 1.5;
                        letter-spacing: .01em;
                    }

                    .dt-prefix-check .is-matched {
                        color: #0f172a;
                        font-weight: 600;
                    }

                    .dt-prefix-check .is-revealed {
                        color: #15803d;
                        font-weight: 900;
                    }

                    .dt-prefix-check .is-hidden {
                        color: #94a3b8;
                        letter-spacing: .08em;
                    }

                    body.dark-mode .dt-prefix-check {
                        background: #0f172a;
                        border-color: #334155;
                    }

                    body.dark-mode .dt-prefix-check .is-matched {
                        color: #e2e8f0;
                    }

                    body.dark-mode .dt-prefix-check .is-revealed {
                        color: #4ade80;
                    }

                    /* ── Hai thanh chia dọc giữa ba vùng ── */
                    .dt-column-splitter {
                        flex: 0 0 14px;
                        align-self: stretch;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: col-resize;
                        touch-action: none;
                        background: transparent;
                        border: 0;
                        padding: 0;
                    }

                    .dt-column-splitter-grip {
                        width: 4px;
                        height: 46px;
                        min-height: 46px;
                        border-radius: 999px;
                        background: rgba(148, 163, 184, .45);
                        transition: background .16s ease, height .16s ease;
                    }

                    .dt-column-splitter:hover .dt-column-splitter-grip,
                    .dt-column-splitter:focus-visible .dt-column-splitter-grip,
                    .dt-column-splitter.is-dragging .dt-column-splitter-grip {
                        background: #0ea5e9;
                        height: 76px;
                    }

                    .dt-column-splitter:focus-visible {
                        outline: none;
                    }

                    /* ── Dải dọc khi bản chép bị kéo thu hết ── */
                    .dt-transcript-rail {
                        flex: 0 0 38px;
                        align-self: stretch;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: flex-start;
                        gap: 10px;
                        min-height: 220px;
                        padding: 12px 0;
                        border: 1px solid rgba(148, 163, 184, .18);
                        border-radius: 16px;
                        background: var(--panel, #ffffff);
                        color: var(--text-light, #64748b);
                        font: inherit;
                        font-size: 12px;
                        font-weight: 800;
                        cursor: pointer;
                        transition: color .16s ease, border-color .16s ease;
                    }

                    .dt-transcript-rail:hover {
                        border-color: #7dd3fc;
                        color: #0369a1;
                    }

                    .dt-transcript-rail-label {
                        writing-mode: vertical-rl;
                        letter-spacing: .1em;
                    }

                    .dt-transcript-rail-percent {
                        padding: 3px 6px;
                        border-radius: 8px;
                        background: rgba(148, 163, 184, .16);
                        font-size: 11px;
                    }

                    .dt-practice-card,
                    .dt-answer-card,
                    .dt-transcript-card {
                        min-width: 0;
                    }
                    .dt-transcript-card {
                        --dt-transcript-panel: #ffffff;
                        --dt-transcript-panel-border: rgba(148,163,184,.22);
                        --dt-transcript-panel-shadow: 0 14px 30px rgba(15,23,42,.05);
                        --dt-transcript-heading: #0f172a;
                        --dt-transcript-text: #0f172a;
                        --dt-transcript-muted: #64748b;
                        --dt-transcript-progress-track: #e5edf7;
                        --dt-transcript-chip-bg: #ffffff;
                        --dt-transcript-chip-border: rgba(148,163,184,.24);
                        --dt-transcript-item-bg: #ffffff;
                        --dt-transcript-item-active-bg: #eff6ff;
                        --dt-transcript-item-done-bg: #f0fdf4;
                        --dt-transcript-item-border: rgba(203,213,225,.92);
                        --dt-transcript-item-active-border: rgba(37,99,235,.58);
                        --dt-transcript-item-done-border: #22c55e;
                        --dt-transcript-index-bg: #ffffff;
                        --dt-transcript-index-border: rgba(191,219,254,.95);
                        --dt-transcript-status-pending: rgba(148,163,184,.55);
                        --dt-transcript-status-active: #2563eb;
                        --dt-transcript-status-done: #22c55e;
                        --dt-transcript-badge-bg: #dbeafe;
                        --dt-transcript-badge-text: #1d4ed8;
                        --dt-transcript-item-hover-bg: #f8fafc;
                        --dt-transcript-item-hover-border: rgba(37,99,235,.42);
                        --dt-transcript-item-active-shadow: 0 12px 28px rgba(37,99,235,.12);
                        --dt-transcript-item-hover-shadow: 0 8px 20px rgba(15,23,42,.08);
                    }
                    body.dark-mode .dt-practice-page-frame {
                        --dt-mode-shell-bg: rgba(15,23,42,.72);
                        --dt-mode-shell-border: rgba(71,85,105,.72);
                        --dt-mode-text: #cbd5e1;
                        --dt-mode-active-bg: #2563eb;
                        --dt-mode-select-bg: #0f172a;
                        --dt-mode-select-text: #f8fafc;
                        --dt-mode-select-border: #475569;
                    }
                    body.dark-mode .dt-practice-card,
                    body.dark-mode .dt-answer-card,
                    body.dark-mode .dt-transcript-card {
                        background: #111827 !important;
                        border-color: #334155 !important;
                        box-shadow: none !important;
                    }
                    body.dark-mode .dt-practice-page-frame { --dt-meaning-bg: #151f2c; --dt-meaning-border: #334155; --dt-meaning-label: #67e8f9; --dt-meaning-text: #e2e8f0; }
                    body.dark-mode .dt-hint-panel,
                    body.dark-mode .dt-hard-answer-box { background: #151f2c !important; border-color: #334155 !important; }
                    body.dark-mode .dt-hard-answer-textarea { background: #0f1724 !important; border-color: #3b556d !important; color: #f0f9ff !important; }
                    body.dark-mode .dt-hard-answer-textarea::placeholder { color: #a8bac7; }
                    body.dark-mode .dt-answer-slot-input { background: #0f1724 !important; color: #f0f9ff !important; border-bottom-color: #38bdf8 !important; }
                    body.dark-mode .dt-answer-slot-input::placeholder { color: #a8bac7; }
                    body.dark-mode .dt-answer-editor span { background: #182536 !important; border-color: #3b556d !important; color: #dbeafe !important; }
                    body.dark-mode .dt-full-mode-card,
                    body.dark-mode .dt-full-mode-row,
                    body.dark-mode .dt-full-mode-empty { background: #151f2c !important; border-color: #334155 !important; color: #cbd5e1 !important; }
                    /* Cac o goi y va cong tac goi y tu quan mau rieng theo theme,
                       khong de rule chung nay to de len. */
                    body.dark-mode .dt-hint-panel button:not(.dt-hint-token):not(.dt-hints-toggle),
                    body.dark-mode .dt-answer-card > div button:not(.dt-hint-token):not(.dt-hints-toggle) { background: #1e293b !important; color: #e2e8f0 !important; border-color: #475569 !important; }
                    body.dark-mode .dt-transcript-card {
                        --dt-transcript-panel: #111827;
                        --dt-transcript-panel-border: #334155;
                        --dt-transcript-panel-shadow: none;
                        --dt-transcript-heading: #f8fafc;
                        --dt-transcript-text: #f8fafc;
                        --dt-transcript-muted: #94a3b8;
                        --dt-transcript-progress-track: #273244;
                        --dt-transcript-chip-bg: #1f2937;
                        --dt-transcript-chip-border: #475569;
                        --dt-transcript-item-bg: #0f172a;
                        --dt-transcript-item-active-bg: #172554;
                        --dt-transcript-item-done-bg: #052e1a;
                        --dt-transcript-item-border: #334155;
                        --dt-transcript-item-active-border: #3b82f6;
                        --dt-transcript-item-done-border: #22c55e;
                        --dt-transcript-index-bg: #111827;
                        --dt-transcript-index-border: #334155;
                        --dt-transcript-status-pending: #475569;
                        --dt-transcript-status-active: #3b82f6;
                        --dt-transcript-status-done: #22c55e;
                        --dt-transcript-badge-bg: #1e3a8a;
                        --dt-transcript-badge-text: #bfdbfe;
                        --dt-transcript-item-hover-bg: #1a2334;
                        --dt-transcript-item-hover-border: #3b82f6;
                        --dt-transcript-item-active-shadow: none;
                        --dt-transcript-item-hover-shadow: none;
                    }
                    .dt-speaking-practice {
                        --speaking-surface: var(--panel, #ffffff);
                        --speaking-card: var(--bg-subtle, #f8fafc);
                        --speaking-active-card: #eff6ff;
                        --speaking-chip: #eef2ff;
                        --speaking-soft-accent: #dbeafe;
                        --speaking-text: var(--text, #0f172a);
                        --speaking-muted: var(--text-light, #64748b);
                        --speaking-border: rgba(148,163,184,.34);
                        --speaking-accent: #2563eb;
                        --speaking-meter-track: #dbeafe;
                        --speaking-wave-bg: #f1f5fb;
                        --speaking-error-bg: #fef2f2;
                        --speaking-error-border: #fecaca;
                        --speaking-error-text: #b91c1c;
                    }
                    body.dark-mode .dt-speaking-practice {
                        --speaking-surface: #151b28;
                        --speaking-card: #171d2b;
                        --speaking-active-card: #273066;
                        --speaking-chip: #202b46;
                        --speaking-soft-accent: #22305a;
                        --speaking-text: #ffffff;
                        --speaking-muted: #94a3b8;
                        --speaking-border: rgba(67,97,238,.42);
                        --speaking-accent: #38bdf8;
                        --speaking-meter-track: #2c3567;
                        --speaking-wave-bg: #20283b;
                        --speaking-error-bg: #3a1f2b;
                        --speaking-error-border: rgba(248,113,113,.38);
                        --speaking-error-text: #fecaca;
                    }
                    .dt-speaking-recording-media-blocker {
                        position: absolute;
                        inset: 0;
                        z-index: 4;
                        display: grid;
                        place-items: center;
                        background: rgba(15,23,42,.62);
                        color: #ffffff;
                        font-size: 14px;
                        font-weight: 900;
                        pointer-events: auto;
                    }
                    .dt-speaking-transcript-line {
                        position: relative;
                        display: block;
                        box-sizing: border-box;
                        flex: 0 0 auto;
                        width: 100%;
                        height: auto;
                        min-height: 0;
                        overflow: visible;
                    }
                    .dt-speaking-transcript-line:focus-visible {
                        outline: 3px solid color-mix(in srgb, var(--speaking-accent) 42%, transparent);
                        outline-offset: 2px;
                    }
                    .dt-speaking-transcript-label {
                        display: inline-flex;
                        align-items: center;
                        min-width: 48px;
                        margin-right: 8px;
                        color: var(--speaking-accent);
                        font-size: 10px;
                        font-style: normal;
                        font-weight: 950;
                        text-transform: uppercase;
                    }
                    .dt-speaking-line-score {
                        min-width: 44px;
                        min-height: 26px;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 6px;
                        border: 1px solid currentColor;
                        border-radius: 999px;
                        background: var(--speaking-card);
                        font-size: 12px;
                        font-weight: 950;
                        white-space: nowrap;
                    }
                    .dt-speaking-line-pron-score {
                        color: var(--speaking-accent);
                    }
                    .dt-speaking-wave-card {
                        width: min(560px, calc(100% - 28px));
                        margin: 0 auto 12px;
                        padding: 14px 16px 10px;
                        border: 1px solid var(--speaking-border);
                        border-radius: 22px;
                        background: var(--speaking-wave-bg);
                        box-shadow: inset 0 1px 0 rgba(255,255,255,.46);
                    }
                    .dt-speaking-wave-card-compact {
                        width: min(310px, calc(100% - 28px));
                        padding: 8px 10px 7px;
                        border-radius: 16px;
                    }
                    .dt-speaking-waveform {
                        min-height: 74px;
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        overflow: hidden;
                    }
                    .dt-speaking-wave-card-compact .dt-speaking-waveform {
                        min-height: 36px;
                        gap: 2px;
                        justify-content: flex-start;
                    }
                    .dt-speaking-wave-bar {
                        flex: 1 1 0;
                        min-width: 2px;
                        max-width: 6px;
                        border-radius: 999px;
                        background: var(--speaking-accent);
                        opacity: .25;
                        transition: height 70ms linear;
                    }
                    .dt-speaking-wave-bar.is-filled {
                        opacity: 1;
                    }
                    .dt-speaking-wave-caption {
                        display: flex;
                        justify-content: space-between;
                        gap: 12px;
                        color: var(--speaking-muted);
                        font-size: 12px;
                        font-weight: 900;
                    }
                    .dt-speaking-wave-caption strong {
                        color: var(--speaking-text);
                    }
                    .dt-speaking-feedback {
                        margin-top: 10px;
                        padding-top: 10px;
                        border-top: 1px solid var(--speaking-border);
                    }
                    .dt-speaking-ai-feedback {
                        margin-top: 10px;
                        padding: 9px 10px;
                        border-radius: 10px;
                        border: 1px solid var(--speaking-border);
                        background: var(--speaking-soft-accent);
                    }
                    .dt-speaking-ai-feedback strong {
                        display: block;
                        color: var(--speaking-text);
                        font-size: 12px;
                        font-weight: 950;
                        margin-bottom: 4px;
                    }
                    .dt-speaking-ai-feedback p,
                    .dt-speaking-ai-feedback li {
                        color: var(--speaking-muted);
                        font-size: 12px;
                        line-height: 1.4;
                        font-weight: 800;
                    }
                    .dt-speaking-ai-feedback p {
                        margin: 0;
                    }
                    .dt-speaking-ai-feedback ul {
                        margin: 6px 0 0;
                        padding-left: 16px;
                    }
                    .dt-speaking-feedback p {
                        margin: 0 0 8px;
                        color: var(--speaking-muted);
                        font-size: 12px;
                        font-weight: 900;
                    }
                    .dt-speaking-feedback-words {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px;
                    }
                    .dt-speaking-feedback-word {
                        min-width: min(100%, 190px);
                        max-width: 100%;
                        display: inline-flex;
                        flex-direction: column;
                        gap: 4px;
                        padding: 8px 10px;
                        border: 1px solid var(--speaking-border);
                        border-radius: 10px;
                        background: var(--speaking-surface);
                    }
                    .dt-speaking-feedback-word-head {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 8px;
                    }
                    .dt-speaking-word-listen {
                        display: inline-flex;
                        align-items: center;
                        gap: 4px;
                        padding: 3px 9px;
                        border: 1px solid var(--speaking-accent);
                        border-radius: 999px;
                        background: transparent;
                        color: var(--speaking-accent);
                        font-size: 12px;
                        font-weight: 900;
                        cursor: pointer;
                        line-height: 1.2;
                    }
                    .dt-speaking-word-listen:hover:not(:disabled) {
                        background: var(--speaking-accent);
                        color: #fff;
                    }
                    .dt-speaking-word-listen:disabled {
                        opacity: 0.55;
                        cursor: default;
                    }
                    .dt-speaking-feedback-word strong {
                        color: var(--speaking-text);
                        font-size: 13px;
                        font-weight: 950;
                    }
                    .dt-speaking-feedback-word em {
                        color: var(--speaking-accent);
                        font-size: 12px;
                        font-style: italic;
                        font-weight: 800;
                    }
                    .dt-speaking-feedback-word .dt-speaking-heard-ipa {
                        color: #ef4444;
                    }
                    .dt-speaking-feedback-word small {
                        color: var(--speaking-muted);
                        font-size: 11px;
                        line-height: 1.35;
                        font-weight: 800;
                    }
                    .dt-speaking-phoneme-list {
                        display: flex;
                        flex-direction: column;
                        gap: 5px;
                        margin-top: 3px;
                    }
                    .dt-speaking-phoneme-item {
                        display: flex;
                        flex-direction: column;
                        gap: 2px;
                        padding: 6px 7px;
                        border-radius: 8px;
                        background: var(--speaking-card);
                    }
                    .dt-speaking-phoneme-item b {
                        color: var(--speaking-text);
                        font-size: 12px;
                        font-weight: 950;
                    }
                    .dt-speaking-processing-indicator {
                        width: min(130px, calc(100% - 28px));
                        min-height: 34px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 7px;
                        margin: 0 auto 12px;
                        border-radius: 999px;
                        border: 1px solid var(--speaking-border);
                        background: var(--speaking-soft-accent);
                    }
                    .dt-speaking-processing-indicator > span,
                    .dt-speaking-score-dots > span {
                        width: 7px;
                        height: 7px;
                        border-radius: 999px;
                        background: var(--speaking-accent);
                        animation: speakingPulseDot .72s ease-in-out infinite;
                    }
                    .dt-speaking-processing-indicator > span:nth-child(2),
                    .dt-speaking-score-dots > span:nth-child(2) {
                        animation-delay: .12s;
                    }
                    .dt-speaking-processing-indicator > span:nth-child(3),
                    .dt-speaking-score-dots > span:nth-child(3) {
                        animation-delay: .24s;
                    }
                    .dt-speaking-score-dots {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 4px;
                    }
                    @keyframes speakingPulseDot {
                        0%, 100% {
                            opacity: .32;
                            transform: translateY(0);
                        }
                        50% {
                            opacity: 1;
                            transform: translateY(-3px);
                        }
                    }
                    @keyframes speakingWaveRun {
                        0%, 100% {
                            transform: scaleY(.66);
                            opacity: .68;
                        }
                        50% {
                            transform: scaleY(1.12);
                            opacity: 1;
                        }
                    }
                    .dt-speaking-transcript-list::-webkit-scrollbar,
                    .dt-transcript-list::-webkit-scrollbar {
                        width: 8px;
                    }
                    .dt-speaking-transcript-list::-webkit-scrollbar-thumb,
                    .dt-transcript-list::-webkit-scrollbar-thumb {
                        background: rgba(148,163,184,.62);
                        border-radius: 999px;
                    }
                    .dt-transcript-english-row {
                        display: grid;
                        grid-template-columns: minmax(0, 1fr) auto;
                        align-items: start;
                        gap: 8px;
                    }
                    /* ── The cau trong ban chep ──
                       Bo cuc: [icon trang thai] [so thu tu + badge / noi dung].
                       Khong co nut mui ten hay nghe lai tren the. */
                    .dt-transcript-card .dt-transcript-list {
                        gap: 8px;
                    }
                    .dt-transcript-card .dt-transcript-line {
                        display: grid;
                        grid-template-columns: 20px minmax(0, 1fr);
                        align-items: start;
                        gap: 10px;
                        width: 100%;
                        /* List la flex doc co max-height: khong cho the cau co lai,
                           neu khong chu tran ra va the sau de len dong tieng Viet
                           (loi tren tablet xoay ngang, rong hon 1320px). */
                        flex: 0 0 auto;
                        height: auto;
                        min-height: min-content;
                        box-sizing: border-box;
                        padding: 10px 12px;
                        border-radius: 12px;
                        border: 1px solid var(--dt-transcript-item-border, rgba(203,213,225,.92));
                        background: var(--dt-transcript-item-bg, #FFFFFF);
                        color: inherit;
                        font-family: inherit;
                        text-align: left;
                        cursor: pointer;
                        transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
                    }
                    .dt-transcript-card .dt-transcript-line.is-done {
                        background: var(--dt-transcript-item-done-bg, #F0FDF4);
                        border-color: var(--dt-transcript-item-done-border, #22C55E);
                    }
                    /* Cau dang hoc giu nguyen nen nhu cac cau khac; nhan dien bang
                       vien, icon tron dac va badge "DANG HOC". */
                    .dt-transcript-card .dt-transcript-line.is-active {
                        border-color: var(--dt-transcript-item-active-border, rgba(37,99,235,.58));
                        box-shadow: var(--dt-transcript-item-active-shadow, 0 12px 28px rgba(37,99,235,.12));
                    }
                    .dt-transcript-status {
                        width: 18px;
                        height: 18px;
                        margin-top: 1px;
                        flex: 0 0 auto;
                        border-radius: 999px;
                        border: 2px solid var(--dt-transcript-status-pending, rgba(148,163,184,.55));
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        box-sizing: border-box;
                        transition: background-color 160ms ease, border-color 160ms ease;
                    }
                    .dt-transcript-status.is-active {
                        border-color: var(--dt-transcript-status-active, #2563EB);
                        background: var(--dt-transcript-status-active, #2563EB);
                    }
                    .dt-transcript-status.is-done {
                        border-color: var(--dt-transcript-status-done, #22C55E);
                        background: var(--dt-transcript-status-done, #22C55E);
                        color: #FFFFFF;
                    }
                    .dt-transcript-content {
                        min-width: 0;
                        display: flex;
                        flex-direction: column;
                        gap: 5px;
                    }
                    .dt-transcript-meta {
                        display: flex;
                        flex-wrap: wrap;
                        align-items: center;
                        gap: 7px;
                    }
                    .dt-transcript-card .dt-transcript-index {
                        padding: 0;
                        border: none;
                        background: none;
                        color: var(--dt-transcript-muted, #64748B);
                        font-size: 11px;
                        font-weight: 800;
                        line-height: 1;
                        letter-spacing: .02em;
                    }
                    .dt-transcript-active-badge {
                        padding: 3px 7px;
                        border-radius: 999px;
                        background: var(--dt-transcript-badge-bg, #DBEAFE);
                        color: var(--dt-transcript-badge-text, #1D4ED8);
                        font-size: 9px;
                        font-weight: 900;
                        line-height: 1;
                        letter-spacing: .06em;
                        text-transform: uppercase;
                    }
                    .dt-transcript-translation-toggle {
                        margin-left: auto;
                        min-width: 28px;
                        height: 24px;
                        padding: 0 8px;
                        border-radius: 999px;
                        border: 1px solid var(--dt-transcript-item-active-border, rgba(37,99,235,.22));
                        background: var(--dt-transcript-item-active-bg, #EFF6FF);
                        color: var(--dt-transcript-badge-text, #2563EB);
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        transition: border-color 160ms ease, background-color 160ms ease, transform 160ms ease;
                    }
                    .dt-transcript-rewards {
                        margin-left: auto;
                        display: inline-flex;
                        flex-wrap: wrap;
                        gap: 6px;
                        justify-content: flex-end;
                    }
                    .dt-transcript-line-text {
                        min-width: 0;
                        overflow-wrap: anywhere;
                    }
                    .dt-transcript-card .dt-transcript-line:not(.is-active):not(.is-done) .dt-transcript-line-text {
                        color: var(--dt-transcript-muted, #64748B);
                    }
                    .dt-transcript-line-translation {
                        margin-left: 0;
                        overflow-wrap: anywhere;
                    }
                    .dt-transcript-line:focus-visible {
                        outline: 3px solid rgba(37,99,235,.28);
                        outline-offset: 2px;
                    }
                    /* ── He hover chung cho trang nghe chep chinh ta ──
                       Chi ap dung tren thiet bi co con tro that (@media hover),
                       dung !important vi phan lon mau sac cua cac nut nay dang o
                       style inline trong JSX. */
                    .dt-back-button,
                    .dt-check-button,
                    .dt-next-line-button,
                    .dt-control-button,
                    .dt-mode-select,
                    .dt-mode-family-select,
                    .dt-speed-select,
                    .dt-answer-slot-input,
                    .dt-hard-answer-textarea,
                    .dt-transcript-rail {
                        transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease, box-shadow 160ms ease, transform 160ms ease, filter 160ms ease;
                    }
                    .dt-mode-select,
                    .dt-mode-family-select,
                    .dt-speed-select {
                        cursor: pointer;
                    }
                    @media (hover: hover) and (pointer: fine) {
                        .dt-transcript-card .dt-transcript-line:hover {
                            border-color: var(--dt-transcript-item-hover-border, rgba(37,99,235,.42));
                            box-shadow: var(--dt-transcript-item-hover-shadow, 0 8px 20px rgba(15,23,42,.08));
                            transform: translateY(-1px);
                        }
                        .dt-transcript-card .dt-transcript-line:not(.is-active):not(.is-done):hover {
                            background: var(--dt-transcript-item-hover-bg, #F8FAFC);
                        }
                        .dt-transcript-card .dt-transcript-line:not(.is-active):not(.is-done):hover .dt-transcript-line-text {
                            color: var(--dt-transcript-text, #0F172A);
                        }
                        .dt-transcript-card .dt-transcript-line:hover .dt-transcript-status.is-pending {
                            border-color: var(--dt-transcript-status-active, #2563EB);
                        }
                        .dt-transcript-translation-toggle:hover {
                            border-color: var(--dt-transcript-item-active-border, rgba(37,99,235,.58));
                            transform: translateY(-1px);
                        }
                        .dt-transcript-rail:hover {
                            border-color: var(--dt-transcript-item-hover-border, rgba(37,99,235,.42));
                            transform: translateY(-1px);
                        }
                        .dt-control-button:not(:disabled):hover {
                            background: #E2E8F0 !important;
                            box-shadow: 0 8px 18px rgba(15,23,42,.12);
                            transform: translateY(-1px);
                        }
                        .dt-control-button.is-active:not(:disabled):hover {
                            background: #1D4ED8 !important;
                            box-shadow: 0 10px 22px rgba(37,99,235,.28);
                        }
                        body.dark-mode .dt-control-button:not(:disabled):hover {
                            background: #334155 !important;
                            box-shadow: none;
                        }
                        body.dark-mode .dt-control-button.is-active:not(:disabled):hover {
                            background: #1D4ED8 !important;
                        }
                        .dt-back-button:hover {
                            border-color: #2563EB !important;
                            color: #1D4ED8 !important;
                            transform: translateY(-1px);
                        }
                        body.dark-mode .dt-back-button:hover {
                            border-color: #60A5FA !important;
                            color: #BFDBFE !important;
                        }
                        .dt-check-button:hover,
                        .dt-next-line-button:hover {
                            filter: brightness(1.08);
                            box-shadow: 0 10px 22px rgba(15,23,42,.16);
                            transform: translateY(-1px);
                        }
                        .dt-mode-select:hover,
                        .dt-mode-family-select:hover,
                        .dt-speed-select:hover {
                            border-color: #2563EB !important;
                        }
                        body.dark-mode .dt-mode-select:hover,
                        body.dark-mode .dt-mode-family-select:hover,
                        body.dark-mode .dt-speed-select:hover {
                            border-color: #60A5FA !important;
                        }
                        .dt-answer-slot-input:hover:not(:focus),
                        .dt-hard-answer-textarea:hover:not(:focus) {
                            border-color: #0EA5E9 !important;
                        }
                        .dt-control-button:disabled:hover,
                        .dt-control-button[aria-disabled="true"]:hover {
                            transform: none;
                            box-shadow: none;
                        }
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .dt-transcript-card .dt-transcript-line,
                        .dt-back-button,
                        .dt-check-button,
                        .dt-next-line-button,
                        .dt-control-button,
                        .dt-mode-select,
                        .dt-mode-family-select,
                        .dt-speed-select,
                        .dt-answer-slot-input,
                        .dt-hard-answer-textarea,
                        .dt-transcript-rail,
                        .dt-transcript-translation-toggle {
                            transition: none !important;
                        }
                        .dt-transcript-card .dt-transcript-line:hover,
                        .dt-back-button:hover,
                        .dt-check-button:hover,
                        .dt-next-line-button:hover,
                        .dt-control-button:hover,
                        .dt-transcript-rail:hover,
                        .dt-transcript-translation-toggle:hover {
                            transform: none !important;
                        }
                    }
                    .dt-youtube-media-wrap {
                        position: relative;
                    }
                    .dt-youtube-player-shell {
                        width: 100%;
                        height: 100%;
                    }
                    .dt-youtube-media-wrap.is-hidden {
                        height: 78px !important;
                        min-height: 78px;
                        max-height: 78px !important;
                        aspect-ratio: auto !important;
                        border: 1px dashed #cbd5e1;
                        background: #f8fafc !important;
                    }
                    .dt-youtube-media-wrap.is-hidden .dt-youtube-player-shell {
                        position: absolute;
                        width: 1px;
                        height: 1px;
                        opacity: 0;
                        pointer-events: none;
                        overflow: hidden;
                    }
                    .dt-youtube-hidden-note {
                        min-height: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        padding: 14px 16px;
                        color: #475569;
                        font-size: 13px;
                        font-weight: 800;
                        text-align: center;
                    }
                    body.dark-mode .dt-youtube-media-wrap.is-hidden {
                        border-color: #475569;
                        background: #0f172a !important;
                    }
                    body.dark-mode .dt-youtube-hidden-note {
                        color: #cbd5e1;
                    }
                    .dt-youtube-hide-toggle {
                        min-height: 46px;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 7px;
                        border: 1px solid #dbe4f0;
                        border-radius: 12px;
                        background: #f8fafc;
                        color: #334155;
                        padding: 0 14px;
                        font: inherit;
                        font-size: 13px;
                        font-weight: 900;
                        cursor: pointer;
                    }
                    .dt-youtube-hide-toggle:focus-visible {
                        outline: 3px solid rgba(37,99,235,.22);
                        outline-offset: 2px;
                    }
                    .dt-youtube-hide-toggle:hover {
                        background: #eef6ff;
                        border-color: #bfdbfe;
                        color: #1d4ed8;
                    }
                    body.dark-mode .dt-youtube-hide-toggle {
                        background: #0f172a;
                        border-color: #475569;
                        color: #e2e8f0;
                    }
                    body.dark-mode .dt-youtube-hide-toggle:hover {
                        background: #172554;
                        border-color: #3b82f6;
                        color: #bfdbfe;
                    }
                    @media (max-width: 1320px) and (min-width: 721px) {
                        .dt-practice-grid {
                            grid-template-columns: minmax(0, 1.08fr) minmax(340px, .92fr) !important;
                        }
                        /* Song ngu: giu hai cot den tan 961px (cot phai toi thieu
                           300px) de phong to trinh duyet 150-175% tren man desktop
                           ban chep van nam canh video thay vi roi xuong duoi. */
                        .dt-practice-grid.is-bilingual {
                            grid-template-columns: minmax(0, 1fr) !important;
                        }
                        .dt-transcript-desktop {
                            grid-column: 1 / -1 !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-desktop {
                            grid-column: 1 / -1 !important;
                        }
                        .dt-transcript-desktop .dt-transcript-list {
                            max-height: min(38vh, 360px) !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-list {
                            max-height: min(46vh, 420px) !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-line {
                            height: auto !important;
                            flex: 0 0 auto !important;
                            overflow: visible !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-content,
                        .dt-practice-grid.is-bilingual .dt-transcript-line-translation {
                            overflow: visible !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-line-translation {
                            display: block !important;
                            white-space: normal !important;
                        }
                    }
                    @media (max-width: 960px) and (min-width: 721px) {
                        /* Hep hon nua thi hai cot song ngu khong con du cho. Truoc day
                           ban chep bi day xuong hang duoi nhung video van chi chiem nua
                           hang tren, tao mot khoang trong lon va ep cac the cau. */
                        .dt-practice-grid.is-bilingual {
                            grid-template-columns: minmax(0, 1fr) !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-desktop {
                            grid-column: 1 / -1 !important;
                        }
                    }
                    @media (min-width: 1321px) {
                        /* Tren desktop cho ban chep song ngu cao hon de doc duoc
                           nhieu cau va can doi hon voi khoi video ben trai. */
                        .dt-practice-grid.is-bilingual .dt-transcript-list {
                            max-height: min(40vh, 420px) !important;
                        }
                    }
                    @media (max-width: 1180px) {
                        .dt-speaking-practice {
                            grid-template-columns: 1fr !important;
                        }
                        .dt-speaking-transcript-list {
                            max-height: min(48vh, 420px) !important;
                        }
                    }
                    @media (max-width: 720px) {
                        .dt-practice-grid { grid-template-columns: 1fr !important; }
                        .dt-practice-page-frame {
                            padding: 8px 8px max(16px, env(safe-area-inset-bottom)) !important;
                        }
                        .dt-practice-card,
                        .dt-answer-card,
                        .dt-transcript-card {
                            padding: 10px !important;
                            border-radius: 14px !important;
                        }
                        .dt-practice-header {
                            grid-template-columns: auto minmax(0, 1fr) !important;
                            gap: 8px !important;
                            align-items: center !important;
                        }
                        .dt-practice-header > button {
                            min-height: 42px !important;
                            padding: 0 12px !important;
                            justify-self: start !important;
                            white-space: nowrap !important;
                        }
                        .dt-mode-switch {
                            flex-direction: row !important;
                            align-items: center !important;
                            justify-content: flex-end !important;
                            gap: 6px !important;
                        }
                        .dt-mode-label {
                            display: none !important;
                        }
                        .dt-mode-picker {
                            width: auto !important;
                            min-width: 0 !important;
                        }
                        .dt-mode-picker select {
                            width: 100% !important;
                            min-height: 42px !important;
                            padding-left: 10px !important;
                            font-size: 12px !important;
                        }
                        .dt-mode-select {
                            width: 84px !important;
                        }
                        .dt-youtube-media-wrap {
                            border-radius: 14px !important;
                            max-height: min(40vh, 280px) !important;
                        }
                        .dt-direct-video-player {
                            max-height: min(40vh, 280px) !important;
                        }
                        .dt-direct-video-frame {
                            max-height: min(40vh, 280px) !important;
                        }
                        .dt-playback-controls {
                            width: 100% !important;
                            display: grid !important;
                            grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
                            gap: 7px !important;
                            align-items: center !important;
                        }
                        .dt-control-button {
                            width: 100% !important;
                            height: 42px !important;
                            min-width: 0 !important;
                            border-radius: 12px !important;
                        }
                        .dt-speed-select {
                            width: 100% !important;
                            min-width: 0 !important;
                            min-height: 42px !important;
                            padding: 0 4px !important;
                            text-align: center !important;
                        }
                        .dt-playback-progress {
                            display: grid !important;
                            grid-template-columns: auto minmax(0, 1fr) !important;
                            align-items: center !important;
                            gap: 8px !important;
                            width: 100% !important;
                            margin-top: 0 !important;
                        }
                        .dt-playback-progress > span {
                            font-size: 12px !important;
                            line-height: 1 !important;
                            white-space: nowrap !important;
                        }
                        .dt-playback-progress > button {
                            width: 100% !important;
                            height: 8px !important;
                            min-height: 8px !important;
                            padding: 0 !important;
                            border-radius: 999px !important;
                            align-self: center !important;
                        }
                        .dt-playback-progress > button > span {
                            height: 100% !important;
                        }
                        .dt-shortcut-hints {
                            display: none !important;
                        }
                        .dt-hint-panel {
                            padding: 8px !important;
                        }
                        .dt-answer-editor {
                            column-gap: 6px !important;
                            row-gap: 8px !important;
                            align-items: center !important;
                            padding-top: 0 !important;
                        }
                        .dt-hint-row {
                            gap: 6px !important;
                            margin-bottom: 8px !important;
                        }
                        .dt-answer-slot {
                            position: relative !important;
                            flex-direction: row !important;
                            align-items: center !important;
                            justify-content: center !important;
                            min-width: 34px !important;
                            min-height: 26px !important;
                            gap: 0 !important;
                        }
                        .dt-answer-slot-input,
                        .dt-hint-token {
                            min-width: 34px !important;
                            min-height: 24px !important;
                            height: 24px !important;
                            padding: 2px 6px !important;
                            font-size: 11px !important;
                        }
                        .dt-answer-slot-input {
                            max-width: 74px !important;
                        }
                        .dt-transcript-list {
                            max-height: none !important;
                            min-height: min(42vh, 360px) !important;
                            overflow-y: auto !important;
                            padding-right: 0 !important;
                            padding-bottom: 12px !important;
                            scroll-padding-bottom: 12px !important;
                        }
                        .dt-transcript-header {
                            grid-template-columns: 1fr auto !important;
                        }
                        .dt-transcript-header > div[aria-label] {
                            grid-column: 1 / -1;
                            grid-row: 2;
                        }
                        .dt-practice-grid.is-bilingual {
                            display: flex !important;
                            flex-direction: column !important;
                            gap: 8px !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-practice-card {
                            display: flex !important;
                            flex-direction: column !important;
                            gap: 8px !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-card {
                            margin-top: 0 !important;
                            border-radius: 14px !important;
                            min-height: 0 !important;
                        }
                        .dt-practice-grid.is-bilingual .dt-transcript-list {
                            max-height: min(45vh, 390px) !important;
                            min-height: min(34vh, 300px) !important;
                            padding-bottom: min(40vh, 340px) !important;
                            scroll-padding-bottom: min(40vh, 340px) !important;
                        }
                        .dt-transcript-line {
                            display: block !important;
                            width: 100% !important;
                            height: auto !important;
                            min-height: unset !important;
                            overflow: visible !important;
                            padding: 11px 12px !important;
                            border-radius: 12px !important;
                            box-sizing: border-box !important;
                        }
                        .dt-transcript-line > div,
                        .dt-transcript-line > div > div {
                            overflow: visible !important;
                        }
                        .dt-transcript-line-main {
                            display: block !important;
                            align-items: flex-start !important;
                            gap: 8px !important;
                        }
                        .dt-transcript-english-row {
                            display: grid !important;
                            grid-template-columns: minmax(0, 1fr) auto !important;
                            gap: 8px !important;
                            align-items: start !important;
                        }
                        .dt-transcript-line.is-active {
                            background: #eef4ff !important;
                            border-color: #60a5fa !important;
                            box-shadow: none !important;
                        }
                        .dt-transcript-index {
                            min-width: 28px !important;
                            padding: 3px 7px !important;
                            font-size: 10px !important;
                            transform: translateY(1px);
                        }
                        .dt-transcript-line-text {
                            font-size: 14px !important;
                            line-height: 1.42 !important;
                            font-weight: 850 !important;
                            margin: 0 !important;
                            white-space: normal !important;
                            overflow: visible !important;
                            text-overflow: clip !important;
                            overflow-wrap: anywhere !important;
                            word-break: normal !important;
                        }
                        .dt-transcript-line-translation {
                            display: block !important;
                            margin: 7px 0 0 0 !important;
                            font-size: 12px !important;
                            line-height: 1.48 !important;
                            color: #047857 !important;
                            font-weight: 750 !important;
                            white-space: normal !important;
                            overflow: visible !important;
                            text-overflow: clip !important;
                            overflow-wrap: anywhere !important;
                        }
                        body.dark-mode .dt-transcript-line.is-active {
                            background: #172554 !important;
                            border-color: #60a5fa !important;
                        }
                        body.dark-mode .dt-transcript-line-translation {
                            color: #5eead4 !important;
                        }
                        /* The cau ban chep giu bo cuc grid [icon][noi dung] tren mobile.
                           Cac rule !important o tren la cho transcript shadowing dung chung class. */
                        .dt-transcript-card .dt-transcript-line {
                            display: grid !important;
                            grid-template-columns: 20px minmax(0, 1fr) !important;
                            align-items: start !important;
                            gap: 10px !important;
                        }
                        .dt-transcript-card .dt-transcript-index {
                            min-width: 0 !important;
                            padding: 0 !important;
                            font-size: 11px !important;
                            transform: none;
                        }
                        .dt-transcript-card .dt-transcript-line.is-done {
                            background: var(--dt-transcript-item-done-bg) !important;
                            border-color: var(--dt-transcript-item-done-border) !important;
                        }
                        .dt-transcript-card .dt-transcript-line.is-active {
                            border-color: var(--dt-transcript-item-active-border) !important;
                        }
                        .dt-speaking-controls {
                            grid-template-columns: 1fr !important;
                        }
                        .dt-speaking-transcript-card {
                            min-height: 0 !important;
                            overflow: hidden !important;
                        }
                        .dt-speaking-transcript-list {
                            align-items: stretch !important;
                            min-height: 0 !important;
                            padding-bottom: 12px !important;
                        }
                        .dt-speaking-transcript-line {
                            display: block !important;
                            width: 100% !important;
                            height: auto !important;
                            min-height: 0 !important;
                            overflow: visible !important;
                            padding: 11px 12px !important;
                        }
                        .dt-speaking-transcript-text,
                        .dt-speaking-transcript-ipa,
                        .dt-speaking-transcript-translation {
                            display: block !important;
                            height: auto !important;
                            white-space: normal !important;
                            overflow: visible !important;
                            text-overflow: clip !important;
                            overflow-wrap: anywhere !important;
                        }
                        .dt-speaking-media-frame,
                        .dt-speaking-practice .dt-direct-video-frame {
                            max-height: min(40vh, 320px) !important;
                        }
                        .dt-speaking-practice .dt-direct-video-player {
                            max-height: min(40vh, 320px) !important;
                        }
                    }
                    @media (max-width: 360px) {
                        .dt-practice-header {
                            grid-template-columns: auto minmax(0, 1fr) !important;
                        }
                        .dt-practice-header > button {
                            font-size: 0 !important;
                            width: 42px !important;
                            padding: 0 !important;
                        }
                        .dt-practice-header > button::after {
                            content: '←';
                            font-size: 16px;
                            font-weight: 900;
                        }
                    }
                    .dt-practice-header > button.dt-back-button {
                        width: 40px !important;
                        min-height: 40px !important;
                        padding: 0 !important;
                        font-size: 18px !important;
                    }
                    .dt-practice-header > button.dt-back-button::after {
                        content: none !important;
                    }
                `}),Li(),V==="speaking"&&g&&ws(),V==="dictation"&&wt==="single"&&g&&e.jsxs("section",{ref:$r,className:`dt-practice-grid ${C?"is-bilingual":""} ${Zt?"is-resizable":""}`.replace(/\s+/g," ").trim(),style:Uo,children:[e.jsxs("article",{className:"dt-practice-card",style:{...Go,...er(ie.left)},children:[e.jsxs("div",{style:Vo,children:[e.jsxs("div",{className:"dt-practice-header",style:Xo,children:[e.jsx("button",{type:"button",className:"dt-back-button",onClick:un,style:Fd,"aria-label":"Quay lại",title:"Quay lại",children:"←"}),e.jsxs("div",{className:"dt-mode-switch",style:{...rr,...Je?{position:"relative",zIndex:1201}:null},children:[e.jsx("div",{ref:_r,className:"dt-mode-picker",style:rr,children:e.jsx(Ta,{value:ir,onChange:Jn})}),V==="dictation"&&Pe&&e.jsx("select",{className:"dt-mode-select","aria-label":"Chọn độ khó nghe chép chính tả",value:de.id,onChange:n=>Zn(n.target.value),style:cs,children:jd.map(n=>{const o=me(n);return e.jsx("option",{value:o.id,children:o.label},o.id)})})]})]}),e.jsx("div",{style:qo,children:B?e.jsxs("div",{className:`dt-youtube-media-wrap ${Kt?"is-hidden":""}`,style:nr,children:[e.jsx("div",{className:"dt-youtube-player-shell","aria-hidden":Kt?"true":void 0,children:e.jsx("div",{id:_.current,style:{width:"100%",height:"100%"}})}),Kt&&e.jsx("div",{className:"dt-youtube-hidden-note",children:"Video đang ẩn để bạn tập trung nghe chép chính tả."})]}):Vi()})]}),e.jsxs("div",{style:Zo,children:[e.jsxs("div",{className:"dt-playback-controls",style:{display:"inline-flex",gap:10,flexWrap:"wrap",justifyContent:"center"},children:[e.jsx(bn,{label:"Dòng trước",icon:"prev",onClick:()=>mt(L-1),disabled:L===0}),e.jsx(bn,{label:"Nghe lại",icon:"replay",onClick:()=>xt(!0),disabled:!De}),e.jsx(bn,{label:vt?"Tạm dừng":"Phát",icon:vt?"pause":"play",active:!0,onClick:Ao,disabled:!De,className:ri&&!vt?"dt-play-nudge":""}),e.jsx(bn,{label:"Dòng sau",icon:"next",onClick:()=>mt(L+1),disabled:L===et-1||C}),e.jsx("select",{className:"dt-speed-select","aria-label":"Tốc độ phát",value:gt,onChange:n=>Yr(Number(n.target.value)||1),style:$i,children:[.5,.75,1,1.25,1.5,2].map(n=>e.jsxs("option",{value:n,children:[n,"x"]},n))}),B&&V==="dictation"&&Pe&&e.jsxs("button",{type:"button",className:"dt-youtube-hide-toggle","aria-pressed":Kt,"aria-label":Kt?"Hiện video YouTube":"Ẩn video YouTube",title:Kt?"Hiện video YouTube":"Ẩn video YouTube",onClick:()=>Xr(n=>!n),children:[e.jsx(mr,{}),Kt?"Hiện video":"Ẩn video"]})]}),e.jsxs("div",{className:"dt-playback-progress",style:{display:"flex",flexDirection:"column",gap:8,minWidth:0},children:[e.jsxs("span",{style:{color:"var(--text-light, #64748b)",fontSize:13,fontWeight:700},children:[Na(Dn)," / ",Na(Yt)]}),e.jsx("button",{type:"button",onClick:n=>{var m;if(!Yt)return;const o=n.currentTarget.getBoundingClientRect(),d=(n.clientX-o.left)/o.width,h=Math.max(0,Math.min(d,1))*Yt;if(B){const u=E.current,v=Number(g==null?void 0:g.startTime)||0,k=C?h:v+h;(m=u==null?void 0:u.seekTo)==null||m.call(u,k,!0),R.current=Math.floor(k),Ct(C?k:h);return}const y=b.current;if(y){if(K&&!C){const u=Number(g==null?void 0:g.startTime)||0;y.currentTime=u+h}else y.currentTime=h;K?Mt(y):Jt(y)}},disabled:!Yt,style:{border:"none",borderRadius:999,height:10,padding:0,background:"rgba(148,163,184,.2)",overflow:"hidden",cursor:Yt?"pointer":"default"},children:e.jsx("span",{style:{display:"block",height:"100%",width:`${Yt?Math.max(0,Math.min(Dn/Yt*100,100)):0}%`,background:"#22C55E"}})})]})]}),ri&&!Ae&&e.jsxs("div",{className:"dt-autoplay-hint",role:"status",children:["Nhấn nút ",e.jsx("strong",{children:"Phát ▶"})," để bắt đầu nghe."]}),Ae&&e.jsx("div",{style:{marginTop:14,padding:"12px 14px",borderRadius:14,background:"#FEF2F2",border:"1px solid #FECACA",color:"#B91C1C",fontSize:13,fontWeight:700},children:Ae}),ki&&Ki("dt-transcript-card dt-transcript-mobile"),!C&&e.jsxs("div",{className:"dt-shortcut-hints",style:ns,children:[e.jsxs("span",{children:[e.jsx("kbd",{style:_i,children:"Ctrl"})," để nghe lại"]}),e.jsxs("span",{children:[e.jsx("kbd",{style:_i,children:"Ctrl + Space"})," để xem từ tiếp theo"]})]})]}),Zt&&Gi(1),!C&&e.jsxs("article",{className:"dt-answer-card",style:{...Ko,...er(ie.mid)},children:[Ns(),(O==null?void 0:O.kind)==="success"&&e.jsxs("div",{className:"dt-correct-panel",role:"status",children:[e.jsxs("div",{className:"dt-correct-head",children:[e.jsx("span",{className:"dt-correct-mark","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",focusable:"false",children:e.jsx("path",{d:"M5 13l4 4L19 7"})})}),e.jsx("strong",{children:"Chính xác"}),e.jsx("span",{className:"dt-correct-hint",children:ei?kt?"Hoàn thành bài! Nhấn Enter để sang bài tiếp theo":"Hoàn thành bài!":"Nhấn Enter để sang dòng tiếp theo"})]}),g.translation&&e.jsx("p",{className:"dt-correct-meaning",children:g.translation})]}),ei&&!P&&e.jsxs("div",{className:"dt-finish-card",role:"status",children:[e.jsxs("div",{className:"dt-finish-head",children:[e.jsx("span",{className:"dt-finish-emoji","aria-hidden":"true",children:"🎉"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Bạn đã hoàn thành bài này"}),e.jsx("p",{children:"Đã tự đánh dấu hoàn thành ở danh sách Luyện nghe."})]})]}),kt?e.jsxs("button",{type:"button",className:"dt-finish-next",onClick:wi,children:[e.jsxs("span",{className:"dt-finish-next-label",children:["Bài tiếp theo ",e.jsx("kbd",{children:"Enter"})]}),e.jsx("span",{className:"dt-finish-next-title",children:kt.title}),kt.topicTag?e.jsx("span",{className:"dt-finish-next-topic",children:kt.topicTag}):null]}):e.jsxs("button",{type:"button",className:"dt-finish-next dt-finish-next--list",onClick:un,children:[e.jsx("span",{className:"dt-finish-next-label",children:"Đã hết bài trong danh sách"}),e.jsxs("span",{className:"dt-finish-next-title",children:["Về trang Luyện nghe ",e.jsx("kbd",{children:"Enter"})]})]})]}),(O==null?void 0:O.kind)==="error"&&e.jsxs("div",{className:"dt-wrong-panel",role:"status",children:[e.jsxs("div",{className:"dt-wrong-head",children:[e.jsx("span",{className:"dt-wrong-mark","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",focusable:"false",children:e.jsx("path",{d:"M6 6l12 12M18 6L6 18"})})}),e.jsx("strong",{children:"Chưa đúng"}),e.jsxs("span",{className:"dt-wrong-hint",children:["Đúng ",Wt.matchedCount,"/",Wt.expectedCount," từ",Wt.missingCount>0?` · còn thiếu ${Wt.missingCount} từ`:"",Wt.extraCount>0?` · thừa ${Wt.extraCount} từ`:""]})]}),Wt.tokens.length>0&&e.jsx("div",{className:"dt-wrong-words",children:Wt.tokens.map((n,o)=>e.jsx("span",{className:n.matched?"is-matched":"is-wrong",children:n.value},`typed-${g.index}-${o}`))})]}),(!Ai||Ci)&&e.jsxs("div",{className:"dt-answer-actions",style:rs,children:[e.jsx("div",{style:is}),e.jsxs("div",{style:as,children:[!Ai&&e.jsx("button",{type:"button",className:"dt-check-button",onClick:qn,style:os,children:(O==null?void 0:O.kind)==="error"?"Kiểm tra lại":"Kiểm tra"}),Ci&&e.jsx("button",{type:"button",className:"dt-next-line-button",onClick:()=>mt(L+1),style:ss,children:"Dòng sau"})]})]})]}),Zt&&Gi(2),!ki&&(wo?fs():Ki("dt-transcript-card dt-transcript-desktop",er(ie.right)))]}),V==="dictation"&&wt==="full"&&e.jsxs("section",{className:"dt-full-mode-card",style:gn,children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap",alignItems:"flex-start",marginBottom:16},children:[e.jsxs("div",{children:[e.jsx("div",{style:{display:"inline-flex",padding:"6px 10px",borderRadius:999,background:"#ECFCCB",color:"#3F6212",fontSize:12,fontWeight:800,letterSpacing:".1em",textTransform:"uppercase"},children:"Toàn bài"}),e.jsx("h2",{style:{margin:"12px 0 6px",color:"var(--text, #0f172a)"},children:"Nghe toàn bài rồi quay lại từng dòng"})]}),e.jsx("button",{type:"button",onClick:()=>{Ut({}),Ne({}),Ze({}),ft(null),Bn({}),x!=null&&x.id&&(localStorage.removeItem(lr(x.id)),localStorage.removeItem(ur(x.id)))},style:vn,children:"Xóa câu trả lời đã lưu"})]}),x.hasFullAudio?e.jsx("audio",{controls:!0,style:{width:"100%"},preload:"metadata",src:x.audioUrl||void 0,onLoadedMetadata:n=>{D.current=Math.floor(n.currentTarget.currentTime||0)},onPlay:n=>{D.current=Math.floor(n.currentTarget.currentTime||0)},onSeeked:n=>{D.current=Math.floor(n.currentTarget.currentTime||0)},onTimeUpdate:n=>{cn(n.currentTarget,D)}}):e.jsx("div",{className:"dt-full-mode-empty",style:{padding:"14px 16px",borderRadius:16,background:"#F8FAFC",color:"var(--text-light, #64748b)"},children:"Bài này chỉ có âm thanh theo từng dòng."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,marginTop:16},children:G.map((n,o)=>e.jsxs("article",{className:"dt-full-mode-row",style:{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap",padding:"16px 18px",borderRadius:18,background:"#F8FAFC",border:"1px solid rgba(148,163,184,.14)"},children:[e.jsxs("div",{children:[e.jsxs("span",{style:{display:"inline-flex",marginBottom:10,padding:"6px 10px",borderRadius:999,background:"#ECFCCB",color:"#3F6212",fontSize:12,fontWeight:800},children:["Dòng ",o+1]}),e.jsx("h3",{style:{margin:0,color:"var(--text, #0f172a)"},children:n.text}),n.translation&&e.jsx("p",{style:zd,children:n.translation})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[e.jsxs("strong",{style:{color:"#2563EB"},children:[n.percent,"%"]}),e.jsx("button",{type:"button",onClick:()=>mt(o),style:{...vn,background:"#0F172A",color:"white"},children:"Mở"})]})]},n.index))})]})]})]})}const Fd={width:40,height:40,border:"1px solid rgba(255,255,255,.22)",borderRadius:999,padding:0,background:"rgba(15,23,42,.62)",backdropFilter:"blur(6px)",color:"#FFFFFF",fontSize:18,fontWeight:900,cursor:"pointer"},Pd={position:"fixed",top:68,right:16,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6,zIndex:1400,pointerEvents:"none"},wr={padding:"6px 12px",borderRadius:999,background:"rgba(255, 255, 255, 0.95)",border:"1px solid #BFDBFE",boxShadow:"0 6px 16px rgba(15, 23, 42, 0.14)",backdropFilter:"blur(6px)",color:"#1D4ED8",fontSize:12,fontWeight:800,animation:"dt-reward-pop 0.25s ease"},Dd={borderColor:"#FDE68A",color:"#B45309"},Ld={borderColor:"#BBF7D0",color:"#15803D"},Ea={display:"inline-flex",alignItems:"center",padding:"4px 8px",borderRadius:999,background:"#ECFDF3",color:"#15803D",border:"1px solid #BBF7D0",fontSize:11,fontWeight:800,lineHeight:1},Wd={background:"#FEF3C7",color:"#B45309",borderColor:"#FDE68A"},Bd={margin:"4px 0 0",color:"#047857",fontSize:12,fontWeight:700,lineHeight:1.45},zd={margin:"8px 0 0",color:"#047857",fontSize:14,fontWeight:700,lineHeight:1.5},vn={border:"none",borderRadius:14,background:"#F1F5F9",color:"#0F172A",padding:"11px 14px",fontSize:13,fontWeight:800,fontFamily:"inherit",cursor:"pointer"};export{Gd as default};
