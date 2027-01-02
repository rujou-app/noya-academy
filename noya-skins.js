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
    else { apply("cream"); overlay(); }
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
      try { inp.select(); document.execCommand("copy"); toast("اتنسخ ✅ ابعتيه لأي حد"); }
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
