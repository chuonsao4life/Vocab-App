import{a as Se,y as Ne,r as n,B as K,j as e,L as B,z as oe,w as Ce}from"./index-VshC62E5.js";import{A as Te}from"./AiGradingStatus-CRpTVXJE.js";import{r as Ie,a as ie}from"./renderAiRichText-DAnwssBH.js";const ze=5;let A=null;function Ee(){return A||(A=fetch("/paraphrase-catalog.json").then(o=>{if(!o.ok)throw new Error(`Failed to load catalog: ${o.status}`);return o.json()}).then(o=>Array.isArray(o)?o:[]).catch(o=>{throw A=null,o})),A}function Ae(o){return["Kỹ thuật paraphrase:",(o==null?void 0:o.technique)||"Chưa có dữ liệu.","","Từ vựng:",(o==null?void 0:o.vocabulary)||"Chưa có dữ liệu."].join(`
`)}function re(o){return o>=85?"good":o>=60?"mid":o>0?"low":"none"}function Le({user:o,setUser:O}){var ee;const W=Se(),[b,g]=Ne(),N=b.get("sentence"),[h,de]=n.useState([]),[le,pe]=n.useState(!0),[G,fe]=n.useState([]),[he,U]=n.useState(!0),[P,Y]=n.useState(b.get("topic")||""),[p,_]=n.useState([]),[q,M]=n.useState({}),[l,L]=n.useState(0),[me,Q]=n.useState(!1),[C,T]=n.useState(""),[f,w]=n.useState(null),[u,V]=n.useState(!1),[xe,I]=n.useState(""),[we,F]=n.useState(!1),[ue,H]=n.useState(!1),[m,k]=n.useState(!1),J=n.useRef(null),X=n.useRef([]),i=n.useMemo(()=>h.find(s=>s.id===P)||h[0]||null,[P,h]),x=n.useMemo(()=>G.find(s=>s.title===(i==null?void 0:i.title))||null,[G,i==null?void 0:i.title]);n.useEffect(()=>{let s=!0;return Ee().then(t=>{s&&de(t)}).catch(t=>{console.error("Failed to load paraphrase catalog:",t)}).finally(()=>{s&&pe(!1)}),()=>{s=!1}},[]),n.useEffect(()=>{!i&&h[0]&&Y(h[0].id)},[i,h]),n.useEffect(()=>{let s=!0;return U(!0),K.getParaphraseTopics().then(t=>{s&&fe(Array.isArray(t.data)?t.data:[])}).catch(t=>{console.error("Failed to load paraphrase progress topics:",t)}).finally(()=>{s&&U(!1)}),()=>{s=!1}},[]),n.useEffect(()=>{if(!i)return;const s=Number.parseInt(N||"",10),t=Number.isInteger(s)&&s>=0&&s<i.sentences.length?s:0;_(i.sentences.map(r=>({...r,serverSentenceId:null}))),M({}),L(t),T(""),w(null),F(!1),H(!1);const a=new URLSearchParams(b);a.set("topic",i.id),a.set("sentence",String(t)),g(a,{replace:!0})},[i,N,g]),n.useEffect(()=>{if(!i||!(x!=null&&x.id))return;let s=!0;return Q(!0),K.getPracticeInfo(x.id).then(t=>{var te;if(!s)return;const a=t.data||{},r=[...((te=a.topic)==null?void 0:te.sentences)||[]].sort((v,j)=>(v.orderIndex||0)-(j.orderIndex||0)),c=i.sentences.map((v,j)=>{var S;return{...v,serverSentenceId:((S=r[j])==null?void 0:S.id)||null}}),y={};c.forEach((v,j)=>{var ae,ne;const S=(ae=r[j])==null?void 0:ae.id;y[v.id]=S?Number(((ne=a.sentenceScores)==null?void 0:ne[S])||0):0});const E=Number.parseInt(N||"",10),se=Number.isInteger(E)&&E>=0&&E<c.length?E:Math.min(a.currentIndex||0,Math.max(c.length-1,0));_(c),M(y),L(se);const $=new URLSearchParams(b);$.set("topic",i.id),$.set("sentence",String(se)),g($,{replace:!0})}).catch(t=>{console.error("Failed to load paraphrase scores:",t)}).finally(()=>{s&&Q(!1)}),()=>{s=!1}},[x==null?void 0:x.id,i,N,g]);const d=p[l]||null,be=n.useMemo(()=>Ae(d),[d]),ge=Object.values(q).filter(s=>Number(s)>0).length,D=(d==null?void 0:d.serverSentenceId)||(d==null?void 0:d.id),ke=!!D;n.useEffect(()=>{const s=window.requestAnimationFrame(()=>{var r;m||(r=J.current)==null||r.focus({preventScroll:!0});const t=X.current[l],a=t==null?void 0:t.parentElement;if(t&&a){const c=t.offsetTop-a.offsetTop,y=c+t.offsetHeight;m?a.scrollTo({top:c-(a.clientHeight-t.offsetHeight)/2}):c<a.scrollTop?a.scrollTo({top:c,behavior:"smooth"}):y>a.scrollTop+a.clientHeight&&a.scrollTo({top:y-a.clientHeight,behavior:"smooth"})}});return()=>window.cancelAnimationFrame(s)},[l,P,p.length,m]),n.useEffect(()=>{if(!m)return;const s=a=>{a.key==="Escape"&&k(!1)},t=document.body.style.overflow;return document.body.style.overflow="hidden",window.addEventListener("keydown",s),()=>{document.body.style.overflow=t,window.removeEventListener("keydown",s)}},[m]);const ye=async()=>{var s;if(O)try{const t=await Ce.me();O(((s=t.data)==null?void 0:s.user)||t.data)}catch{}},z=s=>{!i||s<0||s>=i.sentences.length||(k(!1),n.startTransition(()=>{L(s),T(""),w(null),F(!1),H(!1),I("");const t=new URLSearchParams(b);t.set("topic",i.id),t.set("sentence",String(s)),g(t,{replace:!0})}))},R=()=>{if(p.length<=1)return;const s=p.map((r,c)=>({sentence:r,index:c})).filter(({sentence:r,index:c})=>c!==l&&!(q[r.id]>0)),t=s.length>0?s:p.map((r,c)=>({sentence:r,index:c})).filter(({index:r})=>r!==l),a=t[Math.floor(Math.random()*t.length)];a&&z(a.index)},ve=s=>{Y(s.target.value)},Z=async()=>{if(!D||!C.trim()||u)return;let s=C.trim();s=s.charAt(0).toUpperCase()+s.slice(1),/[.!?]$/.test(s)||(s+="."),T(s),V(!0),w(null),I("");try{await K.submitTranslationStream(D,s,"paraphrase",0,{onStart:()=>I(""),onChunk:t=>I(a=>`${a}${t||""}`.slice(-2800)),onResult:t=>{const a={accuracy:(t==null?void 0:t.accuracy)??0,suggestion:(t==null?void 0:t.suggestion)??"",improvements:Array.isArray(t==null?void 0:t.improvements)?t.improvements:[],comment:(t==null?void 0:t.comment)??""};w(a),M(r=>{const c=r[d.id]||0;return a.accuracy>c?{...r,[d.id]:a.accuracy}:r})},onError:t=>{w({accuracy:0,suggestion:"",improvements:[],comment:(t==null?void 0:t.message)||"Không thể chấm AI lúc này."})}}),await ye()}catch(t){w({accuracy:0,suggestion:"",improvements:[],comment:(t==null?void 0:t.message)||"Không thể chấm AI lúc này."})}finally{V(!1)}},je=s=>{if(s.key==="Enter"&&!s.shiftKey){s.preventDefault(),Z();return}s.key==="Enter"&&s.shiftKey&&(s.preventDefault(),l<p.length-1?z(l+1):R())};return le?e.jsx(B,{label:"Đang tải bộ paraphrase..."}):h.length?!i||!d?e.jsx(B,{label:"Đang tải bộ paraphrase..."}):e.jsxs("div",{className:"ws-page",children:[e.jsx("div",{className:"ws-shell",children:e.jsxs("div",{className:"ws-main-column",children:[e.jsxs("div",{className:"ws-topbar",children:[e.jsxs("div",{className:"ws-topbar-left",children:[e.jsx("button",{className:"ws-back",onClick:()=>W("/writing"),children:"← Writing"}),e.jsxs("div",{className:"ws-topic-row",children:[e.jsx("label",{htmlFor:"paraphrase-topic",children:"Chủ đề:"}),e.jsx("select",{id:"paraphrase-topic",value:i.id,onChange:ve,children:h.map(s=>e.jsx("option",{value:s.id,children:s.title},s.id))})]})]}),e.jsxs("div",{className:"ws-balance",children:[e.jsx(oe,{size:16}),e.jsx("span",{children:(o==null?void 0:o.diamonds)??0})]})]}),e.jsxs("div",{className:"ws-practice-grid",children:[e.jsxs("div",{className:"ws-reading-column",children:[e.jsxs("section",{className:"ws-question-card",children:[e.jsxs("div",{className:"ws-question-actions",children:[e.jsxs("span",{className:"ws-progress-chip ws-progress-static",children:["Câu ",l+1,"/",p.length]}),e.jsxs("button",{type:"button",className:"ws-progress-chip ws-list-toggle",onClick:()=>k(!0),"aria-haspopup":"dialog","aria-expanded":m,children:[e.jsx("span",{"aria-hidden":"true",children:"☰"})," Câu ",l+1,"/",p.length]}),e.jsx("button",{type:"button",className:"ws-random-btn",onClick:R,children:"Câu khác"})]}),e.jsxs("div",{className:"ws-question-text",children:[e.jsxs("p",{children:['"',d.sourceText,'"']}),e.jsx("button",{type:"button",className:"ws-meaning-toggle",onClick:()=>H(s=>!s),"aria-label":"Hiện nghĩa câu",children:e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M5 8l6 6"}),e.jsx("path",{d:"M4 14l6-6 2-3"}),e.jsx("path",{d:"M2 5h12"}),e.jsx("path",{d:"M7 2h1"}),e.jsx("path",{d:"M22 22l-5-10-5 10"}),e.jsx("path",{d:"M14 18h6"})]})})]}),ue&&e.jsx("div",{className:"ws-meaning-box",children:d.meaning})]}),m&&e.jsx("div",{className:"ws-sheet-backdrop",onClick:()=>k(!1),"aria-hidden":"true"}),e.jsxs("aside",{className:`ws-side-column ${m?"open":""}`,"aria-label":"Danh sách câu",children:[e.jsxs("div",{className:"ws-side-head",children:[e.jsxs("div",{children:[e.jsx("h2",{children:i.title}),e.jsxs("p",{children:[ge,"/",p.length," câu đã có điểm"]})]}),e.jsx("button",{type:"button",className:"ws-sheet-close",onClick:()=>k(!1),"aria-label":"Đóng danh sách câu",children:"✕"})]}),e.jsx("div",{className:"ws-side-list",children:p.map((s,t)=>{const a=q[s.id]||0;return e.jsxs("button",{ref:r=>{X.current[t]=r},type:"button",className:`ws-side-item ${t===l?"active":""}`,onClick:()=>z(t),"aria-current":t===l?"step":void 0,children:[e.jsx("span",{className:"ws-side-num",children:t+1}),e.jsx("span",{className:"ws-side-copy",children:s.sourceText}),e.jsx("span",{className:`ws-side-score tone-${re(a)}`,children:a||"--"})]},s.id)})})]})]}),e.jsxs("div",{className:"ws-writing-column",children:[e.jsx("button",{type:"button",className:"ws-hint-toggle",onClick:()=>F(s=>!s),children:"💡 Gợi ý"}),we&&e.jsx("div",{className:"ws-hint-box",children:e.jsx("pre",{children:be})}),e.jsx("textarea",{ref:J,className:"ws-input",value:C,onChange:s=>T(s.target.value),onKeyDown:je,placeholder:"Viết lại câu trên bằng cách của bạn...",disabled:u,rows:5}),e.jsxs("div",{className:"ws-submit-wrap",children:[e.jsxs("div",{className:"ws-submit-row",children:[e.jsx("button",{type:"button",className:"ws-submit",onClick:Z,disabled:!C.trim()||u||!ke,children:u?"AI đang chấm...":e.jsxs("span",{children:["Kiểm tra ",e.jsxs("small",{children:["(-",ze,e.jsx(oe,{size:14}),")"]})]})}),e.jsx("button",{type:"button",className:"ws-next-btn",onClick:()=>{l<p.length-1?z(l+1):R()},children:"Chuyển câu"})]}),e.jsx("p",{className:"ws-shortcuts",children:"Enter kiểm tra · Shift+Enter câu tiếp"})]})]})]}),(me||he)&&e.jsx(B,{label:"Đang tải điểm đã làm...",compact:!0}),u&&!f&&e.jsx(Te,{active:u,streamText:xe,title:"AI đang chấm paraphrase",variant:"violet"}),f&&e.jsxs("section",{className:"ws-feedback",children:[e.jsxs("div",{className:`ws-score ws-score--${re(f.accuracy)}`,children:[e.jsx("span",{className:"ws-score-num",children:f.accuracy}),e.jsx("span",{className:"ws-score-label",children:"/100"})]}),f.suggestion&&e.jsxs("div",{className:"ws-feedback-block",children:[e.jsx("h3",{children:"Câu mẫu tham chiếu"}),e.jsx("div",{className:"ws-feedback-content",children:Ie(f.suggestion,{fallbackOptions:{boldStyle:{color:"#15803d",fontWeight:700},strikeStyle:{color:"#dc2626"}}})})]}),((ee=f.improvements)==null?void 0:ee.length)>0&&e.jsxs("div",{className:"ws-feedback-block",children:[e.jsx("h3",{children:"Nhận xét chi tiết"}),e.jsx("ul",{className:"ws-feedback-list",children:f.improvements.map((s,t)=>e.jsx("li",{children:ie(s)},`${d.id}-improvement-${t}`))})]}),f.comment&&e.jsxs("div",{className:"ws-feedback-block",children:[e.jsx("h3",{children:"Ghi chú"}),e.jsx("div",{className:"ws-feedback-content",children:ie(f.comment)})]})]})]})}),e.jsx("style",{children:ce})]}):e.jsxs("div",{className:"ws-page",children:[e.jsxs("div",{className:"ws-empty",children:[e.jsx("h2",{children:"Chưa có dữ liệu paraphrase"}),e.jsx("p",{children:"Catalog FE chưa được tạo."}),e.jsx("button",{className:"ws-back",onClick:()=>W("/writing"),children:"← Quay lại"})]}),e.jsx("style",{children:ce})]})}const ce=`
.ws-page {
    min-height: calc(100vh - 58px);
    padding: 24px 12px 100px 8px;
    background: var(--bg, #f8fafc);
    color: var(--text, #1f2937);
}

.ws-shell {
    width: min(1520px, 100%);
    margin: 0 auto 0 0;
}

.ws-main-column,
.ws-side-column {
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
}

.ws-main-column { 
    border-radius: 20px; 
    padding: 18px 18px 22px; 
    display: flex; 
    flex-direction: column; 
    gap: 18px; 
} 

.ws-side-column { 
    border-radius: 14px;
    padding: 16px;
    box-shadow: none;
}

.ws-practice-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(340px, 0.85fr);
    gap: 18px;
    align-items: start;
}

.ws-reading-column,
.ws-writing-column {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
}

.ws-writing-column {
    position: sticky;
    top: 18px;
    padding: 16px;
    border-radius: 14px;
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
}

.ws-topbar,
.ws-topbar-left,
.ws-topic-row,
.ws-question-actions,
.ws-question-text,
.ws-side-head,
.ws-side-item {
    display: flex;
    align-items: center;
}

.ws-topbar {
    justify-content: space-between;
    gap: 12px;
}

.ws-topbar-left {
    gap: 12px;
    flex-wrap: nowrap;
    min-width: 0;
    flex: 1;
}

.ws-back, 
.ws-balance, 
.ws-random-btn, 
.ws-hint-toggle, 
.ws-side-item, 
.ws-meaning-toggle, 
.ws-topic-row select, 
.ws-next-btn { 
    border-radius: 10px; 
} 

.ws-back {
    border: 1px solid #dbe4f0;
    background: #ffffff;
    color: #0f172a;
    padding: 10px 14px;
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
}

.ws-balance {
    gap: 6px;
    padding: 10px 14px;
    background: linear-gradient(135deg, #fef3c7, #fde68a);
    color: #92400e;
    font-weight: 900;
}

.ws-topic-row {
    gap: 12px;
    font-size: 15px;
    font-weight: 700;
    color: #475569;
    flex-wrap: nowrap;
    min-width: 0;
    flex: 1;
}

.ws-topic-row label {
    flex-shrink: 0;
}

.ws-topic-row select {
    flex: 1 1 320px;
    min-width: 220px;
    border: 1px solid #dbe4f0;
    background: #ffffff;
    padding: 12px 14px;
    font: inherit;
    color: #0f172a;
}

.ws-question-card { 
    border-radius: 18px; 
    background: var(--panel, #ffffff); 
    border: 1px solid var(--border, #e2e8f0); 
    padding: 18px 20px; 
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}

.ws-question-actions {
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 14px;
}

.ws-progress-chip,
.ws-random-btn {
    font-size: 13px;
    font-weight: 800;
}

.ws-progress-chip {
    color: #0f766e;
    background: #ecfdf5;
    padding: 6px 10px;
    border-radius: 999px;
}

.ws-random-btn {
    border: none;
    background: transparent;
    color: #64748b;
    cursor: pointer;
}

.ws-question-text {
    gap: 12px;
    align-items: flex-start;
}

.ws-question-text p {
    flex: 1;
    margin: 0;
    font-family: var(--font-body);
    font-size: 21px;
    line-height: 1.7;
    color: #1f2937;
}

.ws-meaning-toggle {
    width: 42px;
    height: 42px;
    border: 1px solid #dbe4f0;
    background: #f8fafc;
    color: #475569;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
}

.ws-meaning-box, 
.ws-hint-box, 
.ws-feedback, 
.ws-input { 
    border-radius: 16px; 
} 

.ws-meaning-box {
    margin-top: 14px;
    padding: 14px 16px;
    background: var(--bg, #f8fafc);
    border: 1px solid var(--border, #e2e8f0);
    color: var(--text, #334155);
    line-height: 1.7;
}

.ws-hint-toggle {
    align-self: flex-start;
    border: none;
    background: transparent;
    color: #f97316;
    font-weight: 800;
    cursor: pointer;
    padding: 0;
}

.ws-hint-box {
    background: #fffaf0;
    border: 1px solid #fed7aa;
    padding: 16px 18px;
}

.ws-hint-box pre {
    margin: 0;
    white-space: pre-wrap;
    font-family: inherit;
    line-height: 1.7;
    color: #9a3412;
}

.ws-input {
    width: 100%;
    min-height: 150px;
    border: 1px solid #dbe4f0;
    background: #ffffff;
    padding: 18px;
    font: inherit;
    font-size: 16px;
    line-height: 1.7;
    color: #0f172a;
    resize: vertical;
    box-sizing: border-box;
    outline: none;
}

.ws-input:focus {
    border-color: #86efac;
    box-shadow: 0 0 0 4px rgba(134, 239, 172, 0.18);
}

.ws-submit-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.ws-submit-row {
    width: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 140px);
    gap: 10px;
}

.ws-submit,
.ws-next-btn {
    min-height: 50px;
    width: 100%;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 900;
    cursor: pointer;
    transition: transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease;
}

.ws-submit {
    background: #22c55e;
    color: #052e16;
    box-shadow: 0 4px 0 #15803d;
}

.ws-next-btn {
    background: #8b5cf6;
    color: #ffffff;
    box-shadow: 0 4px 0 #6d28d9;
}

.ws-submit:hover:not(:disabled) {
    background: #4ade80;
}

.ws-next-btn:hover:not(:disabled) {
    background: #a78bfa;
}

.ws-submit:active:not(:disabled),
.ws-next-btn:active:not(:disabled) {
    transform: translateY(2px);
    box-shadow: 0 2px 0 #15803d;
}

.ws-next-btn:active:not(:disabled) {
    box-shadow: 0 2px 0 #6d28d9;
}

.ws-submit small {
    font-size: 0.82em;
}

.ws-submit:disabled,
.ws-next-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    box-shadow: none;
}

.ws-shortcuts,
.ws-warning {
    margin: 0;
    color: #64748b;
    font-size: 12px;
    letter-spacing: 0.02em;
}

.ws-warning {
    color: #b45309;
}

.ws-feedback {
    padding: 20px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.ws-score {
    display: flex;
    align-items: baseline;
    gap: 6px;
}

.ws-score-num {
    font-size: 48px;
    font-weight: 900;
    line-height: 1;
}

.ws-score-label {
    font-size: 16px;
    font-weight: 800;
    color: #64748b;
}

.ws-score--good .ws-score-num { color: #16a34a; }
.ws-score--mid .ws-score-num { color: #d97706; }
.ws-score--low .ws-score-num { color: #dc2626; }
.ws-score--none .ws-score-num { color: #64748b; }

.ws-feedback-block h3,
.ws-side-head h2 {
    margin: 0 0 8px;
    font-size: 15px;
    font-weight: 900;
    color: #0f172a;
}

.ws-feedback-content {
    color: #334155;
    line-height: 1.7;
}

.ws-feedback-list {
    margin: 0;
    padding-left: 18px;
    color: #334155;
    line-height: 1.7;
}

.ws-side-head {
    justify-content: space-between;
    margin-bottom: 14px;
}

.ws-side-head p {
    margin: 0;
    color: #64748b;
    font-size: 12px;
    line-height: 1.5;
}

.ws-list-toggle,
.ws-sheet-close,
.ws-sheet-backdrop {
    display: none;
}

.ws-sheet-close {
    flex: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 999px;
    background: #f1f5f9;
    color: #475569;
    font-size: 15px;
    cursor: pointer;
}

body.dark-mode .ws-sheet-close {
    background: #1f2937;
    color: #e5e7eb;
}

.ws-side-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-height: 430px;
    overflow-y: auto;
    scroll-behavior: smooth;
    scrollbar-gutter: stable;
}

.ws-side-item {
    width: 100%;
    gap: 10px;
    padding: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    text-align: left;
    cursor: pointer;
}

.ws-side-item.active {
    border-color: #86efac;
    background: #f0fdf4;
}

.ws-side-num {
    width: 30px;
    height: 30px;
    border-radius: 10px;
    background: #ecfdf5;
    color: #166534;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 900;
    flex-shrink: 0;
}

.ws-side-copy {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    line-height: 1.5;
    color: #334155;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.ws-side-score {
    min-width: 52px;
    text-align: center;
    padding: 8px 6px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 900;
    flex-shrink: 0;
    background: #f8fafc;
    color: #64748b;
}

.ws-side-score.tone-good { background: #dcfce7; color: #166534; }
.ws-side-score.tone-mid { background: #fef3c7; color: #92400e; }
.ws-side-score.tone-low { background: #fee2e2; color: #b91c1c; }

.ws-empty { 
    max-width: 720px; 
    margin: 80px auto; 
    padding: 32px; 
    border-radius: 18px; 
    background: #ffffff; 
    border: 1px solid #d1fae5; 
    text-align: center; 
} 

.ws-modal {
    background: transparent;
}

body.dark-mode .ws-page {
    background: var(--bg, #0f172a);
}

body.dark-mode .ws-main-column,
body.dark-mode .ws-side-column,
body.dark-mode .ws-writing-column,
body.dark-mode .ws-question-card,
body.dark-mode .ws-input,
body.dark-mode .ws-feedback,
body.dark-mode .ws-side-item,
body.dark-mode .ws-topic-row select,
body.dark-mode .ws-back,
body.dark-mode .ws-meaning-toggle,
body.dark-mode .ws-modal {
    background: #0f172a;
    border-color: #334155;
    color: #e5f6ea;
}

body.dark-mode .ws-submit {
    background: #4ade80;
    color: #052e16;
    box-shadow: 0 4px 0 #16a34a;
}

body.dark-mode .ws-next-btn {
    background: #a78bfa;
    color: #1e1b4b;
    box-shadow: 0 4px 0 #7c3aed;
}

body.dark-mode .ws-question-text p,
body.dark-mode .ws-feedback-block h3,
body.dark-mode .ws-side-head h2 {
    color: #f0fdf4;
}

body.dark-mode .ws-shortcuts,
body.dark-mode .ws-warning,
body.dark-mode .ws-side-head p,
body.dark-mode .ws-side-copy,
body.dark-mode .ws-score-label {
    color: #9ab7a6;
}

body.dark-mode .ws-hint-box {
    background: rgba(120, 53, 15, 0.24);
    border-color: rgba(251, 146, 60, 0.28);
}

body.dark-mode .ws-hint-box pre {
    color: #fed7aa;
}

body.dark-mode .ws-meaning-box {
    background: #111827;
    border-color: #334155;
    color: #e5e7eb;
}

body.dark-mode .ws-side-item.active {
    background: #111827;
}

@media (max-width: 980px) {
    .ws-practice-grid {
        grid-template-columns: 1fr;
    }

    .ws-writing-column {
        position: static;
    }

    /* Một cột: câu hỏi → ô viết → nhận xét. Danh sách câu thành drawer mở từ chip "Câu x/y". */
    .ws-progress-static {
        display: none;
    }

    .ws-list-toggle {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border: none;
        cursor: pointer;
    }

    .ws-sheet-backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 1200;
        background: rgba(15, 23, 42, 0.5);
        animation: wsFadeIn 0.18s ease;
    }

    .ws-side-column {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1201;
        display: flex;
        flex-direction: column;
        max-height: 75vh;
        max-height: 75dvh;
        padding: 16px 16px calc(16px + env(safe-area-inset-bottom));
        border-radius: 20px 20px 0 0;
        box-shadow: 0 -12px 40px rgba(15, 23, 42, 0.2);
        transform: translateY(100%);
        visibility: hidden;
        transition: transform 0.22s ease, visibility 0s linear 0.22s;
    }

    .ws-side-column.open {
        transform: translateY(0);
        visibility: visible;
        transition: transform 0.22s ease;
    }

    .ws-sheet-close {
        display: inline-flex;
    }

    .ws-side-list {
        flex: 1;
        min-height: 0;
        max-height: none;
        overscroll-behavior: contain;
    }

    .ws-side-item {
        flex-shrink: 0;
    }
}

@keyframes wsFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
    .ws-side-list {
        scroll-behavior: auto;
    }

    .ws-side-column,
    .ws-side-column.open,
    .ws-sheet-backdrop {
        transition: none;
        animation: none;
    }

    .ws-submit,
    .ws-next-btn {
        transition: none;
    }
}

@media (max-width: 640px) {
    .ws-page {
        padding: 16px 12px 92px;
    }

    .ws-main-column {
        border-radius: 16px;
        padding: 14px;
    }

    /* Hàng 1: ← Writing | kim cương. Hàng 2: ô chọn chủ đề rộng hết ngang. */
    .ws-topbar {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        grid-template-areas:
            "back balance"
            "topic topic";
        gap: 10px;
    }

    .ws-topbar-left {
        display: contents;
    }

    .ws-back {
        grid-area: back;
        justify-self: start;
    }

    .ws-balance {
        grid-area: balance;
    }

    .ws-topic-row {
        grid-area: topic;
        width: 100%;
    }

    .ws-topic-row label {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
    }

    .ws-topic-row select {
        flex: 1 1 auto;
        min-width: 0;
        width: 100%;
    }

    .ws-question-text p {
        font-size: 18px;
    }

    .ws-submit-row {
        width: 100%;
        grid-template-columns: 1fr;
    }
}
`;export{Le as default};
