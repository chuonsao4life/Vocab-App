import{f as gt,a as bt,y as xt,r as s,B as L,j as e,L as ht,z as Ve,C as ft,d as Ue,m as Ye,w as ut}from"./index-VshC62E5.js";import{a as _e,r as wt}from"./renderAiRichText-DAnwssBH.js";import{g as yt,a as kt,b as Ta,F as _a,c as Ea,d as vt,f as Ia,e as Ee,r as jt}from"./ieltsWritingSections-D0AdG2IS.js";import{A as Ra}from"./AiGradingStatus-CRpTVXJE.js";const St="https://apinguphap.luyentu.com",Ba="writing_show_sample_answer_hint",Nt="writing_ielts_section_progress_v1",Ma=5,Ct=20,ne=p=>String(p||"").replace(/\s*\[\[BR\]\]\s*$/,""),At=p=>/\s*\[\[BR\]\]\s*$/.test(String(p||"")),zt=p=>String(p||"").replace(/\s+/g," ").trim().toLowerCase(),Tt=p=>{var B,re;const S=new Set,m=[[]];for(const N of p){const F=m[m.length-1],o=zt((B=N.sentence)==null?void 0:B.referenceTranslation);(!o||!S.has(o))&&(F.push(N),o&&S.add(o)),At(((re=N.sentence)==null?void 0:re.vietnameseText)||"")&&F.length&&m.push([])}return m.filter(N=>N.length>0)},Ha=p=>`${Nt}:${p}:paragraph`,_t=p=>{if(!p)return null;try{const S=localStorage.getItem(Ha(p));if(!S)return null;const m=JSON.parse(S);return m&&typeof m=="object"?m:null}catch{return null}},Et=(p,S)=>{if(p)try{localStorage.setItem(Ha(p),JSON.stringify({version:1,updatedAt:new Date().toISOString(),...S}))}catch{}},Xe=p=>p&&typeof p=="object"&&!Array.isArray(p)?p:{};function $t({user:p,setUser:S}){var Na,Ca,Aa,za;const{topicId:m}=gt(),B=bt(),[re]=xt(),N=s.useRef(null),F=re.get("mode")==="paragraph",[o,Pa]=s.useState(null),[_,Wa]=s.useState([]),Y=_.length>0,x=F||!!o&&!Y,[f,oe]=s.useState(0),[E,se]=s.useState(""),[La,Ie]=s.useState(!0),[C,de]=s.useState(!1),[ce,le]=s.useState(null),[c,A]=s.useState(null),[qe,pe]=s.useState(!1),[Je,me]=s.useState(""),[w,Fa]=s.useState(()=>{try{return localStorage.getItem(Ba)!=="false"}catch{return!0}}),[Qe,I]=s.useState(""),[Ze,Re]=s.useState({}),Be=s.useRef([]),[X,ea]=s.useState([]),[Ga,Me]=s.useState(!1),[aa,$]=s.useState(new Set),[ta,ge]=s.useState(!1),[ia,q]=s.useState(new Set),[na,J]=s.useState(0),[ra,G]=s.useState(0),[oa,H]=s.useState({}),[be,Da]=s.useState(!1),[Oa,Q]=s.useState(!1),[k,xe]=s.useState(0),[he,$e]=s.useState({}),[D,fe]=s.useState({}),[Ka,ue]=s.useState({}),[He,we]=s.useState({}),[Va,Pe]=s.useState({}),[P,sa]=s.useState(!1),[We,da]=s.useState(!1),[Ua,Le]=s.useState(!1),[Ya,Z]=s.useState(!1),[ye,Fe]=s.useState(!1),ee=s.useRef(null),ae=s.useRef(null),[ca,Ge]=s.useState(0),ke=s.useRef(!1),la=a=>a.toLowerCase().replace(/[''`]/g,"").trim().replace(/[.!?]+$/,""),pa=()=>{$(new Set),ge(!1),q(new Set),J(0),G(0),H({})},Xa=()=>{const a=!w;Fa(a);try{localStorage.setItem(Ba,String(a))}catch{}a||(pa(),pe(!1),me(""))};s.useEffect(()=>{m&&(Ie(!0),Fe(!1),L.getPracticeInfo(m).then(a=>{var i;const t=a.data,n=(((i=t.topic)==null?void 0:i.sentences)||[]).sort((r,l)=>(r.orderIndex||0)-(l.orderIndex||0));if(n.length===0){B(`/writing/essay/${m}`,{replace:!0});return}if(Pa(t.topic),Wa(n),t.sentenceScores&&Re(t.sentenceScores),oe(t.currentIndex||0),F||n.length===0){const r=_t(m),l=Xe(t.sectionFeedbacks);$e(Xe(r==null?void 0:r.sectionDrafts)),fe(l),we(Xe(r==null?void 0:r.sectionHints)),xe(Number.isInteger(r==null?void 0:r.activeSectionIndex)?r.activeSectionIndex:0),Pe({})}else $e({}),fe({}),we({}),xe(0),Pe({});Fe(!0),Ie(!1)}).catch(()=>{Fe(!0),Ie(!1)}))},[m,F,B]);const d=_[f],ma=ne((d==null?void 0:d.vietnameseText)||""),ga=(o==null?void 0:o.type)==="ielts_part1",ba=(a,t)=>yt(o==null?void 0:o.type,a==null?void 0:a.section)||kt(o==null?void 0:o.type,t),De=ba(d,f),O=Ta(o==null?void 0:o.type).map(a=>({...a,sentences:_.map((t,n)=>({sentence:t,index:n})).filter(t=>ba(t.sentence,t.index)===a.id)})).filter(a=>a.sentences.length>0),xa=Y?O:Ta(o==null?void 0:o.type).map(a=>({...a,sentences:[]})),v=x&&xa.length>0?[...xa,_a]:O,z=v[Math.min(k,Math.max(v.length-1,0))],j=(z==null?void 0:z.id)===_a.id,h=j?null:z,g=(z==null?void 0:z.id)||De,ha=(z==null?void 0:z.label)||Ea(o==null?void 0:o.type,g),Oe=vt(o==null?void 0:o.type,g),qa=O.flatMap(a=>a.sentences).map(({sentence:a})=>ne(a.vietnameseText||"")).filter(Boolean).join(`
`),Ja=O.flatMap(a=>a.sentences).map(({sentence:a})=>a.referenceTranslation||"").filter(Boolean).join(`

`),Qa=((Na=h==null?void 0:h.sentences)==null?void 0:Na.map(({sentence:a})=>ne(a.vietnameseText||"")).filter(Boolean).join(`
`))||(j?qa:ma),te=((Ca=h==null?void 0:h.sentences)==null?void 0:Ca.map(({sentence:a})=>a.referenceTranslation||"").filter(Boolean).join(" "))||(j?Ja:(d==null?void 0:d.referenceTranslation)||""),K=he[g]||"",y=D[g]||null,T=Ka[g]||null,fa=He[g]||"",ua=!!Va[g],Ke=v.map(a=>({id:a.id,label:a.label,draft:he[a.id]||""})).filter(a=>a.draft.trim());s.useEffect(()=>{v.length>0&&k>=v.length&&xe(0)},[k,v.length]),s.useEffect(()=>{!x||!m||!ye||Et(m,{activeSectionIndex:k,sectionDrafts:he,sectionHints:He})},[k,x,he,He,ye,m]),s.useEffect(()=>{var t;if(!x||!ye||j||!((t=h==null?void 0:h.sentences)!=null&&t[0]))return;const a=h.sentences[0].index;f!==a&&oe(a)},[h,f,j,x,ye]);const wa=o!=null&&o.vocabularyHints?(()=>{const a=String(o.vocabularyHints||"").trim();if(!a)return"";try{const t=JSON.parse(a);if(Array.isArray(t))return t.map(n=>String(n||"").trim()).filter(Boolean).join(`
`)}catch{}return a})():"",W=()=>{if(!(o!=null&&o.prompt))return"";const a=o.prompt.indexOf("---BILINGUAL---");return a!==-1?o.prompt.substring(0,a).trim():o.prompt},R=d?d.referenceTranslation.replace(/[.!?]+$/,"").split(/\s+/):[],ya=a=>aa.has(a)||ia.has(a);s.useEffect(()=>{w||pa()},[w,d==null?void 0:d.id]);const Za=a=>{if(!w){q(new Set),J(0);return}if(!d||!a){q(new Set),J(0);return}const t=d.referenceTranslation.replace(/[.!?]+$/,""),n=la(a),i=la(t);let r=0,l=0;for(;l<n.length&&r<i.length&&n[l]===i[r];)l++,r++;let b=0,M=0;for(let u=0;u<t.length&&M<r;u++)/[''`]/.test(t[u])||M++,b=u+1;J(b);const U=new Set;let ze=0;for(let u=0;u<R.length;u++){const Te=ze+R[u].length;if(b>=Te)U.add(u);else break;ze=Te+1}q(U)},et=a=>{let t=0;for(let i=0;i<a;i++)t+=R[i].length+1;const n=R[a].length;return na<=t?0:Math.min(na-t,n)},at=a=>a.length<=1?a.length:Math.floor(a.length/2),ka=a=>{if(c||!w)return;const t=R[a],n=oa[a]||0;if(aa.has(a))$(i=>{const r=new Set(i);return r.delete(a),r}),H(i=>{const r={...i};return delete r[a],r}),G(i=>Math.max(0,i-1));else if(n>0)$(i=>{const r=new Set(i);return r.add(a),r}),H(i=>{const r={...i};return delete r[a],r});else{const i=at(t);i>=t.length?$(r=>{const l=new Set(r);return l.add(a),l}):H(r=>({...r,[a]:i})),G(r=>r+1)}},tt=()=>{c||!w||(ta?(ge(!1),$(new Set),H({}),G(0)):(ge(!0),$(new Set(R.map((a,t)=>t))),H({}),G(R.length)))},ve=(a,t)=>{if(!d)return;const n=t||E,i=(a==null?void 0:a.accuracy)??(c==null?void 0:c.accuracy)??0,r={index:f,userText:n,refText:d.referenceTranslation,viText:ne(d.vietnameseText),section:De,score:i},l=[...Be.current],b=l.findIndex(M=>M.index===f);b>=0?l[b]=r:l.push(r),Be.current=l,ea([...l])},je=async()=>{var a;if(S)try{const t=await ut.me();S(((a=t.data)==null?void 0:a.user)||t.data)}catch{}},Se=s.useRef(""),va=async()=>{if(!E.trim()||C||!d)return;let a=E.trim();a=a.charAt(0).toUpperCase()+a.slice(1),/[.!?]$/.test(a)||(a+="."),se(a),Se.current=a,de(!0),le("regular"),A(null),I("");const t=0;try{const i=(await L.submitTranslation(d.id,a,"normal",ra)).data||{},r=i.accuracyScore??0,l={accuracy:r,suggestion:i.aiSuggestion??"",improvements:Array.isArray(i.aiImprovements)?i.aiImprovements:[],comment:i.aiComment??"",coinsEarned:i.coinsEarned??0,expEarned:i.expGained??0,revealPenalty:t};A(l),ve(l,a),Re(b=>({...b,[d.id]:Math.max(b[d.id]||0,r)})),r>=70?Ue():Ye(),r===100&&Sa(),await je()}catch{const n={accuracy:0,suggestion:"",improvements:[],comment:"Lỗi kết nối."};A(n),ve(n,a)}de(!1),le(null)},ja=async()=>{if(!E.trim()||C||!d)return;let a=E.trim();a=a.charAt(0).toUpperCase()+a.slice(1),/[.!?]$/.test(a)||(a+="."),se(a),Se.current=a,de(!0),le("ai"),A(null),I("");try{const n={coins:0,exp:0};await L.submitTranslationStream(d.id,a,"normal",ra,{onStart:()=>I(""),onChunk:i=>{I(r=>`${r}${i||""}`.slice(-2800))},onResult:i=>{const r=(i==null?void 0:i.accuracy)??0,l={accuracy:r,suggestion:(i==null?void 0:i.suggestion)??"",improvements:Array.isArray(i==null?void 0:i.improvements)?i.improvements:[],comment:(i==null?void 0:i.comment)??"",coinsEarned:n.coins,expEarned:n.exp,revealPenalty:0};A(l),ve(l,a),Re(b=>({...b,[d.id]:Math.max(b[d.id]||0,r)})),r>=70?Ue():Ye(),r===100&&Sa()},onReward:i=>{n.coins=(i==null?void 0:i.coins)??(i==null?void 0:i.coinsEarned)??0,n.exp=(i==null?void 0:i.exp)??(i==null?void 0:i.expGained)??0,A(r=>r&&{...r,coinsEarned:n.coins,expEarned:n.exp})},onError:i=>{A({accuracy:0,suggestion:"",improvements:[],comment:(i==null?void 0:i.message)||"Không thể chấm AI lúc này.",coinsEarned:0,expEarned:0,revealPenalty:0})}}),await je()}catch{const t={accuracy:0,suggestion:"",improvements:[],comment:"Lỗi kết nối."};A(t),ve(t,a)}de(!1),le(null)},Sa=()=>{ke.current=!0,setTimeout(()=>{ke.current=!1},400),Ge(5),ae.current=setInterval(()=>{Ge(a=>a<=1?(clearInterval(ae.current),0):a-1)},1e3),ee.current=setTimeout(()=>Ne(),5e3)},V=()=>{Ge(0),ee.current&&(clearTimeout(ee.current),ee.current=null),ae.current&&(clearInterval(ae.current),ae.current=null)},ie=a=>{a<0||a>=_.length||(oe(a),se(""),Se.current="",A(null),pe(!1),me(""),I(""),$(new Set),ge(!1),q(new Set),J(0),G(0),H({}),V(),setTimeout(()=>{var t;return(t=N.current)==null?void 0:t.focus()},100))},Ne=()=>{f<_.length-1?ie(f+1):Me(!0)},it=async()=>{if(d)try{const a=await L.getHint(d.id);me(a.data.hint||"Không có gợi ý"),pe(!0)}catch{me("Không thể tải."),pe(!0)}},Ce=a=>{var n;const t=v[a];t&&(xe(a),!t.isFullEssay&&((n=t.sentences)!=null&&n[0])&&oe(t.sentences[0].index),A(null),I(""),V())},nt=a=>{$e(t=>({...t,[g]:a}))},rt=()=>{Pe(a=>({...a,[g]:!a[g]}))},ot=()=>{Z(!0)},st=()=>{Z(!1)},dt=()=>{Z(!1),Le(!1)},ct=async()=>{if(!(!h&&!j||We)){da(!0);try{const t=(await L.submitSectionWriting({topicId:m,section:g,intent:"hint",userText:K.trim()||"(Người học chưa viết gì.)",referenceText:te,instruction:`Hãy gợi ý cách viết phần này, chưa cần chấm điểm. ${Oe}`,prompt:W()})).data||{},n=[t.comment,...Array.isArray(t.improvements)?t.improvements:[]].filter(Boolean).join(`
`);we(i=>({...i,[g]:n||"Hãy bám sát instruction, viết rõ ý chính và dùng câu mẫu tự nhiên."})),await je()}catch(a){we(t=>{var n,i;return{...t,[g]:((i=(n=a==null?void 0:a.response)==null?void 0:n.data)==null?void 0:i.message)||"Không lấy được gợi ý AI lúc này."}})}finally{da(!1)}}},lt=(a,t)=>{ue(n=>({...n,[a]:{text:"",streaming:!0}})),L.streamSectionAnalysis(t,{onChunk:n=>{ue(i=>{var r;return{...i,[a]:{text:(((r=i[a])==null?void 0:r.text)||"")+String(n||""),streaming:!0}}})},onError:n=>{ue(i=>{var r;return{...i,[a]:{text:((r=i[a])==null?void 0:r.text)||String((n==null?void 0:n.message)||"Không tải được phân tích chi tiết."),streaming:!1}}})},onDone:()=>{ue(n=>({...n,[a]:{...n[a]||{text:""},streaming:!1}}))}})},pt=async()=>{if(!(!h&&!j||!K.trim()||P)){sa(!0),Le(!0),Z(!1),I("");try{const a=await L.submitSectionWritingStream({topicId:m,section:g,userText:K.trim(),referenceText:te,instruction:Oe,prompt:W()},{onChunk:n=>I(i=>i+String(n||""))}),t={accuracy:a.accuracy??0,bandScore:a.bandScore,criteriaBands:a.criteriaBands||null,suggestion:a.suggestion??te,improvements:Array.isArray(a.improvements)?a.improvements:[],comment:a.comment??"",submissionId:a.submissionId};fe(n=>({...n,[g]:t})),t.accuracy>=70?Ue():Ye(),lt(g,{topicId:m,section:g,userText:K.trim(),referenceText:te,instruction:Oe,prompt:W(),bandScore:t.bandScore,criteriaBands:t.criteriaBands}),await je()}catch(a){fe(t=>{var n,i;return{...t,[g]:{accuracy:0,bandScore:0,criteriaBands:null,suggestion:te,improvements:[],comment:((i=(n=a==null?void 0:a.response)==null?void 0:n.data)==null?void 0:i.message)||(a==null?void 0:a.message)||"Lỗi kết nối khi chấm phần này."}}})}finally{sa(!1),Le(!1),Z(!1),I("")}}},mt=a=>{if(a.key===" "&&a.ctrlKey){if(a.preventDefault(),c||!w)return;for(let t=0;t<R.length;t++)if(!ya(t)){ka(t);break}return}if(a.key==="Enter"&&a.ctrlKey&&!a.shiftKey){a.preventDefault(),ja();return}if(a.key==="Enter"&&!a.shiftKey)if(a.preventDefault(),c&&E.trim()===Se.current){if(ke.current)return;V(),Ne()}else va()};s.useEffect(()=>{if(!c)return;const a=t=>{if(t.key==="Enter"&&!t.shiftKey&&!t.ctrlKey){if(t.target===N.current||ke.current)return;t.preventDefault(),V(),Ne()}};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[c,f,_.length]);const Ae=a=>a>=80?"#16a34a":a>=50?"#f59e0b":"#ef4444";if(La)return e.jsx(ht,{label:"Đang tải bài luyện IELTS..."});if(!o)return e.jsxs("div",{style:{textAlign:"center",padding:40},children:[e.jsx("p",{children:"Không tìm thấy đề bài."}),e.jsx("button",{onClick:()=>B(-1),style:{marginTop:12,padding:"8px 20px",cursor:"pointer",borderRadius:8,border:"1px solid #e2e8f0"},children:"Quay lại"})]});if(Ga){const a=Object.values(Ze),t=a.length>0?Math.round(a.reduce((n,i)=>n+i,0)/a.length):0;return e.jsxs("div",{className:"iw-page",children:[e.jsxs("div",{style:{textAlign:"center",padding:"40px 20px"},children:[e.jsx("div",{style:{fontSize:64},children:t>=70?"🎉":"💪"}),e.jsx("h2",{style:{fontSize:22,fontWeight:800,margin:"16px 0"},children:"Hoàn thành!"}),e.jsx("p",{style:{color:"#64748b",marginBottom:20},children:o.title}),e.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:32,marginBottom:24},children:[e.jsxs("div",{children:[e.jsx("span",{style:{fontSize:28,fontWeight:800,color:"#0EA5E9"},children:_.length}),e.jsx("br",{}),e.jsx("small",{children:"Tổng câu"})]}),e.jsxs("div",{children:[e.jsx("span",{style:{fontSize:28,fontWeight:800,color:Ae(t)},children:t}),e.jsx("br",{}),e.jsx("small",{children:"Điểm TB"})]})]}),e.jsxs("div",{style:{textAlign:"left",maxWidth:700,margin:"0 auto",background:"var(--panel,white)",border:"2px solid var(--border,#e2e8f0)",borderRadius:14,padding:20},children:[e.jsx("h3",{style:{fontSize:14,fontWeight:700,color:"#64748b",marginBottom:10},children:"📝 Đoạn văn của bạn:"}),[...X].sort((n,i)=>n.index-i.index).map((n,i)=>e.jsx("span",{style:{color:n.score>=80?"#16a34a":n.score>=50?"#f59e0b":"#ef4444",fontWeight:500,display:"block",whiteSpace:"pre-wrap",marginBottom:8},children:n.userText},i))]}),e.jsxs("div",{style:{display:"flex",gap:12,justifyContent:"center",marginTop:20},children:[e.jsx("button",{onClick:()=>{Me(!1),Be.current=[],ea([]),ie(0)},style:{padding:"10px 24px",borderRadius:10,border:"none",background:"#0EA5E9",color:"white",fontWeight:700,cursor:"pointer"},children:"🔄 Làm lại"}),e.jsx("button",{onClick:()=>B(-1),style:{padding:"10px 24px",borderRadius:10,border:"1px solid #e2e8f0",background:"white",cursor:"pointer"},children:"← Quay lại"})]})]}),e.jsx("style",{children:$a})]})}return e.jsxs("div",{className:`iw-page ${x?"iw-page-paragraph":""}`,children:[e.jsxs("div",{className:`iw-header ${x?"iw-header-compact":""}`,children:[e.jsxs("button",{className:"iw-back",onClick:()=>B(-1),children:["<-"," Quay lại"]}),x?e.jsx("div",{className:"iw-section-tabs iw-section-tabs--header",children:v.map((a,t)=>e.jsxs("button",{type:"button",className:`iw-section-tab ${t===k?"active":""} ${D[a.id]?"done":""}`,onClick:()=>Ce(t),children:[e.jsx("span",{children:a.label}),D[a.id]&&e.jsx("small",{children:D[a.id].bandScore!==void 0?`B${Ia(D[a.id].bandScore)}`:D[a.id].accuracy})]},a.id))}):e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"iw-header-main",children:e.jsx("h1",{children:ga?"Writing Task 1":"Writing Task 2"})}),e.jsx("div",{className:"iw-header-tools",children:e.jsx("button",{type:"button",className:`iw-sample-toggle ${w?"active":""}`,onClick:Xa,title:w?"Ẩn câu mẫu và gợi ý":"Hiện câu mẫu và gợi ý",children:w?"Ẩn gợi ý":"Hiện gợi ý"})})]})]}),e.jsxs("div",{className:"iw-body",children:[e.jsxs("div",{className:"iw-left",children:[!x&&W()&&e.jsxs("div",{className:"iw-prompt-box",children:[e.jsx("h3",{children:"📋 Đề bài"}),e.jsx("p",{children:W()})]}),o.promptImage&&(!x||ga)&&e.jsx("div",{className:"iw-chart-box",children:e.jsx("img",{src:o.promptImage.startsWith("http")?o.promptImage:`${St}${o.promptImage}`,alt:"Chart",className:"iw-chart-img"})}),x&&h&&e.jsxs("div",{className:"iw-left-section-nav",children:[e.jsx("button",{className:"iw-nav-btn",onClick:()=>Ce(k-1),disabled:k===0,children:"← Phần trước"}),e.jsx("button",{className:"iw-nav-btn primary",onClick:()=>{k<v.length-1?Ce(k+1):Me(!0)},children:k<v.length-1?"Phần tiếp theo →":"Hoàn thành"})]}),wa&&e.jsxs("div",{className:"iw-vocab-box",children:[e.jsxs("button",{type:"button",className:"iw-vocab-header ui-reset-button",onClick:()=>Da(!be),"aria-expanded":be,children:[e.jsx("h3",{children:"💡 Gợi ý dàn ý"}),e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",style:{transform:be?"rotate(180deg)":"rotate(0)",transition:"0.2s"},children:e.jsx("path",{d:"M6 9l6 6 6-6"})})]}),be&&e.jsx("div",{className:"iw-vocab-outline",children:wa})]}),x&&e.jsxs("div",{className:"iw-guide-card",children:[e.jsx("h3",{children:"Trước khi viết"}),e.jsx("p",{children:Y?"Đọc đề, xác định ý chính, rồi viết từng phần theo thứ tự. Mỗi ô bên phải là một câu trong bài hoàn chỉnh.":"Bài này chưa có bài mẫu. Đọc đề, viết từng phần theo thứ tự rồi nộp cho AI chấm, hoặc viết cả bài ở tab Toàn bài."})]})]}),e.jsxs("div",{className:"iw-right",children:[x&&W()&&e.jsxs("div",{className:"iw-essay-prompt",children:[e.jsx("strong",{children:"Đề bài:"}),e.jsx("span",{children:W()})]}),x&&(h||j)&&e.jsxs("div",{className:"iw-section-workspace",children:[fa&&e.jsx("div",{className:"iw-hint iw-section-ai-hint",children:fa}),ua&&e.jsxs("div",{className:"iw-meaning-panel",children:[e.jsx("strong",{children:"Nghĩa tham khảo"}),e.jsx("p",{children:Qa})]}),e.jsx("textarea",{ref:N,className:"iw-input iw-section-input",value:K,onChange:a=>nt(a.target.value),placeholder:j?"Nhập toàn bài của bạn ở đây...":`Viết phần ${ha} ở đây...`,rows:8,disabled:P,autoFocus:!0}),e.jsxs("div",{className:"iw-submit-row iw-section-submit-row",children:[e.jsx("button",{type:"button",className:"iw-submit iw-submit-hint",onClick:ct,disabled:We||P,children:We?"AI đang gợi ý...":"Gợi ý AI"}),Y&&e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"iw-submit iw-meaning-btn",onClick:rt,children:ua?"Ẩn gợi ý nghĩa":"Gợi ý nghĩa"}),e.jsx("button",{type:"button",className:"iw-submit iw-sample-answer-btn",onClick:()=>Q(!0),children:"Xem toàn bài mẫu"})]}),e.jsx("button",{type:"button",className:"iw-submit iw-submit-ai",onClick:pt,disabled:!K.trim()||P,children:P?"AI đang chấm...":e.jsxs("span",{className:"iw-cost-label",children:[j?"Nộp toàn bài":"Nộp bài"," (-",Ct,e.jsx(Ve,{size:14}),")"]})})]}),y&&e.jsxs("div",{className:"iw-feedback",children:[e.jsxs("div",{className:"iw-band-grid",children:[e.jsxs("div",{className:"iw-band-card iw-band-card-main",children:[e.jsx("span",{children:"Band Score"}),e.jsx("strong",{children:Ia(y.bandScore??0)}),e.jsxs("em",{children:[y.accuracy,"/100"]})]}),e.jsxs("div",{className:"iw-band-card",children:[e.jsx("span",{children:"Task Achievement (Hoàn thành nhiệm vụ)"}),e.jsx("strong",{children:Ee(y,"taskAchievement")})]}),e.jsxs("div",{className:"iw-band-card",children:[e.jsx("span",{children:"Coherence & Cohesion (Mạch lạc & liên kết)"}),e.jsx("strong",{children:Ee(y,"coherenceCohesion")})]}),e.jsxs("div",{className:"iw-band-card",children:[e.jsx("span",{children:"Lexical Resource (Từ vựng)"}),e.jsx("strong",{children:Ee(y,"lexicalResource")})]}),e.jsxs("div",{className:"iw-band-card",children:[e.jsx("span",{children:"Grammatical Range & Accuracy (Ngữ pháp)"}),e.jsx("strong",{children:Ee(y,"grammaticalRangeAccuracy")})]})]}),e.jsxs("div",{className:"iw-fb-section",children:[e.jsx("label",{children:"Nhận xét:"}),e.jsx("p",{className:"iw-fb-text",children:_e(y.comment)})]}),((Aa=y.improvements)==null?void 0:Aa.length)>0&&e.jsxs("div",{className:"iw-fb-section",children:[e.jsx("label",{children:"Gợi ý tăng band:"}),e.jsx("ul",{className:"iw-fb-list",children:y.improvements.map((a,t)=>e.jsx("li",{children:_e(a)},t))})]}),y.suggestion&&e.jsxs("div",{className:"iw-fb-section",children:[e.jsx("label",{children:j?"Bài mẫu hoàn chỉnh:":"Đoạn mẫu cho phần này:"}),e.jsx("p",{className:"iw-fb-ref",children:y.suggestion})]}),((T==null?void 0:T.text)||(T==null?void 0:T.streaming))&&e.jsxs("div",{className:"iw-fb-section iw-analysis-section",children:[e.jsxs("label",{children:["Phân tích chi tiết & bài mẫu",T.streaming&&e.jsx("span",{className:"iw-analysis-live",children:" đang viết…"})]}),e.jsxs("div",{className:"iw-analysis-body",children:[T.text?jt(T.text):"Đang chuẩn bị phân tích chi tiết…",T.streaming&&e.jsx("span",{className:"iw-analysis-caret","aria-hidden":"true"})]})]})]}),Ke.length>0&&e.jsxs("div",{className:"iw-user-draft-panel",children:[e.jsxs("div",{className:"iw-user-draft-panel__head",children:[e.jsx("h3",{children:"Bài đã viết của bạn"}),e.jsxs("span",{children:[Ke.length,"/",v.length," phần"]})]}),e.jsx("div",{className:"iw-user-draft-list",children:Ke.map(a=>e.jsxs("article",{className:`iw-user-draft-section ${a.id===g?"active":""}`,children:[e.jsx("strong",{children:a.label}),e.jsx("p",{children:a.draft})]},a.id))})]})]}),!x&&d&&e.jsxs("div",{className:"iw-practice",children:[e.jsxs("div",{className:"iw-vi-section",children:[e.jsxs("div",{className:"iw-section-topbar",children:[e.jsx("div",{className:"iw-section-heading",children:Ea(o==null?void 0:o.type,De)}),e.jsx("div",{className:"iw-dots iw-dots-inline",children:_.map((a,t)=>{const n=Ze[a.id],i=X.some(r=>r.index===t);return e.jsxs("button",{type:"button",className:"iw-dot-wrap ui-reset-button",onClick:()=>ie(t),"aria-label":`Đi tới câu ${t+1}`,children:[e.jsx("div",{className:`iw-dot ${t===f?"active":""} ${i||n>0?"done":""}`}),n>0&&e.jsx("span",{className:"iw-dot-score",style:{color:Ae(n)},children:n})]},t)})}),e.jsx("button",{type:"button",className:"iw-view-essay-btn",onClick:()=>Q(!0),children:"📖 Xem toàn bài"})]}),e.jsxs("p",{className:"iw-vi-text",children:[e.jsx("span",{className:"iw-vi-label",children:"Nghĩa:"})," ",ma]})]}),w&&e.jsxs("div",{className:"iw-masked",children:[e.jsxs("div",{className:"iw-masked-header",children:[e.jsx("span",{className:"iw-masked-label",children:"📝 Câu mẫu (viết đúng để mở từ):"}),e.jsx("button",{className:"iw-reveal-btn",onClick:tt,disabled:!!c,children:ta?"🙈 Ẩn":"👁 Hiện tất cả"})]}),e.jsx("div",{className:"iw-masked-row",children:R.map((a,t)=>{const n=ya(t),i=oa[t]||0,r=n?0:et(t),l=Math.max(i,r),b=!n&&l>0,M=ia.has(t)?"auto":n?"revealed":b?"partial":"";return e.jsx("button",{className:`iw-mask-btn ${M}`,onClick:()=>ka(t),disabled:!!c,children:n?e.jsx("span",{className:"iw-mask-word",children:a}):b?e.jsxs("span",{children:[e.jsx("span",{style:{color:"#16a34a"},children:a.slice(0,l)}),e.jsx("span",{style:{color:"#94a3b8"},children:"*".repeat(a.length-l)})]}):e.jsx("span",{className:"iw-mask-hidden",children:"*".repeat(a.replace(/[^a-zA-Z]/g,"").length)})},t)})})]}),w&&(qe&&Je?e.jsxs("div",{className:"iw-hint",children:["💡 ",Je]}):!qe&&!c&&e.jsx("button",{className:"iw-hint-btn",onClick:it,children:"💡 Xem gợi ý"})),e.jsx("textarea",{ref:N,className:"iw-input",value:E,onChange:a=>{se(a.target.value),ee.current&&V(),w&&Za(a.target.value)},onKeyDown:mt,placeholder:"Nhập bản dịch tiếng Anh...",rows:2,disabled:C,autoFocus:!0}),e.jsxs("div",{className:"iw-submit-row",children:[e.jsx("button",{className:"iw-submit iw-submit-regular",onClick:va,disabled:!E.trim()||C,children:C&&ce==="regular"?"Đang nộp...":"Nộp (Enter)"}),e.jsx("button",{className:"iw-submit iw-submit-ai",onClick:ja,disabled:!E.trim()||C,children:C&&ce==="ai"?"AI đang chấm...":e.jsxs("span",{className:"iw-cost-label",children:["AI chấm"," (-",Ma,e.jsx(Ve,{size:14}),")"]})})]}),C&&!c&&ce==="ai"&&e.jsx("div",{style:{marginTop:12},children:e.jsx(Ra,{active:C,streamText:Qe,title:"AI đang chấm bài IELTS",variant:"sky",user:p})}),C&&!c&&ce==="regular"&&e.jsx("div",{className:"iw-feedback",children:e.jsx("p",{className:"iw-fb-text",children:"Đang nộp thường và tính điểm theo phần trăm hoàn thành câu..."})}),c&&e.jsxs("div",{className:"iw-feedback",children:[e.jsxs("div",{className:"iw-score-row",style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("div",{className:"iw-score-badge",style:{borderColor:Ae(c.accuracy)},children:[e.jsx("span",{style:{color:Ae(c.accuracy),fontSize:22,fontWeight:800},children:c.accuracy}),e.jsx("span",{style:{fontSize:10,color:"#94a3b8"},children:"điểm"})]}),e.jsxs("div",{style:{display:"flex",gap:8},children:[c.coinsEarned>0&&e.jsxs("span",{style:{color:"#f59e0b",fontWeight:700,fontSize:14,background:"rgba(245, 158, 11, 0.1)",padding:"6px 10px",borderRadius:8,display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(ft,{size:15})," ",e.jsxs("span",{children:["+",c.coinsEarned]})]}),c.expEarned>0&&e.jsxs("span",{style:{color:"#3b82f6",fontWeight:700,fontSize:14,background:"rgba(59, 130, 246, 0.1)",padding:"6px 10px",borderRadius:8},children:["⭐ +",c.expEarned," XP"]})]})]}),e.jsxs("div",{className:"iw-fb-section",style:{display:"none"},children:[e.jsx("label",{children:"✅ Đáp án:"}),e.jsx("p",{className:"iw-fb-ref",children:d.referenceTranslation})]}),c.suggestion&&e.jsxs("div",{className:"iw-fb-section",children:[e.jsx("label",{children:"📝 Gợi ý sửa:"}),e.jsx("p",{className:"iw-fb-text",children:wt(c.suggestion,{fallbackOptions:{boldStyle:{color:"#16a34a",fontWeight:700},strikeStyle:{color:"#dc2626"}}})})]}),((za=c.improvements)==null?void 0:za.length)>0&&e.jsxs("div",{className:"iw-fb-section",children:[e.jsx("label",{children:"📋 Chi tiết:"}),e.jsx("ul",{className:"iw-fb-list",children:c.improvements.map((a,t)=>e.jsx("li",{children:_e(a)},t))})]}),c.comment&&e.jsxs("div",{className:"iw-fb-section",children:[e.jsx("label",{children:"💬 Nhận xét:"}),e.jsx("p",{style:{margin:0,fontSize:13,color:"var(--text,#334155)"},children:_e(c.comment)})]}),e.jsxs("div",{className:"iw-nav",children:[e.jsx("button",{className:"iw-nav-btn",onClick:()=>ie(f-1),disabled:f===0,children:"← Trước"}),ca>0&&e.jsxs("button",{className:"iw-nav-btn iw-pause",onClick:V,children:["⏸ (",ca,"s)"]}),e.jsx("button",{className:"iw-nav-btn primary",onClick:Ne,children:f<_.length-1?"Tiếp (Enter) →":"✓ Hoàn thành"})]})]}),X.length>0&&e.jsxs("div",{className:"iw-completed",children:[e.jsx("h4",{children:"📝 Các câu đã viết:"}),e.jsx("div",{className:"iw-paragraph",children:[...X].sort((a,t)=>a.index-t.index).map((a,t)=>e.jsx("span",{className:`iw-para-sentence ${a.score>=80?"good":a.score>=50?"ok":"low"}`,title:`Câu ${a.index+1}: ${a.viText} (${a.score} điểm)`,children:a.userText},t))})]}),e.jsxs("div",{className:"iw-shortcuts",children:[e.jsxs("span",{children:[e.jsx("kbd",{children:"Ctrl"}),"+",e.jsx("kbd",{children:"Space"})," Mở từ"]}),e.jsxs("span",{children:[e.jsx("kbd",{children:"Enter"})," Nộp thường / Tiếp"]}),e.jsxs("span",{children:[e.jsx("kbd",{children:"Ctrl"}),"+",e.jsx("kbd",{children:"Enter"})," ",e.jsxs("span",{className:"iw-cost-label",children:["AI chấm"," (-",Ma,e.jsx(Ve,{size:13}),")"]})]})]})]})]})]}),Ua&&P&&e.jsx("div",{className:"iw-grading-modal",role:"dialog","aria-modal":"true",children:e.jsxs("div",{className:"iw-grading-dialog",children:[e.jsx("button",{type:"button",className:"iw-grading-close",onClick:ot,"aria-label":"Đóng popup chấm bài",children:"×"}),e.jsx(Ra,{active:P,streamText:Qe,title:`Đang chấm ${ha}`,variant:"sky",user:p}),Ya&&e.jsxs("div",{className:"iw-grading-confirm",children:[e.jsx("strong",{children:"Ẩn popup chấm bài?"}),e.jsx("p",{children:"AI vẫn tiếp tục chấm và kết quả sẽ hiện trên trang khi hoàn tất."}),e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:st,children:"Tiếp tục xem"}),e.jsx("button",{type:"button",className:"primary",onClick:dt,children:"Ẩn popup"})]})]})]})}),Y&&Oa&&e.jsx("div",{className:"iw-sample-modal-backdrop",onClick:()=>Q(!1),children:e.jsxs("div",{className:"iw-sample-modal",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"iw-sample-modal__header",children:[e.jsx("div",{className:"iw-sample-modal__title",children:e.jsx("h3",{children:o.title})}),e.jsx("button",{className:"iw-sample-modal__close",type:"button","aria-label":"Đóng",onClick:()=>Q(!1),children:"×"})]}),e.jsx("div",{className:"iw-sample-modal__body",children:O.map(a=>e.jsxs("div",{className:"iw-sample-modal__section",children:[e.jsx("div",{className:"iw-section-heading",children:a.label}),e.jsx("div",{className:"iw-sample-modal__prose",children:Tt(a.sentences).map((t,n)=>e.jsx("p",{className:"iw-sample-paragraph",children:t.map(({sentence:i,index:r},l)=>{const b=X.some(u=>u.index===r),M=r===f,U=i.referenceTranslation||"",ze=l<t.length-1&&U&&!/\s$/.test(U);return e.jsxs("span",{className:`iw-sample-sentence ${M?"current":""} ${b?"done":""}`,onClick:()=>{const u=O.findIndex(Te=>Te.id===a.id);x&&u>=0?Ce(u):ie(r),Q(!1)},title:ne(i.vietnameseText||"")||`Chuyển đến câu ${r+1}`,children:[U,ze?" ":""]},i.id)})},`${a.id}-${n}`))})]},a.id))})]})}),e.jsx("style",{children:$a})]})}const $a=`
    .iw-page { max-width: 1200px; margin: 0 auto; padding: 24px 20px 100px; }
    .iw-page-paragraph {
        max-width: none;
        min-height: 100vh;
        margin: 0;
        padding: 0 0 80px;
        background: #f8fafc;
    }
    .iw-header { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
        .iw-page-paragraph .iw-header {
            position: sticky;
            top: 0;
            z-index: 5;
            align-items: center;
            margin: 0;
        padding: 10px 18px;
        background: rgba(255, 255, 255, 0.96);
            border-bottom: 1px solid #e2e8f0;
            box-shadow: 0 1px 8px rgba(15, 23, 42, 0.05);
        }
        .iw-page-paragraph .iw-header-compact {
            display: grid;
            grid-template-columns: auto minmax(0, 1fr);
            gap: 18px;
        }
    .iw-back {
        background: linear-gradient(135deg, #ffffff, #f8fafc);
        border: 1px solid #dbe4f0;
        border-radius: 12px;
        padding: 9px 12px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        color: var(--text,#1e293b);
        font-size: 13px;
        font-weight: 700;
        transition: all 0.18s ease;
        box-shadow: 0 8px 16px rgba(15, 23, 42, 0.08);
        white-space: nowrap;
    }
    .iw-back:hover { border-color: #0EA5E9; color: #0EA5E9; transform: translateY(-1px); }
    .iw-header-main { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; text-align: center; }
    .iw-header h1 { font-size: 20px; font-weight: 800; margin: 0 0 2px; color: var(--text,#0f172a); text-align: center; }
    .iw-page-paragraph .iw-header h1 { text-align: center; font-size: 20px; }
    .iw-sub { font-size: 13px; color: var(--text-light,#64748b); }
    .iw-header-tools { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
    .iw-sample-toggle {
        background: var(--panel, white);
        border: 1px solid #dbe4f0;
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 700;
        color: var(--text,#1e293b);
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
    }
    .iw-sample-toggle.active {
        border-color: #0EA5E9;
        color: #0284c7;
        background: #f0f9ff;
    }
        .iw-sample-toggle:hover {
            border-color: #0EA5E9;
            color: #0284c7;
            transform: translateY(-1px);
        }
            .iw-dots { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
            .iw-page-paragraph .iw-dots { max-width: 980px; margin: 12px auto; justify-content: center; padding: 0 18px; }
    .iw-dot-wrap { display: flex; flex-direction: column; align-items: center; cursor: pointer; gap: 2px; }
    .iw-dot { width: 10px; height: 10px; border-radius: 50%; background: #e2e8f0; transition: all 0.2s; }
    .iw-dot.active { background: #0EA5E9; transform: scale(1.4); box-shadow: 0 0 0 3px rgba(14,165,233,0.2); }
        .iw-dot.done { background: #22c55e; }
        .iw-dot-score { font-size: 9px; font-weight: 700; }
            .iw-section-tabs {
                display: flex;
                justify-content: center;
                gap: 8px;
                padding: 12px 18px;
            background: #f8fafc;
            border-bottom: 1px solid #e5e7eb;
        }
        .iw-section-tab {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            border: 1px solid #dbe4f0;
            border-radius: 999px;
            padding: 8px 12px;
            background: #ffffff;
            color: #334155;
            font-size: 12px;
            font-weight: 900;
            cursor: pointer;
        }
        .iw-section-tab.active { border-color: #0ea5e9; color: #0369a1; background: #e0f2fe; }
        .iw-section-tab.done small {
            display: inline-grid;
            place-items: center;
            min-width: 22px;
            height: 22px;
            border-radius: 999px;
                background: #dcfce7;
                color: #15803d;
            }
            .iw-section-tabs--header {
                padding: 0;
                border-bottom: 0;
                background: transparent;
                justify-content: center;
                min-width: 0;
                overflow-x: auto;
            }

    /* 2-column body */
    .iw-body { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; }
    .iw-page-paragraph .iw-body {
        grid-template-columns: minmax(320px, 40%) minmax(0, 1fr);
        gap: 0;
        align-items: stretch;
        border-top: 1px solid #e5e7eb;
    }

    /* LEFT */
    .iw-left { display: flex; flex-direction: column; gap: 10px; }
    .iw-page-paragraph .iw-left {
        min-height: calc(100vh - 112px);
        padding: 14px 14px 28px;
        background: #ffffff;
        border-right: 1px solid #e5e7eb;
        overflow: auto;
    }
        .iw-prompt-box {
        background: var(--panel,white); border: 2px solid var(--border,#e2e8f0);
        border-radius: 14px; padding: 16px;
    }
    .iw-page-paragraph .iw-prompt-box { border-width: 1px; border-color: #fed7aa; background: #fff7ed; }
    .iw-prompt-box h3 { font-size: 14px; font-weight: 700; margin: 0 0 8px; color: var(--text,#1e293b); }
    .iw-prompt-box p { font-size: 13px; color: var(--text,#334155); line-height: 1.7; margin: 0; white-space: pre-wrap; }
    .iw-chart-box {
        background: var(--panel,white); border: 2px solid var(--border,#e2e8f0);
        border-radius: 14px; padding: 16px;
    }
    .iw-page-paragraph .iw-chart-box { border-width: 1px; border-color: #fed7aa; background: #fffaf3; }
        .iw-chart-img { width: 100%; border-radius: 10px; border: 1px solid var(--border,#e2e8f0); }
    .iw-left-section-nav {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }
    .iw-vocab-box {
        background: var(--panel,white); border: 2px solid var(--border,#e2e8f0);
        border-radius: 14px; padding: 12px 16px;
    }
    .iw-page-paragraph .iw-vocab-box { border-width: 1px; background: #ffffff; }
    .iw-guide-card {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 14px;
        padding: 16px;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
    }
    .iw-guide-card h3 { margin: 0 0 8px; font-size: 15px; font-weight: 900; color: #0f172a; }
    .iw-guide-card p { margin: 0; color: #334155; font-size: 14px; line-height: 1.7; }
    .iw-vocab-header { display: flex; align-items: center; justify-content: space-between; cursor: pointer; }
    .iw-vocab-header h3 { font-size: 13px; font-weight: 700; margin: 0; color: var(--text,#1e293b); }
    .iw-vocab-outline {
        margin-top: 10px;
        font-size: 13px;
        line-height: 1.65;
        color: var(--text,#334155);
        white-space: pre-wrap;
    }

    /* RIGHT */
    .iw-right {}
    .iw-page-paragraph .iw-right {
        min-height: calc(100vh - 112px);
        padding: 16px 20px 32px;
        background: #f8fafc;
        overflow: auto;
    }
    .iw-essay-prompt {
        display: flex;
        gap: 8px;
        align-items: flex-start;
        margin: 0 0 14px;
        padding: 14px 18px;
        background: #ffffff;
        border: 1px solid #fed7aa;
        border-radius: 16px;
        color: #0f172a;
        font-size: 16px;
        line-height: 1.6;
    }
    .iw-essay-prompt strong { color: #f97316; white-space: nowrap; }
    .iw-practice {
        background: var(--panel,white); border: 2px solid var(--border,#e2e8f0);
        border-radius: 16px; padding: 18px;
    }
        .iw-page-paragraph .iw-practice {
            border: 0;
            border-radius: 18px;
            box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
            padding: 20px;
        }
        .iw-section-workspace {
            background: #ffffff;
            border-radius: 18px;
            box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
            padding: 24px 26px;
        }
            .iw-section-helper-row {
                display: grid;
                grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
                gap: 10px;
                margin-bottom: 12px;
            }
            .iw-meaning-btn { background: linear-gradient(135deg,#14b8a6,#0ea5e9); }
            .iw-meaning-panel {
                border: 1px solid #bae6fd;
                border-radius: 14px;
                background: #f0f9ff;
                color: #0f172a;
                padding: 12px 14px;
                margin-bottom: 12px;
            }
            .iw-meaning-panel strong { display: block; color: #0369a1; font-size: 12px; font-weight: 900; margin-bottom: 6px; }
            .iw-meaning-panel p { margin: 0; white-space: pre-wrap; line-height: 1.65; }
            .iw-section-input { min-height: 220px; }
                .iw-section-submit-row { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
                .iw-submit-hint { background: linear-gradient(135deg,#f59e0b,#fb923c); }
                .iw-sample-answer-btn { background: linear-gradient(135deg,#0ea5e9,#2563eb); }
                .iw-section-ai-hint { white-space: pre-wrap; }
    .iw-vi-section { margin-bottom: 12px; }
    .iw-section-topbar {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
    }
    .iw-section-heading {
        display: inline-flex;
        align-items: center;
        border-radius: 999px;
        padding: 6px 12px;
        margin-bottom: 10px;
        background: #e0f2fe;
        color: #0369a1;
        font-size: 14px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        white-space: nowrap;
    }
    .iw-section-topbar .iw-section-heading { margin-bottom: 0; }
    .iw-dots-inline {
        display: flex;
        flex-flow: row nowrap;
        align-items: center;
        gap: 8px;
        margin-bottom: 0;
        width: 100%;
        justify-content: center;
        max-width: none;
        overflow-x: auto;
        overflow-y: hidden;
        padding: 4px 2px;
    }
    .iw-dots-inline .iw-dot-wrap {
        flex: 0 0 20px;
        width: 20px;
        min-height: 26px;
        justify-content: flex-start;
    }
    .iw-view-essay-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border: 0;
        background: none;
        color: #0EA5E9;
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;
        padding: 0;
        white-space: nowrap;
    }
    .iw-label { font-size: 12px; font-weight: 600; color: var(--text-light,#64748b); display: block; margin-bottom: 4px; }
    .iw-vi-text { font-size: 16px; font-weight: 700; color: var(--text,#1e293b); line-height: 1.5; margin: 0; white-space: pre-wrap; }
    .iw-vi-label {
        text-decoration: underline;
        text-underline-offset: 3px;
        text-decoration-thickness: 1.5px;
    }

    /* Masked */
    .iw-masked { margin-bottom: 12px; }
    .iw-masked-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
    .iw-masked-label { font-size: 12px; font-weight: 600; color: var(--text-light,#64748b); }
    .iw-reveal-btn {
        font-size: 11px; padding: 2px 8px; border: 1px solid var(--border,#e2e8f0);
        border-radius: 6px; background: none; cursor: pointer; color: var(--text-light,#64748b);
    }
    .iw-reveal-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .iw-masked-row { display: flex; flex-wrap: wrap; gap: 5px; }
    .iw-mask-btn {
        background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 6px;
        padding: 3px 8px; font-size: 13px; cursor: pointer; transition: all 0.15s;
        font-family: var(--font-body, 'Inter', 'Segoe UI', sans-serif);
    }
    .iw-mask-btn:disabled { cursor: default; }
    .iw-mask-btn.revealed, .iw-mask-btn.auto { background: #dcfce7; border-color: #bbf7d0; }
    .iw-mask-btn.partial { background: #fef9c3; border-color: #fde68a; }
    .iw-mask-word { color: #16a34a; font-weight: 600; }
    .iw-mask-hidden { color: #94a3b8; letter-spacing: 1px; }

    .iw-hint { font-size: 13px; color: #f59e0b; background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 8px 12px; margin-bottom: 10px; }
    .iw-hint-btn { font-size: 12px; color: #f59e0b; background: none; border: 1px dashed #fde68a; border-radius: 8px; padding: 3px 10px; cursor: pointer; margin-bottom: 10px; }

    .iw-input {
        width: 100%; background: var(--bg,#f8fafc); border: 2px solid var(--border,#e2e8f0);
        border-radius: 12px; padding: 10px 14px; font-size: 15px; line-height: 1.5;
        color: var(--text,#1e293b); resize: none; outline: none;
        font-family: var(--font-body, 'Inter', 'Segoe UI', sans-serif); box-sizing: border-box;
    }
    .iw-page-paragraph .iw-input {
        min-height: 108px;
        border-color: #fb923c;
        background: #ffffff;
        font-size: 17px;
        padding: 18px;
    }
    .iw-input:focus { border-color: #0EA5E9; }
    .iw-input::placeholder { color: var(--text-light,#94a3b8); }
    .iw-input:disabled { opacity: 0.6; }

    .iw-submit-row {
        display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 10px; margin-top: 8px;
    }
    .iw-submit {
        width: 100%; padding: 10px; border: none; border-radius: 12px;
        background: linear-gradient(135deg,#0EA5E9,#3B82F6); color: white;
        font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.2s;
        min-width: 0; white-space: normal; line-height: 1.25;
    }
    .iw-submit-ai { background: linear-gradient(135deg,#8B5CF6,#2563EB); }
    .iw-cost-label { display: inline-flex; align-items: center; justify-content: center; gap: 4px; }
    .iw-submit:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(14,165,233,0.3); }
    .iw-submit-ai:hover { box-shadow: 0 4px 12px rgba(37,99,235,0.3); }
        .iw-submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .iw-section-submit-row .iw-submit {
            padding-left: 8px;
            padding-right: 8px;
            font-size: 13px;
        }

    /* Feedback */
    .iw-feedback { margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--border,#e2e8f0); }
    .iw-score-note { margin: 0 0 10px; color: #64748b; font-size: 13px; font-weight: 700; }
    .iw-band-grid {
        display: grid;
        grid-template-columns: 1.05fr repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin: 0 0 16px;
    }
    .iw-band-card {
        min-height: 86px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        background: #f3f4f6;
        color: #1f2937;
        padding: 10px 8px;
        text-align: center;
    }
    .iw-band-card span { font-size: 13px; font-weight: 700; line-height: 1.2; }
    .iw-band-card strong { margin-top: 8px; color: #1f2937; font-size: 28px; font-weight: 800; line-height: 1; }
    .iw-band-card em { margin-top: 5px; color: rgba(255,255,255,0.78); font-size: 11px; font-style: normal; font-weight: 800; }
    .iw-band-card-main { background: #12aa3a; color: #ffffff; }
    .iw-band-card-main strong { color: #ffffff; font-size: 34px; }
    .iw-fb-section { margin-bottom: 12px; }
    .iw-fb-section label { display: block; font-size: 12px; font-weight: 900; color: var(--text-light,#64748b); margin-bottom: 5px; }
    .iw-fb-ref { margin: 0; font-size: 13px; color: #16a34a; font-weight: 600; background: #f0fdf4; padding: 6px 10px; border-radius: 8px; border: 1px solid #bbf7d0; white-space: pre-wrap; }
    .iw-analysis-section { border-top: 1px solid rgba(148, 163, 184, 0.24); padding-top: 12px; }
    .iw-analysis-live { color: #2563eb; font-weight: 700; text-transform: none; letter-spacing: 0; }
    .iw-analysis-body { margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--text, #334155); word-break: break-word; }
    .iw-analysis-h { margin: 16px 0 8px; padding-bottom: 5px; border-bottom: 1px solid rgba(37, 99, 235, 0.16); color: #1d4ed8; font-size: 14px; font-weight: 800; letter-spacing: 0.01em; }
    .iw-analysis-h:first-child { margin-top: 0; }
    .iw-analysis-p { margin: 0 0 7px; }
    .iw-analysis-list { margin: 0 0 8px; padding-left: 18px; display: grid; gap: 5px; }
    .iw-analysis-list li { margin: 0; }
    .iw-analysis-quote { padding: 0 3px; border-radius: 4px; background: rgba(37, 99, 235, 0.09); color: #1e293b; font-weight: 700; }
    .iw-analysis-fix { color: #15803d; font-style: normal; font-weight: 600; }
    .iw-analysis-caret { display: inline-block; width: 7px; height: 1.05em; margin-left: 3px; vertical-align: text-bottom; background: #2563eb; border-radius: 2px; animation: iwAnalysisBlink 0.9s steps(1) infinite; }
    @keyframes iwAnalysisBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    body.dark-mode .iw-analysis-h { color: #93c5fd; border-bottom-color: rgba(147, 197, 253, 0.2); }
    body.dark-mode .iw-analysis-quote { background: rgba(59, 130, 246, 0.18); color: #e2e8f0; }
    body.dark-mode .iw-analysis-fix { color: #86efac; }
    .iw-fb-text { margin: 0; font-size: 13px; background: var(--bg,#f8fafc); padding: 6px 10px; border-radius: 8px; border: 1px solid var(--border,#e2e8f0); line-height: 1.5; white-space: pre-wrap; }
    .iw-fb-list { margin: 0; padding-left: 18px; font-size: 12px; color: var(--text,#334155); line-height: 1.5; }

    .iw-nav { display: flex; gap: 6px; margin-top: 12px; }
    .iw-nav-btn {
        flex: 1; padding: 8px; border: 1px solid var(--border,#e2e8f0); border-radius: 10px;
        background: var(--panel,white); cursor: pointer; font-size: 12px; font-weight: 600; color: var(--text,#334155);
    }
    .iw-nav-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .iw-nav-btn.primary { background: linear-gradient(135deg,#0EA5E9,#3B82F6); color: white; border: none; }
    .iw-nav-btn.iw-pause { flex: 0; white-space: nowrap; color: #f59e0b; border-color: #fde68a; }

    /* Completed paragraph */
    .iw-completed { margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--border,#e2e8f0); }
    .iw-completed h4 { font-size: 12px; font-weight: 700; color: var(--text-light,#64748b); margin: 0 0 8px; }
    .iw-paragraph { font-size: 14px; line-height: 1.8; color: var(--text,#1e293b); white-space: pre-wrap; }
    .iw-para-sentence { display: block; white-space: pre-wrap; transition: color 0.2s; margin-bottom: 8px; }
    .iw-para-sentence.good { color: #16a34a; }
    .iw-para-sentence.ok { color: #f59e0b; }
    .iw-para-sentence.low { color: #ef4444; }

    .iw-user-draft-panel {
        margin-top: 12px;
        padding: 14px;
        border: 1px solid #dbe4f0;
        border-radius: 14px;
        background: #f8fafc;
    }
    .iw-user-draft-panel__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 10px;
    }
    .iw-user-draft-panel__head h3 {
        margin: 0;
        color: #0f172a;
        font-size: 14px;
        font-weight: 900;
    }
    .iw-user-draft-panel__head span {
        color: #64748b;
        font-size: 12px;
        font-weight: 800;
        white-space: nowrap;
    }
    .iw-user-draft-list {
        display: grid;
        gap: 8px;
    }
    .iw-user-draft-section {
        padding: 10px 12px;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        background: #ffffff;
    }
    .iw-user-draft-section.active {
        border-color: #0ea5e9;
        box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
    }
    .iw-user-draft-section strong {
        display: inline-flex;
        margin-bottom: 6px;
        color: #0369a1;
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }
    .iw-user-draft-section p {
        margin: 0;
        color: #1e293b;
        font-size: 14px;
        line-height: 1.7;
        white-space: pre-wrap;
    }

    .iw-grading-modal {
        position: fixed;
        inset: 0;
        z-index: 1200;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 22px;
        background: rgba(15, 23, 42, 0.58);
        backdrop-filter: blur(8px);
    }
    .iw-grading-dialog {
        position: relative;
        width: min(760px, 100%);
        animation: iwModalPop 0.22s ease-out;
    }
    .iw-grading-close {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: 2;
        width: 34px;
        height: 34px;
        border: 1px solid rgba(148, 163, 184, 0.35);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.9);
        color: #334155;
        font-size: 24px;
        line-height: 1;
        cursor: pointer;
    }
    .iw-grading-confirm {
        position: absolute;
        left: 24px;
        right: 24px;
        bottom: 24px;
        z-index: 3;
        border: 1px solid #bfdbfe;
        border-radius: 14px;
        background: #ffffff;
        padding: 14px;
        box-shadow: 0 18px 50px rgba(15, 23, 42, 0.22);
    }
    .iw-grading-confirm strong { display: block; margin-bottom: 4px; color: #0f172a; font-size: 15px; }
    .iw-grading-confirm p { margin: 0 0 12px; color: #475569; font-size: 13px; line-height: 1.5; }
    .iw-grading-confirm div { display: flex; justify-content: flex-end; gap: 8px; }
    .iw-grading-confirm button {
        border: 1px solid #dbe4f0;
        border-radius: 10px;
        background: #ffffff;
        color: #334155;
        padding: 8px 12px;
        font-weight: 800;
        cursor: pointer;
    }
    .iw-grading-confirm button.primary { border-color: #2563eb; background: #2563eb; color: #ffffff; }
    @keyframes iwModalPop {
        from { opacity: 0; transform: translateY(10px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .iw-sample-modal-backdrop {
        position: fixed;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        padding: 20px;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(6px);
    }
    .iw-sample-modal {
        width: min(900px, calc(100vw - 32px));
        max-height: min(84vh, 820px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        background: #ffffff;
        color: #0f172a;
        box-shadow: 0 20px 48px rgba(15, 23, 42, 0.22);
    }
    .iw-sample-modal__header {
        display: flex;
        position: relative;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 18px 72px;
        border-bottom: 1px solid #e2e8f0;
        background: #ffffff;
    }
    .iw-sample-modal__title {
        min-width: 0;
        display: grid;
        gap: 4px;
        text-align: center;
    }
    .iw-sample-modal__title h3 {
        margin: 0;
        color: #0f172a;
        font-size: 18px;
        font-weight: 900;
        line-height: 1.25;
    }
    .iw-sample-modal__title span {
        min-width: 0;
        overflow: hidden;
        color: #64748b;
        font-size: 14px;
        font-weight: 700;
        line-height: 1.45;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .iw-sample-modal__close {
        position: absolute;
        top: 50%;
        right: 24px;
        transform: translateY(-50%);
        flex: 0 0 auto;
        width: 40px;
        height: 40px;
        border: 1px solid #dbe4f0;
        border-radius: 10px;
        background: #f8fafc;
        color: #64748b;
        font-size: 24px;
        line-height: 1;
        cursor: pointer;
    }
    .iw-sample-modal__body {
        padding: 24px 28px 32px;
        overflow-y: auto;
        color: #1e293b;
        font-size: 17px;
        line-height: 1.78;
    }
    .iw-sample-modal__section {
        max-width: 72ch;
        margin: 0 auto 30px;
    }
    .iw-sample-modal__section:last-child {
        margin-bottom: 0;
    }
    .iw-sample-modal .iw-section-heading {
        display: flex;
        width: fit-content;
        margin: 0 0 12px;
        padding: 5px 10px;
        font-size: 12px;
        letter-spacing: 0.02em;
    }
    .iw-sample-modal__prose {
        display: grid;
        gap: 14px;
    }
    .iw-sample-paragraph {
        margin: 0;
        color: #1e293b;
        line-height: 1.78;
        text-wrap: pretty;
    }
    .iw-sample-sentence {
        cursor: pointer;
        border-radius: 5px;
        padding: 1px 3px;
        color: #1e293b;
        transition: background 0.2s, color 0.2s;
    }
    .iw-sample-sentence:hover {
        background: #e0f2fe;
    }
    .iw-sample-sentence.current {
        background: rgba(14, 165, 233, 0.18);
    }
    .iw-sample-sentence.done {
        color: #10b981;
        font-weight: 700;
    }
    @media (max-width: 640px) {
        .iw-sample-modal-backdrop {
            align-items: stretch;
            padding: 10px;
        }
        .iw-sample-modal {
            width: 100%;
            max-height: calc(100vh - 20px);
            border-radius: 14px;
        }
        .iw-sample-modal__header {
            padding: 14px 58px;
        }
        .iw-sample-modal__title span {
            white-space: normal;
        }
        .iw-sample-modal__body {
            padding: 18px 16px 24px;
            font-size: 16px;
        }
    }

    .iw-shortcuts {
        display: flex; gap: 16px; margin-top: 12px; justify-content: center;
        font-size: 11px; color: var(--text-light,#94a3b8);
    }
    .iw-shortcuts kbd {
        background: #f1f5f9; padding: 1px 5px; border-radius: 4px;
        border: 1px solid #e2e8f0; font-size: 10px; font-family: var(--font-mono, 'SFMono-Regular', Consolas, monospace);
    }

    body.dark-mode .iw-page,
    body.dark-mode .iw-page-paragraph {
        background: #0b1120;
        color: #e2e8f0;
    }
    body.dark-mode .iw-page-paragraph .iw-header {
        background: rgba(15, 23, 42, 0.96);
        border-color: #243244;
        box-shadow: 0 1px 10px rgba(0, 0, 0, 0.28);
    }
    body.dark-mode .iw-page-paragraph .iw-body {
        border-color: #243244;
    }
    body.dark-mode .iw-page-paragraph .iw-left {
        background: #0f172a;
        border-color: #243244;
    }
    body.dark-mode .iw-page-paragraph .iw-right {
        background: #0b1120;
    }
    body.dark-mode .iw-back,
    body.dark-mode .iw-sample-toggle,
    body.dark-mode .iw-section-tab,
    body.dark-mode .iw-prompt-box,
    body.dark-mode .iw-chart-box,
    body.dark-mode .iw-vocab-box,
    body.dark-mode .iw-guide-card,
    body.dark-mode .iw-practice,
    body.dark-mode .iw-section-workspace,
    body.dark-mode .iw-essay-prompt,
    body.dark-mode .iw-user-draft-panel,
    body.dark-mode .iw-user-draft-section,
    body.dark-mode .iw-nav-btn,
    body.dark-mode .iw-fb-text,
    body.dark-mode .iw-shortcuts kbd {
        background: #111827;
        border-color: #334155;
        color: #e2e8f0;
        box-shadow: none;
    }
    body.dark-mode .iw-page-paragraph .iw-prompt-box,
    body.dark-mode .iw-page-paragraph .iw-chart-box,
    body.dark-mode .iw-page-paragraph .iw-vocab-box {
        background: #111827;
        border-color: #334155;
    }
    body.dark-mode .iw-section-workspace {
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.28);
    }
    body.dark-mode .iw-section-tab.active,
    body.dark-mode .iw-section-heading {
        background: rgba(14, 165, 233, 0.16);
        border-color: rgba(14, 165, 233, 0.36);
        color: #7dd3fc;
    }
    body.dark-mode .iw-section-tab.done small {
        background: rgba(34, 197, 94, 0.16);
        color: #86efac;
    }
    body.dark-mode .iw-header h1,
    body.dark-mode .iw-guide-card h3,
    body.dark-mode .iw-user-draft-panel__head h3,
    body.dark-mode .iw-sample-modal__header h3,
    body.dark-mode .iw-essay-prompt,
    body.dark-mode .iw-prompt-box h3,
    body.dark-mode .iw-vocab-header h3 {
        color: #f8fafc;
    }
    body.dark-mode .iw-guide-card p,
    body.dark-mode .iw-prompt-box p,
    body.dark-mode .iw-vocab-outline,
    body.dark-mode .iw-user-draft-section p,
    body.dark-mode .iw-paragraph,
    body.dark-mode .iw-fb-list {
        color: #cbd5e1;
    }
        body.dark-mode .iw-user-draft-panel__head span,
        body.dark-mode .iw-score-accuracy,
        body.dark-mode .iw-sub,
    body.dark-mode .iw-label,
    body.dark-mode .iw-fb-section label,
    body.dark-mode .iw-shortcuts,
    body.dark-mode .iw-sample-modal__header span {
        color: #94a3b8;
    }
    body.dark-mode .iw-page-paragraph .iw-input,
    body.dark-mode .iw-input {
        background: #0f172a;
        border-color: #475569;
        color: #f8fafc;
    }
    body.dark-mode .iw-page-paragraph .iw-input {
        border-color: #f97316;
    }
    body.dark-mode .iw-input::placeholder {
        color: #94a3b8;
    }
    body.dark-mode .iw-meaning-panel {
        background: rgba(14, 165, 233, 0.12);
        border-color: rgba(125, 211, 252, 0.32);
        color: #dbeafe;
    }
    body.dark-mode .iw-meaning-panel strong {
        color: #7dd3fc;
    }
    body.dark-mode .iw-hint {
        background: rgba(245, 158, 11, 0.12);
        border-color: rgba(245, 158, 11, 0.32);
        color: #fbbf24;
    }
    body.dark-mode .iw-hint-btn {
        border-color: rgba(245, 158, 11, 0.42);
        color: #fbbf24;
    }
    body.dark-mode .iw-mask-btn,
    body.dark-mode .iw-reveal-btn {
        background: #1e293b;
        border-color: #334155;
        color: #e2e8f0;
    }
    body.dark-mode .iw-mask-btn.revealed,
    body.dark-mode .iw-mask-btn.auto {
        background: rgba(34, 197, 94, 0.16);
        border-color: rgba(34, 197, 94, 0.32);
    }
    body.dark-mode .iw-mask-btn.partial {
        background: rgba(245, 158, 11, 0.16);
        border-color: rgba(245, 158, 11, 0.32);
    }
    body.dark-mode .iw-fb-ref {
        background: rgba(34, 197, 94, 0.12);
        border-color: rgba(34, 197, 94, 0.32);
    }
        body.dark-mode .iw-user-draft-section.active {
            border-color: #0ea5e9;
            box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.16);
        }
        body.dark-mode .iw-band-card {
            background: #1f2937;
            color: #dbeafe;
        }
        body.dark-mode .iw-band-card strong {
            color: #f8fafc;
        }
        body.dark-mode .iw-band-card-main {
            background: #16a34a;
            color: #ffffff;
        }
        body.dark-mode .iw-grading-confirm {
            background: #111827;
            border-color: #334155;
        }
        body.dark-mode .iw-grading-confirm strong { color: #f8fafc; }
        body.dark-mode .iw-grading-confirm p { color: #cbd5e1; }
    body.dark-mode .iw-user-draft-section strong {
        color: #7dd3fc;
    }
    body.dark-mode .iw-sample-modal-backdrop {
        background: rgba(2, 6, 23, 0.74);
    }
    body.dark-mode .iw-sample-modal,
    body.dark-mode .iw-sample-modal__header,
    body.dark-mode .iw-sample-modal__body {
        background: #111827;
        border-color: #334155;
        color: #e2e8f0;
    }
    body.dark-mode .iw-sample-modal__close {
        background: #1e293b;
        border-color: #334155;
        color: #cbd5e1;
    }
    body.dark-mode .iw-sample-sentence {
        color: #e2e8f0;
    }
    body.dark-mode .iw-sample-sentence:hover,
    body.dark-mode .iw-sample-sentence.current {
        background: rgba(14, 165, 233, 0.18);
    }
    body.dark-mode .iw-sample-sentence.done {
        color: #86efac;
    }

    @keyframes spin { to { transform: rotate(360deg); } }
    @media (max-width: 900px) {
        .iw-body { grid-template-columns: 1fr; }
        .iw-page-paragraph .iw-body { grid-template-columns: 1fr; }
        .iw-page-paragraph .iw-left,
        .iw-page-paragraph .iw-right {
            min-height: auto;
            border-right: 0;
        }
        .iw-header { flex-direction: column; }
        .iw-page-paragraph .iw-header { align-items: stretch; }
        .iw-header-tools { width: 100%; justify-content: flex-start; }
        .iw-section-topbar {
            grid-template-columns: 1fr;
            justify-items: start;
        }
        .iw-dots-inline {
            justify-content: flex-start;
        }
        .iw-band-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .iw-band-card-main { grid-column: span 2; }
    }
        @media (max-width: 600px) {
            .iw-page { padding: 16px 12px 80px; }
            .iw-header h1 { font-size: 18px; }
            .iw-sub { font-size: 12px; }
            .iw-submit-row { grid-template-columns: 1fr; }
            .iw-left-section-nav { grid-template-columns: 1fr; }
            .iw-section-submit-row { grid-template-columns: 1fr !important; }
            .iw-band-grid { grid-template-columns: 1fr; }
            .iw-band-card-main { grid-column: auto; }
            .iw-grading-dialog { width: 100%; }
        }
`;export{$t as default};
