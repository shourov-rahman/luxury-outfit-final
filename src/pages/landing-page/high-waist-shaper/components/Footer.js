export const renderFooter = () => {
  return `
    <style>
      .footer {
        background-color: #1e293b;
        color: #94a3b8;
        padding: 4rem 1rem 2rem;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .footer { padding: 6rem 1.5rem 3rem; }
      }

      .footer-container {
        max-width: 80rem;
        margin-inline: auto;
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        margin-bottom: 4rem;
      }

      @media (min-width: 768px) {
        .footer-container {
          grid-template-columns: 1.5fr 1fr 1.2fr;
          gap: 4rem;
        }
      }

      .footer-brand {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .footer-logo {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        font-weight: 700;
        color: #ffffff;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .footer-logo span { color: #f43f5e; }

      .footer-story {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        line-height: 1.625;
        color: #94a3b8;
        max-width: 24rem;
      }

      .footer-heading {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 18px;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 1.5rem;
        position: relative;
        display: inline-block;
      }

      .footer-heading::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 24px;
        height: 2px;
        background-color: #f43f5e;
      }

      .footer-links {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .footer-link-item {
        font-family: 'Noto Sans Bengali', sans-serif;
        color: #94a3b8;
        text-decoration: none;
        font-size: 16px;
        transition: all 300ms ease;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }

      .footer-link-item:hover { 
        color: #f43f5e; 
        transform: translateX(4px);
      }

      .contact-block {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .contact-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
      }

      .contact-icon { color: #f43f5e; flex-shrink: 0; }

      .operating-hours {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 14px;
        padding: 0.5rem 1rem;
        background-color: rgba(255, 255, 255, 0.05);
        border-radius: 9999px;
        display: inline-block;
        color: #cbd5e1;
        margin-top: 0.5rem;
      }

      .footer-bottom {
        padding-top: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        text-align: center;
      }

      @media (min-width: 768px) {
        .footer-bottom { 
          flex-direction: row;
          text-align: left;
        }
      }

      .copyright {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 14px;
      }

      .policy-links {
        display: flex;
        gap: 1.5rem;
      }

      .policy-links a { font-size: 14px; }

      .whatsapp-sticky {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        width: 60px;
        height: 60px;
        background-color: #25d366;
        color: #ffffff;
        border-radius: 9999px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 15px -3px rgba(37, 211, 102, 0.3);
        text-decoration: none;
        z-index: 1000;
        transition: all 400ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }

      @media (min-width: 768px) {
        .whatsapp-sticky {
          width: 64px;
          height: 64px;
          bottom: 2rem;
          right: 2rem;
        }
      }

      .whatsapp-sticky:hover { 
        transform: scale(1.1) rotate(12deg);
        box-shadow: 0 20px 25px -5px rgba(37, 211, 102, 0.4);
      }

      .whatsapp-sticky::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        background-color: inherit;
        border-radius: inherit;
        z-index: -1;
        animation: whatsappPulse 2s infinite;
      }

      @keyframes whatsappPulse {
        0% { transform: scale(1); opacity: 0.5; }
        100% { transform: scale(1.5); opacity: 0; }
      }

      @media (max-width: 640px) {
        .footer-logo { font-size: 20px; }
        .footer-story { font-size: 14px; }
        .footer-heading { font-size: 16px; }
        .footer-link-item { font-size: 14px; }
        .contact-item { font-size: 14px; }
      }
    </style>
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-brand">
          <a href="/landing-page/high-waist-shaper/" class="footer-logo">
            <span>L</span>UXURY OUTFIT
          </a>
          <p class="footer-story">আমরা একটি বিশ্বস্ত ব্র্যান্ড, যারা বাংলাদেশের নারীদের জন্য সর্বোচ্চ মানের লাইফস্টাইল পণ্য নিশ্চিত করতে প্রতিজ্ঞাবদ্ধ। প্রতিটি পণ্য আমাদের নিজস্ব তত্ত্বাবধানে সরাসরি ইমপোর্ট করা হয়।</p>
        </div>

        <div class="footer-section">
          <h3 class="footer-heading">প্রয়োজনীয় লিংক</h3>
          <ul class="footer-links">
            <li><a href="#order" class="footer-link-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              অর্ডার করুন
            </a></li>
            <li><a href="#size-fit" class="footer-link-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              সাইজ গাইড
            </a></li>
            <li><a href="#faq" class="footer-link-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              সচরাচর জিজ্ঞাসা
            </a></li>
          </ul>
        </div>

        <div class="footer-section">
          <h3 class="footer-heading">যোগাযোগ</h3>
          <div class="contact-block">
            <span class="contact-item">
              <svg class="contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              01XXXXXXXXX
            </span>
            <span class="contact-item">
              <svg class="contact-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
              Facebook: Luxury Outfit
            </span>
            <span class="operating-hours">সকাল ১০টা - রাত ১০টা (প্রতিদিন)</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">&copy; 2026 Luxury Outfit. All Rights Reserved.</p>
        <div class="policy-links">
          <a href="#" class="footer-link-item">Terms</a>
          <a href="#" class="footer-link-item">Privacy</a>
          <a href="#" class="footer-link-item">Refund policy</a>
        </div>
      </div>

      <a href="https://wa.me/8801XXXXXXXXX" class="whatsapp-sticky" aria-label="Order on WhatsApp">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L21 3z"></path></svg>
      </a>
    </footer>
  `;
};

