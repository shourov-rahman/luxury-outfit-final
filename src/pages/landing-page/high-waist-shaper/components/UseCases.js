export const renderUseCases = () => {
  return `
    <style>
      .use-cases {
        padding: 4rem 1rem;
        background-color: #fff1f2;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .use-cases { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .use-cases { padding: 8rem 2rem; }
      }

      .use-cases-container {
        max-width: 80rem;
        margin-inline: auto;
        text-align: center;
      }

      .use-cases-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        margin-bottom: 3rem;
        font-weight: 700;
        line-height: 1.3;
      }

      @media (min-width: 640px) { .use-cases-headline { font-size: 30px; } }
      @media (min-width: 768px) { .use-cases-headline { font-size: 36px; } }
      @media (min-width: 1024px) { .use-cases-headline { margin-bottom: 4rem; } }

      .use-case-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      @media (min-width: 768px) {
        .use-case-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (min-width: 1024px) {
        .use-case-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .use-case-card {
        background-color: #ffffff;
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 4px 6px -1px rgba(244, 63, 94, 0.1), 0 2px 4px -2px rgba(244, 63, 94, 0.1);
        border: 1px solid #ffe4e6;
        display: flex;
        flex-direction: column;
        transition: all 300ms ease;
      }

      .use-case-card:hover { 
        transform: translateY(-8px);
        box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);
        border-color: #fecdd3;
      }

      .scenario-img-wrapper {
        overflow: hidden;
        height: 240px;
        position: relative;
      }

      .scenario-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 700ms ease;
      }

      .use-case-card:hover .scenario-img {
        transform: scale(1.1);
      }

      .scenario-content {
        padding: 1.5rem;
        text-align: left;
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 768px) {
        .scenario-content { padding: 2rem; }
      }

      .scenario-title {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 20px;
        color: #0f172a;
        margin: 0;
        font-weight: 700;
      }

      .scenario-benefits {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }

      .scenario-benefit-item {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #64748b;
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .scenario-icon {
        color: #f43f5e;
        flex-shrink: 0;
      }

      @media (max-width: 640px) {
        .scenario-img-wrapper { height: 200px; }
        .scenario-title { font-size: 18px; }
        .scenario-benefit-item { font-size: 14px; }
      }
    </style>
    <section class="use-cases" data-reveal>
      <div class="use-cases-container">
        <h2 class="use-cases-headline">যেখানেই থাকুন, থাকুক আরামের নিশ্চয়তা</h2>
        
        <div class="use-case-grid">
          <div class="use-case-card">
            <div class="scenario-img-wrapper">
              <img src="https://images.unsplash.com/photo-1491336477066-31156b5e4f35?q=80&w=800&auto=format&fit=crop" alt="Woman at work" class="scenario-img" loading="lazy">
            </div>
            <div class="scenario-content">
              <h3 class="scenario-title">অফিস বা কর্মক্ষেত্রে</h3>
              <ul class="scenario-benefits">
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  সারাদিন কমফোর্টেবল
                </li>
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  প্রফেশনাল লুক
                </li>
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  কাজে ফোকাস
                </li>
              </ul>
            </div>
          </div>

          <div class="use-case-card">
            <div class="scenario-img-wrapper">
              <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop" alt="Wedding celebration" class="scenario-img" loading="lazy">
            </div>
            <div class="scenario-content">
              <h3 class="scenario-title">পারিবারিক অনুষ্ঠান বা বিয়ে</h3>
              <ul class="scenario-benefits">
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  দীর্ঘ সময় আরাম
                </li>
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  ছবিতে কনফিডেন্ট লুক
                </li>
              </ul>
            </div>
          </div>

          <div class="use-case-card">
            <div class="scenario-img-wrapper">
              <img src="https://images.unsplash.com/photo-1584305323448-293026364966?q=80&w=800&auto=format&fit=crop" alt="Home context" class="scenario-img" loading="lazy">
            </div>
            <div class="scenario-content">
              <h3 class="scenario-title">বাসায় নিয়মিত ব্যবহারে</h3>
              <ul class="scenario-benefits">
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  হালকা ও নরম ফেব্রিক
                </li>
                <li class="scenario-benefit-item">
                  <svg class="scenario-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  সারাদিন ব্যবহারযোগ্য
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

