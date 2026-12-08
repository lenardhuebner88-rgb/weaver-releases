/* Weaver release site. Plain script, no dependencies. */
(function () {
  "use strict";

  var REPO = "https://github.com/lenardhuebner88-rgb/weaver-releases";
  var MANIFEST = "https://raw.githubusercontent.com/lenardhuebner88-rgb/weaver-releases/refs/heads/channels/stable/latest.json";
  var DOWNLOAD_PREFIX = REPO + "/releases/download/";
  var LATEST = REPO + "/releases/latest";
  var STORE_KEY = "weaver-lang";

  var TEXT = {
    en: {
      title: "Weaver: start coding agents on your PC, steer them from your phone",
      description: "Weaver puts Claude, Codex, Grok, Devin and Antigravity into one calm workspace on Windows 11. It runs on your own PC with the subscriptions you already pay for and reaches your Android phone over your private tailnet. Early Preview.",
      copied: "Copied",
      copyFailed: "Select the text and copy it by hand",
      copiedStatus: "Copied to the clipboard",
      demo: "Watch the demo",
      close: "Close",
      channel: "stable"
    },
    de: {
      title: "Weaver: Coding-Agenten am PC starten, vom Handy steuern",
      description: "Weaver bringt Claude, Codex, Grok, Devin und Antigravity in einen ruhigen Arbeitsplatz unter Windows 11. Es läuft auf deinem eigenen PC mit den Abos, die du schon bezahlst, und erreicht dein Android-Handy über dein privates Tailnet. Early Preview.",
      copied: "Kopiert",
      copyFailed: "Text markieren und von Hand kopieren",
      copiedStatus: "In die Zwischenablage kopiert",
      demo: "Demo ansehen",
      close: "Schließen",
      channel: "stable"
    }
  };

  var root = document.documentElement;
  var release = { live: false, version: "", url: LATEST, pubDate: null, state: "loading" };

  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }
  function lang() { return root.lang === "de" ? "de" : "en"; }
  function both(en, de) { return '<span lang="en">' + en + '</span><span lang="de">' + de + "</span>"; }

  /* Language */
  function applyLang(next, persist) {
    var value = next === "de" ? "de" : "en";
    root.lang = value;
    if (persist) {
      try { localStorage.setItem(STORE_KEY, value); } catch (e) { /* private mode: keep the choice for this visit */ }
    }
    $$("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set-lang") === value));
    });
    document.title = TEXT[value].title;
    var description = $('meta[name="description"]');
    if (description) description.setAttribute("content", TEXT[value].description);
    $$("img[data-alt-en]").forEach(function (img) {
      img.alt = img.getAttribute("data-alt-" + value) || img.alt;
    });
    var close = $("[data-video-close]");
    if (close) close.setAttribute("aria-label", TEXT[value].close);
    renderRelease();
  }

  $$("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () { applyLang(button.getAttribute("data-set-lang"), true); });
  });

  /* Release: version, file and date come from the signed update manifest of the stable channel. */
  function renderRelease() {
    $$("[data-download]").forEach(function (a) { a.href = release.url; });
    $$("[data-version]").forEach(function (el) {
      var isChip = el.hasAttribute("data-version-chip");
      if (release.live) {
        el.textContent = release.version;
        el.hidden = false;
      } else if (release.state === "fallback") {
        if (isChip) { el.hidden = true; } else { el.textContent = TEXT[lang()].channel; }
      }
    });
    var box = $("[data-release]");
    if (box) box.setAttribute("data-state", release.state);
    var file = $("[data-filename]");
    if (file && release.live) {
      try { file.textContent = decodeURIComponent(release.url.split("/").pop() || ""); } catch (e) { /* keep the neutral name */ }
    }
    var wrap = $("[data-pubdate-wrap]");
    var time = $("[data-pubdate]");
    if (wrap && time) {
      if (release.live && release.pubDate) {
        time.dateTime = release.pubDate.toISOString();
        time.textContent = new Intl.DateTimeFormat(lang() === "de" ? "de-DE" : "en-GB", {
          day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
        }).format(release.pubDate);
        wrap.hidden = false;
      } else {
        wrap.hidden = true;
      }
    }
  }

  function loadRelease() {
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 6000);
    return fetch(MANIFEST, { cache: "no-store", signal: controller ? controller.signal : undefined })
      .then(function (response) {
        if (!response.ok) throw new Error("manifest " + response.status);
        return response.json();
      })
      .then(function (data) {
        var version = data && typeof data.version === "string" ? data.version.trim() : "";
        var target = data && data.platforms && data.platforms["windows-x86_64"];
        var url = target && typeof target.url === "string" ? target.url.trim() : "";
        if (!/^\d{4}\.\d{3,4}\.\d+$/.test(version)) throw new Error("manifest version");
        if (url.indexOf(DOWNLOAD_PREFIX) !== 0 || !/\.exe$/i.test(url)) throw new Error("manifest url");
        var date = data.pub_date ? new Date(data.pub_date) : null;
        release = {
          live: true, version: version, url: url, state: "live",
          pubDate: date && !isNaN(date.getTime()) ? date : null
        };
      })
      .catch(function () {
        release = { live: false, version: "", url: LATEST, pubDate: null, state: "fallback" };
      })
      .then(function () {
        clearTimeout(timer);
        renderRelease();
        root.setAttribute("data-release-state", release.state);
      });
  }

  /* Copy buttons */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(area);
      if (ok) { resolve(); } else { reject(new Error("copy")); }
    });
  }

  $$("[data-copy]").forEach(function (button) {
    var source = $("[data-copy-text]", button.parentNode);
    var label = $("[data-copy-label]", button);
    var status = $("[data-copy-status]");
    if (!source || !label) return;
    var original = label.innerHTML;
    var reset = null;
    button.addEventListener("click", function () {
      var done = function (ok) {
        label.innerHTML = ok ? both(TEXT.en.copied, TEXT.de.copied) : both(TEXT.en.copyFailed, TEXT.de.copyFailed);
        button.classList.toggle("is-done", ok);
        if (status) status.textContent = ok ? TEXT[lang()].copiedStatus : TEXT[lang()].copyFailed;
        clearTimeout(reset);
        reset = setTimeout(function () {
          label.innerHTML = original;
          button.classList.remove("is-done");
          if (status) status.textContent = "";
        }, 2200);
      };
      copyText(source.textContent.trim()).then(function () { done(true); }, function () { done(false); });
    });
  });

  /* Tabs */
  $$("[data-tabs]").forEach(function (group) {
    var tabs = $$('[role="tab"]', group);
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });
    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        select(next, true);
      });
    });
    select(0, false);
  });

  /* Demo video: put a URL into data-src on the [data-demo] button and it switches on. */
  (function () {
    var button = $("[data-demo]");
    var dialog = $("[data-video-dialog]");
    var frame = $("[data-video-frame]");
    var src = button ? (button.getAttribute("data-src") || "").trim() : "";
    if (!button || !dialog || !frame || !/^https?:\/\/|^assets\//.test(src)) return;
    var label = $("[data-demo-label]", button);
    if (label) label.innerHTML = both(TEXT.en.demo, TEXT.de.demo);
    button.disabled = false;

    function stop() { frame.textContent = ""; }
    button.addEventListener("click", function () {
      var node;
      if (/\.(mp4|webm)(\?.*)?$/i.test(src)) {
        node = document.createElement("video");
        node.controls = true;
        node.autoplay = true;
        node.playsInline = true;
      } else {
        node = document.createElement("iframe");
        node.allow = "autoplay; fullscreen; picture-in-picture";
        node.title = "Weaver demo";
      }
      node.src = src;
      stop();
      frame.appendChild(node);
      if (typeof dialog.showModal === "function") { dialog.showModal(); } else { window.open(src, "_blank", "noopener"); }
    });
    dialog.addEventListener("close", stop);
    dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
    var close = $("[data-video-close]");
    if (close) close.addEventListener("click", function () { dialog.close(); });
  })();

  /* Nav: hairline once the page moves, compact download once the hero button is out of sight. */
  (function () {
    var nav = $("[data-nav]");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var get = $("[data-nav-get]");
    var act = $("[data-hero-act]");
    if (!get || !act || typeof IntersectionObserver !== "function") return;
    new IntersectionObserver(function (entries) {
      var show = !entries[0].isIntersecting;
      nav.classList.toggle("has-get", show);
      get.tabIndex = show ? 0 : -1;
      if (show) { get.removeAttribute("aria-hidden"); } else { get.setAttribute("aria-hidden", "true"); }
    }, { rootMargin: "-" + nav.offsetHeight + "px 0px 0px 0px" }).observe(act);
  })();

  applyLang(lang(), false);
  loadRelease();
})();
