import { initReveal, initSmoothScroll } from '../../lib/utils';
import { renderFooter } from './high-waist-shaper/components/Footer';


export const initLandingPageIndex = (appElement) => {
  const landingPages = [
    {
      id: 'high-waist-shaper',
      title: "High Waist Shaper",
      subtitle: "Comfort & Confidence",
      description: "Premium shapewear for saree and kameez. Breathable comfort, smooth fit, and confidence-boosting support.",
      link: "/landing-page/high-waist-shaper/",
      image: "https://images.unsplash.com/photo-1591361528631-de7f0694178a?auto=format&fit=crop&q=80&w=800",
      tag: "Best Seller"
    },
    {
      id: 'high-waist-shaper-belt',
      title: "High Waist Shaper Belt",
      subtitle: "Enhanced Support",
      description: "Advanced waist-cinching technology with adjustable belt for perfect contouring and all-day comfort.",
      link: "/landing-page/high-waist-shaper-belt/",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      tag: "New Arrival"
    }
  ];

  const content = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

      :root {
        --primary: #f43f5e;
        --primary-light: #fecdd3;
        --primary-dark: #e11d48;
        --neutral-900: #0f172a;
        --neutral-800: #1e293b;
        --neutral-600: #475569;
        --neutral-400: #94a3b8;
        --neutral-100: #f1f5f9;
        --bg-main: #fffbfb;
        --glass-bg: rgba(255, 255, 255, 0.8);
        --glass-border: rgba(244, 63, 94, 0.1);
        --shadow-luxury: 0 10px 40px -10px rgba(0, 0, 0, 0.08);
        --font-outfit: 'Outfit', system-ui, sans-serif;
      }

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        background-color: var(--bg-main);
        color: var(--neutral-900);
        font-family: var(--font-outfit);
        background-image: 
          radial-gradient(at 0% 0%, rgba(244, 63, 94, 0.03) 0px, transparent 50%),
          radial-gradient(at 100% 100%, rgba(244, 63, 94, 0.05) 0px, transparent 50%);
        min-height: 100vh;
      }

      .landing-index {
        padding-block: 4rem 8rem;
        max-width: 1200px;
        margin-inline: auto;
        padding-inline: 1.5rem;
      }

      .hero {
        text-align: center;
        margin-bottom: 6rem;
        position: relative;
      }

      .hero-tag {
        display: inline-block;
        padding: 0.5rem 1rem;
        background: var(--primary-light);
        color: var(--primary-dark);
        border-radius: 100px;
        font-size: 0.875rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: 1.5rem;
      }

      .hero h1 {
        font-size: clamp(2.5rem, 8vw, 4.5rem);
        font-weight: 800;
        line-height: 1.1;
        letter-spacing: -0.02em;
        margin-bottom: 1.5rem;
        background: linear-gradient(135deg, var(--neutral-900) 0%, var(--primary-dark) 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .hero p {
        font-size: 1.25rem;
        color: var(--neutral-600);
        max-width: 600px;
        margin-inline: auto;
        line-height: 1.6;
      }

      .landing-grid {
        display: grid;
        grid-template_columns: repeat(auto-fill, minmax(380px, 1fr));
        gap: 3rem;
      }

      .landing-card {
        position: relative;
        text-decoration: none;
        color: inherit;
        border-radius: 32px;
        overflow: hidden;
        background: white;
        border: 1px solid var(--glass-border);
        box-shadow: var(--shadow-luxury);
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        flex-direction: column;
        height: 100%;
        opacity: 0;
        transform: translateY(20px);
      }

      .landing-card.active {
        opacity: 1;
        transform: translateY(0);
      }

      .landing-card:hover {
        transform: translateY(-12px);
        box-shadow: 0 30px 60px -15px rgba(244, 63, 94, 0.15);
        border-color: var(--primary);
      }

      .card-image-wrap {
        position: relative;
        aspect-ratio: 4/5;
        overflow: hidden;
      }

      .card-image-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .landing-card:hover .card-image-wrap img {
        transform: scale(1.08);
      }

      .card-badge {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        padding: 0.5rem 1rem;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        border-radius: 100px;
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--primary-dark);
        border: 1px solid var(--primary-light);
        z-index: 2;
      }

      .card-body {
        padding: 2.5rem;
        display: flex;
        flex-direction: column;
        flex-grow: 1;
        background: linear-gradient(to bottom, transparent, white 20%);
        margin-top: -60px;
        position: relative;
        z-index: 1;
      }

      .card-subtitle {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--primary);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: 0.5rem;
      }

      .card-title {
        font-size: 1.75rem;
        font-weight: 700;
        margin-bottom: 1rem;
        color: var(--neutral-900);
      }

      .card-desc {
        color: var(--neutral-600);
        margin-bottom: 2rem;
        line-height: 1.6;
        flex-grow: 1;
      }

      .card-cta {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 700;
        color: var(--primary-dark);
        font-size: 1rem;
        transition: gap 0.3s ease;
      }

      .landing-card:hover .card-cta {
        gap: 1.25rem;
      }

      .card-cta svg {
        width: 20px;
        height: 20px;
        stroke-width: 2.5;
      }

      @media (max-width: 640px) {
        .landing-grid {
          grid-template_columns: 1fr;
        }
        .hero h1 {
          font-size: 2.75rem;
        }
      }
    </style>

    <div class="landing-index">
      <header class="hero" data-reveal>
        <div class="hero-tag">Luxury Outfit Originals</div>
        <h1>Elevate Your Beauty</h1>
        <p>Discover our curated collection of premium shapewear and luxury essentials designed to empower your everyday look.</p>
      </header>

      <div class="landing-grid">
        ${landingPages.map((page, index) => `
          <a href="${page.link}" class="landing-card" data-reveal style="transition-delay: ${index * 150}ms">
            <div class="card-image-wrap">
              <span class="card-badge">${page.tag}</span>
              <img src="${page.image}" alt="${page.title}" loading="lazy">
            </div>
            <div class="card-body">
              <span class="card-subtitle">${page.subtitle}</span>
              <h2 class="card-title">${page.title}</h2>
              <p class="card-desc">${page.description}</p>
              <div class="card-cta">
                <span>View Collection</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </div>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
    ${renderFooter()}
  `;


  appElement.innerHTML = content;
  
  // Re-run initReveal since we added data-reveal attributes
  setTimeout(() => {
    initReveal();
    initSmoothScroll();
  }, 100);
};

