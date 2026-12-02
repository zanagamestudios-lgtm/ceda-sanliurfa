(function () {
  var WA = "905304278163";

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
