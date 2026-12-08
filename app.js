const $=id=>document.getElementById(id);
const cameras=[
["Sony A1 II","Full-frame","50.1MP"],["Sony A1","Full-frame","50.1MP"],["Sony A9 III","Full-frame","24.6MP global shutter"],["Sony A7R V","Full-frame","61MP"],["Sony A7R IV","Full-frame","61MP"],["Sony A7 V","Full-frame","型號規格請確認"],["Sony A7 IV","Full-frame","33MP"],["Sony A7 III","Full-frame","24.2MP"],["Sony A7C II","Full-frame","33MP"],["Sony A7CR","Full-frame","61MP"],["Sony A7S III","Full-frame","12.1MP"],["Sony A6700","APS-C","26MP"],["Sony A6600","APS-C","24.2MP"],["Sony ZV-E1","Full-frame","12.1MP"],["Sony ZV-E10 II","APS-C","26MP"],["Sony FX3","Full-frame","12.1MP"],["Sony FX30","APS-C","26MP"]
];
const lenses=[
["FE 12-24mm F2.8 GM","FE","12-24mm","F2.8",false],["FE 16-25mm F2.8 G","FE","16-25mm","F2.8",false],["FE 16-35mm F2.8 GM II","FE","16-35mm","F2.8",false],["FE 16-35mm F4 ZA OSS","FE","16-35mm","F4",true],["FE 20-70mm F4 G","FE","20-70mm","F4",false],["FE 24-70mm F2.8 GM II","FE","24-70mm","F2.8",false],["FE 24-70mm F2.8 GM","FE","24-70mm","F2.8",false],["FE 24-105mm F4 G OSS","FE","24-105mm","F4",true],["FE 24-50mm F2.8 G","FE","24-50mm","F2.8",false],["FE 35mm F1.4 GM","FE","35mm","F1.4",false],["FE 50mm F1.2 GM","FE","50mm","F1.2",false],["FE 50mm F1.4 GM","FE","50mm","F1.4",false],["FE 85mm F1.4 GM II","FE","85mm","F1.4",false],["FE 85mm F1.8","FE","85mm","F1.8",false],["FE 70-200mm F2.8 GM II","FE","70-200mm","F2.8",true],["FE 70-200mm F4 Macro G OSS II","FE","70-200mm","F4",true],["FE 100-400mm GM OSS","FE","100-400mm","F4.5-5.6",true],["FE 200-600mm G OSS","FE","200-600mm","F5.6-6.3",true],["FE 300mm F2.8 GM OSS","FE","300mm","F2.8",true],["FE 400mm F2.8 GM OSS","FE","400mm","F2.8",true],["FE 600mm F4 GM OSS","FE","600mm","F4",true],["FE 90mm F2.8 Macro G OSS","FE","90mm","F2.8",true],["E 16-55mm F2.8 G","APS-C","16-55mm","F2.8",false],["E 70-350mm G OSS","APS-C","70-350mm","F4.5-6.3",true],["E 15mm F1.4 G","APS-C","15mm","F1.4",false]
];
let last=null, weatherMeta=null;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("sonyai_"+k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem("sonyai_"+k,JSON.stringify(v));
function fillSelect(id,items,selected){$(id).innerHTML=items.map(x=>`<option ${x[0]===selected?'selected':''} value="${x[0]}">${x[0]}${x[1]?` · ${x[1]}`:""}</option>`).join("")}
fillSelect("camera",cameras.map(x=>[x[0],x[1]+" / "+x[2]]),"Sony A7 IV");
fillSelect("lens",lenses.map(x=>[x[0],x[2]+" "+x[3]]),"FE 24-70mm F2.8 GM II");
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.tab).classList.add("active");});
const subjectOptions={
 "人像":[["人像","個人／半身人像"],["人像","全身人像"],["人像","情侶／雙人"],["人像","家庭／多人"],["人像","兒童／寵物合照"]],
 "風景":[["風景","山景／湖景"],["風景","海岸／海景"],["風景","森林／自然"],["風景","日出／日落"],["風景","花海／季節風景"],["水流與瀑布","溪流／瀑布慢門"]],
 "動物":[["寵物人像","寵物／狗貓"],["鳥類","鳥類靜態"],["鳥類","飛行中的鳥"],["野生動物","野生動物"],["運動","動物奔跑／跳躍"],["花卉微距","昆蟲／小型生物"]],
 "街拍":[["街拍","人文街拍"],["街拍","城市建築"],["街拍","街頭生活"],["夜景","城市夜景／街燈"]],
 "微距":[["花卉微距","花卉特寫"],["花卉微距","昆蟲微距"],["花卉微距","食物／商品細節"]],
 "夜景":[["夜景","城市夜景"],["人像","夜間人像"],["星空","星空／銀河"],["星空","月亮／天體"]],
 "旅行":[["風景","旅行風景"],["街拍","旅行人文"],["街拍","建築／地標"],["人像","旅遊人像"]],
 "運動":[["運動","跑步／單車"],["運動","球類運動"],["運動","舞台／表演"],["鳥類","飛行鳥類追拍"]]
};
function updateSubjectOptions(){
 const category=$("category").value, list=subjectOptions[category]||subjectOptions["風景"];
 $("subjectDetail").innerHTML=list.map((x,i)=>`<option value="${x[0]}" ${i===0?"selected":""}>${x[1]}</option>`).join("");
}
$("category").onchange=updateSubjectOptions;updateSubjectOptions();
function gearCheck(){const cam=$("camera").value, lens=$("lens").value, l=lenses.find(x=>x[0]===lens);let note="";if(l?.[1]==="APS-C" && !/A6|ZV-E10|FX30/.test(cam))note="這是 APS-C E 接環鏡頭；搭配全片幅機身通常會進入 APS-C 裁切模式，視機身設定而定。";else if(l?.[1]==="FE" && /A6|ZV-E10|FX30/.test(cam))note="FE 全片幅鏡頭可搭配 APS-C E 接環機身，視角會有約 1.5 倍等效裁切。";else note="接環類型相符。請仍以鏡頭型號及機身官方相容性資訊確認。";$("compatNote").textContent=note;}
$("camera").onchange=gearCheck;$("lens").onchange=gearCheck;gearCheck();
function choose(v){return v}
function buildStyleProfiles(style,subject,weather,light,wbPreference){
 const base=style==="高級黑白"?"BW":style==="韓系柔和"||style==="韓系清透"?"PT":style==="日系底片"?"IN":style==="美系電影感"||style==="鮮豔風景"?"VV":style==="高級時尚"?"FL":style==="復古暖調"?"IN":"NT";
 const sets=[
  {name:"自然版",desc:"保留現場色彩與細節，適合日常長期使用",look:"NT Neutral",contrast:-2,highlights:-3,shadows:2,fade:0,saturation:-1,sharpness:3,range:3,clarity:1,k:weather==="陰天"?6000:5600},
  {name:"風格版",desc:"強化所選風格特色，保留自然層次",look:base,contrast:style==="美系電影感"||style==="鮮豔風景"?2:-2,highlights:-2,shadows:(style==="韓系柔和"||style==="韓系清透")?3:1,fade:style==="日系底片"?3:1,saturation:style==="美系電影感"||style==="鮮豔風景"?2:-2,sharpness:2,range:2,clarity:0,k:style==="日系底片"?6200:style==="韓系柔和"?5700:style==="韓系清透"?5400:5600},
  {name:"創作版",desc:"加強氛圍與視覺個性，建議先試拍再微調",look:style==="高級黑白"?"BW":style==="日系底片"?"FL":(style==="韓系柔和"||style==="韓系清透")?"PT":style==="日系自然"||style==="日系清新"?"FL":style==="高級時尚"?"FL":style==="復古暖調"?"IN":"VV",contrast:(style==="韓系柔和"||style==="韓系清透")?-3:3,highlights:-3,shadows:(style==="韓系柔和"||style==="韓系清透")?3:-1,fade:style==="日系底片"?4:2,saturation:style==="高級黑白"?0:(style==="韓系柔和"||style==="韓系清透")?-3:3,sharpness:3,range:3,clarity:2,k:style==="日系底片"?6500:style==="美系電影感"||style==="鮮豔風景"?5300:5800}
 ];
 if(subject==="人像"||subject==="寵物人像"||subject==="花卉微距"){sets[0].clarity=0;sets[1].sharpness=2;sets[2].clarity=0;}
 if(subject==="風景"||subject==="街拍"){sets[0].sharpness=3;sets[1].clarity=2;}
 if(weather==="陰天"||weather==="雨天"||weather==="霧氣"){sets.forEach(x=>x.k+=200);}
 if(light==="強烈直射陽光")sets.forEach(x=>x.highlights=Math.min(x.highlights,-3));
 if(wbPreference==="warm")sets.forEach(x=>x.k+=400);
 if(wbPreference==="cool")sets.forEach(x=>x.k-=400);
 if(wbPreference==="auto")sets.forEach(x=>x.k="AWB");
 return sets;
}
function recommend(){
 const camera=$("camera").value,lens=$("lens").value,weather=$("weather").value,light=$("light").value,time=$("time").value,support=$("support").value,style=$("style").value,priority=$("priority").value,subject=$("subjectDetail").value,extra=$("extra").value,photoFormat=$("photoFormat").value,wbPreference=$("wbPreference").value;
 const lensData=lenses.find(x=>x[0]===lens), maxA=lensData?.[3]||"依鏡頭規格";
 let mode="A 光圈優先",ap="F8",shutter="相機自動；手持盡量 ≥1/125s",iso="AUTO 100–800",wb="約 5600–6000K",ev="+0.3 EV 起點",focus="AF-S，Flexible Spot",meter="Multi 多重測光",drive="單張拍攝",notes=[];
 if(["鳥類","野生動物","運動"].includes(subject)){mode="M + Auto ISO";ap=subject==="鳥類"||subject==="野生動物"?"鏡頭可用最大光圈至 F8":"F2.8–F5.6";shutter=subject==="運動"?"1/1000–1/2000s 起":"靜態 1/1000s；飛行鳥 1/2000–1/3200s";iso="AUTO 100–6400（依可接受雜訊調整）";focus="AF-C + Tracking；啟用適用的主體辨識";drive="連拍：依主體動態選 Hi／Mid";}
 if(subject==="人像"){mode="A 光圈優先";ap="F1.8–F2.8（單人）；F4–F5.6（多人）";shutter="手持盡量 ≥1/200s";iso="AUTO 100–3200";focus="AF-C / Eye AF；人眼優先";ev="+0.3 至 +0.7 EV，注意高光";}
 if(subject==="寵物人像"){mode="M + Auto ISO 或 S 快門優先";ap="F2.8–F4（單隻）；F4–F5.6（多隻）";shutter="靜態寵物 1/500s 起；活動時 1/1000s 起";iso="AUTO 100–6400";focus="AF-C + Tracking；啟用動物眼部辨識（機身支援時）";drive="單張或連拍 Mid；動作瞬間改用 Hi";notes.push("寵物眼部辨識與動物辨識依機身功能及設定而定；留意眼睛是否確實合焦。");}
 if(subject==="夜景"||subject==="星空"){mode=support==="三腳架"?"M 手動":"A 光圈優先";ap=subject==="星空"?"鏡頭最大光圈至 F2.8":"F2.8–F5.6";shutter=subject==="星空"?"依焦距與星點容許拖影設定，先試 5–10s":"三腳架 1–10s 起，手持需提高快門";iso=subject==="星空"?"1600–6400 起，依天空測試":"三腳架 ISO 100–400；手持 Auto ISO";focus="MF 手動對焦；放大檢查星點／遠景";meter="Multi，並檢查高光";}
 if(subject==="花卉微距"){mode="A 光圈優先";ap="F4–F8（視景深）";shutter="手持 ≥1/250s；三腳架可更慢";iso="AUTO 100–1600";focus="AF-S 單點或 MF 放大對焦";}
 if(subject==="水流與瀑布"){mode=support==="三腳架"?"M 手動":"S 快門優先";ap="F8–F11";shutter=priority==="創意慢速快門"?"0.5–2s 起，需三腳架及 ND 濾鏡":"1/250–1/1000s 凝結水花";iso="ISO 100";focus="AF-S 單點；先對焦再鎖定";}
 if(subject==="風景"){ap=priority==="景深優先"?"F8–F11":"F5.6–F8";focus="AF-S / Flexible Spot；對焦在主要景物或適當前景";if(support==="三腳架"){shutter="依測光自動／手動；可使用較慢快門";iso="ISO 100";} }
 if(weather==="陰天"||weather==="雨天"||weather==="霧氣"){if(!["鳥類","野生動物","運動","夜景","星空"].includes(subject))iso=support==="三腳架"?"ISO 100":"AUTO 100–1600";wb=style.includes("日系")?"約 5800–6500K":"Auto 起，再依色調微調";notes.push("陰雨或霧天光線較弱，注意快門不要過慢；雨天注意器材防護。");}
 if(light==="強烈直射陽光"){ev="-0.3 至 -1.0 EV，保護高光";wb="日光預設或約 5200–5600K";notes.push("強光下先檢查天空與白色物體高光；必要時使用遮光罩。");}
 if(light==="逆光"){meter="點測光或 Multi 並檢查高光";ev="主體優先 +0.3 至 +1.0 EV；保留天空則 0 至 -1 EV";notes.push("逆光先決定要保留天空，或讓主體明亮；兩者曝光可能無法同時兼顧。");}
 if(["黃金時刻","日落","清晨","日出前"].includes(time)){wb=style.includes("日系")?"約 6000–7000K":"Auto 或依現場微調";notes.push("黃金時刻光線變化快，建議連續檢查曝光與白平衡，避免錯過最佳光線。");}
 if(time==="中午"||time==="上午"||time==="下午"){if(light==="強烈直射陽光")notes.push("正午或晴朗時段光線較硬，可尋找陰影、反光板或柔和光線改善人物與主體明暗。");}
 if(time==="藍調時刻"){shutter=support==="三腳架"?"可使用較慢快門並以低 ISO 起拍":"手持提高 ISO，確保快門足以避免手震";notes.push("藍調時刻亮度下降很快，建議先構圖、測光並快速完成拍攝。");}
 if(time==="深夜／星空"&&subject!=="星空"){notes.push("深夜環境請特別注意對焦、快門與高 ISO 雜訊；若主體移動，優先確保快門速度。");}
 if(time==="夜間"&&subject!=="星空"&&subject!=="夜景"){iso="AUTO 800–6400";shutter="依主體動態，手持盡量 ≥1/125s";}
 if(support==="手持"&&["風景","花卉微距"].includes(subject))notes.push("手持時留意快門；鏡頭 OSS／機身防手震可降低相機震動，但不能凍結主體移動。");
 if(priority==="畫質優先"&&!["鳥類","野生動物","運動"].includes(subject))notes.push("優先維持低 ISO；若快門不足，先確認主體靜止，再考慮支撐相機或開大光圈。");
 if(["寵物人像","鳥類","野生動物","運動"].includes(subject))notes.push("拍攝移動主體時，快門速度優先於低 ISO；寧可適度提高 ISO，也要避免主體動態模糊。");
 if(light==="室內黃光"||light==="混合光源")notes.push("室內混合光源容易造成膚色或毛色偏色；可先用 AWB 拍攝測試，必要時改用 Kelvin 微調。");
 let look=(style==="日系自然"||style==="日系清新")?"FL 起點：Contrast -1、Highlights -2、Saturation -1；以 RAW 保留後製空間":style==="日系底片"?"FL／IN 起點：降低對比與飽和，適度暖白平衡":style==="韓系柔和"||style==="韓系清透"?"PT／IN 類柔和方向：降低對比，適度提高曝光":style==="美系電影感"?"FL／VV 作起點，依場景調整對比與色彩":style==="高級黑白"?"BW 黑白風格；RAW 仍建議保留彩色原檔":style==="鮮豔風景"?"VV 起點；避免天空與花葉色彩過飽和":"ST／NT 類自然方向，減少過度調色";
 if(wbPreference==="auto") wb="AWB（自然模式起點；依現場校正）";
 if(wbPreference==="warm") wb="建議 Kelvin +300～500K，先試拍確認";
 if(wbPreference==="cool") wb="建議 Kelvin -300～500K，先試拍確認";
 const format=photoFormat==="RAW"?"RAW（Creative Look 僅作預覽／參考，後製可重新調色）":photoFormat==="JPEG"?"JPEG（機內 Creative Look 會直接影響成像）":"RAW + JPEG（RAW 保留後製彈性，JPEG 套用機內風格）";
 const styleProfiles=buildStyleProfiles(style,subject,weather,light,wbPreference);
 const category=$("category").value, subjectDetail=$("subjectDetail").selectedOptions[0]?.textContent||subject;
 const data={camera,lens,weather,light,time,support,category,subjectDetail,subject,style,priority,mode,ap,shutter,iso,wb,ev,focus,meter,drive,look,format,photoFormat,wbPreference,styleProfiles,notes,extra,created:new Date().toISOString()};
 last=data;renderResult(data);$("journalContext").textContent=`目前設定：${camera}／${lens}／${subjectDetail}／${time}／${weather}`;
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderResult(d){$("result").hidden=false;$("result").innerHTML=`<div class="result-head"><div><span class="eyebrow">YOUR CAMERA PRESET</span><h2>你的拍攝設定</h2><p>${esc(d.camera)} · ${esc(d.lens)} · ${esc(d.subjectDetail||d.subject)} · ${esc(d.time)}</p></div><span class="pill">AI 建議</span></div><div class="result-grid">${[["拍攝模式",d.mode],["光圈",d.ap],["快門",d.shutter],["ISO",d.iso],["白平衡",d.wb],["曝光補償",d.ev],["對焦",d.focus],["測光",d.meter],["Drive Mode",d.drive],["檔案格式",d.format]].map(x=>`<div class="setting"><small>${x[0]}</small><b>${esc(x[1])}</b></div>`).join("")}</div><div class="look"><small>CREATIVE LOOK 建議</small><b>${esc(d.look)}</b></div><div class="profile-section"><div class="profile-title"><span class="eyebrow">CREATIVE LOOK PROFILES</span><h3>Creative Look 風格建議</h3><p>以下僅供風格參考，請依你的相機選單自行設定；不同機身支援項目可能不同。</p></div><div class="profile-grid">${d.styleProfiles.map((p,i)=>`<article class="profile-card"><div class="profile-top"><b>${esc(p.name)}</b><span>${esc(p.look)}</span></div><small>${esc(p.desc)}</small><div class="profile-values">${[["對比",p.contrast],["高光",p.highlights],["陰影",p.shadows],["褪色",p.fade],["飽和度",p.saturation],["銳利度",p.sharpness],["銳利度範圍",p.range],["清晰度",p.clarity],["白平衡",typeof p.k==="number"?p.k+"K":p.k]].map(v=>`<div><small>${v[0]}</small><b>${v[1]}</b></div>`).join("")}</div><button class="btn outline profile-save" data-profile="${i}">☆ 收藏此風格</button></article>`).join("")}</div><p class="profile-foot">Creative Look 僅提供推薦方向與參數參考，APP 不會直接控制相機。RAW 可保留後製彈性；JPEG 會直接套用機內成像風格。白平衡 Kelvin 是起始建議，請依現場光源校正。</p></div><div class="notes"><b>現場調整提醒</b><ul>${d.notes.map(x=>`<li>${esc(x)}</li>`).join("")||"<li>先試拍一張，檢查直方圖、高光警示與放大對焦結果。</li>"}<li>若快門低於建議值，依主體動態提高 ISO 或開大光圈。</li><li>白平衡 Kelvin 值為創作起點；RAW 可在後製調整。</li></ul></div><div class="actions"><button class="btn primary" id="favoriteCurrent">☆ 收藏這組設定</button><button class="btn outline" id="copyCurrent">複製設定文字</button></div>`;$("favoriteCurrent").onclick=()=>addFavorite(d);$("copyCurrent").onclick=()=>navigator.clipboard?.writeText(summary(d)).then(()=>alert("已複製設定"));document.querySelectorAll("[data-profile]").forEach(b=>b.onclick=()=>{const p=d.styleProfiles[Number(b.dataset.profile)];addFavorite({...d,profileName:p.name,selectedProfile:p});}); }
function summary(d){return `Sony AI 攝影設定\n${d.camera} / ${d.lens}\n${d.weather}、${d.light}、${d.time}、${d.subjectDetail||d.subject}、${d.style}\n模式：${d.mode}\n光圈：${d.ap}\n快門：${d.shutter}\nISO：${d.iso}\n白平衡：${d.wb}\n曝光補償：${d.ev}\n對焦：${d.focus}\n測光：${d.meter}\nDrive：${d.drive}\nCreative Look：${d.look}\n格式：${d.format}`;}
$("generateBtn").onclick=recommend;
function addFavorite(d){let a=load("favorites",[]);a.unshift(d);save("favorites",a);renderFavorites();alert("已收藏這組設定");}
function renderFavorites(){let a=load("favorites",[]);$("favorites").innerHTML=a.length?a.map((d,i)=>`<article class="saved-card"><div><b>${esc(d.profileName?d.profileName+" · ":"")}${esc(d.subjectDetail||d.subject)} · ${esc(d.style)}</b><small>${esc(d.camera)}／${esc(d.lens)} · ${new Date(d.created).toLocaleString()}</small><p>${esc(d.mode)}｜${esc(d.ap)}｜${esc(d.iso)}</p></div><button class="mini danger" data-del="${i}">刪除</button></article>`).join(""):"尚未收藏設定。";$("favorites").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{let a=load("favorites",[]);a.splice(+b.dataset.del,1);save("favorites",a);renderFavorites();});}
function renderJournal(){let a=load("journal",[]);$("journalList").innerHTML=a.length?a.map((d,i)=>`<article class="saved-card"><div><b>${esc(d.subjectDetail||d.subject)} · ${esc(d.camera)}</b><small>${new Date(d.created).toLocaleString()}</small><p>${esc(d.note||"沒有備註")}</p><small>${esc(d.mode)}｜${esc(d.ap)}｜${esc(d.iso)}</small></div><button class="mini danger" data-jdel="${i}">刪除</button></article>`).join(""):"尚無攝影紀錄。";$("journalList").querySelectorAll("[data-jdel]").forEach(b=>b.onclick=()=>{let a=load("journal",[]);a.splice(+b.dataset.jdel,1);save("journal",a);renderJournal();});}
$("saveJournal").onclick=()=>{if(!last){alert("請先產生一組攝影設定。");return;}let a=load("journal",[]);a.unshift({...last,note:$("journalNote").value});save("journal",a);$("journalNote").value="";renderJournal();alert("攝影紀錄已儲存");};
function renderCustomGear(){let a=load("gear",[]);$("customGearList").innerHTML=a.length?a.map((x,i)=>`<article class="saved-card"><div><b>${esc(x.name)}</b><small>${x.type==="camera"?"相機機身":"鏡頭"} · 自訂資料</small></div><button class="mini danger" data-gdel="${i}">刪除</button></article>`).join(""):"尚無自訂器材。";$("customGearList").querySelectorAll("[data-gdel]").forEach(b=>b.onclick=()=>{let a=load("gear",[]);a.splice(+b.dataset.gdel,1);save("gear",a);renderCustomGear();});}
$("addGear").onclick=()=>{let name=$("customGear").value.trim();if(!name)return alert("請輸入器材名稱");let a=load("gear",[]);a.push({name,type:$("customType").value});save("gear",a);$("customGear").value="";renderCustomGear();};
$("weatherBtn").onclick=async()=>{let btn=$("weatherBtn");btn.disabled=true;btn.textContent="取得中…";$("weatherStatus").textContent="正在請求定位與天氣資料…";try{if(!navigator.geolocation)throw Error("此瀏覽器不支援定位");const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{enableHighAccuracy:false,timeout:12000}));const {latitude,longitude}=pos.coords;const url=`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m&timezone=auto`;const r=await fetch(url);if(!r.ok)throw Error("天氣服務暫時無法連線");const j=await r.json(),c=j.current;const code=c.weather_code;let w=code===0||code===1?"晴天":code===2||code===3?"多雲":code===45||code===48?"霧氣":code>=51?"雨天":"陰天";$("weather").value=w;let l=c.cloud_cover>75?"柔和自然光":c.is_day?"強烈直射陽光":"低光源";$("light").value=l;weatherMeta=c;$("weatherStatus").textContent=`已取得所在地天氣：${w}｜${c.temperature_2m}°C｜雲量 ${c.cloud_cover}%｜風速 ${c.wind_speed_10m} km/h。請依現場實際光線再確認。`;}catch(e){$("weatherStatus").textContent=`無法自動取得天氣：${e.message}。你仍可手動選擇天氣與光線。`; }finally{btn.disabled=false;btn.textContent="⌖ 自動取得天氣";}};
if("serviceWorker" in navigator && location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false;});$("installBtn").onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;}else alert("Android Chrome 可使用「安裝應用程式」；iPhone Safari 請使用「分享」→「加入主畫面」。");};
renderFavorites();renderJournal();renderCustomGear();
