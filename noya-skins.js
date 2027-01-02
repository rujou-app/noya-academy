/* ===== ثلاثة أشكال للمنصة: اختيار عند الدخول + حفظ الاختيار ===== */
(function () {
  var KEY = "noya.skin";
  var CSS = `
  html[data-skin="cream"]{--paper:#FAF6EE;--paper-2:#FFFCF6;--card:#FFFFFF;--line:#E9E1D3;--line-2:#DCD2C0;--text:#1C2233;--ink:#161D2E;--ink-2:#3A3145;--muted:#6C7385;--purple:#4E2D7F;--purple-2:#3A1F63;--orange:#FF6933;--orange-2:#FF8A5C}
  html[data-skin="sand"]{--paper:#FFFFFF;--paper-2:#FBF7F1;--card:#FBF7F1;--line:#E6DECD;--line-2:#D8CEBB;--text:#28352F;--ink:#20302C;--ink-2:#3C4A44;--muted:#6B7A74;--purple:#2F5D50;--purple-2:#254A40;--orange:#B4843C;--orange-2:#C99A50}
  html[data-skin="navy"]{--paper:#0E1626;--paper-2:#132038;--card:#16213A;--line:#25314C;--line-2:#2E3B58;--text:#DCE2EE;--ink:#F4EFE4;--ink-2:#E7E0CE;--muted:#9AA6BD;--purple:#E9C57E;--purple-2:#F0D49B;--orange:#FF6933;--orange-2:#FF8A5C}
  html[data-skin] body{background:var(--paper)!important;color:var(--text)}
  html[data-skin] .hero{background:linear-gradient(180deg,var(--paper-2) 0%,var(--paper) 100%)!important}
  html[data-skin] .card,html[data-skin] .post,html[data-skin] .lrow,html[data-skin] .empty,
  html[data-skin] .lock,html[data-skin] .tcard,html[data-skin] .badge,html[data-skin] .brow,
  html[data-skin] .fbody,html[data-skin] .hc-body,html[data-skin] .hcard{background:var(--card);border-color:var(--line)}
  html[data-skin] .chip{background:var(--card);border-color:var(--line);color:var(--ink)}
  html[data-skin] .lead{color:var(--ink-2)}
  html[data-skin="navy"] .top{background:rgba(14,22,38,.94);border-bottom-color:var(--line)}
  html[data-skin="navy"] .top nav a{color:#DCE2EE}
  html[data-skin="navy"] .me{background:#1D2A45;border-color:var(--line);color:#E7E0CE}
  html[data-skin="navy"] .btn.ghost{background:#16213A;border-color:var(--line-2);color:var(--purple)}
  html[data-skin="navy"] footer{background:#0B1220;color:#C9D2E3}
  html[data-skin="navy"] .xpbar{background:#1D2A45}
  html[data-skin="sand"] footer{background:#2F5D50}
  html[data-skin="sand"] .top{background:rgba(255,255,255,.94)}
  #skinPick{position:fixed;inset:0;z-index:99999;background:#FAF6EE;overflow:auto;direction:rtl;
    font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;color:#1B2333}
  #skinPick .in{max-width:940px;margin:0 auto;padding:40px 22px 56px}
  #skinPick .brandline{display:flex;align-items:center;gap:10px;font-family:"Reem Kufi",system-ui;font-size:20px;color:#3A1F63}
  #skinPick .brandline i{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#4E2D7F,#7C5CD6);color:#fff;display:grid;place-items:center;font-style:normal;font-size:19px}
  #skinPick h2{font-family:"Reem Kufi",system-ui;font-weight:500;font-size:clamp(24px,3.4vw,34px);margin:24px 0 8px;color:#241B33}
  #skinPick p.lead{color:#6E6780;font-size:15.5px;margin:0 0 24px;max-width:56ch;line-height:1.8}
  #skinPick .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
  #skinPick .opt{background:#fff;border:1.5px solid #E9E1D3;border-radius:20px;padding:20px;cursor:pointer;text-align:right;font:inherit;transition:transform .16s,box-shadow .2s,border-color .2s}
  #skinPick .opt:hover{transform:translateY(-3px);border-color:#FF6933;box-shadow:0 22px 40px -30px rgba(58,31,99,.6)}
  #skinPick .opt{display:block!important;width:100%;box-sizing:border-box;text-align:right!important}
  #skinPick .sw{display:flex!important;gap:6px;margin-bottom:14px;flex-wrap:wrap}
  #skinPick .sw span{display:block;width:34px;height:34px;border-radius:10px;border:1px solid rgba(0,0,0,.08);flex:0 0 auto}
  #skinPick .opt b{display:block!important;width:auto!important;float:none!important;font-family:"Reem Kufi",system-ui;font-size:18px;color:#241B33;margin:0 0 6px;line-height:1.4;text-align:right}
  #skinPick .opt i{display:block!important;float:none!important;font-style:normal;font-size:13.5px;color:#6E6780;line-height:1.75;width:auto!important;text-align:right}
  #skinPick .foot{margin-top:24px;font-size:12.5px;color:#6E6780}
  #skinBtn{position:fixed;inset-inline-start:16px;inset-block-end:16px;z-index:9000;border-radius:999px;padding:10px 18px;
    font-family:"IBM Plex Sans Arabic",system-ui;font-size:13px;font-weight:600;cursor:pointer;background:#fff;
    color:#4E2D7F;border:1.5px solid #DCD2EC;box-shadow:0 10px 24px -18px rgba(0,0,0,.6)}
  @media(max-width:640px){#skinPick .in{padding:26px 16px 40px}}
  `;
  var SKINS = [
    { id: "cream", name: "كريمي هادئ", desc: "ورق كريمي وبنفسجي نويا — دافي وقريب.", dots: ["#FAF6EE", "#4E2D7F", "#FF6933"] },
    { id: "navy", name: "كحلي فاخر", desc: "خلفية كحلي وذهبي — إحساس أكاديمية بريميوم.", dots: ["#0E1626", "#E9C57E", "#FF6933"] },
    { id: "sand", name: "أبيض ورملي", desc: "أبيض نضيف وأخضر مطفي — هادي ورسمي.", dots: ["#FFFFFF", "#2F5D50", "#B4843C"] }
  ];
  function style() { if (!document.getElementById("skinCSS")) { var s = document.createElement("style"); s.id = "skinCSS"; s.textContent = CSS; document.head.appendChild(s); } }
  function apply(id) { document.documentElement.setAttribute("data-skin", id); if (document.body) document.body.setAttribute("data-skin", id); }
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  window.NA = window.NA || {};
  NA.setSkin = function (id) {
    apply(id); try { localStorage.setItem(KEY, id); } catch (e) {}
    var b = document.getElementById("skinPick"); if (b) b.remove();
    document.documentElement.style.overflow = ""; chip();
  };
  function overlay() {
    style();
    if (document.getElementById("skinPick")) return;
    var d = document.createElement("div"); d.id = "skinPick";
    d.innerHTML = '<div class="in"><div class="brandline"><i>ن</i> نويا أكاديمي</div>' +
      '<h2>اختار شكل المنصة اللي يريحك</h2>' +
      '<p class="lead">تلات أشكال، نفس المحتوى ونفس الكورسات. اختار اللي يعجبك، وهنفتكر اختيارك في كل مرة تدخل فيها.</p><div class="opts">' +
      SKINS.map(function (s) {
        return '<button class="opt" onclick="NA.setSkin(\'' + s.id + '\')"><span class="sw">' +
          s.dots.map(function (c) { return '<span style="background:' + c + '"></span>'; }).join("") +
          '</span><b>' + s.name + '</b><i>' + s.desc + '</i></button>';
      }).join("") + '</div><div class="foot">تقدر تغيّر الشكل في أي وقت من زر «الشكل» في أسفل الشاشة.</div></div>';
    document.body.appendChild(d);
    document.documentElement.style.overflow = "hidden";
  }
  NA.openSkinPicker = overlay;
  function chip() {
    style();
    if (document.getElementById("skinBtn")) return;
    var b = document.createElement("button"); b.id = "skinBtn"; b.type = "button"; b.textContent = "الشكل";
    b.onclick = overlay; document.body.appendChild(b);
  }
  function boot() {
    style();
    var s = saved();
    if (s && SKINS.some(function (x) { return x.id === s; })) { apply(s); chip(); }
    else { apply("navy"); overlay(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ===== طبقة الحركة والإحساس البريميوم ===== */
(function () {
  var CSS = `
  @keyframes nxIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
  @keyframes nxPop{0%{opacity:0;transform:scale(.6) rotate(-8deg)}70%{transform:scale(1.06) rotate(2deg)}100%{opacity:1;transform:none}}
  @keyframes nxSheen{0%{background-position:0% 50%}100%{background-position:200% 50%}}
  @keyframes nxGlow{0%,100%{box-shadow:0 18px 40px -30px rgba(78,45,127,.7)}50%{box-shadow:0 26px 60px -30px rgba(255,105,51,.55)}}
  @keyframes nxFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  #skinPick .brandline{animation:nxPop .6s cubic-bezier(.2,.9,.3,1.3) both}
  #skinPick h2{animation:nxIn .5s .12s both}
  #skinPick p.lead{animation:nxIn .5s .2s both}
  #skinPick .opt{animation:nxIn .5s both;will-change:transform}
  #skinPick .opt:nth-child(1){animation-delay:.28s}
  #skinPick .opt:nth-child(2){animation-delay:.38s}
  #skinPick .opt:nth-child(3){animation-delay:.48s}
  #skinPick .opt:active{transform:scale(.985)}
  #skinPick .opt .sw span{transition:transform .25s ease}
  #skinPick .opt:hover .sw span:nth-child(2){transform:translateY(-3px)}
  #skinPick .foot{animation:nxIn .5s .6s both}
  body.nx-ready main,body.nx-ready #root{animation:nxIn .42s cubic-bezier(.2,.8,.3,1) both}
  body.nx-route main,body.nx-route #root{animation:nxIn .32s cubic-bezier(.2,.8,.3,1) both}
  .ccard,.lrow,.lvl,.tcard,.post,.card{transition:transform .22s cubic-bezier(.2,.8,.3,1),box-shadow .22s ease,border-color .22s ease}
  .ccard:hover,.lrow:hover,.lvl:hover,.tcard:hover{transform:translateY(-3px);box-shadow:0 26px 44px -34px rgba(58,31,99,.65)}
  .btn{transition:transform .16s ease,box-shadow .22s ease,background .2s ease}
  .btn:active{transform:scale(.97)}
  .btn.gold{background-size:200% 100%;animation:nxSheen 6s linear infinite}
  .hud .chip,.stat,.badge{transition:transform .2s ease}
  .hud .chip:hover{transform:translateY(-2px)}
  .lvlcard{animation:nxGlow 5s ease-in-out infinite}
  .torb{transition:transform .25s ease}
  .tnode:hover .torb{transform:scale(1.08)}
  .nx-share{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:18px 0;padding:16px 18px;
    border:1px solid var(--line,#E9E1D3);border-radius:18px;background:var(--card,#fff)}
  .nx-share b{font-family:"Reem Kufi",system-ui;color:var(--purple,#4E2D7F)}
  .nx-share input{flex:1;min-width:220px;border:1px solid var(--line,#E9E1D3);border-radius:12px;padding:10px 12px;
    font-family:inherit;font-size:12.5px;direction:ltr;color:var(--muted,#6C7385);background:transparent}
  .nx-toast{position:fixed;inset-inline:0;inset-block-end:84px;margin:auto;width:max-content;z-index:9500;
    background:#241B33;color:#fff;border-radius:999px;padding:10px 20px;font-size:13px;animation:nxIn .25s both}
  @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  `;
  function style(){ if(document.getElementById("nxMotion")) return; var s=document.createElement("style"); s.id="nxMotion"; s.textContent=CSS; document.head.appendChild(s); }

  function toast(msg){
    var t=document.createElement("div"); t.className="nx-toast"; t.textContent=msg; document.body.appendChild(t);
    setTimeout(function(){ t.remove(); }, 1800);
  }

  /* انتقال ناعم بين الصفحات */
  var lastHash = location.hash;
  window.addEventListener("hashchange", function(){
    if (location.hash === lastHash) return;
    lastHash = location.hash;
    document.body.classList.remove("nx-route");
    void document.body.offsetWidth;
    document.body.classList.add("nx-route");
    setTimeout(function(){ document.body.classList.remove("nx-route"); }, 420);
  });

  /* زر مشاركة الشهادة على صفحة الشهادة */
  function certShare(){
    var m = location.hash.match(/^#\/cert\/(.+)$/); if (!m) return;
    if (document.querySelector(".nx-share")) return;
    if (document.body.innerText.indexOf("الشهادة لسه مقفولة") !== -1) return;
    var box = document.querySelector("#root main .wrap, #root .wrap"); if (!box) return;
    var link = location.origin + location.pathname + "#/verify?c=" + encodeURIComponent(m[1]);
    var d = document.createElement("div"); d.className = "nx-share";
    d.innerHTML = '<b>شارك شهادتك</b><input readonly value="' + link.replace(/"/g,'&quot;') + '">' +
      '<button class="btn ghost sm" type="button">انسخ الرابط</button>';
    d.querySelector("button").onclick = function(){
      var inp = d.querySelector("input");
      try { inp.select(); document.execCommand("copy"); toast("اتنسخ، ابعتيه لأي حد"); }
      catch(e){ toast("اختار الرابط وانسخه"); }
    };
    box.appendChild(d);
  }

  function boot(){
    style();
    document.body.classList.add("nx-ready");
    setTimeout(function(){ document.body.classList.remove("nx-ready"); }, 600);
    setTimeout(certShare, 900);
    setInterval(certShare, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ===== مساعد نويا: خانة عايمة + ردود من بيانات الموقع الحقيقية ===== */
(function () {
  var WORKER_URL = ""; /* لما يجهز Worker على Cloudflare نحط رابطه هنا، وبعدها الردود بتيجي من الذكاء الاصطناعي */
  var PHONE = "01152080027";
  var CSS = `
  #nxBotBtn{position:fixed;inset-inline-end:18px;inset-block-end:18px;z-index:9200;width:58px;height:58px;border-radius:50%;
    border:0;cursor:pointer;display:grid;place-items:center;font-family:"Reem Kufi",system-ui;font-size:22px;
    background:linear-gradient(140deg,var(--orange,#FF6933),var(--orange-2,#FF8A5C));color:#fff;
    box-shadow:0 16px 34px -16px rgba(255,105,51,.85);transition:transform .2s ease}
  #nxBotBtn:hover{transform:translateY(-3px) scale(1.04)}
  #nxBotBtn.on{background:var(--card,#fff);color:var(--purple,#4E2D7F);border:1.5px solid var(--line-2,#2E3B58)}
  #nxBot{position:fixed;inset-inline-end:18px;inset-block-end:86px;z-index:9201;width:min(372px,calc(100vw - 36px));
    height:min(560px,calc(100vh - 140px));display:none;flex-direction:column;overflow:hidden;
    background:var(--card,#fff);color:var(--text,#1C2233);border:1px solid var(--line,#E9E1D3);border-radius:22px;
    box-shadow:0 34px 70px -40px rgba(10,20,40,.75);font-family:"IBM Plex Sans Arabic",system-ui;direction:rtl}
  #nxBot.on{display:flex;animation:nxIn .28s cubic-bezier(.2,.8,.3,1) both}
  #nxBot .hd{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line,#E9E1D3)}
  #nxBot .hd i{width:34px;height:34px;border-radius:12px;background:linear-gradient(140deg,var(--purple,#4E2D7F),var(--orange,#FF6933));
    color:#fff;display:grid;place-items:center;font-style:normal;font-family:"Reem Kufi",system-ui;font-size:17px}
  #nxBot .hd b{font-family:"Reem Kufi",system-ui;font-size:15px;color:var(--purple,#4E2D7F);display:block;line-height:1.3}
  #nxBot .hd span{font-size:11.5px;color:var(--muted,#6C7385)}
  #nxBot .hd button{margin-inline-start:auto;border:0;background:transparent;color:var(--muted,#6C7385);font-size:18px;cursor:pointer}
  #nxBot .msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
  #nxBot .m{max-width:86%;padding:10px 13px;border-radius:16px;font-size:13.5px;line-height:1.85;animation:nxIn .22s both}
  #nxBot .m.bot{background:var(--paper-2,#F5F1E8);border:1px solid var(--line,#E9E1D3);border-start-start-radius:6px;align-self:flex-start}
  #nxBot .m.me{background:linear-gradient(140deg,var(--orange,#FF6933),var(--orange-2,#FF8A5C));color:#fff;border-end-end-radius:6px;align-self:flex-end}
  #nxBot .m a{color:var(--purple,#4E2D7F);text-decoration:underline;font-weight:600}
  #nxBot .quick{display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 10px}
  #nxBot .quick button{border:1px solid var(--line,#E9E1D3);background:transparent;color:var(--text,#1C2233);
    border-radius:999px;padding:6px 11px;font:inherit;font-size:11.5px;cursor:pointer}
  #nxBot .quick button:hover{border-color:var(--orange,#FF6933);color:var(--orange,#FF6933)}
  #nxBot form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line,#E9E1D3)}
  #nxBot input{flex:1;border:1px solid var(--line,#E9E1D3);background:transparent;color:var(--text,#1C2233);
    border-radius:999px;padding:11px 15px;font:inherit;font-size:13px}
  #nxBot input:focus{outline:none;border-color:var(--orange,#FF6933)}
  #nxBot .mic{border:1px solid var(--line,#E9E1D3);background:transparent;color:var(--text,#1C2233);border-radius:50%;width:42px;height:42px;cursor:pointer;display:grid;place-items:center;flex:0 0 auto}
  #nxBot .mic.rec{border-color:var(--orange,#FF6933);color:var(--orange,#FF6933)}
  #nxBot .mic svg{width:18px;height:18px}
  #nxBot .send{border:0;border-radius:50%;width:42px;height:42px;cursor:pointer;color:#fff;
    background:linear-gradient(140deg,var(--orange,#FF6933),var(--orange-2,#FF8A5C));font-size:16px}
  #nxBot .lead{display:grid;gap:8px;padding:12px;border-top:1px solid var(--line,#E9E1D3)}
  #nxBot .lead input{border-radius:12px}
  #nxBot .lead button{border:0;border-radius:12px;padding:11px;font:inherit;font-weight:600;cursor:pointer;
    background:linear-gradient(140deg,var(--orange,#FF6933),var(--orange-2,#FF8A5C));color:#fff}
  @media(max-width:520px){#nxBot{inset-inline:10px;width:auto;inset-block-end:80px;height:min(74vh,600px)}}
  `;
  function style(){ if(document.getElementById("nxBotCSS")) return; var s=document.createElement("style"); s.id="nxBotCSS"; s.textContent=CSS; document.head.appendChild(s); }

  function courses(){
    var st = (window.NA && NA.state && NA.state.courses) || [];
    return st.filter(function(c){ return c.status !== "draft"; });
  }
  function price(c){ return c.price ? NA.ar(c.price) + " جنيه" : "مجانًا"; }
  function courseList(){ return courses().map(function(c){ return c.title + " — " + price(c) + " · " + NA.ar(NA.lessonCount(c)) + " درس"; }).join(" · "); }

  function findCourse(q){
    var list = courses(), best = null, score = 0;
    list.forEach(function(c){
      var t = (c.title || "") + " " + (c.subject || "") + " " + (c.tagline || "");
      var n = 0;
      q.split(/\s+/).forEach(function(w){ if (w.length > 2 && t.indexOf(w) !== -1) n++; });
      if (n > score) { score = n; best = c; }
    });
    return score > 0 ? best : null;
  }

  var CATS_STATIC=[{"id":"rasm","name":"رسم","field":"رسم","desc":"رسم بالرصاص والألوان — من أول خط لحد البورتريه","free":["كورس رسم من الصفر للاحتراف — ورشة رسم art","كورس الرسم للمبتدئين - قواعد الرسم الأكاديمية — Eslam Attia - إسلام عطية"]},{"id":"design","name":"ديزاين","field":"تصميم","desc":"تصميم جرافيك وواجهات وهوية بصرية","free":[]},{"id":"marketing","name":"تسويق","field":"تسويق","desc":"تسويق رقمي وسوشيال ميديا وإعلانات","free":[]},{"id":"accounting","name":"محاسبة","field":"محاسبة","desc":"محاسبة مالية من الصفر لحد المسك الدفتري","free":["101 مبادئ المحاسبة — المقررات المفتوحة - Open Courses","كورس المحاسب المالي المحترف المجاني - PFA — AccFlex ERP - اكفليكس"]},{"id":"excel","name":"إكسل","field":"إكسل","desc":"إكسل من الجداول الأولى لحد الدوال والتقارير","free":["احترف أكسل - الكورس الكامل — Mohamed Al Assaal - اتعلم مع العسال","دورة اكسل الشاملة (مبتدئ - متوسط - متقدم) — تكنو U"]},{"id":"ai","name":"ذكاء اصطناعي","field":"ذكاء اصطناعي","desc":"أساسيات الذكاء الاصطناعي وتعلم الآلة وأدواته","free":["دورة الذكاء الاصطناعي من الصفر — تكنو U","مقدمة في الذكاء الاصطناعي (بالعربي) — Amr S. Ghoneim"]},{"id":"handmade","name":"هاند ميد","field":"هاند ميد","desc":"كروشيه وتطريز وأشغال يدوية","free":["سلسلة تعليم الكروشيه من صفر للمبتدئين — Dalia Sadek","تعلم التطريز من البداية للاحتراف — Samar Kamal"]},{"id":"montage","name":"مونتاج","field":"مونتاج","desc":"مونتاج فيديو على الكمبيوتر والموبايل","free":["تعلم مونتاج الفيديو من الصفر - Premiere Pro — mostafa makram TV","كورس مونتاج من الهاتف على CapCut — MR_GRD | MOHAMED ALI"]},{"id":"cooking","name":"طبخ","field":"طبخ","desc":"أساسيات المطبخ ووصفات خطوة بخطوة","free":["دورة أساسيات الطبخ — Goody | قودي","سلسلة تعليم الطبخ للمبتدئين — يوميات بيتي - Asmaa Mohamed"]},{"id":"makeup","name":"ميكب","field":"ميكب","desc":"ميكب من الأساسيات للتطبيقات الكاملة","free":["سلسلة سونا لتعلم المكياج من A-Z — Makeupbysouna"]},{"id":"sewing","name":"خياطة","field":"خياطة","desc":"خياطة وتفصيل وباترون","free":["الكورس الكامل المجاني لتعليم الخياطة والباترون — حسام عماره - تعليم الخياطة"]},{"id":"code","name":"برمجة","field":"برمجة","desc":"كود من الصفر — ويب وجافاسكريبت","free":[]},{"id":"languages","name":"لغات","field":"لغات","desc":"إنجليزي من أول كلمة","free":[]},{"id":"office","name":"أوفيس","field":"أوفيس","desc":"أكسل ووورد وبوربوينت للشغل والدراسة","free":[]},{"id":"photo","name":"تصوير","field":"تصوير","desc":"كاميرا وإضاءة وتكوين","free":[]},{"id":"trading","name":"تداول","field":"تداول","desc":"فوركس وأساسيات السوق","free":[]},{"id":"skills","name":"مهارات","field":"مهارات","desc":"وقت وتنظيم وأساسيات الشغل","free":[]}];function cats(){var base=(window.CATS&&window.CATS.length?window.CATS:CATS_STATIC).slice();var seen={};base.forEach(function(c){seen[c.name]=1;});courses().forEach(function(c){var n=c.subject;if(n&&!seen[n]){seen[n]=1;base.push({id:"",name:n,field:n,desc:"",free:[]});}});return base;}function freeList(){return (window.FREE||[]);}function catLink(c){return c.id?("<a href=\"#/cat/"+c.id+"\">افتح صفحة القسم</a>"):"<a href=\"#/courses\">شوف الكورسات</a>";}function lessons(){var out=[];courses().forEach(function(c){(c.units||[]).forEach(function(u){(u.lessons||[]).forEach(function(l){out.push({cid:c.id,id:l.id,title:l.title||"",desc:l.desc||l.summary||"",course:c.title});});});});return out;}function findLesson(q){var best=null,score=0;lessons().forEach(function(l){var t=(l.title+" "+l.desc).toLowerCase();var n=0;q.split(/\s+/).forEach(function(w){if(w.length>2&&t.indexOf(w)!==-1)n++;});if(n>score){score=n;best=l;}});return score>0?best:null;}function findCat(q){var best=null;cats().forEach(function(c){var n=(c.name||"").replace(/[أإآ]/g,"ا");if(n&&q.indexOf(n)!==-1&&(!best||n.length>best.name.length)){best=c;}});return best;}
  /* الردود: كلها من بيانات الموقع الحقيقية، ومفيش أي اختراع */
  function answer(q){
    var s = q.replace(/[أإآ]/g,"ا").toLowerCase();
    var has = function(){ for (var i=0;i<arguments.length;i++) if (s.indexOf(arguments[i]) !== -1) return true; return false; };
    var c = findCourse(s);
    var cat=findCat(s);if(cat){var cc=courses().filter(function(x){return x.subject===cat.name||x.subject===cat.field;});var f=(cat.free&&cat.free.length)?cat.free:freeList().filter(function(x){return x.field===cat.field;}).map(function(x){return x.title+" — "+x.author;});var bits=[];if(cc.length)bits.push("فيه "+NA.ar(cc.length)+" كورس: "+cc.slice(0,3).map(function(x){return "«"+x.title+"» "+price(x);}).join(" و "));if(f.length)bits.push("وفيه "+NA.ar(f.length)+" كورس مجاني من يوتيوب"+(f.length>0?"، زي: "+f.slice(0,2).join(" و "):""));return "قسم «"+cat.name+"»"+(cat.desc?": "+cat.desc:"")+". "+(bits.length?bits.join("، ")+".":"لسه مفيش كورس منشور فيه.")+" "+catLink(cat);}if(has("اقسام")){return "الأقسام على المنصة: "+cats().map(function(c){return c.name;}).join("، ")+". قولي اسم القسم وأنا أقولك اللي فيه.";}

    if (has("سعر","بكام","تمن","فلوس","ادفع","دفع","كاش")) {
      if (c) return "«" + c.title + "» سعره " + price(c) + ". الحجز بيتم من صفحة الكورس، وبعد ما تحجز بيوصلك رقم المحفظة، تبعت صورة التحويل، ونأكد الحجز يدويًا وبعدها الكورس بيفتح كامل.";
      var paid = courses().filter(function(x){ return x.price; });
      return paid.length
        ? "الأسعار الحالية: " + courseList() + ". مفيش أي خصم أو عرض تاني غير المكتوب ده."
        : "مفيش كورسات مدفوعة منشورة دلوقتي، والموجود مجاني. أول ما ينزل كورس مدفوع هتلاقي سعره مكتوب على صفحته.";
    }
    if (has("سجل","تسجيل","اشترك","انضم","احجز","حجز")) {
      return "التسجيل بسيط: تدخل بحساب جوجل، تختار الكورس، تدوس «احجز مكانك»، تبعتلنا اسمك ورقمك، وبعدها بيوصلك رقم المحفظة وتبعت صورة التحويل. بنأكد الحجز يدويًا وبعدها الكورس بيفتح على حسابك.";
    }
    if (has("شهاد","شهاده","شهادة","كود","تحقق")) {
      return "الشهادة بتتفتح بعد ما تخلّص دروس الكورس كلها، وبتطلع باسمك، وفيها كود تحقق أي حد يقدر يتأكد منه من صفحة التحقق. الشهادة باسم نويا أكاديمي.";
    }
    if (has("مستوي","مستوى","مرحله","مرحلة","مبتدئ")) {
      var lv = courses().filter(function(x){ return x.kind === "levels"; });
      if (lv.length) return "«" + lv[0].title + "» مقسّم مستويات متتابعة، وكل مستوى بيفتح اللي بعده. تقدر تشوف المستويات كلها على صفحة الكورس.";
      return "الكورسات مقسّمة دروس متتابعة، وكل درس بيفتح اللي بعده.";
    }
    if (has("كورس","كورسات","بتعلم","اتعلم","عندك","موجود")) {
      if (c) return "أيوه، «" + c.title + "» موجود: " + price(c) + " · " + NA.ar(NA.lessonCount(c)) + " درس. " + (c.tagline || "");
      var list = courses();
      if (list.length) return "اللي موجود دلوقتي على المنصة: " + courseList() + ". تحب أقولك تفاصيل أنهي واحد؟";
      return "الكورسات المدفوعة لسه بتتجهز. في الوقت ده عندك فيديوهات مجانية كاملة وامتحانات سريعة تقدر تبدأ بيها.";
    }
    if (has("مدرس","مدرّس","معلم","كورس بتاعي","اعمل كورس","انشر")) {
      return "لو عايز تنشر كورسك، في صفحة «منصة المدرسين» تقدم طلبك، ونراجع الكورس قبل النشر، وبتشوف أرباحك ونسبة المنصة من لوحتك. نسبة المنصة ٢٠٪.";
    }
    if (has("مجاني","مجانا","ببلاش","فيديوهات")) {
      return "في قسم «كورسات مجانية» فيديوهات كاملة مجانًا، مش محتاجة دفع ولا حجز.";
    }
    if (has("امتحان","امتحانات","كويز","اختبر")) {
      return "في قسم «امتحانات» تقدر تعمل امتحان سريع بالوقت وتشوف نتيجتك وغلطاتك.";
    }
    if (has("تواصل","رقم","واتس","اتصل","مساعده","مساعدة","دعم")) {
      return "تقدر تكلمنا على " + PHONE + ". لو سؤالك مش عن الكورسات، اكتب اسمك ورقمك وأنا أوصّلها لتيم نويا وهنرجعلك.";
    }
    if (has("مين","نويا","مين انت","انت مين")) {
      return "نويا أكاديمي منصة كورسات عربية. الكورسات كلها بتراجع قبل النشر، وأي حاجة مش موجودة بتتضاف لما تخلص.";
    }
    if (has("اشرح","فسر","مش فاهم","وضح","ازاي احل","مساله","تدريب","تمرين")){var L=findLesson(s);if(L)return "الدرس اللي يخص سؤالك: «"+L.title+"» في كورس «"+L.course+"». "+(L.desc?L.desc+" ":"")+"<a href=\"#/lesson/"+L.cid+"/"+L.id+"\">افتح الدرس</a>.";return "مفيش عندي درس على المنصة يغطي السؤال ده بالتحديد، ومش هخترع شرح. تحب أرشحلك أقرب كورس أو أجمعلك سؤالك لتيم نويا؟";}    if (has("اذاكر","مذاكره","مذاكرة","خطه","خطة","مراجعه","مراجعة","امتحان")){var ls=lessons();if(ls.length){return "خطة سريعة: درس واحد كل يوم من أقرب كورس ليك، وبعد كل ٣ دروس راجع في قسم «مراجعة»، وجرّب امتحان قصير في «امتحانات». عندنا "+NA.ar(ls.length)+" درس على المنصة — قولي الكورس وأنا أرتّبلك الدروس.";}return "لسه مفيش دروس منشورة أقدر أبني عليها خطة. أول ما ينزل كورس هعملّك خطة من دروسه.";}
    if (c) return "«" + c.title + "»: " + price(c) + " · " + NA.ar(NA.lessonCount(c)) + " درس. " + (c.tagline || "") + " تحب تحجز ولا تشوف الدروس الأول؟";
    return null; /* مش عارف */
  }

  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }

  function build(){
    if (document.getElementById("nxBot")) return;
    style();
    var btn = el("button"); btn.id="nxBotBtn"; btn.type="button"; btn.setAttribute("aria-label","مساعد نويا"); btn.textContent="؟";
    var box = el("div"); box.id="nxBot";
    box.innerHTML =
      '<div class="hd"><i>ن</i><div><b>مساعد نويا</b><span>اسألني عن الكورسات أو أي سؤال دراسي</span></div>' +
      '<button type="button" aria-label="إغلاق">×</button></div>' +
      '<div class="msgs" id="nxMsgs"></div>' +
      '<div class="quick" id="nxQuick">' +
        '<button type="button">إيه الكورسات الموجودة؟</button>' +
        '<button type="button">الأسعار كام؟</button>' +
        '<button type="button">أشترك إزاي؟</button>' +
        '<button type="button">ساعدني أذاكر</button>' +
      '</div>' +
      '<form id="nxForm"><input id="nxQ" placeholder="اكتب سؤالك بالعامية…" autocomplete="off"><button type="button" id="nxMic" class="mic" aria-label="اتكلم"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z"/><path d="M19 11a7 7 0 0 1-14 0"/><path d="M12 18v3"/></svg></button><button class="send" type="submit" aria-label="ابعت">↑</button></form>';
    document.body.appendChild(btn); document.body.appendChild(box);

    var msgs = box.querySelector("#nxMsgs");
    function push(text, who){
      var m = el("div", "m " + (who === "me" ? "me" : "bot"), text);
      msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight; return m;
    }
    function leadForm(){
      var f = el("div", "lead");
      f.innerHTML = '<input id="nxName" placeholder="اسمك"><input id="nxContact" placeholder="رقمك أو إيميلك" dir="ltr">' +
        '<button type="button" id="nxSend">ابعت لتيم نويا</button>';
      msgs.appendChild(f); msgs.scrollTop = msgs.scrollHeight;
      f.querySelector("#nxSend").onclick = function(){
        var n = f.querySelector("#nxName").value.trim(), c = f.querySelector("#nxContact").value.trim();
        if (!n || !c) { push("محتاج الاسم ووسيلة تواصل عشان أقدر أوصلهم.", "bot"); return; }
        var payload = { name: n, contact: c, note: "", createdAt: new Date().toISOString(), page: location.hash || "#/" };
        try {
          var FS = NA._fs, db = NA.db;
          if (FS && db) FS.addDoc(FS.collection(db, "assistant_leads"), payload).catch(function(){ localLead(payload); });
          else localLead(payload);
        } catch(e) { localLead(payload); }
        f.remove();
        push("تمام " + n + "، وصلني. تيم نويا هيرجعلك على " + c + " في أقرب وقت.", "bot");
      };
    }
    function localLead(p) {
      try { var a = JSON.parse(localStorage.getItem("noya.leads") || "[]"); a.push(p); localStorage.setItem("noya.leads", JSON.stringify(a)); } catch(e) {}
    }

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var mic = box.querySelector("#nxMic");
    if (!SR) { mic.style.display = "none"; }
    else {
      var rec = new SR(); rec.lang = "ar-EG"; rec.interimResults = false; rec.maxAlternatives = 1; rec.continuous = false;
      var listening = false;
      mic.onclick = function(){
        if (listening) { try { rec.stop(); } catch(e) {} return; }
        try {
          rec.start(); listening = true; mic.classList.add("rec");
          box.querySelector("#nxQ").placeholder = "بتسمعك… اتكلم";
        } catch(e) { listening = false; mic.classList.remove("rec"); push("مش قادر أفتح المايك — اكتب سؤالك وأنا أرد.", "bot"); }
      };
      rec.onresult = function(ev){
        var t = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || "";
        listening = false; mic.classList.remove("rec"); box.querySelector("#nxQ").placeholder = "اكتب سؤالك بالعامية…";
        if (t.trim()) respond(t.trim());
      };
      rec.onerror = function(ev){
        listening = false; mic.classList.remove("rec"); box.querySelector("#nxQ").placeholder = "اكتب سؤالك بالعامية…";
        if (ev && (ev.error === "not-allowed" || ev.error === "service-not-allowed")) push("محتاج إذن المايك من المتصفح عشان تكلّمني — أو اكتب سؤالك.", "bot");
      };
      rec.onend = function(){ listening = false; mic.classList.remove("rec"); box.querySelector("#nxQ").placeholder = "اكتب سؤالك بالعامية…"; };
    }

    function respond(q){
      push(q, "me");
      var a = answer(q);
      if (a) { push(a, "bot"); return; }
      push("السؤال ده مش عندي إجابة مؤكدة له من بيانات المنصة، ومش هخترع لك معلومة. لو سؤال دراسي اكتب اسم الدرس أو الكورس وأنا أوديك عليه. ولو تحب، سيبلي اسمك ورقمك وأنا أوصّلها لتيم نويا وهنرد عليك.", "bot");
      leadForm();
    }

    btn.onclick = function(){
      box.classList.toggle("on"); btn.classList.toggle("on", box.classList.contains("on"));
      if (box.classList.contains("on") && !msgs.dataset.init) {
        msgs.dataset.init = "1";
        push("أهلًا بيك في نويا. أنا مساعدك في المنصة: اسألني عن أي كورس أو سعره، أو أي حاجة في الدراسة وأنا أساعدك — وبتقدر تتكلم بدل ما تكتب.", "bot");
        if (!SR) push("المتصفح ده مش بيدعم الإدخال بالصوت — اكتب سؤالك وأنا أرد عادي.", "bot");
      }
    };
    box.querySelector(".hd button").onclick = function(){ box.classList.remove("on"); btn.classList.remove("on"); };
    box.querySelector("#nxForm").onsubmit = function(e){ e.preventDefault(); var i=box.querySelector("#nxQ"); var v=i.value.trim(); if(!v) return; i.value=""; respond(v); };
    Array.prototype.forEach.call(box.querySelectorAll(".quick button"), function(b){
      b.onclick = function(){ respond(b.textContent); };
    });
  }

  function boot(){ style(); setTimeout(build, 700); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
