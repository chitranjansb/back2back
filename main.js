const navbarHTML = `
  <nav class="navbar">
    <div class="logo">
      <a href="index.html">
        <div class="logo-text">BACK 2 BACK</div>
        <span class="logo-tagline">enabling partner</span>
      </a>
    </div>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li class="dropdown">
        <a href="products.html">Products ▼</a>
        <div class="dropdown-content">
          <a href="batteries.html">Batteries</a>
          <a href="solar-panels.html">Solar Panels</a>
          <a href="inverters.html">Inverters</a>
        </div>
      </li>
      <li><a href="inventory.html">Inventory</a></li>
      <li><a href="updates.html">Updates</a></li>
      <li><a href="blogs.html">Blogs</a></li>
      <li><a href="contact.html" class="btn btn-primary" style="color: white; padding: 0.5rem 1.5rem;">Contact Us</a></li>
    </ul>
  </nav>
`;

const footerHTML = `
  <div class="footer-content">
    <div class="footer-section">
      <h3>Back 2 Back Distributions</h3>
      <p>Your enabling partner for sustainable energy, battery systems, and security solutions across the UAE and beyond.</p>
      <div style="margin-top: 1rem;">
        <strong>Group Companies:</strong><br>
        Zeus Power Trading LLC<br>
        One Electronics FZC<br>
        Lux Food & Beverages FZ-LLC
      </div>
    </div>
    <div class="footer-section">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="products.html">Products</a></li>
        <li><a href="inventory.html">Inventory</a></li>
        <li><a href="blogs.html">Blogs</a></li>
      </ul>
    </div>
    <div class="footer-section">
      <h3>Contact Info</h3>
      <p><strong>Pravin Singh Bhati</strong><br>Head of Sales / G.M.</p>
      <p>📧 info@luiuae.com<br>📧 psb@back2back.ae</p>
      <p>📞 00971 (0)56 397 3104<br>📞 00971 (0)52 187 3836</p>
      <p>📍 UAE, Dubai, Al Shoula Bldg, Block-E, Office#18, 2nd Floor</p>
    </div>
  </div>
  <div class="footer-bottom">
    &copy; ${new Date().getFullYear()} Back 2 Back Distributions. All Rights Reserved. <br>
    www.back2back.ae | www.luiuae.com
  </div>
`;

document.addEventListener('DOMContentLoaded', () => {
  const navContainer = document.getElementById('navbar-container');
  if (navContainer) navContainer.innerHTML = navbarHTML;

  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) footerContainer.innerHTML = footerHTML;

  // Highlight active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
});
