<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>How it Works — domendomen</title>
    <meta
      name="description"
      content="Learn how domendomen surfaces practice-only social casino-style demos without real-money features."
    />
    <link rel="icon" href="favicon.svg" type="image/svg+xml" />
    <script src="assets/js/consent-head.js"></script>
    <link rel="stylesheet" href="assets/css/main.css" />
  </head>
  <body>
    <div class="dm-top-disclaimer" role="note">
      <p>
        <strong>18+ only.</strong> domendomen.com never collects stakes or pays
        prizes in rupees or foreign currency.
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
          <a href="how-it-works.php" aria-current="page">How it Works</a>
          <a href="games.php">Games</a>
          <a href="about-us.php">About Us</a>
        </nav>
      </div>
    </header>

    <main class="dm-main" id="main">
      <header class="dm-page-hero">
        <div class="dm-wrap">
          <h1 class="dm-page-title">How domendomen works</h1>
          <p class="dm-page-intro">
            We route you to branded practice shells while keeping our own pages
            free of wallets or cashier flows.
          </p>
        </div>
      </header>

      <section class="dm-section">
        <div class="dm-wrap dm-prose">
          <h2>1. Age gate</h2>
          <p>
            The first visit launches a modal asking you to self-certify as 18+.
            We store a lightweight browser flag so you are not interrupted on
            every refresh.
          </p>

          <h2>2. Curated embeds</h2>
          <p>
            Game studios publish iframe endpoints for demo sessions. domendomen
            wraps them inside responsive containers so controls remain reachable
            on phones common across Indian metros.
          </p>

          <h2>3. Imaginary balances</h2>
          <p>
            Coins, gems, or meters rendered inside third-party frames exist
            purely for thematic feedback. They cannot be withdrawn, transferred,
            or redeemed through domendomen.
          </p>

          <h2>4. Transparency layers</h2>
          <p>
            Duplicate disclaimers appear above the header, beside sensitive
            modules, and inside the footer so expectations stay aligned even if
            you deep-link.
          </p>

          <h2>5. Privacy posture</h2>
          <p>
            We minimise data collection on our origin. Analytics or storage
            specifics are outlined in the Privacy Policy.
          </p>

          <h2>6. Responsible exit cues</h2>
          <p>
            If you need to leave quickly, close the tab — no balance
            reconciliation is required.
          </p>

          <p style="margin-top: 2rem">
            <a class="dm-btn dm-btn--primary" href="games.php"
              >Open the Games hub</a
            >
          </p>
        </div>
      </section>

      <div class="dm-top-disclaimer" role="note" style="background: #123237">
        <p>
          <strong>Reminder:</strong> Regional restrictions may apply even for
          practice modes — comply with applicable law.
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
