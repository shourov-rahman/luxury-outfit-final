export const renderSizeFit = () => {
  return `
    <style>
      .size-fit {
        padding: 4rem 1rem;
        background-color: #ffffff;
        position: relative;
        overflow: hidden;
      }

      @media (min-width: 768px) {
        .size-fit { padding: 6rem 1.5rem; }
      }
      @media (min-width: 1024px) {
        .size-fit { padding: 8rem 2rem; }
      }

      .size-fit-container {
        max-width: 72rem;
        margin-inline: auto;
        display: flex;
        flex-direction: column;
        gap: 3rem;
      }

      @media (min-width: 1024px) {
        .size-fit-container { gap: 4rem; }
      }

      .size-fit-header {
        text-align: center;
        max-width: 56rem;
        margin-inline: auto;
      }

      .size-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 24px;
        color: #0f172a;
        margin-bottom: 1rem;
        font-weight: 700;
        line-height: 1.3;
      }

      @media (min-width: 640px) { .size-headline { font-size: 30px; } }
      @media (min-width: 768px) { .size-headline { font-size: 36px; } }

      .size-content-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: start;
      }

      @media (min-width: 1024px) {
        .size-content-grid {
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
        }
      }

      .table-card {
        background: #ffffff;
        padding: 1.5rem;
        border-radius: 24px;
        box-shadow: 0 4px 6px -1px rgba(244, 63, 94, 0.1), 0 2px 4px -2px rgba(244, 63, 94, 0.1);
        border: 1px solid #ffe4e6;
        overflow-x: auto;
      }

      @media (min-width: 768px) {
        .table-card { padding: 2.5rem; }
      }

      .size-table {
        width: 100%;
        min-width: 450px;
        border-collapse: collapse;
        text-align: center;
        font-family: 'Noto Sans Bengali', sans-serif;
      }

      .size-table th {
        background-color: #f43f5e;
        color: #ffffff;
        padding: 1.25rem;
        font-weight: 600;
        font-size: 16px;
      }

      .size-table th:first-child { border-top-left-radius: 12px; }
      .size-table th:last-child { border-top-right-radius: 12px; }

      .size-table td {
        padding: 1.125rem;
        font-size: 16px;
        border-bottom: 1px solid #ffe4e6;
        color: #475569;
      }

      .size-table tr:last-child td { border-bottom: none; }
      .size-table tr:hover td { background-color: #fff1f2; color: #f43f5e; font-weight: 600; }

      .guarantee-info {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .guarantee-card {
        background-color: #ffffff;
        padding: 2rem;
        border-radius: 24px;
        border: 2px dashed #f43f5e;
        box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
      }

      .guarantee-headline {
        font-family: 'Noto Serif Bengali', serif;
        font-size: 20px;
        color: #0f172a;
        margin-bottom: 0.5rem;
        font-weight: 700;
      }

      @media (min-width: 640px) { .guarantee-headline { font-size: 24px; } }

      .guarantee-sub {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #f43f5e;
        font-weight: 600;
        margin-bottom: 1.5rem;
        display: block;
        line-height: 1.625;
      }

      .guarantee-details {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .guarantee-item {
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        color: #475569;
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .guarantee-icon {
        color: #f43f5e;
        flex-shrink: 0;
      }

      .reassurance-box {
        padding: 2rem;
        background-color: #fff1f2;
        border-radius: 20px;
        font-family: 'Noto Sans Bengali', sans-serif;
        font-size: 16px;
        line-height: 1.625;
        color: #334155;
        border-left: 5px solid #f43f5e;
      }

      @media (min-width: 768px) { .reassurance-box { font-size: 18px; } }

      @media (max-width: 640px) {
        .size-table th, .size-table td { padding: 1rem 0.75rem; font-size: 14px; }
      }
    </style>
    <section class="size-fit" id="size-fit" data-reveal>
      <div class="size-fit-container">
        <header class="size-fit-header">
          <h2 class="size-headline">সাইজ নিয়ে চিন্তা নেই—আমরা আছি পাশে</h2>
        </header>

        <div class="size-content-grid">
          <div class="table-card">
            <table class="size-table">
              <thead>
                <tr>
                  <th>সাইজ (Size)</th>
                  <th>কোমর (Waist)</th>
                  <th>ওজন (Weight)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>S</td><td>২৪-২৮ ইঞ্চি</td><td>৪৫-৫৫ কেজি</td></tr>
                <tr><td>M</td><td>২৮-৩২ ইঞ্চি</td><td>৫৫-৬৫ কেজি</td></tr>
                <tr><td>L</td><td>৩২-৩৬ ইঞ্চি</td><td>৬৫-৭৫ কেজি</td></tr>
                <tr><td>XL</td><td>৩৬-৪০ ইঞ্চি</td><td>৭৫-৮৫ কেজি</td></tr>
                <tr><td>XXL</td><td>৪০-৪৪ ইঞ্চি</td><td>৮৫-৯৫ কেজি</td></tr>
              </tbody>
            </table>
          </div>

          <div class="guarantee-info">
            <div class="guarantee-card">
              <h3 class="guarantee-headline">ফ্রি সাইজ এক্সচেঞ্জ গ্যারান্টি</h3>
              <span class="guarantee-sub">ভুল সাইজ হলে বিনামূল্যে পাল্টে দেওয়া হবে</span>
              <ul class="guarantee-details">
                <li class="guarantee-item">
                  <svg class="guarantee-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  ডেলিভারির ৭ দিনের মধ্যে এক্সচেঞ্জ করুন
                </li>
                <li class="guarantee-item">
                  <svg class="guarantee-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  কোনো এক্সট্রা খরচ নেই
                </li>
                <li class="guarantee-item">
                  <svg class="guarantee-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  শুধু আমাদের কল বা হোয়াটসঅ্যাপ করুন
                </li>
              </ul>
            </div>

            <div class="reassurance-box">
              "প্রথমবার অনলাইনে শেপওয়্যার কিনছি, সাইজ ঠিক হবে তো?" এই প্রশ্ন আমরা প্রতিদিন শুনি। আর তাই আমরা নিশ্চিত করেছি—আপনার কোনো রিস্ক নেই। সাইজ চার্ট দেখে অর্ডার করুন নিশ্চিন্তে, আর ভুল হলে পাল্টে নিন বিনা খরচে।
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

