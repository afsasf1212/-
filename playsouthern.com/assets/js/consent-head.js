(function () {
  var html = document.documentElement;

  function ageOk() {
    try {
      if (localStorage.getItem("domendomen_age_verified") === "1") return true;
    } catch (e) {}
    return /(?:^|; )dm_age=1(?:;|$)/.test(document.cookie);
  }

  function cookieOk() {
    try {
      if (localStorage.getItem("domendomen_cookie_consent") === "1") return true;
    } catch (e) {}
    return /(?:^|; )dm_ck=1(?:;|$)/.test(document.cookie);
  }

  if (ageOk()) html.classList.add("dm-consent-age");
  if (cookieOk()) html.classList.add("dm-consent-cookie");
})();
