// components/navbar.js
class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        :host {
          display: block;
        }
        
        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          transition: all 0.3s ease;
          padding: 1rem 0;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        nav.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }
        
        nav.dark-mode {
          background: rgba(15, 23, 42, 0.95);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          text-decoration: none;
          font-family: 'Playfair Display', Georgia, serif;
        }
        
        nav.scrolled .logo {
          color: #1e3a8a;
        }
        
        nav.dark-mode .logo {
          color: white;
        }
        
        .logo-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(135deg, #d946ef, #3b82f6);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }
        
        .nav-links {
          display: none;
          align-items: center;
          gap: 2rem;
        }
        
        @media (min-width: 1024px) {
          .nav-links {
            display: flex;
          }
        }
        
        .nav-links a {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.2s;
          position: relative;
          font-family: 'Inter', sans-serif;
        }
        
        nav.scrolled .nav-links a {
          color: #475569;
        }
        
        nav.dark-mode .nav-links a {
          color: rgba(255, 255, 255, 0.9);
        }
        
        .nav-links a:hover {
          color: #d946ef;
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #d946ef;
          transition: width 0.3s;
        }
        
        .nav-links a:hover::after {
          width: 100%;
        }
        
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .theme-toggle {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        
        nav.scrolled .theme-toggle {
          background: #f1f5f9;
          color: #475569;
        }
        
        nav.dark-mode .theme-toggle {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        .theme-toggle:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.05);
        }
        
        .theme-toggle.dark-mode {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        .theme-toggle.light-mode {
          background: #f1f5f9;
          color: #475569;
        }
        
        .cta-button {
          display: none;
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #d946ef, #a855f7);
          color: white;
          text-decoration: none;
          font-weight: 600;
          border-radius: 9999px;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(217, 70, 239, 0.3);
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
        }
        
        @media (min-width: 768px) {
          .cta-button {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
          }
        }
        
        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(217, 70, 239, 0.4);
        }
        
        .mobile-menu-btn {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 0.5rem;
          border: none;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        
        nav.scrolled .mobile-menu-btn {
          background: #f1f5f9;
          color: #475569;
        }
        
        nav.dark-mode .mobile-menu-btn {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        @media (min-width: 1024px) {
          .mobile-menu-btn {
            display: none;
          }
        }
        
        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.98);
          backdrop-filter: blur(10px);
          z-index: 100;
          display: flex;
          flex-direction: column;
          padding: 2rem;
          transform: translateX(100%);
          transition: transform 0.3s ease;
        }
        
        .mobile-menu.open {
          transform: translateX(0);
        }
        
        .mobile-menu-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        
        .mobile-menu-close {
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        
        .mobile-menu-close:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        
        .mobile-menu-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .mobile-menu-links a {
          color: white;
          text-decoration: none;
          font-size: 1.25rem;
          font-weight: 600;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          font-family: 'Inter', sans-serif;
          transition: color 0.2s;
        }
        
        .mobile-menu-links a:hover {
          color: #d946ef;
        }
        
        .mobile-menu-actions {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .mobile-cta-button {
          padding: 1rem;
          background: linear-gradient(135deg, #d946ef, #a855f7);
          color: white;
          text-decoration: none;
          font-weight: 600;
          border-radius: 9999px;
          text-align: center;
          font-family: 'Inter', sans-serif;
          transition: all 0.3s;
        }
        
        .mobile-cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(217, 70, 239, 0.3);
        }
        
        /* Badge for active link */
        .active {
          color: #d946ef !important;
          font-weight: 600;
        }
        
        .active::after {
          width: 100% !important;
        }
        
        /* Dark mode specific styles */
        :host-context(.dark) nav {
          background: rgba(15, 23, 42, 0.95);
        }
        
        :host-context(.dark) nav.scrolled {
          background: rgba(15, 23, 42, 0.95);
        }
        
        :host-context(.dark) .logo {
          color: white;
        }
        
        :host-context(.dark) .nav-links a {
          color: rgba(255, 255, 255, 0.9);
        }
        
        :host-context(.dark) .theme-toggle {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        :host-context(.dark) .mobile-menu-btn {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
      </style>
      
      <nav id="navbar">
        <div class="nav-container">
          <a href="index.html" class="logo">
            <div class="logo-icon">🎓</div>
            <span>EduNexus Niger</span>
          </a>
          
          <div class="nav-links">
            <a href="index.html" class="nav-link">Accueil</a>
            <a href="about.html" class="nav-link">À propos</a>
            <a href="formations.html" class="nav-link">Formations</a>
            <a href="campus.html" class="nav-link">Campus</a>
            <a href="actualites.html" class="nav-link">Actualités</a>
            <a href="contact.html" class="nav-link">Contact</a>
          </div>
          
          <div class="nav-actions">
            <button class="theme-toggle" id="themeToggle" aria-label="Changer de thème">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            </button>
            <a href="inscription.html" class="cta-button">
              Candidature
            </a>
            <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </nav>
      
      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-menu-header">
          <a href="index.html" class="logo">
            <div class="logo-icon">🎓</div>
            <span>EduNexus Niger</span>
          </a>
          <button class="mobile-menu-close" id="mobileMenuClose">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="mobile-menu-links">
          <a href="index.html">Accueil</a>
          <a href="about.html">À propos</a>
          <a href="formations.html">Formations</a>
          <a href="campus.html">Campus</a>
          <a href="actualites.html">Actualités</a>
          <a href="contact.html">Contact</a>
        </div>
        <div class="mobile-menu-actions">
          <a href="inscription.html" class="mobile-cta-button">Candidature</a>
        </div>
      </div>
    `;
    
    this.setupInteractions();
    this.setupDarkMode();
    this.updateActiveLink();
  }
  
  setupInteractions() {
    const navbar = this.shadowRoot.getElementById('navbar');
    const themeToggle = this.shadowRoot.getElementById('themeToggle');
    const mobileMenuBtn = this.shadowRoot.getElementById('mobileMenuBtn');
    const mobileMenuClose = this.shadowRoot.getElementById('mobileMenuClose');
    const mobileMenu = this.shadowRoot.getElementById('mobileMenu');
    const navLinks = this.shadowRoot.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', () => {
      const html = document.documentElement;
      const themeIcon = themeToggle.querySelector('svg');
      
      if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('color-theme', 'light');
        themeToggle.classList.remove('dark-mode');
        themeToggle.classList.add('light-mode');
        // Update icon to moon
        themeIcon.innerHTML = `
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        `;
      } else {
        html.classList.add('dark');
        localStorage.setItem('color-theme', 'dark');
        themeToggle.classList.remove('light-mode');
        themeToggle.classList.add('dark-mode');
        // Update icon to sun
        themeIcon.innerHTML = `
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
      }
      
      // Update navbar colors
      const isDark = html.classList.contains('dark');
      navbar.classList.toggle('dark-mode', isDark);
    });
    
    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    
    mobileMenuClose.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
    
    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    
    // Update active link on click
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        navLinks.forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
      });
    });
    
    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
    
    // Close mobile menu when clicking outside
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
  
  setupDarkMode() {
    const themeToggle = this.shadowRoot.getElementById('themeToggle');
    const navbar = this.shadowRoot.getElementById('navbar');
    const themeIcon = themeToggle.querySelector('svg');
    
    // Check for saved theme preference or respect OS preference
    const storedTheme = localStorage.getItem('color-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
      navbar.classList.add('dark-mode');
      themeToggle.classList.add('dark-mode');
      // Set sun icon
      themeIcon.innerHTML = `
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      `;
    } else {
      document.documentElement.classList.remove('dark');
      navbar.classList.remove('dark-mode');
      themeToggle.classList.add('light-mode');
      // Set moon icon
      themeIcon.innerHTML = `
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      `;
    }
  }
  
  updateActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = this.shadowRoot.querySelectorAll('.nav-link');
    const mobileLinks = this.shadowRoot.querySelectorAll('.mobile-menu-links a');
    
    // Update desktop links
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      } else if (currentPage === '' && href === 'index.html') {
        link.classList.add('active');
      }
    });
    
    // Update mobile links
    mobileLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      } else if (currentPage === '' && href === 'index.html') {
        link.classList.add('active');
      }
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);