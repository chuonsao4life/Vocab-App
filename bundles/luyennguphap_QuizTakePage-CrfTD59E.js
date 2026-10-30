import{Q as Qi,r as i,R as Ce,j as t,T as _n,o as Ba,U as Fa,p as hn,f as Di,u as Hi,a as Wi,y as Vi,V as ue,d as bn,m as fn,H as tt,L as Gi,h as mn,O as Ki,C as pa}from"./index-VshC62E5.js";import{s as ua,c as Ui,g as Yi,a as Xi,h as Zi,i as Ji,j as Dt,n as er,f as tr,k as nt,l as nr,m as ga,b as ar,o as ir,p as rr,q as ha,r as ba,t as or,u as xn,v as kn,w as sr}from"./ieltsDifficulty-BvB-6S0U.js";import{c as cr,a as lr,p as fa,r as dr,b as ma,u as pr,d as xa,e as ur,f as gr,g as hr,h as br,i as ka,D as wa,s as fr,j as mr,t as xr,l as kr,k as wr,m as va,n as vr,o as _r,q as qe,v as ge,w as Ne,x as _a,y as yr,B as ya,z as bt,A as zr,I as jr,P as qr,C as Nr,Q as Sr,E as za,F as Cr,G as Tr}from"./IeltsReadingExperience-ICZGsdmO.js";const Lr="https://api.dictionaryapi.dev/api/v2/entries/en",Er="https://api.datamuse.com/words",Ar=40,Ir=5,Mr=2500,ja={n:"noun",v:"verb",adj:"adjective",adv:"adverb"},wn=new Map,ft=new Map;function Qa(n){if(typeof AbortSignal>"u"||!AbortSignal.timeout)return n;const s=AbortSignal.timeout(Mr);return n?AbortSignal.any?AbortSignal.any([n,s]):n:s}const Da=/^[A-Za-z][A-Za-z'’-]*$/,jn=n=>Da.test(String(n||"").trim()),qn=n=>String(n||"").trim().split(/\s+/),Ha=n=>{const s=qn(n).map(c=>c.replace(/^[^A-Za-z]+|[^A-Za-z'’-]+$/g,""));return s.length>=2&&s.length<=Ir&&s.every(c=>Da.test(c))},qa=n=>{const s=/-(uk|us|au)\.mp3$/i.exec(String(n||""));return s?s[1].toLowerCase():""},yn=n=>({word:n,partOfSpeech:"",uk:null,us:null}),at=n=>String(n||"").trim().replace(/^\/+|\/+$/g,"").trim();async function Wa(n,{signal:s}={}){const c=String(n||"").trim();if(c.length>Ar)return yn(c);const b=jn(c);if(!b&&!Ha(c))return yn(c);const f=b?await Va(c,{signal:s}):await Rr(c,{signal:s}),x=await $r(f,Na(c),{signal:s});return Pr(x,Na(c),{signal:s})}async function $r(n,s,{signal:c}={}){var b;if(n!=null&&n.partOfSpeech||s.length!==1)return n;try{const f=await fetch(`${Er}?sp=${encodeURIComponent(s[0])}&md=p&max=1`,{signal:Qa(c)});if(!f.ok)return n;const x=(b=await f.json())==null?void 0:b[0];if(String((x==null?void 0:x.word)||"").toLowerCase()!==s[0].toLowerCase())return n;const _=((x==null?void 0:x.tags)||[]).find(w=>ja[w]);return _?{...n,partOfSpeech:ja[_]}:n}catch(f){if(c!=null&&c.aborted)throw f;return n}}function Na(n){return jn(n)?[n]:qn(n).map(s=>s.replace(/^[^A-Za-z]+|[^A-Za-z'’-]+$/g,""))}async function Pr(n,s,{signal:c}={}){var b,f,x,_,w,d,p;if(at((b=n==null?void 0:n.uk)==null?void 0:b.ipa)&&at((f=n==null?void 0:n.us)==null?void 0:f.ipa))return n;try{const j=await Qi.getSpeakingWordIpa(s),v=((x=j==null?void 0:j.data)==null?void 0:x.entries)||{},G=s.map(T=>{var g;return at((g=v==null?void 0:v[T.toLowerCase()])==null?void 0:g.ipa)});if(G.some(T=>!T))return n;const y=`/${G.join(" ")}/`;return{...n,uk:at((_=n==null?void 0:n.uk)==null?void 0:_.ipa)?n.uk:{ipa:y,audio:((w=n==null?void 0:n.uk)==null?void 0:w.audio)||""},us:at((d=n==null?void 0:n.us)==null?void 0:d.ipa)?n.us:{ipa:y,audio:((p=n==null?void 0:n.us)==null?void 0:p.audio)||""}}}catch{return n}}async function Va(n,{signal:s}={}){const c=n.toLowerCase();if(wn.has(c))return wn.get(c);if(ft.has(c))return ft.get(c);const b=(async()=>{var x;let f=yn(n);try{const _=await fetch(`${Lr}/${encodeURIComponent(n)}`,{signal:Qa(s)});if(_.ok){const w=(x=await _.json())==null?void 0:x[0];w&&(f=Or(n,w))}}catch(_){if(s!=null&&s.aborted)throw _}return wn.set(c,f),f})();ft.set(c,b);try{return await b}finally{ft.get(c)===b&&ft.delete(c)}}async function Rr(n,{signal:s}={}){const c=qn(n).map(x=>x.replace(/^[^A-Za-z]+|[^A-Za-z'’-]+$/g,"")),b=await Promise.all(c.map(x=>Va(x,{signal:s}))),f=x=>{const _=b.map(w=>{var d;return at((d=w==null?void 0:w[x])==null?void 0:d.ipa)});return _.some(w=>!w)?null:{ipa:`/${_.join(" ")}/`,audio:""}};return{word:n,partOfSpeech:"",uk:f("uk"),us:f("us")}}function Or(n,s){var _;const c=Array.isArray(s.phonetics)?s.phonetics:[],b=((_=c.find(w=>w==null?void 0:w.text))==null?void 0:_.text)||s.phonetic||"",f=w=>{var j;const d=c.find(v=>qa(v==null?void 0:v.audio)===w),p=(d==null?void 0:d.text)||((j=c.find(v=>(v==null?void 0:v.text)&&qa(v==null?void 0:v.audio)===w))==null?void 0:j.text)||b;return!d&&!p?null:{ipa:String(p||""),audio:(d==null?void 0:d.audio)||""}},x=(s.meanings||[]).find(w=>{var d;return(d=w==null?void 0:w.definitions)==null?void 0:d.length});return{word:s.word||n,partOfSpeech:(x==null?void 0:x.partOfSpeech)||"",uk:f("uk"),us:f("us")}}const Sa="Bài đọc",Br=1600,Ca=6e4,Fr=5,Qr="https://luyentu.com",D=n=>String(n||"").replace(/\s+/g," ").trim(),Se=n=>D(n).toLowerCase();function Ta(){try{return!!localStorage.getItem("token")}catch{return!1}}async function Dr(n,{articleTitle:s}={}){var d,p;const b=((await Ce.getCategories()).data||[]).find(j=>j.name===Sa),f=(b==null?void 0:b.id)??((d=(await Ce.createCategory(Sa)).data)==null?void 0:d.id);if(!f)throw new Error("Không tạo được sổ từ");const x=D(n==null?void 0:n.example),_=D(n==null?void 0:n.exampleVi),w=await Ce.saveWord({word:D(n==null?void 0:n.word),meaning:D(n==null?void 0:n.meaning),partOfSpeech:D(n==null?void 0:n.partOfSpeech),pronunciation:D(n==null?void 0:n.pronunciation),example:x&&_?`${x} (${_})`:x,notes:D(s),categoryId:f});return(p=w==null?void 0:w.data)==null?void 0:p.id}function Hr(n,{contentRef:s,articleTitle:c,email:b}={}){const f=i.useMemo(()=>Array.isArray(n)?n.filter(k=>D(k==null?void 0:k.word)):[],[n]),[x,_]=i.useState(()=>new Map),[w,d]=i.useState(""),[p,j]=i.useState(""),[v,G]=i.useState(""),[y,T]=i.useState(null),[g,H]=i.useState(null),[C,Z]=i.useState(!1),[z,K]=i.useState(!1),[L,F]=i.useState(""),R=i.useRef({timer:null,left:0}),J=i.useCallback(k=>{const A=Array.isArray(k)?k:Array.isArray(k==null?void 0:k.words)?k.words:[];_(new Map(A.map(ae=>[Se(ae.word),ae.id]))),k&&!Array.isArray(k)&&k.luyentu&&H(k.luyentu)},[]),he=i.useCallback(()=>Ta()?Ce.luyentuStatus().then(k=>{k!=null&&k.data&&H(k.data)}).catch(()=>{}):Promise.resolve(),[]);i.useEffect(()=>{const k=A=>{A.persisted&&(K(!1),he())};return window.addEventListener("pageshow",k),()=>window.removeEventListener("pageshow",k)},[he]),i.useEffect(()=>{if(!Ta())return;let k=!0;return Ce.listWords(void 0,{withLuyentu:!0}).then(A=>{k&&J(A.data)}).catch(()=>{}),()=>{k=!1,R.current.timer&&window.clearTimeout(R.current.timer)}},[J]);const be=i.useCallback(()=>{if(R.current.left=Fr,R.current.timer)return;const k=()=>{R.current.timer=null,!(R.current.left<=0)&&(R.current.left-=1,he().finally(()=>{R.current.left>0&&(R.current.timer=window.setTimeout(k,Ca))}))};R.current.timer=window.setTimeout(k,Ca)},[he]),Qe=i.useCallback(async()=>{if(!C){Z(!0);try{const k=await Ce.syncLuyentu();k!=null&&k.data&&H(k.data)}catch{}finally{Z(!1)}}},[C]),ve=i.useCallback(async()=>{var k,A,ae;if(!z){K(!0),F("");try{const X=await Ce.startLuyentuConnection(),de=(k=X==null?void 0:X.data)==null?void 0:k.url;if(!de)throw new Error("Không mở được trang kết nối");window.sessionStorage.setItem("luyentuConnectReturn",`${window.location.pathname}${window.location.search}`),window.location.assign(de)}catch(X){F(((ae=(A=X==null?void 0:X.response)==null?void 0:A.data)==null?void 0:ae.message)||"Không thể mở LT. Vui lòng thử lại."),K(!1)}}},[z]),Me=i.useCallback(async()=>{if(!z){K(!0),F("");try{const k=await Ce.revokeLuyentuConnection();k!=null&&k.data&&H(k.data)}catch{F("Không thể ngắt kết nối. Vui lòng thử lại.")}finally{K(!1)}}},[z]),fe=i.useCallback(async k=>{var X,de,_e;const A=D(k==null?void 0:k.word);if(!A||w)return;d(A),j("");const ae=x.get(Se(A));try{if(ae){await Ce.deleteWord(ae),_(Q=>{const De=new Map(Q);return De.delete(Se(A)),De});return}const V={...k,word:A};if(!D(V.meaning)&&typeof(k==null?void 0:k.resolveMeaning)=="function"&&(V.meaning=await k.resolveMeaning()),!D(V.meaning)){j(A);return}if(!D(V.pronunciation)||!D(V.partOfSpeech))try{const Q=await Wa(A);V.pronunciation=D(V.pronunciation)||((X=Q==null?void 0:Q.us)==null?void 0:X.ipa)||((de=Q==null?void 0:Q.uk)==null?void 0:de.ipa)||"",V.partOfSpeech=D(V.partOfSpeech)||(Q==null?void 0:Q.partOfSpeech)||""}catch{}const ce=await Dr(V,{articleTitle:c});ce&&_(Q=>new Map(Q).set(Se(A),ce)),G(A),window.setTimeout(()=>G(Q=>Q===A?"":Q),1400),g!=null&&g.enabled&&g.connected&&be()}catch(V){const ce=((_e=V==null?void 0:V.response)==null?void 0:_e.status)===409?V.response.data:null;(ce==null?void 0:ce.code)==="LUYENTU_FULL"?H(Q=>({...Q||{},enabled:!0,status:"limit_reached",current:ce.current,limit:ce.limit,waitingWordIds:(Q==null?void 0:Q.waitingWordIds)||[]})):j(A)}finally{d("")}},[c,w,g==null?void 0:g.enabled,g==null?void 0:g.connected,x,be]),O=!!(g!=null&&g.enabled),M=O&&g.connected&&g.status==="limit_reached",se=i.useMemo(()=>new Set((g==null?void 0:g.waitingWordIds)||[]),[g==null?void 0:g.waitingWordIds]),Ht=i.useCallback(k=>{if(!O)return"Đã lưu";if(!g.connected)return g.status==="not_eligible"?"Đã lưu · đăng nhập Google để đồng bộ":"Đã lưu";const A=x.get(Se(k));return g.status==="limit_reached"?se.has(A)?"Đang chờ · Luyện Từ đã đầy":"Đã lưu":g.status==="no_account"?"Đã lưu · sẽ sang Luyện Từ khi bạn đăng ký":g.status==="not_eligible"?"Đã lưu · đăng nhập Google để đồng bộ":"Đã lưu"},[O,g,x,se]),kt=i.useCallback(k=>{const A=s==null?void 0:s.current,ae=Se(k==null?void 0:k.example);if(!A||!ae)return;const X=[...A.querySelectorAll(".passage-sentence-en")].find(de=>Se(de.textContent)===ae);X&&(T(window.scrollY),X.scrollIntoView({behavior:"smooth",block:"center"}),X.classList.add("is-vocab-flash"),window.setTimeout(()=>X.classList.remove("is-vocab-flash"),Br))},[s]),$e=i.useCallback(()=>{y!=null&&(window.scrollTo({top:y,behavior:"smooth"}),T(null))},[y]);return{list:f,savedIds:x,isSaved:k=>x.has(Se(k)),busyWord:w,failedWord:p,justSaved:v,toggleSave:fe,jumpToEntry:kt,goBackToReading:$e,canGoBack:y!=null,luyentu:g,blocked:M,savedLabel:Ht,checkAgain:Qe,checking:C,connectLuyentu:ve,disconnectLuyentu:Me,connecting:z,connectionError:L,email:D(b)}}function Wr(n,s){const c=D(n),b=D(s);if(!c||!b)return c;const f=b.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/['‘’ʼ]/g,"['‘’ʼ]");let x;try{x=new RegExp(`(^|[^\\p{L}\\p{N}])(${f})(?=[^\\p{L}\\p{N}]|$)`,"iu")}catch{return c}const _=x.exec(c);if(!_)return c;const w=_.index+_[1].length,d=w+_[2].length;return[c.slice(0,w),t.jsx("mark",{children:c.slice(w,d)},"hit"),c.slice(d)]}function Vr({filled:n}){return t.jsx("svg",{viewBox:"0 0 16 16",width:"13",height:"13","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M4 2.2h8a.8.8 0 0 1 .8.8v10.6L8 11.1l-4.8 2.5V3a.8.8 0 0 1 .8-.8Z",fill:n?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinejoin:"round"})})}function Gr({entry:n,vocab:s}){var j;const c=D(n.word),b=s.savedIds.has(Se(c)),f=s.busyWord===c,x=s.failedWord===c,_=s.justSaved===c,w=s.blocked&&!b,d=(j=s.luyentu)!=null&&j.limit?`Luyện Từ đã đủ ${s.luyentu.limit} từ`:"Luyện Từ đã đầy";let p=b?s.savedLabel(c):w?d:"Lưu từ";return f?p="Đang lưu…":_?p="Đã lưu":x&&(p="Thử lại"),t.jsxs("div",{className:"avocab-entry",children:[t.jsxs("dt",{className:"avocab-entry__term",children:[t.jsx("span",{className:"avocab-entry__word",lang:"en",children:c}),n.partOfSpeech?t.jsx("span",{className:"avocab-entry__pos",children:D(n.partOfSpeech)}):null,n.pronunciation?t.jsx("span",{className:"avocab-entry__ipa",children:D(n.pronunciation)}):null]}),t.jsxs("dd",{className:"avocab-entry__body",children:[t.jsx("p",{className:"avocab-entry__meaning",children:D(n.meaning)}),n.example?t.jsx("p",{className:"avocab-entry__example",lang:"en",children:Wr(n.example,c)}):null,n.exampleVi?t.jsx("p",{className:"avocab-entry__exampleVi",children:D(n.exampleVi)}):null,t.jsxs("div",{className:"avocab-entry__actions",children:[t.jsxs("button",{type:"button",className:`avocab-act${b||_?" is-saved":""}${x?" is-failed":""}`,disabled:f||w,"aria-pressed":b,onClick:()=>s.toggleSave(n),children:[t.jsx(Vr,{filled:b||_}),p]}),t.jsx("button",{type:"button",className:"avocab-act",onClick:()=>s.jumpToEntry(n),children:"Trong bài ↓"})]})]})]})}function Ga({vocab:n,className:s="avocab-notice"}){const c=n.luyentu;if(!(c!=null&&c.enabled))return null;if(!c.connected)return t.jsxs("p",{className:s,role:"status",children:[c.status==="not_eligible"?"Đăng nhập Ngữ Pháp bằng Google để kết nối LT. Từ của bạn vẫn được lưu ở đây.":"Từ của bạn đang được lưu ở Ngữ Pháp. Kết nối LT để đưa từ sang bộ “Bài đọc”.",c.status!=="not_eligible"&&t.jsxs(t.Fragment,{children:[" "," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.connectLuyentu,disabled:n.connecting,children:n.connecting?"Đang mở…":"Kết nối Luyện Từ"})]}),n.connectionError&&t.jsxs(t.Fragment,{children:[" "," ",n.connectionError]})]});if(c.status==="limit_reached"){const b=(c.waitingWordIds||[]).length;return t.jsxs("p",{className:s,role:"status",children:["Luyện Từ của bạn đã đủ ",c.limit??c.current??""," từ",b?`, ${b} từ đang chờ`:"","."," ","Xoá bớt hoặc ",t.jsx("a",{href:Qr,target:"_blank",rel:"noreferrer",children:"nâng gói"})," để tiếp tục."," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.checkAgain,disabled:n.checking,children:n.checking?"Đang kiểm tra…":"Kiểm tra lại"})," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.disconnectLuyentu,disabled:n.connecting,children:"Ngắt kết nối"})]})}return c.status==="no_account"?t.jsxs("p",{className:s,children:["Tài khoản LT này không còn sẵn sàng. Hãy đăng nhập LT bằng Google và kiểm tra lại."," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.checkAgain,disabled:n.checking,children:"Kiểm tra lại"})," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.disconnectLuyentu,disabled:n.connecting,children:"Ngắt kết nối"})]}):c.status==="ownership_conflict"?t.jsxs("p",{className:s,role:"alert",children:["Một số từ đã nằm trong tài khoản LT khác. Hãy liên hệ hỗ trợ trước khi đồng bộ tiếp."," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.disconnectLuyentu,disabled:n.connecting,children:"Ngắt kết nối"})]}):t.jsxs("p",{className:s,role:"status",children:["Đã kết nối với Luyện Từ. Từ mới sẽ sang bộ “Bài đọc”."," ",t.jsx("button",{type:"button",className:"avocab-act",onClick:n.disconnectLuyentu,disabled:n.connecting,children:"Ngắt kết nối"}),n.connectionError&&t.jsxs(t.Fragment,{children:[" "," ",n.connectionError]})]})}function Kr({vocab:n}){return n.list.length?t.jsxs("section",{className:"avocab-section","aria-labelledby":"avocab-heading",children:[t.jsxs("header",{className:"avocab-section__head",children:[t.jsxs("h2",{id:"avocab-heading",children:["Từ khoá của bài ",t.jsxs("span",{className:"avocab-count",children:[n.list.length," từ"]})]}),n.canGoBack?t.jsx("button",{type:"button",className:"avocab-act avocab-back",onClick:n.goBackToReading,children:"↑ Về chỗ đang đọc"}):null]}),t.jsx(Ga,{vocab:n}),t.jsx("dl",{className:"avocab-list",children:n.list.map((s,c)=>t.jsx(Gr,{entry:s,vocab:n},`${s.word}-${c}`))})]}):null}function Ur({paragraphs:n=[],keyPrefix:s="article",className:c="",keywords:b=[],mode:f="english"}){const[x,_]=i.useState(()=>new Set),w=f==="bilingual",d=Fa(),p=i.useMemo(()=>Xr(b),[b]),j=i.useCallback(v=>{_(G=>{const y=new Set(G);return y.has(v)?y.delete(v):y.add(v),y})},[]);return t.jsx("div",{className:["aread",w?"aread--bilingual":"",c].filter(Boolean).join(" "),children:n.map((v,G)=>{const y=Array.isArray(v)?v:[],T=y.map(L=>L.type==="bilingual"?L.english:L.text).filter(Boolean).join(" ").trim(),g=y.map(L=>L.type==="bilingual"?L.vietnamese:"").filter(Boolean).join(" ").trim(),H=x.has(G),C=`${s}-vi-${G}`,Z=y.reduce((L,F,R)=>(F.type==="bilingual"?F.english:F.text)?R:L,-1),z=d&&T?t.jsx("button",{type:"button",className:"aread-speak","aria-label":"Nghe đoạn này",title:"Nghe đoạn này",onClick:()=>_n(T),children:t.jsx(Ba,{})}):null,K=y.map((L,F)=>{const R=L.type==="bilingual"?L.english:L.text;return R?t.jsxs("span",{className:"aread-sentence",children:[t.jsx("span",{className:"passage-sentence-en",children:Zr(R,p)}),F===Z?null:" "]},`${s}-s-${G}-${F}`):null});return w?t.jsxs("div",{className:"aread-row",children:[t.jsxs("p",{className:"passage-paragraph aread-en",children:[z,K]}),t.jsx("p",{className:"aread-vi",id:C,lang:"vi",children:g||" "})]},`${s}-p-${G}`):t.jsxs(i.Fragment,{children:[t.jsxs("p",{className:"passage-paragraph aread-en",children:[z,K,g?t.jsxs(t.Fragment,{children:[" ",t.jsx("button",{type:"button",className:`aread-translate${H?" is-open":""}`,"aria-expanded":H,"aria-controls":C,"aria-label":H?"Ẩn bản dịch đoạn này":"Xem bản dịch đoạn này",title:H?"Ẩn bản dịch":"Xem bản dịch",onClick:()=>j(G),children:t.jsx(Jr,{})})]}):null]}),g&&H?t.jsx("p",{className:"aread-vi",id:C,lang:"vi",children:g}):null]},`${s}-p-${G}`)})})}const Yr=n=>String(n||"").replace(/\s+/g," ").trim();function Xr(n){const s=[...new Set((n||[]).map(Yr).filter(Boolean))].sort((b,f)=>f.length-b.length);if(!s.length)return null;const c=s.map(b=>b.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/['‘’ʼ]/g,"['‘’ʼ]").replace(/\s+/g,"\\s+"));try{return new RegExp(`(^|[^\\p{L}\\p{N}])(${c.join("|")})(?=[^\\p{L}\\p{N}]|$)`,"giu")}catch{return null}}function Zr(n,s){if(!s)return n;s.lastIndex=0;const c=[];let b=0,f=s.exec(n);for(;f;){const x=f.index+f[1].length,_=x+f[2].length;x>b&&c.push(n.slice(b,x)),c.push(t.jsx("b",{className:"aread-key",children:n.slice(x,_)},`key-${x}`)),b=_,s.lastIndex<=f.index&&(s.lastIndex=f.index+1),f=s.exec(n)}return c.length?(b<n.length&&c.push(n.slice(b)),c):n}function Jr(){return t.jsxs("svg",{viewBox:"0 0 24 24",width:"1em",height:"1em",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:[t.jsx("circle",{cx:"12",cy:"12",r:"8.6"}),t.jsx("path",{d:"M3.4 12h17.2"}),t.jsx("path",{d:"M12 3.4c2.4 2.5 3.6 5.4 3.6 8.6s-1.2 6.1-3.6 8.6c-2.4-2.5-3.6-5.4-3.6-8.6S9.6 5.9 12 3.4z"})]})}function eo({quizId:n,children:s}){const[c,b]=i.useState(!1),[f,x]=i.useState(!1),[_,w]=i.useState(!1);i.useEffect(()=>{if(b(!1),w(!1),x(!1),!n||!vn()){x(!0);return}let j=!0;return hn.getCompletions("reading").then(v=>{if(!j)return;const y=(Array.isArray(v.data)?v.data:[]).some(T=>String(T.contentId)===String(n));b(y),y&&w(!0)}).catch(()=>{}).finally(()=>{j&&x(!0)}),()=>{j=!1}},[n]);const d=i.useCallback(()=>{b(!0),w(!0),!(!n||!vn())&&hn.markCompletion("reading",n).catch(()=>{})},[n]),p=i.useCallback(()=>{b(!1),!(!n||!vn())&&hn.unmarkCompletion("reading",n).catch(()=>{})},[n]);return f?!c&&!_?t.jsx("div",{className:"afinish",children:t.jsx("button",{type:"button",className:"afinish-btn",onClick:d,children:"Đã đọc xong"})}):t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"afinish afinish--done",children:c?t.jsxs(t.Fragment,{children:[t.jsxs("span",{className:"afinish-done",role:"status",children:[t.jsx(to,{})," Đã đọc xong"]}),t.jsx("button",{type:"button",className:"afinish-undo",onClick:p,children:"Bỏ đánh dấu"})]}):t.jsx("button",{type:"button",className:"afinish-btn",onClick:d,children:"Đã đọc xong"})}),s]}):null}function vn(){try{return!!localStorage.getItem("token")}catch{return!1}}function to(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"1em",height:"1em",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M4.5 12.5 9.5 17.5 19.5 6.5"})})}const La=n=>String(n||"").replace(/\s+/g," ").trim().toLowerCase();function no({selection:n,onClose:s,onTranslate:c,returnFocusRef:b,vocab:f}){var be,Qe,ve,Me,fe;const x=i.useRef(null),[_,w]=i.useState({left:10,top:10}),[d,p]=i.useState(null),j=n.text,v=i.useMemo(()=>f.list.find(O=>La(O.word)===La(j))||null,[j,f.list]),G=i.useMemo(()=>jn(j)||Ha(j),[j]),y=i.useCallback(()=>{s(),requestAnimationFrame(()=>{var O,M;return(M=(O=b==null?void 0:b.current)==null?void 0:O.focus)==null?void 0:M.call(O)})},[s,b]);i.useEffect(()=>{const O=M=>{M.key==="Escape"&&y()};return document.addEventListener("keydown",O),()=>document.removeEventListener("keydown",O)},[y]),i.useEffect(()=>{if(p(null),!G)return;const O=new AbortController;return Wa(j,{signal:O.signal}).then(M=>p(M)).catch(()=>{}),()=>O.abort()},[j,G]),i.useLayoutEffect(()=>{const O=()=>{var se;const M=(se=x.current)==null?void 0:se.getBoundingClientRect();M&&w(cr(n.rect,{width:window.innerWidth,height:window.innerHeight},{width:M.width,height:M.height}))};return O(),window.addEventListener("resize",O),()=>window.removeEventListener("resize",O)},[n.rect,n.status,d]);const T=f.isSaved(j),g=f.busyWord===j,H=f.failedWord===j,C=!!f.blocked&&!T,Z=(be=f.luyentu)!=null&&be.limit?`Luyện Từ đã đủ ${f.luyentu.limit} từ`:"Luyện Từ đã đầy",z=(v==null?void 0:v.meaning)||(n.status==="success"?n.translated:""),K=(v==null?void 0:v.example)||n.sentence||"",L=(v==null?void 0:v.exampleVi)||n.sentenceVi||"",F=i.useCallback(()=>{var O,M;f.toggleSave({word:j,meaning:z,resolveMeaning:z?void 0:c,partOfSpeech:(v==null?void 0:v.partOfSpeech)||(d==null?void 0:d.partOfSpeech)||"",pronunciation:(v==null?void 0:v.pronunciation)||((O=d==null?void 0:d.us)==null?void 0:O.ipa)||((M=d==null?void 0:d.uk)==null?void 0:M.ipa)||"",example:K,exampleVi:L})},[v,K,L,z,c,d,j,f]),R=Fa(),J=!!((Qe=d==null?void 0:d.uk)!=null&&Qe.audio||(ve=d==null?void 0:d.us)!=null&&ve.audio),he=((Me=d==null?void 0:d.us)==null?void 0:Me.ipa)||((fe=d==null?void 0:d.uk)==null?void 0:fe.ipa)||"";return t.jsxs("aside",{ref:x,className:"awcard",style:_,role:"dialog","aria-label":`Tra từ ${j}`,children:[t.jsx("button",{type:"button",className:"awcard-close",onClick:y,"aria-label":"Đóng thẻ tra từ",children:"×"}),t.jsx("p",{className:"awcard-word",lang:"en",children:j}),v!=null&&v.partOfSpeech||d!=null&&d.partOfSpeech?t.jsx("p",{className:"awcard-pos",children:(v==null?void 0:v.partOfSpeech)||d.partOfSpeech}):null,R||J?t.jsxs("div",{className:"awcard-pron",children:[t.jsx(Ea,{accent:"uk",label:"UK",data:d==null?void 0:d.uk,text:j,canSpeak:R}),t.jsx(Ea,{accent:"us",label:"US",data:d==null?void 0:d.us,text:j,canSpeak:R})]}):he?t.jsx("p",{className:"awcard-ipa-line",lang:"en",children:he}):null,t.jsx("div",{className:"awcard-meaning",children:v?t.jsx("strong",{lang:"vi",children:v.meaning}):t.jsxs(t.Fragment,{children:[n.status==="ready"?t.jsx("button",{type:"button",className:"awcard-translate",onClick:c,children:"Xem nghĩa"}):null,n.status==="loading"?t.jsx("span",{className:"awcard-dim",children:"Đang tra…"}):null,n.status==="success"?t.jsx("strong",{lang:"vi",children:n.translated}):null,n.status==="error"?t.jsx("span",{className:"awcard-error",children:n.error}):null]})}),K?t.jsxs("div",{className:"awcard-example",children:[t.jsx("p",{className:"awcard-example-en",lang:"en",children:K}),L?t.jsx("p",{className:"awcard-example-vi",lang:"vi",children:L}):null]}):null,t.jsx("button",{type:"button",className:`awcard-save${T?" is-saved":""}`,onClick:F,disabled:g||C,"aria-pressed":T,children:g?"Đang lưu…":H?"Thử lại":T?`${f.savedLabel(j)} ✓ · bấm để bỏ`:C?Z:"Lưu từ"}),t.jsx(Ga,{vocab:f,className:"awcard-note"})]})}function Ea({accent:n,label:s,data:c,text:b,canSpeak:f}){const x=i.useRef(null),_=(c==null?void 0:c.ipa)||"",w=(c==null?void 0:c.audio)||"";if(!w&&!f)return null;const d=()=>{if(w){x.current||(x.current=new Audio(w)),x.current.currentTime=0;const p=x.current.play();p!=null&&p.catch&&p.catch(()=>_n(b,{accent:n}));return}_n(b,{accent:n})};return t.jsxs("button",{type:"button",className:`awcard-pron-btn${w?"":" is-synth"}`,onClick:d,"aria-label":`Nghe giọng ${s}`,title:w?`Giọng ${s}`:`Giọng ${s} (giọng máy)`,children:[t.jsx("span",{className:"awcard-pron-flag",children:s}),_?t.jsx("span",{className:"awcard-ipa",children:_}):null,t.jsx(Ba,{})]})}const Aa="quiz-take:bilingual",Ka="reading-article:view",ao=()=>{try{return window.localStorage.getItem(Ka)==="english"?"english":"bilingual"}catch{return"bilingual"}},Ua="quiz-take:option-vi",io=()=>{try{const n=JSON.parse(window.localStorage.getItem(Ua)||"{}");return n&&typeof n=="object"?n:{}}catch{return{}}},Ia={p5:{en:"Select the best answer to complete the sentence.",vi:"Chọn đáp án đúng nhất để hoàn thành câu."},p6:{en:"Read the text. A word, phrase, or sentence is missing in parts of the text. Select the best answer to complete the text.",vi:"Đọc đoạn văn. Trong đoạn có chỗ thiếu một từ, cụm từ hoặc câu. Chọn đáp án đúng nhất để hoàn thành đoạn văn."},p7:{en:"Read the text and select the best answer for each question.",vi:"Đọc đoạn văn và chọn đáp án đúng nhất cho mỗi câu hỏi."}};function Ma(){return t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false",children:[t.jsx("path",{d:"M4.5 5.5h9v7h-4l-3.5 3v-3H4.5z"}),t.jsx("path",{d:"M10.5 11.5h9v7H18l-3.5 2.5v-2.5h-4z"}),t.jsx("path",{d:"M7 8.7h4M9 7v1.7m-1.3 0c.6.9 1.4 1.5 2.5 1.9M14 16l1.4-3 1.4 3m-2.2-1h1.7"})]})}const ro=n=>{const s=String(n||"").split(/\r?\n/).map(b=>b.trim()).filter(Boolean);if(!s.length)return{englishLines:[],vietnameseLines:[]};const c=s.findIndex(b=>/^Tiếng Việt:/i.test(b));return c<0?{englishLines:s,vietnameseLines:[]}:{englishLines:s.slice(0,c),vietnameseLines:s.slice(c).map((b,f)=>f===0?b.replace(/^Tiếng Việt:\s*/i,""):b).filter(Boolean)}},Ya="reading-passage-split:v1",Xa=30,Za=72,xt=59,zn=n=>Math.min(Za,Math.max(Xa,Number.isFinite(Number(n))?Number(n):xt)),oo=()=>{if(typeof window>"u")return xt;try{const n=window.localStorage.getItem(Ya);return n===null?xt:zn(n)}catch{return xt}},$a=n=>{try{return Cr(window.localStorage.getItem(n))}catch{return[]}},so=(n,s)=>{try{window.localStorage.setItem(n,Tr(s))}catch{}},Pa=n=>String(n||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/gi," ").replace(/^[\s(]*\d+[\s).:\-\u2013\u2014]*/,"").trim().length>0,co=(n=[])=>[...n].sort((s,c)=>Number((s==null?void 0:s.order)||0)-Number((c==null?void 0:c.order)||0)),mt=n=>String(n||"").replace(/\s+/g," ").trim(),lo={basic_reading:"basic",toeic_reading:"toeic",ielts_reading:"ielts"};function po(n){var b;const s=(b=n==null?void 0:n.set)==null?void 0:b.folder,c=lo[s==null?void 0:s.examType];return c?`/quizzes/mode/${c}`:(s==null?void 0:s.examType)==="reading"?String((s==null?void 0:s.name)||"").trim()==="THPT"?"/quizzes/mode/thptqg":"/quizzes/mode/article":"/quizzes"}const we=n=>Array.isArray(n)?n.length>0:n!=null&&n!=="",uo=[/^read the following (announcement|passage|flyer|leaflet|advertisement|notice|email|letter|article|text)\s+and mark the letter a,\s*b,\s*c(?:,|\s+or)\s*d on your answer sheet[\s\S]*?(?:from|questions?)\s+\d+\s*(?:to|-)\s*\d+\.?\s*/i,/^mark the letter a,\s*b,\s*c(?:,|\s+or)\s*d on your answer sheet[\s\S]*?(?:questions?)\s+\d+\s*(?:to|-)\s*\d+\.?\s*/i],Ra=(n="")=>{let s=String(n||"");return uo.forEach(c=>{s=s.replace(c,"")}),s=s.replace(/<p>\s*(?:for more information,\s*)?visit\s+https?:\/\/[^<]+<\/p>\s*/gi,"").replace(/<p>\s*\(?adapted from\s+https?:\/\/[^<]+<\/p>\s*/gi,"").replace(/(?:^|\n)\s*(?:for more information,\s*)?visit\s+https?:\/\/[^\n]+/gi,"").replace(/(?:^|\n)\s*\(?adapted from\s+https?:\/\/[^\n]+/gi,"").replace(/^\s*(?:<p>\s*<\/p>\s*)+/,"").trim(),s},Oa=`



                    /* Trang kết quả là flex cột canh giữa, nên khối con tự co theo nội dung:
                       max-width không đủ, phải đặt width thì mới nở ra đúng 760px. */
                    /* Khối kết quả nằm ngang. Dùng token của dự án (styles.css); chỉ ba dải
                       điểm là token cục bộ vì dự án chưa có sắc hổ phách cho mức trung bình. */
                    .result-hero {
                        --hero-band: var(--green);
                        --hero-ease: cubic-bezier(0.22, 1, 0.36, 1);
                        width: min(760px, 100%);
                        display: grid;
                        grid-template-columns: auto minmax(0, 1fr);
                        align-items: center;
                        column-gap: 28px;
                        row-gap: 14px;
                        padding: 20px 24px;
                        border: 1px solid var(--border);
                        border-radius: 18px;
                        background: var(--surface);
                        box-shadow: 0 2px 10px var(--shadow);
                        text-align: left;
                    }

                    .result-hero[data-band="mid"] { --hero-band: #b45309; }
                    .result-hero[data-band="low"] { --hero-band: var(--red); }

                    .result-hero__score {
                        display: flex;
                        align-items: baseline;
                        flex-wrap: wrap;
                        gap: 10px;
                    }

                    .result-hero__label {
                        flex-basis: 100%;
                        margin: 0;
                        color: var(--muted);
                        font-size: 11px;
                        font-weight: 800;
                        letter-spacing: .06em;
                        text-transform: uppercase;
                    }

                    .result-hero__figure {
                        margin: 0;
                        color: var(--text);
                        font-family: var(--font-display);
                        font-size: 40px;
                        font-weight: 800;
                        line-height: 1;
                        font-variant-numeric: tabular-nums;
                    }

                    .result-hero__figure span {
                        color: var(--muted);
                        font-size: 20px;
                        font-weight: 700;
                    }

                    .result-hero__pct {
                        margin: 0;
                        color: var(--hero-band);
                        font-size: 18px;
                        font-weight: 800;
                    }

                    .result-hero__meta {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px 22px;
                        margin: 0;
                    }

                    .result-hero__meta > div {
                        display: flex;
                        align-items: baseline;
                        gap: 7px;
                    }

                    .result-hero__meta dt {
                        color: var(--muted);
                        font-size: 11px;
                        font-weight: 700;
                        letter-spacing: .04em;
                        text-transform: uppercase;
                    }

                    .result-hero__meta dd {
                        margin: 0;
                        color: var(--text);
                        font-size: 16px;
                        font-weight: 800;
                        font-variant-numeric: tabular-nums;
                    }

                    .result-hero__side {
                        grid-column: 1 / -1;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        flex-wrap: wrap;
                        gap: 10px;
                    }

                    .result-hero__extras {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 10px;
                        min-width: 0;
                    }

                    .result-hero__actions {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: flex-end;
                        gap: 8px;
                    }

                    .result-hero__btn {
                        display: inline-flex;
                        align-items: center;
                        min-height: 36px;
                        padding: 0 14px;
                        border: 1px solid var(--border);
                        border-radius: 10px;
                        background: var(--surface);
                        color: var(--text);
                        font: inherit;
                        font-size: 13px;
                        font-weight: 700;
                        text-decoration: none;
                        white-space: nowrap;
                        cursor: pointer;
                        transition: background 140ms var(--hero-ease), border-color 140ms var(--hero-ease), transform 140ms var(--hero-ease);
                    }

                    .result-hero__btn:hover { background: var(--surface-soft); border-color: var(--muted); }
                    .result-hero__btn:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
                    .result-hero__btn:active { transform: translateY(1px); }
                    .result-hero__btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }

                    .result-hero__btn.warn {
                        border-color: #b45309;
                        color: #b45309;
                    }

                    .result-hero__btn.warn:hover { background: #fffbeb; }

                    .result-hero__btn.primary {
                        border-color: var(--text);
                        background: var(--text);
                        color: var(--surface);
                    }

                    .result-hero__btn.primary:hover { background: var(--primary); border-color: var(--primary); }

                    /* Bảy dạng câu thành chip xếp ngang: hai hàng thay cho bảy hàng. Tỉ lệ đúng
                       đọc được bằng mảng nền lấp từ trái, không cần thêm một cột thanh riêng. */
                    .result-hero__kinds {
                        grid-column: 1 / -1;
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px;
                        margin: 0;
                        padding: 14px 0 0;
                        border-top: 1px solid var(--border);
                        list-style: none;
                    }

                    .result-hero__kind {
                        position: relative;
                        display: inline-flex;
                        align-items: baseline;
                        gap: 8px;
                        overflow: hidden;
                        padding: 6px 12px;
                        border: 1px solid var(--border);
                        border-radius: 999px;
                        background: var(--surface-soft);
                        color: var(--text);
                        font-size: 12.5px;
                        font-weight: 700;
                    }

                    .result-hero__kind::before {
                        content: '';
                        position: absolute;
                        inset: 0 auto 0 0;
                        width: var(--fill, 0%);
                        background: rgba(88, 204, 2, .22);
                    }

                    .result-hero__kind.has-wrong::before { background: rgba(180, 67, 46, .14); }

                    .result-hero__kindLabel,
                    .result-hero__kindCount { position: relative; }

                    .result-hero__kindCount {
                        color: var(--muted);
                        font-variant-numeric: tabular-nums;
                    }

                    body.dark-mode .result-hero {
                        border-color: rgba(148, 163, 184, 0.28);
                        background: #111827;
                    }

                    body.dark-mode .result-hero__kind {
                        border-color: rgba(148, 163, 184, 0.28);
                        background: rgba(148, 163, 184, 0.12);
                        color: #e2e8f0;
                    }

                    body.dark-mode .result-hero__btn {
                        border-color: rgba(148, 163, 184, 0.4);
                        background: transparent;
                        color: #e2e8f0;
                    }

                    body.dark-mode .result-hero__btn.primary {
                        border-color: #e2e8f0;
                        background: #e2e8f0;
                        color: #0f172a;
                    }

                    @media (max-width: 720px) {
                        .result-hero {
                            grid-template-columns: minmax(0, 1fr);
                            padding: 18px;
                        }

                        .result-hero__side {
                            align-items: stretch;
                        }

                        .result-hero__actions { justify-content: flex-start; }
                    }

                    .result-summary {
                        width: min(760px, 100%);
                        margin: 18px auto 0;
                        text-align: left;
                    }

                    .result-summary__title {
                        margin: 0 0 10px;
                        font-size: 15px;
                        font-weight: 800;
                        color: #0f172a;
                    }

                    .result-summary__grid {
                        list-style: none;
                        margin: 0;
                        padding: 0;
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 2px 24px;
                    }

                    .result-summary__row {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        padding: 5px 4px;
                        font-size: 13.5px;
                        color: #475569;
                    }

                    .result-summary__no {
                        flex: 0 0 auto;
                        min-width: 34px;
                        height: 26px;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 999px;
                        background: #eef2ff;
                        color: #3730a3;
                        font-size: 12.5px;
                        font-weight: 800;
                    }

                    .result-summary__row.is-wrong .result-summary__no { background: #fee2e2; color: #991b1b; }
                    .result-summary__row.is-blank .result-summary__no { background: #fef3c7; color: #92400e; }

                    .result-summary__answer { flex: 1 1 auto; min-width: 0; }
                    .result-summary__answer strong { color: #0f172a; }
                    .result-summary__picked { font-style: italic; }
                    .result-summary__blank { color: #94a3b8; }

                    .result-summary__mark {
                        flex: 0 0 auto;
                        width: 18px;
                        text-align: center;
                        font-weight: 800;
                        color: #64748b;
                    }

                    .result-summary__row.is-correct .result-summary__mark { color: #16a34a; }
                    .result-summary__row.is-wrong .result-summary__mark { color: #dc2626; }

                    .result-summary__detail {
                        flex: 0 0 auto;
                        padding: 0;
                        border: none;
                        background: none;
                        color: #2563eb;
                        font: inherit;
                        font-weight: 700;
                        cursor: pointer;
                    }

                    .result-summary__detail:hover { text-decoration: underline; }

                    body.dark-mode .result-summary__title { color: #f1f5f9; }
                    body.dark-mode .result-summary__row { color: #cbd5e1; }
                    body.dark-mode .result-summary__answer strong { color: #f1f5f9; }

                    body.dark-mode .result-summary__no {
                        background: rgba(99, 102, 241, 0.2);
                        color: #c7d2fe;
                    }

                    body.dark-mode .result-summary__row.is-wrong .result-summary__no {
                        background: rgba(239, 68, 68, 0.22);
                        color: #fecaca;
                    }

                    body.dark-mode .result-summary__row.is-blank .result-summary__no {
                        background: rgba(245, 158, 11, 0.22);
                        color: #fde68a;
                    }

                    body.dark-mode .result-summary__detail { color: #93c5fd; }

                    @media (max-width: 640px) {
                        .result-summary__grid { grid-template-columns: minmax(0, 1fr); }
                    }

                    .review-detail-backdrop {
                        position: fixed;
                        inset: 0;
                        z-index: 1500;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 20px;
                        background: rgba(15, 23, 42, 0.55);
                    }

                    .review-detail {
                        width: min(880px, 100%);
                        max-height: min(90vh, 900px);
                        display: flex;
                        flex-direction: column;
                        border-radius: 16px;
                        background: #fff;
                        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.3);
                        text-align: left;
                    }

                    .review-detail__bar {
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        padding: 18px 20px 0;
                    }

                    .review-detail__title {
                        flex: 1 1 auto;
                        margin: 0;
                        font-size: 18px;
                        font-weight: 800;
                        color: #0f172a;
                    }

                    .review-detail__close {
                        flex: 0 0 auto;
                        width: 32px;
                        height: 32px;
                        border: none;
                        border-radius: 8px;
                        background: transparent;
                        color: #64748b;
                        font-size: 22px;
                        line-height: 1;
                        cursor: pointer;
                    }

                    .review-detail__close:hover { background: #f1f5f9; color: #0f172a; }

                    .review-detail__meta {
                        display: flex;
                        align-items: center;
                        flex-wrap: wrap;
                        gap: 8px;
                        padding: 10px 20px 0;
                        font-size: 12px;
                        font-weight: 800;
                    }

                    .review-detail__quiz {
                        margin: 4px 0 0;
                        padding: 0 20px;
                        color: #475569;
                        font-size: 14px;
                        font-weight: 700;
                    }

                    /* Bài đọc đi kèm (Part 6/7): cuộn riêng, chừa chỗ cho phương án bên dưới. */
                    .review-detail__passage {
                        position: relative; /* offsetTop của chỗ điền tính theo ô này */
                        max-height: 38vh;
                        overflow-y: auto;
                        margin: 0 0 14px;
                        padding: 12px 14px;
                        border: 1px solid #e2e8f0;
                        border-radius: 12px;
                        background: #f8fafc;
                        font-size: 15px;
                        line-height: 1.6;
                    }

                    .result-review__correct {
                        margin: 10px 0 0;
                        color: #15803d;
                        font-size: 14px;
                        font-weight: 700;
                    }

                    .result-review__details {
                        margin: 10px 0 0;
                    }

                    .result-review__details > summary {
                        cursor: pointer;
                        color: #1d4ed8;
                        font-size: 14px;
                        font-weight: 700;
                        list-style: none;
                    }

                    .result-review__details > summary::-webkit-details-marker { display: none; }
                    .result-review__details > summary::after { content: ' ▾'; }
                    .result-review__details[open] > summary::after { content: ' ▴'; }

                    body.dark-mode .review-detail__quiz { color: #cbd5e1; }
                    body.dark-mode .review-detail__passage {
                        border-color: rgba(148, 163, 184, 0.28);
                        background: rgba(15, 23, 42, 0.5);
                    }
                    body.dark-mode .result-review__correct { color: #86efac; }
                    body.dark-mode .result-review__details > summary { color: #93c5fd; }

                    /* Chỉ phần nội dung cuộn, thanh tiêu đề và nút chuyển câu luôn thấy. */
                    .review-detail__body {
                        flex: 1 1 auto;
                        min-height: 0;
                        overflow-y: auto;
                        padding: 14px 20px 4px;
                    }

                    .review-detail__nav {
                        flex: 0 0 auto;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 10px;
                        padding: 12px 20px 18px;
                        border-top: 1px solid #e2e8f0;
                    }

                    .review-detail__nav button {
                        min-height: 34px;
                        padding: 0 14px;
                        border: 1px solid #cbd5e1;
                        border-radius: 10px;
                        background: #fff;
                        color: #334155;
                        font: inherit;
                        font-size: 13px;
                        font-weight: 700;
                        cursor: pointer;
                    }

                    .review-detail__nav button:disabled { opacity: .45; cursor: not-allowed; }

                    .review-detail__pos {
                        color: #64748b;
                        font-size: 13px;
                        font-weight: 700;
                        font-variant-numeric: tabular-nums;
                    }

                    body.dark-mode .review-detail { background: #111827; }
                    body.dark-mode .review-detail__title { color: #f8fafc; }
                    body.dark-mode .review-detail__nav { border-top-color: rgba(148, 163, 184, 0.28); }

                    body.dark-mode .review-detail__nav button {
                        border-color: rgba(148, 163, 184, 0.4);
                        background: transparent;
                        color: #e2e8f0;
                    }





                    .result-review__kind {
                        padding: 2px 8px;
                        border-radius: 999px;
                        background: #f1f5f9;
                        color: #475569;
                        font-weight: 700;
                    }

                    .result-review__flag { color: #b45309; }

                    .result-review__verdict { margin-left: auto; color: #475569; }

                    .result-review__question {
                        margin: 0 0 10px;
                        color: #0f172a;
                        font-size: 14px;
                        line-height: 1.55;
                    }

                    .result-review__options {
                        list-style: none;
                        margin: 0 0 10px;
                        padding: 0;
                        display: flex;
                        flex-direction: column;
                        gap: 4px;
                    }

                    .result-review__option {
                        display: flex;
                        align-items: baseline;
                        gap: 8px;
                        padding: 5px 8px;
                        border-radius: 8px;
                        font-size: 13.5px;
                        color: #475569;
                    }

                    .result-review__option.is-correct {
                        background: #dcfce7;
                        color: #166534;
                        font-weight: 700;
                    }

                    .result-review__option.is-picked-wrong {
                        background: #fee2e2;
                        color: #991b1b;
                        font-weight: 700;
                    }

                    .result-review__letter {
                        flex: 0 0 auto;
                        font-weight: 800;
                    }

                    .result-review__optionText { flex: 1 1 auto; }

                    .result-review__tag {
                        flex: 0 0 auto;
                        font-size: 11px;
                        font-weight: 800;
                        text-transform: uppercase;
                        letter-spacing: .03em;
                    }

                    .result-review__plain {
                        margin: 0 0 10px;
                        font-size: 13.5px;
                        color: #475569;
                    }

                    .result-review__explanation {
                        padding-top: 10px;
                        border-top: 1px dashed #e2e8f0;
                        color: #334155;
                        font-size: 13.5px;
                        line-height: 1.6;
                    }


                    body.dark-mode .result-review__question { color: #f1f5f9; }

                    body.dark-mode .result-review__kind {
                        background: rgba(148, 163, 184, 0.18);
                        color: #cbd5e1;
                    }

                    body.dark-mode .result-review__option { color: #cbd5e1; }

                    body.dark-mode .result-review__option.is-correct {
                        background: rgba(34, 197, 94, 0.2);
                        color: #bbf7d0;
                    }

                    body.dark-mode .result-review__option.is-picked-wrong {
                        background: rgba(239, 68, 68, 0.22);
                        color: #fecaca;
                    }

                    body.dark-mode .result-review__explanation {
                        border-top-color: rgba(148, 163, 184, 0.28);
                        color: #cbd5e1;
                    }

`;function xo({user:n,setUser:s,initialQuiz:c=null,translateArticle:b=yr}={}){var ca,la,da;const{quizId:f}=Di(),x=Hi(),_=Wi(),[w]=Vi(),d=w.get("mode")||"instant",[p,j]=i.useState(c),[v,G]=i.useState(!c),[y,T]=i.useState(0),[g,H]=i.useState({}),[C,Z]=i.useState({}),[z,K]=i.useState(!1),L=ga(d)&&!z,[F,R]=i.useState(null),[J,he]=i.useState(!1),[be,Qe]=i.useState(()=>Date.now()),[ve,Me]=i.useState({}),[fe,O]=i.useState(()=>{try{return window.localStorage.getItem(Aa)==="1"}catch{return!1}});i.useEffect(()=>{try{window.localStorage.setItem(Aa,fe?"1":"0")}catch{}},[fe]);const M=fe&&!L,[se,Ht]=i.useState(ao);i.useEffect(()=>{try{window.localStorage.setItem(Ka,se)}catch{}},[se]);const kt=i.useCallback(e=>M||!!ve[e],[M,ve]),[$e,k]=i.useState(io),[A,ae]=i.useState({}),X=i.useRef(new Set),[de,_e]=i.useState(null),[V,ce]=i.useState(oo),Q=i.useRef(null),De=i.useRef(null),Nn=i.useRef(0),Sn=i.useRef(null),Cn=i.useRef(null),Tn=i.useRef(null),He=i.useRef(null),Wt=i.useRef(0);He.current||(He.current=lr(b));const[We,ye]=i.useState(null),[it,rt]=i.useState(null),[le,Vt]=i.useState(()=>new Set),[Gt,Ln]=i.useState(0),[Ja,En]=i.useState(!1),[ei,Kt]=i.useState(!1),[An,wt]=i.useState(null),[ot,Ve]=i.useState(null),[Ge,ze]=i.useState(!1),[Te,Ut]=i.useState(!1),[ti,Yt]=i.useState(null),[ni,ai]=i.useState(null),[Xt,In]=i.useState(null),[Le,Pe]=i.useState("idle"),[Re,vt]=i.useState(null),Ee=i.useRef(0),[st,ct]=i.useState("loading"),[_t,yt]=i.useState("idle"),Mn=i.useRef(!1),lt=i.useRef(null);i.useEffect(()=>{if(c)return;(async()=>{try{const a=await tt.getQuiz(f);j(a.data)}catch(a){console.error("Error fetching quiz:",a)}finally{G(!1)}})()},[c,f]),i.useEffect(()=>()=>{var e;return(e=He.current)==null?void 0:e.dispose()},[]),i.useEffect(()=>{const e=a=>{var r,l;a.type==="pointerdown"&&!((l=(r=a.target).closest)!=null&&l.call(r,".awcard"))&&_e(null)};return document.addEventListener("pointerdown",e),()=>{document.removeEventListener("pointerdown",e)}},[]);const Zt=i.useCallback(async e=>{const a=++Wt.current;_e(r=>(r==null?void 0:r.text)===e.text?{...r,status:"loading",error:null}:e);try{const r=await He.current.translate(e.text);return Wt.current!==a?"":(_e(l=>(l==null?void 0:l.text)===e.text?{...l,translated:r,status:"success"}:l),r)}catch(r){return(r==null?void 0:r.name)!=="AbortError"&&_e(l=>(l==null?void 0:l.text)===e.text?{...l,error:r.message,status:"error"}:l),""}},[]),$n=i.useMemo(()=>{const e=new Map;for(const a of(p==null?void 0:p.passages)||[]){const r=fa(ue(ua(a.passage)));for(const l of r)for(const o of l)(o==null?void 0:o.type)!=="bilingual"||!o.english||!o.vietnamese||e.set(mt(o.english),o.vietnamese)}return e},[p==null?void 0:p.passages]),Pn=i.useCallback((e=!1)=>{const a=dr(window.getSelection(),De.current);if(!a)return;He.current.abort(),Wt.current+=1;const r={text:a.text,rect:a.rect,sentence:a.sentence||"",sentenceVi:a.sentence&&$n.get(mt(a.sentence))||"",status:e?"ready":"loading"};_e(r),e||Zt(r)},[$n,Zt]),Rn=((la=(ca=p==null?void 0:p.set)==null?void 0:ca.folder)==null?void 0:la.examType)==="ielts_reading",zt=i.useMemo(()=>Ui(p),[p]),ii=i.useMemo(()=>Yi(zt),[zt]),ri=w.get("part")||"all",me=Xi(ri,ii),dt=i.useMemo(()=>Zi(zt,me),[zt,me]),U=ti||dt,pe=i.useMemo(()=>Ji(U),[U]),I=pe[y],B=(I==null?void 0:I.questions)||[],Ae=B[0];i.useEffect(()=>{B.length&&(B.some(e=>e.id===it)||rt(B[0].id))},[B,it]);const Oe=B.find(e=>e.id===it)||Ae,Ke=(We?U.find(e=>e.id===We):null)||Ae,Y=U.length,ie=pe.length;pe.some(e=>e.questions.length>1)&&pe.some(e=>e.questions.length===1);const jt=i.useMemo(()=>new Set(pe.filter(e=>e.questions.length>1).flatMap(e=>e.questions.map(a=>a.id))),[pe]),On=B.length>1,Ue=i.useMemo(()=>U.filter(e=>we(g[e.id])).length,[U,g]);I!=null&&I.passageId;const Ye=((da=x.state)==null?void 0:da.from)||po(p),te=i.useMemo(()=>U.some(e=>Dt(e)),[U]),qt=i.useMemo(()=>co((p==null?void 0:p.passages)||[]),[p==null?void 0:p.passages]),Jt=Y===0&&qt.some(e=>String((e==null?void 0:e.passage)||"").trim()),je=i.useMemo(()=>qt.find(e=>String((e==null?void 0:e.passage)||"").trim())||null,[qt]),Bn=i.useMemo(()=>er((p==null?void 0:p.title)||""),[p==null?void 0:p.title]),Nt=Hr(Jt?je==null?void 0:je.vocab:null,{contentRef:De,articleTitle:p==null?void 0:p.title,email:n==null?void 0:n.email}),Fn=i.useMemo(()=>tr({description:p==null?void 0:p.description,title:p==null?void 0:p.title,passage:je==null?void 0:je.passage}),[je==null?void 0:je.passage,p==null?void 0:p.description,p==null?void 0:p.title]),oi=i.useMemo(()=>Nt.list.map(e=>e.word).filter(Boolean),[Nt.list]),St=te&&!(I!=null&&I.passageId),re=I!=null&&I.passageId&&(p!=null&&p.passages)?p.passages.find(e=>e.id===I.passageId):null,en=i.useMemo(()=>ue(Ra((re==null?void 0:re.passage)||"")),[re==null?void 0:re.passage]),tn=i.useMemo(()=>ma(en),[en]),Be=`passage-highlights:${f}:${d}`,[Xe,pt]=i.useState(()=>$a(Be)),[N,Ze]=i.useState(null),nn=fr(),ut=i.useRef(null),an=i.useRef(Xe);an.current=Xe;const Qn=i.useRef(Be),[Ct,Tt]=pr(`passage-notes:${f}:${d}`),rn=i.useRef(Ct);rn.current=Ct,i.useEffect(()=>{if(Qn.current===Be){so(Be,Xe);return}Qn.current=Be,pt($a(Be))},[Be,Xe]),i.useEffect(()=>{xa(ut.current,Xe,Ct)}),i.useEffect(()=>()=>ur(),[]);const on=i.useRef(null),Dn=i.useCallback(e=>{var a;if((a=on.current)==null||a.disconnect(),on.current=null,ut.current=e,e&&typeof MutationObserver=="function"){const r=new MutationObserver(()=>xa(e,an.current,rn.current));r.observe(e,{childList:!0,subtree:!0}),on.current=r}},[]),si=i.useCallback(e=>{Sn.current=e,Dn(e)},[Dn]);i.useEffect(()=>{if(!N)return;const e=r=>{var l,o;(o=(l=r.target).closest)!=null&&o.call(l,".passage-selection-toolbar")||Ze(null)},a=r=>{var l,o;(o=(l=r.target)==null?void 0:l.closest)!=null&&o.call(l,".passage-selection-toolbar")||Ze(null)};return document.addEventListener("pointerdown",e,!0),document.addEventListener("scroll",a,!0),()=>{document.removeEventListener("pointerdown",e,!0),document.removeEventListener("scroll",a,!0)}},[N]);const Lt=i.useRef(!1),Hn=i.useCallback(e=>{var r,l;if(!nn)return;const a=gr(ut.current);if(!a||!a.text.trim()){const o=((r=e==null?void 0:e.changedTouches)==null?void 0:r[0])||e,h=(o==null?void 0:o.clientX)!=null?hr(ut.current,o.clientX,o.clientY):null,u=h?br(rn.current,h.key,h.offset):null;u&&Ze({spans:u.spans,text:u.quote,rect:{left:o.clientX,width:0,top:o.clientY-12,bottom:o.clientY+12},color:null,openNote:!0});return}pt(o=>ka(o,a.spans,wa)),(l=window.getSelection())==null||l.removeAllRanges(),Lt.current=!0,setTimeout(()=>{Lt.current=!1},0),Ze({...a,color:wa,before:an.current})},[nn]),ci=i.useCallback(e=>{Lt.current&&(Lt.current=!1,e.preventDefault(),e.stopPropagation())},[]),Je=i.useCallback(()=>{var e;(e=window.getSelection())==null||e.removeAllRanges(),Ze(null)},[]),li=i.useCallback(e=>{pt(a=>ka(a,(N==null?void 0:N.spans)||[],e)),Je()},[Je,N]),di=i.useCallback(()=>{pt(e=>mr(e,(N==null?void 0:N.spans)||[])),Je()},[Je,N]),pi=i.useCallback(()=>{pt(e=>xr((N==null?void 0:N.before)||e,(N==null?void 0:N.spans)||[])),Je()},[Je,N]),ui=i.useCallback(()=>kr(N==null?void 0:N.text,wr(ut.current,N==null?void 0:N.spans),e=>He.current.translate(e)),[N]),gi=N?va(Ct,N.spans):null,hi=i.useCallback(e=>{N&&Tt(a=>{var r;return vr(a,{id:(r=va(a,N.spans))==null?void 0:r.id,spans:N.spans,quote:N.text,text:e})})},[N,Tt]),bi=i.useCallback(e=>{Tt(a=>_r(a,e))},[Tt]),Et=i.useMemo(()=>{const e={};return B.forEach(a=>{const r=nt(a);if(r==null||!(z||d==="instant"&&C[a.id]))return;const o=g[a.id],h=(a.options||[]).find(u=>qe(a,u));e[r]={answer:h??Ne(a),picked:Array.isArray(o)?o.join(", "):String(o??""),correct:ge(a,o),answered:we(o)}}),e},[g,C,B,d,z]),fi=i.useMemo(()=>_a(tn,Et),[tn,Et]),Wn=i.useMemo(()=>nr(B,(I==null?void 0:I.questionPositions)||[]),[B,I==null?void 0:I.questionPositions]);i.useEffect(()=>{T(0),H({}),Z({}),K(!1),R(null),Yt(null),Ut(!1),Me({}),ye(null),ze(!1),Ee.current+=1,Pe("idle"),vt(null)},[me]),i.useEffect(()=>{y>=ie&&ie>0&&T(0)},[y,ie]);const Vn=i.useCallback(e=>{Me(a=>({...a,[e]:!a[e]}))},[]),Gn=i.useCallback((e,a)=>{if(!a||L||M||te)return null;const r=!!ve[e];return t.jsx("button",{type:"button",className:`translation-toggle ${r?"open":""}`,"aria-expanded":r,"aria-label":"Dịch câu",title:"Dịch câu",onClick:()=>Vn(e),children:t.jsx(Ma,{})})},[M,te,ve,Vn,L]),mi=i.useCallback(e=>{var o;const a=(o=Sn.current)==null?void 0:o.getBoundingClientRect();if(!a||a.width<=0)return;e.preventDefault();const r=h=>ce(zn((h.clientX-a.left)/a.width*100)),l=()=>{window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",l),document.body.classList.remove("is-resizing-passage")};document.body.classList.add("is-resizing-passage"),window.addEventListener("pointermove",r),window.addEventListener("pointerup",l)},[]),xi=i.useCallback(e=>{ce(a=>zn(a+e))},[]);i.useEffect(()=>{try{window.localStorage.setItem(Ya,String(V))}catch{}},[V]),i.useEffect(()=>{if(!te||!I)return;const e=z||I.questions.some(o=>C[o.id]);if(!M&&!e)return;const a=X.current,r=[];if(I.questions.forEach(o=>{(o.options||[]).forEach((h,u)=>{var $;if(String((($=o.optionMeanings)==null?void 0:$[u])||"").trim())return;const m=mt(h);!m||$e[m]!==void 0||a.has(m)||(a.add(m),r.push(m))})}),!r.length)return;const l=new AbortController;return(async()=>{for(const o of r)try{const h=await b(o,{signal:l.signal});k(u=>({...u,[o]:mt(h)}))}catch(h){if((h==null?void 0:h.name)==="AbortError"){r.forEach(u=>a.delete(u));return}k(u=>({...u,[o]:""}))}finally{a.delete(o)}})(),()=>l.abort()},[M,C,I,te,$e,z,b]),i.useEffect(()=>{try{window.localStorage.setItem(Ua,JSON.stringify($e))}catch{}},[$e]);const ki=i.useCallback((e,a)=>t.jsx(ya,{className:"passage-content passage-content-paragraphs",keyPrefix:`passage-${a}`,paragraphs:e,hoverTranslate:!L,hoverReveal:!1,showAll:M}),[M,L]),wi=(e,a=null)=>{const r=`question-${e.id}`,l=!L&&Pa(e.question)?e.meaning:"",o=!te&&l&&kt(r)?t.jsxs(t.Fragment,{children:[" ",t.jsxs("span",{className:"question-meaning-inline",children:["(",e.meaning,")"]})]}):null;return re?t.jsx("p",{className:"question-text question-text--inline",children:t.jsx("span",{"data-hl-key":`question-${e.id}`,"data-vi":l||void 0,dangerouslySetInnerHTML:{__html:ue(e.question)}})}):t.jsxs("p",{className:"question-text question-text--inline",children:[t.jsx("span",{"data-hl-key":`question-${e.id}`,"data-vi":l||void 0,dangerouslySetInnerHTML:{__html:ue(e.question)}})," ",Gn(r,l),o]})},sn=i.useCallback((e,a)=>{if(!e||d==="instant"&&C[e.id])return;const r=bt(e)?zr(g[e.id],a):a;if(H(l=>({...l,[e.id]:r})),rt(e.id),!bt(e)&&d==="instant"&&!jt.has(e.id)){const l=ge(e,r);Z(o=>({...o,[e.id]:{checked:!0,correct:l}})),ye(e.id),l?bn():fn()}},[g,jt,d,C]),vi=i.useCallback(()=>{if(!B.length)return;const e={};let a=!0;B.forEach(r=>{const l=ge(r,g[r.id]);e[r.id]={checked:!0,correct:l},l||(a=!1)}),Z(r=>({...r,...e})),ye(null),a?bn():fn()},[g,B]),At=i.useCallback((e=Ae)=>{if(!e)return;const a=ge(e,g[e.id]);Z(r=>({...r,[e.id]:{checked:!0,correct:a}})),ye(e.id),a?bn():fn()},[g,Ae]),_i=i.useCallback(()=>{y<ie-1&&T(e=>e+1)},[y,ie]),yi=i.useCallback(()=>{y>0&&T(e=>e-1)},[y]),Ie=d==="instant"&&U.every(e=>C[e.id]),oe=ga(d),xe=i.useMemo(()=>oe?ar(p,me):0,[me,oe,p]),Kn=z||!!F||Ge||Jt||Y===0;i.useEffect(()=>{if(Kn)return;const e=()=>Ln(Math.floor((Date.now()-be)/1e3));e();const a=window.setInterval(e,1e3);return()=>window.clearInterval(a)},[Kn,be]);const et=xe>0?Math.max(0,xe-Gt):0,Un=i.useCallback(e=>{Vt(a=>{const r=new Set(a);return r.has(e)?r.delete(e):r.add(e),r})},[]),It=Y>0&&!z&&!F&&!Ge&&(Object.keys(g).length>0||le.size>0||oe);i.useEffect(()=>{if(!It)return;const e=a=>(a.preventDefault(),a.returnValue="","");return window.addEventListener("beforeunload",e),()=>window.removeEventListener("beforeunload",e)},[It]);const cn=oe&&Y>0&&!z,gt=i.useMemo(()=>ir({mode:d,draftSaveState:_t,answeredCount:Object.keys(g).length}),[g,_t,d]),Yn=i.useCallback(e=>{if(!It){_(e);return}wt(e)},[It,_]),ln=i.useMemo(()=>U.filter(e=>le.has(e.id)).length,[U,le]),Mt=i.useMemo(()=>{if(!z)return C;const e={};return U.forEach(a=>{const r=g[a.id];e[a.id]={checked:!0,correct:we(r)&&ge(a,r)}}),e},[U,g,C,z]),Xn=i.useMemo(()=>rr(U,Mt),[U,Mt]),$t=(e,a)=>{if(a==null)return"";const l=((e==null?void 0:e.options)||[]).filter(o=>String(o||"").trim()).indexOf(a);return l>=0?String.fromCharCode(65+l):""},ne=i.useMemo(()=>U.map((e,a)=>{const r=g[e.id],l=we(r),o=Mt[e.id];return{question:e,answer:r,answered:l,correct:!!(o!=null&&o.correct),flagged:le.has(e.id),kindLabel:ha(ba(e)),number:nt(e)??a+1,correctLetter:$t(e,(e.options||[]).find(h=>qe(e,h))),pickedLetter:$t(e,Array.isArray(r)?r[0]:r)}}),[U,g,le,Mt]),Pt=B.length>0&&B.every(e=>C[e.id]),zi=Ie,Zn=B.filter(e=>we(g[e.id])).length,Jn=B.length>0&&Zn===B.length,Rt=i.useCallback(()=>{for(let e=1;e<=ie;e+=1){const a=(y+e)%ie,r=pe[a];if(r!=null&&r.questions.some(l=>!C[l.id]))return a}return-1},[C,y,pe,ie]),ji=i.useCallback(()=>{if(ye(null),!Pt)return;if(Ie){ze(!0);return}const e=Rt();e>=0&&T(e)},[Pt,Rt,Ie]);i.useLayoutEffect(()=>{const e=Cn.current;if(!e)return;const a=()=>{const r=Tn.current;if(!r){e.style.removeProperty("--quiz-feedback-space");return}e.style.setProperty("--quiz-feedback-space",`${Math.ceil(r.getBoundingClientRect().height)}px`)};return a(),window.addEventListener("resize",a),()=>{window.removeEventListener("resize",a),e.style.removeProperty("--quiz-feedback-space")}},[We,y,z]);const ea=i.useCallback(()=>{const e=Rt();if(e<0)return;if(e!==y){T(e);return}const a=B.find(r=>!C[r.id]);a&&pn(a.id)},[C,B,y,Rt]),ht=i.useCallback(async()=>{const e=Math.floor((Date.now()-be)/1e3),a=Te&&Xt?{type:"retry",attemptId:Xt}:me==="all"?void 0:or(me)?{type:"part",part:me}:{type:"category",category:me},l=(await tt.submitAttempt(f,g,e,void 0,a)).data;lt.current=null,tt.deleteDraft(f).catch(()=>{}),ai((l==null?void 0:l.id)||null);const o=l==null?void 0:l.rewards;return o&&s&&s(h=>{if(!h)return h;const u=Number.isFinite(o.totalCoins)?o.totalCoins:(h.coins||0)+(o.coinsEarned||0),m=Number.isFinite(o.totalExp)?o.totalExp:(h.totalExp||0)+(o.expGained||0);return{...h,coins:u,totalExp:m,level:o.newLevel||h.level}}),l},[me,g,f,Xt,Te,s,be]),Ot=async()=>{he(!0);try{const e=await ht();R(e),K(!0)}catch(e){console.error("Error submitting:",e),alert("Có lỗi khi nộp bài. Vui lòng thử lại.")}finally{he(!1)}},dn=i.useRef(!1);i.useEffect(()=>{!oe||xe<=0||z||J||et>0||dn.current||(dn.current=!0,En(!0),ht().then(e=>{R(e),K(!0)}).catch(e=>{console.error("Error submitting on timeout:",e),Kt(!0)}))},[xe,oe,et,ht,z,J]),i.useEffect(()=>{const e=a=>{var o,h;if(!Ke||(h=(o=a.target)==null?void 0:o.closest)!=null&&h.call(o,".passage-selection-toolbar"))return;const r=B.length===1?Ae:null,l=d==="instant"&&C[r==null?void 0:r.id];if(/^[1-9]$/.test(a.key)&&!l&&!z&&r&&r.type==="multiple_choice"&&r.options){const u=parseInt(a.key)-1;u<r.options.length&&(a.preventDefault(),sn(r,r.options[u]))}a.key==="Enter"&&(a.preventDefault(),(l||z)&&(y<ie-1?T(u=>u+1):d==="instant"&&ze(!0)))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[Ke,B,Ae,y,ie,d,C,z,sn]);const qi=Object.values(C).filter(e=>e.correct).length;i.useEffect(()=>{if(d!=="instant"||!Ge||Te||z||Y===0||!Ie||Le!=="idle")return;Ee.current+=1;const e=Ee.current;Pe("saving"),ht().then(a=>{Ee.current===e&&(vt((a==null?void 0:a.rewards)||null),Pe("saved"))}).catch(a=>{console.error("Error auto-saving quiz attempt:",a),Ee.current===e&&Pe("error")})},[Le,Ge,Ie,d,Te,ht,z,Y]),i.useEffect(()=>()=>{Ee.current+=1},[]);const Bt=!!p&&!Rn&&!Te&&!oe&&Y>0,ta=z||!!F||Ge||Le!=="idle",Ft=d==="full"?"full":"instant";i.useEffect(()=>{if(!Bt){p&&st==="loading"&&ct("none");return}if(Mn.current)return;Mn.current=!0;let e=!0;return tt.getDraft(f).then(a=>{var $,E,S;if(!e)return;const r=($=a.data)==null?void 0:$.answers,l=r&&typeof r=="object"&&!Array.isArray(r)?r:null,o=l?Object.fromEntries(Object.entries(l).filter(([,q])=>we(q))):{};if(!Object.keys(o).length){ct("none");return}const h={};dt.forEach(q=>{we(o[q.id])&&Ft==="instant"&&!bt(q)&&(h[q.id]={checked:!0,correct:ge(q,o[q.id])})}),H(q=>({...o,...q})),Object.keys(h).length&&Z(q=>({...h,...q}));const u=Number((E=a.data)==null?void 0:E.currentGroup);Number.isFinite(u)&&u>0&&T(q=>q===0?u:q),dt.length&&dt.every(q=>h[q.id])&&ze(!0);const m=Array.isArray((S=a.data)==null?void 0:S.flaggedQuestionIds)?a.data.flaggedQuestionIds.map(String):[];m.length&&Vt(new Set(m)),lt.current=JSON.stringify({a:o,g:u>0?u:0,f:[...m].sort()}),ct("restored")}).catch(()=>{e&&ct("none")}),()=>{e=!1}},[Bt,Ft,st,dt,p,f]),i.useEffect(()=>{if(!Bt||ta||st==="loading"||!Object.keys(g).length)return;const e=[...le].sort(),a=JSON.stringify({a:g,g:y,f:e});if(a===lt.current)return;const r=setTimeout(()=>{yt("saving"),tt.saveDraft(f,{mode:Ft,answers:g,flaggedQuestionIds:e,currentGroup:y,clientUpdatedAt:new Date().toISOString()}).then(()=>{lt.current=a,yt("saved")}).catch(()=>{yt("error")})},700);return()=>clearTimeout(r)},[g,y,Bt,Ft,ta,st,le,f]);const Ni=i.useCallback(()=>{lt.current=null,H({}),Z({}),Vt(new Set),T(0),ye(null),ze(!1),ct("none"),yt("idle"),tt.deleteDraft(f).catch(()=>{})},[f]),Si=()=>t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"quiz-nav-icon",onClick:yi,disabled:y===0,"aria-label":"Câu trước",title:"Câu trước",children:t.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18","aria-hidden":"true",children:t.jsx("path",{d:"M12.5 4.5 7 10l5.5 5.5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y<ie-1?t.jsx("button",{type:"button",className:"quiz-nav-icon is-primary",onClick:_i,"aria-label":"Câu sau",title:"Câu sau",children:t.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18","aria-hidden":"true",children:t.jsx("path",{d:"M7.5 4.5 13 10l-5.5 5.5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}):cn?t.jsx("button",{type:"button",className:"quiz-nav-icon is-primary",disabled:!0,"aria-label":"Câu cuối",children:t.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18","aria-hidden":"true",children:t.jsx("path",{d:"M7.5 4.5 13 10l-5.5 5.5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}):d==="full"&&!z?t.jsx("button",{className:"btn primary",onClick:Ot,disabled:J,children:J?"Đang lưu...":"Lưu kết quả"}):z?t.jsx(mn,{to:Ye,className:"btn primary",children:"Hoàn thành"}):Ie?t.jsx("button",{className:"btn primary",onClick:()=>ze(!0),children:"Xem kết quả"}):t.jsx("button",{className:"btn primary",onClick:ea,children:"Tới câu chưa làm"})]}),pn=e=>{var a;(a=document.getElementById(`quiz-question-${e}`))==null||a.scrollIntoView({behavior:"smooth",block:"center"})},na=({title:e,score:a,total:r,seconds:l,extras:o,actions:h})=>{const u=r>0?Math.round(a/r*100):0,m=u>=80?"high":u>=50?"mid":"low",$=ne.filter(S=>S.answered&&!S.correct).length,E=ne.filter(S=>!S.answered).length;return t.jsxs("section",{className:"result-hero","data-band":m,children:[t.jsxs("div",{className:"result-hero__score",children:[t.jsx("p",{className:"result-hero__label",children:e}),t.jsxs("p",{className:"result-hero__figure",children:[t.jsx("strong",{children:a}),t.jsxs("span",{children:["/",r]})]}),t.jsxs("p",{className:"result-hero__pct",children:[u,"%"]})]}),t.jsxs("dl",{className:"result-hero__meta",children:[t.jsxs("div",{children:[t.jsx("dt",{children:"Thời gian"}),t.jsx("dd",{children:kn(l)})]}),t.jsxs("div",{children:[t.jsx("dt",{children:"Sai"}),t.jsx("dd",{children:$})]}),t.jsxs("div",{children:[t.jsx("dt",{children:"Bỏ trống"}),t.jsx("dd",{children:E})]})]}),Xn.length>1&&t.jsx("ul",{className:"result-hero__kinds","aria-label":"Đúng theo dạng câu",children:Xn.map(S=>t.jsxs("li",{className:`result-hero__kind ${S.correct<S.total?"has-wrong":""}`,style:{"--fill":`${Math.round(S.correct/S.total*100)}%`},children:[t.jsx("span",{className:"result-hero__kindLabel",children:S.label}),t.jsxs("span",{className:"result-hero__kindCount",children:[S.correct,"/",S.total]})]},S.kind))}),t.jsxs("div",{className:"result-hero__side",children:[t.jsx("div",{className:"result-hero__extras",children:o}),t.jsx("div",{className:"result-hero__actions",children:h})]})]})},aa=()=>{const e=ne.filter(a=>!a.correct).length;return t.jsxs(t.Fragment,{children:[e>0&&t.jsxs("button",{type:"button",className:"result-hero__btn warn",onClick:Ai,children:["Làm lại ",e," câu sai"]}),t.jsx("button",{type:"button",className:"result-hero__btn",onClick:Ii,children:"Làm lại tất cả"}),t.jsx(mn,{to:Ye,className:"result-hero__btn primary",children:"Quay lại"})]})},ia=()=>t.jsxs("section",{className:"result-summary","aria-label":"Tổng kết từng câu",children:[t.jsx("h2",{className:"result-summary__title",children:"Tổng kết"}),t.jsx("ol",{className:"result-summary__grid",children:ne.map(e=>t.jsxs("li",{className:`result-summary__row ${e.answered?e.correct?"is-correct":"is-wrong":"is-blank"}`,children:[t.jsx("span",{className:"result-summary__no",children:e.number}),t.jsxs("span",{className:"result-summary__answer",children:[t.jsx("strong",{children:e.correctLetter||Ne(e.question)}),": ",e.answered?e.correct?t.jsx("span",{className:"result-summary__picked",children:e.pickedLetter}):t.jsx("s",{className:"result-summary__picked",children:e.pickedLetter}):t.jsx("em",{className:"result-summary__blank",children:"chưa trả lời"})]}),t.jsx("span",{className:"result-summary__mark","aria-label":e.answered?e.correct?"Đúng":"Sai":"Bỏ trống",children:e.answered?e.correct?"✓":"✕":"—"}),t.jsx("button",{type:"button",className:"result-summary__detail",onClick:()=>Ve(e.question.id),children:"Chi tiết"})]},e.question.id))})]}),Fe=ne.findIndex(e=>e.question.id===ot),ee=Fe>=0?ne[Fe]:null;i.useEffect(()=>{if(!ot)return;const e=a=>{a.key==="Escape"&&Ve(null)};return document.addEventListener("keydown",e),()=>document.removeEventListener("keydown",e)},[ot]),i.useEffect(()=>{if(!ot)return;const e=document.querySelector(".review-detail__passage"),a=e==null?void 0:e.querySelector(".passage-fill.is-current");e&&a&&(e.scrollTop=Math.max(0,a.offsetTop-e.clientHeight/2))},[ot]);const Ci=e=>{const a=e.passageId&&(p!=null&&p.passages)?p.passages.find(o=>o.id===e.passageId):null;if(!a)return null;const r={};ne.filter(o=>o.question.passageId===a.id).forEach(o=>{const h=nt(o.question);if(h==null)return;const u=(o.question.options||[]).find(m=>qe(o.question,m));r[h]={answer:u??Ne(o.question),picked:Array.isArray(o.answer)?o.answer.join(", "):String(o.answer??""),correct:o.correct,answered:o.answered,current:o.question.id===e.id}});const l=_a(ma(ue(Ra(a.passage||""))),r);return l.length?t.jsx("div",{className:"review-detail__passage",children:t.jsx(ya,{className:"passage-content passage-content-paragraphs",keyPrefix:`review-${a.id}`,paragraphs:l})}):null},ra=()=>{var h,u;if(!ee)return null;const{question:e}=ee,a=(e.options||[]).filter(m=>String(m||"").trim()),r=sr(U),l=e.passageId&&(p!=null&&p.passages)?p.passages.find(m=>m.id===e.passageId):null,o=((u=(h=l==null?void 0:l.title)==null?void 0:h.match(/following\s+(.+?)\.?\s*$/i))==null?void 0:u[1])||"";return t.jsx("div",{className:"review-detail-backdrop",role:"presentation",onClick:m=>{m.target===m.currentTarget&&Ve(null)},children:t.jsxs("div",{className:"review-detail",role:"dialog","aria-modal":"true","aria-label":`Đáp án chi tiết câu ${ee.number}`,children:[t.jsxs("div",{className:"review-detail__bar",children:[t.jsxs("h2",{className:"review-detail__title",children:["Đáp án chi tiết #",ee.number]}),t.jsx("button",{type:"button",className:"review-detail__close","aria-label":"Đóng",onClick:()=>Ve(null),children:"×"})]}),p!=null&&p.title?t.jsx("p",{className:"review-detail__quiz",children:p.title}):null,t.jsxs("div",{className:"review-detail__meta",children:[ee.kindLabel?t.jsx("span",{className:"result-review__kind",children:ee.kindLabel}):null,r?t.jsxs("span",{className:"result-review__kind",children:["TOEIC Part ",r]}):null,o?t.jsxs("span",{className:"result-review__kind",children:["Bài đọc: ",o]}):null,ee.flagged?t.jsx("span",{className:"result-review__flag",title:"Bạn đã đánh dấu câu này",children:"⚑"}):null,t.jsx("span",{className:"result-review__verdict",children:ee.answered?ee.correct?"✅ Đúng":"❌ Sai":"— Bỏ trống"})]}),t.jsxs("div",{className:"review-detail__body",children:[Ci(e),t.jsx("p",{className:"result-review__question",dangerouslySetInnerHTML:{__html:ue(e.question)}}),a.length>0?t.jsx("ul",{className:"result-review__options",children:a.map((m,$)=>{const E=qe(e,m),S=Array.isArray(ee.answer)?ee.answer.includes(m):ee.answer===m;let q="result-review__option";return E&&(q+=" is-correct"),S&&!E&&(q+=" is-picked-wrong"),t.jsxs("li",{className:q,children:[t.jsx("span",{className:"result-review__letter",children:String.fromCharCode(65+$)}),t.jsx("span",{className:"result-review__optionText",children:m}),E?t.jsx("span",{className:"result-review__tag",children:"Đáp án đúng"}):null,S&&!E?t.jsx("span",{className:"result-review__tag wrong",children:"Bạn chọn"}):null]},`${e.id}-${$}`)})}):t.jsxs("p",{className:"result-review__plain",children:["Bạn trả lời: ",t.jsx("strong",{children:ee.answered?String(ee.answer):"(bỏ trống)"})," · Đáp án: ",t.jsx("strong",{children:Ne(e)})]}),t.jsxs("p",{className:"result-review__correct",children:["Đáp án đúng: ",t.jsx("strong",{children:ee.correctLetter||Ne(e)})]}),e.explanation?t.jsxs("details",{className:"result-review__details",children:[t.jsx("summary",{children:"Giải thích chi tiết đáp án"}),t.jsx("div",{className:"result-review__explanation",children:t.jsx("span",{dangerouslySetInnerHTML:{__html:ue(e.explanation)}})})]}):null]}),t.jsxs("div",{className:"review-detail__nav",children:[t.jsx("button",{type:"button",disabled:Fe<=0,onClick:()=>{var m;return Ve(((m=ne[Fe-1])==null?void 0:m.question.id)??null)},children:"← Câu trước"}),t.jsxs("span",{className:"review-detail__pos",children:[Fe+1,"/",ne.length]}),t.jsx("button",{type:"button",disabled:Fe>=ne.length-1,onClick:()=>{var m;return Ve(((m=ne[Fe+1])==null?void 0:m.question.id)??null)},children:"Câu sau →"})]})]})})},Ti=i.useMemo(()=>{const e=[],a=new Map;return pe.forEach((r,l)=>{r.questions.forEach((o,h)=>{var P;const u=nt(o)||((P=r.questionPositions)==null?void 0:P[h])||"",m=d==="instant"?C[o.id]:null,$=le.has(o.id);let E=null;m?E=m.correct?"correct":"wrong":we(g[o.id])&&(E="answered");const S={id:o.id,label:String(u),state:E,isCurrent:o.id===it,isFlagged:$,ariaLabel:`Câu ${u}${E==="correct"?" — đúng":E==="wrong"?" — sai":E?" — đã trả lời":" — chưa trả lời"}${$?" — đã đánh dấu":""}`},q=Dt(o);if(!a.has(q)){const W={key:q||"all",title:xn(q),items:[]};a.set(q,W),e.push(W)}a.get(q).items.push(S)})}),e.length===1&&(e[0].title=""),e},[g,C,le,it,d,pe]),Li=e=>{const a=pe.findIndex(r=>r.questions.some(l=>l.id===e));a<0||(T(a),rt(e),window.setTimeout(()=>pn(e),60))},Ei=(e="")=>t.jsx(Sr,{className:`group-navigation ${e}`,sections:Ti,currentLabel:Oe?String(nt(Oe)||U.indexOf(Oe)+1):"",answered:Ue,total:Y,flagged:ln,onSelect:Li,marked:Oe?le.has(Oe.id):!1,onToggleMark:Oe?()=>Un(Oe.id):null,footer:st==="restored"?t.jsx("button",{type:"button",className:"qpager-footer-btn",onClick:Ni,children:"Làm lại từ đầu"}):null,children:t.jsx("div",{className:"navigation passage-navigation",children:Si()})}),oa=()=>{Qe(Date.now()),Ln(0),En(!1),Kt(!1),dn.current=!1},Ai=()=>{const e=ne.filter(a=>!a.correct).map(a=>a.question);e.length!==0&&(Yt(e),Ut(!0),In(ni),T(0),H({}),Z({}),K(!1),R(null),ye(null),ze(!1),Ee.current+=1,Pe("idle"),vt(null),oa())},Ii=()=>{Yt(null),Ut(!1),In(null),T(0),H({}),Z({}),K(!1),R(null),ye(null),ze(!1),Ee.current+=1,Pe("idle"),vt(null),oa()},sa=(e,{compact:a=!1,number:r=null}={})=>{const l=d==="instant"&&C[e.id],o=d==="instant"&&l||z,h=t.jsxs("div",{className:`question-card passage-question-card ${a?"question-card--compact":""}`,id:`quiz-question-${e.id}`,onClickCapture:()=>rt(e.id),onFocusCapture:()=>rt(e.id),children:[t.jsxs("div",{className:"question-card__head",children:[t.jsx("div",{className:"question-card__prompt",children:wi(e,r)}),!te&&t.jsx("button",{type:"button",className:`question-flag${le.has(e.id)?" is-on":""}`,"aria-pressed":le.has(e.id),"aria-label":"Đánh dấu để xem lại câu này",title:"Đánh dấu để xem lại",onClick:()=>Un(e.id),children:"⚑"})]}),e.type==="multiple_choice"&&e.options&&t.jsxs("div",{className:"options-list",children:[e.options.filter(u=>String(u||"").trim()).map((u,m)=>{const $=bt(e),E=g[e.id],S=$?Array.isArray(E)&&E.includes(u):E===u;let q="option-btn";return S&&(q+=" selected"),$&&(q+=" multi-select"),a&&(q+=" option-btn--compact"),o&&qe(e,u)&&(q+=" correct"),o&&S&&!qe(e,u)&&(q+=" wrong"),t.jsxs("button",{className:q,onClick:()=>sn(e,u),disabled:l||z,children:[t.jsx("span",{className:"option-letter",children:String.fromCharCode(65+m)}),$&&t.jsx("input",{type:"checkbox",checked:S,readOnly:!0,tabIndex:-1}),t.jsx("span",{className:"option-text",children:u})]},m)}),d==="instant"&&!l&&bt(e)&&Array.isArray(g[e.id])&&g[e.id].length>0&&t.jsx("button",{className:"btn primary",style:{marginTop:12},onClick:()=>At(e),children:"Kiểm tra"})]}),e.type==="fill_blank"&&t.jsxs("div",{className:"fill-blank",children:[t.jsx("input",{type:"text",placeholder:"Nhập đáp án...",value:g[e.id]||"",onChange:u=>H(m=>({...m,[e.id]:u.target.value})),disabled:l||z,className:`fill-input ${o?ge(e,g[e.id])?"correct":"wrong":""}`}),d==="instant"&&!l&&g[e.id]&&t.jsx("button",{className:"btn primary",style:{marginTop:12},onClick:()=>{At(e)},children:"Kiểm tra"})]}),!te&&!jt.has(e.id)&&d==="instant"&&l&&e.explanation&&We!==e.id&&t.jsx("button",{type:"button",className:"quiz-answer-reopen",onClick:()=>ye(e.id),children:"Xem lại giải thích"}),!te&&jt.has(e.id)&&o&&Pi(e)]},e.id);return te?t.jsxs(i.Fragment,{children:[h,Mi(e,o)]},e.id):h},Mi=(e,a)=>{if(!a&&!M)return null;const r=(e.options||[]).filter(P=>String(P||"").trim()),l=Array.isArray(e.optionMeanings)?e.optionMeanings:[],o=P=>String(l[(e.options||[]).indexOf(P)]??"").trim()||$e[mt(P)],h=g[e.id],u=we(h),m=u&&ge(e,h),$=r.find(P=>qe(e,P)),E=$?$t(e,$):"",S=a&&e.evidenceQuote?za(e.evidenceQuote,Et).text:"",q=[];return a&&q.push({key:"explanation",title:"Giải thích chi tiết",tone:m?"ok":"bad",body:t.jsxs(t.Fragment,{children:[t.jsxs("p",{className:"toeic-insight__verdict",children:[u?m?"✓ Chính xác!":"✕ Chưa đúng":"— Bỏ trống",!m&&($||Ne(e))?t.jsxs(t.Fragment,{children:[" · Đáp án đúng: ",t.jsxs("strong",{children:[E?`(${E}) `:"",$??Ne(e)]})]}):null]}),e.explanation?t.jsx("div",{dangerouslySetInnerHTML:{__html:ue(e.explanation)}}):t.jsx("p",{children:"Câu này chưa có lời giải thích."}),S?t.jsxs("p",{className:"toeic-insight__evidence",children:["“",S,"”"]}):null]})}),r.length&&q.push({key:"options",title:"Dịch nghĩa đáp án",tone:"ok",body:r.map((P,W)=>{const ke=o(P),gn=a&&qe(e,P);return t.jsxs("p",{className:`toeic-insight__option${gn?" is-correct":""}`,children:[t.jsxs("b",{children:[String.fromCharCode(65+W),"."]}),P,t.jsx("span",{children:ke===void 0?" · đang dịch…":ke?`: ${ke}`:""})]},W)})}),e.meaning&&Pa(e.question)&&q.push({key:"question",title:"Dịch nghĩa câu hỏi",tone:"info",body:t.jsx("p",{children:e.meaning})}),q.map(P=>{const W=A[P.key]!==!1;return t.jsxs("section",{className:`toeic-insight toeic-insight--${P.tone}`,children:[t.jsxs("button",{type:"button",className:`toeic-insight__head${W?" is-on":""}`,"aria-expanded":W,onClick:()=>ae(ke=>({...ke,[P.key]:!W})),children:[t.jsx("span",{children:P.title}),t.jsx("span",{className:"toeic-switch__track","aria-hidden":"true",children:t.jsx("span",{className:"toeic-switch__knob"})})]}),W?t.jsx("div",{className:"toeic-insight__body",children:P.body}):null]},P.key)})},$i=()=>{const e=B.map(u=>({question:u,number:nt(u),correct:ge(u,g[u.id])})),a=e.filter(u=>u.correct).length,r=e.filter(u=>!u.correct),l=y>=ie-1;let o,h;return d==="instant"&&!Ie?(o="Bài tiếp →",h=ea):l?z?o=null:(o="Xem kết quả",h=()=>ze(!0)):(o="Bài tiếp →",h=()=>T(y+1)),t.jsxs("div",{className:"quiz-set-result",role:"status",children:[t.jsxs("span",{className:"quiz-set-result__score",children:["Bài ",y+1,": ",t.jsxs("strong",{children:[a,"/",e.length]})," đúng"]}),r.length>0?t.jsxs("span",{className:"quiz-set-result__wrong",children:["sai"," ",r.map((u,m)=>t.jsx("button",{type:"button",className:"quiz-set-result__jump",onClick:()=>pn(u.question.id),children:u.number??m+1},u.question.id))]}):null,o?t.jsx("button",{type:"button",className:"quiz-set-result__next",onClick:h,children:o}):null]})},Pi=e=>{const a=g[e.id],r=we(a),l=r&&ge(e,a),o=ha(ba(e)),h=(e.options||[]).find($=>qe(e,$)),u=h?$t(e,h):"",m=e.evidenceQuote?za(e.evidenceQuote,Et).text:"";return t.jsxs("div",{className:`quiz-answer-inline ${l?"is-correct":"is-wrong"}`,children:[t.jsxs("div",{className:"quiz-answer-inline__head",children:[t.jsx("span",{className:"quiz-answer-inline__verdict",children:r?l?"✓ Đúng":"✕ Sai":"— Bỏ trống"}),o?t.jsx("span",{className:"quiz-answer-inline__kind",children:o}):null,l?null:t.jsxs("span",{className:"quiz-answer-inline__answer",children:["Đáp án: ",t.jsxs("strong",{children:[u?`${u}. `:"",h??Ne(e)]})]})]}),e.explanation?t.jsxs("p",{className:"quiz-answer-inline__text",children:[t.jsx("strong",{children:"Giải thích:"})," ",t.jsx("span",{dangerouslySetInnerHTML:{__html:ue(e.explanation)}})]}):null,m?t.jsxs("p",{className:"quiz-answer-inline__evidence",children:["“",m,"”"]}):null]})},Ri=(e,a)=>{const{englishLines:r,vietnameseLines:l}=ro(e),o=a&&kt(a);return!r.length&&!l.length?null:t.jsxs(t.Fragment,{children:[r.map((h,u)=>t.jsxs("p",{className:"question-group-instruction-line",children:[h,u===r.length-1&&l.length>0&&t.jsxs(t.Fragment,{children:[" ",Gn(a,l.join(" "))]})]},`instruction-en-${u}`)),o&&l.map((h,u)=>t.jsx("p",{className:"question-group-instruction-line question-group-instruction-line--vi",children:u===0?`Tiếng Việt: ${h}`:h},`instruction-vi-${u}`))]})},Oi=e=>{const a=String(e.content||"").split(/\r?\n/),r=a.findIndex(h=>h.trim()),l=new Map((e.questions||[]).map((h,u)=>{var m;return[String(((m=e.questionPositions)==null?void 0:m[u])||u+1),h]})),o=(h,u)=>{const m=[],$=/{{\s*(\d+)\s*}}/g;let E=0,S;for(;(S=$.exec(h))!==null;){const[q,P]=S,W=l.get(P);if(S.index>E&&m.push(h.slice(E,S.index)),!W)m.push(t.jsx("span",{className:"note-completion-missing",children:"_____"},`missing-${u}-${P}`));else{const ke=d==="instant"&&C[W.id],gn=d==="instant"&&ke||z;m.push(t.jsxs("span",{className:"note-completion-blank",children:[t.jsx("span",{className:"note-question-number",children:P}),t.jsx("input",{type:"text",value:g[W.id]||"","aria-label":`Question ${P}`,onChange:Qt=>H(Fi=>({...Fi,[W.id]:Qt.target.value})),onKeyDown:Qt=>{Qt.key==="Enter"&&g[W.id]&&!ke&&!z&&(Qt.preventDefault(),At(W))},disabled:ke||z,className:`note-completion-input ${gn?ge(W,g[W.id])?"correct":"wrong":""}`}),d==="instant"&&!ke&&g[W.id]&&t.jsx("button",{type:"button",className:"note-check-btn",onClick:()=>At(W),children:"Kiểm tra"})]},`blank-${u}-${P}`))}E=S.index+q.length}return E<h.length&&m.push(h.slice(E)),m};return a.map((h,u)=>{const m=h.trim();return m?u===r&&!m.startsWith("-")?t.jsx("h4",{className:"note-completion-title",children:o(m,u)},`note-title-${u}`):m.startsWith("-")?t.jsxs("div",{className:"note-completion-row",children:[t.jsx("span",{className:"note-completion-bullet",children:"•"}),t.jsx("span",{children:o(m.replace(/^-\s*/,""),u)})]},`note-row-${u}`):t.jsx("h5",{className:"note-completion-heading",children:o(m,u)},`note-heading-${u}`):t.jsx("div",{className:"note-completion-spacer"},`note-spacer-${u}`)})},Bi=e=>{const a=e.layout==="note_completion"&&e.content,r=`instruction-${e.id}`;return t.jsxs("section",{className:`question-group-section question-group-section--${e.layout||"list"}`,children:[(e.title||e.instruction)&&t.jsxs("div",{className:"question-group-header",children:[e.title&&t.jsx("h3",{children:e.title}),e.instruction&&t.jsx("div",{className:"question-group-instruction",children:Ri(e.instruction,r)})]}),a?t.jsx("div",{className:"note-completion-panel",children:Oi(e)}):t.jsx("div",{className:"question-group-list",children:e.questions.map((l,o)=>{var h;return sa(l,{compact:e.type==="question_group",number:((h=e.questionPositions)==null?void 0:h[o])||null})})})]},e.id)};if(v)return t.jsx(Gi,{label:"Đang tải bài đọc..."});if(!p)return t.jsx("div",{className:"page",children:t.jsx("p",{children:"Không tìm thấy đề đọc"})});if(Rn)return t.jsx(jr,{quiz:p,mode:d,backTarget:Ye,setUser:s});if(Y===0)return Jt?t.jsxs("div",{className:`page reading-article-page${se==="bilingual"?" is-bilingual":""}`,children:[t.jsxs("div",{className:"reading-article-shell",children:[t.jsxs("article",{ref:Q,tabIndex:-1,className:"reading-article-block reading-article-block--single",children:[t.jsxs("div",{className:"reading-article-meta reading-article-meta--centered",children:[t.jsxs(mn,{to:Ye,className:"reading-article-back",children:[t.jsx("svg",{className:"reading-article-back__arrow",viewBox:"0 0 16 16",width:"13",height:"13",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M10 3 5 8l5 5"})}),"Luyện đọc"]}),t.jsx("div",{className:"reading-article-view",role:"group","aria-label":"Cách hiển thị bài đọc",children:[["bilingual","Song ngữ"],["english","Chỉ tiếng Anh"]].map(([e,a])=>t.jsx("button",{type:"button",className:`reading-article-view__opt${se===e?" is-on":""}`,"aria-pressed":se===e,onClick:()=>Ht(e),children:a},e))}),Fn?t.jsx("span",{className:"reading-article-level",children:Fn}):null]}),t.jsx("h1",{children:Bn||p.title}),t.jsx("div",{ref:De,"data-article-content":!0,onMouseUp:()=>{Date.now()-Nn.current>750&&Pn(!1)},onTouchEnd:()=>{Nn.current=Date.now(),Pn(!0)},children:qt.map((e,a)=>{const r=ue(ua(e.passage)),l=fa(r);return t.jsxs("section",{className:"reading-article-section",children:[e.imageUrl?t.jsx("img",{className:"reading-article-image",src:Ki(e.imageUrl),alt:Bn||p.title}):null,l.length>0?t.jsx(Ur,{className:"reading-article-content passage-content-paragraphs",keyPrefix:`article-${e.id||a}`,paragraphs:l,keywords:oi,mode:se}):t.jsx("div",{className:"reading-article-content passage-content-paragraphs",role:"note",children:t.jsx("p",{className:"passage-paragraph reading-article-empty",children:"Bài đọc này chưa có nội dung tiếng Anh."})})]},e.id||a)})}),t.jsx(eo,{quizId:p==null?void 0:p.id,children:t.jsx(Kr,{vocab:Nt})})]}),de?t.jsx(no,{selection:de,vocab:Nt,returnFocusRef:Q,onClose:()=>_e(null),onTranslate:()=>Zt(de)}):null]}),t.jsx("style",{children:`
                    .reading-article-page {
                        min-height: 100vh;
                        padding: 18px 8px 56px;
                        background:
                            radial-gradient(circle at top right, rgba(245, 158, 11, 0.08), transparent 24%),
                            linear-gradient(180deg, #fffef9 0%, #fffaf0 100%);
                    }

                    .reading-article-shell {
                        max-width: 1080px;
                        margin: 0 auto;
                    }

                    /* Hình nền tùy chỉnh: .page bị ép trong suốt (styles.css) nên bài báo
                       nằm thẳng lên ảnh, chữ lẫn vào hình. Bọc bài trong một tờ giấy mờ
                       để đổi hình nền nào vẫn đọc được. */
                    body.has-custom-background .reading-article-shell {
                        padding: 20px clamp(16px, 3vw, 36px) 28px;
                        border-radius: 20px;
                        background: rgba(255, 253, 246, 0.9);
                        border: 1px solid rgba(255, 255, 255, 0.7);
                        box-shadow: 0 18px 44px rgba(15, 23, 42, 0.16);
                        backdrop-filter: blur(14px);
                        -webkit-backdrop-filter: blur(14px);
                    }

                    body.dark-mode.has-custom-background .reading-article-shell {
                        background: rgba(11, 20, 32, 0.86);
                        border-color: rgba(148, 163, 184, 0.22);
                    }

                    /* Hallmark · component: article-glossary · genre: editorial
                     * theme: site tokens (Inter + Space Grotesk · accent #b8432e đất nung)
                     * pre-emit critique: P5 H5 E5 S5 R5 V5
                     * states: default · hover · focus-visible · active · disabled · loading · error · success
                     * contrast: pass (40-41) · tokens: pass (48) · responsive: pass (34, 49)
                     *
                     * Bảng từ kiểu từ điển, không phải lưới thẻ: gạch hairline phân tách thay
                     * cho viền hộp, và chính từ đó được đánh dấu trong câu ví dụ. */

                    /* Token cục bộ cho khu vực này — sắc độ nhấn từng lặp ở bốn chỗ với bốn
                       giá trị rời; gom về một nơi thì nền tối chỉ cần đổi đúng hai dòng. */
                    .reading-article-page {
                        --avocab-mark: rgba(184, 67, 46, 0.2);
                        --avocab-flash: rgba(184, 67, 46, 0.16);
                        --avocab-rule: var(--border);
                        --rab-ink: #7a6349;
                        --rab-ink-strong: #46351f;
                        --rab-line: rgba(139, 115, 85, 0.3);
                        --rab-line-strong: rgba(139, 115, 85, 0.62);
                        --rab-paper: rgba(255, 255, 255, 0.62);
                        --rab-dur: 160ms;
                        --rab-ease: cubic-bezier(0.16, 1, 0.3, 1);
                    }

                    .avocab-section {
                        margin-top: 40px;
                        padding-top: 12px;
                        border-top: 3px double var(--border);
                    }

                    .avocab-section__head {
                        display: flex;
                        align-items: baseline;
                        gap: 12px;
                        flex-wrap: wrap;
                        margin: 0 0 4px;
                    }

                    .avocab-section__head h2 {
                        margin: 0;
                        font-family: var(--font-display);
                        font-size: clamp(19px, 2.4vw, 23px);
                        font-weight: 700;
                        letter-spacing: -0.01em;
                        overflow-wrap: anywhere;
                        min-width: 0;
                    }

                    /* Dòng cầu nối Luyện Từ (đầy / chưa có tài khoản), ngay dưới tiêu đề mục. */
                    .avocab-notice {
                        margin: 0 0 10px;
                        padding: 8px 12px;
                        border-left: 3px solid var(--accent);
                        background: var(--surface-2, rgba(0, 0, 0, 0.03));
                        color: var(--muted);
                        font-size: 13px;
                        line-height: 1.5;
                    }
                    .avocab-notice a { color: var(--accent); font-weight: 700; }
                    .avocab-notice .avocab-act { color: var(--accent); }

                    .avocab-count {
                        margin-left: 4px;
                        color: var(--muted);
                        font-size: 12px;
                        font-weight: 700;
                        font-variant-numeric: tabular-nums;
                        text-transform: uppercase;
                        letter-spacing: 0.06em;
                    }

                    .avocab-back { margin-left: auto; }

                    /* Hai cột trên màn rộng, một cột từ 768px xuống. minmax(0,1fr) để câu
                       tiếng Anh dài không đẩy rộng track. */
                    .avocab-list {
                        display: grid;
                        grid-template-columns: repeat(auto-fill, minmax(min(360px, 100%), 1fr));
                        gap: 0 44px;
                        max-width: 900px;
                        margin: 0;
                        padding: 0;
                    }


                    .avocab-entry {
                        min-width: 0;
                        padding: 16px 0;
                        border-top: 1px solid var(--avocab-rule);
                    }

                    .avocab-entry__term {
                        display: flex;
                        align-items: baseline;
                        flex-wrap: wrap;
                        gap: 8px;
                        margin: 0 0 4px;
                    }

                    .avocab-entry__word {
                        font-family: var(--font-display);
                        font-size: 16px;
                        font-weight: 700;
                        letter-spacing: -0.01em;
                        color: var(--text);
                        overflow-wrap: anywhere;
                    }

                    .avocab-entry__pos {
                        font-size: 10px;
                        font-weight: 700;
                        text-transform: uppercase;
                        letter-spacing: 0.07em;
                        color: var(--muted);
                    }

                    .avocab-entry__ipa {
                        font-family: var(--font-mono);
                        font-size: 11px;
                        color: var(--muted);
                    }

                    .avocab-entry__body { margin: 0; }

                    /* Nghĩa tiếng Việt là thứ người học quét tìm — cho nó nổi nhất sau từ. */
                    .avocab-entry__meaning {
                        margin: 0 0 8px;
                        font-size: 15px;
                        font-weight: 600;
                        line-height: 1.4;
                        color: var(--text);
                    }

                    .avocab-entry__example,
                    .avocab-entry__exampleVi {
                        margin: 0;
                        font-size: 13px;
                        line-height: 1.55;
                        color: var(--text-light);
                        overflow-wrap: anywhere;
                    }

                    .avocab-entry__exampleVi {
                        margin-top: 2px;
                        font-size: 12px;
                        color: var(--muted);
                    }

                    /* Dải nhấn ngang tầm chữ x, không phải khối nền cao ngợp dòng. */
                    .avocab-entry__example mark {
                        padding: 0 1px;
                        background: linear-gradient(180deg, transparent 38%, var(--avocab-mark) 38%, var(--avocab-mark) 92%, transparent 92%);
                        color: inherit;
                        font-weight: 700;
                    }

                    .avocab-entry__actions {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 16px;
                        margin-top: 8px;
                    }

                    .avocab-act {
                        display: inline-flex;
                        align-items: center;
                        gap: 5px;
                        padding: 2px 0;
                        border: 0;
                        background: none;
                        color: var(--muted);
                        font-family: var(--font-body);
                        font-size: 12px;
                        font-weight: 700;
                        white-space: nowrap;
                        cursor: pointer;
                        transition: color 160ms var(--ease-out, cubic-bezier(0.16, 1, 0.3, 1));
                    }

                    .avocab-act:hover { color: var(--text); }
                    .avocab-act:active { transform: translateY(1px); }
                    .avocab-act:focus-visible {
                        outline: 2px solid var(--focus);
                        outline-offset: 3px;
                        border-radius: 2px;
                        color: var(--text);
                    }
                    .avocab-act:disabled { opacity: 0.55; cursor: default; }
                    .avocab-act.is-saved { color: var(--accent); }
                    .avocab-act.is-failed { color: var(--text-error); }

                    @media (max-width: 520px) {
                        .avocab-section { margin-top: 30px; }
                        .avocab-entry { padding: 12px 0; }
                        .avocab-back { margin-left: 0; }
                    }

                    /* Nháy sáng câu vừa nhảy tới, đủ lâu để mắt bắt kịp rồi tự tắt. */
                    .passage-sentence-en.is-vocab-flash {
                        background: var(--avocab-flash, rgba(184, 67, 46, 0.16));
                        box-shadow: 0 0 0 3px var(--avocab-flash, rgba(184, 67, 46, 0.16));
                        border-radius: 3px;
                        transition: background 400ms cubic-bezier(0.16, 1, 0.3, 1);
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .avocab-act,
                        .reading-article-back,
                        .reading-article-back__arrow,
                        .passage-sentence-en.is-vocab-flash { transition-duration: 1ms; }
                        .avocab-act:active,
                        .reading-article-back:active { transform: none; }
                        .reading-article-back:hover .reading-article-back__arrow { transform: none; }
                    }

                    /* Hallmark · component: back-link · genre: editorial
                     * theme: site tokens (Inter · mực nâu ấm của khu vực bài đọc)
                     * pre-emit critique: P5 H5 E4 S5 R5 V4
                     * states: default · hover · focus-visible · active · aria-disabled
                     *   (loading / error / success không tồn tại với một liên kết điều hướng
                     *   tĩnh — dựng ra ba trạng thái giả chỉ để đủ danh sách mới là slop)
                     * contrast: #7a6349 trên #fffdf6 = 5.4:1 · viền focus ≥ 3:1
                     *
                     * Trước đây là một dòng chữ trần "← Luyện đọc": không có vùng bấm, không
                     * hover, không focus. Nay là một vé giấy bo tròn — mũi tên lùi trái khi
                     * trỏ vào, tức là chính hướng người đọc sắp đi. */
                    .reading-article-back {
                        display: inline-flex;
                        align-items: center;
                        gap: 7px;
                        justify-self: flex-start;
                        margin: 0;
                        padding: 7px 15px 7px 11px;
                        border: 1px solid var(--rab-line);
                        border-radius: 999px;
                        background: var(--rab-paper);
                        color: var(--rab-ink);
                        text-decoration: none;
                        font-size: 13px;
                        font-weight: 700;
                        white-space: nowrap;
                        transition:
                            border-color var(--rab-dur) var(--rab-ease),
                            color var(--rab-dur) var(--rab-ease),
                            background-color var(--rab-dur) var(--rab-ease);
                    }

                    .reading-article-back__arrow {
                        transition: transform var(--rab-dur) var(--rab-ease);
                    }

                    .reading-article-back:hover {
                        border-color: var(--rab-line-strong);
                        background: #fff;
                        color: var(--rab-ink-strong);
                    }

                    .reading-article-back:hover .reading-article-back__arrow {
                        transform: translateX(-3px);
                    }

                    .reading-article-back:focus-visible {
                        outline: 2px solid var(--rab-ink-strong);
                        outline-offset: 3px;
                    }

                    .reading-article-back:active {
                        transform: translateY(1px);
                    }

                    .reading-article-back[aria-disabled="true"] {
                        opacity: 0.5;
                        pointer-events: none;
                    }

                    .reading-article-chip {
                        display: inline-flex;
                        align-items: center;
                        padding: 8px 14px;
                        border-radius: 999px;
                        background: #fff6d6;
                        border: 1px solid #ead9ab;
                        color: #6d5a2b;
                        font-size: 12px;
                        font-weight: 800;
                        letter-spacing: 0.12em;
                        text-transform: uppercase;
                    }

                    .reading-article-meta {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 12px;
                        margin-bottom: 14px;
                        flex-wrap: wrap;
                    }

                    .reading-article-meta--centered {
                        display: grid;
                        grid-template-columns: minmax(120px, 1fr) auto minmax(56px, 1fr);
                        align-items: center;
                        margin-bottom: 12px;
                        gap: 10px;
                    }

                    .reading-article-meta--centered .reading-article-back {
                        grid-column: 1;
                    }

                    .reading-article-meta--centered .reading-article-chip {
                        grid-column: 2;
                        justify-self: center;
                    }

                    .reading-article-meta--centered .reading-article-level {
                        grid-column: 3;
                        justify-self: end;
                    }

                    .reading-article-meta--centered .reading-article-view {
                        grid-column: 2;
                        justify-self: center;
                    }

                    /* Nút gạt hai nấc: viên thuốc viền mảnh, nấc đang chọn tô đậm màu xanh trà. */
                    .reading-article-view {
                        display: inline-flex;
                        padding: 3px;
                        border: 1px solid var(--rab-line-strong);
                        border-radius: 999px;
                        background: var(--rab-paper);
                    }

                    .reading-article-view__opt {
                        min-height: 30px;
                        padding: 0 14px;
                        border: 0;
                        border-radius: 999px;
                        background: transparent;
                        color: var(--rab-ink);
                        font: inherit;
                        font-size: 13px;
                        font-weight: 700;
                        white-space: nowrap;
                        cursor: pointer;
                        transition: background-color var(--rab-dur) var(--rab-ease), color var(--rab-dur) var(--rab-ease);
                    }

                    .reading-article-view__opt:hover { color: var(--rab-ink-strong); }

                    .reading-article-view__opt.is-on {
                        background: #0f766e;
                        color: #fff;
                    }

                    .reading-article-view__opt:focus-visible {
                        outline: 2px solid var(--rab-ink-strong);
                        outline-offset: 2px;
                    }

                    body.dark-mode .reading-article-view__opt.is-on { background: #14b8a6; color: #04201d; }

                    /* Song ngữ hai cột cần bề ngang hơn, và ảnh không thả nổi (float cắt
                       vào lưới hai cột), đứng trọn một hàng phía trên bài. */
                    .reading-article-page.is-bilingual .reading-article-shell { max-width: 1320px; }

                    .reading-article-level {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        min-width: 48px;
                        padding: 6px 12px;
                        border-radius: 999px;
                        background: #132046;
                        color: #fff;
                        font-size: 12px;
                        line-height: 1;
                        font-weight: 800;
                        letter-spacing: 0.08em;
                        text-transform: uppercase;
                    }

                    .reading-article-block h1 {
                        margin: 0 0 22px;
                        color: #132046;
                        font-size: clamp(24px, 4vw, 40px);
                        line-height: 1.18;
                        letter-spacing: -0.02em;
                        font-weight: 680;
                        font-family: var(--font-display);
                    }

                    /* Không còn khung thẻ: bài đọc nằm thẳng trên nền trang. Khung trắng
                       bo góc đổ bóng là thứ khiến mọi bài trông như một card trong danh
                       sách, thay vì như một bài báo. */
                    .reading-article-block {
                        padding: 0;
                    }

                    .reading-article-section + .reading-article-section {
                        margin-top: 24px;
                        padding-top: 24px;
                        border-top: 1px solid rgba(226, 232, 240, 0.9);
                    }

                    /* Ảnh thả sang phải, chữ bắt đầu từ mép trái của ảnh và tràn xuống
                       dưới ảnh khi dài hơn — ảnh nằm trong lòng bài chứ không cắt ngang.
                       Dưới 720px thì bỏ thả nổi: một cột chữ rộng 40% cạnh ảnh là không
                       đọc được. */
                    .reading-article-image {
                        display: block;
                        width: 100%;
                        margin: 0 0 20px;
                        border-radius: 16px;
                        object-fit: cover;
                    }

                    @media (min-width: 721px) {
                        .reading-article-image {
                            float: right;
                            width: min(44%, 480px);
                            margin: 6px 0 22px 34px;
                            shape-margin: 34px;
                        }

                        /* Song ngữ hai cột: float cắt vào lưới, nên ảnh đứng trọn một hàng phía trên. */
                        .reading-article-page.is-bilingual .reading-article-image {
                            float: none;
                            width: 100%;
                            max-height: 440px;
                            margin: 0 0 24px;
                        }
                    }

                    /* Phần kết bài phải xuống dưới ảnh: nút "Đã đọc xong" lọt vào khoảng
                       trống cạnh ảnh sẽ đọc ra như một nút của tấm ảnh. */
                    .reading-article-block .afinish,
                    .reading-article-block .avocab-section {
                        clear: both;
                    }

                    /* Cột rộng thì chữ phải to theo: cùng một bề ngang, chữ 15px cho ra
                       dòng dài hơn chữ 17px tới cả chục ký tự. */
                    .reading-article-content { 
                        color: #262f44; 
                        font-size: 17px; 
                        line-height: 1.85; 
                        letter-spacing: 0;
                        font-family: var(--font-body); 
                        font-weight: 400;
                    } 

                    .reading-article-block .passage-content-paragraphs {
                        color: #262f44;
                        font-size: 17px;
                        line-height: 1.85;
                        letter-spacing: 0;
                        font-family: var(--font-body);
                        font-weight: 400;
                    }

                    .reading-article-block .passage-paragraph {
                        margin: 0 0 1.55em;
                    }

                    .reading-article-block .reading-article-empty {
                        color: #64748b;
                        font-style: italic;
                    }

                    .reading-article-content p, 
                    .reading-article-content li,
                    .reading-article-content blockquote {
                        margin: 0 0 1.55em;
                    }

                    .reading-article-content h1,
                    .reading-article-content h2,
                    .reading-article-content h3,
                    .reading-article-content h4 {
                        color: #132046;
                        line-height: 1.2;
                        letter-spacing: -0.01em;
                        font-family: var(--font-display);
                        font-weight: 600;
                        margin: 0 0 0.8em;
                    }

                    .reading-article-content h1 {
                        font-size: 1.7rem;
                    }

                    .reading-article-content h2 {
                        font-size: 1.45rem;
                    }

                    .reading-article-content h3 {
                        font-size: 1.2rem;
                    }

                    .reading-article-content h4 {
                        font-size: 1.05rem;
                    }

                    .reading-article-content strong,
                    .reading-article-content b {
                        font-weight: 400;
                    }

                    .reading-article-content em,
                    .reading-article-content i {
                        font-style: italic;
                    }

                    .reading-article-content img {
                        max-width: 100%;
                        height: auto;
                        border-radius: 16px;
                    }

                    .reading-article-content a {
                        color: #0f6c4e;
                    }

                    .reading-article-content figure {
                        margin: 0 0 28px;
                    }

                    .reading-article-content figcaption {
                        margin-top: 10px;
                        color: #7483a3;
                        font-size: 14px;
                        line-height: 1.6;
                        text-align: center;
                    }

                    body.dark-mode .reading-article-page {
                        background:
                            radial-gradient(circle at top right, rgba(245, 158, 11, 0.08), transparent 24%),
                            linear-gradient(180deg, #0b1420 0%, #0f1826 100%);
                    }

                    body.dark-mode .reading-article-content figcaption {
                        color: #a7b4c7;
                    }

                    body.dark-mode .reading-article-page {
                        --rab-ink: #c2ccda;
                        --rab-ink-strong: #f1f5f9;
                        --rab-line: rgba(148, 163, 184, 0.28);
                        --rab-line-strong: rgba(148, 163, 184, 0.6);
                        --rab-paper: rgba(148, 163, 184, 0.08);
                    }

                    body.dark-mode .reading-article-back:hover {
                        background: rgba(148, 163, 184, 0.16);
                    }

                    body.dark-mode .reading-article-chip {
                        background: rgba(245, 158, 11, 0.08);
                        border-color: rgba(245, 158, 11, 0.18);
                        color: #f7d27a;
                    }

                    /* Nền tối: phải đặt màu chữ ngay trên thẻ mục từ — từ tiếng Anh và câu
                       ví dụ không nằm trong danh sách selector sáng màu của trang, bỏ sót là
                       chữ tối trên nền tối. */
                    body.dark-mode .avocab-section { border-top-color: rgba(148, 163, 184, 0.22); }

                    body.dark-mode .avocab-section__head h2,
                    body.dark-mode .avocab-entry__word,
                    body.dark-mode .avocab-entry__meaning { color: #f1f5f9; }

                    body.dark-mode .avocab-entry__example { color: #c3cfdd; }

                    body.dark-mode .avocab-count,
                    body.dark-mode .avocab-entry__pos,
                    body.dark-mode .avocab-entry__ipa,
                    body.dark-mode .avocab-entry__exampleVi,
                    body.dark-mode .avocab-act { color: #94a3b8; }

                    body.dark-mode .avocab-act:hover,
                    body.dark-mode .avocab-act:focus-visible { color: #e2e8f0; }

                    body.dark-mode .avocab-act.is-saved { color: #f7d27a; }
                    body.dark-mode .avocab-act.is-failed { color: #fca5a5; }

                    body.dark-mode .reading-article-page {
                        --avocab-mark: rgba(247, 210, 122, 0.26);
                        --avocab-flash: rgba(247, 210, 122, 0.26);
                        --avocab-rule: rgba(148, 163, 184, 0.16);
                    }

                    body.dark-mode .reading-article-block h1,
                    body.dark-mode .reading-article-content,
                    body.dark-mode .reading-article-block .passage-content-paragraphs,
                    body.dark-mode .reading-article-block .passage-paragraph,
                    body.dark-mode .reading-article-content h1,
                    body.dark-mode .reading-article-content h2,
                    body.dark-mode .reading-article-content h3,
                    body.dark-mode .reading-article-content h4 {
                        color: #f8fafc;
                    }

                    body.dark-mode .reading-article-block .passage-content-paragraphs,
                    body.dark-mode .reading-article-block .passage-paragraph {
                        color: #d6e3f3;
                    }

                    body.dark-mode .reading-article-block .reading-article-empty {
                        color: #a7b4c7;
                    }

                    body.dark-mode .reading-article-level {
                        background: rgba(255, 255, 255, 0.1);
                        color: #f8fafc;
                    }

                    @media (max-width: 720px) {
                        .reading-article-meta--centered {
                            grid-template-columns: 1fr auto;
                            grid-template-areas:
                                "chip chip"
                                "back level";
                        }

                        .reading-article-meta--centered .reading-article-chip,
                        .reading-article-meta--centered .reading-article-view {
                            grid-area: chip;
                            justify-self: center;
                        }

                        .reading-article-meta--centered .reading-article-back {
                            grid-area: back;
                        }

                        .reading-article-meta--centered .reading-article-level {
                            grid-area: level;
                        }
                    }

                    body.dark-mode .reading-article-section + .reading-article-section {
                        border-top-color: rgba(148, 163, 184, 0.14);
                    }

                    @media (max-width: 720px) {
                        .reading-article-page {
                            padding: 18px 12px 60px;
                        }

                        .reading-article-block h1 {
                            font-size: 30px;
                        }
                    }
                `})]}):t.jsx("div",{className:"page",children:t.jsx("p",{children:"Đề đọc này chưa có bài tập."})});if(z&&F){Math.round(F.score/F.totalQuestions*100);const e=F.rewards||null;return t.jsxs("div",{className:"page quiz-result-page",children:[na({title:"Kết quả",score:F.score,total:F.totalQuestions,seconds:F.timeSpent,extras:e&&(e.expGained>0||e.coinsEarned>0)?t.jsxs("div",{className:"reading-reward-row","aria-label":"Phần thưởng bài đọc",children:[e.expGained>0&&t.jsxs("span",{children:["+",e.expGained," EXP"]}),e.coinsEarned>0&&t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[t.jsx(pa,{size:15}),t.jsxs("span",{children:["+",e.coinsEarned]})]})]}):null,actions:aa()}),ne.length>0&&ia(),ra(),t.jsx("style",{children:`
                    /* Trang tổng kết nay có BA khối xếp dọc: thẻ điểm, bảng tổng kết, rồi
                       giải thích từng câu. Để flex hàng ngang như cũ thì ba khối nằm cạnh nhau
                       và bị bóp còn vài chục pixel mỗi bên. */
                    .quiz-result-page {
                        display: flex;
                        flex-direction: column;
                        justify-content: flex-start;
                        align-items: center;
                        min-height: 60vh;
                        padding-bottom: 32px;
                    }

                    /* Flex cột canh giữa thì khối con tự co theo nội dung — không đặt width thì
                       thẻ điểm bó lại còn hơn 300px, hẹp hơn hẳn bảng tổng kết ngay dưới. */


                    .score { color: #22C55E; }
                    .divider { color: #94a3b8; margin: 0 8px; }
                    .total { color: #64748b; }

${Oa}


                    .reading-reward-row {
                        display: flex;
                        justify-content: center;
                        gap: 10px;
                        flex-wrap: wrap;
                        margin: -6px 0 24px;
                    }

                    .reading-reward-row span {
                        display: inline-flex;
                        align-items: center;
                        min-height: 32px;
                        padding: 6px 12px;
                        border-radius: 999px;
                        background: #ECFDF5;
                        color: #047857;
                        border: 1px solid #A7F3D0;
                        font-size: 14px;
                        font-weight: 800;
                    }

                `})]})}if(d==="instant"&&Ie&&Ge&&!z)return t.jsxs("div",{className:"page quiz-result-page",children:[na({title:Te?"Kết quả làm lại":"Hoàn thành",score:qi,total:Y,seconds:Gt,extras:t.jsxs(t.Fragment,{children:[!Te&&t.jsxs("div",{className:`quiz-autosave-status ${Le}`,role:"status","aria-live":"polite",children:[Le==="saving"&&"Đang lưu kết quả...",Le==="saved"&&"✓ Đã lưu kết quả",Le==="error"&&t.jsx("button",{type:"button",className:"result-hero__btn",onClick:()=>Pe("idle"),children:"Không lưu được — thử lại"})]}),!Te&&Le==="saved"&&Re&&(Re.expGained>0||Re.coinsEarned>0)&&t.jsxs("div",{className:"reading-reward-row","aria-label":"Phần thưởng bài đọc",children:[Re.expGained>0&&t.jsxs("span",{children:["+",Re.expGained," EXP"]}),Re.coinsEarned>0&&t.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[t.jsx(pa,{size:15}),t.jsxs("span",{children:["+",Re.coinsEarned]})]})]})]}),actions:aa()}),ne.length>0&&ia(),ra(),t.jsx("style",{children:`
                    /* Trang tổng kết nay có BA khối xếp dọc: thẻ điểm, bảng tổng kết, rồi
                       giải thích từng câu. Để flex hàng ngang như cũ thì ba khối nằm cạnh nhau
                       và bị bóp còn vài chục pixel mỗi bên. */
                    .quiz-result-page {
                        display: flex;
                        flex-direction: column;
                        justify-content: flex-start;
                        align-items: center;
                        min-height: 60vh;
                        padding-bottom: 32px;
                    }

${Oa}

                    .reading-reward-row {
                        display: flex;
                        justify-content: center;
                        gap: 10px;
                        flex-wrap: wrap;
                        margin: -6px 0 20px;
                    }

                    .reading-reward-row span {
                        display: inline-flex;
                        align-items: center;
                        min-height: 32px;
                        padding: 6px 12px;
                        border-radius: 999px;
                        background: #ECFDF5;
                        color: #047857;
                        border: 1px solid #A7F3D0;
                        font-size: 14px;
                        font-weight: 800;
                    }

                    .quiz-autosave-status {
                        min-height: 24px;
                        color: #64748b;
                        font-size: 14px;
                        font-weight: 700;
                    }

                    .quiz-autosave-status.saved {
                        color: #047857;
                    }
                `})]});const un=d==="instant"&&We&&C[We];return t.jsxs("div",{className:`page quiz-take-page${te?" is-toeic":""}`,ref:Cn,children:[te?t.jsxs("div",{className:"quiz-header toeic-bar",children:[t.jsxs("button",{type:"button",className:"toeic-bar__exit",onClick:()=>Yn(Ye),children:[t.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18","aria-hidden":"true",children:t.jsx("path",{d:"M12.5 4.5 7 10l5.5 5.5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})}),t.jsx("span",{children:"Thoát"})]}),t.jsx("img",{className:"toeic-bar__mark",src:"/luyennguphap-mark.svg",alt:"","aria-hidden":"true"}),t.jsx("h1",{className:"toeic-bar__title",title:(p==null?void 0:p.title)||"",children:(p==null?void 0:p.title)||xn(Dt(Ae))}),t.jsxs("div",{className:"toeic-bar__tools",children:[Y>0&&oe&&xe>0&&t.jsxs("div",{className:`quiz-timer${et<=60?" quiz-timer--danger":""}`,role:"timer","aria-live":"off","aria-label":"Thời gian còn lại",children:["⏱ ",kn(et)]}),t.jsxs("button",{type:"button",role:"switch","aria-checked":fe,className:`toeic-switch${fe?" is-on":""}`,disabled:L,title:L?"Thi thử: nộp bài xong mới xem được bản dịch":"Hiện / ẩn bản dịch tiếng Việt",onClick:()=>O(e=>!e),children:[t.jsx(Ma,{}),t.jsx("span",{className:"toeic-switch__text",children:"Song ngữ"}),t.jsx("span",{className:"toeic-switch__track","aria-hidden":"true",children:t.jsx("span",{className:"toeic-switch__knob"})})]}),_t==="error"?t.jsx("span",{className:"quiz-header__draftWarn",role:"status",children:"Chưa lưu được"}):null,cn&&t.jsx("button",{type:"button",className:"btn primary quiz-header__submit",onClick:Ot,disabled:J,children:J?"Đang nộp...":"Nộp bài"})]})]}):t.jsxs("div",{className:"quiz-header",children:[t.jsx("button",{type:"button",className:"back-btn qt-back",onClick:()=>Yn(Ye),children:"← Thoát"}),t.jsx("div",{className:"quiz-header__progress",role:"progressbar","aria-valuemin":0,"aria-valuemax":Y,"aria-valuenow":Ue,"aria-label":`Đã trả lời ${Ue} trên ${Y} câu`,children:t.jsx("div",{className:"quiz-header__progressFill",style:{width:Y?`${Ue/Y*100}%`:"0%"}})}),Y>0&&t.jsxs("div",{className:`quiz-timer${oe&&xe>0&&et<=60?" quiz-timer--danger":""}`,role:"timer","aria-live":"off","aria-label":oe&&xe>0?"Thời gian còn lại":"Đã làm được",title:oe&&xe>0?"Thời gian còn lại":"Thời gian đã làm",children:[(oe&&xe>0,"⏱ "),kn(oe&&xe>0?et:Gt)]}),t.jsxs("div",{className:"quiz-header__counts",children:[t.jsxs("strong",{title:`Đã trả lời ${Ue}/${Y} câu`,children:[Ue,"/",Y]}),ln>0?t.jsxs("span",{className:"quiz-header__flagged",children:[" · ⚑ ",ln]}):null,_t==="error"?t.jsx("span",{className:"quiz-header__draftWarn",role:"status",children:" · Chưa lưu được"}):null]}),cn&&t.jsx("button",{type:"button",className:"btn primary quiz-header__submit",onClick:Ot,disabled:J,children:J?"Đang nộp...":"Nộp bài"})]}),Ja&&!z&&t.jsx("div",{className:"quiz-timeup-notice",role:"alert",children:ei?t.jsxs(t.Fragment,{children:[t.jsx("span",{children:"⏱ Hết giờ nhưng chưa nộp được bài."}),t.jsx("button",{type:"button",className:"quiz-timeup-retry",onClick:()=>{Kt(!1),Ot()},disabled:J,children:J?"Đang nộp...":"Nộp lại"})]}):t.jsx("span",{children:"⏱ Hết giờ — đang nộp bài giúp bạn..."})}),I&&t.jsxs("div",{ref:si,className:re||St?"passage-layout":"standalone-layout",onMouseUp:Hn,onTouchEnd:Hn,onClickCapture:ci,style:re||St?{"--passage-split":`${V}fr`,"--question-split":`${100-V}fr`}:void 0,children:[St&&(()=>{const e=Dt(Ae),a=xn(e),r=Ia[e]||Ia.p5;return t.jsx("div",{className:"passage-side part-side","aria-label":a,children:t.jsxs("div",{className:"part-side__intro",children:[t.jsx("span",{className:"passage-type-badge",children:a.split(": ")[0]}),t.jsx("p",{className:"part-side__instruction",children:r.en}),M?t.jsx("p",{className:"part-side__instruction part-side__instruction--vi",children:r.vi}):null]})})})(),re&&t.jsxs("div",{className:"passage-side",children:[t.jsxs("div",{className:"passage-header",children:[t.jsx("span",{className:"passage-type-badge",children:"Bài đọc"}),t.jsx("h3",{className:"passage-title",children:re.title||"Bài đọc"})]}),t.jsx("div",{className:"passage-scroll",children:tn.length>0?ki(fi,re.id):t.jsx("div",{className:"passage-content",dangerouslySetInnerHTML:{__html:en}})})]}),(re||St)&&t.jsx("div",{className:"passage-resizer",role:"separator","aria-orientation":"vertical","aria-label":"Kéo để đổi bề rộng cột bài đọc","aria-valuemin":Xa,"aria-valuemax":Za,"aria-valuenow":Math.round(V),tabIndex:0,onPointerDown:mi,onDoubleClick:()=>ce(xt),onKeyDown:e=>{e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||(e.preventDefault(),xi(e.key==="ArrowLeft"?-2:2))},children:t.jsx("span",{"aria-hidden":"true"})}),t.jsx("div",{className:"question-side",children:t.jsxs("div",{className:"passage-question-group",children:[Wn.some(e=>e.type==="question_group")?Wn.map(Bi):I.questions.map((e,a)=>{var r;return sa(e,{number:((r=I.questionPositions)==null?void 0:r[a])||null})}),On&&d==="instant"&&!z&&!Pt&&t.jsxs("div",{className:"quiz-check-set",children:[t.jsx("button",{type:"button",className:"quiz-check-set__btn",onClick:vi,disabled:!Jn,children:"Kiểm tra bài này"}),!Jn&&t.jsxs("span",{className:"quiz-check-set__hint",children:["Còn ",B.length-Zn," câu chưa trả lời trong bài này."]})]}),On&&(z||d==="instant"&&Pt)&&$i()]})})]}),I&&Ei("quiz-bottom-bar"),nn&&N?t.jsx(qr,{selection:N,activeColor:N.color,onHighlight:li,onErase:di,struck:Nr(Xe,N.spans),onStrike:pi,showLookup:!L&&!te,onLookup:ui,note:gi,onSaveNote:hi,onDeleteNote:bi,onClose:()=>Ze(null)}):null,An&&t.jsx("div",{className:"quiz-exit-backdrop",role:"presentation",onClick:e=>{e.target===e.currentTarget&&wt(null)},children:t.jsxs("div",{className:`quiz-exit-modal ${gt.tone}`,role:"alertdialog","aria-modal":"true","aria-label":gt.title,children:[t.jsx("h2",{children:gt.title}),t.jsx("p",{children:gt.body}),t.jsxs("div",{className:"quiz-exit-actions",children:[t.jsx("button",{type:"button",className:"quiz-exit-stay",onClick:()=>wt(null),children:"Ở lại làm tiếp"}),t.jsx("button",{type:"button",className:"quiz-exit-leave",onClick:()=>{const e=An;wt(null),_(e)},children:gt.confirmLabel})]})]})}),d==="instant"&&!te&&un&&Ke&&t.jsx("div",{className:`quiz-answer-popup ${un.correct?"correct":"wrong"}`,role:"status","aria-live":"polite",ref:Tn,children:t.jsxs("div",{className:"quiz-answer-popup__panel",children:[t.jsxs("div",{className:"quiz-answer-popup__content",children:[t.jsx("div",{className:"quiz-answer-popup__title",children:un.correct?"✅ Chính xác!":"❌ Chưa đúng"}),t.jsxs("div",{className:"quiz-answer-popup__answer",children:["Đáp án đúng: ",t.jsx("strong",{children:Ne(Ke)})]}),Ke.explanation&&t.jsxs("div",{className:"quiz-answer-popup__explanation",children:[t.jsx("strong",{children:"Giải thích:"})," ",t.jsx("span",{dangerouslySetInnerHTML:{__html:ue(Ke.explanation)}})]})]}),t.jsx("div",{className:"quiz-answer-popup__actions",children:t.jsx("button",{type:"button",className:"quiz-answer-popup__continue",onClick:ji,children:zi?"Hoàn thành":"Tiếp tục"})})]})}),t.jsx("style",{children:`
                /* Ô phản hồi là tấm phủ fixed ở đáy màn hình, còn bản đồ đáp án nằm dưới
                   cùng trang: cuộn xuống tìm nút câu thì chính tấm phủ che mất nó. Chừa sẵn
                   đúng chiều cao tấm phủ ở đáy tài liệu để cuộn hết trang là bản đồ nằm trên
                   nó. Giá trị do chính ô phản hồi đo được ghi vào — giải thích dài thì ô cao hơn
                   nên đặt số cố định là không đủ. */
                .quiz-take-page { 
                    --quiz-bar-space: 78px;
                    max-width: 1500px; 
                    padding-top: 8px; 
                    padding-bottom: calc(10px + var(--quiz-feedback-space, 0px)); 
                } 
 
                .quiz-timer {
                    flex: 0 0 auto;
                    min-width: 74px;
                    padding: 7px 12px;
                    border-radius: 10px;
                    border: 1px solid #cbd5e1;
                    background: #fff;
                    color: #0f172a;
                    text-align: center;
                    font-size: 15px;
                    font-weight: 800;
                    font-variant-numeric: tabular-nums;
                }

                .quiz-timer--danger {
                    border-color: #fca5a5;
                    background: #fef2f2;
                    color: #dc2626;
                }

                .quiz-submit-header-btn {
                    flex: 0 0 auto;
                    min-height: 36px;
                    padding: 0 16px;
                    border: 0;
                    border-radius: 10px;
                    background: #16a34a;
                    color: #fff;
                    font-size: 14px;
                    font-weight: 800;
                    cursor: pointer;
                }

                .quiz-submit-header-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }

                /* Ba cột: bài đọc — thanh kéo — câu hỏi. Tỉ lệ hai cột do
                   --passage-split/--question-split (đặt inline khi kéo thanh) quyết định;
                   thiếu biến thì rơi về đúng tỉ lệ cũ 1.18fr / 0.82fr. */
                .passage-layout {
                    display: grid;
                    grid-template-columns:
                        minmax(340px, var(--passage-split, 1.18fr))
                        14px
                        minmax(300px, var(--question-split, 0.82fr));
                    gap: 0;
                    align-items: stretch; 
                } 

                .passage-resizer {
                    align-self: stretch;
                    display: grid;
                    place-items: center;
                    border: 0;
                    background: transparent;
                    cursor: col-resize;
                    touch-action: none;
                }

                .passage-resizer > span {
                    width: 4px;
                    height: 46px;
                    border-radius: 4px;
                    background: #cbd5e1;
                    transition: background 0.15s ease, height 0.15s ease;
                }

                .passage-resizer:hover > span,
                .passage-resizer:focus-visible > span {
                    background: #6366f1;
                    height: 74px;
                }

                .passage-resizer:focus-visible {
                    outline: 2px solid #2563eb;
                    outline-offset: -2px;
                    border-radius: 6px;
                }

                /* Đang kéo thì đừng để chuột bôi đen chữ trong bài đọc. */
                body.is-resizing-passage {
                    cursor: col-resize;
                    user-select: none;
                }

                .standalone-layout {
                    max-width: 700px;
                    margin: 0 auto;
                }

                .passage-side {
                    min-width: 0;
                    background: white; 
                    border-radius: 12px; 
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08); 
                    padding: 16px 18px; 
                    position: sticky;
                    top: 10px;
                    height: calc(100vh - 86px - var(--quiz-bar-space, 0px));
                    max-height: calc(100vh - 86px - var(--quiz-bar-space, 0px));
                    /* Thẻ là cột flex: bài đọc cuộn trong .passage-scroll, còn khối
                       Trước/Tiếp + số câu là chân thẻ — luôn sát đáy dù bài ngắn,
                       và vẫn thấy khi bài dài đang cuộn. */
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }

                .passage-scroll {
                    flex: 1 1 auto;
                    min-height: 0;
                    overflow-y: auto;
                    overscroll-behavior: contain;
                    /* Thanh cuộn ôm mép thẻ thay vì thụt vào trong padding. */
                    margin: 0 -18px;
                    padding: 0 18px;
                }

                /* Thanh đáy = ô chọn câu + Trước/Tiếp (+ Nộp bài). Nút Trước/Tiếp giữ
                   kiểu .navigation cũ nhưng không còn lề dưới vì đã nằm trong thanh. */
                .group-navigation .navigation {
                    flex: 0 0 auto;
                    gap: 8px;
                    margin-bottom: 0;
                }

                .group-navigation .navigation .btn {
                    flex: 0 0 auto;
                    max-width: none;
                }

                /* Thanh đáy một dải cho cả trang: dính đáy màn, đứng trên ô phản hồi chấm
                   ngay (biến --quiz-feedback-space do trang đo), hai cột trên chừa chỗ bằng
                   --quiz-bar-space. */
                .quiz-bottom-bar {
                    position: sticky;
                    bottom: var(--quiz-feedback-space, 0px);
                    z-index: 3;
                    margin-top: 12px;
                    padding: 10px 14px;
                    border: 1px solid #e2e8f0;
                    border-radius: 14px;
                    background: #fff;
                    box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.06);
                }

                body.dark-mode .quiz-bottom-bar {
                    background: #172026;
                    border-color: #2f3b4d;
                    box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.4);
                }

                /* ‹ › tròn 44px: mũi tên sau là hành động chính (đặc), trước là nút viền. */
                .quiz-nav-icon {
                    width: 44px;
                    height: 44px;
                    display: inline-grid;
                    place-items: center;
                    border: 1px solid #b8c2cb;
                    border-radius: 50%;
                    background: #fff;
                    color: #172026;
                    cursor: pointer;
                    transition: background-color 150ms cubic-bezier(0.16, 1, 0.3, 1), border-color 150ms cubic-bezier(0.16, 1, 0.3, 1), transform 80ms;
                }
                .quiz-nav-icon:hover:not(:disabled) { background: #f3f5f7; border-color: #2563eb; }
                .quiz-nav-icon:active:not(:disabled) { transform: translateY(1px); }
                .quiz-nav-icon:disabled { opacity: 0.4; cursor: not-allowed; }
                .quiz-nav-icon:focus-visible { outline: 2px solid #1f6feb; outline-offset: 2px; }
                .quiz-nav-icon.is-primary { background: #2563eb; border-color: #2563eb; color: #fff; }
                .quiz-nav-icon.is-primary:hover:not(:disabled) { background: #1d4ed8; border-color: #1d4ed8; }
                body.dark-mode .quiz-nav-icon { background: #1e2a33; border-color: #43526b; color: #eef2f8; }
                body.dark-mode .quiz-nav-icon.is-primary { background: #60a5fa; border-color: #60a5fa; color: #0b1220; }

                .quiz-header__submit {
                    flex: 0 0 auto;
                    margin-left: 4px;
                    padding: 8px 16px;
                    border-radius: 10px;
                    font-size: 13px;
                }

                /* Cột trái của Part 5: bảng tên Part + hướng dẫn, cùng khung với thẻ bài đọc. */
                .part-side__body {
                    flex: 1 1 auto;
                    display: grid;
                    place-content: center;
                    justify-items: center;
                    gap: 12px;
                    text-align: center;
                    color: #52616b;
                    font-size: 14px;
                }
                .part-side__body p { margin: 0; }
                .part-side__icon {
                    width: 64px;
                    height: 64px;
                    display: grid;
                    place-items: center;
                    border-radius: 50%;
                    background: #fdf3e3;
                    color: #b8432e;
                }
                body.dark-mode .part-side__body { color: #a7b4c6; }
                body.dark-mode .part-side__icon { background: #3a2c1c; color: #f5c99f; }

                .passage-header {
                    display: flex; 
                    align-items: center; 
                    gap: 10px; 
                    margin-bottom: 12px; 
                    padding-bottom: 10px; 
                    border-bottom: 1px solid #e2e8f0; 
                } 

                .passage-type-badge {
                    background: #e0e7ff; 
                    color: #4f46e5; 
                    padding: 3px 9px; 
                    border-radius: 6px; 
                    font-size: 11px; 
                    font-weight: 700; 
                    text-transform: uppercase; 
                } 

                .passage-title { 
                    margin: 0; 
                    font-size: 16px; 
                    font-weight: 800; 
                    color: #1e293b; 
                } 
 
                .passage-content {  
                    font-size: 16px;  
                    line-height: 1.72;  
                    color: #334155;  
                    white-space: pre-wrap;  
                }  

                .passage-content-paragraphs { 
                    display: block; 
                } 

                .passage-paragraph { 
                    margin: 0 0 18px; 
                    line-height: 1.72; 
                    color: #334155; 
                } 

                .passage-paragraph:last-child {
                    margin-bottom: 0;
                }

                .passage-sentence-en {
                    color: #1e293b;
                    font-weight: 400;
                }

                .passage-extra-text {
                    color: #64748b;
                    font-weight: 400;
                }

                .question-side {
                    flex: 1;
                    min-width: 0;
                }

                .passage-question-group { 
                    display: flex; 
                    flex-direction: column; 
                    gap: 8px; 
                    height: calc(100vh - 86px - var(--quiz-bar-space, 0px)); 
                    max-height: calc(100vh - 86px - var(--quiz-bar-space, 0px)); 
                    overflow-y: auto;
                    padding: 10px; 
                    background: white; 
                    border-radius: 14px; 
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                    overscroll-behavior: contain;
                    scrollbar-gutter: stable;
                    background-clip: padding-box;
                }

                .passage-question-card {
                    margin-bottom: 0;
                    padding: 12px 14px; 
                    border-radius: 10px; 
                    box-shadow: none;
                    border: 1px solid #e2e8f0;
                }

                .question-group-section {
                    flex: 0 0 auto;
                    border: 1px solid #dbeafe;
                    border-radius: 12px;
                    background: #ffffff;
                    overflow: hidden;
                }

                .question-group-section + .question-group-section {
                    margin-top: 4px;
                }

                .question-group-header {
                    padding: 12px 14px 9px; 
                    border-bottom: 1px solid #e2e8f0;
                    background: #f8fafc;
                }

                .question-group-header h3 {
                    margin: 0 0 6px; 
                    font-size: 16px; 
                    font-weight: 800;
                    color: #0f172a;
                }

                .question-group-instruction {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }

                .question-group-instruction-line {
                    margin: 0;
                    color: #334155;
                    font-size: 14px;
                    line-height: 1.45;
                }

                .question-group-list {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 8px; 
                }

                .question-card--compact {
                    padding: 12px 14px; 
                }

                .note-completion-panel {
                    padding: 16px 18px;
                    color: #0f172a;
                    font-size: 15px;
                    line-height: 1.7;
                }

                .note-completion-title {
                    margin: 0 0 14px;
                    text-align: center;
                    font-size: 17px;
                    font-weight: 800;
                    color: #0f172a;
                }

                .note-completion-heading {
                    margin: 14px 0 6px;
                    font-size: 15px;
                    font-weight: 800;
                    color: #0f172a;
                }

                .note-completion-row {
                    display: grid;
                    grid-template-columns: 16px 1fr;
                    gap: 8px;
                    align-items: start;
                    margin: 7px 0;
                }

                .note-completion-bullet {
                    color: #334155;
                    line-height: 1.8;
                }

                .note-completion-spacer {
                    height: 6px;
                }

                .note-completion-blank {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    margin: 0 4px;
                    vertical-align: middle;
                    white-space: nowrap;
                }

                .note-question-number {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    background: #dcfce7;
                    color: #16a34a;
                    font-weight: 800;
                    font-size: 13px;
                }

                .note-completion-input {
                    width: 132px;
                    min-width: 90px;
                    border: 0;
                    border-bottom: 1.5px solid #0f172a;
                    border-radius: 0;
                    padding: 4px 6px;
                    background: transparent;
                    color: #0f172a;
                    font-size: 15px;
                    outline: none;
                }

                .note-completion-input:focus {
                    border-bottom-color: #2563eb;
                    background: #eff6ff;
                }

                .note-completion-input.correct {
                    border-bottom-color: #16a34a;
                    background: #f0fdf4;
                }

                .note-completion-input.wrong {
                    border-bottom-color: #dc2626;
                    background: #fef2f2;
                }

                .note-check-btn {
                    padding: 4px 8px;
                    border: 1px solid #bfdbfe;
                    border-radius: 8px;
                    background: #eff6ff;
                    color: #1d4ed8;
                    font-size: 12px;
                    font-weight: 700;
                    cursor: pointer;
                }

                .quiz-header {
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;
                    margin-bottom: 10px;
                    gap: 10px;
                }

                .qt-back {
                    flex: 0 0 auto;
                    margin-bottom: 0;
                    padding: 7px 13px;
                    border-radius: 10px;
                    font-size: 13px;
                    box-shadow: 0 4px 10px rgba(15, 23, 42, 0.07);
                }

                .quiz-header__progress {
                    flex: 1 1 auto;
                    min-width: 120px;
                    height: 9px;
                    background: #e2e8f0;
                    border-radius: 999px;
                    overflow: hidden;
                }

                .quiz-header__progressFill {
                    height: 100%;
                    background: linear-gradient(90deg, #3B82F6, #8B5CF6);
                    border-radius: 999px;
                    transition: width 0.3s ease;
                }

                .quiz-header__counts {
                    flex: 0 0 auto;
                    font-size: 13px;
                    font-weight: 600;
                    color: #64748b;
                    white-space: nowrap;
                }

                .quiz-header__counts strong {
                    color: #1e293b;
                    font-weight: 800;
                }

                .quiz-header__draftWarn {
                    color: #b45309;
                }

                .question-card {
                    background: white;
                    padding: 22px; 
                    border-radius: 12px; 
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08); 
                    margin-bottom: 16px; 
                }

                .question-text {
                    font-size: 16px; 
                    font-weight: 600;
                    color: #1e293b;
                    margin: 0 0 8px;
                    line-height: 1.36;
                    white-space: pre-line;
                }

                .question-text--inline {
                    display: block;
                }

                .translation-toggle {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 28px;
                    height: 28px;
                    margin-left: 6px;
                    padding: 0;
                    border: 1px solid rgba(59, 130, 246, 0.18);
                    border-radius: 10px;
                    background: linear-gradient(180deg, #f8fbff, #eaf3ff);
                    color: #2563eb;
                    cursor: pointer;
                    vertical-align: -5px;
                    letter-spacing: 0;
                    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.08);
                }

                .translation-toggle svg {
                    width: 16px;
                    height: 16px;
                    stroke: currentColor;
                    stroke-width: 1.85;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                    fill: none;
                }

                .translation-toggle:hover,
                .translation-toggle.open {
                    background: linear-gradient(180deg, #e0efff, #dbeafe);
                    border-color: rgba(37, 99, 235, 0.34);
                    color: #1d4ed8;
                }

                .translation-toggle:focus-visible {
                    outline: 3px solid rgba(37, 99, 235, 0.24);
                    outline-offset: 2px;
                }

                .question-meaning-inline {
                    display: inline;
                    margin-left: 4px;
                    padding: 2px 6px;
                    border-radius: 6px;
                    background: #f0f9ff;
                    color: #075985;
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.4;
                }

                .question-category {
                    display: inline-flex;
                    align-items: center;
                    margin-bottom: 8px;
                    padding: 4px 10px;
                    border-radius: 999px;
                    background: #f1f5f9;
                    color: #475569;
                    font-size: 12px;
                    font-weight: 700;
                }

                .options-list {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }

                .option-btn { 
                    display: flex; 
                    align-items: center; 
                    gap: 10px; 
                    padding: 9px 10px; 
                    background: #f8fafc; 
                    border: 2px solid #e2e8f0; 
                    border-radius: 10px; 
                    text-align: left;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .option-btn--compact {
                    padding: 7px 9px; 
                    min-height: 40px; 
                    border-radius: 9px; 
                }

                .option-btn:hover:not(:disabled) {
                    border-color: #3B82F6;
                    background: #EFF6FF;
                }

                .option-btn.selected {
                    border-color: #3B82F6;
                    background: #EFF6FF;
                }

                .option-btn.multi-select {
                    gap: 12px;
                }

                .option-btn input[type="checkbox"] {
                    width: 18px;
                    height: 18px;
                    flex: 0 0 auto;
                    accent-color: #2563eb;
                }

                .option-btn.correct {
                    border-color: #22C55E;
                    background: #F0FDF4;
                }

                .option-btn.wrong {
                    border-color: #EF4444;
                    background: #FEF2F2;
                }

                .option-letter { 
                    width: 28px; 
                    height: 28px; 
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: white;
                    border-radius: 8px;
                    font-weight: 700;
                    color: #64748b;
                }

                .option-text { 
                    flex: 1; 
                    font-size: 14px; 
                    line-height: 1.35;
                    color: #1e293b;
                    white-space: pre-line;
                }

                .fill-blank {
                    margin-top: 16px;
                }

                .fill-input {
                    width: 100%;
                    padding: 16px;
                    font-size: 16px;
                    border: 2px solid #e2e8f0;
                    border-radius: 12px;
                    outline: none;
                    transition: border-color 0.2s;
                }

                .fill-input:focus {
                    border-color: #3B82F6;
                }

                .fill-input.correct {
                    border-color: #22C55E;
                    background: #F0FDF4;
                }

                .fill-input.wrong {
                    border-color: #EF4444;
                    background: #FEF2F2;
                }

                .navigation {
                    display: flex;
                    justify-content: space-between;
                    gap: 16px;
                    margin-bottom: 24px;
                }

                .passage-navigation {
                    margin-bottom: 14px;
                }

                .navigation .btn {
                    flex: 1;
                    max-width: 200px;
                }

                .passage-navigation .btn {
                    max-width: none;
                }

                .question-group-instruction-line {
                    margin: 0 0 6px;
                    white-space: pre-line;
                }

                .question-group-instruction-line--vi {
                    color: #0f766e;
                    font-weight: 600;
                }

                body.dark-mode .quiz-take-page {
                    color: #e5edf5;
                }

                body.dark-mode .passage-side,
                body.dark-mode .passage-question-group {
                    background: linear-gradient(180deg, #101a28 0%, #131f31 100%);
                    border: 1px solid rgba(148, 163, 184, 0.14);
                    box-shadow: 0 24px 60px rgba(2, 8, 23, 0.34);
                }

                body.dark-mode .passage-resizer > span {
                    background: rgba(148, 163, 184, 0.34);
                }

                body.dark-mode .passage-resizer:hover > span,
                body.dark-mode .passage-resizer:focus-visible > span {
                    background: #818cf8;
                }

                body.dark-mode .passage-local-navigation,
                body.dark-mode .passage-header,
                body.dark-mode .question-group-header {
                    border-color: rgba(148, 163, 184, 0.12);
                }

                body.dark-mode .passage-header,
                body.dark-mode .question-group-header {
                    background: rgba(255, 255, 255, 0.03);
                }

                body.dark-mode .question-group-section,
                body.dark-mode .question-card {
                    background: rgba(255, 255, 255, 0.025);
                    border-color: rgba(148, 163, 184, 0.14);
                    box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.08);
                }

                body.dark-mode .passage-title,
                body.dark-mode .question-group-header h3,
                body.dark-mode .question-text,
                body.dark-mode .option-text,
                body.dark-mode .passage-sentence-en {
                    color: #f8fafc;
                }

                body.dark-mode .passage-content,
                body.dark-mode .passage-paragraph,
                body.dark-mode .passage-extra-text,
                body.dark-mode .question-group-instruction-line {
                    color: #d2dceb;
                }

                body.dark-mode .passage-sentence-toggle {
                    color: #dbe7f5;
                    font-weight: 600;
                }

                body.dark-mode .passage-sentence-en {
                    font-weight: 650;
                }

                body.dark-mode .passage-type-badge,
                body.dark-mode .translation-toggle {
                    background: rgba(21, 94, 239, 0.12);
                    border-color: rgba(96, 165, 250, 0.26);
                    color: #8cc8ff;
                }

                body.dark-mode .translation-toggle:hover,
                body.dark-mode .translation-toggle.open {
                    background: rgba(56, 189, 248, 0.16);
                    color: #e0f2fe;
                    border-color: rgba(125, 211, 252, 0.34);
                }

                body.dark-mode .question-meaning-inline,
                body.dark-mode .question-group-instruction-line--vi {
                    background: rgba(20, 184, 166, 0.22);
                    border-color: rgba(94, 234, 212, 0.4);
                    color: #d5fff7;
                }

                body.dark-mode .option-btn,
                body.dark-mode .fill-input,
                body.dark-mode .option-btn:hover:not(:disabled) {
                    border-color: rgba(96, 165, 250, 0.34);
                    background: #1d2d41;
                }

                body.dark-mode .option-btn.selected {
                    border-color: #155eef;
                    background: rgba(21, 94, 239, 0.18);
                    color: #f8fafc;
                }

                body.dark-mode .option-btn.correct,
                body.dark-mode .fill-input.correct {
                    border-color: rgba(34, 197, 94, 0.4);
                    background: rgba(34, 197, 94, 0.14);
                    color: #bbf7d0;
                }

                body.dark-mode .option-btn.wrong,
                body.dark-mode .fill-input.wrong {
                    border-color: rgba(239, 68, 68, 0.4);
                    background: rgba(239, 68, 68, 0.14);
                    color: #fecaca;
                }

                body.dark-mode .fill-input:focus {
                    border-color: #155eef;
                }

                body.dark-mode .quiz-header__draftWarn {
                    color: #fcd34d;
                }

                body.dark-mode .quiz-header__counts {
                    color: #94a3b8;
                }

                body.dark-mode .quiz-header__counts strong {
                    color: #e2e8f0;
                }

                body.dark-mode .option-letter {
                    background: rgba(255, 255, 255, 0.05);
                    color: #d6e1ec;
                }

                .question-card__head {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                }

                .question-card__prompt {
                    flex: 1 1 auto;
                    min-width: 0;
                }

                /* Cờ phải nhận ra được khi không nhìn màu: bật thì nền đầy và viền đậm. */
                .question-flag {
                    flex: 0 0 auto;
                    width: 32px;
                    height: 32px;
                    border-radius: 9px;
                    border: 1px solid #e2e8f0;
                    background: #fff;
                    color: #94a3b8;
                    font-size: 15px;
                    line-height: 1;
                    cursor: pointer;
                }

                .question-flag:hover {
                    border-color: #f59e0b;
                    color: #b45309;
                }

                .question-flag.is-on {
                    border-color: #b45309;
                    background: #f59e0b;
                    color: #fff;
                }

                body.dark-mode .question-flag {
                    border-color: rgba(148, 163, 184, 0.35);
                    background: transparent;
                    color: #94a3b8;
                }

                body.dark-mode .question-flag.is-on {
                    border-color: #f59e0b;
                    background: rgba(245, 158, 11, 0.28);
                    color: #fde68a;
                }

                .quiz-header__flagged {
                    color: #b45309;
                }

                .quiz-exit-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 1400;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    background: rgba(15, 23, 42, 0.55);
                }

                .quiz-exit-modal {
                    width: min(440px, 100%);
                    padding: 22px 22px 18px;
                    border-radius: 16px;
                    background: #fff;
                    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.3);
                }

                .quiz-exit-modal h2 {
                    margin: 0 0 8px;
                    font-size: 18px;
                    font-weight: 800;
                    color: #0f172a;
                }

                .quiz-exit-modal p {
                    margin: 0 0 18px;
                    color: #475569;
                    font-size: 14px;
                    line-height: 1.55;
                }

                .quiz-exit-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 10px;
                }

                .quiz-exit-actions button {
                    min-height: 38px;
                    padding: 0 16px;
                    border-radius: 10px;
                    font: inherit;
                    font-size: 14px;
                    font-weight: 700;
                    cursor: pointer;
                }

                .quiz-exit-stay {
                    border: 1px solid #cbd5e1;
                    background: #fff;
                    color: #334155;
                }

                .quiz-exit-leave {
                    border: 1px solid #cbd5e1;
                    background: #f1f5f9;
                    color: #334155;
                }

                /* Chỉ khi thoát là mất thật (thi thử, hoặc lưu nháp đang hỏng) nút rời
                   đi mới đỏ — luyện tập có lưu nháp nên tô đỏ ở đó là doạ sai. */
                .quiz-exit-modal.danger .quiz-exit-leave {
                    border-color: #b91c1c;
                    background: #dc2626;
                    color: #fff;
                }

                body.dark-mode .quiz-exit-modal {
                    background: #111827;
                }

                body.dark-mode .quiz-exit-modal h2 {
                    color: #f8fafc;
                }

                body.dark-mode .quiz-exit-modal p {
                    color: #cbd5e1;
                }

                body.dark-mode .quiz-exit-stay,
                body.dark-mode .quiz-exit-leave {
                    border-color: rgba(148, 163, 184, 0.4);
                    background: transparent;
                    color: #e2e8f0;
                }

                .quiz-timeup-notice {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin: 0 0 10px;
                    padding: 10px 14px;
                    border: 1px solid #fca5a5;
                    border-radius: 12px;
                    background: #fef2f2;
                    color: #b91c1c;
                    font-size: 13px;
                    font-weight: 800;
                }

                .quiz-timeup-retry {
                    min-height: 30px;
                    padding: 0 12px;
                    border: 1px solid #b91c1c;
                    border-radius: 8px;
                    background: #dc2626;
                    color: #fff;
                    font: inherit;
                    font-size: 13px;
                    font-weight: 800;
                    cursor: pointer;
                }

                body.dark-mode .quiz-timeup-notice {
                    border-color: rgba(248, 113, 113, 0.4);
                    background: rgba(220, 38, 38, 0.16);
                    color: #fecaca;
                }

                .quiz-check-set {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 10px;
                    padding: 14px 0 4px;
                }

                .quiz-check-set__btn {
                    min-height: 40px;
                    padding: 0 18px;
                    border: 1px solid var(--text, #172026);
                    border-radius: 10px;
                    background: var(--text, #172026);
                    color: #fff;
                    font: inherit;
                    font-size: 14px;
                    font-weight: 800;
                    cursor: pointer;
                }

                .quiz-check-set__btn:hover:not(:disabled) { filter: brightness(1.12); }
                .quiz-check-set__btn:focus-visible { outline: 2px solid var(--focus, #1f6feb); outline-offset: 2px; }
                .quiz-check-set__btn:active:not(:disabled) { transform: translateY(1px); }

                /* Chưa trả lời hết thì nút mờ đi, và dòng bên cạnh nói còn thiếu mấy câu —
                   nút xám không kèm lý do là chỗ người học đứng lại lâu nhất. */
                .quiz-check-set__btn:disabled {
                    border-color: #cbd5e1;
                    background: #e2e8f0;
                    color: #64748b;
                    cursor: not-allowed;
                }

                .quiz-check-set__hint {
                    color: #64748b;
                    font-size: 13px;
                    font-weight: 600;
                }

                body.dark-mode .quiz-check-set__btn {
                    border-color: #e2e8f0;
                    background: #e2e8f0;
                    color: #0f172a;
                }

                body.dark-mode .quiz-check-set__btn:disabled {
                    border-color: rgba(148, 163, 184, 0.35);
                    background: rgba(148, 163, 184, 0.2);
                    color: #94a3b8;
                }

                body.dark-mode .quiz-check-set__hint { color: #94a3b8; }
                /* Chân bài sau khi chấm: điểm bài này, số câu sai (bấm là cuộn tới), lối đi tiếp. */
                .quiz-set-result {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px 14px;
                    margin-top: 14px;
                    padding: 12px 14px;
                    border: 1px solid var(--border, #e2e8f0);
                    border-radius: 12px;
                    background: var(--surface, #fff);
                    color: var(--text, #172026);
                    font-size: 14px;
                    font-weight: 600;
                }
                .quiz-set-result__wrong {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    color: #b91c1c;
                }
                .quiz-set-result__jump {
                    min-height: 26px;
                    padding: 0 8px;
                    border: 1px solid #fecaca;
                    border-radius: 999px;
                    background: #fee2e2;
                    color: #991b1b;
                    font: inherit;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                }
                .quiz-set-result__jump:hover { background: #fecaca; }
                .quiz-set-result__jump:focus-visible,
                .quiz-set-result__next:focus-visible { outline: 2px solid var(--focus, #1f6feb); outline-offset: 2px; }
                .quiz-set-result__next {
                    margin-left: auto;
                    min-height: 38px;
                    padding: 0 16px;
                    border: 1px solid var(--text, #172026);
                    border-radius: 10px;
                    background: var(--text, #172026);
                    color: #fff;
                    font: inherit;
                    font-size: 14px;
                    font-weight: 800;
                    cursor: pointer;
                }
                .quiz-set-result__next:hover { filter: brightness(1.12); }
                .quiz-set-result__next:active { transform: translateY(1px); }
                body.dark-mode .quiz-set-result {
                    border-color: rgba(148, 163, 184, 0.28);
                    background: rgba(15, 23, 42, 0.6);
                    color: #e2e8f0;
                }
                body.dark-mode .quiz-set-result__wrong { color: #fca5a5; }
                body.dark-mode .quiz-set-result__jump {
                    border-color: rgba(248, 113, 113, 0.4);
                    background: rgba(220, 38, 38, 0.18);
                    color: #fecaca;
                }
                body.dark-mode .quiz-set-result__next {
                    border-color: #e2e8f0;
                    background: #e2e8f0;
                    color: #0f172a;
                }
                /* Lời giải Part 6/7 mở ngay dưới bốn phương án của từng thẻ, không qua popup. */
                .quiz-answer-inline {
                    margin-top: 12px;
                    padding: 12px 14px;
                    border-left: 3px solid #16a34a;
                    border-radius: 0 10px 10px 0;
                    background: #f0fdf4;
                    color: #1f2937;
                    font-size: 14px;
                    line-height: 1.55;
                }
                .quiz-answer-inline.is-wrong {
                    border-left-color: #dc2626;
                    background: #fef2f2;
                }
                .quiz-answer-inline__head {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 6px 12px;
                    margin-bottom: 6px;
                    font-size: 13px;
                }
                .quiz-answer-inline__verdict {
                    font-weight: 800;
                    color: #15803d;
                }
                .quiz-answer-inline.is-wrong .quiz-answer-inline__verdict { color: #b91c1c; }
                .quiz-answer-inline__kind {
                    padding: 1px 8px;
                    border-radius: 999px;
                    background: rgba(15, 23, 42, 0.06);
                    color: #475569;
                    font-weight: 700;
                }
                .quiz-answer-inline__answer { color: #334155; font-weight: 600; }
                .quiz-answer-inline__text { margin: 0; }
                .quiz-answer-inline__evidence {
                    margin: 8px 0 0;
                    color: #475569;
                    font-style: italic;
                }
                body.dark-mode .quiz-answer-inline {
                    background: rgba(34, 197, 94, 0.12);
                    color: #e2e8f0;
                }
                body.dark-mode .quiz-answer-inline.is-wrong { background: rgba(248, 113, 113, 0.12); }
                body.dark-mode .quiz-answer-inline__verdict { color: #86efac; }
                body.dark-mode .quiz-answer-inline.is-wrong .quiz-answer-inline__verdict { color: #fca5a5; }
                body.dark-mode .quiz-answer-inline__kind { background: rgba(148, 163, 184, 0.2); color: #cbd5e1; }
                body.dark-mode .quiz-answer-inline__answer,
                body.dark-mode .quiz-answer-inline__evidence { color: #cbd5e1; }

                .quiz-answer-reopen {
                    align-self: flex-start;
                    margin-top: 10px;
                    min-height: 32px;
                    padding: 0 12px;
                    border: 1px solid #c7d2fe;
                    border-radius: 999px;
                    background: #eef2ff;
                    color: #3730a3;
                    font: inherit;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                }

                .quiz-answer-reopen:hover {
                    background: #e0e7ff;
                }

                body.dark-mode .quiz-answer-reopen {
                    border-color: rgba(99, 102, 241, 0.45);
                    background: rgba(99, 102, 241, 0.16);
                    color: #c7d2fe;
                }

                .quiz-answer-popup {
                    position: fixed;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 1200;
                    padding: 18px max(20px, calc((100vw - 980px) / 2)) calc(18px + env(safe-area-inset-bottom));
                    color: white;
                    box-shadow: 0 -18px 42px rgba(15, 23, 42, 0.28);
                    animation: quizAnswerPopupSlideUp 0.2s ease-out;
                }

                .quiz-answer-popup.correct {
                    background: #22c55e;
                }

                .quiz-answer-popup.wrong {
                    background: #ef4444;
                }

                .quiz-answer-popup__panel {
                    max-width: 980px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: minmax(0, 3fr) minmax(160px, 1fr);
                    gap: 18px;
                    align-items: center;
                }

                .quiz-answer-popup__content {
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .quiz-answer-popup__title {
                    font-size: 22px;
                    font-weight: 900;
                    line-height: 1.25;
                }

                .quiz-answer-popup__answer {
                    font-size: 15px;
                    font-weight: 800;
                    line-height: 1.45;
                    overflow-wrap: anywhere;
                }

                .quiz-answer-popup__explanation {
                    color: #ffffff;
                    font-size: 14px;
                    line-height: 1.55;
                    font-weight: 600;
                    overflow-wrap: anywhere;
                }

                .quiz-answer-popup__actions {
                    display: flex;
                    justify-content: flex-end;
                }

                .quiz-answer-popup__continue {
                    width: 100%;
                    min-height: 46px;
                    padding: 10px 18px;
                    border: 3px solid rgba(255, 255, 255, 0.34);
                    border-radius: 999px;
                    background: #ffffff;
                    color: #166534;
                    font-size: 16px;
                    font-weight: 900;
                    cursor: pointer;
                    box-shadow: 0 8px 0 rgba(255, 255, 255, 0.2);
                }

                .quiz-answer-popup.wrong .quiz-answer-popup__continue {
                    color: #dc2626;
                }

                @keyframes quizAnswerPopupSlideUp {
                    from {
                        transform: translateY(100%);
                        opacity: 0;
                    }

                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }

                @media (max-width: 1100px) {
                    .passage-layout {
                        grid-template-columns: 1fr;
                        gap: 12px;
                    }

                    .part-side {
                        display: none;
                    }

                    .passage-resizer {
                        display: none;
                    }

                    .passage-side {
                        position: static;
                        max-height: 420px;
                    }

                    .passage-question-group {
                        max-height: 560px;
                    }
                }

                @media (max-width: 640px) {
                    .question-card {
                        padding: 20px;
                    }

                    .question-text {
                        font-size: 16px;
                    }

                    .option-btn {
                        padding: 12px;
                    }

                    .navigation .btn {
                        padding: 12px 16px;
                    }

                    .passage-layout {
                        grid-template-columns: 1fr;
                        gap: 12px;
                    }
                    
                    .passage-side {
                        position: static;
                        max-height: 400px;
                        margin-bottom: 0px;
                    }

                    .quiz-answer-popup {
                        padding: 16px 14px calc(16px + env(safe-area-inset-bottom));
                    }

                    .quiz-answer-popup__panel {
                        grid-template-columns: 1fr;
                        gap: 12px;
                    }

                }

                /* ===== Màn đề TOEIC (theo mẫu 09/10/2026): nền xanh đêm, thanh đầu xanh dương,
                   thẻ câu hỏi viền xanh, đáp án "(A) near" bản rộng, chọn là xanh lá. Một bảng
                   màu cho cả hai chế độ sáng/tối của app: đây là phòng thi, không theo theme. ===== */
                .quiz-take-page.is-toeic {
                    --tq-bg: #0b1526;
                    --tq-bar: #5b9bf0;
                    --tq-panel: #0f1b2f;
                    --tq-card: #132038;
                    --tq-card-raised: #182845;
                    --tq-line: #27395a;
                    --tq-line-strong: #3b5280;
                    --tq-text: #eef3fb;
                    --tq-muted: #9fb0c8;
                    --tq-vi: #c7d2e3;
                    --tq-accent: #4f8ef7;
                    --tq-accent-soft: rgba(79, 142, 247, 0.16);
                    --tq-ok: #34d399;
                    --tq-ok-bg: #0f3a33;
                    --tq-bad: #f87171;
                    --tq-bad-bg: #3b1b22;
                    max-width: none;
                    min-height: 100vh;
                    padding: 0 0 calc(10px + var(--quiz-feedback-space, 0px));
                    background: var(--tq-bg);
                    color: var(--tq-text);
                }
                .quiz-take-page.is-toeic .passage-layout,
                .quiz-take-page.is-toeic .standalone-layout,
                .quiz-take-page.is-toeic .quiz-timeup-notice {
                    max-width: 1500px;
                    margin-left: auto;
                    margin-right: auto;
                }
                /* Không lề hai bên: cột trái sát mép trái, cột câu hỏi kéo tới mép phải. */
                .quiz-take-page.is-toeic .passage-layout { max-width: none; padding: 0; }

                /* Thanh đầu */
                .quiz-take-page.is-toeic .toeic-bar {
                    display: grid;
                    grid-template-columns: auto auto minmax(0, 1fr) auto;
                    align-items: center;
                    gap: 14px;
                    min-height: 60px;
                    margin: 0 0 14px;
                    padding: 8px 20px;
                    background: var(--tq-bar);
                    color: #fff;
                }
                .quiz-take-page.is-toeic .toeic-bar__exit {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 10px;
                    border: 0;
                    border-radius: 10px;
                    background: transparent;
                    color: inherit;
                    font: inherit;
                    font-size: 15px;
                    font-weight: 600;
                    cursor: pointer;
                }
                .quiz-take-page.is-toeic .toeic-bar__exit:hover { background: rgba(255, 255, 255, 0.16); }
                .quiz-take-page.is-toeic .toeic-bar__exit:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
                .quiz-take-page.is-toeic .toeic-bar__mark {
                    width: 40px;
                    height: 40px;
                    padding: 5px;
                    border-radius: 10px;
                    background: #fff;
                    object-fit: contain;
                }
                .quiz-take-page.is-toeic .toeic-bar__title {
                    min-width: 0;
                    margin: 0;
                    color: #fff;
                    font-size: 20px;
                    font-weight: 800;
                    letter-spacing: -0.2px;
                    text-align: center;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .quiz-take-page.is-toeic .toeic-bar__tools { display: flex; align-items: center; gap: 10px; }
                .quiz-take-page.is-toeic .toeic-bar .quiz-timer {
                    border-color: rgba(255, 255, 255, 0.34);
                    background: rgba(255, 255, 255, 0.16);
                    color: #fff;
                }
                .quiz-take-page.is-toeic .toeic-bar .quiz-timer--danger { border-color: #fca5a5; background: #fee2e2; color: #dc2626; }
                .quiz-take-page.is-toeic .toeic-bar .quiz-header__draftWarn { color: #fff7ed; font-size: 12px; font-weight: 600; }
                .quiz-take-page.is-toeic .toeic-bar .quiz-header__submit { margin: 0; background: #0f172a; border-color: #0f172a; color: #fff; }

                .quiz-take-page.is-toeic .toeic-switch {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    min-height: 40px;
                    padding: 0 12px;
                    border: 1px solid rgba(255, 255, 255, 0.28);
                    border-radius: 10px;
                    background: rgba(15, 23, 42, 0.78);
                    color: #fff;
                    font: inherit;
                    font-size: 14px;
                    font-weight: 700;
                    cursor: pointer;
                }
                .quiz-take-page.is-toeic .toeic-switch svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.85; stroke-linecap: round; stroke-linejoin: round; }
                .quiz-take-page.is-toeic .toeic-switch:hover:not(:disabled) { background: rgba(15, 23, 42, 0.92); }
                .quiz-take-page.is-toeic .toeic-switch:disabled { opacity: 0.5; cursor: not-allowed; }
                .quiz-take-page.is-toeic .toeic-switch:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
                .quiz-take-page.is-toeic .toeic-switch__track {
                    position: relative;
                    width: 34px;
                    height: 20px;
                    border-radius: 999px;
                    background: rgba(255, 255, 255, 0.3);
                    transition: background-color 150ms;
                }
                .quiz-take-page.is-toeic .toeic-switch__knob {
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    width: 16px;
                    height: 16px;
                    border-radius: 50%;
                    background: #fff;
                    transition: transform 150ms;
                }
                .quiz-take-page.is-toeic .toeic-switch.is-on .toeic-switch__track { background: var(--tq-ok); }
                .quiz-take-page.is-toeic .toeic-switch.is-on .toeic-switch__knob { transform: translateX(14px); }

                /* Hai cột: khối bao ngoài không có nền / viền — chỉ thẻ câu hỏi và thẻ bài đọc
                   bên trong mới có khung, để không còn hai khối lồng nhau. */
                .quiz-take-page.is-toeic .passage-question-group {
                    padding: 0 4px 0 0;
                    border: 0;
                    background: transparent;
                    box-shadow: none;
                }
                .quiz-take-page.is-toeic .passage-side {
                    border: 1px solid var(--tq-line);
                    background: var(--tq-panel);
                    box-shadow: none;
                }
                .quiz-take-page.is-toeic .part-side {
                    padding: 0 12px;
                    border: 0;
                    border-radius: 0;
                    background: transparent;
                }
                .quiz-take-page.is-toeic .passage-side:not(.part-side) { border-radius: 0 12px 12px 0; border-left: 0; }
                .quiz-take-page.is-toeic .passage-question-group { padding-right: 12px; }
                .quiz-take-page.is-toeic .passage-side {
                    top: 0;
                    height: calc(100vh - 96px - var(--quiz-bar-space, 0px));
                    max-height: calc(100vh - 96px - var(--quiz-bar-space, 0px));
                }
                .quiz-take-page.is-toeic .passage-question-group {
                    height: calc(100vh - 96px - var(--quiz-bar-space, 0px));
                    max-height: calc(100vh - 96px - var(--quiz-bar-space, 0px));
                }
                .quiz-take-page.is-toeic .passage-resizer > span { background: var(--tq-line-strong); }
                .quiz-take-page.is-toeic .passage-resizer:hover > span,
                .quiz-take-page.is-toeic .passage-resizer:focus-visible > span { background: var(--tq-accent); }

                .quiz-take-page.is-toeic .part-side__intro { display: grid; align-content: start; justify-items: start; gap: 12px; }
                .quiz-take-page.is-toeic .part-side__instruction {
                    margin: 0;
                    color: var(--tq-text);
                    font-size: 17px;
                    font-weight: 700;
                    line-height: 1.5;
                }
                .quiz-take-page.is-toeic .part-side__instruction--vi { color: var(--tq-vi); font-size: 15px; font-weight: 500; }
                .quiz-take-page.is-toeic .passage-header { background: transparent; border-bottom-color: var(--tq-line); }
                .quiz-take-page.is-toeic .passage-type-badge {
                    padding: 4px 10px;
                    border: 0;
                    border-radius: 8px;
                    background: var(--tq-accent);
                    color: #fff;
                    font-size: 12px;
                    letter-spacing: 0;
                    text-transform: none;
                }
                .quiz-take-page.is-toeic .passage-title { color: var(--tq-text); }
                .quiz-take-page.is-toeic .passage-content,
                .quiz-take-page.is-toeic .passage-paragraph,
                .quiz-take-page.is-toeic .passage-extra-text,
                .quiz-take-page.is-toeic .passage-sentence-en { color: #e2e8f0; }
                .quiz-take-page.is-toeic .passage-sentence-vi-always { color: var(--tq-vi); }


                /* Thẻ câu hỏi */
                .quiz-take-page.is-toeic .question-card,
                .quiz-take-page.is-toeic .passage-question-card,
                .quiz-take-page.is-toeic .question-group-section {
                    border: 2px solid var(--tq-line-strong);
                    border-radius: 14px;
                    background: var(--tq-card);
                    box-shadow: none;
                }
                .quiz-take-page.is-toeic .passage-question-card { padding: 16px 18px; }
                .quiz-take-page.is-toeic .question-group-section { border-width: 1px; }
                .quiz-take-page.is-toeic .question-group-header { background: transparent; border-bottom-color: var(--tq-line); }
                .quiz-take-page.is-toeic .question-group-header h3,
                .quiz-take-page.is-toeic .question-text { color: var(--tq-text); }
                .quiz-take-page.is-toeic .question-text { font-size: 17px; font-weight: 700; line-height: 1.5; }
                .quiz-take-page.is-toeic .question-group-instruction-line { color: var(--tq-vi); }
                .quiz-take-page.is-toeic .question-meaning-inline,
                .quiz-take-page.is-toeic .question-group-instruction-line--vi {
                    padding: 0;
                    border: 0;
                    background: transparent;
                    color: var(--tq-vi);
                    font-size: 15px;
                    font-weight: 500;
                }
                .quiz-take-page.is-toeic .question-meaning-inline { display: block; margin: 6px 0 0; }
                .quiz-take-page.is-toeic .translation-toggle {
                    border-color: rgba(79, 142, 247, 0.4);
                    background: var(--tq-accent-soft);
                    color: #bcd4ff;
                    box-shadow: none;
                }
                .quiz-take-page.is-toeic .question-flag { color: var(--tq-muted); }
                .quiz-take-page.is-toeic .question-flag.is-on { color: #fbbf24; }

                /* Đáp án: "(A) near" một hàng bản rộng; chọn → xanh lá có dấu tích ở đầu. */
                .quiz-take-page.is-toeic .options-list { gap: 10px; margin-top: 12px; }
                .quiz-take-page.is-toeic .option-btn,
                .quiz-take-page.is-toeic .option-btn--compact {
                    min-height: 50px;
                    gap: 6px;
                    padding: 12px 16px;
                    border: 1px solid var(--tq-line-strong);
                    border-radius: 10px;
                    background: var(--tq-card-raised);
                    color: var(--tq-text);
                }
                .quiz-take-page.is-toeic .option-btn:hover:not(:disabled) { border-color: var(--tq-accent); background: #1d3050; }
                .quiz-take-page.is-toeic .option-btn:disabled { cursor: default; }
                .quiz-take-page.is-toeic .option-btn::before {
                    content: '';
                    flex: 0 0 auto;
                    width: 18px;
                    height: 18px;
                    margin-right: 4px;
                    border: 1.5px solid currentColor;
                    border-radius: 50%;
                    background: center / 12px no-repeat;
                    opacity: 0;
                    transition: opacity 120ms;
                }
                .quiz-take-page.is-toeic .option-letter {
                    width: auto;
                    height: auto;
                    border: 0;
                    border-radius: 0;
                    background: transparent;
                    color: inherit;
                    font-size: 16px;
                    font-weight: 700;
                    opacity: 1;
                }
                .quiz-take-page.is-toeic .option-letter::before { content: '('; }
                .quiz-take-page.is-toeic .option-letter::after { content: ')'; }
                .quiz-take-page.is-toeic .option-text { color: inherit; font-size: 16px; font-weight: 600; }
                .quiz-take-page.is-toeic .option-btn.selected,
                .quiz-take-page.is-toeic .option-btn.correct {
                    border-color: var(--tq-ok);
                    background: var(--tq-ok-bg);
                    color: var(--tq-ok);
                }
                .quiz-take-page.is-toeic .option-btn.selected::before,
                .quiz-take-page.is-toeic .option-btn.correct::before {
                    opacity: 1;
                    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='M3.5 8.5l3 3 6-6' fill='none' stroke='%2334d399' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>");
                }
                .quiz-take-page.is-toeic .option-btn.wrong {
                    border-color: var(--tq-bad);
                    background: var(--tq-bad-bg);
                    color: var(--tq-bad);
                }
                .quiz-take-page.is-toeic .option-btn.wrong::before {
                    opacity: 1;
                    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='M4.5 4.5l7 7m0-7l-7 7' fill='none' stroke='%23f87171' stroke-width='2.2' stroke-linecap='round'/></svg>");
                }
                .quiz-take-page.is-toeic .quiz-check-set__hint { color: var(--tq-muted); }

                /* Các khối dưới thẻ (Giải thích chi tiết · Dịch nghĩa đáp án · Dịch nghĩa câu hỏi),
                   mỗi khối một công tắc ở góc phải đầu khối như mẫu. */
                .quiz-take-page.is-toeic .toeic-insight {
                    flex: 0 0 auto;
                    margin-top: 10px;
                    border: 1px solid var(--tq-line-strong);
                    border-radius: 10px;
                    background: var(--tq-card);
                    overflow: hidden;
                }
                .quiz-take-page.is-toeic .toeic-insight--ok { border-color: rgba(52, 211, 153, 0.5); background: #0e2a28; }
                .quiz-take-page.is-toeic .toeic-insight--bad { border-color: rgba(248, 113, 113, 0.5); background: #2a1519; }
                .quiz-take-page.is-toeic .toeic-insight__head {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    width: 100%;
                    padding: 10px 14px;
                    border: 0;
                    border-bottom: 1px solid transparent;
                    background: transparent;
                    color: #bcd4ff;
                    font: inherit;
                    font-size: 15px;
                    font-weight: 800;
                    text-align: left;
                    cursor: pointer;
                }
                .quiz-take-page.is-toeic .toeic-insight__head.is-on { border-bottom-color: rgba(255, 255, 255, 0.08); }
                .quiz-take-page.is-toeic .toeic-insight__head:focus-visible { outline: 2px solid var(--tq-accent); outline-offset: -2px; }
                .quiz-take-page.is-toeic .toeic-insight--ok .toeic-insight__head { color: var(--tq-ok); }
                .quiz-take-page.is-toeic .toeic-insight--bad .toeic-insight__head { color: var(--tq-bad); }
                .quiz-take-page.is-toeic .toeic-insight__head .toeic-switch__track { background: rgba(255, 255, 255, 0.22); }
                .quiz-take-page.is-toeic .toeic-insight__head.is-on .toeic-switch__track { background: var(--tq-accent); }
                .quiz-take-page.is-toeic .toeic-insight--ok .toeic-insight__head.is-on .toeic-switch__track { background: var(--tq-ok); }
                .quiz-take-page.is-toeic .toeic-insight--bad .toeic-insight__head.is-on .toeic-switch__track { background: var(--tq-bad); }
                .quiz-take-page.is-toeic .toeic-insight__head.is-on .toeic-switch__knob { transform: translateX(14px); }
                .quiz-take-page.is-toeic .toeic-insight__body {
                    padding: 12px 14px;
                    color: var(--tq-text);
                    font-size: 15px;
                    line-height: 1.6;
                }
                .quiz-take-page.is-toeic .toeic-insight__body p { margin: 0 0 6px; }
                .quiz-take-page.is-toeic .toeic-insight__body p:last-child { margin-bottom: 0; }
                .quiz-take-page.is-toeic .toeic-insight__verdict { font-weight: 800; }
                .quiz-take-page.is-toeic .toeic-insight__option { color: var(--tq-vi); }
                .quiz-take-page.is-toeic .toeic-insight__option b { margin-right: 6px; color: var(--tq-text); }
                .quiz-take-page.is-toeic .toeic-insight__option.is-correct,
                .quiz-take-page.is-toeic .toeic-insight__option.is-correct b { color: var(--tq-ok); font-weight: 700; }
                .quiz-take-page.is-toeic .toeic-insight__evidence { color: var(--tq-vi); font-style: italic; }

                /* Thanh đáy: dải tối kín bề ngang, ô số câu xanh lá, ‹ › vuông bo góc. */
                .quiz-take-page.is-toeic .quiz-bottom-bar {
                    margin: 12px 0 0;
                    padding: 10px 24px;
                    border: 0;
                    border-top: 1px solid var(--tq-line);
                    border-radius: 0;
                    background: var(--tq-panel);
                    box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.35);
                }
                .quiz-take-page.is-toeic .qpager {
                    --qp-paper: #182845;
                    --qp-ink: #eef3fb;
                    --qp-muted: #9fb0c8;
                    --qp-line: #27395a;
                    --qp-line-strong: #3b5280;
                    --qp-hover: #1d3050;
                    --qp-accent: #4f8ef7;
                    --qp-accent-ink: #ffffff;
                    --qp-accent-soft: #1e3a8a;
                    --qp-ok: #34d399;
                    --qp-ok-soft: #0f3a33;
                    --qp-bad: #f87171;
                    --qp-bad-soft: #3b1b22;
                    --qp-flag: #fbbf24;
                    --qp-flag-soft: #4a350c;
                    --qp-focus: #93c5fd;
                    --qp-shadow: -18px 0 48px rgba(0, 0, 0, 0.6);
                }
                .quiz-take-page.is-toeic .qpager .qpager-trigger {
                    border-color: var(--tq-ok);
                    border-radius: 10px;
                    background: var(--tq-ok);
                    color: #062b22;
                    font-weight: 800;
                }
                .quiz-take-page.is-toeic .qpager .qpager-trigger:hover:not(:disabled) { filter: brightness(1.06); }
                .quiz-take-page.is-toeic .qpager .qpager-trigger__label,
                .quiz-take-page.is-toeic .qpager .qpager-trigger__meta,
                .quiz-take-page.is-toeic .qpager .qpager-trigger__icon { color: inherit; fill: currentColor; }
                .quiz-take-page.is-toeic .quiz-nav-icon,
                .quiz-take-page.is-toeic .quiz-nav-icon.is-primary {
                    border-color: var(--tq-line-strong);
                    border-radius: 10px;
                    background: #1d3050;
                    color: #bcd4ff;
                }
                .quiz-take-page.is-toeic .quiz-nav-icon:hover:not(:disabled),
                .quiz-take-page.is-toeic .quiz-nav-icon.is-primary:hover:not(:disabled) {
                    border-color: var(--tq-accent);
                    background: var(--tq-accent);
                    color: #fff;
                }

                @media (max-width: 1100px) {
                    /* Màn hẹp: hướng dẫn Part 5 nằm trên thẻ câu hỏi như mẫu điện thoại. */
                    .quiz-take-page.is-toeic .part-side {
                        display: block;
                        position: static;
                        height: auto;
                        max-height: none;
                        padding: 0 12px;
                    }
                    .quiz-take-page.is-toeic .passage-question-group { height: auto; padding-left: 12px; }
                    .quiz-take-page.is-toeic .passage-side:not(.part-side) { border-radius: 0; }
                }

                @media (max-width: 640px) {
                    .quiz-take-page.is-toeic .toeic-bar { gap: 8px; min-height: 56px; padding: 8px 12px; }
                    .quiz-take-page.is-toeic .toeic-bar__exit { padding: 8px; }
                    .quiz-take-page.is-toeic .toeic-bar__exit span { display: none; }
                    .quiz-take-page.is-toeic .toeic-bar__title { font-size: 15px; text-align: left; }
                    .quiz-take-page.is-toeic .toeic-switch { padding: 0 8px; }
                    .quiz-take-page.is-toeic .toeic-switch__text { display: none; }
                    .quiz-take-page.is-toeic .passage-question-card { padding: 14px; }
                    .quiz-take-page.is-toeic .option-btn,
                    .quiz-take-page.is-toeic .option-btn--compact { padding: 12px 14px; }
                    .quiz-take-page.is-toeic .quiz-bottom-bar { padding: 10px 12px; }
                }
            `})]})}export{xo as default,po as resolveQuizLibraryPath};
