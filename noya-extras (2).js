/* ===== إضافات نويا أكاديمي: جدول المحاضرات + الواجبات + الإشعارات ===== */
(function () {
  const wait = setInterval(() => {
    if (window.NA && window.NA.db && window.NA._fs && window.NA.route) { clearInterval(wait); boot(); }
  }, 200);

  function boot() {
    const NA = window.NA, FS = NA._fs;
    NA.sessions = NA.sessions || [];
    NA.notifs = NA.notifs || [];

    /* ---------- مستمع المحاضرات ---------- */
    FS.onSnapshot(FS.collection(NA.db, "sessions"), (snap) => {
      NA.sessions = snap.docs.map(d => Object.assign({ id: d.id }, d.data()));
      paint();
    }, (e) => console.warn("sessions", e.message));

    /* ---------- أدوات ---------- */
    const now = () => new Date();
    const fmt = (iso) => {
      const d = new Date(iso); if (isNaN(d)) return "";
      const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
      const h = d.getHours(), m = d.getMinutes();
      const ampm = h < 12 ? "ص" : "م";
      const hh = h % 12 === 0 ? 12 : h % 12;
      return `${days[d.getDay()]} ${NA.ar(d.getDate())}/${NA.ar(d.getMonth() + 1)} · ${NA.ar(hh)}:${NA.ar(String(m).padStart(2, "0"))} ${ampm}`;
    };
    const upcoming = (list) => list.filter(s => new Date(s.at).getTime() > Date.now() - 60 * 60 * 1000)
      .sort((a, b) => new Date(a.at) - new Date(b.at));

    NA.fmtWhen = fmt;

    NA.mySessions = () => (NA.sessions || []).filter(s => NA.state.user && s.teacherId === NA.state.user.uid);
    NA.courseSessions = (cid) => upcoming((NA.sessions || []).filter(s => s.cid === cid && s.kind !== "homework"));
    NA.courseHomework = (cid) => upcoming((NA.sessions || []).filter(s => s.cid === cid && s.kind === "homework"));

    /* ---------- إضافة محاضرة (مدرّس) ---------- */
    NA.addSession = async function () {
      if (!NA.state.user) { NA.signIn(); return; }
      const mine = NA.state.courses.filter(c => c.teacherId === NA.state.user.uid || NA.isAdmin());
      if (!mine.length) { NA.toast("اعمل كورس الأول"); return; }
      const list = mine.map((c, i) => (i + 1) + ") " + c.title).join("\n");
      const pick = prompt("المحاضرة على أي كورس؟ اكتب الرقم:\n" + list);
      const c = mine[(+pick || 1) - 1]; if (!c) return;
      const kind = (prompt("النوع: lecture (محاضرة) أو homework (واجب)", "lecture") || "lecture").trim();
      const title = prompt(kind === "homework" ? "عنوان الواجب:" : "موضوع المحاضرة:"); if (!title) return;
      const date = prompt("التاريخ (سنة-شهر-يوم):", new Date(Date.now() + 86400000).toISOString().slice(0, 10)); if (!date) return;
      const time = prompt("الوقت (ساعة:دقيقة 24 ساعة):", "19:00"); if (!time) return;
      const at = new Date(date + "T" + (time.length === 4 ? "0" + time : time) + ":00");
      if (isNaN(at)) { NA.toast("التاريخ أو الوقت مش مفهوم"); return; }
      const note = prompt("ملاحظة للطلبة (اختياري):") || "";
      const link = safeLink(prompt("لينك الحصة الخارجي (جوجل ميت / زوم) — اختياري:") || "");
      try {
        await FS.addDoc(FS.collection(NA.db, "sessions"), {
          teacherId: NA.state.user.uid, teacherName: (NA.state.me && NA.state.me.name) || "",
          cid: c.id, courseTitle: c.title, kind: kind === "homework" ? "homework" : "lecture",
          title, at: at.toISOString(), note, link, createdAt: new Date().toISOString()
        });
        NA.toast("اتضافت ✅");
        paint();
      } catch (e) { NA.toast("مش عارف أضيف: " + e.message); }
    };


    NA.addSessionForm = async function () {
      const g = id => (document.getElementById(id) || {}).value || "";
      const cid = g("sCourse"), kind = g("sKind"), title = g("sTitle").trim(), date = g("sDate"), time = g("sTime"), note = g("sNote").trim();
      const rawLink = g("sLink").trim(), link = rawLink ? safeLink(rawLink) : "";
      if (rawLink && !link) { NA.toast("اللينك مش صحيح — لازم يبدأ بـ https://"); return; }
      const course = NA.state.courses.find(c => c.id === cid);
      if (!course || !title || !date || !time) { NA.toast("كمّل الكورس والعنوان والتاريخ والوقت"); return; }
      const at = new Date(date + "T" + (time.length === 4 ? "0" + time : time) + ":00");
      if (isNaN(at)) { NA.toast("التاريخ أو الوقت مش مفهوم"); return; }
      try {
        await FS.addDoc(FS.collection(NA.db, "sessions"), {
          teacherId: NA.state.user.uid, teacherName: (NA.state.me && NA.state.me.name) || "",
          cid: course.id, courseTitle: course.title, kind: kind === "homework" ? "homework" : "lecture",
          title, at: at.toISOString(), note, link, createdAt: new Date().toISOString()
        });
        NA.toast("اتضافت ✅"); paint();
      } catch (e) { NA.toast("مش عارف أضيف: " + e.message); }
    };

    NA.editSessionLink = async function (id) {
      if (!NA.state.user) { NA.signIn(); return; }
      const s = (NA.sessions || []).find(x => x.id === id); if (!s) return;
      const cur = s.link || "";
      const raw = prompt("لينك الحصة (جوجل ميت أو زوم) — سيبه فاضي لو الحصة جوه نويا لايف:", cur);
      if (raw === null) return;
      const link = raw.trim() ? safeLink(raw) : "";
      if (raw.trim() && !link) { NA.toast("اللينك مش صحيح — لازم يبدأ بـ https://"); return; }
      try {
        await FS.setDoc(FS.doc(NA.db, "sessions", id), { link }, { merge: true });
        NA.toast(link ? "اللينك اتحفظ ✅" : "اللينك اتشال"); paint();
      } catch (e) { NA.toast("مش عارف أحفظ: " + e.message); }
    };

    NA.delSession = async function (id) {
      try { await FS.deleteDoc(FS.doc(NA.db, "sessions", id)); NA.toast("اتشالت"); paint(); }
      catch (e) { NA.toast("مش عارف أشيل: " + e.message); }
    };


    function safeLink(u) {
      u = String(u || "").trim();
      if (!u) return "";
      if (!/^https?:\/\//i.test(u)) u = "https://" + u;
      return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : "";
    }
    /* ---------- الرسم ---------- */
    function schedCard(s, canDel, canJoin) {
      if (canJoin === undefined) canJoin = true;
      const isHw = s.kind === "homework";
      return `<div class="post" style="margin-bottom:8px">
        <div class="ph"><span class="tag">${isHw ? "واجب" : "محاضرة"}</span><span>${fmt(s.at)}</span></div>
        <h5>${NA.esc(s.title)}</h5>
        <p class="muted small" style="margin:0">${NA.esc(s.courseTitle || "")}${s.note ? " · " + NA.esc(s.note) : ""}</p>
        ${s.link && !isHw ? (canJoin ? `<div class="hud" style="margin-top:10px;align-items:center">
          <a class="btn gold sm" href="${NA.esc(safeLink(s.link))}" target="_blank" rel="noopener">دخول الحصة</a>
          <span class="chip">عن بُعد · لينك خارجي</span></div>`
          : `<div class="hud" style="margin-top:10px;align-items:center"><span class="chip">عن بُعد · لينك الحصة لطلبة الكورس</span></div>`) : ""}
        ${canDel ? `<div class="hud" style="margin-top:8px">
          <button class="btn ghost sm" onclick="NA.editSessionLink('${s.id}')">${s.link && !isHw ? "تعديل لينك الحصة" : (isHw ? "إضافة لينك" : "إضافة لينك الحصة")}</button>
          <button class="btn ghost sm" onclick="NA.delSession('${s.id}')">حذف</button></div>` : ""}
      </div>`;
    }

    function paint() {
      /* لوحة المدرّس */
      const box = document.getElementById("schedBox");
      if (box) {
        const list = upcoming(NA.mySessions());
        const mine = NA.state.courses.filter(c => NA.state.user && (c.teacherId === NA.state.user.uid || NA.isAdmin()));
        const opts = mine.map(c => `<option value="${c.id}">${NA.esc(c.title)}</option>`).join("");
        box.innerHTML = `<div class="hud" style="margin-bottom:12px">
            <button class="btn gold sm" onclick="document.getElementById('schedForm').open=true">+ محاضرة / واجب</button>
            <span class="chip">${NA.ar(list.length)} قادم</span></div>
          <details id="schedForm" class="card" style="margin-bottom:14px">
            <summary style="cursor:pointer;font-weight:600;color:var(--purple)">إضافة محاضرة أو واجب</summary>
            <div style="margin-top:12px">
              <label class="lbl">الكورس</label>${mine.length ? `<select class="inp" id="sCourse">${opts}</select>` : `<select class="inp" id="sCourse" disabled><option>لسه مفيش كورس باسمك</option></select>`}
              <label class="lbl">النوع</label><select class="inp" id="sKind"><option value="lecture">محاضرة</option><option value="homework">واجب</option></select>
              <label class="lbl">العنوان</label><input class="inp" id="sTitle" placeholder="مثال: مراجعة الوحدة الأولى">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                <div><label class="lbl">التاريخ</label><input class="inp" id="sDate" type="date"></div>
                <div><label class="lbl">الوقت</label><input class="inp" id="sTime" type="time" value="19:00"></div>
              </div>
              <label class="lbl">ملاحظة (اختياري)</label><input class="inp" id="sNote" placeholder="مثال: هنحل أسئلة الطلبة">
              <label class="lbl">لينك الحصة الخارجي (اختياري)</label><input class="inp" id="sLink" dir="ltr" placeholder="https://meet.google.com/...">
              <p class="muted small" style="margin:6px 0 0">جوجل ميت أو زوم — الطالب هيلاقي زرار «دخول الحصة» في جدوله. سيبه فاضي لو الحصة جوه نويا لايف.</p>
              ${mine.length ? `<button class="btn gold sm" style="margin-top:10px" onclick="NA.addSessionForm()">احفظ</button>`
                : `<p class="muted small" style="margin:8px 0 0">اعمل كورس الأول عشان تقدر تحفظ المحاضرة.</p>
                   <button class="btn ghost sm" style="margin-top:10px" onclick="NA.newCourse()">+ كورس جديد</button>`}
            </div>
          </details>
          ${list.length ? list.map(s => schedCard(s, true)).join("") : `<div class="empty"><b>مفيش محاضرات جاية</b><p class="muted small">ضيف أول محاضرة، وهتظهر لطلبتك في الكورس، وهيتبعتلك تنبيه قبلها بساعة.</p></div>`}`;
      }
      /* منصة الطلبة: تحت الكورس */
      const sbox = document.getElementById("schedStudent");
      if (sbox) {
        const cid = sbox.dataset.cid;
        const lec = NA.courseSessions(cid), hw = NA.courseHomework(cid);
        if (!lec.length && !hw.length) { sbox.innerHTML = ""; return; }
        const canJoin = !!(NA.state.user && NA.enrolled && NA.enrolled(cid));
        sbox.innerHTML = `<h2 style="font-size:20px;margin:26px 0 12px">جدول الكورس</h2>
          ${lec.map(s => schedCard(s, false, canJoin)).join("")}${hw.map(s => schedCard(s, false, canJoin)).join("")}`;
      }
      /* حسابي: إشعارات جوه الموقع */
      const nb = document.getElementById("notifBox");
      if (nb) nb.innerHTML = `<div class="hud" style="margin-bottom:10px">${NA.pushStatusLine()}</div>` + notifList();
    }

    /* ---------- الإشعارات ---------- */
    function nextEvents() {
      if (!NA.state.user) return [];
      const myCourses = Object.keys(NA.state.enrolls || {});
      const out = [];
      (NA.sessions || []).forEach(s => {
        if (!myCourses.includes(s.cid)) return;
        const diff = new Date(s.at).getTime() - Date.now();
        if (diff > 0 && diff < 26 * 3600 * 1000) out.push(s);
      });
      return out.sort((a, b) => new Date(a.at) - new Date(b.at));
    }

    function notifList() {
      const ev = nextEvents();
      if (!ev.length) return `<div class="empty"><b>مفيش إشعارات دلوقتي</b><p class="muted small">أول ما يبقى عندك محاضرة أو واجب قريب، هتلاقيه هنا.</p></div>`;
      return ev.map(s => {
        const diff = new Date(s.at).getTime() - Date.now();
        const hours = Math.round(diff / 3600000);
        const when = hours < 1 ? "بعد أقل من ساعة" : hours < 24 ? "بعد " + NA.ar(hours) + " ساعة" : "بكرة";
        return `<div class="post"><div class="ph"><span class="tag">${s.kind === "homework" ? "واجب" : "محاضرة"}</span><span>${when}</span></div>
          <h5>${NA.esc(s.title)}</h5><p class="muted small" style="margin:0">${NA.esc(s.courseTitle || "")} · ${fmt(s.at)}</p>
          ${s.link && s.kind !== "homework" ? `<a class="btn gold sm" style="margin-top:8px" href="${NA.esc(safeLink(s.link))}" target="_blank" rel="noopener">دخول الحصة</a>` : ""}</div>`;
      }).join("");
    }

    NA.notifList = notifList;

    /* طلب إذن الإشعارات + حفظ التوكن (لو مفتاح FCM متظبط) */
    NA.enablePush = async function () {
      if (!("Notification" in window)) { NA.toast("المتصفح مش بيدعم الإشعارات"); return; }
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { NA.toast("الإشعارات مرفوضة من المتصفح"); return; }
      NA.toast("الإشعارات اتفعلت ✅");
      try { await NA.saveFcmToken(); } catch (e) {}
      NA.showLocalSummary();
    };

    NA.VAPID = "BEeYqPSmSu8DYH_mL0caMgzgFCGq4_DosjZmvjz_PKs23CafFZkUqArHykvyRNFv6lRXc1giXOxGh6G16mfbVME";
    const MSG_URL = "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js";

    NA.pushState = function () {
      if (!("Notification" in window)) return "unsupported";
      if (Notification.permission === "denied") return "denied";
      if (Notification.permission !== "granted") return "ask";
      return "on";
    };

    NA.saveFcmToken = async function () {
      if (!NA.state.user) return null;
      const m = await import(MSG_URL);
      const reg = await navigator.serviceWorker.register("/noya-academy/firebase-messaging-sw.js");
      const tok = await m.getToken(m.getMessaging(), { vapidKey: NA.VAPID, serviceWorkerRegistration: reg });
      if (!tok) return null;
      await FS.setDoc(FS.doc(NA.db, "fcm", NA.state.user.uid), {
        uid: NA.state.user.uid,
        token: tok,
        name: (NA.state.me && NA.state.me.name) || "",
        role: (NA.state.me && NA.state.me.role) || "student",
        ua: navigator.userAgent.slice(0, 120),
        updatedAt: new Date().toISOString()
      }, { merge: true });
      return tok;
    };

    NA.enablePush = async function () {
      if (!("Notification" in window)) { NA.toast("المتصفح مش بيدعم الإشعارات"); return; }
      if (!NA.state.user) { NA.toast("سجّل دخول الأول"); return; }
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { NA.toast("الإشعارات مرفوضة من المتصفح — تقدر تسمح بها من إعدادات الموقع"); paint(); return; }
      try {
        await NA.saveFcmToken();
        NA.toast("الإشعارات اتفعلت ✅");
      } catch (e) {
        NA.toast("الإذن اتقبل، بس التسجيل محتاج خطوة كمان");
        console.warn("fcm", e && e.message);
      }
      paint();
      NA.showLocalSummary();
    };

    NA.pushStatusLine = function () {
      const st = NA.pushState();
      if (st === "on") return `<span class="chip g">الإشعارات مفعّلة ✓</span>`;
      if (st === "denied") return `<span class="chip" style="background:#FFF0F0;border-color:#FFC9C9;color:#B42318">الإشعارات مرفوضة — اسمح بها من إعدادات المتصفح</span>`;
      if (st === "unsupported") return `<span class="chip">المتصفح مش بيدعم الإشعارات</span>`;
      return `<button class="btn gold sm" onclick="NA.enablePush()">فعّل الإشعارات</button>`;
    };

    /* ملخص محلي (يشتغل والتطبيق مفتوح) */
    NA.showLocalSummary = function () {
      const ev = nextEvents();
      if (!ev.length) return;
      const today = ev.filter(s => new Date(s.at).toDateString() === new Date().toDateString());
      const msg = today.length
        ? `عندك النهاردة ${NA.ar(today.length)} حاجة: ` + today.map(s => s.title + " الساعة " + fmt(s.at).split("·")[1]).join(" · ")
        : `أقرب حاجة: ${ev[0].title} — ${fmt(ev[0].at)}`;
      NA.toast(msg);
    };


    /* ---------- تسجيل الدخول: إعادة توجيه بدل النافذة المنبثقة ---------- */
    const AUTH_URL = "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
    NA.signInRedirect = async function () {
      try {
        const m = await import(AUTH_URL);
        const p = new m.GoogleAuthProvider();
        p.setCustomParameters({ prompt: "select_account" });
        await m.signInWithRedirect(NA.auth, p);
      } catch (e) {
        NA.toast("مش عارف أفتح تسجيل الدخول: " + (e && e.message ? e.message : ""));
      }
    };
    /* الدخول: النافذة المنبثقة الأساسية (بتشتغل وبتثبت الجلسة)، والتوجيه احتياطي */
    NA.signIn = async function () {
      try {
        const m = await import(AUTH_URL);
        const p = new m.GoogleAuthProvider();
        p.setCustomParameters({ prompt: "select_account" });
        await m.signInWithPopup(NA.auth, p);
      } catch (e) {
        const c = (e && e.code) || "";
        if (c === "auth/popup-blocked" || c === "auth/operation-not-supported-in-this-environment" || c === "auth/cancelled-popup-request") {
          NA.toast("المتصفح منع النافذة — بنحول لتسجيل الدخول بصفحة كاملة");
          try { const m2 = await import(AUTH_URL); const p2 = new m2.GoogleAuthProvider(); await m2.signInWithRedirect(NA.auth, p2); return; } catch (e2) { NA.toast("مش عارف أفتح تسجيل الدخول"); return; }
        }
        if (c === "auth/popup-closed-by-user") return;
        NA.toast("مشكلة في الدخول: " + (c || (e && e.message) || ""));
      }
    };

    /* استكمال نتيجة إعادة التوجيه + رسائل واضحة */
    (async function () {
      try {
        const m = await import(AUTH_URL);
        const res = await m.getRedirectResult(NA.auth);
        if (res && res.user) NA.toast("تم تسجيل الدخول ✅");
      } catch (e) {
        const c = e && e.code ? e.code : "";
        if (c === "auth/unauthorized-domain") NA.toast("النطاق مش مصرح بيه في Firebase");
        else if (c) console.warn("redirect", c, e.message);
      }
    })();


    /* ---------- تشغيل كورس البرمجة: تحويل المصفوفات المتداخلة لأن Firestore بيرفضها ---------- */
    function deepClean(v) {
      if (Array.isArray(v)) {
        if (v.every(x => typeof x !== "object" || x === null)) return v.slice();
        return v.map(deepClean);
      }
      if (v && typeof v === "object") {
        const out = {};
        Object.keys(v).forEach(k => { out[k] = deepClean(v[k]); });
        return out;
      }
      return v;
    }
    function fixBody(list) {
      return (list || []).map(item => {
        if (!Array.isArray(item)) return item;
        const t = item[0], v = item[1];
        if (Array.isArray(v)) return { t, v: v.slice() };
        return { t, v };
      });
    }
    function fixCourse(c) {
      const out = deepClean(c);
      (out.units || []).forEach(u => (u.lessons || []).forEach(l => { l.body = fixBody(l.body); }));
      return out;
    }
    NA.seedCourse = async function () {
      if (!window.NOYA_JS_COURSE) { NA.toast("ملف الكورس مش محمّل"); return; }
      try {
        await FS.setDoc(FS.doc(NA.db, "courses", "code-levels"), fixCourse(window.NOYA_JS_COURSE), { merge: true });
        NA.toast("كورس البرمجة اتنشر ✅");
      } catch (err) { NA.toast("مش عارف أنشر: " + err.message); }
    };


    /* ---------- الثيم الجديد + صور حقيقية ---------- */
    (function theme() {
      if (!document.querySelector('link[data-noya-theme]')) {
        const l = document.createElement("link");
        l.rel = "stylesheet"; l.href = "noya-theme.css"; l.setAttribute("data-noya-theme", "1");
        document.head.appendChild(l);
      }
      const IMG = {
        teachers: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
        students: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
      };
      const isTeachers = /teachers\.html/.test(location.pathname);
      function paintHero() {
        const art = document.querySelector(".hero-art");
        if (!art || art.dataset.noya === "1") return;
        art.dataset.noya = "1";
        art.className = "hero-art";
        art.innerHTML = `<div class="hero-photo">
          <span class="hero-badge">${isTeachers ? "منصة المدرسين" : "تعلّم باللعب"}</span>
          <img src="${isTeachers ? IMG.teachers : IMG.students}" alt="">
          <div class="hero-float">
            <b>${isTeachers ? "كورسك + طلبتك + أرباحك" : "نقاط · شارات · شهادات"}</b>
            <span>${isTeachers ? "كل حاجة في لوحة واحدة" : "كل تقدمك محفوظ في حسابك"}</span>
          </div>
        </div>`;
      }
      function paintPhotos() {
        if (document.querySelector(".photo-grid")) return;
        const sec = document.querySelector("main .sec");
        if (!sec) return;
        const block = document.createElement("section");
        block.className = "wrap sec";
        block.innerHTML = `<div class="sec-head"><h2>${isTeachers ? "التعليم بيحصل هنا" : "اتعلم من اللي بيعملها فعلًا"}</h2>
          <p>${isTeachers ? "مدرسين حقيقيين، محتوى منظم، ومتابعة لكل طالب." : "كورسات قصيرة وواضحة، وتدريب عملي بعد كل درس."}</p></div>
          <div class="photo-grid">
            <figure class="photo-tile"><img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" alt=""><figcaption>${isTeachers ? "اشرح بأسلوبك" : "شرح واضح خطوة بخطوة"}</figcaption></figure>
            <figure class="photo-tile"><img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt=""><figcaption>${isTeachers ? "طلبة بيتابعوا معاك" : "تدريب عملي بعد كل درس"}</figcaption></figure>
            <figure class="photo-tile"><img src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&q=80" alt=""><figcaption>${isTeachers ? "أرباحك واضحة" : "شهادة بتوثّق تعبك"}</figcaption></figure>
          </div>`;
        sec.parentNode.insertBefore(block, sec.nextSibling);
      }
      function run() { paintHero(); paintPhotos(); }
      setTimeout(run, 120);
      const oldRoute2 = NA.route;
      NA.route = function () { const r = oldRoute2.apply(this, arguments); setTimeout(run, 60); return r; };
    })();

    /* ---------- ربط بالراوتر ---------- */
    const oldRoute = NA.route;
    NA.route = function () {
      const r = oldRoute.apply(this, arguments);
      setTimeout(paint, 30);
      return r;
    };
    setTimeout(paint, 600);
  }
})();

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
  #skinPick .sw{display:flex;gap:6px;margin-bottom:14px}
  #skinPick .sw span{width:34px;height:34px;border-radius:10px;border:1px solid rgba(0,0,0,.08)}
  #skinPick .opt b{display:block;font-family:"Reem Kufi",system-ui;font-size:18px;color:#241B33;margin-bottom:6px}
  #skinPick .opt i{font-style:normal;font-size:13.5px;color:#6E6780;line-height:1.75;display:block}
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
