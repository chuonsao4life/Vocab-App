import{f as xe,a as ge,r as i,B as A,w as me,j as e,L as he,z as be,d as fe,m as ue}from"./index-VshC62E5.js";import{A as we}from"./AiGradingStatus-CRpTVXJE.js";import{a as B}from"./renderAiRichText-DAnwssBH.js";import{h as ye,d as J,F as v,b as ve,f as je,e as T,r as ke}from"./ieltsWritingSections-D0AdG2IS.js";const Se=20,Ne="writing_essay_desk_v1",Ae={ielts_part1:20,ielts_part2:40},Te={ielts_part1:150,ielts_part2:250},Y=c=>`${Ne}:${c}`,ze=c=>{if(!c)return"";try{const d=localStorage.getItem(Y(c));if(!d)return"";const o=JSON.parse(d);return typeof(o==null?void 0:o.draft)=="string"?o.draft:""}catch{return""}},Ce=(c,d)=>{if(c)try{localStorage.setItem(Y(c),JSON.stringify({version:1,updatedAt:new Date().toISOString(),draft:d}))}catch{}},Ie=c=>{const d=Math.max(0,Math.round(c)),o=String(Math.floor(d/60)).padStart(2,"0"),b=String(d%60).padStart(2,"0");return`${o}:${b}`},Ee=c=>{const d=String(c||"").trim();return d?/^(https?:)?\/\//.test(d)||d.startsWith("data:")?d:`https://apinguphap.luyentu.com${d.startsWith("/")?"":"/"}${d}`:""};function Le({user:c,setUser:d}){var V;const{topicId:o}=xe(),b=ge(),X=i.useRef(null),[a,Z]=i.useState(null),[ee,z]=i.useState(!0),[g,D]=i.useState(""),[L,C]=i.useState(!1),[l,$]=i.useState(null),[x,j]=i.useState(null),[m,W]=i.useState(!1),[te,I]=i.useState(""),[G,M]=i.useState(""),[E,O]=i.useState(!1),[P,k]=i.useState(""),[u,R]=i.useState(null),[S,w]=i.useState(!1),f=(a==null?void 0:a.type)||"ielts_part2",y=f==="ielts_part1",ae=y?"Task 1":"Task 2",H=Number(a==null?void 0:a.minWords)>0?Number(a.minWords):Te[f]||250,h=(Ae[f]||40)*60,F=i.useMemo(()=>ye(g),[g]),re=F>=H,_=J(f,v.id),ne=ve(f),K=Ee(a==null?void 0:a.promptImage),U=String((a==null?void 0:a.vocabularyHints)||"").trim();i.useEffect(()=>{if(!o)return;let t=!1;return z(!0),C(!1),A.getPracticeInfo(o).then(r=>{var N;if(t)return;const n=r.data||{},s=n.topic||null;Z(s);const p=((N=n.sectionFeedbacks)==null?void 0:N[v.id])||null;$(p),D(ze(o)||(p==null?void 0:p.userText)||""),C(!0),z(!1)}).catch(()=>{t||(C(!0),z(!1))}),()=>{t=!0}},[o]),i.useEffect(()=>{a&&(a.sentences||[]).length>0&&b(`/writing/ielts-practice/${o}?mode=paragraph`,{replace:!0})},[a,o,b]),i.useEffect(()=>{L&&Ce(o,g)},[g,L,o]),i.useEffect(()=>{u===null&&R(h)},[u,h]),i.useEffect(()=>{if(!S)return;const t=setInterval(()=>{R(r=>{const n=Math.max(0,(r??h)-1);return n===0&&w(!1),n})},1e3);return()=>clearInterval(t)},[S,h]);const se=i.useCallback(async()=>{var t;if(d)try{const r=await me.me();d(((t=r.data)==null?void 0:t.user)||r.data)}catch{}},[d]),ie=t=>{D(t),!S&&u===h&&t.trim()&&w(!0)},oe=()=>{R(h),w(!1)},de=t=>{j({text:"",streaming:!0}),A.streamSectionAnalysis(t,{onChunk:r=>{j(n=>({text:((n==null?void 0:n.text)||"")+String(r||""),streaming:!0}))},onError:r=>{j(n=>({text:(n==null?void 0:n.text)||String((r==null?void 0:r.message)||"Không tải được phân tích chi tiết."),streaming:!1}))},onDone:()=>{j(r=>({text:(r==null?void 0:r.text)||"",streaming:!1}))}})},ce=async()=>{var r,n;const t=g.trim();if(!(!t||m)){W(!0),I(""),k(""),w(!1);try{const s=await A.submitSectionWritingStream({topicId:o,section:v.id,userText:t,instruction:_,prompt:(a==null?void 0:a.prompt)||""},{onChunk:N=>I(pe=>pe+String(N||""))}),p={accuracy:s.accuracy??0,bandScore:s.bandScore,criteriaBands:s.criteriaBands||null,suggestion:s.suggestion||"",improvements:Array.isArray(s.improvements)?s.improvements:[],comment:s.comment||"",submissionId:s.submissionId,userText:t};$(p),p.accuracy>=70?fe():ue(),de({topicId:o,section:v.id,userText:t,instruction:_,prompt:(a==null?void 0:a.prompt)||"",bandScore:p.bandScore,criteriaBands:p.criteriaBands}),await se()}catch(s){k(((n=(r=s==null?void 0:s.response)==null?void 0:r.data)==null?void 0:n.message)||(s==null?void 0:s.message)||"Không chấm được bài lúc này. Thử lại sau nhé.")}finally{W(!1),I("")}}},le=async()=>{var t,r;if(!E){O(!0),k("");try{const s=(await A.submitSectionWriting({topicId:o,section:v.id,intent:"hint",userText:g.trim()||"(Người học chưa viết gì.)",instruction:`Hãy gợi ý cách triển khai cả bài, chưa cần chấm điểm. ${_}`,prompt:(a==null?void 0:a.prompt)||""})).data||{},p=[s.comment,...Array.isArray(s.improvements)?s.improvements:[]].filter(Boolean).join(`
`);M(p||"Bám sát đề bài, viết đủ các phần trong dàn ý và giữ một quan điểm xuyên suốt.")}catch(n){M(""),k(((r=(t=n==null?void 0:n.response)==null?void 0:t.data)==null?void 0:r.message)||"Không lấy được gợi ý lúc này.")}finally{O(!1)}}};if(ee)return e.jsx(he,{label:"Đang mở bàn viết..."});if(!a)return e.jsxs("div",{className:"we-empty",children:[e.jsx("p",{children:"Không tìm thấy đề bài."}),e.jsx("button",{type:"button",onClick:()=>b("/writing"),children:"Quay lại luyện viết"}),e.jsx("style",{children:Q})]});const q=u===0;return e.jsxs("div",{className:"we-page",children:[e.jsxs("header",{className:"we-header",children:[e.jsx("button",{type:"button",className:"we-back",onClick:()=>b(-1),children:"← Quay lại"}),e.jsxs("div",{className:"we-title",children:[e.jsx("span",{className:`we-task-badge ${y?"task1":"task2"}`,children:ae}),e.jsx("h1",{children:a.title})]}),e.jsxs("div",{className:`we-timer ${q?"over":""}`,children:[e.jsx("strong",{children:Ie(u??h)}),e.jsxs("div",{className:"we-timer-actions",children:[e.jsx("button",{type:"button",onClick:()=>w(t=>!t),disabled:q,children:S?"⏸ Tạm dừng":"▶ Bắt đầu"}),e.jsx("button",{type:"button",onClick:oe,children:"↺ Đặt lại"})]})]})]}),e.jsxs("div",{className:"we-body",children:[e.jsxs("aside",{className:"we-left",children:[e.jsxs("section",{className:"we-card we-prompt",children:[e.jsx("h2",{children:"Đề bài"}),e.jsx("p",{children:a.prompt||"Đề bài chưa được nhập."})]}),y&&K&&e.jsx("section",{className:"we-card we-chart",children:e.jsx("img",{src:K,alt:"Biểu đồ của đề bài"})}),e.jsxs("section",{className:"we-card we-outline",children:[e.jsx("h2",{children:"Dàn ý"}),e.jsx("ol",{children:ne.map(t=>e.jsxs("li",{children:[e.jsx("strong",{children:t.label}),e.jsx("span",{children:J(f,t.id)})]},t.id))}),e.jsx("p",{className:"we-outline-note",children:"Dàn ý chỉ để tham khảo. Bài nộp là cả bài viết liền mạch."})]}),U&&e.jsxs("section",{className:"we-card we-vocab",children:[e.jsx("h2",{children:"Từ vựng gợi ý"}),e.jsx("p",{children:U})]})]}),e.jsxs("main",{className:"we-right",children:[e.jsxs("div",{className:"we-editor-head",children:[e.jsxs("span",{className:`we-wordcount ${re?"ok":""}`,children:[F," / ",H," từ"]}),e.jsx("span",{className:"we-autosave",children:"Bản nháp tự lưu trên máy này"})]}),e.jsx("textarea",{ref:X,className:"we-input",value:g,onChange:t=>ie(t.target.value),placeholder:y?"Viết bài mô tả biểu đồ bằng tiếng Anh…":"Viết bài luận bằng tiếng Anh…",disabled:m,spellCheck:!1}),e.jsxs("div",{className:"we-actions",children:[e.jsx("button",{type:"button",className:"we-hint-btn",onClick:le,disabled:E||m,children:E?"Đang hỏi AI…":"💡 Gợi ý cách viết"}),e.jsx("button",{type:"button",className:"we-grade-btn",onClick:ce,disabled:!g.trim()||m,children:m?"AI đang chấm…":e.jsxs("span",{className:"we-cost",children:["Chấm bài (-",Se,e.jsx(be,{size:14}),")"]})})]}),P&&e.jsx("div",{className:"we-error",children:P}),G&&e.jsxs("div",{className:"we-hint",children:[e.jsx("label",{children:"Gợi ý cách viết"}),e.jsx("p",{children:B(G)})]}),m&&e.jsx(we,{active:!0,title:"AI đang chấm cả bài",variant:"sky",streamText:te,user:c}),l&&!m&&e.jsxs("section",{className:"we-feedback",children:[e.jsxs("div",{className:"we-band-head",children:[e.jsxs("div",{className:"we-band-overall",children:[e.jsx("span",{children:"Band Score"}),e.jsx("strong",{children:je(l.bandScore)||"—"})]}),e.jsxs("div",{className:"we-band-grid",children:[e.jsxs("div",{className:"we-band-card",children:[e.jsx("span",{children:y?"Task Achievement (Hoàn thành nhiệm vụ)":"Task Response (Trả lời đề bài)"}),e.jsx("strong",{children:T(l,"taskAchievement")})]}),e.jsxs("div",{className:"we-band-card",children:[e.jsx("span",{children:"Coherence & Cohesion (Mạch lạc & liên kết)"}),e.jsx("strong",{children:T(l,"coherenceCohesion")})]}),e.jsxs("div",{className:"we-band-card",children:[e.jsx("span",{children:"Lexical Resource (Từ vựng)"}),e.jsx("strong",{children:T(l,"lexicalResource")})]}),e.jsxs("div",{className:"we-band-card",children:[e.jsx("span",{children:"Grammatical Range & Accuracy (Ngữ pháp)"}),e.jsx("strong",{children:T(l,"grammaticalRangeAccuracy")})]})]})]}),l.comment&&e.jsxs("div",{className:"we-fb-section",children:[e.jsx("label",{children:"Nhận xét"}),e.jsx("p",{children:B(l.comment)})]}),((V=l.improvements)==null?void 0:V.length)>0&&e.jsxs("div",{className:"we-fb-section",children:[e.jsx("label",{children:"Gợi ý tăng band"}),e.jsx("ul",{children:l.improvements.map((t,r)=>e.jsx("li",{children:B(t)},r))})]}),l.suggestion&&e.jsxs("div",{className:"we-fb-section",children:[e.jsx("label",{children:"Bài mẫu hoàn chỉnh"}),e.jsx("p",{className:"we-fb-ref",children:l.suggestion})]}),((x==null?void 0:x.text)||(x==null?void 0:x.streaming))&&e.jsxs("div",{className:"we-fb-section we-analysis",children:[e.jsxs("label",{children:["Phân tích chi tiết & bài mẫu",x.streaming&&e.jsx("span",{className:"iw-analysis-live",children:" đang viết…"})]}),e.jsxs("div",{className:"iw-analysis-body",children:[x.text?ke(x.text):"Đang chuẩn bị phân tích chi tiết…",x.streaming&&e.jsx("span",{className:"iw-analysis-caret","aria-hidden":"true"})]})]})]})]})]}),e.jsx("style",{children:Q})]})}const Q=`
    .we-page { max-width: 1180px; margin: 0 auto; padding: 18px 18px 48px; }
    .we-empty { text-align: center; padding: 48px 20px; color: var(--text, #334155); }
    .we-empty button { margin-top: 12px; padding: 8px 20px; border-radius: 10px; border: 1px solid var(--border, #e2e8f0); background: var(--panel, #fff); cursor: pointer; }

    .we-header { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
    .we-back { border: 1px solid var(--border, #e2e8f0); background: var(--panel, #fff); color: var(--text, #334155); border-radius: 10px; padding: 7px 14px; font-weight: 600; cursor: pointer; }
    .we-title { flex: 1 1 240px; min-width: 0; display: flex; align-items: center; gap: 10px; }
    .we-title h1 { margin: 0; font-size: 18px; font-weight: 800; color: var(--text, #0f172a); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .we-task-badge { flex: 0 0 auto; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 800; color: #fff; }
    .we-task-badge.task1 { background: #0ea5e9; }
    .we-task-badge.task2 { background: #f59e0b; }

    .we-timer { display: flex; align-items: center; gap: 10px; padding: 6px 10px 6px 14px; border: 1px solid var(--border, #e2e8f0); border-radius: 12px; background: var(--panel, #fff); }
    .we-timer strong { font-size: 20px; font-weight: 800; font-variant-numeric: tabular-nums; color: var(--text, #0f172a); }
    .we-timer.over strong { color: #dc2626; }
    .we-timer-actions { display: flex; gap: 6px; }
    .we-timer-actions button { border: 1px solid var(--border, #e2e8f0); background: transparent; color: var(--muted, #64748b); border-radius: 8px; padding: 5px 9px; font-size: 12px; font-weight: 600; cursor: pointer; }
    .we-timer-actions button:disabled { opacity: 0.5; cursor: not-allowed; }

    .we-body { display: grid; grid-template-columns: minmax(260px, 340px) 1fr; gap: 18px; align-items: start; }
    .we-card { background: var(--panel, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 14px; padding: 14px 16px; margin-bottom: 14px; }
    .we-card h2 { margin: 0 0 8px; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted, #64748b); }
    .we-prompt p { margin: 0; font-size: 14.5px; line-height: 1.65; color: var(--text, #1e293b); white-space: pre-wrap; }
    .we-chart { padding: 10px; }
    .we-chart img { display: block; width: 100%; border-radius: 10px; }
    .we-outline ol { margin: 0; padding-left: 18px; display: grid; gap: 9px; }
    .we-outline li { font-size: 13px; color: var(--text, #334155); }
    .we-outline li strong { display: block; font-size: 13px; color: var(--text, #0f172a); }
    .we-outline li span { color: var(--muted, #64748b); line-height: 1.5; }
    .we-outline-note { margin: 10px 0 0; font-size: 12px; color: var(--muted, #94a3b8); }
    .we-vocab p { margin: 0; font-size: 13px; line-height: 1.6; color: var(--text, #334155); white-space: pre-wrap; }

    .we-right { display: flex; flex-direction: column; gap: 12px; }
    .we-editor-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
    .we-wordcount { font-size: 14px; font-weight: 800; color: #f59e0b; font-variant-numeric: tabular-nums; }
    .we-wordcount.ok { color: #16a34a; }
    .we-autosave { font-size: 12px; color: var(--muted, #94a3b8); }

    .we-input { width: 100%; min-height: 380px; resize: vertical; padding: 16px 18px; border: 1px solid var(--border, #e2e8f0); border-radius: 14px; background: var(--panel, #fff); color: var(--text, #1e293b); font-size: 15px; line-height: 1.8; font-family: inherit; }
    .we-input:focus { outline: none; border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12); }
    .we-input:disabled { opacity: 0.7; }

    .we-actions { display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap; }
    .we-hint-btn, .we-grade-btn { border-radius: 12px; padding: 11px 20px; font-size: 14px; font-weight: 700; cursor: pointer; border: 1px solid transparent; }
    .we-hint-btn { background: var(--panel, #fff); border-color: var(--border, #e2e8f0); color: var(--text, #334155); }
    .we-grade-btn { background: #2563eb; color: #fff; }
    .we-hint-btn:disabled, .we-grade-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .we-cost { display: inline-flex; align-items: center; gap: 4px; }

    .we-error { border: 1px solid #fecaca; background: #fef2f2; color: #b91c1c; border-radius: 12px; padding: 10px 14px; font-size: 13px; }
    .we-hint { border: 1px solid #fcd34d; background: #fffbeb; border-radius: 12px; padding: 12px 14px; }
    .we-hint label { display: block; font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #b45309; margin-bottom: 6px; }
    .we-hint p { margin: 0; font-size: 13.5px; line-height: 1.6; color: #78350f; white-space: pre-wrap; }

    .we-feedback { background: var(--panel, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 14px; padding: 16px 18px; display: grid; gap: 14px; }
    .we-band-head { display: grid; grid-template-columns: 120px 1fr; gap: 14px; align-items: center; }
    .we-band-overall { text-align: center; border: 2px solid #2563eb; border-radius: 14px; padding: 10px 8px; }
    .we-band-overall span { display: block; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; color: var(--muted, #64748b); }
    .we-band-overall strong { font-size: 30px; font-weight: 800; color: #2563eb; }
    .we-band-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .we-band-card { display: flex; align-items: center; justify-content: space-between; gap: 8px; border: 1px solid var(--border, #e2e8f0); border-radius: 10px; padding: 8px 10px; }
    .we-band-card span { font-size: 11.5px; color: var(--muted, #64748b); line-height: 1.35; }
    .we-band-card strong { font-size: 17px; font-weight: 800; color: var(--text, #0f172a); }

    .we-fb-section label { display: block; font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted, #64748b); margin-bottom: 6px; }
    .we-fb-section p { margin: 0; font-size: 13.5px; line-height: 1.65; color: var(--text, #334155); }
    .we-fb-section ul { margin: 0; padding-left: 18px; display: grid; gap: 5px; font-size: 13.5px; line-height: 1.6; color: var(--text, #334155); }
    .we-fb-ref { white-space: pre-wrap; }
    .we-analysis { border-top: 1px solid rgba(148, 163, 184, 0.24); padding-top: 12px; }

    .iw-analysis-live { color: #2563eb; font-weight: 700; text-transform: none; letter-spacing: 0; }
    .iw-analysis-body { margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--text, #334155); word-break: break-word; }
    .iw-analysis-h { margin: 16px 0 8px; padding-bottom: 5px; border-bottom: 1px solid rgba(37, 99, 235, 0.16); color: #1d4ed8; font-size: 14px; font-weight: 800; }
    .iw-analysis-h:first-child { margin-top: 0; }
    .iw-analysis-p { margin: 0 0 7px; }
    .iw-analysis-list { margin: 0 0 8px; padding-left: 18px; display: grid; gap: 5px; }
    .iw-analysis-list li { margin: 0; }
    .iw-analysis-quote { padding: 0 3px; border-radius: 4px; background: rgba(37, 99, 235, 0.09); color: #1e293b; font-weight: 700; }
    .iw-analysis-fix { color: #15803d; font-style: normal; font-weight: 600; }
    .iw-analysis-caret { display: inline-block; width: 7px; height: 1.05em; margin-left: 3px; vertical-align: text-bottom; background: #2563eb; border-radius: 2px; animation: weAnalysisBlink 0.9s steps(1) infinite; }
    @keyframes weAnalysisBlink { 50% { opacity: 0; } }

    body.dark-mode .we-input,
    body.dark-mode .we-card,
    body.dark-mode .we-feedback,
    body.dark-mode .we-timer,
    body.dark-mode .we-back,
    body.dark-mode .we-hint-btn { background: #1e293b; border-color: #334155; color: #e2e8f0; }
    body.dark-mode .we-error { background: rgba(220, 38, 38, 0.12); border-color: rgba(248, 113, 113, 0.4); color: #fca5a5; }
    body.dark-mode .we-hint { background: rgba(245, 158, 11, 0.12); border-color: rgba(251, 191, 36, 0.35); }
    body.dark-mode .we-hint p { color: #fde68a; }
    body.dark-mode .iw-analysis-h { color: #93c5fd; border-bottom-color: rgba(147, 197, 253, 0.2); }
    body.dark-mode .iw-analysis-quote { background: rgba(59, 130, 246, 0.18); color: #e2e8f0; }
    body.dark-mode .iw-analysis-fix { color: #86efac; }

    @media (max-width: 900px) {
        .we-body { grid-template-columns: 1fr; }
        .we-band-head { grid-template-columns: 1fr; }
        .we-band-grid { grid-template-columns: 1fr; }
        .we-input { min-height: 300px; }
    }
`;export{Le as default};
