import{r as l,u as la,a as pa,p as C,D as ma,g as ba,F as ha,j as e,S as M,b as ga,C as U,A as Be,c as P,d as xa,e as fa}from"./index-VshC62E5.js";import{s as ua,f as Ae,P as Re,L as ka,t as va}from"./LeaderboardBoard-BMrmkqNL.js";const A="https://apinguphap.luyentu.com",ya=r=>r?r.startsWith("http")||r.startsWith("data:")?r:A+r:"",wa=r=>(r==null?void 0:r.category)==="chatbot_pet"&&ha.includes(r==null?void 0:r.imageUrl),Ee=new Map(fa.map((r,m)=>[r.slug,m])),ja=(r,m)=>r!=="chatbot_pet"?m:[...m].sort((v,y)=>(Ee.get(v.imageUrl)??1/0)-(Ee.get(y.imageUrl)??1/0));function Na(r=[]){const m=new Map;(r||[]).forEach(h=>{h&&(typeof h=="string"?m.set(h,{count:1,level:4,breakdown:{}}):h.date&&m.set(h.date,{count:Math.max(0,Number(h.count)||0),level:Math.max(1,Number(h.level)||1),breakdown:h.breakdown&&typeof h.breakdown=="object"?h.breakdown:{}}))});const v=[],y=new Date,f=new Date(y);f.setDate(f.getDate()-12*7);const T=f.getDay();for(f.setDate(f.getDate()-(T===0?6:T-1));f<=y;){const h=va(f),u=m.get(h);v.push({date:new Date(f),dateStr:h,count:(u==null?void 0:u.count)||0,level:(u==null?void 0:u.level)||0,breakdown:(u==null?void 0:u.breakdown)||{}}),f.setDate(f.getDate()+1)}return v}localStorage.removeItem("selectedAvatar");const $e=[{id:"background",title:"Hình nền",empty:"Chưa có hình nền."},{id:"avatar",title:"Ảnh đại diện",empty:"Chưa có ảnh đại diện."},{id:"chatbot_pet",title:"Linh vật",empty:"Chưa có linh vật."},{id:"special",title:"Vật phẩm đặc biệt",empty:"Chưa có vật phẩm đặc biệt."}],F={avatar:{initialPrice:2e4,replacePrice:5e3},background:{initialPrice:2e4,replacePrice:5e3}},Sa={avatar:{title:"Ảnh đại diện tự upload",icon:"👤"},background:{title:"Hình nền tự upload",icon:"🖼️"}},za="image/jpeg,image/png,image/gif,image/webp",Me=r=>{if(!r)return"";const[m,v,y]=String(r).split("-");return m&&v&&y?`${y}/${v}/${m}`:r};function Ta({user:r,setUser:m}){var Te,Le,De,Ie,_e;const[v,y]=l.useState([]),[f,T]=l.useState([]),[h,u]=l.useState(!0),[c,J]=l.useState(null),[Q,Z]=l.useState(null),[q,ee]=l.useState(null),[H,ae]=l.useState(null),[oe,Ue]=l.useState(!1),R=l.useRef(null),[te,re]=l.useState({totalExp:0,streak:0}),[N,E]=l.useState("background"),[w,D]=l.useState(null),[S,ie]=l.useState(!1),[j,ne]=l.useState(null),de=la(),Fe=pa(),se=l.useRef(null),[qe,ce]=l.useState(!1),I=new URLSearchParams(de.search).get("shop");l.useEffect(()=>{I&&E(I)},[I]),l.useEffect(()=>{if(h||I!=="special"||N!=="special")return;const a=window.requestAnimationFrame(()=>{var t;(t=se.current||R.current)==null||t.scrollIntoView({behavior:"smooth",block:"center"}),ce(!0)}),o=window.setTimeout(()=>{ce(!1),Fe({pathname:de.pathname,search:""},{replace:!0})},2500);return()=>{window.cancelAnimationFrame(a),window.clearTimeout(o)}},[h,I,N]);const[le,He]=l.useState(F),[O,pe]=l.useState(null),me=l.useRef(null),be=l.useRef(null),[Y,he]=l.useState([]),[g,K]=l.useState(null),ge=l.useRef(null),xe=l.useRef(null),W=(a,o,{pin:t=!1}={})=>{var b;const d=a.currentTarget.getBoundingClientRect(),s=(b=xe.current)==null?void 0:b.getBoundingClientRect(),i=s?d.left-s.left+d.width/2:0,n=s?d.top-s.top:0;K(p=>{const B=!!(p!=null&&p.pinned&&p.dateStr===o.dateStr);return t?B?null:{dateStr:o.dateStr,left:i,top:n,pinned:!0}:p!=null&&p.pinned?p:{dateStr:o.dateStr,left:i,top:n,pinned:!1}})},fe=()=>K(a=>a!=null&&a.pinned?a:null);l.useEffect(()=>{if(!(g!=null&&g.pinned))return;const a=o=>{(!(o.target instanceof Element)||!o.target.closest(".day"))&&K(null)};return document.addEventListener("click",a),()=>document.removeEventListener("click",a)},[g==null?void 0:g.pinned]),l.useEffect(()=>{const a=ge.current;a&&a.scrollWidth>a.clientWidth&&(a.scrollLeft=a.scrollWidth)},[Y]);const[Oe,Ye]=l.useState(null),[z,Ke]=l.useState(null),[We,X]=l.useState(!1);l.useEffect(()=>{Xe()},[r==null?void 0:r.id]);const L=a=>{J(o=>o&&{...o,...a}),m==null||m(o=>o&&{...o,...a})},Xe=async()=>{var a,o,t,d;try{u(!0);const s=await C.getHome(),i=((a=s.data)==null?void 0:a.data)||s.data||{};y(i.backgrounds||[]),T(i.myBackgrounds||[]),J(i.user||null),m==null||m(n=>n?{...n,...i.user||{}}:i.user),re({totalExp:((o=i.stats)==null?void 0:o.totalExp)||0,streak:((t=i.stats)==null?void 0:t.streak)||0}),Ye(i.leaderboard||null),Ke(i.activityLeaderboard||null),he(Na(((d=i.activity)==null?void 0:d.activities)||i.checkinDates)),ne(i.activity||null),He({...F,...i.customUploadPricing||{}})}catch(s){console.error("Failed to load home dashboard:",s)}finally{u(!1)}},Ve=()=>{var a;E("avatar"),(a=R.current)==null||a.scrollIntoView({behavior:"smooth",block:"start"})},ue=async a=>{var o,t;if(!Q){if((c==null?void 0:c.coins)<a.price){x("Không đủ xu!","error");return}if((a.category||"background")==="special"){D(a);return}try{Z(a.id);const d=await P.purchase(a.id),s=await P.activate(a.id);L({coins:d.data.coinsRemaining,...V(s.data)}),T(i=>i.some(n=>n.backgroundId===a.id)?i:[...i,{backgroundId:a.id,background:a}]),ee(a),xa(),x("Đã mua và trang bị!","success")}catch(d){x(((t=(o=d.response)==null?void 0:o.data)==null?void 0:t.message)||"Lỗi","error")}finally{Z(null),C.invalidateHome()}}},Ge=async()=>{var a,o,t;if(!(!w||S)){ie(!0);try{const d=await P.purchase(w.id),s=((a=d.data)==null?void 0:a.data)||d.data||{},i=s.freezeDate;L({coins:s.coinsRemaining}),typeof s.streak=="number"&&(re(n=>({...n,streak:s.streak})),m==null||m(n=>n&&{...n,streak:s.streak})),i&&(he(n=>n.map(b=>b.dateStr===i?{...b,level:Math.max(b.level,1)}:b)),ne(n=>{if(!(n!=null&&n.streakRepair))return n;const b=(n.streakRepair.missingDates||[]).filter(p=>p!==i);return{...n,currentStreak:typeof s.streak=="number"?s.streak:n.currentStreak,streakRepair:{...n.streakRepair,missingDates:b,missingCount:b.length}}})),x(i?`❄️ Đã hồi streak cho ngày ${Me(i)}!`:s.message||"❄️ Streak của bạn đã được khôi phục.","success"),D(null)}catch(d){x(((t=(o=d.response)==null?void 0:o.data)==null?void 0:t.message)||"Không dùng được đá streak","error")}finally{ie(!1),C.invalidateHome()}}},Je=()=>{var a;E("special"),(a=R.current)==null||a.scrollIntoView({behavior:"smooth",block:"start"})},ke=a=>{var o;return((o=f.find(t=>{var d;return((d=t.background)==null?void 0:d.isUserUpload)&&(t.background.category||"background")===a}))==null?void 0:o.background)||null},ve=a=>{const o=le[a]||F[a];return ke(a)?o.replacePrice:o.initialPrice},Qe=a=>{if(O)return;const o=ve(a);if(((c==null?void 0:c.coins)||0)<o){x(`Không đủ xu! Cần ${o.toLocaleString()} xu.`,"error");return}const t=a==="avatar"?me.current:be.current;t==null||t.click()},Ze=async(a,o)=>{var d,s,i,n;const t=(d=o.target.files)==null?void 0:d[0];if(o.target.value="",!!t){pe(a);try{const b=await P.uploadCustom(a,t),p=((s=b.data)==null?void 0:s.data)||b.data||{};L({coins:p.coinsRemaining,...V({category:a,avatar:p.avatar,activeBackgroundUrl:p.activeBackgroundUrl})}),p.item&&T(B=>{const $=B.filter(ca=>ca.backgroundId!==p.item.id);return[{backgroundId:p.item.id,background:p.item},...$]}),x(p.message||(p.isFirstUpload?"Đã mua ô upload và cập nhật ảnh!":"Đã đổi ảnh!"),"success")}catch(b){x(((n=(i=b.response)==null?void 0:i.data)==null?void 0:n.message)||"Không upload được ảnh","error")}finally{pe(null),C.invalidateHome()}}},V=a=>a.category==="avatar"?{avatar:a.avatar}:a.category==="chatbot_pet"?{activeChatbotPetSlug:a.activeChatbotPetSlug}:a.category==="background"?{activeBackgroundUrl:a.activeBackgroundUrl}:{},ye=async a=>{try{const o=await P.activate(a.id);x("Đã kích hoạt!","success"),L(V(o.data))}catch{x("Lỗi","error")}finally{C.invalidateHome()}},G=async()=>{try{await P.deactivate(),L({activeBackgroundUrl:null}),x("Đã gỡ hình nền!","success")}catch{x("Không gỡ được hình nền","error")}finally{C.invalidateHome()}},ea=async()=>{try{await P.deactivateChatbotPet(),L({activeChatbotPetSlug:null}),x("Đã gỡ linh vật!","success")}catch{x("Không gỡ được linh vật","error")}finally{C.invalidateHome()}},x=(a,o)=>{ae({text:a,type:o}),setTimeout(()=>ae(null),3e3)},aa=a=>f.some(o=>o.backgroundId===a),we=a=>(a.category||"background")==="avatar"?(c==null?void 0:c.avatar)===a.imageUrl:(a.category||"background")==="chatbot_pet"?(c==null?void 0:c.activeChatbotPetSlug)===a.imageUrl:(c==null?void 0:c.activeBackgroundUrl)===a.imageUrl,je=()=>{const a=[];let o=[];return Y.forEach(t=>{o.push(t),o.length===7&&(a.push(o),o=[])}),o.length>0&&a.push(o),a.slice(-12)},oa=()=>{const a=["Thg 1","Thg 2","Thg 3","Thg 4","Thg 5","Thg 6","Thg 7","Thg 8","Thg 9","Thg 10","Thg 11","Thg 12"],o=[];let t=-1;return je().forEach((s,i)=>{const n=s[0];n&&n.date.getMonth()!==t&&(o.push({month:a[n.date.getMonth()],weekIndex:i}),t=n.date.getMonth())}),o.filter((s,i)=>{const n=o[i+1];return!n||n.weekIndex-s.weekIndex>=2})},Ne=ya((c==null?void 0:c.avatar)||(r==null?void 0:r.avatar)),ta=(z==null?void 0:z.leaderboard)||[],k=(z==null?void 0:z.currentUserRank)||null,ra=new Set([r==null?void 0:r.id,k==null?void 0:k.id,k==null?void 0:k.userId].filter(Boolean).map(String)),Se=(r==null?void 0:r.activeChatbotPetSlug)||ma,ia=ba(r==null?void 0:r.chatbotPetStages,Se),ze=ta.filter(a=>!ra.has(String(a.id||a.userId||""))).slice(0,4),_=g&&Y.find(a=>a.dateStr===g.dateStr)||null,Ce=_?ua(_.breakdown,4):"",na=$e.map(a=>({...a,items:ja(a.id,v.filter(o=>(o.category||"background")===a.id&&!wa(o)))})),da=v.some(a=>a.category==="special"),Pe=((Le=(Te=j==null?void 0:j.streakRepair)==null?void 0:Te.missingDates)==null?void 0:Le[0])||null,sa=a=>{const o=ke(a),t=le[a]||F[a],d=ve(a),s=o?we(o):!1,i=O===a,n=Sa[a],b=o?`Bạn đã mua ô này. Mỗi lần đổi ảnh mất ${t.replacePrice.toLocaleString()} xu.`:`Mua ô upload cá nhân với ${t.initialPrice.toLocaleString()} xu.`;return e.jsxs("div",{className:`bg-item custom-upload-item ${o?"owned":""} ${s?"active":""}`,children:[e.jsx("input",{ref:a==="avatar"?me:be,type:"file",accept:za,style:{display:"none"},onChange:p=>Ze(a,p)}),e.jsx("div",{className:"shop-item-preview",children:o!=null&&o.imageUrl?e.jsx(M,{item:o,apiBaseUrl:A,size:"large"}):e.jsxs("div",{className:"custom-upload-placeholder",children:[e.jsx("span",{"aria-hidden":"true",children:n.icon}),e.jsx("small",{children:"Upload ảnh"})]})}),e.jsxs("div",{className:"shop-item-copy",children:[e.jsxs("div",{className:"shop-item-title-row",children:[e.jsx("strong",{children:n.title}),o&&e.jsx("span",{className:"shop-item-badge owned",children:"Đã mua"})]}),e.jsx("p",{className:"shop-item-desc",children:b})]}),e.jsxs("div",{className:"bg-footer",children:[e.jsxs("span",{className:"price",children:[e.jsx(U,{size:15}),e.jsx("span",{children:d.toLocaleString()})]}),e.jsx("button",{type:"button",className:"bg-btn",onClick:()=>Qe(a),disabled:O!==null||((c==null?void 0:c.coins)||0)<d,children:i?"Đang tải...":o?"Đổi ảnh":"Mua & upload"})]}),o&&e.jsx("div",{className:"custom-upload-equip",children:s?a==="background"?e.jsx("button",{type:"button",className:"bg-btn danger",onClick:G,children:"Gỡ nền"}):e.jsx("span",{className:"shop-item-badge equipped",children:"Đang dùng"}):e.jsx("button",{type:"button",className:"bg-btn",onClick:()=>ye(o),children:"Trang bị"})})]},`custom-upload-${a}`)};return e.jsxs("div",{className:"home-page",children:[H&&e.jsx("div",{className:`toast ${H.type}`,children:H.text}),q&&e.jsx("div",{className:"purchase-celebration-overlay",role:"dialog","aria-modal":"true","aria-labelledby":"purchase-celebration-title",children:e.jsxs("div",{className:"purchase-celebration",children:[e.jsx("div",{className:"purchase-sparkles","aria-hidden":"true",children:"✨ 🎉 ✨"}),e.jsx("h2",{id:"purchase-celebration-title",children:"Chúc mừng bạn đã có!"}),e.jsx("div",{className:"purchase-celebration-art",children:e.jsx(M,{item:q,apiBaseUrl:A,size:"large",petStages:r==null?void 0:r.chatbotPetStages})}),e.jsxs("p",{children:[e.jsx("strong",{children:q.name})," đã được thêm vào bộ sưu tập."]}),e.jsx("button",{type:"button",className:"purchase-celebration-button",onClick:()=>ee(null),children:"Tuyệt vời!"})]})}),e.jsxs("section",{className:"top-row",children:[e.jsxs("div",{className:"card avatar-card",children:[e.jsxs("button",{type:"button",className:"avatar-frame ui-reset-button",onClick:Ve,"aria-label":"Đổi ảnh đại diện trong cửa hàng",children:[Ne?e.jsx("img",{src:Ne,alt:"Avatar"}):e.jsx("span",{className:"avatar-initial",children:((Ie=(De=r==null?void 0:r.name)==null?void 0:De[0])==null?void 0:Ie.toUpperCase())||"U"}),e.jsx("div",{className:"avatar-overlay",children:"Đổi ảnh"})]}),(()=>{const a=ga(te.totalExp||(r==null?void 0:r.totalExp)||0),o=a.level,t=a.progressPercent,d=a.expInCurrentLevel,s=a.expNeededInCurrentLevel;return e.jsx("div",{className:"exp-coins-row",children:e.jsxs("div",{className:"exp-bar-container",children:[e.jsxs("div",{className:"level-badge",children:["LV.",o]}),e.jsxs("button",{type:"button",className:`exp-bar-track ${oe?"show-exp":""}`,onClick:()=>Ue(i=>!i),title:"Nhấn để xem EXP lên level",children:[e.jsx("div",{className:"exp-bar-fill",style:{width:`${t}%`}}),e.jsx("span",{className:"exp-bar-text",children:oe?`Còn ${Math.max(0,s-d)} XP -> LV.${o+1}`:`${t}%`})]})]})})})()]}),e.jsxs("div",{className:"card activity-card",ref:xe,children:[e.jsxs("div",{className:"activity-header",children:[e.jsx("h3",{children:"LỊCH HOẠT ĐỘNG"}),e.jsx("div",{className:"streak-badge-activity",children:e.jsx("span",{className:"streak-num",children:te.streak})})]}),e.jsx("div",{className:"activity-chart",ref:ge,children:e.jsxs("div",{className:"chart-inner",children:[e.jsx("div",{className:"month-labels",children:oa().map((a,o)=>e.jsx("span",{style:{"--week-index":a.weekIndex},children:a.month},o))}),e.jsxs("div",{className:"chart-grid",children:[e.jsxs("div",{className:"day-labels",children:[e.jsx("span",{children:"T2"}),e.jsx("span",{children:"T4"}),e.jsx("span",{children:"T6"}),e.jsx("span",{children:"CN"})]}),e.jsx("div",{className:"weeks",onMouseLeave:fe,children:je().map((a,o)=>e.jsx("div",{className:"week",children:a.map((t,d)=>{const s=(g==null?void 0:g.dateStr)===t.dateStr;return e.jsx("button",{type:"button",className:`day is-level-${t.level}${s?" is-active":""}`,"aria-label":`${Ae(t.date)}: ${t.count} lần làm bài`,onMouseEnter:i=>W(i,t),onFocus:i=>W(i,t),onBlur:fe,onClick:i=>W(i,t,{pin:!0})},d)})},o))})]})]})}),_&&e.jsxs("div",{className:`day-tip${g.pinned?" is-pinned":""}`,role:"tooltip",style:{left:g.left,top:g.top},children:[e.jsx("span",{className:"day-tip__date",children:Ae(_.date,{long:!0})}),e.jsxs("strong",{className:"day-tip__count",children:[_.count," ",e.jsx("span",{"aria-hidden":"true",children:"⚡"})]}),Ce?e.jsx("span",{className:"day-tip__kinds",children:Ce}):null]}),((_e=j==null?void 0:j.streakRepair)==null?void 0:_e.missingCount)>0&&da&&e.jsxs("p",{className:"streak-repair-hint",children:[e.jsxs("span",{children:["❄️ Bỏ lỡ ",j.streakRepair.missingCount," ngày trong ",j.streakRepair.windowDays||14," ngày qua"]}),e.jsx("button",{type:"button",className:"ui-reset-button streak-repair-link",onClick:Je,children:"Dùng đá streak"})]})]}),e.jsxs("div",{className:"card leaderboard-card",children:[e.jsxs("div",{className:"leaderboard-header",children:[e.jsx("div",{children:e.jsx("h3",{children:"Bảng xếp hạng"})}),e.jsx("button",{type:"button",className:"view-all-btn header-action",onClick:()=>X(!0),children:"Xem tất cả"})]}),k&&e.jsxs("div",{className:"my-rank-box",children:[e.jsx("div",{className:"rank-badge",children:k.rank?`#${k.rank}`:"—"}),e.jsxs("div",{className:"user-info-lb",children:[e.jsx(Re,{slug:Se,stage:ia,size:46,className:"lb-pet-avatar"}),e.jsxs("div",{className:"lb-user-text",children:[e.jsx("span",{className:"name",children:"Bạn"}),e.jsx("span",{className:"lb-muted",children:k.rank?"Thứ hạng hôm nay":"Chưa làm bài hôm nay"})]})]}),e.jsxs("div",{className:"activity-pill","aria-label":`${k.activityCount||0} lần làm bài hôm nay`,children:[e.jsx("span",{children:k.activityCount||0}),e.jsx("span",{className:"activity-bolt","aria-hidden":"true",children:"⚡"})]})]}),e.jsxs("div",{className:"lb-list",children:[ze.length===0&&e.jsx("p",{className:"lb-empty",children:"Chưa ai làm bài hôm nay. Làm một bài để lên bảng!"}),ze.map((a,o)=>{const t=a.rank||o+1;return e.jsxs("div",{className:"lb-row",children:[e.jsxs("div",{className:`rank-medal ${t<=3?"top":""}`,children:["#",t]}),e.jsxs("div",{className:"user-info-lb",children:[e.jsx(Re,{slug:a.petSlug,stage:a.petStage,size:46,className:"lb-pet-avatar"}),e.jsx("div",{className:"lb-user-text",children:e.jsx("span",{className:"name",children:a.name||"User"})})]}),a.streak>0&&e.jsxs("span",{className:"streak-pill",children:[e.jsx("span",{children:a.streak}),e.jsx("span",{className:"streak-flame","aria-hidden":"true",children:"🔥"})]}),e.jsxs("div",{className:"activity-pill small","aria-label":`${a.activityCount||0} lần làm bài hôm nay`,children:[e.jsx("span",{children:a.activityCount||0}),e.jsx("span",{className:"activity-bolt","aria-hidden":"true",children:"⚡"})]})]},a.id||o)})]})]})]}),e.jsxs("section",{className:"shop-section",ref:R,children:[e.jsx("div",{className:"shop-hero",children:e.jsxs("div",{className:"shop-title-row",children:[e.jsx("div",{children:e.jsx("h3",{children:"Cửa hàng"})}),(c==null?void 0:c.activeBackgroundUrl)&&e.jsx("button",{type:"button",className:"bg-btn danger shop-remove-bg-btn",onClick:G,children:"Gỡ nền đang dùng"})]})}),e.jsx("div",{className:"shop-tabs-home",role:"tablist","aria-label":"Danh mục cửa hàng",children:$e.map(a=>e.jsx("button",{type:"button",className:`shop-tab-home ${N===a.id?"active":""}`,onClick:()=>E(a.id),children:e.jsx("span",{children:a.title})},a.id))}),h?e.jsx("div",{className:"shop-empty",children:"Đang tải..."}):(()=>{const a=na.find(t=>t.id===N),o=N==="background"||N==="avatar";return!o&&(!a||a.items.length===0)?e.jsx("div",{className:"shop-empty",children:(a==null?void 0:a.empty)||"Chưa có vật phẩm."}):e.jsxs("div",{className:"bg-grid",children:[o&&sa(N),((a==null?void 0:a.items)||[]).map(t=>{const d=t.category||"background";if(d==="special"){const $=Number(t.price||0);return e.jsxs("div",{ref:se,className:`bg-item special-item ${qe?"is-focused":""}`,children:[e.jsx("div",{className:"shop-item-preview",children:e.jsx(M,{item:t,apiBaseUrl:A,size:"large",petStages:r==null?void 0:r.chatbotPetStages})}),e.jsxs("div",{className:"shop-item-copy",children:[e.jsxs("div",{className:"shop-item-title-row",children:[e.jsx("strong",{children:t.name}),e.jsx("span",{className:"shop-item-badge special",children:"Đặc biệt"})]}),e.jsx("p",{className:"shop-special-note",children:"🔥 Thêm 1 hoạt động vào ngày không có hoạt động gần nhất (14 ngày qua)"})]}),e.jsxs("div",{className:"bg-footer",children:[e.jsxs("span",{className:"price",children:[e.jsx(U,{size:15}),e.jsx("span",{children:$.toLocaleString()})]}),e.jsx("button",{className:"bg-btn",type:"button",onClick:()=>ue(t),disabled:S||((c==null?void 0:c.coins)||0)<$,children:"❄️ Sử dụng"})]})]},t.id)}const i=aa(t.id),n=we(t),b=n&&(d==="background"||d==="chatbot_pet"),p=i?n?d==="background"?"Gỡ nền":d==="chatbot_pet"?"Gỡ linh vật":"Đang dùng":"Trang bị":"Mua & trang bị",B=()=>{i?b?d==="background"?G():ea():ye(t):ue(t)};return e.jsxs("div",{className:`bg-item ${i?"owned":""} ${n?"active":""}`,children:[e.jsx("div",{className:"shop-item-preview",children:e.jsx(M,{item:t,apiBaseUrl:A,size:"large",petStages:r==null?void 0:r.chatbotPetStages})}),e.jsx("div",{className:"shop-item-copy",children:e.jsx("strong",{children:t.name})}),e.jsxs("div",{className:"bg-footer",children:[e.jsxs("span",{className:"price",children:[e.jsx(U,{size:15}),e.jsx("span",{children:Number(t.price||0).toLocaleString()})]}),e.jsx("button",{className:`bg-btn ${b?"danger":""}`,type:"button",onClick:B,disabled:Q===t.id||i&&n&&!b,children:p})]})]},t.id)})]})})()]}),e.jsxs(Be,{open:!!w,onClose:()=>!S&&D(null),overlayClassName:"modal-overlay",panelClassName:"modal streak-modal",ariaLabelledBy:"streak-modal-title",children:[e.jsxs("div",{className:"modal-header",children:[e.jsx("h3",{id:"streak-modal-title",children:"❄️ Sử dụng Đá Hồi Streak"}),e.jsx("button",{type:"button","data-modal-close":!0,"aria-label":"Đóng",onClick:()=>D(null),disabled:S,children:"×"})]}),w&&e.jsxs("div",{className:"streak-modal-body",children:[e.jsx("div",{className:"streak-modal-art","aria-hidden":"true",children:"❄️"}),e.jsx("strong",{className:"streak-modal-name",children:w.name}),e.jsxs("p",{className:"streak-modal-note",children:["Tự động lấp ngày trống gần nhất trong 14 ngày qua để bảo vệ streak 🔥",e.jsx("br",{}),"⚠️ Nếu 14 ngày qua đều có hoạt động thì không cần dùng!"]}),Pe&&e.jsxs("p",{className:"streak-modal-target",children:["Sẽ lấp ngày ",e.jsx("strong",{children:Me(Pe)})]}),e.jsxs("div",{className:"streak-modal-price",children:[e.jsx(U,{size:20}),e.jsx("span",{children:Number(w.price||0).toLocaleString()}),e.jsx("small",{children:"xu"})]}),e.jsxs("p",{className:"streak-modal-balance",children:["Số dư sau khi dùng: ",Math.max(0,((c==null?void 0:c.coins)||0)-Number(w.price||0)).toLocaleString()," xu"]}),e.jsxs("div",{className:"streak-modal-actions",children:[e.jsx("button",{type:"button",className:"bg-remove-btn",onClick:()=>D(null),disabled:S,children:"Hủy"}),e.jsx("button",{type:"button",className:"bg-btn",onClick:Ge,disabled:S||((c==null?void 0:c.coins)||0)<Number(w.price||0),children:S?"Đang dùng...":"❄️ Xác nhận sử dụng"})]})]})]}),e.jsxs(Be,{open:We,onClose:()=>X(!1),overlayClassName:"modal-overlay",panelClassName:"modal lb-modal",ariaLabelledBy:"leaderboard-title",children:[e.jsxs("div",{className:"modal-header",children:[e.jsx("h3",{id:"leaderboard-title",children:"Bảng xếp hạng"}),e.jsx("button",{type:"button","data-modal-close":!0,"aria-label":"Đóng bảng xếp hạng",onClick:()=>X(!1),children:"×"})]}),e.jsx(ka,{className:"full-lb",currentUser:r,initialBoards:{activity:z,exp:Oe}})]}),e.jsx("style",{children:`
                .home-page { max-width: 1200px; margin: 0 auto; padding: 20px; padding-bottom: 100px; }
                .toast { position: fixed; top: 20px; right: 20px; padding: 12px 20px; border-radius: 10px; font-weight: 600; z-index: 1001; animation: slideIn 0.3s; }
                .toast.success { background: #dcfce7; color: #166534; }
                .toast.error { background: #fee2e2; color: #991b1b; }
                @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
                .purchase-celebration-overlay { position: fixed; inset: 0; z-index: 1200; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(15, 23, 42, 0.62); animation: purchaseFadeIn 0.2s ease-out; }
                .purchase-celebration { width: min(390px, 100%); border: 2px solid #facc15; border-radius: 24px; padding: 26px 24px 22px; text-align: center; background: linear-gradient(145deg, #fffdf0, #ffffff); box-shadow: 0 20px 60px rgba(15, 23, 42, 0.3); animation: purchasePop 0.35s cubic-bezier(.175,.885,.32,1.275); }
                .purchase-sparkles { font-size: 27px; letter-spacing: 8px; margin-bottom: 4px; }
                .purchase-celebration h2 { margin: 0 0 12px; color: #b45309; font-size: 23px; }
                .purchase-celebration-art { width: 150px; height: 125px; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; }
                .purchase-celebration-art img { max-width: 100%; max-height: 100%; object-fit: contain; }
                .purchase-celebration p { margin: 6px 0 18px; color: #475569; }
                .purchase-celebration-button { border: 0; border-radius: 999px; padding: 11px 28px; color: #fff; background: linear-gradient(135deg, #f59e0b, #ea580c); font-weight: 800; cursor: pointer; box-shadow: 0 4px 0 #c2410c; }
                .purchase-celebration-button:active { transform: translateY(2px); box-shadow: 0 2px 0 #c2410c; }
                @keyframes purchasePop { from { opacity: 0; transform: scale(.82) translateY(12px); } to { opacity: 1; transform: scale(1) translateY(0); } }
                @keyframes purchaseFadeIn { from { opacity: 0; } to { opacity: 1; } }

                .card { background: var(--panel); border: 2px solid var(--border); border-radius: 18px; padding: 14px; box-shadow: 0 4px 0 #e6e6e6; }
                .card h3 { font-size: 13px; font-weight: 700; margin: 0 0 12px 0; color: var(--text); text-align: center; }
                .activity-card h3 { margin: 0 0 8px 0; }

                /* Top Row - adjusted proportions */
                .top-row { display: grid; grid-template-columns: 0.86fr 1.4fr 0.8fr; gap: 18px; margin-bottom: 20px; align-items: start; }

                /* Avatar Card - wider with stats below */
                .avatar-card { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 18px; position: relative; }
                .avatar-frame { width: 260px; height: 188px; border-radius: 18px; overflow: hidden; border: 4px solid #ffd84f; cursor: pointer; position: relative; box-shadow: 0 6px 0 #e5b400; flex-shrink: 0; background: var(--panel); display: flex; align-items: center; justify-content: center; }
                .avatar-frame img { width: 100%; height: 100%; object-fit: cover; }
                .avatar-initial { font-size: 56px; font-weight: 800; color: var(--text-light); }
                .avatar-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; opacity: 0; transition: 0.2s; }
                .avatar-frame:hover .avatar-overlay { opacity: 1; }
                .avatar-stats { display: flex; align-items: center; gap: 12px; margin-top: 8px; width: 100%; justify-content: center; }
                /* EXP Bar */
                .exp-coins-row { display: flex; align-items: center; width: 100%; max-width: 300px; margin-top: 6px; }
                .exp-bar-container { display: flex; align-items: center; gap: 8px; width: 100%; min-width: 0; }
                .level-badge { background: linear-gradient(135deg, #58cc02, #4ea002); color: white; font-weight: 800; font-size: 11px; padding: 4px 9px; border-radius: 15px; white-space: nowrap; border-bottom: 3px solid #3f7f00; }
                .exp-bar-track { flex: 1; height: 20px; background: #eef7dd; border: 2px solid #d8edb0; border-radius: 12px; position: relative; overflow: hidden; cursor: pointer; padding: 0; appearance: none; }
                .exp-bar-track:focus-visible { outline: 2px solid #8B5CF6; outline-offset: 2px; }
                .exp-bar-fill { height: 100%; background: linear-gradient(90deg, #74d320, #58cc02); border-radius: 10px; transition: width 0.5s ease; }
                .exp-bar-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 10px; font-weight: 800; color: #23450d; }
                .exp-bar-track.show-exp .exp-bar-text { font-size: 10px; color: #1f3b0f; }
                .wallet-badges-home { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
                .coins-badge-home { display: flex; align-items: center; gap: 5px; background: linear-gradient(135deg, #ffd84f, #ffc800); border-bottom: 3px solid #e5b400; padding: 4px 9px; border-radius: 15px; color: #885f00; font-weight: 800; font-size: 13px; white-space: nowrap; }
                .diamonds-badge-home { display: flex; align-items: center; gap: 5px; background: linear-gradient(135deg, #ede9fe, #a78bfa); border-bottom: 3px solid #7c3aed; padding: 4px 9px; border-radius: 15px; color: #3b0764; font-weight: 800; font-size: 13px; white-space: nowrap; }
                .coins-icon { font-size: 14px; }
                .coins-value { font-size: 13px; }
                .stat { display: flex; flex-direction: column; align-items: center; gap: 2px; flex: 1; }
                .stat-icon { font-size: 18px; }
                .stat-val { font-size: 18px; font-weight: 800; color: var(--text); }
                .coin-val { color: #d97706; }
                .stat-lbl { font-size: 11px; color: var(--text-light); font-weight: 600; text-transform: uppercase; }
                .divider-v { width: 1px; height: 24px; background: var(--border); }

                /* Activity Card - wider */
                .activity-card { position: relative; display: flex; flex-direction: column; justify-content: flex-start; gap: 10px; padding: 22px; min-height: 258px; max-width: 520px; width: 100%; margin: 0 auto; }
                .activity-header { position: relative; display: flex; justify-content: center; align-items: center; margin-bottom: 6px; min-height: 32px; }
                .activity-header h3 { margin: 0; width: 100%; text-align: center; font-size: 13px; font-weight: 700; color: var(--text); }
                .streak-badge-activity { display: flex; align-items: center; gap: 4px; padding: 4px 8px; background: linear-gradient(135deg, #fff7ed, #fed7aa); border-radius: 12px; font-weight: 800; font-size: 11px; color: #c2410c; border: 1px solid #fdba74; }
                /* Truoc day ve bang clip-path bat giac -> nhin ra giot nuoc chu khong
                   phai ngon lua. Dung emoji cho dung hinh va dong bo voi header. */
                .streak-badge-activity::before { content: '🔥'; display: inline-block; font-size: 13px; line-height: 1; }
                .activity-header .streak-badge-activity { position: absolute; right: 0; top: 50%; transform: translateY(-50%); }
                .streak-badge-activity .streak-num { font-size: 12px; }
                .activity-chart { width: 100%; display: flex; justify-content: center; padding-top: 0; overflow: visible; min-height: 190px; }
                .chart-inner { --chart-cell: 20px; --chart-gap: 5px; --chart-column: calc(var(--chart-cell) + var(--chart-gap)); display: flex; flex-direction: column; align-items: flex-start; }
                .month-labels { position: relative; height: 16px; margin-left: calc(var(--chart-cell) + var(--chart-gap) - 2px); margin-bottom: 1px; width: 100%; white-space: nowrap; }
                .month-labels span { position: absolute; left: calc(var(--week-index, 0) * var(--chart-column)); font-size: 10px; color: var(--text-light); font-weight: 500; }
                .chart-grid { display: flex; gap: var(--chart-gap); }
                .day-labels { display: flex; flex-direction: column; justify-content: space-around; width: var(--chart-cell); height: calc(var(--chart-cell) * 7 + var(--chart-gap) * 6); }
                .day-labels span { font-size: 10px; color: var(--text-light); font-weight: 500; }
                .weeks { display: flex; gap: var(--chart-gap); }
                .week { display: flex; flex-direction: column; gap: var(--chart-gap); }
                /* Ô là nút: di chuột / bấm vào xem hoạt động ngày đó (giống lịch bên luyện từ). */
                /* min-height/min-width: 0 đối lại luật chạm 44px cho button ở styles.css (@media pointer: coarse);
                   không có nó ô lịch (là nút) bị kéo cao 20x44 trên điện thoại. Kích thước thật lấy từ --chart-cell. */
                .day { width: var(--chart-cell); height: var(--chart-cell); min-width: 0; min-height: 0; padding: 0; border: 0; border-radius: 5px; background: #ede9fe; cursor: pointer; transition: transform 0.1s; }
                .day:hover, .day.is-active { transform: scale(1.18); }
                .day:focus-visible { outline: 2px solid #4c1d95; outline-offset: 1px; }
                /* Tooltip nổi trên ô, neo theo thẻ hoạt động. Bấm ghim thì viền sáng hơn. */
                .day-tip { position: absolute; z-index: 5; transform: translate(-50%, calc(-100% - 8px)); display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 11px; border-radius: 10px; background: #1e1b4b; color: #fff; font-size: 11px; line-height: 1.3; white-space: nowrap; pointer-events: none; box-shadow: 0 8px 20px rgba(30, 27, 75, 0.3); }
                .day-tip::after { content: ''; position: absolute; left: 50%; bottom: -5px; width: 10px; height: 10px; transform: translateX(-50%) rotate(45deg); background: #1e1b4b; }
                .day-tip.is-pinned { box-shadow: 0 0 0 2px #a78bfa, 0 8px 20px rgba(30, 27, 75, 0.3); }
                .day-tip__date { color: #c4b5fd; font-weight: 600; }
                .day-tip__count { font-size: 14px; }
                .day-tip__kinds { color: #ddd6fe; }
                .day.is-level-1 { background: #ddd6fe; }
                .day.is-level-2 { background: #c4b5fd; }
                .day.is-level-3 { background: #a78bfa; }
                .day.is-level-4 { background: #7c3aed; }

                /* Leaderboard Card - wider */
                .leaderboard-card { display: flex; flex-direction: column; gap: 6px; padding: 12px; max-width: 362px; width: 100%; justify-self: end; }
                .leaderboard-header { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
                .leaderboard-header h3 { margin: 0; text-align: left; }
                .lb-empty { margin: 6px 0; padding: 10px; border-radius: 10px; background: var(--bg-subtle, #f8fafc); font-size: 11px; color: var(--text-light); text-align: center; }
                .activity-pill { display: inline-flex; align-items: center; gap: 3px; padding: 3px 9px; background: #ede9fe; border: 1px solid #c4b5fd; color: #5b21b6; font-weight: 800; border-radius: 999px; font-size: 11px; white-space: nowrap; }
                .activity-bolt { line-height: 1; font-size: 10px; }
                .activity-pill.small { font-size: 10px; padding: 2px 7px; }
                .my-rank-box { display: flex; align-items: center; gap: 8px; padding: 8px 9px; background: #fff9e8; border: 2px solid #ffe1a2; border-radius: 12px; }
                .rank-badge { min-width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff; font-weight: 800; border-radius: 10px; font-size: 11px; }
                .user-info-lb { flex: 1; display: flex; align-items: center; gap: 7px; overflow: hidden; min-width: 0; }
                .lb-user-text { display: flex; flex-direction: column; line-height: 1.2; }
                .lb-muted { font-size: 9px; color: var(--text-light); font-weight: 600; }
                .avatar-small { width: 22px; height: 22px; border-radius: 50%; background: var(--bg); display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: var(--text-light); overflow: hidden; flex-shrink: 0; border: 1px solid var(--border); }
                .avatar-small img { width: 100%; height: 100%; object-fit: cover; }
                .lb-pet-avatar { margin: -8px 0; filter: drop-shadow(0 3px 4px rgba(15,23,42,.18)); }
                .name { font-weight: 700; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; }
                .level-pill { padding: 3px 8px; background: #eef2ff; border: 1px solid #c7d2fe; color: #4338ca; font-weight: 800; border-radius: 999px; font-size: 10px; white-space: nowrap; }
                .level-pill.small { font-size: 9px; padding: 2px 6px; }
                .streak-pill { display: inline-flex; align-items: center; gap: 3px; padding: 2px 7px; background: linear-gradient(135deg, #fff4cc, #ffe08a); border-radius: 999px; font-size: 10px; font-weight: 800; color: #c26b00; white-space: nowrap; }
                .streak-flame { line-height: 1; font-size: 10px; }
                
                .lb-list { flex: 1; display: flex; flex-direction: column; gap: 5px; }
                .lb-row { display: flex; align-items: center; gap: 7px; padding: 6px 8px; border-radius: 10px; font-size: 11px; background: var(--bg-subtle, #f8fafc); border: 1px solid #f1f5f9; }
                .lb-row:nth-child(even) { background: #fff; }
                .rank-medal { min-width: 26px; height: 26px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 10px; color: #475569; background: #e2e8f0; }
                .rank-medal.top { background: linear-gradient(135deg, #fde68a, #f59e0b); color: #7c2d12; }
                .view-all-btn { padding: 7px 12px; border: 2px solid #cde9ff; background: #edf7ff; border-radius: 999px; font-size: 11px; font-weight: 800; color: #1cb0f6; cursor: pointer; white-space: nowrap; }
                .view-all-btn.header-action { margin-left: auto; }
                .view-all-btn:hover { background: #e0f2ff; }

                /* Truy cập nhanh */
                .quick-access { margin-bottom: 20px; }
                .quick-access h3 { font-size: 17px; font-weight: 800; margin: 0 0 12px 0; color: var(--text); }
                .access-row { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
                .access-card {
                    border: 1px solid var(--border);
                    background: linear-gradient(135deg, var(--panel), #f8fafc);
                    border-radius: 16px;
                    padding: 14px;
                    font-family: inherit;
                    cursor: pointer;
                    transition: 0.2s;
                    text-align: left;
                    color: inherit;
                    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.06);
                }
                .access-card:hover {
                    border-color: var(--c);
                    transform: translateY(-3px);
                    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.14);
                }
                .access-main { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
                .access-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    display: grid;
                    place-items: center;
                    font-size: 24px;
                    background: color-mix(in srgb, var(--c) 16%, white);
                    flex-shrink: 0;
                }
                .access-info { display: flex; flex-direction: column; min-width: 0; flex: 1; }
                .access-name { font-size: 14px; font-weight: 800; color: var(--text); }
                .access-desc {
                    font-size: 11px;
                    color: var(--text-light);
                    margin-top: 2px;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .access-arrow { font-size: 16px; color: #94a3b8; flex-shrink: 0; }
                .access-cta {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 6px 10px;
                    border-radius: 999px;
                    border: 1px solid color-mix(in srgb, var(--c) 35%, #dbeafe);
                    color: color-mix(in srgb, var(--c) 78%, #1e293b);
                    font-size: 11px;
                    font-weight: 700;
                    background: color-mix(in srgb, var(--c) 10%, white);
                }

                /* Shop */
                .shop-section { background: var(--panel); border: 2px solid var(--border); border-radius: 16px; padding: 16px; }
                .shop-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
                .shop-header h3 { margin: 0; font-size: 16px; color: var(--text); }
                .shop-header-right { display: flex; align-items: center; gap: 10px; }
                .coin-badge { background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 6px 12px; border-radius: 16px; font-weight: 800; font-size: 13px; color: #92400e; }
                .shop-tabs-home { display: flex; gap: 6px; margin-bottom: 14px; border-bottom: 2px solid var(--border); padding-bottom: 0; }
                .shop-tab-home { padding: 9px 16px; border: none; background: none; cursor: pointer; font-size: 13px; color: #64748b; font-weight: 600; border-bottom: 2px solid transparent; margin-bottom: -2px; transition: all 0.2s; border-radius: 0; display: flex; align-items: center; gap: 5px; }
                .shop-tab-home:hover { color: #334155; background: #f8fafc; }
                .shop-tab-home.active { color: #4f46e5; border-bottom-color: #4f46e5; font-weight: 700; background: none; }
                .loading, .empty { text-align: center; padding: 30px; color: var(--text-light); }
                .shop-empty { padding: 18px; border: 1px dashed var(--border); border-radius: 12px; color: var(--text-light); font-size: 13px; text-align: center; background: var(--surface); }
                .bg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
                .bg-item { background: var(--bg-subtle, #f8fafc); border: 2px solid var(--border); border-radius: 10px; overflow: hidden; position: relative; }
                .bg-item img { width: 100%; height: 70px; object-fit: cover; }
                .bg-item.owned { border-color: #10b981; }
                .bg-item.active { border-color: #3b82f6; }
                .badge { position: absolute; top: 4px; right: 4px; background: #3b82f6; color: white; padding: 2px 6px; border-radius: 6px; font-size: 9px; font-weight: 700; }
                .badge.special { background: #8b5cf6; }
                .bg-footer { padding: 6px 8px; display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; }
                .bg-footer span { color: var(--text); }
                .price { color: #d97706; }
                .bg-btn { width: calc(100% - 16px); margin: 0 8px 8px; padding: 6px; border: none; border-radius: 8px; background: #1cb0f6; border-bottom: 2px solid #1899d6; color: white; font-size: 10px; font-weight: 700; cursor: pointer; }
                .bg-btn:disabled { opacity: 0.5; cursor: default; }
                .bg-btn.special { background: #8b5cf6; border-bottom-color: #6d28d9; }
                .bg-btn.danger { background: #ef4444; border-bottom-color: #dc2626; }
                .bg-remove-btn { border: 1px solid #cbd5e1; background: white; color: #475569; border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer; }

                /* Đá streak + ô tự upload (bố cục thẻ lấy theo Shop của luyện từ) */
                .shop-item-title-row { display: flex; align-items: center; justify-content: center; gap: 8px; min-width: 0; }
                .shop-item-title-row strong { min-width: 0; }
                .shop-item-badge { flex: 0 0 auto; padding: 3px 8px; border-radius: 6px; font-size: 10px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; line-height: 1.2; }
                .shop-item-badge.special { background: #cffafe; color: #155e75; }
                .shop-item-badge.owned { background: #dbeafe; color: #1e40af; }
                .shop-item-badge.equipped { background: #dbeafe; color: #1e40af; text-transform: none; font-size: 11px; padding: 6px 12px; border-radius: 999px; }
                .shop-special-note { margin: 4px 0 0; font-size: 12px; font-style: italic; color: #3b82f6; line-height: 1.45; }
                .shop-item-desc { margin: 2px 0 0; font-size: 12px; color: #64748b; line-height: 1.45; }
                .home-page .bg-item.special-item { border-color: #67e8f9 !important; }
                .home-page .bg-item.special-item::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #22d3ee, #3b82f6, #8b5cf6); }
                .home-page .bg-item.special-item.is-focused { box-shadow: 0 0 0 4px rgba(6, 182, 212, 0.45), 0 10px 30px rgba(6, 182, 212, 0.3) !important; }
                .home-page .bg-item.custom-upload-item { border-style: dashed !important; }
                .home-page .bg-item.custom-upload-item.owned { border-color: #60a5fa !important; }
                .custom-upload-placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; color: #94a3b8; }
                .custom-upload-placeholder span { font-size: 32px; line-height: 1; }
                .custom-upload-placeholder small { font-size: 12px; font-weight: 700; }
                .custom-upload-equip { display: flex; justify-content: flex-end; align-items: center; margin-top: 8px; }
                .custom-upload-equip .bg-btn { width: auto; margin: 0; padding: 6px 14px; }
                .streak-repair-hint { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 2px 8px; margin: 10px 0 0; text-align: center; font-size: 11px; font-weight: 700; color: #0e7490; }
                .streak-repair-link { color: #2563eb; font-weight: 800; text-decoration: underline; cursor: pointer; font-size: inherit; }
                .streak-modal { max-width: 380px; }
                .streak-modal-body { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 20px 20px; text-align: center; }
                .streak-modal-art { width: 120px; height: 120px; display: grid; place-items: center; border-radius: 18px; font-size: 56px; line-height: 1; background: linear-gradient(135deg, #ecfeff, #dbeafe); border: 1px solid #a5f3fc; }
                .streak-modal-name { font-size: 20px; font-weight: 900; color: var(--text); }
                .streak-modal-note { margin: 0; font-size: 13px; color: #2563eb; line-height: 1.5; }
                .streak-modal-target { margin: 0; font-size: 13px; color: #0e7490; }
                .streak-modal-price { display: flex; align-items: center; gap: 6px; font-size: 24px; font-weight: 900; color: var(--text); }
                .streak-modal-price small { font-size: 13px; font-weight: 600; color: var(--text-light); }
                .streak-modal-balance { margin: 0; font-size: 13px; color: var(--text-light); }
                .streak-modal-actions { display: flex; justify-content: flex-end; gap: 10px; width: 100%; margin-top: 6px; }
                .streak-modal-actions .bg-btn { width: auto; margin: 0; padding: 8px 16px; font-size: 12px; }
                .streak-modal-actions .bg-remove-btn { border-radius: 14px; }
                body.dark-mode .home-page .shop-item-badge.special { background: rgba(34, 211, 238, 0.18); color: #a5f3fc; }
                body.dark-mode .home-page .shop-item-badge.owned,
                body.dark-mode .home-page .shop-item-badge.equipped { background: rgba(59, 130, 246, 0.2); color: #bfdbfe; }
                body.dark-mode .home-page .shop-special-note { color: #93c5fd; }
                body.dark-mode .home-page .shop-item-desc { color: #94a3b8; }
                body.dark-mode .home-page .custom-upload-placeholder { color: #64748b; }
                body.dark-mode .home-page .streak-repair-hint { color: #67e8f9; }
                body.dark-mode .home-page .streak-repair-link { color: #93c5fd; }
                body.dark-mode .home-page .streak-modal-art { background: linear-gradient(135deg, #164e63, #1e3a8a); border-color: #155e75; }
                body.dark-mode .home-page .streak-modal-note { color: #93c5fd; }
                body.dark-mode .home-page .streak-modal-target { color: #67e8f9; }

                /* O trong phai toi theo nen; truoc day mau nay gan inline nen
                   moi rule dark-mode deu bi inline style de bep. */
                /* Tam dieu khien duoi day bi mot khoi rule !important ep mau sang,
                   khong phan biet theme, va khong co ban dark-mode nao de lai duoc.
                   Do la ly do giao dien toi con nhieu mang sang. */
                body.dark-mode .home-page .level-pill,
                body.dark-mode .home-page .streak-pill,
                body.dark-mode .home-page .streak-badge-activity,
                body.dark-mode .home-page .avatar-frame {
                    background: #1e293b !important;
                    border-color: #334155 !important;
                    color: #e2e8f0 !important;
                }
                body.dark-mode .home-page .exp-bar-track {
                    background: #1e293b !important;
                    border-color: #334155 !important;
                }
                body.dark-mode .home-page .view-all-btn {
                    background: #1e293b !important;
                    border-color: #334155 !important;
                    color: #cbd5e1 !important;
                }
                body.dark-mode .home-page .view-all-btn:hover {
                    background: #273449 !important;
                    color: #f8fafc !important;
                }
                /* styles.css ep "body.dark-mode .bg-btn" dung var(--accent) = #d26a55
                   (do nau). Chi de duoc bang cung !important VA do dac hieu cao hon:
                   them .home-page dua selector len (0,3,1) so voi (0,2,1). */
                body.dark-mode .home-page .bg-btn:not(:disabled):not(.danger):not(.special) {
                    background: #58cc02 !important;
                    border-color: #58cc02 !important;
                    color: #ffffff !important;
                }
                body.dark-mode .home-page .bg-btn:not(:disabled):not(.danger):not(.special):hover {
                    background: #46a302 !important;
                    border-color: #46a302 !important;
                }

                body.dark-mode .home-page .day-tip, body.dark-mode .home-page .day-tip::after { background: #ede9fe; color: #1e1b4b; }
                body.dark-mode .home-page .day-tip__date { color: #5b21b6; }
                body.dark-mode .home-page .day-tip__kinds { color: #4c1d95; }
                body.dark-mode .home-page .activity-pill { background: rgba(124, 58, 237, 0.22); border-color: rgba(167, 139, 250, 0.5); color: #ddd6fe; }
                body.dark-mode .home-page .lb-empty { background: #0f172a; }

                body.dark-mode .home-page .day { background: #1e293b; }
                body.dark-mode .home-page .day.is-level-1 { background: #4c1d95; }
                body.dark-mode .home-page .day.is-level-2 { background: #6d28d9; }
                body.dark-mode .home-page .day.is-level-3 { background: #8b5cf6; }
                body.dark-mode .home-page .day.is-level-4 { background: #a78bfa; }

                body.dark-mode .home-page .access-card {
                    background: linear-gradient(135deg, #1e293b, #26364d);
                    border-color: #334155;
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
                }
                body.dark-mode .home-page .access-card:hover {
                    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.32);
                }
                body.dark-mode .home-page .access-icon {
                    background: rgba(255, 255, 255, 0.08);
                }
                body.dark-mode .home-page .access-cta {
                    background: rgba(255, 255, 255, 0.08);
                    border-color: rgba(255, 255, 255, 0.12);
                    color: #dbeafe;
                }
                body.dark-mode .home-page .lb-row {
                    background: #0f172a;
                    border-color: #334155;
                }
                body.dark-mode .home-page .lb-row:nth-child(even) {
                    background: #111827;
                }
                body.dark-mode .home-page .my-rank-box {
                    background: rgba(245, 158, 11, 0.14);
                    border-color: rgba(251, 191, 36, 0.42);
                }
                body.dark-mode .home-page .coins-badge-home,
                body.dark-mode .home-page .coin-badge {
                    background: rgba(245, 158, 11, 0.16);
                    border-color: rgba(251, 191, 36, 0.34);
                    border-bottom-color: rgba(146, 64, 14, 0.72);
                    color: #fde68a;
                    box-shadow: inset 0 -2px 0 rgba(146, 64, 14, 0.42);
                }
                body.dark-mode .home-page .diamonds-badge-home {
                    background: rgba(124, 58, 237, 0.18);
                    border-color: rgba(167, 139, 250, 0.34);
                    border-bottom-color: rgba(76, 29, 149, 0.72);
                    color: #ddd6fe;
                    box-shadow: inset 0 -2px 0 rgba(76, 29, 149, 0.42);
                }
                body.dark-mode .home-page .shop-section {
                    background: linear-gradient(135deg, #1e293b, #111827);
                    border-color: #334155;
                }
                body.dark-mode .home-page .shop-tab-home { color: #94a3b8; }
                body.dark-mode .home-page .shop-tab-home:hover { color: #e2e8f0; background: #1e293b; }
                body.dark-mode .home-page .shop-tab-home.active { color: #818cf8; border-bottom-color: #818cf8; }
                body.dark-mode .home-page .shop-count,
                body.dark-mode .home-page .bg-item,
                body.dark-mode .home-page .shop-empty {
                    background: #0f172a;
                    border-color: #334155;
                    color: #cbd5e1;
                }
                body.dark-mode .home-page .bg-footer span {
                    color: #f8fafc;
                }
                body.dark-mode .home-page .bg-remove-btn {
                    background: #0f172a;
                    border-color: #334155;
                    color: #cbd5e1;
                }

                /* Modals */
                .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; animation: modalFadeIn 0.22s ease-out; }
                .modal { background: var(--panel); border-radius: 16px; width: 90%; max-width: 500px; max-height: 80vh; overflow: hidden; display: flex; flex-direction: column; border: 1px solid var(--border); animation: modalRise 0.32s cubic-bezier(0.2, 0.9, 0.25, 1.05); }
                @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes modalRise { from { opacity: 0; transform: translateY(22px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
                @media (prefers-reduced-motion: reduce) { .modal-overlay, .modal { animation: none; } }
                /* Bảng xếp hạng: rộng và cao hơn các modal khác, tiêu đề ở giữa, nút đóng kê góc phải. */
                .lb-modal { max-width: 640px; max-height: min(88vh, 860px); }
                .lb-modal .modal-header { position: relative; justify-content: center; padding: 16px 48px; }
                .lb-modal .modal-header h3 { font-size: 18px; text-align: center; }
                .lb-modal .modal-header button { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); width: 32px; height: 32px; border-radius: 10px; font-size: 20px; }
                .lb-modal .modal-header button:hover { background: var(--surface-soft, #f1f5f9); }
                .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; border-bottom: 1px solid var(--border); }
                .modal-header h3 { margin: 0; font-size: 16px; color: var(--text); }
                .modal-header button { background: none; border: none; font-size: 18px; cursor: pointer; color: var(--text-light); }
                .full-lb { padding: 14px 20px 18px; flex: 1 1 auto; min-height: 0; max-height: min(74vh, 740px); overflow-y: auto; }
                .full-lb .lbb-row { padding: 9px 12px; font-size: 13px; gap: 10px; }
                .full-lb .lbb-detail { font-size: 11px; }
                .full-lb .lbb-tab { min-height: 40px; font-size: 14px; }
                .full-lb .lb-row.my { background: rgba(254, 243, 199, 0.2); border: 1px solid var(--border); }
                .divider { height: 1px; background: var(--border); margin: 8px 0; }

                /* Responsive */
                @media (max-width: 1000px) {
                    .top-row { grid-template-columns: 1fr; }
                    .avatar-card { grid-column: 1 / -1; flex-direction: column; justify-content: center; gap: 20px; }
                    .avatar-frame { width: 280px; height: 210px; } /* Larger avatar on tablet/mobile */
                    .access-row { grid-template-columns: repeat(3, minmax(0, 1fr)); }
                }
                @media (max-width: 600px) {
                    .top-row { grid-template-columns: 1fr; }
                    .avatar-card { padding: 16px; }
                    .avatar-frame { width: 100%; max-width: 300px; height: 220px; } /* Even wider on mobile */
                    
                    /* Adjust chart scale on mobile to not be too big */
                    .activity-card { padding: 16px; }
                    /* auto thay vì scroll: 12 tuần x 25px vừa màn 390px, không cần thanh cuộn luôn hiện. */
                    .activity-chart { padding: 0; min-height: 120px; justify-content: center; overflow-x: auto; }
                    /* 12 tuần x 21px + cột nhãn ngày = 277px, lọt trong thẻ rộng ~314px của máy 390px, không cuộn ngang. */
                    .chart-inner { --chart-cell: 17px; --chart-gap: 4px; width: auto; align-items: flex-start; margin: 0 auto; }
                    .day { border-radius: 4px; }
                    
                    .access-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
                    .access-main { margin-bottom: 8px; }
                    .access-icon { width: 38px; height: 38px; font-size: 20px; }
                }
                @media (max-width: 420px) {
                    .access-row { grid-template-columns: 1fr; }
                }

                .home-page {
                    max-width: 1180px;
                    margin: 0 auto;
                    padding: 22px;
                }
                .top-row {
                    gap: 16px;
                    align-items: stretch;
                }
                .home-page .card,
                .home-page .shop-section,
                .home-page .modal {
                    background: #fff;
                    border: 2px solid #e5e5e5;
                    border-bottom: 4px solid #d9d9d9;
                    border-radius: 18px;
                    box-shadow: none;
                }
                .avatar-card,
                .activity-card,
                .leaderboard-card {
                    min-height: 270px;
                }
                .avatar-frame {
                    border: 2px solid #e5e5e5;
                    border-bottom: 4px solid #d9d9d9;
                    border-radius: 18px;
                    overflow: hidden;
                    background: #f7f7f7;
                    box-shadow: none;
                }
                .level-badge {
                    background: #58cc02 !important;
                    border: 2px solid #78d83b !important;
                    border-bottom: 4px solid #46a302 !important;
                    color: #fff !important;
                    border-radius: 12px !important;
                    font-weight: 900 !important;
                }
                .exp-bar-track {
                    background: #e5e5e5 !important;
                    border: 2px solid #d9d9d9 !important;
                    border-radius: 999px !important;
                    overflow: hidden;
                }
                .exp-bar-fill {
                    background: #58cc02 !important;
                }
                .activity-header h3,
                .leaderboard-header h3,
                .quick-access h3,
                .shop-header h3 {
                    color: #3c3c3c;
                    font-weight: 900;
                    letter-spacing: 0;
                }
                .streak-badge-activity,
                .streak-pill {
                    background: #fff7ed;
                    border: 2px solid #fed7aa;
                    border-bottom: 4px solid #fb923c;
                    border-radius: 999px;
                    color: #c2410c;
                    box-shadow: none;
                }
                .day {
                    border-radius: 5px;
                    box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.08);
                }
                .bg-btn {
                    background: #58cc02;
                    border: 2px solid #78d83b;
                    border-bottom: 4px solid #46a302;
                    border-radius: 14px;
                    color: #fff;
                    font-weight: 900;
                    box-shadow: none;
                }
                .my-rank-box,
                .lb-row,
                .bg-item,
                .shop-empty {
                    background: #fff;
                    border: 2px solid #e5e5e5;
                    border-bottom: 4px solid #d9d9d9;
                    border-radius: 14px;
                    box-shadow: none;
                }
                .rank-badge,
                .rank-medal.top {
                    background: #ffc800;
                    color: #7a5700;
                    border-bottom: 3px solid #e5b400;
                    border-radius: 12px;
                }
                .rank-medal {
                    background: #e5e5e5;
                    border-bottom: 3px solid #cfcfcf;
                    border-radius: 12px;
                }
                .view-all-btn,
                .access-cta,
                .bg-remove-btn {
                    background: #eef8ff;
                    border: 2px solid #d2ecff;
                    border-bottom: 4px solid #b8ddf4;
                    border-radius: 14px;
                    color: #1cb0f6;
                    font-weight: 900;
                    box-shadow: none;
                }
                .access-card {
                    background: #fff;
                    border: 2px solid #e5e5e5;
                    border-bottom: 4px solid #d9d9d9;
                    border-radius: 18px;
                    box-shadow: none;
                }
                .access-card:hover {
                    border-color: var(--c);
                    box-shadow: none;
                    transform: translateY(-2px);
                }
                .access-icon {
                    background: color-mix(in srgb, var(--c) 15%, #fff);
                    border: 2px solid color-mix(in srgb, var(--c) 35%, #fff);
                    border-radius: 14px;
                    box-shadow: inset 0 -3px 0 color-mix(in srgb, var(--c) 20%, transparent);
                }
                .shop-tabs-home {
                    border-bottom: 0;
                    gap: 8px;
                    flex-wrap: wrap;
                }
                .shop-tab-home {
                    background: #fff;
                    border: 2px solid #e5e5e5;
                    border-bottom: 4px solid #d9d9d9;
                    border-radius: 14px;
                    color: #777;
                    font-weight: 900;
                }
                .shop-tab-home.active {
                    background: #e5f8d9;
                    border-color: #58cc02;
                    border-bottom-color: #46a302;
                    color: #46a302;
                }
                .toast {
                    border: 2px solid currentColor;
                    border-bottom-width: 4px;
                    border-radius: 14px;
                    font-weight: 900;
                    box-shadow: none;
                }
                body.dark-mode .home-page .card,
                body.dark-mode .home-page .shop-section,
                body.dark-mode .home-page .modal,
                body.dark-mode .home-page .access-card,
                body.dark-mode .home-page .my-rank-box,
                body.dark-mode .home-page .lb-row,
                body.dark-mode .home-page .bg-item,
                body.dark-mode .home-page .shop-empty {
                    background: #172033;
                    border-color: #2d3a50;
                    border-bottom-color: #101827;
                    box-shadow: none;
                }
                body.dark-mode .home-page .activity-header h3,
                body.dark-mode .home-page .leaderboard-header h3,
                body.dark-mode .home-page .quick-access h3,
                body.dark-mode .home-page .shop-header h3 {
                    color: #f3f4f6;
                }
                body.dark-mode .home-page .shop-tab-home {
                    background: #172033;
                    border-color: #2d3a50;
                    border-bottom-color: #101827;
                    color: #a8b3c7;
                }
                body.dark-mode .home-page .shop-tab-home.active {
                    background: rgba(88, 204, 2, 0.18);
                    border-color: #58cc02;
                    color: #a3e635;
                }

                .home-page {
                    max-width: 1200px;
                    padding: 24px;
                    color: #172026;
                }
                .home-page .card,
                .home-page .shop-section,
                .home-page .modal,
                .home-page .access-card,
                .home-page .my-rank-box,
                .home-page .lb-row,
                .home-page .bg-item,
                .home-page .shop-empty {
                    background: #ffffff !important;
                    border: 1px solid #d7dde2 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 8px !important;
                    box-shadow: none !important;
                }
                .avatar-frame {
                    background: #eef1f4 !important;
                    border: 1px solid #d7dde2 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 8px !important;
                    box-shadow: none !important;
                }
                .level-badge,
                .rank-badge,
                .rank-medal.top {
                    background: #fff7d6 !important;
                    border: 1px solid #f6c948 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 4px !important;
                    color: #8a6500 !important;
                    box-shadow: none !important;
                }
                .rank-medal {
                    background: #eef1f4 !important;
                    border: 1px solid #d7dde2 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 4px !important;
                    color: #52616b !important;
                }
                .exp-bar-track {
                    background: #eef1f4 !important;
                    border: 1px solid #d7dde2 !important;
                    border-radius: 9999px !important;
                }
                .exp-bar-fill {
                    background: #58cc02 !important;
                }
                .activity-header h3,
                .leaderboard-header h3,
                .quick-access h3,
                .shop-header h3 {
                    color: #172026 !important;
                    font-weight: 700;
                }
                .streak-badge-activity,
                .streak-pill,
                .level-pill,
                .coin-badge,
                .coins-badge-home,
                .diamonds-badge-home {
                    background: #eef1f4 !important;
                    border: 1px solid #d7dde2 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 9999px !important;
                    color: #52616b !important;
                    box-shadow: none !important;
                }

                .day {
                    border-radius: 4px;
                    box-shadow: none;
                }
                .bg-btn {
                    background: #172026 !important;
                    border: 1px solid #172026 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 4px !important;
                    color: #ffffff !important;
                    box-shadow: none !important;
                    font-weight: 600;
                }
                .view-all-btn,
                .access-cta,
                .bg-remove-btn {
                    background: #ffffff !important;
                    border: 1px solid #d7dde2 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 4px !important;
                    color: #172026 !important;
                    box-shadow: none !important;
                    font-weight: 600;
                }
                .access-card:hover {
                    border-color: #b8432e !important;
                    box-shadow: none !important;
                    transform: none;
                }
                .access-icon {
                    background: #eef1f4 !important;
                    border: 1px solid #d7dde2 !important;
                    border-radius: 8px !important;
                    box-shadow: none !important;
                    color: #b8432e !important;
                }
                .access-name,
                .name,
                .shop-header h3,
                .bg-footer span {
                    color: #172026 !important;
                }
                .access-desc,
                .lb-muted {
                    color: #52616b !important;
                }
                .shop-tabs-home {
                    border-bottom: 0;
                    gap: 8px;
                    flex-wrap: wrap;
                }
                .shop-tab-home {
                    background: #ffffff !important;
                    border: 1px solid #d7dde2 !important;
                    border-bottom-width: 1px !important;
                    border-radius: 4px !important;
                    color: #52616b !important;
                    font-weight: 600;
                }
                .shop-tab-home.active {
                    background: color-mix(in srgb, #b8432e 10%, white) !important;
                    border-color: #b8432e !important;
                    color: #b8432e !important;
                }
                .toast {
                    border: 1px solid currentColor !important;
                    border-bottom-width: 1px !important;
                    border-radius: 8px !important;
                    font-weight: 600;
                    box-shadow: none !important;
                }
                body.dark-mode .home-page .card,
                body.dark-mode .home-page .shop-section,
                body.dark-mode .home-page .modal,
                body.dark-mode .home-page .access-card,
                body.dark-mode .home-page .my-rank-box,
                body.dark-mode .home-page .lb-row,
                body.dark-mode .home-page .bg-item,
                body.dark-mode .home-page .shop-empty {
                    background: #172026 !important;
                    border-color: #34424c !important;
                }
                body.dark-mode .home-page .activity-header h3,
                body.dark-mode .home-page .leaderboard-header h3,
                body.dark-mode .home-page .quick-access h3,
                body.dark-mode .home-page .shop-header h3,
                body.dark-mode .home-page .access-name,
                body.dark-mode .home-page .name,
                body.dark-mode .home-page .bg-footer span {
                    color: #f7f4ef !important;
                }
                body.dark-mode .home-page .shop-tab-home {
                    background: #172026 !important;
                    border-color: #34424c !important;
                    color: #b8c2ca !important;
                }
                body.dark-mode .home-page .shop-tab-home.active {
                    background: rgba(184, 67, 46, 0.16) !important;
                    border-color: #d26a55 !important;
                    color: #d26a55 !important;
                }

                .home-page .shop-section {
                    padding: 24px !important;
                }
                .shop-hero {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    padding-bottom: 16px;
                    margin-bottom: 20px;
                    border-bottom: 1px solid #d7dde2;
                }
                .shop-title-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    min-width: 0;
                }
                .shop-remove-bg-btn {
                    flex: 0 0 auto;
                    padding: 8px 14px;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                }
                .shop-title-row h3 {
                    margin: 0;
                    font-size: 22px;
                    font-weight: 800;
                    color: #172026 !important;
                }
                .shop-title-row p {
                    margin: 4px 0 0;
                    color: #52616b;
                    font-size: 13px;
                }
                .shop-wallet-card {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 12px 18px;
                    border-radius: 999px;
                    background: linear-gradient(135deg, rgba(28, 176, 246, 0.1) 0%, rgba(35, 172, 56, 0.1) 100%);
                    color: #172026;
                    font-weight: 800;
                    white-space: nowrap;
                }
                .shop-wallet-card div {
                    display: flex;
                    flex-direction: column;
                    line-height: 1.1;
                }
                .shop-wallet-card strong {
                    font-size: 20px;
                    color: #1cb0f6;
                }
                .shop-wallet-card span {
                    color: #52616b;
                    font-size: 11px;
                    font-weight: 700;
                }
                .shop-equipped-actions {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    margin: -4px 0 16px;
                }
                .home-page .shop-tabs-home {
                    display: flex;
                    justify-content: center;
                    gap: 0;
                    flex-wrap: wrap;
                    margin-bottom: 20px;
                    border-bottom: 2px solid #e5e5e5;
                }
                .home-page .shop-tab-home {
                    min-height: 44px;
                    padding: 10px 16px;
                    margin-bottom: -2px;
                    border: 0 !important;
                    border-bottom: 2px solid transparent !important;
                    border-radius: 0 !important;
                    background: transparent !important;
                    color: #52616b !important;
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    font-size: 14px;
                    font-weight: 700;
                }
                .home-page .shop-tab-home.active {
                    color: #172026 !important;
                    border-bottom-color: #172026 !important;
                    background: transparent !important;
                }
                .home-page .shop-hero {
                    display: block;
                }
                .home-page .shop-title-row {
                    position: relative;
                    width: 100%;
                    justify-content: center;
                    text-align: center;
                }
                .home-page .shop-remove-bg-btn {
                    position: absolute;
                    right: 0;
                    top: 50%;
                    transform: translateY(-50%);
                }
                body.dark-mode .home-page .shop-title-row h3 {
                    color: #f7f4ef !important;
                }
                body.dark-mode .home-page .shop-hero {
                    border-bottom-color: #34424c;
                }
                .home-page .bg-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
                    gap: 18px;
                }
                .home-page .bg-item {
                    position: relative;
                    overflow: hidden;
                    padding: 18px;
                    background: #ffffff !important;
                    border: 1px solid #d7dde2 !important;
                    border-radius: 18px !important;
                    box-shadow: none !important;
                    color: #172026;
                    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
                }
                .home-page .bg-item:hover {
                    transform: translateY(-2px);
                    border-color: #75d10f !important;
                    box-shadow: 0 10px 20px rgba(15, 23, 42, 0.16) !important;
                }
                .home-page .bg-item.owned,
                .home-page .bg-item.active {
                    border-color: #75d10f !important;
                }
                .shop-item-preview {
                    height: 120px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0;
                    overflow: hidden;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 13px;
                }
                .shop-item-preview > .shop-image-art,
                .shop-item-preview > .shop-icon-art,
                .shop-item-preview > .shop-special-art,
                .shop-item-preview > img {
                    width: 100% !important;
                    height: 100% !important;
                    max-width: none;
                    max-height: none;
                    object-fit: cover !important;
                    border-radius: 13px;
                    filter: none;
                }
                .shop-item-preview > .shop-chatbot-pet-art {
                    width: 100% !important;
                    height: 100% !important;
                    max-width: none;
                    max-height: none;
                    background: transparent !important;
                    border-radius: 13px;
                    filter: none;
                }
                .shop-item-preview .shop-pet-sprite {
                    width: 86px !important;
                    height: 86px !important;
                }
                .shop-item-preview .shop-pet-sprite.fakemon-sprite {
                    width: 108px !important;
                    height: 108px !important;
                }
                .home-page .badge {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    padding: 6px 12px;
                    border-radius: 999px;
                    background: #23ac38;
                    color: #ffffff;
                    font-size: 11px;
                    font-weight: 800;
                    box-shadow: 0 2px 8px rgba(35, 172, 56, 0.3);
                }
                .home-page .badge.equipped {
                    left: 12px;
                    right: auto;
                    background: #1cb0f6;
                    box-shadow: 0 2px 8px rgba(28, 176, 246, 0.3);
                }
                .shop-item-copy {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    min-width: 0;
                    padding: 14px 0 12px;
                    text-align: center;
                }
                .shop-item-copy strong {
                    color: #172026;
                    font-size: 16px;
                    font-weight: 900;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .shop-item-copy small {
                    display: none;
                }
                .home-page .bg-footer {
                    min-height: 38px;
                    padding: 0;
                    border-top: 0;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    font-size: 14px;
                }
                .home-page .price {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: #172026;
                    font-size: 15px;
                    font-weight: 900;
                    white-space: nowrap;
                }
                .home-page .bg-btn {
                    flex: 0 0 auto;
                    width: auto;
                    min-height: 32px;
                    margin: 0;
                    padding: 0 14px;
                    border: 0 !important;
                    border-radius: 999px !important;
                    background: #58cc02 !important;
                    color: #ffffff !important;
                    box-shadow: inset 0 -3px 0 rgba(36, 104, 0, 0.28) !important;
                    font-size: 12px;
                    font-weight: 900;
                }
                .home-page .bg-btn:hover:not(:disabled) {
                    transform: translateY(-1px) !important;
                    background: #46b800 !important;
                }
                .home-page .bg-btn:disabled {
                    background: #e2e8f0 !important;
                    color: #64748b !important;
                    box-shadow: none !important;
                    cursor: not-allowed;
                }
                .home-page .bg-btn.special {
                    background: #8b5cf6 !important;
                    box-shadow: 0 3px 0 #6d28d9 !important;
                }
                .home-page .bg-btn.danger,
                .home-page .bg-remove-btn {
                    background: #ffffff !important;
                    border: 1px solid #d7dde2 !important;
                    color: #52616b !important;
                    box-shadow: none !important;
                }
                body.dark-mode .home-page .bg-item {
                    background: #151c27 !important;
                    border-color: #263241 !important;
                    color: #f8fafc;
                }
                body.dark-mode .shop-item-preview {
                    background: #0f172a;
                    border-color: #263241;
                }
                body.dark-mode .shop-item-copy strong,
                body.dark-mode .home-page .price {
                    color: #f8fafc !important;
                }
                body.dark-mode .home-page .bg-btn:disabled {
                    background: rgba(74, 222, 128, 0.18) !important;
                    color: #bbf7d0 !important;
                }
                body.dark-mode .level-badge,
                body.dark-mode .rank-badge,
                body.dark-mode .rank-medal.top {
                    background: #1e293b !important;
                    border-color: #475569 !important;
                    color: #f8fafc !important;
                }
                @media (max-width: 700px) {
                    .shop-hero {
                        align-items: flex-start;
                        flex-direction: column;
                    }
                    .home-page .shop-title-row {
                        flex-direction: column;
                    }
                    .home-page .shop-remove-bg-btn {
                        position: static;
                        transform: none;
                    }
                    .home-page .bg-grid {
                        grid-template-columns: 1fr;
                        gap: 12px;
                    }
                    .shop-item-preview {
                        height: 110px;
                    }
                }
            `})]})}export{Ta as default};
