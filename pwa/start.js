const banner = document.createElement("div");
function status(text) {
  banner.setAttribute("role","status");
  banner.textContent = text;
  banner.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);top:10px;border-radius:16px;padding:12px 18px;background:#105749;color:white;font:15px/1.4 system-ui;width:max-content;max-width:88%;pointer-events:none;z-index:99";
  document.body.append(banner);
  setTimeout(() => banner.remove(), 4600);
}
async function prepare() {
  if (!("serviceWorker" in navigator)) return status("В этом браузере нужен интернет");
  const registration = await navigator.serviceWorker.register("/sw.js", {updateViaCache:"none"});
  if (registration.active) return;
  await Promise.race([
    navigator.serviceWorker.ready,
    new Promise((_,reject)=> setTimeout(reject, 35000))
  ]);
  status("Barakah доступна без интернета");
}
prepare().catch(()=>status("Офлайн-запуск не подтверждён. Открой приложение ещё раз с интернетом."));
