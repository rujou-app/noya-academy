/* نويا أكاديمي — Service Worker للإشعارات */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDlJzwvKTaMt8uMjrvEMHPjOyOSD0JrcbY",
  authDomain: "noya-academy.firebaseapp.com",
  projectId: "noya-academy",
  storageBucket: "noya-academy.firebasestorage.app",
  messagingSenderId: "1087411006588",
  appId: "1:1087411006588:web:dadd78e3aef32a3fe1edf9"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  const title = n.title || d.title || "نويا أكاديمي";
  const body = n.body || d.body || "";
  self.registration.showNotification(title, {
    body: body,
    icon: "/noya-academy/icon-192.png",
    badge: "/noya-academy/icon-192.png",
    dir: "rtl",
    lang: "ar",
    data: { url: d.url || "/noya-academy/" }
  });
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/noya-academy/";
  event.waitUntil(clients.openWindow(url));
});
