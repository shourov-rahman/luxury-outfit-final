export const renderFAQ = () => {
  return `
    <style>
      .faq {
        padding: 4rem 1rem;
        background-color: #ffffff;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .faq { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .faq { padding: 8rem 2rem; }
      }

      .faq-container {
        max-width: 48rem;
        margin-inline: auto;
        display: flex;
        flex-direction: column;
        gap: 3rem;
      }

      @media (min-width: 1024px) {
        .faq-container { gap: 4rem; }
      }

      .faq-header {
        text-align: center;
        max-width: 36rem;
        margin-inline: auto;
      }

      .faq-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.3;
      }

      @media (min-width: 640px) { .faq-headline { font-size: 30px; } }
      @media (min-width: 768px) { .faq-headline { font-size: 36px; } }

      .faq-list {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      .faq-item {
        background-color: #ffffff;
        border: 1px solid #ffe4e6;
        border-radius: 16px;
        overflow: hidden;
        transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
      }

      .faq-item:hover { 
        border-color: #fecdd3; 
        box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.1), 0 4px 6px -4px rgba(244, 63, 94, 0.05);
      }

      .faq-question {
        width: 100%;
        padding: 1.25rem 1.5rem;
        text-align: left;
        background: none;
        border: none;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        font-weight: 600;
        color: #1e293b;
        gap: 1.5rem;
        transition: all 300ms ease;
      }

      @media (min-width: 768px) {
        .faq-question { padding: 1.5rem 2rem; font-size: 18px; }
      }

      .faq-item.active .faq-question { 
        color: #f43f5e; 
        background-color: #fff1f2; 
      }

      .faq-icon-wrapper {
        color: #f43f5e;
        transition: transform 400ms cubic-bezier(0.4, 0, 0.2, 1);
        flex-shrink: 0;
      }

      .faq-item.active .faq-icon-wrapper { transform: rotate(180deg); }

      .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
        background-color: #ffffff;
      }

      .faq-item.active .faq-answer {
        max-height: 500px;
      }

      .answer-inner {
        padding: 1.25rem 1.5rem 2rem;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #475569;
        line-height: 1.625;
        border-top: 1px solid #ffe4e6;
      }

      @media (min-width: 768px) {
        .answer-inner { padding: 1.5rem 2rem 2.5rem; font-size: 17px; }
      }

      @media (max-width: 640px) {
        .faq-question { font-size: 15px; }
        .answer-inner { font-size: 14px; }
      }
    </style>
    <section class="faq" id="faq" data-reveal>
      <div class="faq-container">
        <header class="faq-header">
          <h2 class="faq-headline">সাধারণ প্রশ্নোত্তর (FAQ)</h2>
        </header>

        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question">
              <span>সাইজ ভুল হলে কী করব?</span>
              <span class="faq-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </button>
            <div class="faq-answer">
              <div class="answer-inner">ভয় নেই! ডেলিভারির ৭ দিনের মধ্যে আপনি বিনামূল্যে সাইজ এক্সচেঞ্জ করতে পারবেন। শুধু আমাদের কল বা হোয়াটসঅ্যাপ করলেই হবে।</div>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>আসলেই কি দীর্ঘক্ষণ পরে থাকা যায়?</span>
              <span class="faq-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </button>
            <div class="faq-answer">
              <div class="answer-inner">হ্যাঁ, এর ফেব্রিক অনেক নরম এবং আরামদায়ক হওয়ায় আপনি অফিস বা যেকোনো অনুষ্ঠানে দীর্ঘ সময় এটি পরে থাকতে পারবেন।</div>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>বারবার ধুলে কি ইলাস্টিক ঢিলে হয়ে যাবে?</span>
              <span class="faq-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </button>
            <div class="faq-answer">
              <div class="answer-inner">এটি প্রিমিয়াম কোয়ালিটির ইলাস্টিক দিয়ে তৈরি, তাই সঠিক নিয়মে (ঠান্ডা পানিতে আলতো করে) ধুলে ইলাস্টিক অনেক দিন পর্যন্ত নতুনের মতো শক্ত থাকে।</div>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>ডেলিভারি পেতে কতদিন লাগে?</span>
              <span class="faq-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </button>
            <div class="faq-answer">
              <div class="answer-inner">ঢাকার মধ্যে সাধারণত ১-২ দিন এবং ঢাকার বাইরে ২-৩ দিনের মধ্যে ডেলিভারি পেয়ে যাবেন।</div>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>পেমেন্ট কীভাবে করতে হবে?</span>
              <span class="faq-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </button>
            <div class="faq-answer">
              <div class="answer-inner">আমাদের ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা পরিশোধ) সুবিধা আছে। এছাড়াও বিকাশ বা নগদে অগ্রিম পেমেন্ট করা যাবে।</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

export const initFAQ = () => {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Optional: Close other items
      items.forEach(otherItem => otherItem.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
};

