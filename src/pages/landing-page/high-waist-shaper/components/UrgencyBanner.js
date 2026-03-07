export const renderUrgencyBanner = () => {
  return `
    <style>
      .urgency {
        padding: 4rem 1rem;
        background-color: #fff1f2;
        position: relative;
        overflow: hidden;
        text-align: center;
      }

      @media (min-width: 768px) {
        .urgency { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .urgency { padding: 8rem 2rem; }
      }

      .urgency-container {
        max-width: 42rem;
        margin-inline: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2.5rem;
      }

      .urgency-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        background-color: #ffffff;
        color: #f43f5e;
        padding: 0.75rem 1.5rem;
        border-radius: 9999px;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 600;
        font-size: 14px;
        border: 1px solid #ffe4e6;
        box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
      }

      @media (min-width: 768px) {
        .urgency-badge { font-size: 16px; padding: 0.75rem 2rem; }
      }

      .pulse-indicator {
        width: 10px;
        height: 10px;
        background-color: #f43f5e;
        border-radius: 50%;
        animation: pulseUrgency 1.5s ease-in-out infinite;
      }

      @keyframes pulseUrgency {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(2); opacity: 0; }
      }

      .urgency-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        line-height: 1.3;
        font-weight: 700;
      }

      @media (min-width: 640px) { .urgency-headline { font-size: 30px; } }
      @media (min-width: 768px) { .urgency-headline { font-size: 36px; } }

      .urgency-signal {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #475569;
        background-color: #ffffff;
        padding: 1rem 2rem;
        border-radius: 16px;
        border: 1px solid #ffe4e6;
        box-shadow: 0 4px 6px -1px rgba(244, 63, 94, 0.1);
      }

      .event-tie-in {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 600;
        color: #d97706;
        font-size: 18px;
        margin-top: 0.5rem;
      }

      .urgency-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 64px;
        padding-inline: 48px;
        background-color: #f43f5e;
        color: #ffffff;
        text-decoration: none;
        border-radius: 9999px;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-weight: 600;
        font-size: 20px;
        transition: all 300ms ease;
        box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15);
      }

      .urgency-cta:hover {
        background-color: #e11d48;
        transform: scale(1.05);
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
      }

      .urgency-cta:active { transform: scale(0.95); }

      @media (max-width: 640px) {
        .urgency-cta { height: 56px; padding-inline: 32px; font-size: 18px; width: 100%; }
        .urgency-signal { font-size: 14px; width: 100%; padding: 0.75rem 1rem; }
      }
    </style>
    <section class="urgency" id="order" data-reveal>
      <div class="urgency-container">
        <div class="urgency-badge">
          <span class="pulse-indicator"></span>
          চাহিদা বেশি, স্টক সীমিত
        </div>
        <h2 class="urgency-headline">নিজের সেরা সংস্করণ দেখতে আজই নিন হাই ওয়েস্ট শেইপার!</h2>
        <div class="urgency-signal">এই মাসে ২০০+ জন অর্ডার করেছেন</div>
        <div class="event-tie-in">পহেলা বৈশাখে পান পারফেক্ট লুক</div>
        <a href="https://wa.me/8801XXXXXXXXX" target="_blank" class="urgency-cta">অর্ডার করতে হোয়াটসঅ্যাপ করুন</a>
      </div>
    </section>
  `;
};

