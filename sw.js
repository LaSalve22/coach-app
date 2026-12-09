/* Coach : hors ligne. Version d84efa4570 */
const V = "coach-d84efa4570";
const FICHIERS = ["./", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png", "./img/Air_Bike/0.jpg", "./img/Air_Bike/1.jpg", "./img/Alternate_Incline_Dumbbell_Curl/0.jpg", "./img/Alternate_Incline_Dumbbell_Curl/1.jpg", "./img/Barbell_Hip_Thrust/0.jpg", "./img/Barbell_Hip_Thrust/1.jpg", "./img/Barbell_Squat/0.jpg", "./img/Barbell_Squat/1.jpg", "./img/Dead_Bug/0.jpg", "./img/Dead_Bug/1.jpg", "./img/Dumbbell_Bench_Press/0.jpg", "./img/Dumbbell_Bench_Press/1.jpg", "./img/Dumbbell_Incline_Row/0.jpg", "./img/Dumbbell_Incline_Row/1.jpg", "./img/Dumbbell_Rear_Lunge/0.jpg", "./img/Dumbbell_Rear_Lunge/1.jpg", "./img/Face_Pull/0.jpg", "./img/Face_Pull/1.jpg", "./img/Farmers_Walk/0.jpg", "./img/Farmers_Walk/1.jpg", "./img/Goblet_Squat/0.jpg", "./img/Goblet_Squat/1.jpg", "./img/Incline_Dumbbell_Press/0.jpg", "./img/Incline_Dumbbell_Press/1.jpg", "./img/Leg_Extensions/0.jpg", "./img/Leg_Extensions/1.jpg", "./img/Leg_Press/0.jpg", "./img/Leg_Press/1.jpg", "./img/Lying_Leg_Curls/0.jpg", "./img/Lying_Leg_Curls/1.jpg", "./img/Pallof_Press/0.jpg", "./img/Pallof_Press/1.jpg", "./img/Plank/0.jpg", "./img/Plank/1.jpg", "./img/Pullups/0.jpg", "./img/Pullups/1.jpg", "./img/Reverse_Flyes/0.jpg", "./img/Reverse_Flyes/1.jpg", "./img/Rowing_Stationary/0.jpg", "./img/Rowing_Stationary/1.jpg", "./img/Running_Treadmill/0.jpg", "./img/Running_Treadmill/1.jpg", "./img/Seated_Cable_Rows/0.jpg", "./img/Seated_Cable_Rows/1.jpg", "./img/Side_Lateral_Raise/0.jpg", "./img/Side_Lateral_Raise/1.jpg", "./img/Sled_Push/0.jpg", "./img/Sled_Push/1.jpg", "./img/Standing_Calf_Raises/0.jpg", "./img/Standing_Calf_Raises/1.jpg", "./img/Stiff-Legged_Dumbbell_Deadlift/0.jpg", "./img/Stiff-Legged_Dumbbell_Deadlift/1.jpg", "./img/Triceps_Pushdown/0.jpg", "./img/Triceps_Pushdown/1.jpg", "./img/V-Bar_Pulldown/0.jpg", "./img/V-Bar_Pulldown/1.jpg", "./index.html", "./manifest.webmanifest", "./programme.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FICHIERS.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const frais = e.request.mode === "navigate" || u.pathname.endsWith("programme.json") || u.pathname.endsWith("/");
  if (frais) {   // réseau d'abord (nouveau programme), cache si hors ligne
    e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("./index.html"))));
  } else {
    e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(rr => { const c = rr.clone(); caches.open(V).then(x => x.put(e.request, c)); return rr; })));
  }
});
