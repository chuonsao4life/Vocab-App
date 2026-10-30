import{a as N,r as o,j as i,A as m}from"./index-VshC62E5.js";import M,{topicHasSample as W,getPracticePath as L}from"./WritingCustomPage-UwSVMvQi.js";import B from"./WritingTopicsPage-VxayoiPN.js";import"./writingLevels-CeoP8-KS.js";import"./useCompletions-Bbf_303C.js";const h=()=>i.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[i.jsx("path",{d:"M5 12h14"}),i.jsx("path",{d:"m12 5 7 7-7 7"})]}),T=()=>i.jsxs("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[i.jsx("path",{d:"M3 3v18h18"}),i.jsx("path",{d:"m6 16 4-5 4 3 5-8"})]}),f=()=>i.jsxs("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[i.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"}),i.jsx("path",{d:"M14 2v6h6"}),i.jsx("path",{d:"M8 13h8M8 17h6"})]}),b=()=>i.jsxs("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[i.jsx("path",{d:"M12 20h9"}),i.jsx("path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"})]}),z=()=>i.jsx("svg",{width:"26",height:"26",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.5L10.5 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"})}),c=[{key:"ielts_part1",title:"Writing Task 1",accent:"#0EA5E9",icon:i.jsx(T,{})},{key:"ielts_part2",title:"Writing Task 2",accent:"#F59E0B",icon:i.jsx(f,{})},{key:"sentences",title:"Paraphrase",accent:"#8B5CF6",icon:i.jsx(b,{})}];function $(){const n=N(),[a,w]=o.useState("ielts_part1"),[t,s]=o.useState(null),[u,l]=o.useState(!1),[p,y]=o.useState("ielts_part1"),v=c.find(e=>e.key===a)||c[0],k=e=>{if(e.key==="sentences"){n("/writing/sentences");return}w(e.key)},j=(e,r)=>{s({id:e.id,title:e.title,type:r})},g=()=>s(null),_=()=>{y(a==="sentences"?"paragraph":a),l(!0)},d=()=>l(!1),C=e=>{d();const r=e.type||p;if(r==="paragraph"){n(`/writing/practice/${e.id}?mode=all`);return}if(!W(e)){n(L(e));return}s({id:e.id,title:e.title,type:r})},x=e=>{if(!t)return;const r=e==="paragraph"?"?mode=paragraph":"";n(`/writing/ielts-practice/${t.id}${r}`)};return i.jsxs("div",{className:"writing-main-page",children:[i.jsxs("div",{className:"writing-main-cards","aria-label":"Writing practice type",children:[c.map(e=>{const r=e.key===a;return i.jsxs("button",{type:"button","aria-selected":r,className:`writing-main-card ${r?"active":""}`,onClick:()=>k(e),style:{"--accent":e.accent},children:[i.jsx("span",{className:"writing-main-card__icon",children:e.icon}),i.jsx("span",{className:"writing-main-card__copy",children:i.jsx("strong",{children:e.title})}),i.jsx("span",{className:"writing-main-card__arrow",children:i.jsx(h,{})})]},e.key)}),i.jsxs("button",{type:"button",className:"writing-main-card writing-main-card--library",onClick:_,style:{"--accent":"#14B8A6"},children:[i.jsx("span",{className:"writing-main-card__icon",children:i.jsx(z,{})}),i.jsx("span",{className:"writing-main-card__copy",children:i.jsx("strong",{children:"Bài của tôi"})}),i.jsx("span",{className:"writing-main-card__arrow",children:i.jsx(h,{})})]})]}),i.jsx("section",{className:"writing-main-browser",style:{"--accent":v.accent},children:i.jsx(B,{embedded:!0,embeddedType:a,onTopicSelect:j})}),i.jsxs(m,{open:u,onClose:d,overlayClassName:"writing-mode-overlay",panelClassName:"writing-my-dialog",ariaLabel:"Bài viết của tôi",children:[i.jsx(M,{embedded:!0,initialType:p,onClose:d,onPracticeTopic:C}),!1]}),i.jsxs(m,{open:!!t,onClose:g,overlayClassName:"writing-mode-overlay",panelClassName:"writing-mode-dialog",ariaLabelledBy:"writing-mode-title",children:[i.jsxs("div",{className:"writing-mode-head",children:[i.jsxs("div",{children:[i.jsx("span",{className:"writing-mode-kicker",children:"Chọn chế độ"}),i.jsx("h2",{id:"writing-mode-title",children:t==null?void 0:t.title})]}),i.jsx("button",{className:"writing-mode-close",type:"button",onClick:g,children:"×"})]}),i.jsxs("div",{className:"writing-mode-options",children:[i.jsxs("button",{className:"writing-mode-option",type:"button",onClick:()=>x("sample"),children:[i.jsx("span",{className:"writing-mode-icon",children:i.jsx(b,{})}),i.jsxs("span",{children:[i.jsx("strong",{children:"Chép sample"}),i.jsx("small",{children:"Luyện từng câu theo bài mẫu có sẵn."})]})]}),i.jsxs("button",{className:"writing-mode-option is-accent",type:"button",onClick:()=>x("paragraph"),children:[i.jsx("span",{className:"writing-mode-icon",children:i.jsx(f,{})}),i.jsxs("span",{children:[i.jsx("strong",{children:"Viết đoạn"}),i.jsx("small",{children:"Viết bài theo bố cục đoạn và nhận chấm AI."})]})]})]})]}),i.jsx("style",{children:S})]})}const S=`
.writing-main-page {
    width: 100%;
    min-height: calc(100vh - 58px);
    padding: 20px 28px 90px;
    color: var(--text, #0f172a);
    background: var(--bg, #f8fafc);
}

.writing-main-cards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 14px;
}

.writing-main-card {
    min-height: 64px;
    display: grid;
    grid-template-columns: 46px minmax(0, 1fr) 24px;
    align-items: center;
    gap: 12px;
    padding: 13px;
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 10px;
    background: var(--panel, #ffffff);
    color: var(--text, #0f172a);
    text-align: left;
    cursor: pointer;
    transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.writing-main-card:hover,
.writing-main-card.active {
    transform: translateY(-1px);
    border-color: var(--accent);
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.writing-main-card.active {
    background: color-mix(in srgb, var(--accent) 10%, var(--panel, #ffffff));
}

.writing-main-card--library {
    border-color: color-mix(in srgb, #14B8A6 28%, var(--border, #e2e8f0));
}

.writing-main-card__icon {
    width: 46px;
    height: 46px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 9px;
    background: color-mix(in srgb, var(--accent) 15%, var(--surface-soft, #f8fafc));
    color: var(--accent);
}

.writing-main-card__copy {
    display: flex;
    align-items: center;
    min-width: 0;
}

.writing-main-card__copy strong {
    font-size: 15px;
    font-weight: 900;
    line-height: 1.25;
    color: var(--text, #0f172a);
}

.writing-main-card__arrow {
    color: var(--text-light, #64748b);
}

.writing-main-card.active .writing-main-card__arrow {
    color: var(--accent);
}

.writing-main-browser {
    display: grid;
    gap: 10px;
}

.writing-mode-overlay {
    position: fixed;
    inset: 0;
    z-index: 1300;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(15, 23, 42, 0.44);
    backdrop-filter: blur(6px);
}

.writing-mode-dialog {
    width: min(560px, 100%);
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 12px;
    box-shadow: 0 24px 70px rgba(15, 23, 42, 0.22);
    overflow: hidden;
}

.writing-mode-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 20px 22px 14px;
    border-bottom: 1px solid var(--border, #e2e8f0);
}

.writing-mode-kicker {
    display: block;
    color: var(--text-light, #64748b);
    font-size: 12px;
    font-weight: 900;
    text-transform: uppercase;
    margin-bottom: 4px;
}

.writing-mode-head h2 {
    margin: 0;
    color: var(--text, #0f172a);
    font-size: 20px;
    line-height: 1.3;
    font-weight: 900;
}

.writing-mode-close {
    width: 34px;
    height: 34px;
    border: 1px solid var(--border, #e2e8f0);
    background: var(--surface-soft, #f8fafc);
    border-radius: 8px;
    color: var(--text-light, #64748b);
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
}

.writing-mode-options {
    display: grid;
    gap: 12px;
    padding: 18px;
}

.writing-my-dialog {
    width: min(1120px, calc(100vw - 32px));
    max-height: min(86vh, 820px);
    overflow: hidden;
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 14px;
    box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
}

.writing-my-tabs {
    display: flex;
    gap: 8px;
    padding: 14px 18px 0;
    flex-wrap: wrap;
}

.writing-my-tab {
    min-height: 34px;
    padding: 0 13px;
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 999px;
    background: var(--surface-soft, #f8fafc);
    color: var(--text-light, #64748b);
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
}

.writing-my-tab.active {
    background: rgba(20, 184, 166, 0.12);
    border-color: rgba(20, 184, 166, 0.4);
    color: #0f766e;
}

.writing-my-body {
    padding: 16px 18px 18px;
}

.writing-my-list {
    display: grid;
    gap: 10px;
    max-height: min(420px, 58vh);
    overflow-y: auto;
    padding-right: 4px;
}

.writing-my-topic {
    display: grid;
    gap: 5px;
    width: 100%;
    padding: 13px 14px;
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 10px;
    background: var(--surface-soft, #f8fafc);
    color: var(--text, #0f172a);
    text-align: left;
    cursor: pointer;
    font-family: inherit;
    transition: border-color 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}

.writing-my-topic:hover {
    transform: translateY(-1px);
    border-color: rgba(20, 184, 166, 0.42);
    box-shadow: 0 10px 24px rgba(20, 184, 166, 0.12);
}

.writing-my-topic strong {
    font-size: 14px;
    line-height: 1.35;
    font-weight: 900;
}

.writing-my-topic small,
.writing-my-state {
    color: var(--text-light, #64748b);
    font-size: 12px;
    line-height: 1.45;
}

.writing-my-state {
    padding: 28px 12px;
    text-align: center;
}

.writing-mode-option {
    display: grid;
    grid-template-columns: 44px 1fr;
    gap: 12px;
    align-items: center;
    width: 100%;
    padding: 14px;
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 10px;
    background: var(--surface-soft, #f8fafc);
    color: var(--text, #0f172a);
    text-align: left;
    cursor: pointer;
    font-family: inherit;
    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.writing-mode-option:hover {
    transform: translateY(-1px);
    border-color: #fb923c;
    box-shadow: 0 10px 24px rgba(249, 115, 22, 0.16);
}

.writing-mode-option.is-accent {
    background: #fff7ed;
    border-color: #fed7aa;
}

.writing-mode-icon {
    width: 44px;
    height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 9px;
    background: #ffedd5;
    color: #ea580c;
}

.writing-mode-option strong {
    display: block;
    font-size: 15px;
    font-weight: 900;
    margin-bottom: 3px;
}

.writing-mode-option small {
    display: block;
    color: var(--text-light, #64748b);
    font-size: 12px;
    line-height: 1.45;
}

body.dark-mode .writing-main-page {
    background: var(--bg, #0f172a);
}

body.dark-mode .writing-main-card,
body.dark-mode .writing-mode-dialog,
body.dark-mode .writing-mode-close,
body.dark-mode .writing-mode-option,
body.dark-mode .writing-my-tab,
body.dark-mode .writing-my-topic {
    background: #1e293b;
    border-color: #334155;
}

body.dark-mode .writing-main-card.active {
    background: color-mix(in srgb, var(--accent) 16%, #1e293b);
}

body.dark-mode .writing-mode-option.is-accent {
    background: rgba(249, 115, 22, 0.14);
    border-color: rgba(251, 146, 60, 0.36);
}

body.dark-mode .writing-my-tab.active {
    background: rgba(20, 184, 166, 0.18);
    border-color: rgba(45, 212, 191, 0.42);
    color: #5eead4;
}

@media (max-width: 900px) {
    .writing-main-cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 768px) {
    .writing-main-page {
        min-height: calc(100vh - 50px);
        padding: 14px 12px 92px;
    }
    .writing-main-card {
        min-height: 46px;
        grid-template-columns: minmax(0, 1fr) 18px;
        gap: 6px;
        padding: 9px 10px;
    }
    .writing-main-card__icon {
        display: none;
    }
    .writing-main-card__copy strong {
        font-size: 13px;
    }
    .writing-mode-head {
        padding: 16px;
    }
    .writing-mode-options {
        padding: 14px;
    }
}

@media (max-width: 520px) {
    .writing-main-cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }
}
`;export{$ as default};
