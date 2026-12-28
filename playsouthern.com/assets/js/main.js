(function () {
  var STORAGE_KEY = "domendomen_age_verified";
  var COOKIE_KEY = "domendomen_cookie_consent";
  var COOKIE_MAX_AGE = 31536000;

  var GAME_MAP = {
    slashimi: {
      title: "Slashimi",
      src:
        "https://asccw.playngonetwork.com/Casino/IframedView?pid=2&lang=en_US&practice=1&channel=desktop&div=flashobject&width=100%25&height=100%25&user=&password=&ctx=&demo=2&brand=&lobby=&rccurrentsessiontime=0&rcintervaltime=0&rcaccounthistoryurl=&rccontinueurl=&rcexiturl=&rchistoryurlmode=&autoplaylimits=0&autoplayreset=0&callback=flashCallback&rcmga=&resourcelevel=0&hasjackpots=False&country=&pauseplay=&playlimit=&selftest=&sessiontime=&gid=slashimi",
    },
    boatbonanza: {
      title: "Boat Bonanza",
      src:
        "https://asccw.playngonetwork.com/Casino/IframedView?pid=2&gid=boatbonanza&lang=en_US&practice=1&channel=desktop&div=flashobject&width=100%25&height=100%25&user=&password=&ctx=&demo=2&brand=&lobby=&rccurrentsessiontime=0&rcintervaltime=0&rcaccounthistoryurl=&rccontinueurl=&rcexiturl=&rchistoryurlmode=&autoplaylimits=0&autoplayreset=0&callback=flashCallback&rcmga=&resourcelevel=0&hasjackpots=False&country=&pauseplay=&playlimit=&selftest=&sessiontime=&coreweburl=https%3A%2F%2Fasccw.playngonetwork.com%2F&showpoweredby=True",
    },
    tombofgold: {
      title: "Tomb of Gold",
      src:
        "https://asccw.playngonetwork.com/Casino/IframedView?pid=2&lang=en_US&practice=1&channel=desktop&div=flashobject&width=100%25&height=100%25&user=&password=&ctx=&demo=2&brand=&lobby=&rccurrentsessiontime=0&rcintervaltime=0&rcaccounthistoryurl=&rccontinueurl=&rcexiturl=&rchistoryurlmode=&autoplaylimits=0&autoplayreset=0&callback=flashCallback&rcmga=&resourcelevel=0&hasjackpots=False&country=&pauseplay=&playlimit=&selftest=&sessiontime=&gid=tombofgold",
    },
    riseofolympus: {
      title: "Rise of Olympus",
      src:
        "https://asccw.playngonetwork.com/casino/PlayMobile?pid=2&gid=riseofolympusmobile&lang=en_GB&server=&practice=1",
    },
    riseofmerlin: {
      title: "Rise of Merlin",
      src:
        "https://asccw.playngonetwork.com/casino/PlayMobile?pid=2&gid=riseofmerlinmobile&lang=en_GB&server=&practice=1",
    },
  };

  function hasAgeConsent() {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") return true;
    } catch (err) {}
    return /(?:^|; )dm_age=1(?:;|$)/.test(document.cookie);
  }

  function hasCookieBannerConsent() {
    try {
      if (localStorage.getItem(COOKIE_KEY) === "1") return true;
    } catch (err) {}
    return /(?:^|; )dm_ck=1(?:;|$)/.test(document.cookie);
  }

  function persistAgeConsent() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch (err) {}
    document.cookie =
      "dm_age=1; path=/; max-age=" + COOKIE_MAX_AGE + "; SameSite=Lax";
    document.documentElement.classList.add("dm-consent-age");
  }

  function persistCookieBannerConsent() {
    try {
      localStorage.setItem(COOKIE_KEY, "1");
    } catch (err) {}
    document.cookie =
      "dm_ck=1; path=/; max-age=" + COOKIE_MAX_AGE + "; SameSite=Lax";
    document.documentElement.classList.add("dm-consent-cookie");
  }

  function closeAgeGate() {
    var overlay = document.getElementById("age-gate");
    if (!overlay) return;
    overlay.setAttribute("aria-hidden", "true");
    overlay.hidden = true;
    document.documentElement.classList.remove("dm-age-lock");
    document.documentElement.classList.add("dm-consent-age");
  }

  function openAgeGate() {
    var overlay = document.getElementById("age-gate");
    if (!overlay) return;
    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("dm-age-lock");
    document.documentElement.classList.remove("dm-consent-age");
    var btn = overlay.querySelector("[data-age-confirm]");
    if (btn) btn.focus();
  }

  if (hasAgeConsent()) {
    closeAgeGate();
  } else {
    openAgeGate();
  }

  var modalEl = document.getElementById("dm-game-modal");
  var iframeEl = document.getElementById("dm-game-modal-iframe");
  var titleEl = document.getElementById("dm-game-modal-title");

  function onModalEscape(ev) {
    if (ev.key === "Escape") closeGameModal();
  }

  function closeGameModal() {
    if (!modalEl || !iframeEl) return;
    modalEl.hidden = true;
    iframeEl.src = "about:blank";
    iframeEl.removeAttribute("srcdoc");
    document.documentElement.classList.remove("dm-game-modal-open");
    document.removeEventListener("keydown", onModalEscape);
  }

  function openGameModal(gameKey) {
    var meta = GAME_MAP[gameKey];
    if (!modalEl || !iframeEl || !meta || !titleEl) return;
    titleEl.textContent = meta.title;
    iframeEl.title = meta.title + " practice demo";
    iframeEl.src = meta.src;
    modalEl.hidden = false;
    document.documentElement.classList.add("dm-game-modal-open");
    document.addEventListener("keydown", onModalEscape);
    var closeBtn = modalEl.querySelector(".dm-game-modal__close");
    if (closeBtn && closeBtn.focus) closeBtn.focus();
  }

  function initCookieBanner() {
    if (hasCookieBannerConsent()) return;

    var aside = document.createElement("aside");
    aside.className = "dm-cookie-banner";
    aside.setAttribute("role", "dialog");
    aside.setAttribute("aria-label", "Cookies and storage");

    var inner = document.createElement("div");
    inner.className = "dm-cookie-banner__inner";

    var p = document.createElement("p");
    p.className = "dm-cookie-banner__text";
    p.innerHTML =
      "We use essential local storage and, where supported, cookies to remember your age check and choices. By accepting you agree to this limited use. See our <a href=\"privacy-policy.php\">Privacy Policy</a>.";

    var actions = document.createElement("div");
    actions.className = "dm-cookie-banner__actions";

    var accept = document.createElement("button");
    accept.type = "button";
    accept.className = "dm-btn dm-btn--primary dm-cookie-accept";
    accept.textContent = "Accept";

    accept.addEventListener("click", function () {
      persistCookieBannerConsent();
      aside.remove();
    });

    actions.appendChild(accept);
    inner.appendChild(p);
    inner.appendChild(actions);
    aside.appendChild(inner);
    document.body.appendChild(aside);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!(t && t.closest)) return;

    var confirmBtn = t.closest("[data-age-confirm]");
    if (confirmBtn) {
      e.preventDefault();
      persistAgeConsent();
      closeAgeGate();
      return;
    }

    var denyBtn = t.closest("[data-age-deny]");
    if (denyBtn) {
      e.preventDefault();
      window.location.href = "https://www.google.com/";
      return;
    }

    var playBtn = t.closest("[data-game-play]");
    if (playBtn) {
      e.preventDefault();
      var key = playBtn.getAttribute("data-game-play");
      if (key && GAME_MAP[key]) openGameModal(key);
      return;
    }

    if (t.closest("[data-game-modal-close]")) {
      e.preventDefault();
      closeGameModal();
    }
  });

  initCookieBanner();
})();
