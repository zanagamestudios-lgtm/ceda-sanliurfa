(function () {
  var WA = "905304278163";

  // ---- Demo koruması (teslimde DEMO = false yapılır) ----
  var DEMO = true;
  var IZINLI = ["zanagamestudios-lgtm.github.io", "localhost", "127.0.0.1"];
  var STUDYO = "Zana Game Studios";

  if (DEMO) {
    document.documentElement.classList.add("is-demo");

    // Üst şerit
    var bar = document.createElement("div");
    bar.className = "demo-bar";
    bar.setAttribute("role", "note");
    bar.textContent = "Demo önizleme. Bu tasarım " + STUDYO + " tarafından ÇEDA için hazırlanmıştır, izinsiz kopyalanamaz.";
    document.body.prepend(bar);

    // Görselleri sürükleyip kaydetmeyi zorlaştır
    document.querySelectorAll("img").forEach(function (im) { im.setAttribute("draggable", "false"); });
    document.addEventListener("contextmenu", function (e) { if (e.target.tagName === "IMG") e.preventDefault(); });

    // Başka bir adrese kopyalanırsa (ya da sayfa bilgisayara kaydedilip açılırsa) siteyi kilitle
    if (IZINLI.indexOf(location.hostname) === -1) {
      var lock = document.createElement("div");
      lock.className = "demo-lock";
      lock.innerHTML = "<div><p class='demo-lock-t'>Bu tasarım " + STUDYO + "'a aittir.</p>" +
        "<p>Bu sayfa izinsiz kopyalanmış bir demo sürümüdür. Kullanım hakkı için tasarımcıyla iletişime geçin.</p></div>";
      document.body.appendChild(lock);
      document.body.style.overflow = "hidden";
    }
  }

  // Header border on scroll
  var header = document.querySelector(".site-header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  var label = toggle.querySelector(".sr");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Menüyü kapat" : "Menüyü aç";
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // Menüde bulunulan bölümü işaretle
  var links = {};
  nav.querySelectorAll('a[href^="#"]:not(.btn)').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (en.target.classList.contains("hero")) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("is-active"); });
          return;
        }
        if (!links[en.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle("is-active", k === en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    var heroEl = document.querySelector(".hero");
    if (heroEl) io.observe(heroEl);
  }

  // Year
  var y = document.getElementById("yil");
  if (y) y.textContent = new Date().getFullYear();

  // Form -> WhatsApp with a prefilled message
  var form = document.getElementById("on-gorusme");
  function check(input, errId, ok) {
    var err = document.getElementById(errId);
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    if (ok) input.removeAttribute("aria-describedby"); else input.setAttribute("aria-describedby", errId);
    err.hidden = ok;
    return ok;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ad = form.ad, tel = form.tel;
    var okAd = check(ad, "ad-err", ad.value.trim().length > 1);
    var okTel = check(tel, "tel-err", tel.value.replace(/\D/g, "").length >= 10);
    if (!okAd) { ad.focus(); return; }
    if (!okTel) { tel.focus(); return; }

    if (DEMO) {
      var note = form.querySelector(".form-note");
      note.textContent = "Bu bir demo sürümüdür. Form, site teslim edildiğinde çalışır.";
      note.classList.add("demo-msg");
      return;
    }

    var lines = [
      "Merhaba ÇEDA, ücretsiz ön görüşme almak istiyorum.",
      "",
      "Ad soyad: " + ad.value.trim(),
      "Telefon: " + tel.value.trim(),
      "Çocuğun yaşı: " + form.yas.value,
      "Konu: " + form.konu.value
    ];
    if (form.not.value.trim()) lines.push("Not: " + form.not.value.trim());
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
})();
