// Fixed address for the lecture app. The app's own address changes when its link restarts,
// so this page looks up the current one (live.json in this repo) and sends the visitor there.
(function () {
  var path = document.body.getAttribute("data-path") || "/";
  var msg = document.getElementById("msg");
  var api = "https://api.github.com/repos/vincevwood/ai-lecture/contents/live.json";
  function current() {
    return fetch(api + "?t=" + Date.now(), { headers: { Accept: "application/vnd.github.raw+json" }, cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .catch(function () { return fetch((path === "/" ? "" : "../") + "live.json" + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); }); });
  }
  function tryOnce() {
    current().then(function (j) {
      if (!j.url) throw 0;
      return fetch(j.url + "/deck", { mode: "no-cors", cache: "no-store" }).then(function () { location.replace(j.url + path + location.search); });
    }).catch(function () {
      msg.textContent = "The lecture app is not open right now. It opens shortly before class (Tue 1 Dec, 3:30 pm). Keep this page open: it moves you there by itself.";
      setTimeout(tryOnce, 10000);
    });
  }
  tryOnce();
})();
