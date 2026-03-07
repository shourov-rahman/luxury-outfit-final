export const renderSolutionShowcase = () => {
  return `
    <style>
      .solution {
        padding: 4rem 1rem;
        background-color: #fff1f2;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .solution { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .solution { padding: 8rem 2rem; }
      }

      .solution-container {
        max-width: 80rem;
        margin-inline: auto;
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: center;
      }

      @media (min-width: 1024px) {
        .solution-container {
          grid-template-columns: 1fr 1.1fr;
          gap: 5rem;
        }
      }

      .solution-visual {
        position: relative;
        background-color: #ffffff;
        padding: 2rem;
        border-radius: 24px;
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.1), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
        border: 1px solid #ffe4e6;
      }

      @media (min-width: 768px) {
        .solution-visual { padding: 3rem; }
      }

      .solution-img {
        width: 100%;
        height: auto;
        border-radius: 16px;
        display: block;
        transition: transform 700ms ease;
      }

      .solution-visual:hover .solution-img {
        transform: scale(1.05);
      }

      .solution-info {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .solution-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        line-height: 1.25;
        font-weight: 700;
        margin-bottom: 0.5rem;
      }

      @media (min-width: 640px) { .solution-headline { font-size: 30px; } }
      @media (min-width: 768px) { .solution-headline { font-size: 36px; } }

      .solution-subheadline {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #475569;
        border-left: 4px solid #f43f5e;
        padding-left: 1.25rem;
        line-height: 1.625;
      }

      @media (min-width: 768px) { .solution-subheadline { font-size: 18px; } }

      .benefit-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      @media (min-width: 640px) {
        .benefit-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .benefit-item {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1.5rem;
        background: #ffffff;
        border-radius: 24px;
        box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
        border: 1px solid #ffe4e6;
        transition: all 300ms ease;
      }

      .benefit-item:hover {
        transform: translateY(-8px);
        border-color: #fecdd3;
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
      }

      .benefit-title {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 600;
        font-size: 18px;
        color: #1e293b;
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .benefit-icon {
        color: #f43f5e;
        transition: all 300ms ease;
      }

      .benefit-item:hover .benefit-icon {
        transform: rotate(12deg) scale(1.1);
      }

      .benefit-desc {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 14px;
        color: #64748b;
        line-height: 1.625;
      }

      .cta-wrapper {
        display: flex;
        justify-content: flex-start;
        margin-top: 1rem;
      }

      .btn-solution {
        display: inline-flex;
        align-items: center;
        height: 56px;
        padding-inline: 40px;
        background-color: #f43f5e;
        color: #ffffff;
        text-decoration: none;
        border-radius: 9999px;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 500;
        font-size: 18px;
        transition: all 300ms ease;
      }

      .btn-solution:hover {
        background-color: #e11d48;
        transform: scale(1.05);
        box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1);
      }

      .btn-solution:active { transform: scale(0.95); }

      @media (max-width: 1024px) {
        .solution-container { text-align: center; }
        .solution-subheadline { border-left: none; border-bottom: 2px solid #f43f5e; padding-left: 0; padding-bottom: 1rem; margin-inline: auto; max-width: 30rem; }
        .cta-wrapper { justify-content: center; }
        .benefit-item { text-align: left; }
        .benefit-title { justify-content: flex-start; }
      }
    </style>
    <section class="solution" id="solution" data-reveal>
      <div class="solution-container">
        <div class="solution-visual">
          <img src="/assets/product.png" alt="High Waist Shaper Solution" class="solution-img" loading="lazy">
        </div>
        <div class="solution-info">
          <h2 class="solution-headline">লাক্সারি আউটফিট: আপনার প্রতিদিনের আস্থার সঙ্গী</h2>
          <p class="solution-subheadline">আমাদের প্রিমিয়াম শেপওয়্যার— বাংলাদেশের ওয়েদার উপযোগী</p>
          
          <div class="benefit-grid">
            <div class="benefit-item">
              <span class="benefit-title">
                <svg class="benefit-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                সারাদিন আরাম
              </span>
              <span class="benefit-desc">অত্যন্ত উন্নত ও নরম ব্রিদেবল ফেব্রিক যা সারাদিন পরে থাকলেও বিরক্তিকর লাগে না।</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-title">
                <svg class="benefit-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                স্মুথ ফিগার
              </span>
              <span class="benefit-desc">শরীরের এক্সট্রা ফ্যাট নিখুঁতভাবে লুকিয়ে আপনাকে দেখায় আরও স্লিম ও লাবণ্যময়ী।</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-title">
                <svg class="benefit-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                পারফেক্ট ফিটিং
              </span>
              <span class="benefit-desc">শাড়ি বা কামিজ—যেকোনো পোশাকেই দেয় পারফেক্ট ও কনফিডেন্ট একটি লুক।</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-title">
                <svg class="benefit-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                অ্যাডজাস্টমুক্ত ডিজাইন
              </span>
              <span class="benefit-desc">বিশেষ ডিজাইনের কারণে একবার পরলেই বডি শেপের সাথে এমনভাবে সেট হয়ে যায় যা বারবার এডজাস্ট করতে হবে না।</span>
            </div>
          </div>

          <div class="cta-wrapper">
            <a href="#order" class="btn-solution">এখনই অর্ডার করুন</a>
          </div>
        </div>
      </div>
    </section>
  `;
};

