<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>About Us — domendomen</title>
    <meta
      name="description"
      content="domendomen crafts calm social casino-style landing experiences for adults in India — practice play only."
    />
    <link rel="icon" href="favicon.svg" type="image/svg+xml" />
    <script src="assets/js/consent-head.js"></script>
    <link rel="stylesheet" href="assets/css/main.css" />
  </head>
  <body>
    <div class="dm-top-disclaimer" role="note">
      <p>
        <strong>18+ only.</strong> We celebrate playful interfaces — not fiscal
        risk. domendomen never moves real money.
      </p>
    </div>

    <header class="dm-site-header">
      <div class="dm-header-inner">
        <a class="dm-brand" href="index.php">
          <img src="favicon.svg" width="40" height="40" alt="" />
          <span>domendomen</span>
        </a>
        <nav class="dm-nav" aria-label="Primary">
          <a href="index.php">Home</a>
          <a href="how-it-works.php">How it Works</a>
          <a href="games.php">Games</a>
          <a href="about-us.php" aria-current="page">About Us</a>
        </nav>
      </div>
    </header>

    <main class="dm-main" id="main">
      <header class="dm-page-hero">
        <div class="dm-wrap">
          <h1 class="dm-page-title">About domendomen</h1>
          <p class="dm-page-intro">
            We are a publishing shell around licensed-looking practice demos —
            obsessed with legibility, generous spacing, and blunt disclaimers.
          </p>
        </div>
      </header>

      <section class="dm-section">
        <div class="dm-wrap dm-prose">
          <h2>Mission</h2>
          <p>
            Offer adults across India a trustworthy pit-stop for social casino
            aesthetics without blending them into payment rails.
          </p>

          <h2>Editorial lens</h2>
          <p>
            Copy is written in English for clarity, while shipping addresses and
            compliance cues reflect Indian contexts you requested.
          </p>

          <h2>Independence</h2>
          <p>
            Game studios retain ownership of their mathematics and artwork.
            domendomen supplies framing, routing, and visitor education only.
          </p>

          <h2>Contact</h2>
          <p>
            Reach us through
            <a href="mailto:hello@domendomen.com">hello@domendomen.com</a> or
            <a href="tel:+918069554412">+91 80 6955 4412</a>.
          </p>
        </div>
      </section>

      <div class="dm-top-disclaimer" role="note" style="background: #123237">
        <p>
          <strong>Reminder:</strong> domendomen.com is unrelated to any
          land-based or online gambling licensee unless expressly stated in
          writing.
        </p>
      </div>
    </main>

    <footer class="dm-site-footer">
      <div class="dm-footer-grid">
        <div class="dm-footer-brand">
          <img src="favicon.svg" width="44" height="44" alt="" />
          <div>
            <strong>domendomen</strong>
            <div class="dm-badge-18" title="Adults only">18+</div>
            <p class="dm-footer-meta" style="margin-top: 0.75rem">
              Social-style entertainment hub operated for visitors in India.
              English interface.
            </p>
          </div>
        </div>
        <div>
          <p style="margin: 0 0 0.5rem; color: #fff; font-weight: 600">
            Explore
          </p>
          <div class="dm-footer-links">
            <a href="how-it-works.php">How it Works</a>
            <a href="games.php">Games</a>
            <a href="index.php#faq">FAQ</a>
            <a href="about-us.php">About Us</a>
          </div>
        </div>
        <div class="dm-footer-meta">
          <p style="margin: 0 0 0.35rem; color: #fff; font-weight: 600">
            Contact
          </p>
          <address>
            Unit 214, Prestige Technostar,<br />
            Kadubeesanahalli, Bengaluru,<br />
            Karnataka 560103, India
          </address>
          <p style="margin: 0">
            <a href="tel:+918069554412">+91 80 6955 4412</a><br /><a
              href="mailto:hello@domendomen.com"
              >hello@domendomen.com</a
            >
          </p>
          <div class="dm-footer-links" style="margin-top: 1rem">
            <a href="privacy-policy.php">Privacy Policy</a>
            <a href="terms-of-use.php">Terms of Use</a>
          </div>
        </div>
      </div>
      <div class="dm-footer-bottom">
        <p>© <span id="y"></span> domendomen.com — All rights reserved.</p>
        <p>
          domendomen is not a gambling operator. Practice games are supplied by
          third-party studios and may change availability without notice.
        </p>
      </div>
    </footer>

    <div
      id="age-gate"
      class="dm-age-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
    >
      <div class="dm-age-dialog">
        <h2 id="age-title">Age verification</h2>
        <p>
          domendomen hosts adult-oriented social casino-style entertainment with
          no real-money play. Please confirm you are 18 or older.
        </p>
        <div class="dm-age-actions">
          <button type="button" class="dm-btn dm-btn--primary" data-age-confirm>
            I am 18 or older
          </button>
          <button
            type="button"
            class="dm-btn dm-btn--outline"
            data-age-deny
            style="border-color: #cbd5d5; color: #334448"
          >
            Exit
          </button>
        </div>
        <p class="dm-age-note">
          By entering you agree to our disclaimers and acknowledge that
          domendomen does not facilitate wagering with real currency.
        </p>
      </div>
    </div>

    <script src="assets/js/main.js"></script>
    <script>
      document.getElementById("y").textContent = new Date().getFullYear();
    </script>
  </body>
</html>
