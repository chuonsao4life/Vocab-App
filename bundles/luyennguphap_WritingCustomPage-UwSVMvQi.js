import{a as Le,y as Pe,r as d,j as e,L as Ee,z as ce,B as j,w as Q}from"./index-VshC62E5.js";import{W as Me}from"./writingLevels-CeoP8-KS.js";const Be=Me[1].id,$e="https://apinguphap.luyentu.com",de=20,le=72,P=[{id:"ielts_part1",label:"Task 1",accent:"#0ea5e9"},{id:"ielts_part2",label:"Task 2",accent:"#f59e0b"}],G=r=>P.some(t=>t.id===r),De={ielts_part1:[{id:"line_graph",label:"Line Graph"},{id:"bar_chart",label:"Bar Chart"},{id:"pie_chart",label:"Pie Chart"},{id:"table",label:"Table"},{id:"map",label:"Map"},{id:"process",label:"Process"}],ielts_part2:[{id:"agree_disagree",label:"Agree/Disagree"},{id:"opinion",label:"Opinion"},{id:"discussion",label:"Discussion"},{id:"causes_solutions",label:"Causes & Solutions"},{id:"advantages_disadvantages",label:"Advantages & Disadvantages"},{id:"positive_negative",label:"Positive/Negative"},{id:"two_part_question",label:"Two-Part Question"}]},Fe=(r,t)=>{var i;return((i=(De[r]||[]).find(l=>l.id===t))==null?void 0:i.label)||t||""},Ke={ielts_part1:[{id:"introduction",label:"Introduction"},{id:"overview",label:"Overview"},{id:"body_1",label:"Body 1"},{id:"body_2",label:"Body 2"}],ielts_part2:[{id:"introduction",label:"Introduction"},{id:"body_1",label:"Body 1"},{id:"body_2",label:"Body 2"},{id:"conclusion",label:"Conclusion"}]},pe=r=>String(r||"").trim().toLowerCase().replace(/[\s-]+/g,"_"),Y=r=>Ke[r]||[],he=(r,t)=>{var l;const i=Y(r);return((l=i[Math.min(t,i.length-1)])==null?void 0:l.id)||""},ue=(r,t)=>{const i=pe(t);if(!i)return"";const c=Y(r).find(w=>w.id===i||pe(w.label)===i);return(c==null?void 0:c.id)||""},me={title:"",prompt:"",promptImage:"",sampleAnswer:""};function fe(r,t,i){return{section:ue(t,r.section)||he(t,i),vietnameseText:String(r.vietnameseText||"").trim(),referenceTranslation:String(r.referenceTranslation||"").trim(),hint:String(r.hint||"").trim()}}function Re(r){return String(r||"").replace(/\s*\[\[BR\]\]\s*$/,"").trim()}function Oe(r){const t=Array.isArray(r==null?void 0:r.sentences)?r.sentences:[],i=Y(r==null?void 0:r.type),l=new Map(i.map(c=>[c.id,[]]));return t.forEach((c,w)=>{const N=String((c==null?void 0:c.referenceTranslation)||"").trim();if(!N)return;const S=ue(r==null?void 0:r.type,c==null?void 0:c.section)||he(r==null?void 0:r.type,w);l.has(S)||l.set(S,[]),l.get(S).push(N)}),Array.from(l.values()).filter(c=>c.length>0).map(c=>c.join(" ")).join(`

`)}function we(r){return Array.isArray(r==null?void 0:r.sentences)?r.sentences.length>0:Number((r==null?void 0:r.totalSentences)||(r==null?void 0:r.sentenceCount)||0)>0}function ge(r){return we(r)?`/writing/ielts-practice/${r.id}`:`/writing/essay/${r.id}`}function be(r){const t=Re(r).replace(/\s+/g," ").trim();if(t.length<=le)return t;const i=t.slice(0,le);return`${i.slice(0,Math.max(i.lastIndexOf(" "),40))}…`}function xe(r){return r?r.startsWith("http")||r.startsWith("data:")?r:`${$e}${r}`:""}function We(r){const t=r.totalSentences||r.sentenceCount||0;return t?Math.round((r.completedSentences||0)/t*100):0}function qe(r,t){var l,c;const i=(c=(l=r==null?void 0:r.response)==null?void 0:l.data)==null?void 0:c.message;return Array.isArray(i)&&i.length>0?`${t}: ${i.join(", ")}`:i?`${t}: ${i}`:t}function Ge(){return e.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2.5"}),e.jsx("circle",{cx:"9",cy:"10",r:"1.8"}),e.jsx("path",{d:"M21 16l-5.2-5.2a1.5 1.5 0 0 0-2.1 0L5 19"})]})}function Ye(){return e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zM5 16l.9 2.6L8.5 19.5l-2.6.9L5 23l-.9-2.6L1.5 19.5l2.6-.9L5 16z"})})}function Je({setUser:r,embedded:t=!1,initialType:i,onClose:l,onPracticeTopic:c}){const w=Le(),[N,S]=Pe(),[m,V]=d.useState(()=>{if(t&&G(i))return i;const a=N.get("type");return G(a)?a:P[0].id}),[Z,ye]=d.useState([]),[ve,U]=d.useState(!0),[X,E]=d.useState(!1),[M,p]=d.useState(""),[B,I]=d.useState(!1),[u,$]=d.useState(null),[f,C]=d.useState({...me}),[ke,ee]=d.useState(""),[ae,y]=d.useState(!1),[k,re]=d.useState(!1),g=d.useRef(0),T=d.useRef(""),H=d.useRef(null),A=d.useMemo(()=>P.find(a=>a.id===m)||P[0],[m]),h=m==="ielts_part1",_=!!u,D=f.sampleAnswer.trim(),te=D!==ke.trim(),z=!!D&&(!_||te),ie=`Thêm bài ${A.label}`,J=async()=>{try{U(!0),p("");const a=await j.getCustomTopics(m);ye(a.data||[])}catch(a){console.error("Failed to load custom topics:",a),p("Không tải được danh sách tự thêm.")}finally{U(!1)}};d.useEffect(()=>{J()},[m]),d.useEffect(()=>{if(t)return;const a=N.get("type");G(a)&&a!==m&&V(a)},[t,N,m]),d.useEffect(()=>{!t||!G(i)||V(i)},[t,i]),d.useEffect(()=>{if(!B)return;const a=document.body.style.overflow,n=o=>{o.key==="Escape"&&(I(!1),p(""))};return document.body.style.overflow="hidden",window.addEventListener("keydown",n),()=>{document.body.style.overflow=a,window.removeEventListener("keydown",n)}},[B]);const ne=()=>{g.current+=1,C({...me}),ee(""),y(!1)},oe=()=>{p(""),$(null),ne(),I(!0)},F=()=>{g.current+=1,y(!1),E(!1),I(!1),p(""),$(null)},_e=a=>{V(a),t||S({type:a},{replace:!0}),p(""),I(!1),$(null),g.current+=1,y(!1)},je=a=>{p(""),$(a);const n=Oe(a);C({title:a.title||"",prompt:a.prompt||"",promptImage:a.promptImage||"",sampleAnswer:n}),ee(n),y(!1),g.current+=1,I(!0)},K=a=>n=>{const{value:o}=n.target;C(s=>({...s,[a]:o}))},se=async a=>{var n,o;if(a)try{re(!0),p("");const s=new FormData;s.append("file",a);const b=await j.uploadImage(s);C(x=>{var v;return{...x,promptImage:((v=b.data)==null?void 0:v.imageUrl)||""}})}catch(s){console.error("Failed to upload writing image:",s);const b=((o=(n=s==null?void 0:s.response)==null?void 0:n.data)==null?void 0:o.message)||(s==null?void 0:s.message)||"Lỗi không xác định";p(`Không upload được ảnh: ${b}`)}finally{re(!1)}},Ne=async a=>{var o;const n=(o=a.target.files)==null?void 0:o[0];a.target.value="",await se(n)},Te=async a=>{var s;if(!h)return;const o=Array.from(((s=a.clipboardData)==null?void 0:s.items)||[]).find(b=>{var x;return(x=b.type)==null?void 0:x.startsWith("image/")});o&&(a.preventDefault(),await se(o.getAsFile()))},Ae=()=>{g.current+=1;const a=T.current;T.current="",a&&j.cancelGenerateTaskRows(a).then(()=>Q.me()).then(n=>{var o;return r==null?void 0:r(((o=n.data)==null?void 0:o.user)||n.data)}).catch(()=>{}),y(!1),E(!1),p("")},Se=async a=>{var b;a.preventDefault();const n=f.prompt.trim();if(!n){p("Nhập đề bài trước.");return}if(k){p("Đợi ảnh upload xong đã nhé.");return}const o=g.current+1;g.current=o;let s=!1;try{E(!0),p("");let x=_&&!te?(u.sentences||[]).map((L,O)=>fe(L,m,O)):[];if(z){s=!0,y(!0);const L=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;T.current=L;const O=await j.generateTaskRows({sampleAnswer:D,taskType:m,prompt:n,requestId:L});if(T.current===L&&(T.current=""),g.current!==o)return;x=(Array.isArray((b=O.data)==null?void 0:b.rows)?O.data.rows:[]).map((W,q)=>fe(W,m,q)),s=!1,y(!1),Q.me().then(W=>{var q;return r==null?void 0:r(((q=W.data)==null?void 0:q.user)||W.data)}).catch(()=>{})}const v={title:f.title.trim()||be(n),description:h?"Task 1 tự thêm":"Task 2 tự thêm",level:Be,category:"essays",type:m,prompt:n,promptImage:h?f.promptImage.trim():"",essayType:(u==null?void 0:u.essayType)||"",minWords:h?150:250,vocabularyHints:(u==null?void 0:u.vocabularyHints)||"",sentences:x},R=_?await j.updateCustomTopic(u.id,v):await j.createCustomTopic(v);if(g.current!==o)return;F(),ne(),await J(),_||w(ge({id:R.data.id,sentences:x}))}catch(x){if(T.current="",g.current!==o)return;console.error("Failed to save custom task:",x),s&&Q.me().then(v=>{var R;return r==null?void 0:r(((R=v.data)==null?void 0:R.user)||v.data)}).catch(()=>{}),p(qe(x,s?"AI chưa tách được bài mẫu. Kiểm tra lại bài mẫu rồi thử lại":"Không lưu được đề tự thêm. Kiểm tra lại dữ liệu nhập"))}finally{g.current===o&&(E(!1),y(!1))}},Ie=async a=>{if(window.confirm("Xóa bài tự thêm này?"))try{await j.deleteCustomTopic(a),await J()}catch(n){console.error("Failed to delete custom topic:",n),p("Không xóa được bài này.")}},Ce=a=>{if(c){c(a);return}w(ge(a))},ze=k?"Đang upload ảnh…":X?ae?"AI đang tách bài mẫu…":"Đang lưu…":_?"Lưu thay đổi":`Tạo bài ${A.label} và luyện`;return e.jsxs("div",{className:`wc-page ${t?"wc-page--embedded":""}`,style:{"--accent":A.accent},children:[t&&e.jsxs("div",{className:"wc-embedded-head",children:[e.jsx("h2",{children:"Bài của tôi"}),e.jsx("button",{type:"button",className:"wc-close",onClick:l,"aria-label":"Đóng",children:"×"})]}),!t&&e.jsx("button",{className:"wc-back",type:"button",onClick:()=>w("/writing"),children:"← Luyện viết"}),!B&&M&&e.jsx("div",{className:"wc-error",children:M}),e.jsxs("section",{className:"wc-library",children:[e.jsxs("div",{className:"wc-library__head",children:[e.jsx("div",{className:"wc-tabs",role:"tablist",children:P.map(a=>e.jsx("button",{type:"button",role:"tab","aria-selected":m===a.id,className:m===a.id?"active":"",style:{"--tab-accent":a.accent},onClick:()=>_e(a.id),children:a.label},a.id))}),e.jsxs("button",{type:"button",className:"wc-primary-btn",onClick:oe,children:["+ ",ie]})]}),ve?e.jsx(Ee,{label:"Đang tải danh sách...",compact:!0}):Z.length===0?e.jsxs("div",{className:"wc-empty",children:[e.jsxs("strong",{children:["Chưa có bài ",A.label," nào"]}),e.jsx("p",{children:h?"Dán đề, thêm ảnh biểu đồ và bài mẫu nếu có. AI sẽ tách bài mẫu thành từng câu để luyện.":"Dán đề và bài mẫu nếu có. AI sẽ tách bài mẫu thành từng câu và chia phần để luyện."}),e.jsxs("button",{type:"button",className:"wc-primary-btn",onClick:oe,children:["+ ",ie]})]}):e.jsx("div",{className:"wc-topic-grid",children:Z.map(a=>{const n=We(a),o=a.essayType?Fe(a.type,a.essayType):"",s=a.type==="ielts_part1"&&a.promptImage?xe(a.promptImage):"",b=String(a.prompt||"").replace(/\s+/g," ").trim();return e.jsxs("article",{className:"wc-topic-card",children:[s?e.jsxs("div",{className:"wc-topic-card__thumb",children:[e.jsx("img",{src:s,alt:""}),o&&e.jsx("span",{className:"wc-topic-card__subtype",children:o})]}):b&&e.jsx("p",{className:"wc-topic-card__excerpt",children:b}),e.jsxs("div",{className:"wc-topic-card__body",children:[e.jsx("h3",{className:"wc-topic-card__title",children:a.title}),we(a)?e.jsxs("div",{className:"wc-progress-row",children:[e.jsx("div",{className:"wc-progress",children:e.jsx("span",{style:{width:`${n}%`}})}),e.jsxs("span",{className:"wc-progress-value",children:[n,"%"]})]}):e.jsxs("div",{className:"wc-essay-row",children:[e.jsx("span",{className:"wc-essay-tag",children:"Viết cả bài · AI chấm"}),Number(a.submissionCount)>0&&e.jsxs("span",{className:"wc-essay-count",children:["Đã chấm ",a.submissionCount," lần"]})]}),e.jsxs("div",{className:"wc-topic-card__actions",children:[e.jsx("button",{type:"button",className:"wc-primary-btn",onClick:()=>Ce(a),children:"Luyện"}),e.jsx("button",{type:"button",className:"wc-secondary-btn",onClick:()=>je(a),children:"Sửa"}),e.jsx("button",{type:"button",className:"wc-danger-btn",onClick:()=>Ie(a.id),children:"Xóa"})]})]})]},a.id)})})]}),B&&e.jsxs("div",{className:"wc-modal-backdrop",onClick:F,children:[e.jsxs("div",{className:"wc-modal",role:"dialog","aria-modal":"true",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"wc-modal__head",children:[e.jsxs("div",{children:[e.jsx("span",{className:"wc-eyebrow",children:A.label}),e.jsxs("h3",{children:[_?"Sửa":"Thêm"," bài ",A.label]}),e.jsx("p",{children:h?"Đề bài, ảnh biểu đồ và bài mẫu nếu có. Phần còn lại để AI làm.":"Đề bài và bài mẫu nếu có. Phần còn lại để AI làm."})]}),e.jsx("button",{type:"button",className:"wc-close",onClick:F,"aria-label":"Đóng",children:"×"})]}),M&&e.jsx("div",{className:"wc-error wc-error--modal",children:M}),e.jsx("div",{className:"wc-modal__body",children:e.jsxs("form",{className:"wc-form",onSubmit:Se,onPaste:Te,children:[e.jsxs("label",{children:[e.jsxs("span",{className:"wc-form__label",children:["Đề bài",e.jsx("em",{className:"wc-form__required",children:"bắt buộc"})]}),e.jsx("textarea",{rows:h?3:4,value:f.prompt,onChange:K("prompt"),placeholder:h?"The graph below shows the number of visitors to three museums between 2010 and 2020. Summarise the information…":"Some people believe that technology has made education more accessible. To what extent do you agree or disagree?",autoFocus:!0})]}),h&&e.jsxs("div",{className:"wc-image-field",children:[e.jsx("span",{className:"wc-form__label",children:"Ảnh biểu đồ"}),f.promptImage?e.jsxs("div",{className:"wc-image-preview",children:[e.jsx("img",{src:xe(f.promptImage),alt:""}),e.jsxs("div",{className:"wc-image-preview__actions",children:[e.jsx("button",{type:"button",className:"wc-secondary-btn wc-secondary-btn--small",onClick:()=>{var a;return(a=H.current)==null?void 0:a.click()},disabled:k,children:"Đổi ảnh"}),e.jsx("button",{type:"button",className:"wc-text-danger",onClick:()=>C(a=>({...a,promptImage:""})),children:"Bỏ ảnh"})]})]}):e.jsxs("button",{type:"button",className:`wc-dropzone ${k?"is-busy":""}`,onClick:()=>{var a;return(a=H.current)==null?void 0:a.click()},disabled:k,children:[e.jsx(Ge,{}),e.jsx("strong",{children:k?"Đang upload…":"Chọn ảnh hoặc Ctrl+V để dán"}),e.jsx("span",{children:"PNG, JPG, WEBP · tối đa 10 MB"})]}),e.jsx("input",{ref:H,type:"file",accept:"image/*",onChange:Ne,hidden:!0}),e.jsx("input",{className:"wc-image-url",value:f.promptImage,onChange:K("promptImage"),placeholder:"…hoặc dán link ảnh https://"})]}),e.jsxs("label",{children:[e.jsxs("span",{className:"wc-form__label",children:["Bài mẫu",e.jsx("em",{children:"nếu có"})]}),e.jsx("textarea",{rows:h?8:9,value:f.sampleAnswer,onChange:K("sampleAnswer"),placeholder:"Dán cả bài mẫu tiếng Anh vào đây. Không cần tách câu hay chia phần."})]}),e.jsxs("div",{className:`wc-ai-note ${z?"is-active":""}`,children:[e.jsx(Ye,{}),e.jsx("span",{children:z?`AI sẽ tách bài mẫu thành từng câu, chia ${Y(m).map(a=>a.label).join(" / ")} và thêm nghĩa tiếng Việt.`:_&&D?"Bài mẫu không đổi nên giữ nguyên các câu đã tách, không tốn kim cương.":"Không có bài mẫu thì bài này chỉ luyện viết từng đoạn và toàn bài rồi để AI chấm."}),z&&e.jsxs("strong",{className:"wc-ai-note__cost",children:["-",de,e.jsx(ce,{size:14})]})]}),e.jsxs("label",{children:[e.jsxs("span",{className:"wc-form__label",children:["Tên bài",e.jsx("em",{children:"tuỳ chọn"})]}),e.jsx("input",{value:f.title,onChange:K("title"),placeholder:f.prompt.trim()?be(f.prompt):"Để trống sẽ lấy từ đề bài"})]}),e.jsxs("div",{className:"wc-form__footer",children:[e.jsx("button",{type:"button",className:"wc-secondary-btn",onClick:F,children:"Hủy"}),e.jsxs("button",{type:"submit",className:"wc-primary-btn",disabled:X||k,children:[ze,!X&&z&&e.jsxs("span",{className:"wc-primary-btn__cost",children:["-",de,e.jsx(ce,{size:14})]})]})]})]})})]}),ae&&e.jsx("div",{className:"wc-ai-wait-backdrop",onClick:a=>a.stopPropagation(),children:e.jsxs("section",{className:"wc-ai-wait-card",role:"status","aria-live":"polite",children:[e.jsx("button",{type:"button",className:"wc-ai-wait-close",onClick:Ae,"aria-label":"Dừng tách bài mẫu",children:"×"}),e.jsxs("div",{className:"wc-ai-wait-orbit","aria-hidden":"true",children:[e.jsx("span",{className:"wc-ai-wait-ring"}),e.jsx("span",{className:"wc-ai-wait-ring wc-ai-wait-ring--second"}),e.jsx("span",{className:"wc-ai-wait-core",children:"AI"}),e.jsx("span",{className:"wc-ai-wait-dot wc-ai-wait-dot--one"}),e.jsx("span",{className:"wc-ai-wait-dot wc-ai-wait-dot--two"}),e.jsx("span",{className:"wc-ai-wait-dot wc-ai-wait-dot--three"})]}),e.jsxs("div",{className:"wc-ai-wait-copy",children:[e.jsx("h3",{children:"AI đang tách bài mẫu"}),e.jsx("p",{children:"Tách câu, chia phần và thêm nghĩa tiếng Việt. Xong là lưu bài và vào luyện luôn."})]}),e.jsxs("div",{className:"wc-ai-wait-steps",children:[e.jsx("span",{children:"Tách câu"}),e.jsx("span",{children:"Chia phần"}),e.jsx("span",{children:"Dịch nghĩa"})]}),e.jsx("div",{className:"wc-ai-wait-progress","aria-hidden":"true",children:e.jsx("span",{})})]})})]}),e.jsx("style",{children:`
                .wc-page {
                    max-width: 1180px;
                    margin: 0 auto;
                    padding: 28px 24px 110px;
                    color: var(--text, #172026);
                }

                .wc-page--embedded {
                    max-width: 100%;
                    height: min(82vh, 780px);
                    margin: 0;
                    padding: 0;
                    overflow-y: auto;
                    background: var(--panel, #ffffff);
                }

                .wc-embedded-head {
                    position: sticky;
                    top: 0;
                    z-index: 5;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 16px 56px;
                    background: var(--panel, #ffffff);
                    border-bottom: 1px solid var(--border, #d7dde2);
                    text-align: center;
                }

                /* Nút đóng tách khỏi luồng flex để tiêu đề căn giữa theo cả khung. */
                .wc-embedded-head .wc-close {
                    position: absolute;
                    top: 50%;
                    right: 14px;
                    transform: translateY(-50%);
                }

                .wc-embedded-head h2 {
                    margin: 0;
                    color: var(--text, #172026);
                    font-size: 22px;
                    line-height: 1.2;
                }

                .wc-page--embedded .wc-library {
                    margin: 16px 18px 18px;
                    padding: 0;
                    border: 0;
                    box-shadow: none;
                    background: transparent;
                }

                .wc-page button,
                .wc-page input,
                .wc-page textarea {
                    font: inherit;
                }

                .wc-back {
                    display: inline-flex;
                    align-items: center;
                    min-height: 36px;
                    margin-bottom: 14px;
                    padding: 0 14px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 999px;
                    background: var(--surface, #ffffff);
                    color: var(--text-light, #52616b);
                    font-size: 13px;
                    font-weight: 800;
                    cursor: pointer;
                    transition: border-color 0.16s ease, color 0.16s ease;
                }

                .wc-back:hover {
                    border-color: var(--accent);
                    color: var(--text, #172026);
                }

                /* --- thư viện ------------------------------------------------ */

                .wc-library {
                    background: var(--panel, #ffffff);
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 12px;
                    padding: 18px;
                }

                .wc-library__head {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    margin-bottom: 16px;
                }

                .wc-tabs {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                }

                .wc-tabs button {
                    min-height: 34px;
                    padding: 0 14px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 999px;
                    background: var(--surface-soft, #eef1f4);
                    color: var(--text-light, #52616b);
                    font-size: 13px;
                    font-weight: 800;
                    cursor: pointer;
                    transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
                }

                .wc-tabs button:hover {
                    border-color: color-mix(in srgb, var(--tab-accent) 45%, var(--border, #d7dde2));
                }

                .wc-tabs button.active {
                    background: color-mix(in srgb, var(--tab-accent) 14%, var(--surface, #ffffff));
                    border-color: color-mix(in srgb, var(--tab-accent) 45%, transparent);
                    color: color-mix(in srgb, var(--tab-accent) 70%, var(--text, #172026));
                }

                .wc-error {
                    margin-bottom: 14px;
                    padding: 10px 14px;
                    border: 1px solid var(--border-error, #fda4af);
                    border-radius: 10px;
                    background: var(--surface-error, #fff1f2);
                    color: var(--text-error, #b42318);
                    font-weight: 700;
                }

                .wc-error--modal {
                    margin: 14px 22px 0;
                }

                .wc-primary-btn,
                .wc-secondary-btn,
                .wc-danger-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    min-height: 38px;
                    padding: 0 16px;
                    border: 1px solid transparent;
                    border-radius: 10px;
                    font-size: 14px;
                    font-weight: 800;
                    white-space: nowrap;
                    cursor: pointer;
                    transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.16s ease, background-color 0.16s ease;
                }

                .wc-primary-btn {
                    background: var(--accent);
                    color: #ffffff;
                    box-shadow: 0 4px 0 color-mix(in srgb, var(--accent) 72%, #000000);
                }

                .wc-primary-btn:hover {
                    transform: translateY(-1px);
                }

                .wc-primary-btn:active {
                    transform: translateY(2px);
                    box-shadow: 0 2px 0 color-mix(in srgb, var(--accent) 72%, #000000);
                }

                .wc-primary-btn__cost {
                    display: inline-flex;
                    align-items: center;
                    gap: 3px;
                    padding: 2px 8px;
                    border-radius: 999px;
                    background: rgba(255, 255, 255, 0.22);
                    font-size: 12px;
                }

                .wc-secondary-btn {
                    background: var(--surface, #ffffff);
                    border-color: var(--border, #d7dde2);
                    color: var(--text, #172026);
                }

                .wc-secondary-btn:hover {
                    border-color: var(--accent);
                }

                .wc-secondary-btn--small {
                    min-height: 32px;
                    padding: 0 12px;
                    font-size: 13px;
                }

                .wc-danger-btn {
                    background: var(--surface, #ffffff);
                    border-color: var(--border, #d7dde2);
                    color: var(--red, #b42318);
                }

                .wc-danger-btn:hover {
                    border-color: var(--border-error, #fda4af);
                    background: var(--surface-error, #fff1f2);
                }

                .wc-primary-btn:disabled,
                .wc-secondary-btn:disabled,
                .wc-danger-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }

                .wc-text-danger {
                    padding: 0;
                    border: 0;
                    background: none;
                    color: var(--red, #b42318);
                    font-size: 13px;
                    font-weight: 800;
                    cursor: pointer;
                }

                .wc-text-danger:hover {
                    text-decoration: underline;
                }

                .wc-empty {
                    display: grid;
                    gap: 10px;
                    justify-items: center;
                    padding: 34px 20px;
                    border: 1px dashed var(--border, #d7dde2);
                    border-radius: 12px;
                    background: var(--surface-soft, #eef1f4);
                    text-align: center;
                }

                .wc-empty strong {
                    color: var(--text, #172026);
                    font-size: 17px;
                    font-weight: 900;
                }

                .wc-empty p {
                    max-width: 480px;
                    margin: 0 0 6px;
                    color: var(--text-light, #52616b);
                    line-height: 1.6;
                }

                .wc-topic-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
                    gap: 14px;
                }

                .wc-topic-card {
                    display: flex;
                    flex-direction: column;
                    min-height: 0;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 12px;
                    background: var(--surface, #ffffff);
                    overflow: hidden;
                    transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
                }

                .wc-topic-card:hover {
                    transform: translateY(-1px);
                    border-color: color-mix(in srgb, var(--accent) 45%, var(--border, #d7dde2));
                    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
                }

                .wc-topic-card__thumb {
                    position: relative;
                    aspect-ratio: 16 / 9;
                    background: var(--surface-soft, #eef1f4);
                }

                .wc-topic-card__thumb img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .wc-topic-card__subtype {
                    position: absolute;
                    left: 8px;
                    bottom: 8px;
                    padding: 4px 9px;
                    border-radius: 999px;
                    background: rgba(23, 32, 38, 0.74);
                    color: #ffffff;
                    font-size: 11px;
                    font-weight: 900;
                }

                /* Task 2 không có ảnh: trích đề bài đứng thay chỗ ảnh để thẻ không trống. */
                .wc-topic-card__excerpt {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    margin: 0;
                    padding: 14px 14px 0;
                    color: var(--text-light, #52616b);
                    font-size: 13px;
                    line-height: 1.55;
                }

                .wc-topic-card__body {
                    display: flex;
                    flex: 1;
                    flex-direction: column;
                    gap: 12px;
                    padding: 14px;
                }

                .wc-topic-card__title {
                    margin: 0;
                    color: var(--text, #172026);
                    font-size: 16px;
                    font-weight: 900;
                    line-height: 1.35;
                }

                .wc-progress-row {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-top: auto;
                }

                .wc-progress {
                    flex: 1;
                    height: 8px;
                    border-radius: 999px;
                    background: var(--surface-soft, #eef1f4);
                    overflow: hidden;
                }

                .wc-progress span {
                    display: block;
                    height: 100%;
                    border-radius: inherit;
                    background: var(--accent);
                }

                .wc-progress-value {
                    flex-shrink: 0;
                    min-width: 36px;
                    color: var(--text-light, #52616b);
                    font-size: 12px;
                    font-weight: 900;
                    text-align: right;
                }

                .wc-essay-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-wrap: wrap;
                    margin: 4px 0 2px;
                }
                .wc-essay-tag {
                    padding: 3px 9px;
                    border-radius: 999px;
                    background: rgba(37, 99, 235, 0.1);
                    color: #1d4ed8;
                    font-size: 11.5px;
                    font-weight: 700;
                }
                .wc-essay-count {
                    font-size: 11.5px;
                    color: #94a3b8;
                }
                .wc-topic-card__actions {
                    display: flex;
                    gap: 8px;
                }

                .wc-topic-card__actions > button {
                    flex: 1;
                    min-width: 0;
                    padding: 0 10px;
                }

                /* --- hộp thêm bài -------------------------------------------- */

                .wc-modal-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 1200;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    background: rgba(15, 23, 42, 0.44);
                    backdrop-filter: blur(6px);
                }

                .wc-modal {
                    display: flex;
                    flex-direction: column;
                    width: min(720px, 100%);
                    max-height: min(92vh, 900px);
                    background: #ffffff;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 14px;
                    box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
                    overflow: hidden;
                }

                .wc-modal__head {
                    display: flex;
                    justify-content: space-between;
                    gap: 16px;
                    padding: 20px 22px 16px;
                    border-bottom: 1px solid var(--border, #d7dde2);
                    background: #ffffff;
                }

                .wc-eyebrow {
                    display: inline-block;
                    margin-bottom: 4px;
                    color: var(--accent);
                    font-size: 12px;
                    font-weight: 900;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                }

                .wc-modal__head h3 {
                    margin: 0 0 4px;
                    color: var(--text, #172026);
                    font-size: 21px;
                    line-height: 1.2;
                }

                .wc-modal__head p {
                    margin: 0;
                    color: var(--text-light, #52616b);
                    font-size: 14px;
                    line-height: 1.55;
                }

                .wc-close {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    width: 36px;
                    height: 36px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 999px;
                    background: var(--surface, #ffffff);
                    color: var(--text-light, #52616b);
                    font-size: 22px;
                    line-height: 1;
                    cursor: pointer;
                    transition: border-color 0.16s ease, color 0.16s ease;
                }

                .wc-close:hover {
                    border-color: var(--accent);
                    color: var(--text, #172026);
                }

                .wc-modal__body {
                    padding: 20px 22px 22px;
                    overflow: auto;
                }

                .wc-form {
                    display: grid;
                    gap: 16px;
                }

                .wc-form label {
                    display: grid;
                    gap: 6px;
                    color: var(--text, #172026);
                }

                .wc-form__label {
                    display: flex;
                    align-items: baseline;
                    gap: 8px;
                    font-size: 13px;
                    font-weight: 900;
                }

                .wc-form__label em {
                    color: var(--text-light, #52616b);
                    font-size: 12px;
                    font-style: normal;
                    font-weight: 700;
                }

                .wc-form__label .wc-form__required {
                    color: var(--accent);
                }

                .wc-form input,
                .wc-form textarea {
                    width: 100%;
                    box-sizing: border-box;
                    padding: 10px 12px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 10px;
                    background: var(--surface, #ffffff);
                    color: var(--text, #172026);
                    font-size: 14px;
                    line-height: 1.55;
                    transition: border-color 0.16s ease, box-shadow 0.16s ease;
                }

                .wc-form textarea {
                    resize: vertical;
                    min-height: 84px;
                }

                .wc-form input:focus,
                .wc-form textarea:focus {
                    outline: none;
                    border-color: var(--accent);
                    box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent);
                }

                .wc-form input::placeholder,
                .wc-form textarea::placeholder {
                    color: var(--text-light, #52616b);
                    opacity: 0.7;
                }

                .wc-image-field {
                    display: grid;
                    gap: 8px;
                }

                .wc-dropzone {
                    display: grid;
                    justify-items: center;
                    gap: 4px;
                    padding: 22px 16px;
                    border: 1px dashed color-mix(in srgb, var(--accent) 50%, var(--border, #d7dde2));
                    border-radius: 10px;
                    background: color-mix(in srgb, var(--accent) 5%, var(--surface, #ffffff));
                    color: var(--accent);
                    cursor: pointer;
                    transition: border-color 0.16s ease, background-color 0.16s ease;
                }

                .wc-dropzone:hover:not(:disabled) {
                    border-color: var(--accent);
                    background: color-mix(in srgb, var(--accent) 9%, var(--surface, #ffffff));
                }

                .wc-dropzone.is-busy {
                    cursor: progress;
                }

                .wc-dropzone strong {
                    color: var(--text, #172026);
                    font-size: 14px;
                    font-weight: 800;
                }

                .wc-dropzone span {
                    color: var(--text-light, #52616b);
                    font-size: 12px;
                    font-weight: 700;
                }

                .wc-image-preview {
                    display: grid;
                    gap: 8px;
                }

                .wc-image-preview img {
                    display: block;
                    width: 100%;
                    max-height: 260px;
                    object-fit: contain;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 10px;
                    background: var(--surface-soft, #eef1f4);
                }

                .wc-image-preview__actions {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                }

                .wc-form .wc-image-url {
                    font-size: 13px;
                }

                /* Dòng nói rõ AI sẽ làm gì với bài mẫu, và tốn bao nhiêu. */
                .wc-ai-note {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 12px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 10px;
                    background: var(--surface-soft, #eef1f4);
                    color: var(--text-light, #52616b);
                    font-size: 13px;
                    font-weight: 700;
                    line-height: 1.5;
                }

                .wc-ai-note.is-active {
                    border-color: color-mix(in srgb, var(--accent) 40%, var(--border, #d7dde2));
                    background: color-mix(in srgb, var(--accent) 8%, var(--surface, #ffffff));
                    color: var(--text, #172026);
                }

                .wc-ai-note svg {
                    flex-shrink: 0;
                    color: var(--accent);
                }

                .wc-ai-note span {
                    flex: 1;
                }

                .wc-ai-note__cost {
                    display: inline-flex;
                    align-items: center;
                    gap: 3px;
                    flex-shrink: 0;
                    color: var(--text, #172026);
                    font-weight: 900;
                }

                .wc-form__footer {
                    display: flex;
                    justify-content: flex-end;
                    gap: 10px;
                    padding-top: 4px;
                }

                /* --- màn chờ AI ---------------------------------------------- */

                .wc-ai-wait-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    background: rgba(15, 23, 42, 0.44);
                    backdrop-filter: blur(6px);
                }

                .wc-ai-wait-card {
                    position: relative;
                    display: grid;
                    justify-items: center;
                    gap: 14px;
                    width: min(400px, 100%);
                    padding: 26px 22px 22px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 14px;
                    background: #ffffff;
                    box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
                }

                .wc-ai-wait-close {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    width: 32px;
                    height: 32px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 999px;
                    background: var(--surface, #ffffff);
                    color: var(--text-light, #52616b);
                    font-size: 20px;
                    line-height: 1;
                    cursor: pointer;
                }

                .wc-ai-wait-orbit {
                    position: relative;
                    display: grid;
                    place-items: center;
                    width: 120px;
                    height: 120px;
                }

                .wc-ai-wait-ring {
                    position: absolute;
                    inset: 10px;
                    border: 2px dashed color-mix(in srgb, var(--accent) 55%, var(--border, #d7dde2));
                    border-radius: 999px;
                    animation: wcAiSpin 7s linear infinite;
                }

                .wc-ai-wait-ring--second {
                    inset: 24px;
                    border-style: solid;
                    opacity: 0.5;
                    animation-direction: reverse;
                    animation-duration: 4.8s;
                }

                .wc-ai-wait-core {
                    position: relative;
                    z-index: 1;
                    display: grid;
                    place-items: center;
                    width: 62px;
                    height: 62px;
                    border-radius: 18px;
                    background: var(--accent);
                    color: #ffffff;
                    font-weight: 900;
                    box-shadow: 0 4px 0 color-mix(in srgb, var(--accent) 72%, #000000);
                    animation: wcAiFloat 2.6s ease-in-out infinite;
                }

                .wc-ai-wait-dot {
                    position: absolute;
                    width: 10px;
                    height: 10px;
                    border-radius: 999px;
                    background: var(--accent);
                    animation: wcAiPop 1.5s ease-in-out infinite;
                }

                .wc-ai-wait-dot--one { top: 16px; right: 28px; }
                .wc-ai-wait-dot--two { left: 20px; bottom: 28px; animation-delay: 0.24s; }
                .wc-ai-wait-dot--three { right: 18px; bottom: 20px; animation-delay: 0.48s; }

                .wc-ai-wait-copy {
                    text-align: center;
                }

                .wc-ai-wait-copy h3 {
                    margin: 0 0 6px;
                    color: var(--text, #172026);
                    font-size: 19px;
                    line-height: 1.25;
                }

                .wc-ai-wait-copy p {
                    margin: 0;
                    color: var(--text-light, #52616b);
                    font-size: 14px;
                    font-weight: 700;
                    line-height: 1.55;
                }

                .wc-ai-wait-steps {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 8px;
                }

                .wc-ai-wait-steps span {
                    padding: 6px 10px;
                    border: 1px solid var(--border, #d7dde2);
                    border-radius: 999px;
                    background: var(--surface-soft, #eef1f4);
                    color: var(--text-light, #52616b);
                    font-size: 12px;
                    font-weight: 900;
                    animation: wcAiStep 1.8s ease-in-out infinite;
                }

                .wc-ai-wait-steps span:nth-child(2) { animation-delay: 0.2s; }
                .wc-ai-wait-steps span:nth-child(3) { animation-delay: 0.4s; }

                .wc-ai-wait-progress {
                    width: 100%;
                    height: 8px;
                    border-radius: 999px;
                    background: var(--surface-soft, #eef1f4);
                    overflow: hidden;
                }

                .wc-ai-wait-progress span {
                    display: block;
                    width: 42%;
                    height: 100%;
                    border-radius: inherit;
                    background: var(--accent);
                    animation: wcAiProgress 1.4s ease-in-out infinite;
                }

                @keyframes wcAiSpin {
                    to { transform: rotate(360deg); }
                }

                @keyframes wcAiFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                }

                @keyframes wcAiPop {
                    0%, 100% { transform: scale(0.8); opacity: 0.6; }
                    50% { transform: scale(1.15); opacity: 1; }
                }

                @keyframes wcAiStep {
                    0%, 100% { opacity: 0.55; }
                    50% { opacity: 1; }
                }

                @keyframes wcAiProgress {
                    0% { transform: translateX(-120%); }
                    100% { transform: translateX(260%); }
                }

                /* --- dark mode ----------------------------------------------- */

                body.dark-mode .wc-modal,
                body.dark-mode .wc-modal__head,
                body.dark-mode .wc-ai-wait-card {
                    background: var(--panel, #1e293b);
                }

                body.dark-mode .wc-modal__head h3,
                body.dark-mode .wc-topic-card__title,
                body.dark-mode .wc-empty strong,
                body.dark-mode .wc-embedded-head h2,
                body.dark-mode .wc-ai-wait-copy h3,
                body.dark-mode .wc-dropzone strong,
                body.dark-mode .wc-ai-note.is-active,
                body.dark-mode .wc-ai-note__cost {
                    color: var(--text, #f1f5f9);
                }

                body.dark-mode .wc-form label {
                    color: var(--text, #f1f5f9);
                }

                body.dark-mode .wc-topic-card__subtype {
                    background: rgba(15, 23, 42, 0.82);
                }

                body.dark-mode .wc-modal-backdrop,
                body.dark-mode .wc-ai-wait-backdrop {
                    background: rgba(2, 6, 23, 0.6);
                }

                /* --- màn hẹp -------------------------------------------------- */

                @media (max-width: 640px) {
                    .wc-page {
                        padding: 16px 12px 90px;
                    }

                    .wc-library {
                        padding: 14px;
                    }

                    .wc-library__head {
                        flex-direction: column;
                        align-items: stretch;
                    }

                    .wc-library__head > .wc-primary-btn {
                        width: 100%;
                    }

                    .wc-topic-grid {
                        grid-template-columns: 1fr;
                    }

                    .wc-modal-backdrop {
                        padding: 0;
                        align-items: flex-end;
                    }

                    .wc-modal {
                        max-height: 96vh;
                        border-radius: 14px 14px 0 0;
                    }

                    .wc-modal__head,
                    .wc-modal__body {
                        padding-left: 16px;
                        padding-right: 16px;
                    }

                    .wc-error--modal {
                        margin-left: 16px;
                        margin-right: 16px;
                    }

                    .wc-form__footer {
                        flex-direction: column-reverse;
                    }

                    .wc-form__footer > button {
                        width: 100%;
                    }
                }
            `})]})}export{Je as default,ge as getPracticePath,we as topicHasSample};
