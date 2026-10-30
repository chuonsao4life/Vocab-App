const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/IeltsHistoryDialog-C3SJRAfw.js","assets/index-VshC62E5.js","assets/index-VPbx6NSj.css","assets/ieltsDifficulty-BvB-6S0U.js","assets/ieltsDifficulty-DFzlrEhv.css","assets/IeltsReadingExperience-ICZGsdmO.js","assets/IeltsReadingExperience-CHNAtkus.css"])))=>i.map(i=>d[i]);
import{f as Me,a as Oe,u as Fe,r as o,H as ie,J as Ue,K as Be,j as e,L as De,h as Ge,M as Qe,_ as Ve,O as We}from"./index-VshC62E5.js";import{u as He,c as Ye,C as Ke}from"./useCompletions-Bbf_303C.js";import{c as Je,g as Xe,T as Ze,a as ei,b as ii,d as ye,n as we,e as ri,f as ti}from"./ieltsDifficulty-BvB-6S0U.js";function je(a=""){let r=String(a||"").trim();return r=r.replace(/^TOEIC\s+Reading\s*[–\-—:]\s*/i,""),r=r.replace(/\(([^)]*)\)/g,(t,l)=>{const h=l.split(/\s*,\s*/).map(s=>s.trim()).filter(s=>s&&!/^Part\s*5\s*[–\-]\s*7$/i.test(s)&&!/^\d+\s*câu$/i.test(s));return h.length?`(${h.join(", ")})`:""}),r.replace(/\s{2,}/g," ").trim()}const Ce="all",Ee=[["part","part"],["folder","folder"],["topic","topic"]],re=["source","variant","scope","category","status"],Le=re.reduce((a,r)=>({...a,[r]:""}),{});function ai(a=""){const r=new URLSearchParams(String(a||"")),t=Number.parseInt(r.get("page")||"",10),l={page:Number.isInteger(t)&&t>0?t:1,search:(r.get("q")||"").trim(),ieltsFilters:{...Le}};return Ee.forEach(([h,s])=>{l[h]=(r.get(s)||"").trim()||Ce}),re.forEach(h=>{l.ieltsFilters[h]=(r.get(h)||"").trim()}),l}function oi(a={}){const r=new URLSearchParams,t=Math.floor(Number(a.page)||1);t>1&&r.set("page",String(t));const l=String(a.search||"").trim();l&&r.set("q",l),Ee.forEach(([s,k])=>{const p=String(a[s]||"").trim();p&&p!==Ce&&r.set(k,p)}),re.forEach(s=>{var p;const k=String(((p=a.ieltsFilters)==null?void 0:p[s])||"").trim();k&&r.set(s,k)});const h=r.toString();return h?`?${h}`:""}const w="all",ni=10,di=12,ci=o.lazy(()=>Ve(()=>import("./IeltsHistoryDialog-C3SJRAfw.js"),__vite__mapDeps([0,1,2,3,4,5,6]))),$=["A1","A2","B1","B2","C1","C2"],D=$.slice(0,4),Te="reading-mode-levels:v1",Ne={article:{title:"Đọc báo song ngữ",searchPlaceholder:"Tìm bài báo...",searchLabel:"Tìm bài báo"},thptqg:{title:"Luyện đề thi THPT quốc gia",searchPlaceholder:"Tìm đề đọc...",searchLabel:"Tìm đề đọc"},basic:{title:"Đọc hiểu cơ bản A1–A2",searchPlaceholder:"Tìm đề đọc...",searchLabel:"Tìm đề đọc"},toeic:{title:"TOEIC Part 5–7",searchPlaceholder:"Tìm đề TOEIC...",searchLabel:"Tìm đề TOEIC"},ielts:{title:"Luyện Reading IELTS",searchPlaceholder:"Tìm đề đọc...",searchLabel:"Tìm đề đọc"}};function ze(){if(typeof window>"u")return D;try{const a=window.localStorage.getItem(Te);if(a===null)return D;const r=JSON.parse(a);return Array.isArray(r)?$.filter(t=>r.includes(t)):D}catch{return D}}function si(a){if(!(typeof window>"u"))try{window.localStorage.setItem(Te,JSON.stringify($.filter(r=>a.includes(r))))}catch{}}function li(a={}){const r=(a.passages||[]).find(t=>String((t==null?void 0:t.imageUrl)||"").trim());return r!=null&&r.imageUrl?We(r.imageUrl):""}const pi="https://pub-4c86a4ebf1fe483c8a0e4c4dc159a58d.r2.dev/writing-app/toeic-covers/v5/toeic.webp";function mi(a={}){const r=`${a.folderName||""} ${a.title||""}`;if(/\bTOEIC 2026\b/i.test(r))return"2026";if(/\bTOEIC 2025\b/i.test(r))return"2025";const t=r.match(/\bHackers\s*([23])\b/i);if(t)return`hackers-${t[1]}`;const l=r.match(/\bCollection\s*(\d+)\b/i);return l?l[1]:""}function gi(a={}){const r=Array.isArray(a.questionCategories)?a.questionCategories:[],t=new Set;for(const s of r){const k=String(s||"").match(/^toeic_p(?:art)?([567])/i);k&&t.add(k[1])}if(t.size>1)return"all";if(t.size===1)return[...t][0];const h=`${a.setName||""} ${a.title||""}`.match(/\bPart\s*([567])\b/i);return h?h[1]:""}function hi(a){const r=String(a||"").trim().toUpperCase();return $.includes(r)?r:""}function ui(a={}){var r,t;return hi(a.level)||ti({description:a.description,title:a.title,passage:(t=(r=a.passages)==null?void 0:r[0])==null?void 0:t.passage})}function fi(a={}){return String(a.topic||a.category||a.topicTag||"").trim()}function bi({label:a,children:r}){const t=o.useRef(null),[l,h]=o.useState({left:!1,right:!1}),s=Array.isArray(r)?r.length:1;o.useEffect(()=>{const p=t.current;if(!p)return;const b=()=>{const L=p.scrollWidth-p.clientWidth,M=p.scrollLeft>1,N=L-p.scrollLeft>1;h(I=>I.left===M&&I.right===N?I:{left:M,right:N})};b(),p.addEventListener("scroll",b,{passive:!0});const j=typeof ResizeObserver=="function"?new ResizeObserver(b):null;return j==null||j.observe(p),window.addEventListener("resize",b),()=>{p.removeEventListener("scroll",b),j==null||j.disconnect(),window.removeEventListener("resize",b)}},[s]);const k=p=>{const b=t.current;b&&b.scrollBy({left:p*Math.max(120,b.clientWidth*.6),behavior:"smooth"})};return e.jsxs("div",{className:`reading-mode-filter-scroller${l.left?" has-left":""}${l.right?" has-right":""}`,children:[e.jsx("div",{ref:t,className:"reading-mode-filter-options scroller",role:"group","aria-label":a,children:r}),l.left&&e.jsx("button",{type:"button",className:"reading-mode-filter-arrow left",tabIndex:-1,"aria-hidden":"true",onClick:()=>k(-1),children:e.jsx("svg",{viewBox:"0 0 20 20",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M12.5 4.5 7 10l5.5 5.5"})})}),l.right&&e.jsx("button",{type:"button",className:"reading-mode-filter-arrow right",tabIndex:-1,"aria-hidden":"true",onClick:()=>k(1),children:e.jsx("svg",{viewBox:"0 0 20 20",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"m7.5 4.5 5.5 5.5-5.5 5.5"})})})]})}function wi(){const{mode:a}=Me(),r=Oe(),t=Fe(),{isCompleted:l,setCompleted:h}=He("reading"),s=o.useMemo(()=>ai(t.search),[]),[k,p]=o.useState([]),[b,j]=o.useState([]),[L,M]=o.useState({total:0,totalAll:0,totalPages:1,sources:[],folders:[]}),[N,I]=o.useState(()=>ze()),[z,H]=o.useState(s.topic),[C,Y]=o.useState(s.folder),[S,te]=o.useState(s.search),[v,y]=o.useState(s.page),[K,ae]=o.useState(!0),[oe,ne]=o.useState(""),[n,P]=o.useState(null),[de,ce]=o.useState([]),[O,Se]=o.useState(null),[G]=o.useState(s.ieltsFilters),[se,le]=o.useState(!1),pe=o.useRef(null),g=a==="practice"?"thptqg":a,m=g==="article",f=g==="ielts",J=f?di:ni,X=Ne[g]||Ne.thptqg,Pe=X.title,Ae=m&&N.length===0,me=o.useRef(t.pathname);o.useEffect(()=>{me.current!==t.pathname&&(me.current=t.pathname,I(m?ze():D),H(w),Y(w),te(""),y(1),setIeltsFilters(Le))},[m,t.pathname,g]);const Q=o.useMemo(()=>oi({page:v,search:S,folder:C,topic:z,ieltsFilters:G}),[v,G,S,C,z]),ge=o.useRef(t.pathname);o.useEffect(()=>{if(ge.current!==t.pathname){ge.current=t.pathname;return}Q!==t.search&&r({pathname:t.pathname,search:Q},{replace:!0})},[Q,t.pathname,t.search,r]),o.useEffect(()=>{m&&si(N)},[m,N]),o.useEffect(()=>{let i=!0;const d=S.trim()?250:0,c=window.setTimeout(async()=>{var u,E,A;ae(!0),ne("");try{const T=m?await ie.getArticles({page:v,limit:J,levels:N.join(","),topic:z===w?"":z,search:S.trim()}):await ie.getPractice({...Ue(G,S.trim(),v,J,g),folder:C!==w?C:""}),x=((u=T.data)==null?void 0:u.meta)||{};i&&(p(((E=T.data)==null?void 0:E.data)||[]),j(((A=T.data)==null?void 0:A.topics)||[]),M({total:Number(x.total||0),totalAll:Number(x.totalAll||0),totalPages:Math.max(1,Number(x.totalPages||1)),sources:Array.isArray(x.sources)?x.sources:[],folders:Array.isArray(x.folders)?x.folders:[]}),Number(x.page)&&Number(x.page)!==v&&y(Number(x.page)))}catch(T){console.error("Error fetching readings:",T),i&&(p([]),j([]),M({total:0,totalAll:0,totalPages:1,sources:[],folders:[]}),ne("Không tải được danh sách luyện đọc."))}finally{i&&ae(!1)}},d);return()=>{i=!1,window.clearTimeout(c)}},[v,G,m,f,g,J,S,C,N,z]);const Ie=o.useMemo(()=>m?b:[],[b,m]),he=k,qe=L.total,q=L.totalPages,V=(i,d,c="")=>{r(Qe(i.id,d,c),{state:{from:`${t.pathname}${Q}`}})},F=o.useMemo(()=>{if(!n)return[];const i=(O==null?void 0:O.id)===n.id?Je(O):n;return Xe(i).filter(d=>d.value==="all"||Ze.includes(d.value))},[O,n]),R=F.filter(i=>i.value!=="all").length>1,Z=F.filter(i=>i.value!=="all").map(i=>i.value),ue=Z.includes("p5")?["p5"]:Z,fe=de.length?de.filter(i=>Z.includes(i)):ue,U=R?ei(fe.join(","),F):"all",B=n?Math.round(ii({timeLimit:Number(n.durationMinutes)>0?Number(n.durationMinutes):0},U)/60):0,be=F.filter(i=>i.value!=="all"&&(U==="all"||U.split(",").includes(i.value))).reduce((i,d)=>i+(d.count||0),0),Re=i=>{ce(d=>{const c=d.length?d:ue;return c.includes(i)?c.length>1?c.filter(u=>u!==i):c:[...c,i]})};o.useEffect(()=>{if(!n||!R)return;let i=!0;return ie.getQuiz(n.id).then(d=>{var c;i&&((c=d.data)==null?void 0:c.id)===n.id&&Se(d.data)}).catch(()=>{}),()=>{i=!1}},[R,n]);const W=o.useMemo(()=>n?Be(n):[],[n]),xe=()=>f?ve(n,W[0]):V(n,"instant",U),ke=()=>f?ve(n,W[1]):V(n,"full",U);o.useEffect(()=>{if(!n)return;const i=c=>{c.key==="Escape"&&P(null)},d=c=>{var u,E;(E=(u=c.target).closest)!=null&&E.call(u,".reading-mode-item-wrap.is-picking, .reading-mode-pick-modal")||P(null)};return document.addEventListener("keydown",i),document.addEventListener("pointerdown",d),()=>{document.removeEventListener("keydown",i),document.removeEventListener("pointerdown",d)}},[n]);const ve=(i,d)=>{P(null),V(i,d.mode)};if(o.useEffect(()=>{K||v>q&&y(q)},[v,K,q]),K)return e.jsx(De,{label:"Đang tải luyện đọc..."});const _=g==="toeic",_e=m||f||_,ee=e.jsx("div",{className:`reading-mode-search-panel ${_e?"inline":""}`.trim(),children:e.jsx("input",{type:"search","aria-label":X.searchLabel,value:S,onChange:i=>{te(i.target.value),y(1)},placeholder:X.searchPlaceholder})});return e.jsxs("div",{className:`page reading-mode-page reading-mode-page--${g}`,children:[oe?e.jsx("div",{className:"reading-mode-error",children:oe}):null,e.jsxs("header",{className:"reading-mode-topbar",children:[e.jsx(Ge,{to:"/quizzes",className:"back-btn",children:"← Luyện đọc"}),e.jsx("h1",{children:Pe}),f?e.jsxs("button",{ref:pe,type:"button",className:"reading-mode-history-btn","aria-haspopup":"dialog","aria-expanded":se,onClick:()=>le(!0),children:[e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M3 12a9 9 0 1 0 3-6.7"}),e.jsx("path",{d:"M3 4v5h5"}),e.jsx("path",{d:"M12 7v5l3 2"})]}),"Lịch sử"]}):null]}),f&&se&&e.jsx(o.Suspense,{fallback:null,children:e.jsx(ci,{onClose:()=>le(!1),returnFocusRef:pe})}),!m&&!f&&!_&&ee,!m&&(_||f||L.folders.length>1)&&e.jsx("div",{className:"reading-mode-meta-filters reading-mode-filter-panel reading-mode-folder-filter","aria-label":"Lọc nhóm đề",children:e.jsxs("div",{className:`reading-mode-filter-row${_||f?" reading-mode-filter-row--toeic":""}`,children:[_||f?ee:e.jsx("span",{className:"reading-mode-filter-label",children:"Nhóm đề"}),L.folders.length>1&&e.jsxs(bi,{label:"Nhóm đề",children:[e.jsxs("button",{type:"button",className:`reading-mode-filter-chip ${C===w?"active":""}`,"aria-pressed":C===w,onClick:()=>{Y(w),y(1)},children:["Tất cả (",L.totalAll,")"]}),L.folders.map(i=>e.jsxs("button",{type:"button",className:`reading-mode-filter-chip ${C===i.id?"active":""}`,"aria-pressed":C===i.id,onClick:()=>{Y(i.id),y(1)},children:[i.name," (",i.count,")"]},i.id))]})]})}),m&&e.jsxs("div",{className:"reading-mode-meta-filters reading-mode-filter-panel","aria-label":"Lọc bài báo",children:[e.jsxs("div",{className:"reading-mode-filter-row",children:[e.jsx("span",{className:"reading-mode-filter-label",children:"Chủ đề"}),e.jsxs("div",{className:"reading-mode-filter-options",role:"group","aria-label":"Chủ đề bài báo",children:[e.jsx("button",{type:"button",className:`reading-mode-filter-chip ${z===w?"active":""}`,"aria-pressed":z===w,onClick:()=>{H(w),y(1)},children:"Tất cả"}),Ie.map(i=>e.jsx("button",{type:"button",className:`reading-mode-filter-chip ${z===i?"active":""}`,"aria-pressed":z===i,onClick:()=>{H(i),y(1)},children:i},i))]})]}),e.jsxs("div",{className:"reading-mode-filter-row",children:[e.jsx("span",{className:"reading-mode-filter-label",children:"Trình độ"}),e.jsx("div",{className:"reading-mode-filter-options",role:"group","aria-label":"Trình độ bài báo",children:$.map(i=>{const d=N.includes(i);return e.jsx("button",{type:"button",className:`reading-mode-filter-chip ${d?"active":""}`,"aria-pressed":d,onClick:()=>{I(c=>c.includes(i)?c.filter(u=>u!==i):$.filter(u=>c.includes(u)||u===i)),y(1)},children:i},i)})}),ee]})]}),he.length>0?e.jsx("div",{className:"reading-mode-groups",children:e.jsx("section",{className:"reading-mode-group",children:e.jsx("div",{className:`reading-mode-cards ${m?"article":"practice"}`,children:he.map(i=>{const d=g==="toeic"?gi(i):"",c=g==="toeic"?mi(i):"",u=m?li(i):g==="toeic"?pi:"",E=g==="toeic"||g==="ielts",A=E?"":ui(i),T=fi(i),x=Number(i.questionCount||0);return e.jsxs("div",{className:`reading-mode-item-wrap cstamp-host ${Ye(l(i.id))}${(n==null?void 0:n.id)===i.id?" is-picking":""}`,children:[e.jsx(Ke,{contentType:"reading",contentId:i.id,completed:l(i.id),onChange:$e=>h(i.id,$e)}),e.jsxs("button",{type:"button",className:`reading-mode-item ${m?"article":"practice"}${d?` toeic-part-${d}`:""}${c?` toeic-collection-${c}`:""}`,onClick:()=>{g==="ielts"||g==="toeic"?(ce([]),P(i)):V(i,"instant")},children:[!m&&!u&&g!=="ielts"?e.jsx("span",{className:"reading-mode-item-cover-label",children:i.folderName||"Đề đọc hiểu"}):null,g==="ielts"?e.jsxs("span",{className:"reading-mode-item-media ielts-cover",children:[e.jsx("span",{className:`ielts-difficulty ielts-cover__difficulty ielts-difficulty--${ye(i).value}`,children:ye(i).label}),e.jsx("span",{className:"ielts-cover__word","aria-hidden":"true",children:"IELTS"}),e.jsx("span",{className:"ielts-cover__sub","aria-hidden":"true",children:i.examVariant||"Academic"})]}):null,u?e.jsxs("span",{className:"reading-mode-item-media",children:[e.jsx("img",{src:u,alt:i.title,className:"reading-mode-item-image",loading:"lazy"}),A&&m?e.jsx("span",{className:"reading-mode-item-level",children:A}):null]}):null,A&&(!u||!m)?e.jsx("span",{className:"reading-mode-item-level",children:A}):null,e.jsx("span",{className:"reading-mode-item-title",children:g==="toeic"?je(i.title):we(i.title)}),!m&&!E&&x>0?e.jsxs("span",{className:"reading-mode-item-count",children:[x," câu hỏi"]}):null,T&&!E?e.jsx("span",{className:"reading-mode-item-topic",children:T}):null]}),(n==null?void 0:n.id)===i.id&&!R?e.jsxs("div",{className:"reading-mode-pick-card",role:"group","aria-label":"Chọn cách làm bài",children:[e.jsx("button",{type:"button",className:"reading-mode-pick-close","aria-label":"Đóng",onClick:()=>P(null),children:"×"}),e.jsxs("button",{type:"button",className:"reading-mode-pick-option practice",onClick:xe,autoFocus:!0,children:[e.jsx("span",{className:"reading-mode-pick-icon","aria-hidden":"true",children:"📖"}),e.jsxs("span",{className:"reading-mode-pick-text",children:[e.jsx("strong",{children:f?W[0].label:"Luyện tập"}),e.jsx("span",{children:"Chấm ngay từng câu"})]})]}),e.jsxs("button",{type:"button",className:"reading-mode-pick-option exam",onClick:ke,children:[e.jsx("span",{className:"reading-mode-pick-icon","aria-hidden":"true",children:"⏱"}),e.jsxs("span",{className:"reading-mode-pick-text",children:[e.jsx("strong",{children:"Thi thử"}),e.jsxs("span",{children:[f?Number(n.durationMinutes||60):B," phút · nộp mới chấm"]})]})]})]}):null]},i.id)})})})}):e.jsx("div",{className:"empty-state",children:Ae?"Hãy chọn ít nhất một trình độ để xem danh sách bài báo.":"Chưa có bài trong phần này."}),n&&R&&e.jsx("div",{className:"reading-mode-pick-backdrop",role:"presentation",onClick:i=>{i.target===i.currentTarget&&P(null)},children:e.jsxs("div",{className:"reading-mode-pick-modal",role:"dialog","aria-modal":"true","aria-label":"Chọn cách làm bài",children:[e.jsx("button",{type:"button",className:"reading-mode-pick-close","aria-label":"Đóng",onClick:()=>P(null),children:"×"}),e.jsx("h2",{children:_?je(n.title):we(n.title)}),R&&e.jsxs("div",{className:"reading-mode-pick-parts",role:"group","aria-label":"Chọn phần thi",children:[e.jsx("div",{className:"reading-mode-pick-part-chips",children:F.filter(i=>i.value!=="all").map(i=>{const d=fe.includes(i.value);return e.jsxs("button",{type:"button",className:`reading-mode-filter-chip ${d?"active":""}`,"aria-pressed":d,onClick:()=>Re(i.value),children:[ri[i.value],i.count?` (${i.count} câu)`:""]},i.value)})}),e.jsx("p",{className:"reading-mode-pick-parts-summary",children:[be>0?`${be} câu`:"",B>0?`thi thử ${B} phút`:""].filter(Boolean).join(" · ")})]}),e.jsxs("div",{className:"reading-mode-pick-options",children:[e.jsxs("button",{type:"button",className:"reading-mode-pick-option practice",onClick:xe,children:[e.jsx("span",{className:"reading-mode-pick-icon","aria-hidden":"true",children:"📖"}),e.jsxs("span",{className:"reading-mode-pick-text",children:[e.jsx("strong",{children:f?W[0].label:"Luyện tập"}),e.jsx("span",{children:"Chấm ngay từng câu, lưu bài làm dở"})]})]}),e.jsxs("button",{type:"button",className:"reading-mode-pick-option exam",onClick:ke,children:[e.jsx("span",{className:"reading-mode-pick-icon","aria-hidden":"true",children:"⏱"}),e.jsxs("span",{className:"reading-mode-pick-text",children:[e.jsx("strong",{children:"Thi thử"}),e.jsxs("span",{children:[B>0?`${B} phút · `:"","nộp xong mới chấm"]})]})]})]})]})}),qe>0&&e.jsx("nav",{className:"reading-mode-pagination","aria-label":"Phân trang luyện đọc",children:e.jsxs("div",{children:[e.jsx("button",{type:"button",disabled:v===1,onClick:()=>y(i=>Math.max(1,i-1)),children:"Trước"}),e.jsxs("strong",{children:["Trang ",v,"/",q]}),e.jsx("button",{type:"button",disabled:v===q,onClick:()=>y(i=>Math.min(q,i+1)),children:"Sau"})]})}),e.jsx("style",{children:`
                .reading-mode-page {
                    max-width: 1420px;
                }

                .reading-mode-error {
                    margin-bottom: 16px;
                    padding: 12px 14px;
                    border-radius: 14px;
                    border: 1px solid rgba(248, 113, 113, 0.35);
                    background: rgba(239, 68, 68, 0.12);
                    color: #dc2626;
                    font-weight: 700;
                }

                .reading-mode-topbar {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 14px;
                    margin: 0 0 18px;
                }

                .reading-mode-topbar h1 {
                    min-width: 0;
                }

                .reading-mode-topbar h1 {
                    margin: 0;
                    font-size: 30px;
                    line-height: 1.1;
                    color: #0f172a;
                    letter-spacing: -0.02em;
                }

                .reading-mode-search-panel {
                    margin: 0 0 20px;
                }

                /* TOEIC: tiêu đề nằm giữa trang, nút quay lại giữ mép trái (lưới 3 cột đối xứng). */
                .reading-mode-page--toeic .reading-mode-topbar {
                    display: grid;
                    grid-template-columns: 1fr auto 1fr;
                }

                .reading-mode-page--toeic .reading-mode-topbar h1 {
                    grid-column: 2;
                    text-align: center;
                }

                /* Ô lưới 1fr sẽ kéo nút quay lại giãn hết cột nếu không neo về trái. */
                .reading-mode-page--toeic .reading-mode-topbar .back-btn {
                    justify-self: start;
                }

                /* TOEIC: ô tìm đứng đầu hàng chip nhóm đề, chip nối tiếp bên phải. */
                .reading-mode-filter-row--toeic .reading-mode-search-panel.inline {
                    flex: 0 0 clamp(200px, 22vw, 280px);
                    margin: 0;
                }

                .reading-mode-search-panel input {
                    width: 100%;
                    height: 46px;
                    border: 1px solid #e2e8f0;
                    border-radius: 14px;
                    background: #fff;
                    color: #0f172a;
                    padding: 0 16px;
                    font: inherit;
                    font-size: 14px;
                    font-weight: 600;
                    outline: none;
                    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
                }

                .reading-mode-search-panel input:focus {
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
                }

                /* Variant that shares a row with the level filter chips. */
                .reading-mode-search-panel.inline {
                    flex: 0 1 clamp(200px, 24vw, 320px);
                    min-width: 0;
                    margin: 0 0 4px auto;
                }

                .reading-mode-search-panel.inline input {
                    height: 38px;
                    border-radius: 999px;
                    padding: 0 14px;
                    font-size: 13px;
                    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04);
                }

                .reading-mode-pick-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 120;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 16px;
                    background: rgba(15, 23, 42, 0.45);
                }

                .reading-mode-pick-modal {
                    position: relative;
                    width: min(520px, 100%);
                    padding: 26px 24px 22px;
                    border-radius: 20px;
                    background: #fff;
                    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.25);
                }

                .reading-mode-pick-modal h2 {
                    margin: 0 24px 6px 0;
                    font-size: 20px;
                    line-height: 1.3;
                    color: #0f172a;
                }

                .reading-mode-pick-hint {
                    margin: 0 0 16px;
                    color: #64748b;
                    font-size: 14px;
                    font-weight: 600;
                }

                .reading-mode-pick-close {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    width: 32px;
                    height: 32px;
                    border: 0;
                    border-radius: 10px;
                    background: #f1f5f9;
                    color: #475569;
                    font-size: 20px;
                    line-height: 1;
                    cursor: pointer;
                }

                .reading-mode-pick-options {
                    display: grid;
                    gap: 12px;
                }

                .reading-mode-pick-parts {
                    margin: 0 0 14px;
                    padding: 12px 14px;
                    border: 1px solid #e2e8f0;
                    border-radius: 14px;
                    background: #f8fafc;
                }

                .reading-mode-pick-parts .reading-mode-pick-hint {
                    margin: 0 0 8px;
                }

                .reading-mode-pick-part-chips {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .reading-mode-pick-parts-summary {
                    margin: 10px 0 0;
                    color: #0f172a;
                    font-size: 13px;
                    font-weight: 600;
                }

                body.dark-mode .reading-mode-pick-parts {
                    border-color: #334155;
                    background: #0f172a;
                }

                body.dark-mode .reading-mode-pick-parts-summary {
                    color: #e2e8f0;
                }

                .reading-mode-pick-option {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 14px;
                    border: 1px solid #e2e8f0;
                    border-radius: 14px;
                    background: #fff;
                    text-align: left;
                    cursor: pointer;
                    transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.15s ease;
                }

                .reading-mode-pick-icon {
                    flex: none;
                    display: inline-grid;
                    place-items: center;
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    background: #f1f5f9;
                    font-size: 20px;
                }
                .reading-mode-pick-option.practice .reading-mode-pick-icon { background: #dcfce7; }
                .reading-mode-pick-option.exam .reading-mode-pick-icon { background: #dbeafe; }

                .reading-mode-pick-text {
                    display: grid;
                    gap: 2px;
                    min-width: 0;
                }

                .reading-mode-pick-option strong {
                    color: #0f172a;
                    font-size: 16px;
                }

                .reading-mode-pick-option span span {
                    color: #64748b;
                    font-size: 13px;
                    line-height: 1.4;
                }

                /* Bảng chọn trên thẻ: tấm kính tối phủ đúng thẻ vừa bấm, hai nút xếp dọc. */
                .reading-mode-pick-card {
                    position: absolute;
                    inset: 0;
                    z-index: 6;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 10px;
                    padding: 14px;
                    border-radius: 18px;
                    background: rgba(15, 23, 42, 0.9);
                    backdrop-filter: blur(6px);
                    animation: readingPickCardIn 0.16s ease-out;
                }
                .reading-mode-pick-card .reading-mode-pick-close {
                    top: 8px;
                    right: 8px;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.14);
                    color: #fff;
                    font-size: 18px;
                }
                .reading-mode-pick-card .reading-mode-pick-option {
                    padding: 10px 12px;
                    border-color: rgba(255, 255, 255, 0.14);
                    background: rgba(255, 255, 255, 0.08);
                }
                .reading-mode-pick-card .reading-mode-pick-option strong { color: #fff; font-size: 15px; }
                .reading-mode-pick-card .reading-mode-pick-option span span { color: #cbd5e1; font-size: 12px; }
                .reading-mode-pick-card .reading-mode-pick-icon { width: 36px; height: 36px; font-size: 18px; }
                .reading-mode-pick-card .reading-mode-pick-option.practice .reading-mode-pick-icon { background: rgba(34, 197, 94, 0.28); }
                .reading-mode-pick-card .reading-mode-pick-option.exam .reading-mode-pick-icon { background: rgba(59, 130, 246, 0.3); }
                .reading-mode-pick-card .reading-mode-pick-option.practice:hover,
                .reading-mode-pick-card .reading-mode-pick-option.practice:focus-visible { background: rgba(34, 197, 94, 0.22); border-color: #4ade80; transform: translateY(-1px); }
                .reading-mode-pick-card .reading-mode-pick-option.exam:hover,
                .reading-mode-pick-card .reading-mode-pick-option.exam:focus-visible { background: rgba(59, 130, 246, 0.24); border-color: #60a5fa; transform: translateY(-1px); }
                .reading-mode-pick-card .reading-mode-pick-option:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
                @keyframes readingPickCardIn {
                    from { opacity: 0; transform: scale(0.97); }
                    to { opacity: 1; transform: scale(1); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .reading-mode-pick-card { animation: none; }
                }

                .reading-mode-pick-option.practice:hover {
                    border-color: #86efac;
                    background: #f0fdf4;
                }

                .reading-mode-pick-option.exam:hover {
                    border-color: #93c5fd;
                    background: #eff6ff;
                }

                .reading-mode-meta-filters {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    width: 100%;
                    margin: 0 0 24px;
                }

                .reading-mode-filter-row {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    min-width: 0;
                }

                /* Màn rộng: chip xuống dòng. Cuộn ngang ở đây từng lộ thanh cuộn xám to trên máy
                   luôn hiện scrollbar (chuột thường, Windows) khi TOEIC có 6 nhóm đề. */
                .reading-mode-filter-options {
                    display: flex;
                    flex: 1 1 auto;
                    flex-wrap: wrap;
                    gap: 8px;
                    min-width: 0;
                    padding: 3px 2px 7px;
                }

                /* Nhóm đề: một hàng cuộn ngang, ẩn thanh cuộn; mũi tên tròn hai mép thay cho scrollbar. */
                .reading-mode-filter-scroller {
                    position: relative;
                    flex: 1 1 auto;
                    min-width: 0;
                }

                .reading-mode-filter-options.scroller {
                    flex-wrap: nowrap;
                    overflow-x: auto;
                    overscroll-behavior-inline: contain;
                    /* Không snap: snap kéo chip đầu sát mép (scrollLeft=2 → mũi tên trái hiện ngay lúc mở)
                       và giật lại sau khi bấm mũi tên cuộn một đoạn. */
                    scroll-snap-type: none;
                    scrollbar-width: none;
                }

                .reading-mode-filter-options.scroller::-webkit-scrollbar {
                    display: none;
                }

                .reading-mode-filter-scroller::before,
                .reading-mode-filter-scroller::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    width: 56px;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.18s ease;
                    z-index: 1;
                }

                .reading-mode-filter-scroller::before {
                    left: 0;
                    background: linear-gradient(to right, var(--bg, #fff) 30%, transparent);
                }

                .reading-mode-filter-scroller::after {
                    right: 0;
                    background: linear-gradient(to left, var(--bg, #fff) 30%, transparent);
                }

                .reading-mode-filter-scroller.has-left::before,
                .reading-mode-filter-scroller.has-right::after {
                    opacity: 1;
                }

                .reading-mode-filter-arrow {
                    position: absolute;
                    top: calc(50% - 2px);
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 30px;
                    height: 30px;
                    padding: 0;
                    border: 1px solid #e2e8f0;
                    border-radius: 50%;
                    background: #fff;
                    color: #0f172a;
                    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.14);
                    cursor: pointer;
                    transform: translateY(-50%);
                    transition: background-color 0.18s ease, border-color 0.18s ease;
                }

                .reading-mode-filter-arrow.left {
                    left: -4px;
                }

                .reading-mode-filter-arrow.right {
                    right: -4px;
                }

                .reading-mode-filter-arrow:hover {
                    border-color: #86efac;
                    background: #f0fdf4;
                }

                .reading-mode-filter-label {
                    flex: 0 0 62px;
                    color: #475569;
                    font-size: 12px;
                    font-weight: 800;
                }

                .reading-mode-filter-chip {
                    flex: 0 0 auto;
                    border: 1px solid #e2e8f0;
                    border-radius: 999px;
                    background: #fff;
                    color: #334155;
                    padding: 8px 13px;
                    font: inherit;
                    font-size: 12px;
                    font-weight: 800;
                    cursor: pointer;
                    scroll-snap-align: start;
                    transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
                }

                .reading-mode-filter-chip:hover {
                    border-color: #86efac;
                    background: #f0fdf4;
                }

                .reading-mode-filter-chip:focus-visible {
                    outline: 3px solid rgba(34, 197, 94, 0.24);
                    outline-offset: 2px;
                }

                .reading-mode-filter-chip.active {
                    border-color: #16a34a;
                    background: #16a34a;
                    color: #fff;
                }

                .reading-mode-result-count {
                    flex: 0 0 auto;
                    color: #64748b;
                    font-size: 13px;
                    font-weight: 800;
                    white-space: nowrap;
                }

                .reading-mode-groups {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                }

                /* Widget trợ lý (.cw-fab) đứng cố định ở góc phải dưới: bottom 24px,
                   cao 66px, z-index 10000. Cuộn hết trang thì nó đè đúng lên nút "Sau"
                   — bấm hai lần đều mở trợ lý chứ không sang trang. Chừa sẵn khoảng
                   trống dưới thanh phân trang để hai thứ không bao giờ chồng nhau. */
                .reading-mode-pagination {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 14px;
                    margin-top: 24px;
                    margin-bottom: var(--chat-fab-safe-area, 104px);
                    padding: 14px 16px;
                    border: 1px solid #e2e8f0;
                    border-radius: 16px;
                    background: #fff;
                    color: #64748b;
                    font-size: 13px;
                    font-weight: 700;
                }

                .reading-mode-pagination > div {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .reading-mode-pagination strong {
                    color: #0f172a;
                    white-space: nowrap;
                }

                .reading-mode-pagination button {
                    min-height: 34px;
                    border: 1px solid #e2e8f0;
                    border-radius: 10px;
                    background: #f8fafc;
                    color: #334155;
                    padding: 0 12px;
                    font: inherit;
                    font-size: 13px;
                    font-weight: 800;
                    cursor: pointer;
                }

                .reading-mode-pagination button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .reading-mode-cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                    gap: 14px;
                }

                /* 15/10/2026: 4 cột thay vì 5 để thẻ bài báo rộng hơn, ảnh 16:9 nhìn rõ. */
                .reading-mode-cards.article {
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    gap: 18px;
                }

                .reading-mode-cards.practice {
                    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
                    gap: 18px;
                }

                .reading-mode-item-wrap {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .reading-mode-item {
                    position: relative;
                    width: 100%;
                    border: 1px solid #e2e8f0;
                    border-radius: 18px;
                    background: #fff;
                    color: #0f172a;
                    text-align: left;
                    overflow: hidden;
                    cursor: pointer;
                    box-shadow: none;
                    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease, border-color 0.28s ease, background-color 0.28s ease;
                }

                .reading-mode-item:hover {
                    transform: translateY(-4px);
                    border-color: #93c5fd;
                    box-shadow: 0 14px 30px rgba(15, 23, 42, 0.12);
                }

                .reading-mode-item:focus-visible {
                    outline: 3px solid color-mix(in srgb, #2563eb 72%, #fff);
                    outline-offset: 3px;
                }

                .reading-mode-page--thptqg .reading-mode-item.practice:focus-visible {
                    outline-color: color-mix(in srgb, #16704d 72%, #fff);
                }

                /* Thẻ cao đúng bằng nội dung: ảnh + tên (tối đa 3 dòng) + chủ đề. Không
                   ép min-height nữa — tên 1–2 dòng để lại một khoảng trống ở đáy thẻ. */
                .reading-mode-item.article {
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    min-height: 0;
                }

                .reading-mode-item.article .reading-mode-item-topic {
                    margin: 0 16px 16px;
                }

                /* Bài chưa có ảnh: nhãn trình độ không có ảnh để neo, đứng trong dòng chảy
                   trên tên bài thay vì đè lên chữ. */
                .reading-mode-item.article > .reading-mode-item-level {
                    position: static;
                    align-self: flex-start;
                    margin: 14px 16px 0;
                }

                .reading-mode-item.practice {
                    --quiz-cover: #16704d;
                    --quiz-card-surface: #f2f8f3;
                    --quiz-ink: #173d2d;
                    position: relative;
                    isolation: isolate;
                    aspect-ratio: 1 / 1.08;
                    min-height: 248px;
                    padding: 18px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: flex-start;
                    gap: 9px;
                    border: 2px solid color-mix(in srgb, var(--quiz-cover) 20%, #dce9df);
                    border-bottom-width: 5px;
                    border-bottom-color: color-mix(in srgb, var(--quiz-cover) 64%, #173d2d);
                    border-radius: 16px;
                    background: var(--quiz-card-surface);
                    color: var(--quiz-ink);
                    overflow: hidden;
                }


                /* TOEIC: logo có nền TRONG SUỐT nằm thẳng trên nền thẻ (tint theo Part),
                   nên mảng ảnh và mảng chữ là một khối liền, không chia hai phần. */
                .reading-mode-page--toeic .reading-mode-cards.practice {
                    /* Mọi hàng cao bằng nhau, không phụ thuộc tiêu đề dài ngắn. */
                    grid-auto-rows: 1fr;
                }

                .reading-mode-page--toeic .reading-mode-item-wrap {
                    height: 100%;
                }

                .reading-mode-page--toeic .reading-mode-item.practice {
                    /* Khớp nền bìa v5 (xanh nước biển sáng) để mép ảnh liền với thẻ. */
                    --toeic-tint: #0ea5e9;
                    --toeic-edge: #bae6fd;
                    --quiz-cover: #334a73;
                    /* Nửa dưới (chữ) nền trắng; tint chỉ nằm ở mảng bìa phía trên. */
                    --quiz-card-surface: #ffffff;
                    --quiz-ink: #1e293b;
                    /* Giãn đầy ô grid → các thẻ bằng nhau. */
                    flex: 1;
                    aspect-ratio: auto;
                    /* Thẻ chỉ còn bìa + tên hai dòng (26/09/2026) nên hạ sàn từ 250px, đỡ trống đáy trên điện thoại. */
                    min-height: 210px;
                    padding: 16px;
                    gap: 8px;
                    border-color: var(--toeic-edge);
                    border-bottom-width: 2px;
                    border-bottom-color: var(--toeic-edge);
                }

                .reading-mode-page--toeic .reading-mode-item.practice::before,
                .reading-mode-page--toeic .reading-mode-item.practice::after {
                    display: none;
                }

                .reading-mode-page--toeic .reading-mode-item-media {
                    margin: -16px -16px 6px;
                    width: calc(100% + 32px);
                    background: var(--toeic-tint);
                }

                .reading-mode-page--toeic .reading-mode-item-image {
                    aspect-ratio: 16 / 9;
                    /* Trong suốt để lộ nền thẻ — đây là thứ làm ảnh liền với phần chữ. */
                    background: transparent;
                }

                .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-title {
                    margin-top: 2px;
                    /* Tên đã rút gọn (26/09/2026) nên chừa 2 dòng là đủ để các thẻ bằng nhau. */
                    min-height: calc(1.18em * 2);
                }

                /* Nền tối: giữ thẻ TOEIC sáng vì logo là chữ đậm trên nền nhạt. */
                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice {
                    --quiz-card-surface: #ffffff;
                    --quiz-ink: #1e293b;
                    background: #ffffff;
                    border-color: var(--toeic-edge);
                    border-bottom-color: var(--toeic-edge);
                }

                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice,
                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-title,
                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-level,
                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-count,
                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-topic {
                    color: #1e293b;
                }

                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-level,
                body.dark-mode .reading-mode-page--toeic .reading-mode-item.practice .reading-mode-item-count {
                    background: color-mix(in srgb, var(--quiz-cover) 10%, transparent);
                    border-color: color-mix(in srgb, var(--quiz-cover) 24%, transparent);
                }

                .reading-mode-item.practice::before {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    inset: 0 0 auto;
                    height: 52%;
                    background: var(--quiz-cover);
                    clip-path: polygon(0 0, 100% 0, 100% 72%, 76% 100%, 0 78%);
                    opacity: 0.11;
                }

                .reading-mode-item.practice::after {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    top: 24px;
                    right: 18px;
                    width: 62px;
                    height: 62px;
                    border: 2px solid var(--quiz-cover);
                    border-radius: 50%;
                    opacity: 0.28;
                }

                .reading-mode-item.practice > * {
                    position: relative;
                    z-index: 1;
                }

                .reading-mode-item-cover-label {
                    display: inline-flex;
                    align-items: center;
                    max-width: calc(100% - 72px);
                    min-height: 26px;
                    padding: 5px 9px;
                    border-radius: 8px;
                    background: var(--quiz-cover);
                    color: #ffffff;
                    font-size: 10px;
                    line-height: 1.1;
                    font-weight: 900;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                }

                .reading-mode-item.practice .reading-mode-item-level {
                    display: flex;
                    align-items: center;
                    min-width: 38px;
                    padding: 5px 9px;
                    border: 1px solid color-mix(in srgb, var(--quiz-cover) 28%, transparent);
                    border-radius: 999px;
                    background: color-mix(in srgb, var(--quiz-cover) 10%, transparent);
                    color: var(--quiz-ink);
                    box-shadow: none;
                    font-size: 11px;
                    letter-spacing: 0.08em;
                }

                /* Positioning context for the level badge. Without it the badge
                   anchors to the whole card, so "bottom of the image" would drift
                   with the title length. */
                .reading-mode-item-media {
                    position: relative;
                    display: block;
                    width: 100%;
                    overflow: hidden;
                }

                .reading-mode-item-media .reading-mode-item-level {
                    top: auto;
                    bottom: 10px;
                    left: 10px;
                }

                .reading-mode-item-image {
                    display: block;
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    object-fit: cover;
                    background: #f8fafc;
                    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
                }

                /* Trỏ vào thẻ: ảnh phóng nhẹ trong khung, thẻ nhấc lên. */
                .reading-mode-item.article:hover .reading-mode-item-image {
                    transform: scale(1.06);
                }

                .reading-mode-item-title {
                    display: block;
                    padding: 16px 18px 18px;
                    font-size: 14px;
                    line-height: 1.5;
                    font-weight: 500;
                    letter-spacing: 0;
                }

                .reading-mode-item.practice .reading-mode-item-title {
                    display: -webkit-box;
                    width: 100%;
                    margin-top: auto;
                    padding: 0;
                    overflow: hidden;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 3;
                    color: var(--quiz-ink);
                    font-size: 19px;
                    line-height: 1.18;
                    font-weight: 850;
                    letter-spacing: -0.02em;
                }

                .reading-mode-item.practice .reading-mode-item-count {
                    background: color-mix(in srgb, var(--quiz-cover) 9%, transparent);
                    border-color: color-mix(in srgb, var(--quiz-cover) 22%, transparent);
                    color: var(--quiz-ink);
                }

                .reading-mode-item.practice .reading-mode-item-topic {
                    max-width: 100%;
                    margin: 0;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    background: transparent;
                    color: color-mix(in srgb, var(--quiz-ink) 76%, transparent);
                    font-size: 11px;
                    font-weight: 700;
                }

                .reading-mode-item.article .reading-mode-item-title {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    padding: 14px 16px 10px;
                    font-size: 15px;
                    font-weight: 600;
                }

                .reading-mode-item-count {
                    display: inline-flex;
                    align-items: center;
                    flex: 0 0 auto;
                    padding: 4px 10px;
                    border-radius: 999px;
                    background: #eff6ff;
                    border: 1px solid #bfdbfe;
                    color: #1d4ed8;
                    font-size: 12px;
                    font-weight: 800;
                    white-space: nowrap;
                }

                .reading-mode-item-topic {
                    display: inline-flex;
                    width: fit-content;
                    max-width: 100%;
                    margin: 0;
                    padding: 4px 9px;
                    border-radius: 999px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    background: #f1f5f9;
                    color: #475569;
                    font-size: 12px;
                    font-weight: 800;
                }

                .reading-mode-item.practice .reading-mode-item-topic {
                    background: transparent;
                    color: color-mix(in srgb, var(--quiz-ink) 76%, transparent);
                    font-size: 11px;
                    font-weight: 700;
                }

                .reading-mode-item-level {
                    position: absolute;
                    top: 12px;
                    /* Anchored left: the top-right corner belongs to the
                       completion seal (.cstamp), which would cover the level. */
                    left: 12px;
                    z-index: 1;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 42px;
                    padding: 5px 10px;
                    border-radius: 999px;
                    background: rgba(15, 23, 42, 0.78);
                    color: #fff;
                    font-size: 12px;
                    line-height: 1;
                    font-weight: 700;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.2);
                }

                .reading-mode-item.practice .reading-mode-item-level {
                    position: static;
                    background: color-mix(in srgb, var(--quiz-cover) 10%, transparent);
                    color: var(--quiz-ink);
                    box-shadow: none;
                }

                body.dark-mode .reading-mode-topbar h1,
                body.dark-mode .reading-mode-item {
                    color: #f8fafc;
                }

                body.dark-mode .reading-mode-pagination {
                    background: #111b2a;
                    border-color: rgba(148, 163, 184, 0.14);
                    box-shadow: 0 18px 40px rgba(2, 8, 23, 0.28);
                }

                body.dark-mode .reading-mode-search-panel input,
                body.dark-mode .reading-mode-pagination button {
                    background: #182536;
                    border-color: rgba(148, 163, 184, 0.18);
                    color: #f8fafc;
                }

                body.dark-mode .reading-mode-pick-modal {
                    background: #111b2a;
                }

                body.dark-mode .reading-mode-pick-modal h2,
                body.dark-mode .reading-mode-pick-option strong {
                    color: #f8fafc;
                }

                body.dark-mode .reading-mode-pick-close {
                    background: #182536;
                    color: #cbd5e1;
                }

                body.dark-mode .reading-mode-pick-option {
                    background: #182536;
                    border-color: rgba(148, 163, 184, 0.18);
                }

                body.dark-mode .reading-mode-pick-option.practice:hover {
                    background: rgba(22, 163, 74, 0.14);
                    border-color: rgba(134, 239, 172, 0.35);
                }

                body.dark-mode .reading-mode-pick-option.exam:hover {
                    background: rgba(37, 99, 235, 0.16);
                    border-color: rgba(147, 197, 253, 0.35);
                }

                body.dark-mode .reading-mode-pagination strong {
                    color: #f8fafc;
                }

                body.dark-mode .reading-mode-filter-label {
                    color: #cbd5e1;
                }

                body.dark-mode .reading-mode-filter-chip {
                    background: #111b2a;
                    border-color: rgba(148, 163, 184, 0.18);
                    color: #cbd5e1;
                }

                body.dark-mode .reading-mode-filter-chip.active {
                    background: #16a34a;
                    border-color: #16a34a;
                    color: #fff;
                }

                body.dark-mode .reading-mode-filter-arrow {
                    background: #1e293b;
                    border-color: rgba(148, 163, 184, 0.28);
                    color: #f8fafc;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
                }

                body.dark-mode .reading-mode-filter-arrow:hover {
                    background: #243449;
                    border-color: rgba(134, 239, 172, 0.5);
                }

                body.dark-mode .reading-mode-result-count {
                    color: #cbd5e1;
                }

                body.dark-mode .reading-mode-item-topic {
                    background: #182536;
                    color: #cbd5e1;
                }

                body.dark-mode .reading-mode-item-count {
                    background: rgba(37, 99, 235, 0.14);
                    border-color: rgba(147, 197, 253, 0.3);
                    color: #93c5fd;
                }

                body.dark-mode .reading-mode-item.practice .reading-mode-item-level {
                    background: #182536;
                    color: #cbd5e1;
                }

                body.dark-mode .reading-mode-item {
                    background: #111b2a;
                    border-color: rgba(148, 163, 184, 0.14);
                    box-shadow: none;
                }

                body.dark-mode .reading-mode-item.practice {
                    --quiz-card-surface: #15243a;
                    --quiz-ink: #f8fafc;
                    border-color: color-mix(in srgb, var(--quiz-cover) 40%, #334155);
                    border-bottom-color: color-mix(in srgb, var(--quiz-cover) 72%, #0f172a);
                    background: var(--quiz-card-surface);
                    color: var(--quiz-ink);
                }

                body.dark-mode .reading-mode-item.practice .reading-mode-item-title,
                body.dark-mode .reading-mode-item.practice .reading-mode-item-level {
                    color: var(--quiz-ink);
                }

                body.dark-mode .reading-mode-item.practice .reading-mode-item-topic {
                    color: #cbd5e1;
                }

                @media (max-width: 1320px) {
                    .reading-mode-cards.article {
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                    }

                    .reading-mode-cards.practice {
                        grid-template-columns: repeat(4, minmax(0, 1fr));
                    }
                }

                @media (max-width: 1080px) {
                    .reading-mode-cards.article {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }

                    .reading-mode-cards.practice {
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                    }
                }

                @media (max-width: 720px) {
                    .reading-mode-page--toeic .reading-mode-topbar {
                        grid-template-columns: 1fr;
                        justify-items: start;
                    }

                    .reading-mode-page--toeic .reading-mode-topbar h1 {
                        grid-column: 1;
                        width: 100%;
                    }

                    .reading-mode-search-panel,
                    .reading-mode-pagination {
                        align-items: stretch;
                        flex-direction: column;
                    }

                    .reading-mode-clear-search {
                        width: 100%;
                    }

                    .reading-mode-search-field {
                        width: 100%;
                    }

                    .reading-mode-pagination > div {
                        justify-content: space-between;
                    }

                    .reading-mode-filter-row {
                        align-items: flex-start;
                        flex-wrap: wrap;
                        gap: 2px;
                    }

                    .reading-mode-filter-label {
                        flex-basis: 100%;
                    }

                    /* Điện thoại: giữ một hàng vuốt ngang cho gọn, chip bị cắt ở mép đã đủ gợi ý cuộn. */
                    .reading-mode-filter-options {
                        flex-wrap: nowrap;
                        overflow-x: auto;
                        overscroll-behavior-inline: contain;
                        scroll-snap-type: inline proximity;
                        scrollbar-width: none;
                    }

                    .reading-mode-filter-options::-webkit-scrollbar {
                        display: none;
                    }

                    .reading-mode-search-panel.inline {
                        flex-basis: 100%;
                        max-width: none;
                        margin: 6px 0 0;
                    }

                    .reading-mode-result-count {
                        padding-top: 10px;
                    }

                    .reading-mode-cards.article {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }

                    .reading-mode-cards.practice {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }

                    .reading-mode-item.practice {
                        min-height: 210px;
                        padding: 14px;
                    }

                    .reading-mode-item.practice .reading-mode-item-title {
                        font-size: 17px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .reading-mode-filter-chip,
                    .reading-mode-item {
                        transition: none;
                    }
                }
            `})]})}export{bi as FilterChipStrip,wi as default};
