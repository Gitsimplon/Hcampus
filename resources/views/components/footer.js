class CustomFooter extends HTMLElement {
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
        
        footer {
          background: #0f172a;
          color: #94a3b8;
          padding: 4rem 0 2rem;
        }
        
        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1fr;
          }
        }
        
        .footer-brand {
          max-width: 300px;
        }
        
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          text-decoration: none;
          font-family: 'Playfair Display', Georgia, serif;
          margin-bottom: 1rem;
        }
        
        .footer-logo-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(135deg, #d946ef, #3b82f6);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .footer-description {
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        
        .footer-social {
          display: flex;
          gap: 1rem;
        }
        
        .social-link {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: all 0.2s;
        }
        
        .social-link:hover {
          background: #d946ef;
          transform: translateY(-2px);
        }
        
        .footer-column h4 {
          color: white;
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }
        
        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .footer-links a:hover {
          color: #d946ef;
        }
        
        .footer-contact {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }
        
        .contact-icon {
          width: 1.25rem;
          height: 1.25rem;
          color: #d946ef;
          flex-shrink: 0;
          margin-top: 0.125rem;
        }
        
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
          text-align: center;
        }
        
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
          }
        }
        
        .footer-bottom p {
          font-size: 0.875rem;
        }
        
        .footer-bottom-links {
          display: flex;
          gap: 2rem;
        }
        
        .footer-bottom-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.875rem;
          transition: color 0.2s;
        }
        
        .footer-bottom-links a:hover {
          color: #d946ef;
        }
      </style>
      
      <footer>
        <div class="footer-container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="footer-logo">
                <div class="footer-logo-icon">🎓</div>
                <span>EduNexus Niger</span>
              </a>
              <p class="footer-description">
                Première université privée du Niger, engagée pour l'excellence académique 
                et le développement durable de l'Afrique de l'Ouest.
              </p>
              <div class="footer-social">
                <a href="#" class="social-link" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>
            
            <div class="footer-column">
              <h4>Liens rapides</h4>
              <ul class="footer-links">
                <li><a href="index.html">Accueil</a></li>
                <li><a href="#about">À propos</a></li>
                <li><a href="#formations">Formations</a></li>
                <li><a href="#campus">Campus</a></li>
                <li><a href="#actualites">Actualités</a></li>
              </ul>
            </div>
            
            <div class="footer-column">
              <h4>Formations</h4>
              <ul class="footer-links">
                <li><a href="#formations">Licences</a></li>
                <li><a href="#formations">Masters</a></li>
                <li><a href="#formations">Formations continues</a></li>
                <li><a href="#formations">Doctorat</a></li>
                <li><a href="#formations">Certifications</a></li>
              </ul>
            </div>
            
            <div class="footer-column">
              <h4>Contact</h4>
              <ul class="footer-contact">
                <li class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>BP 12 345 Niamey, Niger<br>Quartier Plateau</span>
                </li>
                <li class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>+227 20 XX XX XX</span>
                </li>
                <li class="contact-item">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>contact@edunexus.ne</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div class="footer-bottom">
            <p>&copy; 2024 EduNexus Campus Niger. Tous droits réservés.</p>
            <div class="footer-bottom-links">
              <a href="#">Mentions légales</a>
              <a href="#">Politique de confidentialité</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);