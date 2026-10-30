import{f as fe,a as ue,y as ye,r,B as S,j as e,E as Q,h as ve,L as z,A as J}from"./index-VshC62E5.js";import{u as je,c as ke,C as we}from"./useCompletions-Bbf_303C.js";import{a as Ne,g as Ce}from"./writingLevels-CeoP8-KS.js";const Se="https://apinguphap.luyentu.com",g={ielts_part1:{name:"Writing Task 1",color:"#0EA5E9",apiType:"ielts_part1"},ielts_part2:{name:"Writing Task 2",color:"#F59E0B",apiType:"ielts_part2"}};g.ielts_part1.filterLabel="Dạng biểu đồ";g.ielts_part2.filterLabel="Kiểu essay";const B={ielts_part1:[{id:"all",name:"Tất cả"},{id:"line_graph",name:"Line Graph"},{id:"bar_chart",name:"Bar Chart"},{id:"pie_chart",name:"Pie Chart"},{id:"table",name:"Table"},{id:"map",name:"Map"},{id:"process",name:"Process"}],ielts_part2:[{id:"all",name:"Tất cả"},{id:"agree_disagree",name:"Agree/Disagree"},{id:"opinion",name:"Opinion"},{id:"discussion",name:"Discussion"},{id:"causes_solutions",name:"Causes & Solutions"},{id:"advantages_disadvantages",name:"Advantages & Disadvantages"},{id:"positive_negative",name:"Positive/Negative"},{id:"two_part_question",name:"Two-Part Question"}]};g.ielts_part1.filterLabel="Dạng biểu đồ";g.ielts_part2.filterLabel="Kiểu essay";B.ielts_part1[0].name="Tất cả";B.ielts_part2[0].name="Tất cả";const ee=l=>B[l]||[],ze=(l,m)=>ee(l).find(b=>b.id===m)||null,Be=Ne.map(l=>({id:l.id,name:l.label})),Z="",p={back:e.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M19 12H5M12 19l-7-7 7-7"})}),warning:e.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"12"}),e.jsx("line",{x1:"12",y1:"16",x2:"12.01",y2:"16"})]}),empty:e.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}),e.jsx("line",{x1:"9",y1:"9",x2:"15",y2:"15"}),e.jsx("line",{x1:"15",y1:"9",x2:"9",y2:"15"})]}),list:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[e.jsx("line",{x1:"8",y1:"6",x2:"21",y2:"6"}),e.jsx("line",{x1:"8",y1:"12",x2:"21",y2:"12"}),e.jsx("line",{x1:"8",y1:"18",x2:"21",y2:"18"}),e.jsx("line",{x1:"3",y1:"6",x2:"3.01",y2:"6"}),e.jsx("line",{x1:"3",y1:"12",x2:"3.01",y2:"12"}),e.jsx("line",{x1:"3",y1:"18",x2:"3.01",y2:"18"})]}),arrow:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})}),filter:e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"})}),stats:e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:e.jsx("path",{d:"M18 20V10M12 20V4M6 20v-6"})})};function _e({embeddedType:l,embedded:m=!1,onTopicSelect:b}){var V,K,O,G,U,X,Y;const{type:te}=fe(),T=ue(),[ae]=ye(),[v,ie]=r.useState([]),[se,E]=r.useState(!0),[F,L]=r.useState(null),[f,j]=r.useState(Z),[h,k]=r.useState("all"),{isCompleted:M,setCompleted:re}=je("writing"),[_,A]=r.useState({open:!1,topicId:null,topicTitle:""}),[n,w]=r.useState(null),[oe,P]=r.useState(!1),[W,I]=r.useState({open:!1,type:null,typeTitle:""}),[i,N]=r.useState(null),[ne,$]=r.useState(!1),a=g[l||te||"ielts_part1"]||g.ielts_part1,le=ee(a.apiType),ce=!m&&ae.get("practice")==="paragraph";r.useEffect(()=>{D()},[a.apiType,f,h]),r.useEffect(()=>{j(Z),k("all")},[a.apiType]);const D=async()=>{try{E(!0),L(null);const t=await S.getTopicsWithProgress(a.apiType,f,"",h==="all"?"":h);ie(t.data||[])}catch(t){console.error("Error fetching topics:",t),L("Không tải được đề bài. Vui lòng thử lại.")}finally{E(!1)}},de=t=>{if(b){b(t,a.apiType);return}T(`/writing/ielts-practice/${t.id}${ce?"?mode=paragraph":""}`)},pe=()=>{T(`/writing/custom?type=${a.apiType}`)},xe=v.length>0,ge=(t,s)=>s?Math.round(t/s*100):0,me=async(t,s,d)=>{t.stopPropagation(),A({open:!0,topicId:s,topicTitle:d}),P(!0);try{const o=await S.getSubmissionHistory(s);w(o.data)}catch(o){console.error("Error fetching history:",o),w(null)}finally{P(!1)}},R=()=>{A({open:!1,topicId:null,topicTitle:""}),w(null)},he=async()=>{I({open:!0,type:a.apiType,typeTitle:a.name}),$(!0);try{const t=await S.getTypeStats(a.apiType);N(t.data)}catch(t){console.error("Error fetching type stats:",t),N(null)}finally{$(!1)}},H=()=>{I({open:!1,type:null,typeTitle:""}),N(null)},u=t=>t>=80?"#10B981":t>=50?"#F59E0B":"#EF4444",be=t=>{var q;const s=t.totalSentences||t.sentenceCount||((q=t.sentences)==null?void 0:q.length)||0,d=t.completedSentences||0,o=s>0?ge(d,s):0,c=o===100,x=ze(a.apiType,t.essayType),y=Ce(t.level);return e.jsxs("div",{className:`topic-card cstamp-host ${c?"completed":""} ${ke(M(t.id))}`,onClick:()=>de(t),style:{"--accent-color":a.color},children:[e.jsx(we,{contentType:"writing",contentId:t.id,completed:M(t.id),onChange:C=>re(t.id,C)}),t.promptImage&&e.jsxs("div",{className:"topic-thumb",children:[e.jsx("img",{src:t.promptImage.startsWith("http")?t.promptImage:`${Se}${t.promptImage}`,alt:"",loading:"lazy"}),x&&x.id!=="all"&&e.jsx("span",{className:"subtype-tag topic-subtype-badge",children:x.name}),e.jsx("span",{className:"level-tag topic-level-badge",style:{"--level-color":y.color},children:y.label})]}),c&&e.jsx("div",{className:"topic-header",children:e.jsx("div",{className:"completed-badge",children:"Hoàn thành"})}),e.jsx("h3",{className:"topic-title",children:t.title}),x&&x.id!=="all"&&!t.promptImage&&e.jsx("div",{className:"subtype-tag",children:x.name}),!t.promptImage&&e.jsx("span",{className:"level-tag",style:{"--level-color":y.color},children:y.label}),e.jsxs("div",{className:"topic-progress",children:[e.jsx("div",{className:"progress-bar",children:e.jsx("div",{className:"progress-fill",style:{width:`${o}%`,"--progress-color":c?"#10B981":a.color}})}),e.jsxs("span",{className:"progress-text",children:[o,"%"]})]}),e.jsxs("div",{className:"topic-action",children:[t.submissionCount>0&&e.jsx("button",{className:"btn-history",onClick:C=>me(C,t.id,t.title),children:"Lịch sử"}),e.jsx("span",{className:"action-text",children:c?"Ôn tập":o>0?"Tiếp tục":"Bắt đầu"}),p.arrow]})]},t.id)};return e.jsxs("div",{className:`page writing-topics-page ${m?"embedded":""}`,children:[e.jsxs("div",{className:"container",children:[!m&&e.jsx("header",{className:"header",children:e.jsxs("div",{className:"header-top-row",children:[e.jsxs(ve,{to:"/writing/library",className:"back-link",children:[p.back,e.jsx("span",{children:"Có sẵn"})]}),e.jsx("div",{className:"type-badge",style:{"--type-color":a.color},children:a.name}),e.jsxs("div",{className:"header-actions",style:{"--type-color":a.color},children:[e.jsx("button",{className:"btn-my-writing",onClick:pe,children:e.jsx("span",{children:"Bài của tôi"})}),e.jsxs("button",{className:"btn-stats-main",onClick:he,children:[p.stats,e.jsx("span",{children:"Thống kê chung"})]})]})]})}),e.jsxs("section",{className:"filter-bar",children:[e.jsxs("div",{className:"filter-section",children:[e.jsxs("div",{className:"filter-label",children:[p.filter,e.jsx("span",{children:"Cấp độ"})]}),e.jsx("div",{className:"level-buttons",children:Be.map(t=>e.jsx("button",{className:`level-btn ${f===t.id?"active":""}`,onClick:()=>j(t.id),children:t.name},t.id||"all"))})]}),e.jsxs("div",{className:"filter-section",children:[e.jsxs("div",{className:"filter-label",children:[p.list,e.jsx("span",{children:a.filterLabel})]}),e.jsx("div",{className:"subtype-buttons",children:le.map(t=>e.jsx("button",{className:`subtype-btn ${h===t.id?"active":""}`,onClick:()=>k(t.id),children:t.name},t.id))})]})]}),se?e.jsx("div",{className:"state-container",children:e.jsx(z,{label:"Đang tải đề bài...",compact:!0})}):F?e.jsxs("div",{className:"state-container",children:[e.jsx("div",{className:"state-icon warning",children:p.warning}),e.jsx("p",{children:F}),e.jsx("button",{className:"btn-retry",onClick:D,children:"Thử lại"})]}):xe?e.jsx("div",{className:"topic-sections",children:v.length>0&&e.jsx("section",{className:"topic-section",children:e.jsx("div",{className:"topics-grid",children:v.map(t=>be(t))})})}):e.jsxs("div",{className:"state-container",children:[e.jsx("div",{className:"state-icon empty",children:p.empty}),e.jsx("p",{children:"Chưa có đề bài nào cho lựa chọn này."}),(f||h!=="all")&&e.jsx("button",{className:"btn-retry",onClick:()=>{j(""),k("all")},children:"Xem tất cả bộ lọc"})]})]}),_.open&&Q.createPortal(e.jsxs(J,{open:!0,onClose:R,overlayClassName:"modal-overlay",panelClassName:"modal-content",ariaLabelledBy:"writing-history-title",children:[e.jsxs("div",{className:"modal-header",children:[e.jsx("h3",{id:"writing-history-title",children:"📋 Lịch sử"}),e.jsx("span",{className:"modal-topic",children:_.topicTitle}),e.jsx("button",{type:"button",className:"modal-close","aria-label":"Đóng lịch sử",onClick:R,children:"×"})]}),oe?e.jsx("div",{className:"modal-loading",children:e.jsx(z,{compact:!0})}):n?e.jsxs("div",{className:"modal-body",children:[e.jsxs("div",{className:"history-stats",children:[e.jsxs("div",{className:"stat-card",children:[e.jsx("span",{className:"stat-value",children:((V=n.submissions)==null?void 0:V.length)||0}),e.jsx("span",{className:"stat-label",children:"Lần nộp"})]}),e.jsxs("div",{className:"stat-card",children:[e.jsxs("span",{className:"stat-value",style:{"--score-color":u(n.overallAverage||0),color:"var(--score-color)"},children:[Math.round(n.overallAverage||0),"%"]}),e.jsx("span",{className:"stat-label",children:"Điểm TB"})]})]}),((K=n.trend)==null?void 0:K.length)>0&&e.jsxs("div",{className:"trend-section",children:[e.jsx("h4",{children:"📈 Xu hướng 7 ngày gần nhất"}),e.jsx("div",{className:"trend-chart",children:n.trend.map((t,s)=>{const d=Math.max(...n.trend.map(c=>c.avgScore),1),o=Math.max(t.avgScore/d*100,t.avgScore>0?10:3);return e.jsxs("div",{className:"trend-bar-wrapper",children:[e.jsx("div",{className:"trend-bar",style:{height:`${o}%`,background:t.avgScore>0?`linear-gradient(to top, ${u(t.avgScore)}, ${u(t.avgScore)}aa)`:"rgba(255,255,255,0.1)"},children:t.avgScore>0&&e.jsx("span",{className:"trend-value",children:Math.round(t.avgScore)})}),e.jsx("span",{className:"trend-date",children:t.date.slice(5)})]},s)})})]}),((O=n.submissions)==null?void 0:O.length)>0&&e.jsxs("div",{className:"submissions-section",children:[e.jsx("h4",{children:"Bài nộp gần đây"}),e.jsx("div",{className:"submissions-list",children:n.submissions.slice(0,10).map((t,s)=>e.jsxs("div",{className:"submission-item",children:[e.jsxs("div",{className:"submission-header",children:[e.jsxs("span",{className:"submission-score",style:{color:u(t.accuracyScore)},children:[t.accuracyScore,"%"]}),e.jsx("span",{className:"submission-date",children:new Date(t.createdAt).toLocaleDateString("vi-VN")})]}),e.jsx("p",{className:"submission-text",children:t.sentenceText}),e.jsx("p",{className:"submission-answer",children:t.userTranslation})]},s))})]})]}):e.jsx("div",{className:"modal-empty",children:e.jsx("p",{children:"Không có dữ liệu lịch sử"})})]}),document.body),W.open&&Q.createPortal(e.jsxs(J,{open:!0,onClose:H,overlayClassName:"modal-overlay",panelClassName:"modal-content",ariaLabelledBy:"writing-stats-title",children:[e.jsxs("div",{className:"modal-header",children:[e.jsx("h3",{id:"writing-stats-title",children:"📊 Thống kê"}),e.jsx("span",{className:"modal-topic",children:W.typeTitle}),e.jsx("button",{type:"button",className:"modal-close","aria-label":"Đóng thống kê",onClick:H,children:"×"})]}),ne?e.jsx("div",{className:"modal-loading",children:e.jsx(z,{compact:!0})}):i?e.jsxs("div",{className:"modal-body",children:[e.jsxs("div",{className:"history-stats",children:[e.jsxs("div",{className:"stat-card",children:[e.jsx("span",{className:"stat-value",style:{color:"#0EA5E9"},children:i.completedLast7Days||0}),e.jsx("span",{className:"stat-label",children:"Câu (7 ngày)"})]}),e.jsxs("div",{className:"stat-card",children:[e.jsx("span",{className:"stat-value",children:i.totalSentences||0}),e.jsx("span",{className:"stat-label",children:"Tổng câu"})]}),e.jsxs("div",{className:"stat-card",children:[e.jsx("span",{className:"stat-value",style:{color:(G=i.myRank)!=null&&G.rank?"#F59E0B":"#94A3B8"},children:(U=i.myRank)!=null&&U.rank?`#${i.myRank.rank}`:"—"}),e.jsx("span",{className:"stat-label",children:"Hạng của bạn"})]})]}),((X=i.dailyCompleted)==null?void 0:X.length)>0&&e.jsxs("div",{className:"trend-section",children:[e.jsx("h4",{children:"📈 Số câu hoàn thành 7 ngày qua"}),e.jsx("div",{className:"trend-chart",children:i.dailyCompleted.map((t,s)=>{const d=Math.max(...i.dailyCompleted.map(c=>c.completedCount),1),o=Math.max(t.completedCount/d*100,t.completedCount>0?10:3);return e.jsxs("div",{className:"trend-bar-wrapper",children:[e.jsx("div",{className:"trend-bar",style:{height:`${o}%`,background:t.completedCount>0?"#0EA5E9":"rgba(255,255,255,0.1)"},children:t.completedCount>0&&e.jsx("span",{className:"trend-value",children:t.completedCount})}),e.jsx("span",{className:"trend-date",children:t.date.slice(5)})]},s)})})]}),e.jsxs("div",{className:"submissions-section",children:[e.jsx("h4",{children:"🏆 Bảng xếp hạng (7 ngày)"}),e.jsx("div",{className:"submissions-list",children:((Y=i.leaderboard)==null?void 0:Y.length)>0?i.leaderboard.map(t=>e.jsx("div",{className:"submission-item",children:e.jsxs("div",{className:"submission-header",style:{marginBottom:0},children:[e.jsx("span",{style:{fontSize:t.rank<=3?20:14,fontWeight:700,color:t.rank===1?"#F59E0B":t.rank===2?"#94A3B8":t.rank===3?"#CD7F32":"#64748B",minWidth:32},children:t.rank===1?"🥇":t.rank===2?"🥈":t.rank===3?"🥉":`#${t.rank}`}),e.jsx("span",{style:{flex:1,color:"#F1F5F9",fontWeight:600,fontSize:14,paddingLeft:8},children:t.name}),e.jsxs("span",{style:{color:"#0EA5E9",fontWeight:700,fontSize:14},children:[t.completedCount," câu"]})]})},t.userId)):e.jsx("div",{className:"submission-item",children:e.jsx("p",{className:"submission-text",style:{margin:0},children:"Chưa có dữ liệu xếp hạng"})})})]}),i.myRank&&e.jsxs("div",{style:{marginTop:14,padding:"10px 14px",background:"rgba(14,165,233,0.1)",borderRadius:10,fontSize:13,color:"#94A3B8"},children:["Hạng của bạn: ",e.jsx("strong",{style:{color:"#F1F5F9"},children:i.myRank.rank?`#${i.myRank.rank}`:"Chưa có"})," ","• ",i.myRank.completedCount||0," câu hoàn thành"]})]}):e.jsx("div",{className:"modal-empty",children:e.jsx("p",{children:"Không có dữ liệu thống kê"})})]}),document.body),e.jsx("style",{children:Te})]})}const Te=`
.writing-topics-page.page {
    min-height: 100vh;
    background: var(--bg, #f8fafc);
    color: var(--text, #0f172a);
    font-family: var(--font-body, 'Inter', 'Segoe UI', sans-serif);
    max-width: 100% !important;
    margin: 0;
    padding: 0;
}

.container {
    max-width: 100%;
    margin: 0;
    padding: 24px 36px;
}

.writing-topics-page.embedded {
    min-height: 0;
    background: transparent;
}

.writing-topics-page.embedded .container {
    padding: 0;
}

/* Header */
.header {
    text-align: center;
    margin-bottom: 18px;
}

.header-top-row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 12px;
    margin-bottom: 0;
}

.back-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 16px;
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 8px;
    color: var(--text-light, #64748b);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s;
    margin: 0;
    justify-self: start;
}

.back-link:hover {
    background: var(--surface-soft, #f8fafc);
    color: var(--text, #0f172a);
}

.type-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 22px;
    background: var(--type-color);
    color: #fff;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    margin: 0;
    justify-self: center;
}

.header-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    justify-self: end;
    min-width: 0;
}

.header h1 {
    font-size: 32px;
    font-weight: 700;
    color: var(--text, #0f172a);
    margin: 0 0 8px 0;
}

.header p {
    font-size: 16px;
    color: var(--text-light, #64748b);
    margin: 0;
}

.btn-stats-main {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 15px;
    background: linear-gradient(135deg, rgba(14, 165, 233, 0.15), rgba(59, 130, 246, 0.15));
    border: 1px solid rgba(56, 189, 248, 0.3);
    border-radius: 999px;
    color: #38bdf8;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: none;
}

.btn-my-writing {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 15px;
    background: color-mix(in srgb, var(--type-color, #0EA5E9) 12%, var(--panel, #ffffff));
    border: 1px solid color-mix(in srgb, var(--type-color, #0EA5E9) 34%, var(--border, #e2e8f0));
    border-radius: 999px;
    color: var(--type-color, #0EA5E9);
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
}

.btn-stats-main:hover,
.btn-my-writing:hover {
    background: linear-gradient(135deg, rgba(14, 165, 233, 0.25), rgba(59, 130, 246, 0.25));
    border-color: rgba(56, 189, 248, 0.5);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.14);
    color: #fff;
}

.btn-stats-main svg {
    color: currentColor;
}

/* Filter Bar */
.filter-bar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 14px;
    padding: 12px 16px;
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 10px;
    margin-bottom: 10px;
}

.filter-section {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    min-width: 0;
}

.filter-label {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-light, #64748b);
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
}

.level-buttons {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
}

.subtype-buttons {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
    min-width: 0;
}

.level-btn {
    padding: 7px 13px;
    background: var(--surface-soft, #f8fafc);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 8px;
    color: var(--text-light, #64748b);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.subtype-btn {
    padding: 7px 13px;
    background: var(--surface-soft, #f8fafc);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 999px;
    color: var(--text-light, #64748b);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.level-btn:hover {
    background: #eff6ff;
    color: #1d4ed8;
}

.subtype-btn:hover {
    background: #eff6ff;
    color: #1d4ed8;
}

.level-btn.active {
    background: #3B82F6;
    border-color: #3B82F6;
    color: #fff;
}

.subtype-btn.active {
    background: #dbeafe;
    border-color: #60a5fa;
    color: #1d4ed8;
    box-shadow: inset 0 0 0 1px rgba(147, 197, 253, 0.35);
}

/* State Container */
.state-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    text-align: center;
}

.loading-spinner {
    width: 48px;
    height: 48px;
    border: 3px solid var(--border, #e2e8f0);
    border-top-color: #3B82F6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.state-container p {
    color: var(--text-light, #64748b);
    font-size: 16px;
    margin: 0;
}

.state-icon {
    margin-bottom: 16px;
    color: #64748B;
}

.state-icon.warning {
    color: #F59E0B;
}

.btn-retry {
    margin-top: 20px;
    padding: 12px 24px;
    background: #3B82F6;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-retry:hover {
    background: #2563EB;
    transform: translateY(-2px);
}

/* Topics Grid */
.topic-sections {
    display: grid;
    gap: 18px;
}

.topic-section {
    display: grid;
    gap: 0;
}

.topic-section-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
}

.topic-section-head h2 {
    margin: 0 0 4px;
    color: var(--text, #0f172a);
    font-size: 22px;
    font-weight: 800;
}

.topic-section-head p {
    margin: 0;
    color: var(--text-light, #64748b);
    font-size: 14px;
}

.topics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
}

/* Topic Card */
.topic-card {
    background: var(--panel, #ffffff);
    border: 1px solid var(--border, #e2e8f0);
    border-radius: 10px;
    padding: 14px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
}

.topic-card::before {
    content: '';
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--accent-color);
    opacity: 0;
    transition: opacity 0.2s;
}

.topic-card:hover {
    background: var(--surface, #ffffff);
    border-color: rgba(59, 130, 246, 0.35);
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.topic-card:hover::before {
    opacity: 1;
}

.topic-card.completed {
    border-color: rgba(16,185,129,0.3);
}

.topic-card.completed::before {
    background: #10B981;
    opacity: 1;
}

.topic-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
}

.completed-badge {
    background: rgba(16,185,129,0.15);
    color: #10B981;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
}


/* Ảnh bìa tràn hết mép thẻ: kéo ngược phần padding của thẻ ra, bo góc theo thẻ. */
.topic-thumb {
    height: 104px;
    border-radius: 9px 9px 0 0;
    overflow: hidden;
    margin: -14px -14px 10px;
    background: var(--surface-soft, #f8fafc);
    position: relative;
}

.topic-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.3s;
}

.topic-card:hover .topic-thumb img {
    transform: scale(1.025);
}

.topic-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text, #0f172a);
    margin: 0 0 8px 0;
    line-height: 1.32;
    min-height: calc(16px * 1.32 * 4);
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.topic-description {
    font-size: 14px;
    color: var(--text-light, #64748b);
    margin: 0 0 12px 0;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.subtype-tag {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 4px 9px;
    margin: 0 0 10px 0;
    background: rgba(14, 165, 233, 0.12);
    border: 1px solid rgba(56, 189, 248, 0.24);
    color: #7dd3fc;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
}

.topic-prompt {
    background: var(--surface-soft, #f8fafc);
    border-radius: 8px;
    padding: 10px;
    margin-bottom: 10px;
}

.prompt-label {
    font-size: 10px;
    color: #64748B;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    display: block;
    margin-bottom: 4px;
}

.topic-prompt p {
    font-size: 12px;
    color: var(--text-light, #64748b);
    margin: 0;
    font-style: italic;
    line-height: 1.45;
}

.topic-meta {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
    align-items: center;
}

.meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--text-light, #64748b);
}

.meta-item svg {
    color: #64748B;
}

.level-tag {
    padding: 4px 11px;
    background: color-mix(in srgb, var(--level-color) 15%, transparent);
    color: var(--level-color);
    border-radius: 6px;
    font-size: 12px;
    font-weight: 800;
    text-transform: capitalize;
}

/* Bottom-right: the top-right corner belongs to the completion seal (.cstamp)
   and the top-left one is already taken by .topic-subtype-badge. */
.topic-level-badge {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: color-mix(in srgb, var(--level-color) 22%, #ffffff);
    border: 1px solid color-mix(in srgb, var(--level-color) 32%, transparent);
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);
}

.topic-subtype-badge {
    position: absolute;
    top: 8px;
    left: 8px;
    margin: 0;
    padding: 4px 10px;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(14, 165, 233, 0.22);
    color: #0369a1;
    font-size: 12px;
    font-weight: 800;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.12);
}

.topic-progress {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
}

.progress-bar {
    flex: 1;
    height: 6px;
    background: var(--border, #e2e8f0);
    border-radius: 3px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: var(--progress-color, #3B82F6);
    border-radius: 3px;
    transition: width 0.3s ease;
}

.progress-text {
    font-size: 12px;
    color: var(--text-light, #64748b);
    font-weight: 600;
    min-width: 50px;
    text-align: right;
}

.topic-action {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 7px;
    padding-top: 12px;
    border-top: 1px solid var(--border, #e2e8f0);
}

.action-text {
    color: var(--accent-color, #3B82F6);
    font-weight: 600;
    font-size: 13px;
}

.topic-action svg {
    color: var(--accent-color, #3B82F6);
    transition: transform 0.2s;
}

.topic-card:hover .topic-action svg {
    transform: translateX(4px);
}

body.dark-mode .writing-topics-page .filter-bar,
body.dark-mode .writing-topics-page .topic-card,
body.dark-mode .writing-topics-page .back-link {
    background: #1e293b;
    border-color: #334155;
}

body.dark-mode .writing-topics-page .topic-card:hover {
    background: #26364d;
    border-color: rgba(96, 165, 250, 0.55);
}

body.dark-mode .writing-topics-page .level-btn,
body.dark-mode .writing-topics-page .subtype-btn,
body.dark-mode .writing-topics-page .topic-prompt,
body.dark-mode .writing-topics-page .topic-thumb {
    background: #0f172a;
    border-color: #334155;
}

body.dark-mode .writing-topics-page .level-btn:hover,
body.dark-mode .writing-topics-page .subtype-btn:hover {
    background: #172554;
    color: #bfdbfe;
}

body.dark-mode .writing-topics-page .subtype-btn.active {
    background: rgba(59, 130, 246, 0.22);
    color: #dbeafe;
}

body.dark-mode .writing-topics-page .topic-subtype-badge {
    background: rgba(15, 23, 42, 0.86);
    border-color: rgba(125, 211, 252, 0.3);
    color: #bae6fd;
}

/* Responsive */
@media (max-width: 768px) {
    .container {
        padding: 20px 16px;
    }

    .header-top-row {
        grid-template-columns: 1fr 1fr;
        grid-template-areas:
            "back stats"
            "badge badge";
        gap: 10px;
    }

    .back-link,
    .header-actions {
        width: 100%;
        max-width: none;
        justify-self: stretch;
        justify-content: center;
    }

    .header-actions {
        grid-area: stats;
        gap: 6px;
    }

    .btn-my-writing,
    .btn-stats-main {
        flex: 1;
        padding: 8px 10px;
        font-size: 12px;
        justify-content: center;
    }

    .back-link {
        grid-area: back;
    }

    .type-badge {
        grid-area: badge;
        justify-self: center;
    }

    .header h1 {
        font-size: 24px;
    }

    .header p {
        font-size: 14px;
    }

    .filter-bar {
        grid-template-columns: 1fr;
        align-items: stretch;
        gap: 10px;
        padding: 10px 12px;
    }

    .topic-section-head {
        align-items: stretch;
        flex-direction: column;
    }

    .filter-section {
        width: 100%;
        align-items: flex-start;
        flex-direction: column;
        gap: 8px;
    }

    .subtype-buttons,
    .level-buttons {
        gap: 6px;
    }

    .subtype-btn,
    .level-btn {
        font-size: 12px;
        padding: 7px 10px;
    }

    .topics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }

    /* Make cards compact */
    .topic-card {
        padding: 12px;
        display: flex;
        flex-direction: column;
    }

    .topic-header {
        margin-bottom: 10px;
    }

    .topic-title {
        font-size: 14px;
        line-height: 1.3;
        -webkit-line-clamp: 3;
    }

    /* Hide heavy text for mobile grid */
    .topic-description,
    .topic-prompt {
        display: none;
    }

    .topic-thumb {
        height: 84px;
        margin: -12px -12px 10px;
        border-radius: 9px 9px 0 0;
    }

    .topic-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        margin-bottom: 12px;
    }

    .meta-item {
        font-size: 11px;
    }

    .level-tag {
        font-size: 11px;
        padding: 3px 7px;
    }

    .topic-subtype-badge {
        font-size: 11px;
        padding: 3px 7px;
    }

    .topic-progress {
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        margin-bottom: 12px;
        margin-top: auto; /* Push to bottom */
    }

    .progress-text {
        font-size: 11px;
        text-align: left;
    }

    /* Một hàng: Lịch sử bên trái, Tiếp tục bên phải, không có mũi tên. */
    .topic-action {
        gap: 8px;
        padding-top: 10px;
    }

    .topic-action svg {
        display: none;
    }

    .btn-history {
        padding: 4px 9px;
        font-size: 11px;
    }

    .action-text {
        margin-left: auto;
        font-size: 13px;
    }
}

/* History Button */
.btn-history {
    padding: 6px 12px;
    background: rgba(139,92,246,0.15);
    border: none;
    border-radius: 8px;
    color: #A78BFA;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-history:hover {
    background: rgba(139,92,246,0.25);
}

/* Modal Styles */
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
}

.modal-content {
    background: #1E293B;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 16px;
    width: 100%;
    max-width: 600px;
    max-height: 80vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.modal-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 20px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
}

.modal-header h3 {
    margin: 0;
    font-size: 18px;
    color: #F1F5F9;
}

.modal-topic {
    flex: 1;
    color: #64748B;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.modal-close {
    width: 32px;
    height: 32px;
    background: rgba(255,255,255,0.05);
    border: none;
    border-radius: 8px;
    color: #94A3B8;
    font-size: 24px;
    cursor: pointer;
    transition: all 0.2s;
}

.modal-close:hover {
    background: rgba(255,255,255,0.1);
    color: #F1F5F9;
}

.modal-loading, .modal-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 20px;
    color: #64748B;
}

.loading-spinner.small {
    width: 32px;
    height: 32px;
}

.modal-body {
    padding: 20px;
    overflow-y: auto;
}

/* History Stats */
.history-stats {
    display: flex;
    gap: 16px;
    margin-bottom: 24px;
}

.stat-card {
    flex: 1;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 16px;
    text-align: center;
}

.stat-card .stat-value {
    display: block;
    font-size: 28px;
    font-weight: 700;
    color: #F1F5F9;
    margin-bottom: 4px;
}

.stat-card .stat-label {
    font-size: 13px;
    color: #64748B;
}

/* Trend Section */
.trend-section {
    margin-bottom: 24px;
}

.trend-section h4 {
    margin: 0 0 16px 0;
    font-size: 15px;
    color: #94A3B8;
}

.trend-chart {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 120px;
    padding: 16px;
    background: rgba(255,255,255,0.03);
    border-radius: 12px;
}

.trend-bar-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
}

.trend-bar {
    width: 100%;
    max-width: 40px;
    border-radius: 6px 6px 0 0;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    margin-top: auto;
    transition: height 0.3s ease;
}

.trend-value {
    font-size: 10px;
    font-weight: 600;
    color: #fff;
    margin-top: 4px;
}

.trend-date {
    font-size: 11px;
    color: #64748B;
    margin-top: 8px;
}

/* Submissions Section */
.submissions-section h4 {
    margin: 0 0 16px 0;
    font-size: 15px;
    color: #94A3B8;
}

.submissions-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.submission-item {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 16px;
}

.submission-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.submission-score {
    font-size: 18px;
    font-weight: 700;
}

.submission-date {
    font-size: 12px;
    color: #64748B;
}

.submission-text {
    font-size: 13px;
    color: #94A3B8;
    margin: 0 0 6px 0;
    line-height: 1.5;
}

.submission-answer {
    font-size: 13px;
    color: #CBD5E1;
    margin: 0;
    padding-left: 12px;
    border-left: 2px solid rgba(255,255,255,0.1);
}
`;export{_e as default};
