export const renderRiskReversal = () => {
  return `
    <style>
      .risk-reversal {
        padding: 4rem 1rem;
        background-color: #ffffff;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .risk-reversal { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .risk-reversal { padding: 8rem 2rem; }
      }

      .risk-container {
        max-width: 72rem;
        margin-inline: auto;
        display: flex;
        flex-direction: column;
        gap: 3rem;
        text-align: center;
      }

      @media (min-width: 1024px) {
        .risk-container { gap: 4rem; }
      }

      .risk-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        font-weight: 700;
        line-height: 1.3;
      }

      @media (min-width: 640px) { .risk-headline { font-size: 30px; } }
      @media (min-width: 768px) { .risk-headline { font-size: 36px; } }

      .guarantee-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
      }

      @media (min-width: 768px) {
        .guarantee-grid {
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
      }

      .guarantee-badge {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.25rem;
        padding: 2rem;
        background-color: #ffffff;
        border-radius: 24px;
        box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
        border: 1px solid #ffe4e6;
        transition: all 300ms ease;
      }

      .guarantee-badge:hover {
        transform: translateY(-8px);
        box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1);
        border-color: #fecdd3;
      }

      .guarantee-icon-container {
        width: 64px;
        height: 64px;
        background-color: #fff1f2;
        color: #f43f5e;
        border-radius: 9999px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 300ms ease;
      }

      .guarantee-badge:hover .guarantee-icon-container {
        background-color: #f43f5e;
        color: #ffffff;
        transform: rotate(12deg) scale(1.1);
      }

      .guarantee-name {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        font-weight: 600;
        color: #1e293b;
      }

      .trust-footer {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 2.5rem;
        background-color: #334155;
        color: #ffffff;
        border-radius: 24px;
        box-shadow: 0 20px 25px -5px rgba(51, 65, 85, 0.15), 0 8px 10px -6px rgba(51, 65, 85, 0.1);
      }

      .trust-count {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 20px;
        font-weight: 700;
      }

      @media (min-width: 768px) { .trust-count { font-size: 24px; } }

      .cod-msg {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #fda4af;
        font-weight: 500;
      }

      @media (min-width: 768px) { .cod-msg { font-size: 18px; } }

      @media (max-width: 640px) {
        .guarantee-badge { padding: 1.5rem; }
        .guarantee-name { font-size: 14px; }
        .guarantee-icon-container { width: 48px; height: 48px; }
      }
    </style>
    <section class="risk-reversal" data-reveal>
      <div class="risk-container">
        <h2 class="risk-headline">আপনার সুবিধাটাই আমাদের অগ্রাধিকার</h2>
        
        <div class="guarantee-grid">
          <div class="guarantee-badge">
            <div class="guarantee-icon-container">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
            </div>
            <span class="guarantee-name">ক্যাশ অন ডেলিভারি</span>
          </div>
          <div class="guarantee-badge">
            <div class="guarantee-icon-container">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
            </div>
            <span class="guarantee-name">ফ্রি সাইজ এক্সচেঞ্জ</span>
          </div>
          <div class="guarantee-badge">
            <div class="guarantee-icon-container">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <span class="guarantee-name">কোয়ালিটি গ্যারান্টি</span>
          </div>
          <div class="guarantee-badge">
            <div class="guarantee-icon-container">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
            </div>
            <span class="guarantee-name">দ্রুত ডেলিভারি</span>
          </div>
        </div>

        <div class="trust-footer">
          <span class="trust-count">১০০০+ মানুষের নির্ভরতায়...</span>
          <span class="cod-msg">পণ্য হাতে পেয়ে তবেই টাকা দিন!</span>
        </div>
      </div>
    </section>
  `;
};

