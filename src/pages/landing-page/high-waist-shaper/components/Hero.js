export const renderHero = () => {
  return `
    <style>
      .hero {
        position: relative;
        padding: 4rem 1rem;
        background: linear-gradient(to bottom, #ffffff, rgba(255, 241, 242, 0.3));
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .hero { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .hero { padding: 8rem 2rem; }
      }

      .hero-blob {
        position: absolute;
        width: 20rem;
        height: 20rem;
        background-color: #fda4af;
        border-radius: 9999px;
        filter: blur(64px);
        opacity: 0.15;
        z-index: 0;
        pointer-events: none;
      }

      .hero-blob-1 { top: -10rem; right: -10rem; }
      .hero-blob-2 { bottom: -10rem; left: -10rem; background-color: #fecdd3; }

      .hero-container {
        max-width: 80rem;
        margin-inline: auto;
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: center;
        position: relative;
        z-index: 10;
      }

      @media (min-width: 1024px) {
        .hero-container {
          grid-template-columns: 1.1fr 1fr;
          gap: 4rem;
        }
      }

      .hero-content {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        text-align: center;
      }

      @media (min-width: 1024px) {
        .hero-content { text-align: left; }
      }

      .hero-title {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 30px;
        line-height: 1.25;
        color: #0f172a;
        margin: 0;
        font-weight: 700;
      }

      @media (min-width: 640px) { .hero-title { font-size: 36px; } }
      @media (min-width: 768px) { .hero-title { font-size: 48px; } }
      @media (min-width: 1024px) { .hero-title { font-size: 60px; } }

      .hero-subtitle {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #475569;
        line-height: 1.625;
        max-width: 35rem;
        margin-inline: auto;
      }

      @media (min-width: 768px) { .hero-subtitle { font-size: 18px; } }
      @media (min-width: 1024px) { .hero-subtitle { margin-inline: 0; } }

      .hero-cta-group {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      @media (min-width: 1024px) { .hero-cta-group { justify-content: flex-start; } }

      .btn-primary {
        display: inline-flex;
        align-items: center;
        height: 56px;
        padding-inline: 32px;
        background-color: #f43f5e;
        color: #ffffff;
        text-decoration: none;
        border-radius: 9999px;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 500;
        font-size: 18px;
        transition: all 300ms ease;
      }

      .btn-primary:hover {
        background-color: #e11d48;
        transform: scale(1.05);
        box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1);
      }

      .btn-primary:active { transform: scale(0.95); }

      .btn-outline {
        display: inline-flex;
        align-items: center;
        height: 56px;
        padding-inline: 32px;
        border: 2px solid #f43f5e;
        color: #f43f5e;
        background-color: transparent;
        text-decoration: none;
        border-radius: 9999px;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 500;
        font-size: 18px;
        transition: all 300ms ease;
      }

      .btn-outline:hover {
        background-color: #fff1f2;
        border-color: #e11d48;
        transform: scale(1.05);
      }

      .btn-outline:active { transform: scale(0.95); }

      .trust-strip {
        display: flex;
        gap: 1.5rem;
        padding-top: 1.5rem;
        border-top: 1px solid #ffe4e6;
        margin-top: 0.5rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      @media (min-width: 1024px) { .trust-strip { justify-content: flex-start; } }

      .trust-item {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 500;
        font-size: 14px;
        color: #64748b;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .hero-image-wrapper {
        position: relative;
        border-radius: 24px;
        overflow: hidden;
        border: 4px solid #ffffff;
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
        max-width: 500px;
        margin-inline: auto;
      }

      @media (min-width: 1024px) { .hero-image-wrapper { max-width: none; } }

      .hero-image {
        width: 100%;
        height: auto;
        display: block;
        transition: transform 700ms ease;
      }

      .hero-image-wrapper:hover .hero-image {
        transform: scale(1.1);
      }

      @media (max-width: 768px) {
        .hero-blob { display: none; }
      }
    </style>
    <section class="hero" data-reveal>
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-container">
        <div class="hero-content">
          <h1 class="hero-title">যেকোনো পোশাকেই ফিরে আসুক আপনার হারানো আত্মবিশ্বাস ও স্বাচ্ছন্দ্য!</h1>
          <p class="hero-subtitle">সারাদিন কোনো অস্বস্তি ছাড়াই শাড়ি বা কামিজে পান একদম পারফেক্ট লুক এবং হারানো ফিগার ফিরে পান মুহূর্তেই।</p>
          <div class="hero-cta-group">
            <a href="#order" class="btn-primary">এখনই অর্ডার করুন</a>
            <a href="#size-fit" class="btn-outline">সাইজ দেখুন</a>
          </div>
          <div class="trust-strip">
            <span class="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              ফ্রি সাইজ এক্সচেঞ্জ
            </span>
            <span class="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
              ক্যাশ অন ডেলিভারি
            </span>
            <span class="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              মূল্য: ৳৬০০
            </span>
          </div>
        </div>
        <div class="hero-image-wrapper">
          <img src="/assets/hero.png" alt="Confident Bangladeshi woman in elegant saree" class="hero-image" loading="eager">
        </div>
      </div>
    </section>
  `;
};

