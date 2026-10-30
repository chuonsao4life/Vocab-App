import{f as Y,a as E,r as i,B as b,j as e,L as S,A as B}from"./index-VshC62E5.js";import{b as H,c as R}from"./writingLevels-CeoP8-KS.js";function O(){var C,z;const{pathId:l}=Y(),p=E(),[o,L]=i.useState(null),[c,F]=i.useState([]),[U,m]=i.useState(!0),[g,f]=i.useState(!0),[P,w]=i.useState(!1),[d,u]=i.useState(null),[x,v]=i.useState(null),[W,y]=i.useState(!1);i.useEffect(()=>{l&&(b.getSentencePaths().then(t=>{const a=t.data||[];let n=null;for(const r of a){for(const s of r.paths||[])if(s.pathId===l){n={...s,groupName:r.groupName};break}if(n)break}L(n),m(!1)}).catch(()=>m(!1)),b.getPathLeaderboard(l).then(t=>{F(t.data||[]),f(!1)}).catch(()=>f(!1)))},[l]);const $=async t=>{u(t),y(!0);try{const a=await b.getTopicById(t.id);v(a.data)}catch(a){console.error("Failed to load topic detail:",a)}finally{y(!1)}},j=()=>{u(null),v(null)},D=t=>{p(`/writing/practice/${d.id}?sentence=${t}`)},k=R,N=H,M=()=>{var n;if(!((n=o==null?void 0:o.topics)!=null&&n.length))return 0;const t=o.topics.reduce((r,s)=>r+(s.totalSentences||s.sentenceCount||0),0),a=o.topics.reduce((r,s)=>r+(s.completedSentences||0),0);return t===0?0:Math.round(a/t*100)},I=()=>{var t;return(t=o==null?void 0:o.topics)!=null&&t.length?o.topics.reduce((a,n)=>a+(n.sentenceCount||0),0):0};if(U)return e.jsx(S,{label:"Đang tải lộ trình viết..."});if(!o)return e.jsxs("div",{style:{textAlign:"center",padding:"60px 20px",color:"#64748b"},children:[e.jsx("p",{children:"Không tìm thấy lộ trình này."}),e.jsx("button",{onClick:()=>p("/writing/sentences"),style:{marginTop:12,padding:"8px 20px",cursor:"pointer",borderRadius:8,border:"2px solid #8B5CF6",background:"transparent",color:"#8B5CF6",fontWeight:700},children:"← Quay lại"})]});const h=M(),A=I();return e.jsxs("div",{className:"wpd-page",children:[e.jsxs("div",{className:"wpd-top-bar",children:[e.jsxs("button",{className:"wpd-back",onClick:()=>p("/writing/sentences"),children:["<-"," Danh sach"]}),e.jsx("h1",{className:"wpd-path-title",children:o.pathName}),e.jsxs("div",{className:"wpd-stats-inline",children:[e.jsxs("div",{className:"wpd-stat-chip",children:["📖 ",((C=o.topics)==null?void 0:C.length)||0," bộ câu"]}),e.jsxs("div",{className:"wpd-stat-chip",children:["✏️ ",A," câu"]}),e.jsxs("div",{className:"wpd-stat-chip",style:{color:h===100?"#22c55e":"#8B5CF6",fontWeight:800},children:[h,"%"]})]}),e.jsx("div",{className:"wpd-progress-mini",children:e.jsx("div",{className:"wpd-progress-mini-fill",style:{width:`${h}%`,background:h===100?"#22c55e":"#8B5CF6"}})})]}),e.jsxs("div",{className:"wpd-grid",children:[e.jsxs("div",{className:"wpd-col",children:[e.jsxs("div",{className:"wpd-col-header",children:[e.jsx("span",{className:"wpd-col-icon",children:"📝"}),e.jsx("h2",{children:"Bộ câu"})]}),e.jsxs("div",{className:"wpd-topics-list",children:[(o.topics||[]).map((t,a)=>{const n=t.totalSentences>0?Math.round(t.completedSentences/t.totalSentences*100):0;return e.jsxs("button",{type:"button",className:`wpd-topic-row ui-reset-button ${t.isCompleted?"done":""}`,onClick:()=>$(t),children:[e.jsx("div",{className:"wpd-topic-num",children:a+1}),e.jsxs("div",{className:"wpd-topic-info",children:[e.jsx("div",{className:"wpd-topic-title",children:t.title}),e.jsxs("div",{className:"wpd-topic-meta",children:[e.jsx("span",{className:"wpd-level",style:{color:k(t.level),borderColor:k(t.level)},children:N(t.level)}),e.jsxs("span",{children:[t.sentenceCount," câu"]})]})]}),e.jsxs("div",{className:"wpd-topic-pct",style:{color:n===100?"#22c55e":"#8B5CF6"},children:[e.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 36 36",children:[e.jsx("circle",{cx:"18",cy:"18",r:"15",fill:"none",stroke:"var(--border, #e2e8f0)",strokeWidth:"3"}),e.jsx("circle",{cx:"18",cy:"18",r:"15",fill:"none",stroke:n===100?"#22c55e":"#8B5CF6",strokeWidth:"3",strokeDasharray:`${n*.94} 100`,strokeLinecap:"round",transform:"rotate(-90 18 18)"})]}),e.jsxs("span",{children:[n,"%"]})]})]},t.id)}),(!o.topics||o.topics.length===0)&&e.jsx("div",{className:"wpd-empty",children:"Chưa có bộ câu nào."})]})]}),e.jsxs("div",{className:"wpd-col wpd-lb-col hide-on-mobile",children:[e.jsxs("div",{className:"wpd-col-header",children:[e.jsx("span",{className:"wpd-col-icon",children:"🏆"}),e.jsxs("div",{children:[e.jsx("h2",{children:"Bảng xếp hạng"}),e.jsx("span",{className:"wpd-lb-sub",children:"% hoàn thành cả lộ trình"})]})]}),e.jsx("div",{className:"wpd-lb-list",children:g?e.jsx("div",{className:"wpd-empty",children:"Đang tải..."}):c.length===0?e.jsxs("div",{className:"wpd-empty",children:[e.jsx("span",{style:{fontSize:28},children:"👻"}),e.jsx("p",{children:"Chưa có ai luyện tập"})]}):c.map((t,a)=>e.jsxs("div",{className:`wpd-lb-row ${a<3?"top":""}`,children:[e.jsx("div",{className:"wpd-lb-rank",children:a===0?"🥇":a===1?"🥈":a===2?"🥉":e.jsx("span",{children:a+1})}),e.jsx("div",{className:"wpd-lb-avatar",children:t.avatarUrl?e.jsx("img",{src:t.avatarUrl,alt:""}):e.jsx("div",{className:"wpd-lb-fallback",children:(t.name||"U")[0].toUpperCase()})}),e.jsxs("div",{className:"wpd-lb-info",children:[e.jsx("div",{className:"wpd-lb-name",children:t.name}),e.jsxs("div",{className:"wpd-lb-detail",children:[t.completedSentences,"/",t.totalSentences," câu • ",t.percent,"%"]})]}),e.jsxs("div",{className:"wpd-lb-pct",style:{color:t.percent===100?"#22c55e":"#8B5CF6"},children:[t.percent,"%"]})]},t.userId))})]})]}),e.jsx("button",{className:"wpd-mobile-lb-btn show-on-mobile",onClick:()=>w(!0),children:"🏆 Bảng xếp hạng"}),e.jsxs(B,{open:P,onClose:()=>w(!1),overlayClassName:"wpd-overlay",panelClassName:"wpd-modal",ariaLabelledBy:"mobile-writing-leaderboard-title",children:[e.jsxs("div",{className:"wpd-modal-head",children:[e.jsx("h3",{id:"mobile-writing-leaderboard-title",children:"🏆 Bảng xếp hạng"}),e.jsx("button",{type:"button",className:"wpd-modal-x","aria-label":"Đóng bảng xếp hạng",onClick:()=>w(!1),children:"✕"})]}),e.jsx("div",{className:"wpd-modal-body",style:{padding:0},children:e.jsx("div",{className:"wpd-lb-list wpd-lb-mobile",style:{maxHeight:"60vh"},children:g?e.jsx("div",{className:"wpd-empty",children:"Đang tải..."}):c.length===0?e.jsx("div",{className:"wpd-empty",children:"Chưa có ai luyện tập"}):c.map((t,a)=>e.jsxs("div",{className:`wpd-lb-row ${a<3?"top":""}`,children:[e.jsx("div",{className:"wpd-lb-rank",children:a===0?"🥇":a===1?"🥈":a===2?"🥉":e.jsx("span",{children:a+1})}),e.jsx("div",{className:"wpd-lb-avatar",children:t.avatarUrl?e.jsx("img",{src:t.avatarUrl,alt:""}):e.jsx("div",{className:"wpd-lb-fallback",children:(t.name||"U")[0].toUpperCase()})}),e.jsxs("div",{className:"wpd-lb-info",children:[e.jsx("div",{className:"wpd-lb-name",children:t.name}),e.jsxs("div",{className:"wpd-lb-detail",children:[t.completedSentences,"/",t.totalSentences," câu • ",t.percent,"%"]})]}),e.jsxs("div",{className:"wpd-lb-pct",style:{color:t.percent===100?"#22c55e":"#8B5CF6"},children:[t.percent,"%"]})]},t.userId))})})]}),e.jsxs(B,{open:!!d,onClose:j,overlayClassName:"wpd-overlay",panelClassName:"wpd-modal",ariaLabelledBy:"writing-sentence-list-title",children:[e.jsxs("div",{className:"wpd-modal-head",children:[e.jsxs("div",{children:[e.jsx("h3",{id:"writing-sentence-list-title",children:d==null?void 0:d.title}),e.jsxs("span",{className:"wpd-modal-sub",children:[d==null?void 0:d.sentenceCount," câu • ",N(d==null?void 0:d.level)]})]}),e.jsx("button",{type:"button",className:"wpd-modal-x","aria-label":"Đóng danh sách câu",onClick:j,children:"✕"})]}),e.jsx("div",{className:"wpd-modal-act",children:e.jsxs("button",{className:"wpd-go-btn",onClick:()=>p(`/writing/practice/${d==null?void 0:d.id}?mode=all`),children:["▶ Làm cả (",(d==null?void 0:d.completedSentences)||0,"/",(d==null?void 0:d.sentenceCount)||0," đã hoàn thành)"]})}),e.jsx("div",{className:"wpd-modal-body",children:W?e.jsx(S,{label:"Đang tải danh sách câu...",compact:!0}):((z=x==null?void 0:x.sentences)==null?void 0:z.length)>0?e.jsxs("div",{className:"wpd-sent-list",children:[e.jsx("p",{style:{fontSize:13,color:"#94a3b8",margin:"0 0 10px",textAlign:"center"},children:"Hoặc chọn câu để luyện tập"}),x.sentences.map((t,a)=>e.jsxs("button",{type:"button",className:"wpd-sent-item ui-reset-button",onClick:()=>D(a),children:[e.jsx("div",{className:"wpd-sent-num",children:a+1}),e.jsxs("div",{className:"wpd-sent-text",children:[e.jsx("p",{children:t.vietnameseText}),t.hint&&e.jsxs("p",{className:"wpd-sent-hint",children:["💡 ",t.hint]})]}),e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"#94a3b8",strokeWidth:"2",children:e.jsx("path",{d:"M9 18l6-6-6-6"})})]},t.id))]}):e.jsx("div",{className:"wpd-empty",children:"Chưa có câu nào."})})]}),e.jsx("style",{children:`
                .wpd-page { max-width: 1100px; margin: 0 auto; padding: 24px 24px 100px; }

                /* Top bar */
                .wpd-top-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
                .wpd-back {
                    background: linear-gradient(135deg, #ffffff, #f8fafc);
                    border: 1px solid #dbe4f0;
                    border-radius: 12px;
                    padding: 9px 12px;
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    color: var(--text, #1e293b);
                    transition: all 0.18s ease;
                    flex-shrink: 0;
                    font-size: 13px;
                    font-weight: 700;
                    box-shadow: 0 8px 16px rgba(15, 23, 42, 0.08);
                }
                .wpd-back:hover { border-color: #8B5CF6; color: #8B5CF6; transform: translateY(-1px); }
                .wpd-path-title { font-size: 20px; font-weight: 800; color: var(--text, #1e293b); margin: 0; }
                .wpd-stats-inline { display: flex; gap: 8px; flex: 1; justify-content: flex-end; }
                .wpd-stat-chip { font-size: 13px; color: var(--text-light, #64748b); background: var(--panel, white); border: 1.5px solid var(--border, #e2e8f0); border-radius: 10px; padding: 6px 14px; font-weight: 600; white-space: nowrap; }
                .wpd-progress-mini { width: 100%; height: 5px; background: var(--border, #e2e8f0); border-radius: 3px; overflow: hidden; }
                .wpd-progress-mini-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; }

                /* Two-column grid */
                .wpd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; }
                .show-on-mobile { display: none; }

                /* Column card */
                .wpd-col { background: var(--panel, white); border: 1.5px solid var(--border, #e2e8f0); border-radius: 16px; overflow: hidden; }
                .wpd-col-header { display: flex; align-items: center; gap: 8px; padding: 16px 18px; border-bottom: 1px solid var(--border, #f1f5f9); }
                .wpd-col-icon { font-size: 20px; }
                .wpd-col-header h2 { font-size: 16px; font-weight: 800; color: var(--text, #1e293b); margin: 0; }
                .wpd-lb-sub { display: block; font-size: 11px; color: var(--text-light, #94a3b8); margin-top: 2px; font-weight: 600; }

                /* Topic rows */
                .wpd-topics-list { max-height: 520px; overflow-y: auto; }
                .wpd-topic-row { display: flex; align-items: center; gap: 12px; padding: 12px 18px; cursor: pointer; transition: background 0.15s; border-bottom: 1px solid var(--border, #f8fafc); }
                .wpd-topic-row:last-child { border-bottom: none; }
                .wpd-topic-row:hover { background: var(--bg, #faf5ff); }
                .wpd-topic-row.done { background: var(--bg, #f0fdf4); }
                .wpd-topic-num { width: 28px; height: 28px; border-radius: 8px; background: var(--bg, #f1f5f9); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: var(--text-light, #64748b); flex-shrink: 0; }
                .wpd-topic-row.done .wpd-topic-num { background: #dcfce7; color: #22c55e; }
                .wpd-topic-info { flex: 1; min-width: 0; }
                .wpd-topic-title { font-size: 14px; font-weight: 600; color: var(--text, #1e293b); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                .wpd-topic-meta { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--text-light, #94a3b8); margin-top: 2px; }
                .wpd-level { font-size: 10px; font-weight: 700; border: 1.5px solid; border-radius: 5px; padding: 0 5px; }
                .wpd-topic-pct { position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
                .wpd-topic-pct span { position: absolute; font-size: 9px; font-weight: 800; }

                /* Leaderboard rows */
                .wpd-lb-list { max-height: 520px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; padding: 12px 12px 14px; }
                .wpd-lb-list.wpd-lb-mobile { padding: 12px 12px 16px; }
                .wpd-lb-row { display: flex; align-items: center; gap: 10px; padding: 12px; transition: transform 0.15s, box-shadow 0.15s; border: 1px solid var(--border, #f1f5f9); border-radius: 12px; background: #fff; }
                .wpd-lb-row.top { background: #fff7ed; border-color: #fde68a; box-shadow: 0 6px 16px rgba(245,158,11,0.12); }
                .wpd-lb-rank { width: 28px; text-align: center; font-size: 16px; flex-shrink: 0; }
                .wpd-lb-rank span { font-size: 13px; font-weight: 700; color: var(--text-light, #94a3b8); }
                .wpd-lb-avatar { width: 36px; height: 36px; border-radius: 50%; overflow: hidden; flex-shrink: 0; border: 2px solid #ede9fe; }
                .wpd-lb-avatar img { width: 100%; height: 100%; object-fit: cover; }
                .wpd-lb-fallback { width: 100%; height: 100%; background: linear-gradient(135deg, #a78bfa, #8B5CF6); color: white; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; }
                .wpd-lb-info { flex: 1; min-width: 0; }
                .wpd-lb-name { font-size: 13px; font-weight: 700; color: var(--text, #1e293b); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                .wpd-lb-detail { font-size: 11px; color: var(--text-light, #94a3b8); }
                .wpd-lb-pct { font-size: 14px; font-weight: 800; flex-shrink: 0; background: #eef2ff; border: 1px solid #c7d2fe; color: #4338ca; padding: 4px 8px; border-radius: 999px; }

                .wpd-empty { text-align: center; padding: 32px 16px; color: var(--text-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 6px; }

                /* Modal */
                .wpd-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 24px; animation: wpdFade 0.2s ease; }
                @keyframes wpdFade { from { opacity: 0; } to { opacity: 1; } }
                .wpd-modal { background: var(--panel, white); border-radius: 18px; width: 100%; max-width: 560px; max-height: 80vh; display: flex; flex-direction: column; box-shadow: 0 20px 60px rgba(0,0,0,0.2); animation: wpdUp 0.25s ease; }
                @keyframes wpdUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                .wpd-modal-head { display: flex; align-items: center; justify-content: space-between; padding: 18px 20px; border-bottom: 1px solid var(--border, #e2e8f0); }
                .wpd-modal-head h3 { font-size: 17px; font-weight: 700; margin: 0; color: var(--text, #1e293b); }
                .wpd-modal-sub { font-size: 13px; color: var(--text-light, #64748b); }
                .wpd-modal-x { background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-light, #64748b); padding: 4px 8px; }
                .wpd-modal-act { padding: 12px 20px 0; }
                .wpd-go-btn { width: 100%; padding: 12px; background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: white; border: none; border-radius: 12px; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.2s; }
                .wpd-go-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(139,92,246,0.3); }
                .wpd-modal-body { flex: 1; overflow-y: auto; padding: 16px 20px; }
                .wpd-sent-list { display: flex; flex-direction: column; gap: 8px; }
                .wpd-sent-item { display: flex; align-items: center; gap: 12px; background: var(--bg, #f8fafc); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 12px 14px; cursor: pointer; transition: all 0.15s; }
                .wpd-sent-item:hover { border-color: #8B5CF6; background: #faf5ff; transform: translateX(4px); }
                .wpd-sent-num { width: 28px; height: 28px; background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0; }
                .wpd-sent-text { flex: 1; min-width: 0; }
                .wpd-sent-text p { font-size: 14px; color: var(--text, #1e293b); margin: 0; line-height: 1.5; }
                .wpd-sent-hint { font-size: 12px; color: var(--text-light, #94a3b8); margin-top: 4px !important; }

                body.dark-mode .wpd-page { color: #e2e8f0; }
                body.dark-mode .wpd-back,
                body.dark-mode .wpd-stat-chip,
                body.dark-mode .wpd-col,
                body.dark-mode .wpd-lb-row,
                body.dark-mode .wpd-modal,
                body.dark-mode .wpd-sent-item {
                    background: #0f172a;
                    border-color: #334155;
                    color: #e2e8f0;
                    box-shadow: none;
                }
                body.dark-mode .wpd-topic-row:hover,
                body.dark-mode .wpd-sent-item:hover {
                    background: #111827;
                    border-color: #60a5fa;
                }
                body.dark-mode .wpd-topic-row.done,
                body.dark-mode .wpd-lb-row.top {
                    background: rgba(22, 101, 52, 0.18);
                    border-color: rgba(74, 222, 128, 0.32);
                }
                body.dark-mode .wpd-path-title,
                body.dark-mode .wpd-col-header h2,
                body.dark-mode .wpd-topic-title,
                body.dark-mode .wpd-lb-name,
                body.dark-mode .wpd-modal-head h3,
                body.dark-mode .wpd-sent-text p {
                    color: #f8fafc;
                }
                body.dark-mode .wpd-topic-num,
                body.dark-mode .wpd-progress-mini,
                body.dark-mode .wpd-lb-pct {
                    background: #1e293b;
                    border-color: #334155;
                    color: #bfdbfe;
                }

                @keyframes spin { to { transform: rotate(360deg); } }

                @media (max-width: 768px) {
                    .wpd-page { padding: 16px 14px 100px; }
                    .wpd-grid { grid-template-columns: 1fr; }
                    .wpd-topics-list { max-height: none; }
                    .wpd-stat-chip { font-size: 11px; padding: 4px 8px; }
                    .wpd-path-title { font-size: 16px; width: 100%; order: -1; margin-bottom: 4px; }
                    .wpd-stats-inline { justify-content: flex-start; width: 100%; }
                    .hide-on-mobile { display: none; }
                    .show-on-mobile { display: flex; }
                    .wpd-mobile-lb-btn {
                        position: fixed;
                        bottom: 80px;
                        left: 50%;
                        transform: translateX(-50%);
                        background: linear-gradient(135deg, #f59e0b, #d97706);
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 20px;
                        font-size: 14px;
                        font-weight: 700;
                        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
                        z-index: 100;
                    }
                }
            `})]})}export{O as default};
