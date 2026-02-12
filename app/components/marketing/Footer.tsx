export default function Footer() {
  return (
    <footer className="acme-footer" id="contact">
      <div className="acme-footer__inner">
        <div className="acme-footer__top">
          <div>
            <div className="acme-footer__brand-name">
              ACME<span className="acme-footer__brand-accent">.</span>
            </div>
            <p className="acme-footer__tagline">
              Professional-grade tools engineered for those who build, repair, and create. Since 1947.
            </p>
            <div className="acme-footer__socials">
              <a href="#" className="acme-footer__social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="#" className="acme-footer__social-icon" aria-label="Twitter">
                <svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
              </a>
              <a href="#" className="acme-footer__social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" className="acme-footer__social-icon" aria-label="YouTube">
                <svg viewBox="0 0 24 24">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#1B2A4A" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="acme-footer__col-title">Products</h4>
            <ul className="acme-footer__col-links">
              <li><a href="#products">Power Tools</a></li>
              <li><a href="#products">Hand Tools</a></li>
              <li><a href="#products">Safety Gear</a></li>
              <li><a href="#products">Lighting</a></li>
              <li><a href="#products">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="acme-footer__col-title">Company</h4>
            <ul className="acme-footer__col-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Partnerships</a></li>
            </ul>
          </div>
          <div>
            <h4 className="acme-footer__col-title">Support</h4>
            <ul className="acme-footer__col-links">
              <li><a href="#support">Help Center</a></li>
              <li><a href="#">Warranty Claims</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Order Tracking</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="acme-footer__col-title">Connect</h4>
            <ul className="acme-footer__col-links">
              <li><a href="#">Newsletter</a></li>
              <li><a href="#">Pro Program</a></li>
              <li><a href="#">Dealer Locator</a></li>
              <li><a href="#">Trade Shows</a></li>
              <li><a href="#">Affiliate Program</a></li>
            </ul>
          </div>
        </div>
        <div className="acme-footer__bottom">
          &copy; 2024 Acme Products. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
