# Product Requirements Document (PRD)

## Luxury Outfit — D2C eCommerce Website

---

## 1. Product Overview

Luxury Outfit is a newly launched D2C women's innerwear brand targeting Bangladeshi women. The ecommerce website serves as the primary sales channel, built to convert social media traffic into purchases by establishing trust, communicating sizing clearly, and providing a seamless buying experience.

---

## 2. Business Objectives

- Achieve ৳1,00,000–৳4,00,000 monthly revenue within 12 months
- Sell 100–350 products per month
- Build brand recognition and trust in Bangladesh's D2C innerwear space
- Establish a single hero product focus within the first 90 days
- Collect customer reviews and build trust assets (return/exchange policy, size guides)

---

## 3. Target Audience

### ICP-1 — Shapewear Buyer

- Age 23–38, urban/semi-urban Bangladesh
- Income ৳25,000–৳70,000/month
- Wears saree/salwar kameez for office, events, and family programs
- Pain points: belly bulge visibility, poor-fitting shapewear, fear of discomfort during long hours
- Budget: ৳800–৳1,200

### ICP-2 — Bras & Panties Buyer

- Age 20–35, urban/semi-urban Bangladesh
- Income ৳18,000–৳45,000/month
- University students, junior job holders, homemakers
- Pain points: poor quality, sizing confusion online, discomfort after hours of wear
- Budget: ৳600–৳1,000

Both segments are **problem-aware**, discover via social media/Daraz, and require trust signals (reviews, size charts, exchange policy) before buying.

---

## 4. Positioning & Messaging

**Unique Value Proposition:** Comfortable, reliable innerwear designed specifically for Bangladeshi women's lifestyle — with clear sizing, real customer reviews, and hassle-free exchanges.

**Brand Tone:** Warm, empathetic, conversational, culturally sensitive. Speaks like a trusted friend. Avoids body-shaming, overly salesy, or sexualized language.

**Core Themes:**

- "Confidence starts with comfort"
- "Designed for Bangladeshi girls and women"
- "No more compromise, no more adjustment"

**Language:** Primarily Bangla or Bangla-English mix. Incorporate phrases like _নিরাপদ কেনাকাটা_ and _সারাদিন আরাম_ where appropriate.

---

## 5. Core Features & Functionality

### Product Catalog

- Product listing page with category filters (Shapewear, Bras, Panties, Loungewear, etc.)
- Product detail page with size chart, fabric details, use-case description, and real product images
- Hero product section on homepage highlighting the primary focus product

### Trust & Conversion

- Customer review display on product pages (star rating + text)
- Return/exchange policy clearly visible on product and cart pages
- Size guide modal or page per product category
- "Real Bangladeshi customer" visual style in product imagery

### Cart & Checkout

- Add to cart and quantity selector
- Guest checkout (no mandatory account creation)
- Order summary with delivery cost display (৳70 inside Dhaka / ৳140 outside)
- Cash on Delivery (COD) support — primary payment method in Bangladesh
- Mobile bKash/Nagad payment integration (optional at launch)

### Order Management

- Order confirmation page and SMS/email notification
- Basic order status page (order placed → shipped → delivered)

### Customer Account (Optional at Launch)

- Order history
- Saved address

### Content

- About Us page (brand story, values)
- FAQ page (sizing, delivery, return/exchange)
- Contact page (WhatsApp/Facebook Messenger integration preferred)

---

## 6. Page Structure & Sitemap

```
Home
├── Product Listing (/products)
│   ├── Shapewear
│   ├── Bras
│   ├── Panties
│   ├── Loungewear
│   └── Saree Shapewear
├── Product Detail (/products/[slug])
├── Landing Pages (/landing-pages)
│   ├──
│   ├──
│   └──
├── Cart (/cart)
├── Checkout (/checkout)
├── Order Confirmation (/order/confirmation)
├── Order Status (/order/[id])
├── About Us (/about)
├── FAQ (/faq)
├── Contact (/contact)
├── Return & Exchange Policy (/policy/return-exchange)
└── Size Guide (/size-guide)
```

---

