export const renderSocialProof = () => {
  return `
    <style>
      .social-proof {
        padding: 4rem 1rem;
        background-color: #ffffff;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .social-proof { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .social-proof { padding: 8rem 2rem; }
      }

      .social-proof-container {
        max-width: 80rem;
        margin-inline: auto;
        text-align: center;
      }

      .social-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        margin-bottom: 3rem;
        font-weight: 700;
        line-height: 1.3;
      }

      @media (min-width: 640px) { .social-headline { font-size: 30px; } }
      @media (min-width: 768px) { .social-headline { font-size: 36px; } }
      @media (min-width: 1024px) { .social-headline { margin-bottom: 4rem; } }

      .testimonial-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      @media (min-width: 768px) {
        .testimonial-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1280px) {
        .testimonial-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .testimonial-card {
        background: linear-gradient(to bottom right, #ffffff, #fff1f2);
        padding: 24px;
        border-radius: 16px;
        text-align: left;
        border: 1px solid #ffe4e6;
        box-shadow: 0 4px 6px -1px rgba(244, 63, 94, 0.1), 0 2px 4px -2px rgba(244, 63, 94, 0.1);
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        transition: all 300ms ease;
      }

      .testimonial-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
        border-color: #fecdd3;
      }

      .stars {
        color: #d97706;
        font-size: 1.125rem;
        letter-spacing: 1px;
        display: flex;
        gap: 2px;
      }

      .testimonial-quote {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #475569;
        line-height: 1.625;
        margin: 0;
        flex-grow: 1;
      }

      .testimonial-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 1.5rem;
        border-top: 1px solid #fecdd3;
        margin-top: auto;
      }

      .author-name {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 600;
        font-size: 16px;
        color: #1e293b;
      }

      .verified-badge {
        font-size: 12px;
        color: #10b981;
        font-weight: 600;
        background: #ecfdf5;
        padding: 4px 12px;
        border-radius: 9999px;
        font-family: 'Noto Sans Bengali', sans-serif;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      @media (max-width: 640px) {
        .testimonial-card { padding: 20px; }
        .testimonial-quote { font-size: 15px; }
      }
    </style>
    <section class="social-proof" data-reveal>
      <div class="social-proof-container">
        <h2 class="social-headline">ইতিমধ্যেই হাজারো নারী পেয়েছেন কাঙ্ক্ষিত পরিবর্তন</h2>
        
        <div class="testimonial-grid">
          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-quote">"প্রোডাক্ট অনেক ভালো আর পড়ে অনেক আরাম। পরার সাথে সাথে ২ থেকে ২.৫ পেট কম মনে হয়। সব মিলিয়ে আলহামদুলিল্লাহ"</p>
            <div class="testimonial-footer">
              <span class="author-name">জান্নাত আরা</span>
              <span class="verified-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Verified
              </span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-quote">"প্রೋডাক্টের কোয়ালিটি খুবই ভালো। ব্যবহার করে ভালো লেগেছে। এটা কাজে দেয় মানে স্লিম করে সামান্য হলেও। খুব frime and fitting একটা ফিল দিবে। যে সাইজ এবং কালার চেয়েছি আলহামদুলিল্লাহ সেটাই পাইছি।"</p>
            <div class="testimonial-footer">
              <span class="author-name">ফারহানা ইসলাম</span>
               <span class="verified-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Verified
              </span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-quote">"আমি সচরাচর রিভিউ দেই না খুব একটা। কিন্তু এই প্রোডাক্ট টা এতোই ভাল আর কম্ফোর্টেবল যে রিভিউ না দিয়ে পারলাম না। হাইলি রিকমেন্ডেট"</p>
            <div class="testimonial-footer">
              <span class="author-name">আফসানা নূর</span>
               <span class="verified-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Verified
              </span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-quote">"চমৎকার জিনিস, বৌকে কিনে দিছি। অনেক ভাল লেগেছে।"</p>
            <div class="testimonial-footer">
              <span class="author-name">রাশেদ মাহমুদ</span>
               <span class="verified-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Verified
              </span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-quote">"প্রোডাক্টটা অনেক ভালো, গরমের মধ্যে পড়ার পরও অনেক কমফোর্টেবল লেগেছে আমার। আপনারাও নিতে পারেন, এটা পড়লে অনেক স্লিম দেখায়। ধন্যবাদ সেলারকে!"</p>
            <div class="testimonial-footer">
              <span class="author-name">লাবিবা তাসনিম</span>
               <span class="verified-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Verified
              </span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="stars">★★★★★</div>
            <p class="testimonial-quote">"onk sundor 1 ta jinis, onk comfortable, sobai nite paren, recommended"</p>
            <div class="testimonial-footer">
              <span class="author-name">শারমিন সুলতানা</span>
               <span class="verified-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

