(function () {
  var WA = "923290847765";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero frame settles once after load
  var hero = document.getElementById("heroFrame");
  if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add("set"); }, 150); });

  // Header: shadow on scroll, mobile menu
  var nav = document.getElementById("nav"), burger = document.getElementById("burger");
  function stuck() { nav.classList.toggle("stuck", scrollY > 8); }
  addEventListener("scroll", stuck, { passive: true }); stuck();
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  [].forEach.call(document.querySelectorAll("#menu a"), function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); });
  });

  // Features: even rows text from the left, picture from the right; odd rows swap
  [].forEach.call(document.querySelectorAll(".feat"), function (f, i) {
    f.querySelector(".ft").classList.add("rv", i % 2 ? "fr" : "fl");
    f.querySelector(".fm").classList.add("rv", i % 2 ? "fl" : "fr");
  });
  [".probs article", ".grid li", ".addons li"].forEach(function (s) {
    [].forEach.call(document.querySelectorAll(s), function (el, k) { el.classList.add("rv", "up"); el.style.setProperty("--d", (k % 4) * 0.08 + "s"); });
  });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }) : null;
  [].forEach.call(document.querySelectorAll(".rv"), function (el) { io ? io.observe(el) : el.classList.add("in"); });

  // Videos play only while on screen
  if ("IntersectionObserver" in window) {
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
      });
    }, { threshold: 0.25 });
    [].forEach.call(document.querySelectorAll(".feat video"), function (v) { vo.observe(v); });
  }

  // FAQ: starts with 4 questions, each first open adds more (3, then 2, then 2 ...)
  var items = [].slice.call(document.querySelectorAll("#faq-list details"));
  var opened = [], steps = [3, 2];
  function reveal(cnt) {
    items.filter(function (d) { return d.hidden; }).slice(0, cnt).forEach(function (d, k) {
      d.hidden = false; d.classList.add("new"); d.style.animationDelay = k * 90 + "ms";
    });
  }
  items.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open || opened.indexOf(d) > -1) return;
      opened.push(d); reveal(steps[opened.length - 1] || 2);
    });
  });

  // Demo form -> WhatsApp
  var form = document.getElementById("demoForm"), err = document.getElementById("err");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var name = (d.get("name") || "").trim(), phone = (d.get("phone") || "").replace(/[^\d+]/g, ""), rest = (d.get("rest") || "").trim();
    if (!name || phone.length < 10 || !rest) { err.textContent = "Please add your name, a valid phone number and your restaurant name."; return; }
    err.textContent = "";
    var msg = "Hi, I want a demo of Khuabiab System.\nName: " + name + "\nPhone: " + phone + "\nRestaurant: " + rest + "\nBranches: " + d.get("br");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
})();