## 7. Landing Pages

### Overview

Landing pages are standalone, conversion-focused pages each built around a single product. They are separate from the main product catalog and designed primarily to receive paid social media traffic (Facebook/Instagram ads, reels). Each landing page is optimized to drive a single action: purchase.

The `/landing-pages/` index lists all available landing pages. A user can click any entry to reach the individual product landing page.

### Landing Page Design Principles

- **Single focus:** No navigation header linking away from the page. The only exit paths are the order CTA and WhatsApp contact.
- **Mobile-first:** Designed and tested primarily for Android Chrome on mid-range and low-end devices.
- **Minimal friction:** No account creation, no cart flow — direct order form or redirect to a pre-filled checkout.

### Adding New Landing Pages

When a new product landing page is needed, it follows the same template structure above and is added as a new route under `/landing-pages/[product-slug]/`. The index at `/landing-pages/` updates automatically to list it.

---

## 8. User Flows

### Primary Purchase Flow

1. User lands on homepage (via social media ad/reel)
2. Views hero product or browses category
3. Opens product detail page → reviews size chart → reads customer reviews
4. Selects size → adds to cart
5. Proceeds to checkout → enters delivery info
6. Selects COD → places order
7. Receives order confirmation (SMS/on-screen)

### Landing Page Purchase Flow

1. User clicks a social media ad for a specific product
2. Lands directly on the relevant landing page (e.g., `/landing-pages/high-waist-shaper/`)
3. Reads headline, scrolls through highlights, size guide, and reviews
4. Selects size → taps order CTA
5. Completes checkout with COD
6. Receives order confirmation (SMS/on-screen)

### Hesitant Buyer Flow

1. User visits product page or landing page but hesitates
2. Reads return/exchange policy → views size guide → checks reviews
3. Contacts via WhatsApp/Messenger for size help
4. Returns and completes purchase

### Post-Purchase Review Flow

1. Order delivered
2. Customer receives follow-up SMS/message requesting review
3. Customer submits review via simple form or WhatsApp-based collection

---

## 9. Technical Requirements

### Must-Have Integrations

- **WhatsApp Contact Button:** Direct link to brand WhatsApp for pre-purchase queries

### Performance Requirements

- Page load < 2 seconds on mobile (3G/4G Bangladesh networks)
- Lighthouse Performance Score > 85
- Images served via Cloudflare CDN with WebP format
- Lazy loading on all product images

### SEO Requirements

- Static HTML output from Astro for all product and content pages
- Unique meta title and description per page
- Structured data (JSON-LD) for Product schema on product detail pages
- Bangla-language content support with correct `lang` attribute
- Sitemap auto-generation and robots.txt
- Clean, descriptive URL slugs (e.g., `/products/saree-shapewear-petticoat`)

### Landing Page Technical Notes

- Each landing page is a static Astro page sharing a dedicated landing page layout (separate from the main site layout)
- No global navigation header; footer is minimal (brand name, WhatsApp link, policy link only)
- Landing pages are included in `sitemap.xml` but tagged with `noindex` by default until confirmed ready for organic traffic
- UTM parameters from ad traffic should be preserved through to the checkout page for conversion tracking

---

## 10. Launch Checklist

- [ ] Hero product page live with real images, size chart, and description
- [ ] Return/exchange policy page published
- [ ] Size guide page/modal live
- [ ] COD checkout
- [ ] Order confirmation
- [ ] WhatsApp contact button visible on product and contact pages
- [ ] Mobile responsiveness tested on Android (Chrome) and low-end devices
- [ ] Page load speed verified < 2s on mobile
- [ ] robots.txt and sitemap.xml live
- [ ] Meta titles and descriptions set for all pages
- [ ] Privacy policy / basic legal page published
- [ ] At least 3–5 customer reviews collected before first paid ad campaign
- [ ] `/landing-pages/` index page live and listing all active landing pages
- [ ] At least one landing page live and tested end-to-end before first paid ad
- [ ] Landing page ad-match verified (headline/imagery matches ad creative)
- [ ] UTM parameter passthrough confirmed to checkout
