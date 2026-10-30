import{f as Qe,y as Je,a as Ze,r as s,B as X,j as e,L as et,z as ne,C as Ae,d as Ie,m as Ee,w as tt}from"./index-VshC62E5.js";import{r as at,a as Re}from"./renderAiRichText-DAnwssBH.js";import{A as nt}from"./AiGradingStatus-CRpTVXJE.js";const Fe="writing_show_sample_answer_hint",re=5;function pt({user:rt,setUser:se}){const{topicId:ie}=Qe(),[le]=Je(),q=Ze(),pe=s.useRef(null),[T,Pe]=s.useState(null),[h,Be]=s.useState([]),[w,Q]=s.useState(0),[j,M]=s.useState(""),[He,J]=s.useState(!0),[b,D]=s.useState(!1),[Z,W]=s.useState(null),[m,Me]=s.useState(()=>{try{return localStorage.getItem("wp_reverse_mode")==="true"}catch{return!1}}),[i,u]=s.useState(null),[de,L]=s.useState(!1),[ce,_]=s.useState(""),[c,De]=s.useState(()=>{try{return localStorage.getItem(Fe)!=="false"}catch{return!0}}),[We,E]=s.useState(""),[Le,$]=s.useState(!1),[N,R]=s.useState(null),[v,ee]=s.useState({}),[_e,xe]=s.useState(!1),[G,$e]=s.useState({total:0,avgScore:0}),[me,y]=s.useState(new Set),[fe,F]=s.useState(!1),[K,S]=s.useState(0),[be,C]=s.useState(new Set),[he,z]=s.useState(0),[we,k]=s.useState({}),f=s.useRef(null),d=s.useRef(null),[V,A]=s.useState(0),Y=s.useRef(!1),ue=le.get("mode")==="all",ge=()=>{y(new Set),F(!1),S(0),C(new Set),z(0),k({})},Ge=()=>{const t=!c;De(t);try{localStorage.setItem(Fe,String(t))}catch{}t||(ge(),L(!1),_(""))};s.useEffect(()=>{J(!0),X.getPracticeInfo(ie).then(t=>{var r;const a=t.data;Pe(a.topic);const o=(((r=a.topic)==null?void 0:r.sentences)||[]).sort((p,x)=>(p.orderIndex||0)-(x.orderIndex||0));Be(o),a.sentenceScores&&ee(a.sentenceScores);const n=parseInt(le.get("sentence"));!isNaN(n)&&n>=0?Q(n):Q(a.currentIndex||0),J(!1)}).catch(()=>J(!1))},[ie]);const l=h[w],te=(l?m?l.vietnameseText:l.referenceTranslation:"").replace(/[.!?]+$/,""),ve=te?[...te.matchAll(/\S+/g)]:[],P=ve.map(t=>t[0]),ae=ve.map(t=>({start:t.index??0,end:(t.index??0)+t[0].length})),ye=t=>{const a=t.replace(/[^\p{L}\p{N}]/gu,"");return a.length>0?a.length:t.length},ke=t=>me.has(t)||be.has(t);s.useEffect(()=>{c||ge()},[c,l==null?void 0:l.id]);const je=t=>t.toLowerCase().replace(/[''`]/g,""),Ke=t=>{if(!c){C(new Set),z(0);return}if(!l||!t){C(new Set),z(0);return}const a=te;if(!a){C(new Set),z(0);return}const o=je(t),n=je(a);let r=0,p=0;for(;r<o.length&&p<n.length&&o[r]===n[p];)r++,p++;let x=0,I=0;for(let g=0;g<a.length&&I<p;g++)/[''`]/.test(a[g])||I++,x=g+1;z(x);const O=new Set;for(let g=0;g<ae.length&&x>=ae[g].end;g++)O.add(g);C(O)},Ve=t=>{const a=ae[t];return!a||he<=a.start?0:Math.min(he-a.start,a.end-a.start)},Ye=t=>{const a=ye(t);return a<=1?a:Math.floor(a/2)},Ne=t=>{if(i||!c)return;const a=P[t],o=we[t]||0;if(me.has(t))y(n=>{const r=new Set(n);return r.delete(t),r}),k(n=>{const r={...n};return delete r[t],r}),S(n=>Math.max(0,n-1));else if(o>0)y(n=>{const r=new Set(n);return r.add(t),r}),k(n=>{const r={...n};return delete r[t],r});else{const n=Ye(a);n<=0||n>=a.length?y(r=>{const p=new Set(r);return p.add(t),p}):k(r=>({...r,[t]:n})),S(r=>r+1)}},Ue=()=>{i||!c||(fe?(F(!1),y(new Set),k({}),S(0)):(F(!0),y(new Set(P.map((t,a)=>a))),k({}),S(P.length)))},Se=async()=>{var t;if(se)try{const a=await tt.me();se(((t=a.data)==null?void 0:t.user)||a.data)}catch{}},Ce=()=>{Y.current=!0,setTimeout(()=>{Y.current=!1},400),A(5),d.current=setInterval(()=>{A(t=>t<=1?(clearInterval(d.current),d.current=null,0):t-1)},1e3),f.current=setTimeout(()=>{U()},5e3)},ze=async()=>{if(!j.trim()||b||!l)return;let t=j.trim();t=t.charAt(0).toUpperCase()+t.slice(1),/[.!?]$/.test(t)||(t+="."),M(t),D(!0),W("regular"),u(null),E("");const a=0;try{const n=(await X.submitTranslation(l.id,t,m?"reverse":"normal",K)).data||{},r=n.accuracyScore??0,p=n.coinsEarned??0,x=n.expGained??0;u({accuracy:r,suggestion:n.aiSuggestion??"",improvements:Array.isArray(n.aiImprovements)?n.aiImprovements:[],comment:n.aiComment??"",coinsEarned:p,expGained:x,revealPenalty:a});const I=v[l.id]||0;r>I&&ee(O=>({...O,[l.id]:r})),r>=70?Ie():Ee(),(p>0||x>0)&&(R({coins:p,exp:x,penalty:a>0?a:0}),setTimeout(()=>R(null),3e3)),r===100&&Ce(),await Se()}catch{u({accuracy:0,suggestion:"",improvements:[],comment:"Lỗi kết nối. Thử lại sau."})}D(!1),W(null)},Te=async()=>{if(!j.trim()||b||!l)return;let t=j.trim();t=t.charAt(0).toUpperCase()+t.slice(1),/[.!?]$/.test(t)||(t+="."),M(t),D(!0),W("ai"),u(null),E("");try{const o={coins:0,exp:0};await X.submitTranslationStream(l.id,t,m?"reverse":"normal",K,{onStart:()=>E(""),onChunk:n=>{E(r=>`${r}${n||""}`.slice(-2800))},onResult:n=>{const r=(n==null?void 0:n.accuracy)??0;u({accuracy:r,suggestion:(n==null?void 0:n.suggestion)??"",improvements:Array.isArray(n==null?void 0:n.improvements)?n.improvements:[],comment:(n==null?void 0:n.comment)??"",coinsEarned:o.coins,expGained:o.exp,revealPenalty:0});const p=v[l.id]||0;r>p&&ee(x=>({...x,[l.id]:r})),r>=70?Ie():Ee(),r===100&&Ce()},onReward:n=>{o.coins=(n==null?void 0:n.coins)??(n==null?void 0:n.coinsEarned)??0,o.exp=(n==null?void 0:n.exp)??(n==null?void 0:n.expGained)??0,u(r=>r&&{...r,coinsEarned:o.coins,expGained:o.exp}),(o.coins>0||o.exp>0)&&(R({coins:o.coins,exp:o.exp,penalty:0}),setTimeout(()=>R(null),3e3))},onError:n=>{u({accuracy:0,suggestion:"",improvements:[],comment:(n==null?void 0:n.message)||"Không thể chấm AI lúc này.",coinsEarned:0,expGained:0,revealPenalty:0})}}),await Se()}catch{u({accuracy:0,suggestion:"",improvements:[],comment:"Lỗi kết nối. Thử lại sau."})}D(!1),W(null)},B=t=>{t<0||t>=h.length||(Q(t),M(""),u(null),L(!1),_(""),E(""),y(new Set),F(!1),S(0),C(new Set),z(0),k({}),A(0),f.current&&(clearTimeout(f.current),f.current=null),d.current&&(clearInterval(d.current),d.current=null),setTimeout(()=>{var a;return(a=pe.current)==null?void 0:a.focus()},100))},U=()=>{if(R(null),w<h.length-1)B(w+1);else if(ue){const t=Object.values(v),a=t.length>0?Math.round(t.reduce((o,n)=>o+n,0)/t.length):0;$e({total:h.length,avgScore:a}),xe(!0)}else q(-1)},Oe=async()=>{if(l)try{const t=await X.getHint(l.id);_(t.data.hint||"Không có gợi ý"),L(!0)}catch{_("Không thể tải gợi ý."),L(!0)}},Xe=t=>{if(t.key===" "&&t.ctrlKey){if(t.preventDefault(),i||!c)return;for(let a=0;a<P.length;a++)if(!ke(a)){Ne(a);break}return}if(t.key==="Enter"&&t.ctrlKey&&!t.shiftKey){t.preventDefault(),t.stopPropagation(),i||Te();return}if(t.key==="Enter"&&!t.shiftKey)if(t.preventDefault(),t.stopPropagation(),i){if(Y.current)return;A(0),f.current&&(clearTimeout(f.current),f.current=null),d.current&&(clearInterval(d.current),d.current=null),U()}else ze()};s.useEffect(()=>{if(!i)return;const t=a=>{if(a.key==="Enter"&&!a.shiftKey&&!a.ctrlKey){if(Y.current)return;a.preventDefault(),A(0),f.current&&(clearTimeout(f.current),f.current=null),d.current&&(clearInterval(d.current),d.current=null),U()}};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[i,w,h.length]);const H=t=>t>=80?"#16a34a":t>=50?"#f59e0b":"#ef4444",qe=t=>{var o;if(t===w)return"wp-dot active";const a=(o=h[t])==null?void 0:o.id;return a&&v[a]?"wp-dot done":"wp-dot"};return He?e.jsxs("div",{className:"wp-loading",children:[e.jsx(et,{label:"Đang tải bài luyện viết..."}),e.jsx("style",{children:oe})]}):_e?e.jsxs("div",{className:"wp-page",children:[e.jsxs("div",{className:"wp-complete",children:[e.jsx("div",{style:{fontSize:64},children:G.avgScore>=70?"🎉":"💪"}),e.jsx("h2",{children:"Hoàn thành!"}),e.jsx("p",{className:"wp-complete-sub",children:T==null?void 0:T.title}),e.jsxs("div",{className:"wp-complete-stats",children:[e.jsxs("div",{children:[e.jsx("span",{style:{color:"#8B5CF6",fontSize:28,fontWeight:800},children:G.total}),e.jsx("br",{}),e.jsx("small",{children:"Tổng câu"})]}),e.jsxs("div",{children:[e.jsx("span",{style:{color:H(G.avgScore),fontSize:28,fontWeight:800},children:G.avgScore}),e.jsx("br",{}),e.jsx("small",{children:"Điểm TB"})]})]}),e.jsx("button",{className:"wp-complete-btn primary",onClick:()=>{xe(!1),B(0)},children:"🔄 Làm lại"}),e.jsx("button",{className:"wp-complete-btn",onClick:()=>q("/writing/sentences"),children:"← Quay lại"})]}),e.jsx("style",{children:oe})]}):e.jsxs("div",{className:"wp-page",children:[e.jsxs("div",{className:"wp-header",children:[e.jsxs("button",{className:"wp-back",onClick:()=>q(-1),children:["<-"," Danh sách"]}),e.jsxs("div",{className:"wp-header-info",children:[e.jsx("h1",{children:(T==null?void 0:T.title)||"Luyện viết"}),e.jsxs("span",{children:["Câu ",w+1," / ",h.length]})]}),e.jsxs("div",{className:"wp-header-tools",children:[e.jsxs("div",{className:"wp-coin-display",children:[e.jsxs("span",{className:"wp-coin-amount",children:["-",re]}),e.jsx("span",{className:"wp-coin-icon",children:e.jsx(ne,{size:18})}),e.jsx("span",{className:"wp-coin-penalty",children:"Nộp thường miễn phí"})]}),e.jsx("button",{type:"button",className:`wp-sample-toggle ${c?"active":""}`,onClick:Ge,title:c?"Ẩn câu mẫu và gợi ý":"Hiện câu mẫu và gợi ý",children:c?"Ẩn gợi ý":"Hiện gợi ý"}),e.jsxs("button",{type:"button",className:"wp-mode-toggle",onClick:()=>{const t=!m;Me(t),y(new Set),F(!1),S(0),C(new Set),z(0),k({});try{localStorage.setItem("wp_reverse_mode",String(t))}catch{}},title:m?"Đang: EN->VN. Nhấn để chuyển":"Đang: VN->EN. Nhấn để chuyển","aria-pressed":m,children:[e.jsx("span",{className:`wp-mode-label ${m?"":"active"}`,children:"VN->EN"}),e.jsx("div",{className:`wp-mode-switch ${m?"on":""}`,children:e.jsx("div",{className:"wp-mode-knob"})}),e.jsx("span",{className:`wp-mode-label ${m?"active":""}`,children:"EN->VN"})]}),e.jsx("button",{className:"wp-view-all-btn",onClick:()=>$(!0),title:"Xem tất cả câu",children:"Tất cả"})]})]}),e.jsx("div",{className:"wp-dots",children:h.map((t,a)=>{const o=v[t.id];return e.jsxs("button",{type:"button",className:"wp-dot-wrap ui-reset-button",onClick:()=>B(a),"aria-label":`Đi tới câu ${a+1}`,children:[e.jsx("div",{className:qe(a)}),o>0&&e.jsx("span",{className:"wp-dot-score",style:{color:H(o)},children:o})]},a)})}),l&&e.jsxs("div",{className:`wp-split-layout ${i||b?"has-feedback":""}`,children:[e.jsx("div",{className:"wp-left",children:e.jsxs("div",{className:"wp-main",children:[e.jsxs("div",{className:"wp-question",children:[e.jsx("span",{className:"wp-label",children:m?"Dịch sang tiếng Việt:":"Dịch sang tiếng Anh:"}),e.jsx("p",{className:"wp-vi-text",children:m?l.referenceTranslation:l.vietnameseText})]}),c&&e.jsxs("div",{className:"wp-masked-section",children:[e.jsxs("div",{className:"wp-masked-header",children:[e.jsx("span",{className:"wp-masked-label",children:m?"Câu mẫu tiếng Việt (gõ đúng để mở từ):":"Câu mẫu tiếng Anh (viết đúng để mở từ):"}),e.jsx("button",{className:"wp-reveal-all-btn",onClick:Ue,disabled:!!i,children:fe?"Ẩn":"Hiện tất cả"})]}),e.jsx("div",{className:"wp-masked-row",children:P.map((t,a)=>{const o=ke(a),n=we[a]||0,r=o?0:Ve(a),p=Math.max(n,r),x=!o&&p>0,I=be.has(a)?"auto-revealed":o?"revealed":x?"partial-revealed":"";return e.jsx("button",{className:`wp-mask-btn ${I}`,onClick:()=>Ne(a),disabled:!!i,children:o?e.jsx("span",{className:"wp-mask-word",children:t}):x?e.jsxs("span",{className:"wp-mask-partial",children:[e.jsx("span",{className:"wp-mask-revealed-chars",children:t.slice(0,p)}),e.jsx("span",{className:"wp-mask-hidden-chars",children:"*".repeat(Math.max(0,t.length-p))})]}):e.jsxs(e.Fragment,{children:[e.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("path",{d:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),e.jsx("span",{className:"wp-mask-hidden",children:"*".repeat(ye(t))})]})},a)})}),K>0&&!i&&e.jsxs("p",{className:"wp-masked-warning",children:["Đã mở ",K," từ gợi ý"]})]}),c&&(de&&ce?e.jsxs("div",{className:"wp-hint",children:["💡 ",ce]}):!de&&e.jsx("button",{className:"wp-hint-btn",onClick:Oe,children:"💡 Xem gợi ý"})),e.jsx("textarea",{ref:pe,className:"wp-input",value:j,onChange:t=>{const a=t.target.value;M(a),c&&Ke(a)},onKeyDown:Xe,placeholder:m?"Nhập bản dịch tiếng Việt...":"Nhập bản dịch tiếng Anh...",rows:3,disabled:b||!!i,autoFocus:!0}),!i&&e.jsxs("div",{className:"wp-submit-row",children:[e.jsx("button",{className:"wp-submit wp-submit-regular",onClick:ze,disabled:!j.trim()||b,children:b&&Z==="regular"?"Đang nộp...":"Nộp (Enter)"}),e.jsx("button",{className:"wp-submit wp-submit-ai",onClick:Te,disabled:!j.trim()||b,children:b&&Z==="ai"?"AI đang chấm...":e.jsxs("span",{className:"wp-cost-label",children:["AI chấm"," (-",re,e.jsx(ne,{size:14}),")"]})})]}),i&&e.jsxs("div",{className:"wp-nav",children:[e.jsx("button",{className:"wp-nav-btn",onClick:()=>B(w-1),disabled:w===0,children:"← Câu trước"}),V>0?e.jsxs("button",{className:"wp-nav-btn wp-countdown-btn",onClick:()=>{A(0),f.current&&(clearTimeout(f.current),f.current=null),d.current&&(clearInterval(d.current),d.current=null)},children:["⏸ Tạm dừng (",V,"s)"]}):null,e.jsx("button",{className:"wp-nav-btn primary",onClick:U,children:w<h.length-1?"Câu tiếp (Enter) →":"✓ Hoàn thành"})]}),e.jsxs("div",{className:"wp-hints-bar",children:[c&&e.jsxs("div",{className:"wp-hint-item",children:[e.jsx("kbd",{children:"Ctrl"}),"+",e.jsx("kbd",{children:"Space"})," ",e.jsx("span",{children:"Hiện gợi ý từ tiếp theo"})]}),e.jsxs("div",{className:"wp-hint-item",children:[e.jsx("kbd",{children:"Enter"})," ",e.jsx("span",{children:"Nộp thường / Câu tiếp"})]}),e.jsxs("div",{className:"wp-hint-item wp-hint-ai",children:[e.jsx("kbd",{children:"Ctrl"}),"+",e.jsx("kbd",{children:"Enter"})," ",e.jsxs("span",{className:"wp-cost-label",children:["AI chấm bài viết"," (-",re,e.jsx(ne,{size:13}),")"]})]})]})]})}),(i||b)&&e.jsx("div",{className:"wp-right",children:b&&!i&&Z==="ai"?e.jsx(nt,{active:b,streamText:We,title:"AI đang chấm bài viết",variant:"violet"}):b&&!i?e.jsx("div",{className:"wp-feedback wp-submit-status",children:e.jsx("div",{className:"wp-fb-comment",children:"Đang nộp thường và tính điểm theo phần trăm hoàn thành câu..."})}):e.jsxs("div",{className:"wp-feedback",children:[e.jsxs("div",{className:"wp-score",style:{borderColor:H(i.accuracy)},children:[e.jsx("span",{className:"wp-score-num",style:{color:H(i.accuracy)},children:i.accuracy}),e.jsx("span",{className:"wp-score-label",children:"điểm"}),v[l.id]>0&&e.jsxs("span",{className:"wp-best-score",children:["🏆 Best: ",v[l.id]]})]}),i.coinsEarned>0&&e.jsxs("div",{className:"wp-fb-coins",children:[e.jsx("span",{className:"wp-fb-coins-icon",children:e.jsx(Ae,{size:18})}),e.jsxs("span",{className:"wp-fb-coins-amount",children:["+",i.coinsEarned]})]}),!1,i.suggestion&&e.jsxs("div",{className:"wp-fb-section",children:[e.jsx("label",{children:"✅ Gợi ý sửa:"}),e.jsx("p",{className:"wp-fb-suggestion",children:at(i.suggestion,{fallbackOptions:{boldStyle:{color:"#16a34a",fontWeight:700},strikeStyle:{color:"#dc2626"}}})})]}),i.improvements.length>0&&e.jsxs("div",{className:"wp-fb-section",children:[e.jsx("label",{children:"📝 Chi tiết lỗi:"}),e.jsx("ul",{className:"wp-fb-list",children:i.improvements.map((t,a)=>e.jsx("li",{children:Re(t)},a))})]}),i.comment&&e.jsxs("div",{className:"wp-fb-section",children:[e.jsx("label",{children:"💬 Nhận xét:"}),e.jsx("p",{className:"wp-fb-comment",children:Re(i.comment)})]}),V>0&&e.jsxs("div",{className:"wp-fb-countdown",children:["⏳ Tự động chuyển câu sau ",V,"s..."]})]})})]}),N&&e.jsxs("div",{className:"wp-reward-toast",children:[N.exp>0&&e.jsxs("div",{className:"wp-reward-item",children:["⭐ +",N.exp," EXP"]}),N.coins>0&&e.jsxs("div",{className:"wp-reward-item wp-coin",style:{display:"inline-flex",alignItems:"center",gap:8},children:[e.jsx(Ae,{size:16})," ",e.jsxs("span",{children:["+",N.coins]})]}),N.penalty>0&&e.jsxs("div",{className:"wp-reward-item wp-penalty",children:["(-",N.penalty," từ xem)"]})]}),Le&&e.jsx("div",{className:"wp-popup-overlay",onClick:()=>$(!1),children:e.jsxs("div",{className:"wp-popup",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"wp-popup-header",children:[e.jsx("h3",{children:"📖 Tất cả câu trong đoạn"}),e.jsx("button",{className:"wp-popup-close",onClick:()=>$(!1),children:"✕"})]}),e.jsx("div",{className:"wp-popup-body",children:e.jsx("div",{className:"wp-paragraph",children:h.map((t,a)=>{const o=v[t.id];return e.jsxs("span",{className:`wp-paragraph-sentence ${a===w?"current":""} ${o>0?"done":""}`,onClick:()=>{B(a),$(!1)},children:[e.jsx("span",{className:"wp-paragraph-num",children:a+1}),t.vietnameseText,o>0&&e.jsxs("span",{className:"wp-paragraph-score",style:{color:H(o)},children:["(",o,"đ)"]})," "]},t.id)})})})]})}),e.jsx("style",{children:oe})]})}const oe=`
    .wp-loading {
        display: flex; align-items: center; justify-content: center; min-height: 60vh;
    }
    .wp-spinner {
        width: 40px; height: 40px; border: 3px solid #e2e8f0; border-top-color: #8B5CF6;
        border-radius: 50%; animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .wp-page {
        max-width: 1100px;
        margin: 0 auto;
        padding: 24px 20px 100px;
    }

    /* Split layout */
    .wp-split-layout {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }
    .wp-split-layout.has-feedback {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        align-items: start;
    }
    .wp-left { min-width: 0; }
    .wp-right { min-width: 0; }

    @media (max-width: 900px) {
        .wp-split-layout.has-feedback {
            grid-template-columns: 1fr;
        }
        .wp-main,
        .wp-feedback {
            position: static;
            top: auto;
        }
    }

    /* Header */
    .wp-header {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 16px;
        flex-wrap: wrap;
    }
    .wp-back {
        background: linear-gradient(135deg, #ffffff, #f8fafc);
        border: 1px solid #dbe4f0;
        border-radius: 12px;
        padding: 9px 12px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        color: var(--text, #1e293b);
        transition: all 0.18s ease;
        font-size: 13px;
        font-weight: 700;
        box-shadow: 0 8px 16px rgba(15, 23, 42, 0.08);
        white-space: nowrap;
    }
    .wp-back:hover { border-color: #8B5CF6; color: #8B5CF6; transform: translateY(-1px); }
    .wp-header-info { flex: 1; min-width: 0; }
    .wp-header-info h1 { font-size: 18px; font-weight: 700; color: var(--text, #1e293b); margin: 0 0 2px; }
    .wp-header-info span { font-size: 13px; color: var(--text-light, #64748b); }
    .wp-header-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-left: auto; justify-content: flex-end; }

    /* Reverse Mode Toggle */
    .wp-mode-toggle {
        display: flex; align-items: center; gap: 6px; cursor: pointer;
        user-select: none; padding: 4px 8px; border-radius: 20px;
        background: var(--panel, white); border: 1px solid #dbe4f0;
        transition: all 0.2s;
    }
    .wp-mode-toggle:hover { border-color: #8B5CF6; }
    .wp-mode-label { font-size: 11px; opacity: 0.5; transition: opacity 0.2s; font-weight: 700; }
    .wp-mode-label.active { opacity: 1; }
    .wp-mode-switch {
        width: 36px; height: 20px; border-radius: 10px; background: #cbd5e1;
        position: relative; transition: background 0.3s;
    }
    .wp-mode-switch.on { background: #8B5CF6; }
    .wp-mode-knob {
        width: 16px; height: 16px; border-radius: 50%; background: white;
        position: absolute; top: 2px; left: 2px; transition: transform 0.3s;
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
    }
    .wp-mode-switch.on .wp-mode-knob { transform: translateX(16px); }
    /* Coin display */
    .wp-coin-display {
        display: flex; align-items: center; gap: 4px;
        background: linear-gradient(135deg, #fef3c7, #fde68a);
        border: 1px solid #fbbf24;
        border-radius: 20px; padding: 6px 10px;
        font-weight: 700; font-size: 13px; color: #92400e;
    }
    .wp-coin-icon { display: inline-flex; align-items: center; }
    .wp-coin-amount { }
    .wp-coin-penalty { font-size: 12px; color: #dc2626; font-weight: 600; }
    .wp-cost-label { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }

    .wp-sample-toggle {
        background: var(--panel, white);
        border: 1px solid #dbe4f0;
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 700;
        color: var(--text, #1e293b);
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
    }
    .wp-sample-toggle.active {
        border-color: #8B5CF6;
        color: #6d28d9;
        background: #f5f3ff;
    }
    .wp-sample-toggle:hover {
        border-color: #8B5CF6;
        color: #6d28d9;
        transform: translateY(-1px);
    }

    /* View All button */
    .wp-view-all-btn {
        background: var(--panel, white); border: 1px solid #dbe4f0; border-radius: 10px;
        padding: 8px 12px; font-size: 12px; font-weight: 700; color: var(--text, #1e293b);
        cursor: pointer; transition: all 0.2s; white-space: nowrap;
    }
    .wp-view-all-btn:hover { border-color: #8B5CF6; color: #8B5CF6; transform: translateY(-1px); }

    /* Progress dots */
    .wp-dots {
        display: flex; gap: 4px; flex-wrap: wrap; width: 100%; margin-bottom: 20px;
    }
    .wp-dot-wrap {
        display: flex; flex-direction: column; align-items: center; gap: 2px; cursor: pointer;
    }
    .wp-dot {
        width: 24px; height: 6px; border-radius: 3px; background: var(--border, #e2e8f0);
        transition: all 0.2s; flex-shrink: 0;
    }
    .wp-dot.active { background: #8B5CF6; transform: scaleY(1.3); }
    .wp-dot.done { background: #22c55e; }
    .wp-dot-wrap:hover .wp-dot { background: #a78bfa; }
    .wp-dot-score { font-size: 9px; font-weight: 700; line-height: 1; }

    /* Main card */
    .wp-main {
        background: var(--panel, white); border: 2px solid var(--border, #e2e8f0);
        border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 16px;
        position: sticky; top: 20px;
    }
    .wp-question { }
    .wp-label {
        font-size: 13px; font-weight: 600; color: var(--text-light, #64748b);
        text-transform: uppercase; letter-spacing: 0.5px;
    }
    .wp-vi-text {
        font-size: 20px; font-weight: 700; color: var(--text, #1e293b);
        margin: 8px 0 0; line-height: 1.5;
    }

    /* Masked sentence section */
    .wp-masked-section {
        border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 12px;
        padding: 12px 14px;
        background: var(--bg, #f8fafc);
    }
    .wp-masked-header {
        display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;
    }
    .wp-masked-label {
        font-size: 13px; font-weight: 600; color: var(--text-light, #64748b);
    }
    .wp-reveal-all-btn {
        background: none; border: 1.5px solid #fbbf24; border-radius: 8px;
        padding: 4px 10px; font-size: 12px; font-weight: 600; color: #92400e;
        cursor: pointer; transition: all 0.15s; background: #fffbeb;
    }
    .wp-reveal-all-btn:hover:not(:disabled) { background: #fef3c7; }
    .wp-reveal-all-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .wp-masked-row {
        display: flex; flex-wrap: wrap; gap: 5px;
    }
    .wp-mask-btn {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 5px 8px; border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 7px; background: var(--panel, white);
        cursor: pointer; font-size: 13px; color: var(--text-light, #64748b);
        transition: all 0.15s;
    }
    .wp-mask-btn:hover:not(:disabled) { border-color: #93c5fd; background: #eff6ff; }
    .wp-mask-btn:disabled { cursor: default; }
    .wp-mask-btn.revealed { border-color: #fbbf24; background: #fffbeb; color: #92400e; }
    .wp-mask-btn.auto-revealed { border-color: #22c55e; background: #f0fdf4; color: #15803d; animation: wpAutoReveal 0.3s ease; }
    @keyframes wpAutoReveal { from { transform: scale(1.1); background: #bbf7d0; } to { transform: scale(1); background: #f0fdf4; } }
    .wp-mask-hidden { font-family: var(--font-mono, 'SFMono-Regular', Consolas, monospace); letter-spacing: 2px; font-weight: 700; }
    .wp-mask-word { font-weight: 700; }
    .wp-mask-btn.revealed .wp-mask-word { color: #b45309; }
    .wp-mask-btn.auto-revealed .wp-mask-word { color: #15803d; }
    .wp-mask-btn.partial-revealed { border-color: #86efac; background: #f0fdf4; }
    .wp-mask-partial { display: inline-flex; align-items: baseline; font-weight: 700; }
    .wp-mask-revealed-chars { color: #15803d; }
    .wp-mask-hidden-chars { font-family: var(--font-mono, 'SFMono-Regular', Consolas, monospace); letter-spacing: 2px; color: #94a3b8; font-weight: 700; }
    .wp-masked-warning {
        font-size: 12px; color: #dc2626; margin: 8px 0 0; text-align: center; font-weight: 600;
    }

    /* Hint */
    .wp-hint {
        background: #fffbeb; border: 1px solid #fed7aa; border-radius: 10px;
        padding: 10px 14px; font-size: 13px; color: #92400e; line-height: 1.4;
    }
    .wp-hint-btn {
        background: none; border: none; color: var(--text-light, #94a3b8);
        font-size: 13px; cursor: pointer; padding: 0; text-align: left;
    }
    .wp-hint-btn:hover { color: #f59e0b; }

    /* Input */
    .wp-input {
        width: 100%; border: 2px solid var(--border, #e2e8f0); border-radius: 12px;
        padding: 14px; font-size: 16px; line-height: 1.6; color: var(--text, #1e293b);
        resize: none; outline: none; transition: border-color 0.2s; background: var(--bg, #f8fafc);
        font-family: inherit; box-sizing: border-box;
    }
    .wp-input:focus { border-color: #8B5CF6; background: var(--panel, white); }
    .wp-input::placeholder { color: var(--text-light, #94a3b8); }

    /* Submit */
    .wp-submit-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 10px;
    }
    .wp-submit {
        background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: white; border: none;
        border-radius: 12px; padding: 14px; font-size: 16px; font-weight: 700; cursor: pointer;
        transition: all 0.2s; min-width: 0; white-space: normal; line-height: 1.25;
    }
    .wp-submit-ai {
        background: linear-gradient(135deg, #0ea5e9, #2563eb);
    }
    .wp-submit:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(139,92,246,0.3); }
    .wp-submit-ai:hover:not(:disabled) { box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
    .wp-submit:disabled { opacity: 0.5; cursor: not-allowed; }

    /* Feedback */
    .wp-feedback {
        display: flex; flex-direction: column; gap: 14px;
        background: var(--panel, white); border: 2px solid var(--border, #e2e8f0);
        border-radius: 16px; padding: 24px;
        animation: fbSlide 0.3s ease;
        position: sticky; top: 20px;
    }
    @keyframes fbSlide { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    .wp-score {
        display: flex; align-items: baseline; gap: 6px;
        border-left: 4px solid; padding-left: 12px;
    }
    .wp-score-num { font-size: 36px; font-weight: 800; }
    .wp-score-label { font-size: 14px; color: var(--text-light, #64748b); font-weight: 600; }
    .wp-best-score { font-size: 13px; color: var(--text-light, #94a3b8); font-weight: 600; margin-left: auto; }

    /* Feedback coins */
    .wp-fb-coins {
        display: flex; align-items: center; gap: 6px;
        background: linear-gradient(135deg, #fef3c7, #fde68a);
        border: 1.5px solid #fbbf24; border-radius: 10px;
        padding: 8px 12px;
    }
    .wp-fb-coins-icon { display: inline-flex; align-items: center; }
    .wp-fb-coins-amount { font-size: 15px; font-weight: 700; color: #92400e; }
    .wp-fb-coins-penalty { font-size: 12px; color: #dc2626; font-weight: 600; }

    .wp-fb-section { }
    .wp-fb-section label {
        display: block; font-size: 13px; font-weight: 700; color: var(--text-light, #64748b); margin-bottom: 6px;
    }
    .wp-fb-suggestion {
        font-size: 15px; line-height: 1.6; color: var(--text, #334155); margin: 0;
        background: var(--bg, #f8fafc); border-radius: 10px; padding: 12px; border: 1px solid var(--border, #e2e8f0);
    }
    .wp-fb-list {
        margin: 0; padding-left: 18px; font-size: 14px; color: var(--text, #334155); line-height: 1.6;
        display: flex; flex-direction: column; gap: 4px;
    }
    .wp-fb-comment {
        font-size: 14px; color: var(--text, #334155); margin: 0; line-height: 1.5;
        background: var(--bg, #f8fafc); border-radius: 10px; padding: 10px 12px; border: 1px solid var(--border, #e2e8f0);
    }

    /* Nav */
    .wp-nav { display: flex; gap: 10px; margin-top: 4px; }
    .wp-nav-btn {
        flex: 1; padding: 12px; border-radius: 10px; font-size: 14px; font-weight: 700;
        cursor: pointer; transition: all 0.2s; border: 2px solid var(--border, #e2e8f0);
        background: var(--panel, white); color: var(--text, #1e293b);
    }
    .wp-nav-btn:hover:not(:disabled) { border-color: #8B5CF6; color: #8B5CF6; }
    .wp-nav-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .wp-nav-btn.primary {
        background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: white; border-color: transparent;
    }
    .wp-nav-btn.primary:hover { box-shadow: 0 4px 12px rgba(139,92,246,0.3); }
    .wp-countdown-btn {
        background: linear-gradient(135deg, #f59e0b, #d97706) !important; color: white !important;
        border-color: transparent !important; animation: wpPulse 1s ease-in-out infinite;
    }
    @keyframes wpPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
    .wp-fb-countdown {
        text-align: center; font-size: 14px; font-weight: 700; color: #f59e0b;
        padding: 8px 12px; background: #fffbeb; border: 1.5px solid #fde68a;
        border-radius: 10px; animation: wpPulse 1s ease-in-out infinite;
    }

    /* Reward Toast */
    .wp-reward-toast { position: fixed; top: 120px; left: 50%; transform: translateX(-50%); display: flex; gap: 12px; z-index: 100; animation: wpToastSlideUp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards, wpFadeOut 0.5s ease 2.5s forwards; }
    .wp-reward-item { background: white; padding: 10px 20px; border-radius: 100px; font-weight: 800; font-size: 15px; color: #f59e0b; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1); border: 2px solid #fde68a; }
    .wp-reward-item.wp-coin { color: #f59e0b; border-color: #fde68a; }
    .wp-reward-item.wp-penalty { color: #dc2626; border-color: #fecaca; font-size: 13px; }
    @keyframes wpToastSlideUp { from { opacity: 0; transform: translate(-50%, 20px); } to { opacity: 1; transform: translate(-50%, 0); } }
    @keyframes wpFadeOut { to { opacity: 0; transform: translate(-50%, -10px); } }

    /* View All Popup */
    .wp-popup-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 24px; animation: wpPopFadeIn 0.2s ease; }
    @keyframes wpPopFadeIn { from { opacity: 0; } to { opacity: 1; } }
    .wp-popup { background: var(--panel, white); border-radius: 18px; width: 100%; max-width: 640px; max-height: 80vh; display: flex; flex-direction: column; box-shadow: 0 20px 60px rgba(0,0,0,0.2); animation: wpPopSlideUp 0.25s ease; }
    @keyframes wpPopSlideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    .wp-popup-header { display: flex; align-items: center; justify-content: space-between; padding: 18px 20px; border-bottom: 1px solid var(--border, #e2e8f0); }
    .wp-popup-header h3 { font-size: 17px; font-weight: 700; margin: 0; color: var(--text, #1e293b); }
    .wp-popup-close { background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-light, #64748b); padding: 4px 8px; }
    .wp-popup-body { flex: 1; overflow-y: auto; padding: 20px; }

    /* Paragraph view */
    .wp-paragraph { line-height: 2; font-size: 16px; color: var(--text, #334155); }
    .wp-paragraph-sentence {
        cursor: pointer; padding: 3px 6px; border-radius: 6px; transition: all 0.15s;
        display: inline;
    }
    .wp-paragraph-sentence:hover { background: #f1f5f9; }
    .wp-paragraph-sentence.current { background: #fef3c7; font-weight: 700; border: 1px solid #fbbf24; }
    .wp-paragraph-sentence.done { color: #16a34a; }
    .wp-paragraph-num { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; background: #e2e8f0; color: #64748b; border-radius: 50%; font-size: 10px; font-weight: 700; margin-right: 4px; vertical-align: middle; }
    .wp-paragraph-sentence.current .wp-paragraph-num { background: #fbbf24; color: white; }
    .wp-paragraph-sentence.done .wp-paragraph-num { background: #22c55e; color: white; }
    .wp-paragraph-score { font-size: 12px; font-weight: 700; }

    /* Completion screen */
    .wp-complete { text-align: center; max-width: 400px; margin: 60px auto; background: var(--panel, white); padding: 40px 32px; border-radius: 20px; border: 2px solid var(--border, #e2e8f0); }
    .wp-complete h2 { font-size: 28px; font-weight: 800; color: var(--text, #1e293b); margin: 12px 0; }
    .wp-complete-sub { font-size: 15px; color: var(--text-light, #64748b); margin: 0 0 20px; }
    .wp-complete-stats { display: flex; justify-content: center; gap: 40px; margin: 24px 0; }
    .wp-complete-stats small { color: #64748b; }
    .wp-complete-btn { width: 100%; padding: 14px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; margin-bottom: 10px; border: 2px solid var(--border, #e2e8f0); background: var(--bg, #f1f5f9); color: var(--text, #475569); transition: all 0.2s; }
    .wp-complete-btn:hover { border-color: #8B5CF6; color: #8B5CF6; }
    .wp-complete-btn.primary { background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: white; border-color: transparent; }
    .wp-complete-btn.primary:hover { box-shadow: 0 4px 12px rgba(139,92,246,0.3); }

    /* Hints Bar */
    .wp-hints-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        padding: 10px 14px;
        background: var(--bg, #f8fafc);
        border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 10px;
        align-items: center;
    }
    .wp-hint-item {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: var(--text-light, #64748b);
        font-weight: 600;
    }
    .wp-hint-item kbd {
        display: inline-block;
        padding: 2px 6px;
        background: var(--panel, white);
        border: 1.5px solid var(--border, #d1d5db);
        border-radius: 5px;
        font-size: 11px;
        font-weight: 700;
        color: var(--text, #374151);
        font-family: inherit;
        box-shadow: 0 1px 0 #d1d5db;
        line-height: 1.4;
    }
    .wp-hint-ai {
        color: #8B5CF6;
    }

    body.dark-mode .wp-page { color: #e2e8f0; }
    body.dark-mode .wp-back,
    body.dark-mode .wp-mode-toggle,
    body.dark-mode .wp-sample-toggle,
    body.dark-mode .wp-view-all-btn,
    body.dark-mode .wp-main,
    body.dark-mode .wp-feedback,
    body.dark-mode .wp-popup,
    body.dark-mode .wp-complete,
    body.dark-mode .wp-masked-section,
    body.dark-mode .wp-input,
    body.dark-mode .wp-mask-btn,
    body.dark-mode .wp-fb-suggestion,
    body.dark-mode .wp-fb-comment,
    body.dark-mode .wp-nav-btn,
    body.dark-mode .wp-hints-bar,
    body.dark-mode .wp-hint-item kbd {
        background: #0f172a;
        border-color: #334155;
        color: #e2e8f0;
    }
    body.dark-mode .wp-header-info h1,
    body.dark-mode .wp-vi-text,
    body.dark-mode .wp-popup-header h3,
    body.dark-mode .wp-complete h2,
    body.dark-mode .wp-paragraph,
    body.dark-mode .wp-fb-suggestion,
    body.dark-mode .wp-fb-comment,
    body.dark-mode .wp-fb-list {
        color: #f8fafc;
    }
    body.dark-mode .wp-header-info span,
    body.dark-mode .wp-label,
    body.dark-mode .wp-masked-label,
    body.dark-mode .wp-score-label,
    body.dark-mode .wp-best-score,
    body.dark-mode .wp-fb-section label,
    body.dark-mode .wp-hint-btn,
    body.dark-mode .wp-hint-item,
    body.dark-mode .wp-complete-sub,
    body.dark-mode .wp-complete-stats small {
        color: #94a3b8;
    }
    body.dark-mode .wp-input:focus,
    body.dark-mode .wp-mask-btn:hover:not(:disabled),
    body.dark-mode .wp-nav-btn:hover:not(:disabled),
    body.dark-mode .wp-paragraph-sentence:hover {
        border-color: #60a5fa;
        background: #111827;
    }

    @media (max-width: 768px) {
        .wp-page { padding: 16px 14px 100px; }
        .wp-header { flex-direction: column; align-items: stretch; gap: 10px; }
        .wp-back { align-self: flex-start; }
        .wp-header-info { width: 100%; }
        .wp-header-info h1 { font-size: 16px; }
        .wp-header-tools { width: 100%; justify-content: flex-start; flex-wrap: wrap; gap: 6px; }
        .wp-coin-display { font-size: 12px; padding: 4px 8px; }
        .wp-mode-toggle { padding: 3px 6px; }
        .wp-mode-label { font-size: 10px; }
        .wp-view-all-btn { font-size: 11px; padding: 6px 10px; }
        .wp-vi-text { font-size: 17px; }
        .wp-input { font-size: 15px; padding: 12px; }
        .wp-submit-row { grid-template-columns: 1fr; gap: 8px; }
        .wp-main { padding: 16px; }
        .wp-feedback { padding: 16px; }
        .wp-hints-bar { gap: 6px; padding: 8px 10px; }
        .wp-hint-item { font-size: 11px; }
        .wp-nav { flex-direction: column; gap: 8px; }
        .wp-nav-btn { min-width: unset; width: 100%; }
        .wp-masked-header { flex-direction: column; align-items: flex-start; gap: 6px; }
        .wp-score-num { font-size: 28px; }
    }
`;export{pt as default};
