(function () {
  var cfg = window.SITE_CONFIG || {};

  /* ---------- Phone and fax numbers from site-config.js ---------- */
  var numbers = { office: cfg.officePhone, counseling: cfg.counselingPhone, fax: cfg.fax, counselingFax: cfg.counselingFax };
  document.querySelectorAll("[data-number]").forEach(function (el) {
    var n = numbers[el.getAttribute("data-number")];
    if (n) el.textContent = n;
  });
  document.querySelectorAll("[data-tel]").forEach(function (a) {
    var digits = (numbers[a.getAttribute("data-tel")] || "").replace(/\D/g, "");
    if (digits.length === 10) a.href = "tel:+1" + digits;
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("nav-open", !open);
    });
  }

  /* ---------- Toast for links that aren't set up yet ---------- */
  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 4200);
  }

  function wire(selector, url, pendingMsg) {
    document.querySelectorAll(selector).forEach(function (a) {
      if (url) {
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.href = "#";
        a.addEventListener("click", function (e) {
          e.preventDefault();
          toast(pendingMsg);
        });
      }
    });
  }

  wire("[data-portal-link]", cfg.portalUrl,
    "Our patient portal link is coming soon. Please call " + (cfg.officePhone || "our office") + " for help.");

  wire("[data-fullscript-link]", cfg.fullscriptUrl,
    "Our supplement store link is coming soon. Please call " + (cfg.officePhone || "our office") + " for help.");

  /* ---------- Holiday closures from site-config.js ---------- */
  (function () {
    var list = cfg.holidayClosures || [];
    var now = new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var today = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
    if (!list.length || (cfg.holidayNoticeFrom && today < cfg.holidayNoticeFrom)) return;
    var upcoming = list.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var asDate = function (s) { var p = s.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); };
    var dayText = function (dt) { return DAYS[dt.getDay()] + ", " + MONTHS[dt.getMonth()] + " " + dt.getDate(); };
    var iso = function (dt) { return dt.getFullYear() + "-" + pad(dt.getMonth() + 1) + "-" + pad(dt.getDate()); };

    // Keep every date listed until N business days (Mon–Fri, not a closed day)
    // after the last closure, so callers can see why a reply took longer.
    var closed = {};
    upcoming.forEach(function (h) { closed[h.date] = true; });
    var keep = cfg.holidayNoticeBusinessDaysAfter == null ? 3 : cfg.holidayNoticeBusinessDaysAfter;
    var lastDay = asDate(upcoming[upcoming.length - 1].date);
    while (keep > 0) {
      lastDay.setDate(lastDay.getDate() + 1);
      var wd = lastDay.getDay();
      if (wd !== 0 && wd !== 6 && !closed[iso(lastDay)]) keep--;
    }
    if (today > iso(lastDay)) return;

    // Group back-to-back days: "Christmas Eve & Christmas Day (Thu, Dec 24 – Fri, Dec 25)"
    var groups = [];
    upcoming.forEach(function (h) {
      var dt = asDate(h.date), g = groups[groups.length - 1];
      if (g && Math.round((dt - g.end) / 86400000) === 1) { g.end = dt; g.names.push(h.name); }
      else groups.push({ start: dt, end: dt, names: [h.name] });
    });
    var parts = groups.map(function (g) {
      var md = function (dt) { return MONTHS[dt.getMonth()] + " " + dt.getDate(); };
      var short = g.start === g.end ? md(g.start)
        : g.start.getMonth() === g.end.getMonth() ? md(g.start) + "–" + g.end.getDate()
        : md(g.start) + " – " + md(g.end);
      return {
        names: g.names.join(" & "),
        when: g.start === g.end ? dayText(g.start) : dayText(g.start) + " – " + dayText(g.end),
        short: short
      };
    });

    // Full sentence on larger screens, short dates-only line on phones.
    var bar = document.createElement("div");
    bar.className = "holiday-notice";
    bar.setAttribute("role", "note");
    bar.innerHTML = '<div class="container"><strong>Holiday closures:</strong> ' +
      '<span class="holiday-notice__long">' +
      parts.map(function (p) { return p.names + " (" + p.when + ")"; }).join(" and ") + ".</span>" +
      '<span class="holiday-notice__short">' +
      parts.map(function (p) { return p.short; }).join(" & ") + ".</span></div>";
    var topbar = document.querySelector(".topbar");
    if (topbar) topbar.parentNode.insertBefore(bar, topbar);

    document.querySelectorAll(".hours-table").forEach(function (t) {
      var ul = document.createElement("ul");
      ul.className = "holiday-hours";
      ul.innerHTML = '<li class="holiday-hours__title">Holiday closures</li>' + parts.map(function (p) {
        return "<li><span>" + p.names + "</span><span>" + p.when + "</span></li>";
      }).join("");
      t.parentNode.insertBefore(ul, t.nextSibling);
    });
  })();

  /* ---------- Weave Text Connect chat bubble ---------- */
  if (cfg.weaveTextConnectSrc) {
    var s = document.createElement("script");
    s.src = cfg.weaveTextConnectSrc;
    s.defer = true;
    document.head.appendChild(s);
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
