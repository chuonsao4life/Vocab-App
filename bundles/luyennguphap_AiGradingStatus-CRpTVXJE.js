import{D as N,g as z,q as E,t as T,a6 as X,r as s,j as a,v as I,P as A}from"./index-VshC62E5.js";const b=[{state:"review",ms:5200},{state:"waiting",ms:3e3},{state:"review",ms:4200},{state:"jumping",ms:1800}],P=["Để mình đọc bài của bạn đã…","Đang soi 4 tiêu chí IELTS…","Đang chốt band và nhận xét…","Sắp xong rồi, chờ mình xíu!"],Y=`
    .aiw-card {
        --aiw-accent: #2563eb;
        --aiw-accent-soft: rgba(37, 99, 235, 0.14);
        --aiw-text: #0f172a;
        --aiw-muted: #64748b;
        --aiw-border: #e2e8f0;
        --aiw-surface: #ffffff;
        --aiw-bubble: #ffffff;
        position: relative;
        overflow: hidden;
        background:
            radial-gradient(120% 80% at 50% 0%, var(--aiw-accent-soft), transparent 60%),
            var(--aiw-surface);
        border: 1px solid var(--aiw-border);
        border-radius: 22px;
        padding: 18px 20px 18px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        text-align: center;
        box-shadow: 0 12px 40px rgba(15, 23, 42, 0.1);
    }
    .aiw-violet { --aiw-accent: #7c3aed; --aiw-accent-soft: rgba(124, 58, 237, 0.14); }
    .aiw-sky { --aiw-accent: #0284c7; --aiw-accent-soft: rgba(14, 165, 233, 0.16); }

    /* Sân khấu: thú cưng ngồi giữa, bong bóng thoại trên đầu, hào quang dưới chân. */
    .aiw-stage {
        position: relative;
        width: 100%;
        max-width: 260px;
        height: 168px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
    }
    .aiw-glow {
        position: absolute;
        left: 50%;
        bottom: 6px;
        width: 150px;
        height: 150px;
        transform: translateX(-50%);
        border-radius: 50%;
        background: radial-gradient(circle, var(--aiw-accent-soft) 0%, transparent 68%);
        animation: aiwGlow 3s ease-in-out infinite;
    }
    .aiw-shadow {
        position: absolute;
        left: 50%;
        bottom: 10px;
        width: 72px;
        height: 12px;
        transform: translateX(-50%);
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.16);
        filter: blur(2px);
        animation: aiwShadow 2.6s ease-in-out infinite;
    }
    .aiw-pet {
        position: relative;
        z-index: 2;
        margin-bottom: 14px;
        animation: aiwBob 2.6s ease-in-out infinite;
    }
    .aiw-pet canvas, .aiw-pet img { display: block; }
    .aiw-pencil {
        position: absolute;
        right: -14px;
        bottom: 22px;
        font-size: 22px;
        line-height: 1;
        transform-origin: 15% 90%;
        animation: aiwScribble 0.9s ease-in-out infinite;
        filter: drop-shadow(0 2px 2px rgba(15, 23, 42, 0.2));
    }
    .aiw-bubble {
        position: absolute;
        top: 6px;
        left: 50%;
        z-index: 3;
        transform: translateX(-50%);
        max-width: 240px;
        padding: 8px 13px;
        border-radius: 16px;
        background: var(--aiw-bubble);
        color: var(--aiw-text);
        font-size: 13px;
        font-weight: 700;
        line-height: 1.35;
        white-space: nowrap;
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.14);
        animation: aiwBubbleIn 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2);
    }
    .aiw-bubble::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: -6px;
        width: 12px;
        height: 12px;
        transform: translateX(-50%) rotate(45deg);
        background: var(--aiw-bubble);
        border-radius: 2px;
    }
    .aiw-bubble-dots {
        display: inline-flex;
        gap: 2px;
        margin-left: 4px;
        vertical-align: middle;
    }
    .aiw-bubble-dots span {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: var(--aiw-accent);
        animation: aiwDots 1.1s ease-in-out infinite;
    }
    .aiw-bubble-dots span:nth-child(2) { animation-delay: 0.18s; }
    .aiw-bubble-dots span:nth-child(3) { animation-delay: 0.36s; }
    .aiw-spark {
        position: absolute;
        z-index: 1;
        width: 8px;
        height: 8px;
        color: var(--aiw-accent);
        opacity: 0;
        animation: aiwSpark 2.8s ease-in-out infinite;
    }
    .aiw-spark::before {
        content: '✦';
        position: absolute;
        inset: 0;
        font-size: 12px;
        line-height: 8px;
    }
    .aiw-spark--a { left: 18%; bottom: 46px; }
    .aiw-spark--b { right: 16%; bottom: 70px; animation-delay: 0.7s; }
    .aiw-spark--c { left: 30%; bottom: 96px; animation-delay: 1.4s; font-size: 9px; }
    .aiw-spark--d { right: 28%; bottom: 30px; animation-delay: 2.1s; }

    .aiw-title {
        margin: 0;
        color: var(--aiw-text);
        font-size: 17px;
        font-weight: 800;
        letter-spacing: -0.01em;
    }
    .aiw-bar {
        width: 100%;
        max-width: 300px;
        height: 6px;
        border-radius: 999px;
        background: var(--aiw-border);
        overflow: hidden;
    }
    .aiw-bar span {
        display: block;
        height: 100%;
        width: 40%;
        border-radius: inherit;
        background: linear-gradient(90deg, transparent, var(--aiw-accent), transparent);
        animation: aiwSlide 1.5s ease-in-out infinite;
    }
    .aiw-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--aiw-muted);
        font-size: 12px;
        line-height: 1.5;
    }
    .aiw-elapsed {
        flex: 0 0 auto;
        padding: 2px 9px;
        border-radius: 999px;
        background: var(--aiw-accent-soft);
        color: var(--aiw-accent);
        font-weight: 800;
        font-variant-numeric: tabular-nums;
    }
    .aiw-stream {
        width: 100%;
        margin: 0;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px dashed var(--aiw-border);
        background: rgba(255, 255, 255, 0.6);
        color: #334155;
        font-size: 12px;
        line-height: 1.55;
        text-align: left;
        white-space: pre-wrap;
        word-break: break-word;
        max-height: 96px;
        overflow: hidden;
        display: flex;
        align-items: flex-end;
    }

    body.dark-mode .aiw-card {
        --aiw-text: #f8fafc;
        --aiw-muted: #94a3b8;
        --aiw-border: rgba(148, 163, 184, 0.2);
        --aiw-surface: #111b2a;
        --aiw-bubble: #1e293b;
        box-shadow: 0 12px 40px rgba(2, 8, 23, 0.4);
    }
    body.dark-mode .aiw-shadow { background: rgba(2, 8, 23, 0.6); }
    body.dark-mode .aiw-stream { background: rgba(15, 23, 42, 0.6); color: #cbd5e1; }

    @keyframes aiwBob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-6px); }
    }
    @keyframes aiwShadow {
        0%, 100% { transform: translateX(-50%) scaleX(1); opacity: 1; }
        50% { transform: translateX(-50%) scaleX(0.78); opacity: 0.6; }
    }
    @keyframes aiwGlow {
        0%, 100% { opacity: 0.75; transform: translateX(-50%) scale(1); }
        50% { opacity: 1; transform: translateX(-50%) scale(1.08); }
    }
    @keyframes aiwScribble {
        0%, 100% { transform: rotate(-18deg) translate(0, 0); }
        25% { transform: rotate(-6deg) translate(2px, 1px); }
        50% { transform: rotate(-20deg) translate(-1px, 2px); }
        75% { transform: rotate(-8deg) translate(2px, 0); }
    }
    @keyframes aiwBubbleIn {
        from { opacity: 0; transform: translateX(-50%) translateY(6px) scale(0.9); }
        to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
    }
    @keyframes aiwDots {
        0%, 100% { opacity: 0.25; transform: translateY(0); }
        50% { opacity: 1; transform: translateY(-2px); }
    }
    @keyframes aiwSpark {
        0%, 100% { opacity: 0; transform: scale(0.3) translateY(0) rotate(0deg); }
        40% { opacity: 1; transform: scale(1) translateY(-10px) rotate(40deg); }
        75% { opacity: 0.3; transform: scale(0.6) translateY(-20px) rotate(90deg); }
    }
    @keyframes aiwSlide {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(300%); }
    }
    @media (prefers-reduced-motion: reduce) {
        .aiw-pet, .aiw-shadow, .aiw-glow, .aiw-pencil, .aiw-spark, .aiw-bubble, .aiw-bubble-dots span { animation: none; }
        .aiw-bar span { animation-duration: 3s; }
    }
    @media (max-width: 480px) {
        .aiw-card { padding: 16px 14px; border-radius: 18px; }
        .aiw-stage { height: 156px; }
        .aiw-bubble { max-width: calc(100vw - 80px); white-space: normal; }
        .aiw-title { font-size: 16px; }
    }
`,_=t=>{const e=Math.floor(t/60),n=t%60;return`${e}:${String(n).padStart(2,"0")}`},B=t=>{const e=String(t||"").replace(/"[A-Za-z_]+"\s*:/g," ").replace(/[{}[\]"]/g," ").replace(/\s*,\s*/g,", ").replace(/\s+/g," ").trim();return e?e.slice(-260):""};function C({active:t,streamText:e="",title:n="AI đang chấm bài",variant:v="violet",user:i=null,statusLines:x=P,note:m="Điểm band hiện trước, phân tích chi tiết và bài mẫu chạy tiếp ngay sau."}){const o=(i==null?void 0:i.activeChatbotPetSlug)||N,g=z(i==null?void 0:i.chatbotPetStages,o),l=E(o),r=T(l),y=r&&!!X(o,"writing",g),[p,S]=s.useState(0),[h,f]=s.useState(0),[j,u]=s.useState(0);s.useEffect(()=>{if(!t||r)return;const d=setTimeout(()=>{S(c=>(c+1)%b.length)},b[p].ms);return()=>clearTimeout(d)},[t,r,p]),s.useEffect(()=>{if(!t){f(0),u(0);return}const d=setInterval(()=>{f(w=>Math.min(w+1,x.length-1))},5e3),c=setInterval(()=>{u(w=>w+1)},1e3);return()=>{clearInterval(d),clearInterval(c)}},[t]);const k=s.useMemo(()=>B(e),[e]);return a.jsxs("div",{className:`aiw-card aiw-${v}`,role:"status","aria-live":"polite",children:[a.jsxs("div",{className:"aiw-stage","aria-hidden":"true",children:[a.jsx("span",{className:"aiw-glow"}),a.jsx("span",{className:"aiw-spark aiw-spark--a"}),a.jsx("span",{className:"aiw-spark aiw-spark--b"}),a.jsx("span",{className:"aiw-spark aiw-spark--c"}),a.jsx("span",{className:"aiw-spark aiw-spark--d"}),a.jsxs("span",{className:"aiw-bubble",children:[x[h],a.jsxs("span",{className:"aiw-bubble-dots",children:[a.jsx("span",{}),a.jsx("span",{}),a.jsx("span",{})]})]},h),a.jsx("span",{className:"aiw-shadow"}),a.jsxs("div",{className:"aiw-pet",children:[r?a.jsx(I,{pet:l,stage:g,size:100,activity:"writing"}):a.jsx(A,{src:l.spritesheetUrl,state:b[p].state,size:96,style:{width:96,height:96,position:"relative"}}),!y&&a.jsx("span",{className:"aiw-pencil",children:"✏️"})]})]}),a.jsx("h3",{className:"aiw-title",children:n}),a.jsx("div",{className:"aiw-bar","aria-hidden":"true",children:a.jsx("span",{})}),a.jsxs("div",{className:"aiw-meta",children:[a.jsx("span",{className:"aiw-elapsed",children:_(j)}),m&&a.jsx("span",{children:m})]}),k&&a.jsx("p",{className:"aiw-stream",children:k}),a.jsx("style",{children:Y})]})}export{C as A};
