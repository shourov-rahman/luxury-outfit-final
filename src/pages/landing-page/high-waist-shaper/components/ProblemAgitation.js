export const renderProblemAgitation = () => {
  return `
    <style>
      .problem {
        padding: 4rem 1rem;
        background-color: #ffffff;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .problem { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .problem { padding: 8rem 2rem; }
      }

      .problem-container {
        max-width: 72rem;
        margin-inline: auto;
        display: flex;
        flex-direction: column;
        gap: 3rem;
      }

      @media (min-width: 1024px) {
        .problem-container { gap: 4rem; }
      }

      .problem-header {
        text-align: center;
        max-width: 56rem;
        margin-inline: auto;
      }

      .section-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        line-height: 1.3;
        margin-bottom: 1.5rem;
        font-weight: 700;
      }

      @media (min-width: 640px) { .section-headline { font-size: 30px; } }
      @media (min-width: 768px) { .section-headline { font-size: 36px; } }

      .comparison-content {
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: center;
      }

      @media (min-width: 1024px) {
        .comparison-content {
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }
      }

      .comparison-visual-wrapper {
        position: relative;
        border-radius: 24px;
        overflow: hidden;
        border: 4px solid #ffffff;
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
      }

      .comparison-img {
        width: 100%;
        height: auto;
        display: block;
        transition: transform 700ms ease;
      }

      .comparison-visual-wrapper:hover .comparison-img {
        transform: scale(1.05);
      }

      .pain-list {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      @media (min-width: 640px) {
        .pain-list {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1024px) {
        .pain-list {
          grid-template-columns: 1fr;
        }
      }

      .pain-card {
        display: flex;
        gap: 1.25rem;
        padding: 1.5rem;
        border-radius: 24px;
        background-color: #ffffff;
        border: 1px solid #ffe4e6;
        box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
        transition: all 300ms ease;
      }

      .pain-card:hover {
        box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1);
        transform: translateY(-4px);
        border-color: #fecdd3;
      }

      .pain-icon-container {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        background-color: #fff1f2;
        color: #f43f5e;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 300ms ease;
      }

      .pain-card:hover .pain-icon-container {
        background-color: #f43f5e;
        color: #ffffff;
        transform: rotate(12deg) scale(1.1);
      }

      .pain-info { display: flex; flex-direction: column; gap: 0.5rem; }

      .pain-title {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 600;
        font-size: 18px;
        color: #1e293b;
      }

      .pain-desc {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #64748b;
        line-height: 1.625;
      }

      @media (max-width: 640px) {
        .pain-title { font-size: 16px; }
        .pain-desc { font-size: 14px; }
      }
    </style>
    <section class="problem" data-reveal>
      <div class="problem-container">
        <header class="problem-header">
          <h2 class="section-headline">অফিসে বা অনুষ্ঠানে কি আপনিও এমন সমস্যায় পড়েন?</h2>
        </header>

        <div class="comparison-content">
          <div class="comparison-visual-wrapper">
            <img src="/assets/problem.png" alt="Visible difference with and without shaper" class="comparison-img" loading="lazy">
          </div>
          
          <div class="pain-list">
            <div class="pain-card">
              <div class="pain-icon-container">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              </div>
              <div class="pain-info">
                <span class="pain-title">শাড়ি বা কামিজ পরলে বেলির ফ্যাট বুঝা যায়</span>
                <span class="pain-desc">পাতলা কাপড় হলে তো আর লুকানোর উপায়ই থাকে না</span>
              </div>
            </div>
            <div class="pain-card">
              <div class="pain-icon-container">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              </div>
              <div class="pain-info">
                <span class="pain-title">সারাদিন অস্বস্তি, বারবার এডজাস্ট করতে হয়</span>
                <span class="pain-desc">চেয়ারে বসা, দাঁড়ানো, হাঁটা—সব সময় মনে হয় কিছু একটা ঠিক নেই</span>
              </div>
            </div>
            <div class="pain-card">
              <div class="pain-icon-container">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              </div>
              <div class="pain-info">
                <span class="pain-title">ফিটিং ঠিক হয় না, নিজেকে কনফিডেন্ট লাগে নাহ</span>
                <span class="pain-desc">ফিটিং ঠিক না হওয়ায় আয়নায় তাকালেই মনে হয় কিছু একটা ঠিক নেই</span>
              </div>
            </div>
            <div class="pain-card">
              <div class="pain-icon-container">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              </div>
              <div class="pain-info">
                <span class="pain-title">শেপওয়্যার সারাদিন পরে থাকা যায় না</span>
                <span class="pain-desc">এতটাই টাইট হয়ে থাকে যে সারাদিন পরে থাকাই কষ্টকর</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

