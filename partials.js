// Shared nav + footer — rendered into #nav-placeholder and #footer-placeholder
// on every page. Edit here to update across the whole site.

(function () {
  const page = location.pathname.split('/').pop() || 'index.html';

  const link = (href, label) =>
    `<a href="${href}"${page === href ? ' class="active"' : ''}>${label}</a>`;

  const nav = `
    <header class="nav">
      <div class="container nav-inner">
        <div class="hamburger"><span></span><span></span><span></span></div>
        <a href="index.html" class="brand-logo">
          <img src="Gray_financial_logo.png" alt="Gray Financial Solutions" style="height:70px; width:auto; display:block;" />
        </a>
        <nav class="nav-links">
          ${link('index.html', 'Home')}
          ${link('about.html', 'About')}
          ${link('services.html', 'Services')}
          ${link('mentorship.html', 'Mentorship')}
          ${link('contact.html', 'Contact')}
        </nav>
      </div>
    </header>
  `;

  const footer = `
    <footer>
      <div class="container">
        <div class="footer-logo">
          <img src="Gray_financial_logo.png" alt="Gray Financial Solutions" style="height:90px; width:auto; display:block; margin:0 auto;" />
        </div>
        <div class="info">
          <strong style="color:#fff;">Business Hours:</strong><br/>
          Monday – Friday: 10:00 AM – 5:00 PM<br/>
          <a href="mailto:info@grayfinancialsolutions.org">info@grayfinancialsolutions.org</a><br/>
          <a href="tel:7088821478">708-882-1478</a>
        </div>
        <div class="socials">
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.9.9 1.4.2.4.3 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.9.7-1.4.9-.4.2-1 .3-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.9-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.9-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 2c-3.1 0-3.5 0-4.7.1-1 .1-1.6.2-2 .3-.5.2-.8.4-1.2.8-.4.4-.6.7-.8 1.2-.1.3-.3.9-.3 2-.1 1.1-.1 1.5-.1 4.7s0 3.5.1 4.7c.1 1 .2 1.6.3 2 .2.5.4.8.8 1.2.4.4.7.6 1.2.8.3.1.9.3 2 .3 1.1.1 1.5.1 4.7.1s3.5 0 4.7-.1c1-.1 1.6-.2 2-.3.5-.2.8-.4 1.2-.8.4-.4.6-.7.8-1.2.1-.3.3-.9.3-2 .1-1.1.1-1.5.1-4.7s0-3.5-.1-4.7c-.1-1-.2-1.6-.3-2-.2-.5-.4-.8-.8-1.2-.4-.4-.7-.6-1.2-.8-.3-.1-.9-.3-2-.3-1.2-.1-1.6-.1-4.7-.1zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.3-3.3a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5H15c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0022 12z"/></svg>
          </a>
        </div>
        <div class="footer-bottom">
          2026 Gray Financial Solutions. All Rights Reserved.
        </div>
      </div>
    </footer>
  `;

  const navSlot = document.getElementById('nav-placeholder');
  const footSlot = document.getElementById('footer-placeholder');
  if (navSlot) navSlot.outerHTML = nav;
  if (footSlot) footSlot.outerHTML = footer;
})();
