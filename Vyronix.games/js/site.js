(function () {
  "use strict";

  if (!document.querySelector(".site-bg")) {
    var bg = document.createElement("div");
    bg.className = "site-bg";
    bg.setAttribute("aria-hidden", "true");
    bg.innerHTML =
      '<div class="site-bg__mesh"></div>' +
      '<div class="site-bg__grain"></div>' +
      '<span class="site-bg__orb site-bg__orb--a"></span>' +
      '<span class="site-bg__orb site-bg__orb--b"></span>' +
      '<span class="site-bg__orb site-bg__orb--c"></span>' +
      '<span class="site-bg__ring site-bg__ring--1"></span>' +
      '<span class="site-bg__ring site-bg__ring--2"></span>' +
      '<span class="site-bg__spark site-bg__spark--1"></span>' +
      '<span class="site-bg__spark site-bg__spark--2"></span>' +
      '<span class="site-bg__spark site-bg__spark--3"></span>' +
      '<span class="site-bg__spark site-bg__spark--4"></span>' +
      '<span class="site-bg__spark site-bg__spark--5"></span>';
    document.body.insertBefore(bg, document.body.firstChild);
  }

  var ageGate = document.getElementById("age-gate");
  var ageSlider = document.getElementById("age-slider");
  var ageEnter = document.getElementById("age-enter");
  var ageHint = document.getElementById("age-hint");
  var storageKey = "vyronix_age_ok_2026";

  if (ageGate && ageSlider && ageEnter) {
    if (localStorage.getItem(storageKey) === "1") {
      ageGate.classList.add("is-hidden");
    }

    function syncSlider() {
      var ready = Number(ageSlider.value) >= 100;
      ageEnter.disabled = !ready;
      if (ageHint) {
        ageHint.textContent = ready
          ? "Confirmed — enter Vyronix.games."
          : "Slide all the way right (100%).";
      }
    }

    ageSlider.addEventListener("input", syncSlider);
    syncSlider();

    ageEnter.addEventListener("click", function () {
      if (Number(ageSlider.value) < 100) return;
      localStorage.setItem(storageKey, "1");
      ageGate.classList.add("is-hidden");
    });
  }

  document.querySelectorAll(".tab-rail").forEach(function (rail) {
    var buttons = rail.querySelectorAll(".tab-trigger");
    var wrap = rail.closest(".tab-shell");
    if (!wrap) return;
    var panels = wrap.querySelectorAll(".tab-pane");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-tab");

        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });

        panels.forEach(function (panel) {
          var match = panel.getAttribute("data-panel") === target;
          panel.classList.toggle("is-active", match);
          panel.hidden = !match;
        });
      });
    });
  });

  document.querySelectorAll(".faq-row button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".faq-row");
      var open = row.classList.contains("is-open");
      row.classList.toggle("is-open", !open);
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });

  var gameModal = document.getElementById("game-modal");
  var gameFrame = document.getElementById("game-frame");
  var gameModalTitle = document.getElementById("game-modal-title");
  var gameModalClose = document.getElementById("game-modal-close");
  var gameModalBackdrop = document.getElementById("game-modal-backdrop");

  function closeGameModal() {
    if (!gameModal || !gameFrame) return;
    gameModal.classList.add("is-hidden");
    gameFrame.src = "";
    document.body.style.overflow = "";
  }

  function openGameModal(src, title) {
    if (!gameModal || !gameFrame) return;
    if (gameModalTitle) gameModalTitle.textContent = title || "Demo";
    gameFrame.src = src;
    gameModal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
    if (gameModalClose) gameModalClose.focus();
  }

  document.querySelectorAll("[data-game-src]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var src = trigger.getAttribute("data-game-src");
      var title = trigger.getAttribute("data-game-title") || "Demo";
      if (src) openGameModal(src, title);
    });
  });

  if (gameModalClose) gameModalClose.addEventListener("click", closeGameModal);
  if (gameModalBackdrop) gameModalBackdrop.addEventListener("click", closeGameModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && gameModal && !gameModal.classList.contains("is-hidden")) {
      closeGameModal();
    }
  });

  document.querySelectorAll("[data-stills]").forEach(function (root) {
    var slides = root.querySelectorAll(".stills-slide");
    var dots = root.querySelectorAll(".stills-dot");
    var prev = root.querySelector(".stills-nav--prev");
    var next = root.querySelector(".stills-nav--next");
    var idx = 0;
    var touchX = 0;

    if (!slides.length) return;

    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === idx);
      });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === idx);
        d.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }

    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { go(i); });
    });

    root.addEventListener("touchstart", function (ev) {
      touchX = ev.changedTouches[0].screenX;
    }, { passive: true });

    root.addEventListener("touchend", function (ev) {
      var d = ev.changedTouches[0].screenX - touchX;
      if (Math.abs(d) < 40) return;
      go(d > 0 ? idx - 1 : idx + 1);
    }, { passive: true });
  });
})();
