(() => {
  if (window.__misterScrinchLoaded) return;
  window.__misterScrinchLoaded = true;
  const channel = location.pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";
  const own = channel === "skrenhtv";
  const mod = channel === "danfnaf12";
  const messages = own
    ? ["ЗДЕСЬ БЫЛ СКРИНЧ", "СИСТЕМА СЛЕГКА СОШЛА С УМА", "666 — НЕ ПАНИКУЙ", "СКРИНЧ НАБЛЮДАЕТ 👁️"]
    : mod
      ? ["ЗОЛОТОЙ МОДЕРАТОРСКИЙ МОМЕНТ", "DANFNAF12: MOD MODE 👑"]
      : ["ЗДЕСЬ БЫЛ СКРИНЧ", "SCRINCH WAS HERE ✦"];
  const effects = ["toast", "eyes", "terminal", "slime", "stamp"];
  const random = a => a[Math.floor(Math.random() * a.length)];
  function showToast() {
    const node = document.createElement("div");
    node.className = "ms-toast " + (mod ? "ms-gold" : "");
    node.textContent = random(messages);
    document.body.appendChild(node);
    setTimeout(() => node.classList.add("ms-visible"), 30);
    setTimeout(() => { node.classList.remove("ms-visible"); setTimeout(() => node.remove(), 500); }, 4300);
  }
  function showEyes() {
    const node = document.createElement("div");
    node.className = "ms-eyes";
    node.textContent = "👀";
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 3200);
  }
  function showTerminal() {
    const node = document.createElement("div");
    node.className = "ms-terminal";
    node.textContent = "> SCRINCH.exe\n> Twitch chaos initialized\n> ЗДЕСЬ БЫЛ СКРИНЧ_";
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 3900);
  }
  function showSlime() {
    const node = document.createElement("div");
    node.className = "ms-slime";
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 3500);
  }
  function showStamp() {
    const node = document.createElement("div");
    node.className = "ms-stamp";
    node.textContent = "ЗДЕСЬ БЫЛ\nСКРИНЧ";
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 3000);
  }
  function run() {
    if (document.visibilityState !== "visible") return;
    const effect = random(own ? effects : mod ? ["toast", "stamp", "eyes"] : ["toast", "stamp"]);
    ({toast:showToast, eyes:showEyes, terminal:showTerminal, slime:showSlime, stamp:showStamp})[effect]();
  }
  const schedule = () => setTimeout(() => { run(); schedule(); }, own ? 26000 + Math.random()*26000 : mod ? 48000 + Math.random()*32000 : 65000 + Math.random()*45000);
  setTimeout(schedule, 12000);
})();