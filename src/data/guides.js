// Guides: answer-first articles that bring buyers to the site from Google and AI assistants.
// Each section is { h: heading, p: [paragraphs], list?: [items], table?: { head: [], rows: [[]] } }.
// Keep facts current: the Shopify plan prices below were checked against shopify.com/pricing in December 2026.

export const guides = [
  {
    slug: 'shopify-store-cost',
    title: 'How Much Does a Shopify Store Cost in 2026?',
    seoTitle: 'How Much Does a Shopify Store Cost in 2026? | Codvilo',
    description: 'What a Shopify store really costs in 2026: Shopify plans, themes, apps, payment fees and design, with real example budgets for new brands.',
    eyebrow: 'Guide · Ecommerce',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMins: 7,
    answer: 'A Shopify store costs from $39 a month for the Shopify plan itself ($29 a month if you pay yearly), plus a one-time setup cost. Doing it yourself with a free theme can cost almost nothing upfront; a professionally designed and built store typically costs from a few hundred to a few thousand dollars. Codvilo builds a complete store for $799.',
    sections: [
      {
        h: 'The short answer',
        p: [
          'Running a Shopify store has two kinds of cost: monthly costs to keep it live (your Shopify plan, any paid apps, and payment fees on each sale) and a one-time cost to get it designed, filled with products and launched.',
          'Most new brands spend between $40 and $150 a month to run the store, plus a one-time build cost that depends on whether you do it yourself or hire someone.',
        ],
      },
      {
        h: 'Shopify plan prices',
        p: ['Every store needs a Shopify plan. These are Shopify’s published prices in US dollars (December 2026); check shopify.com/pricing for your country, as prices can vary by region.'],
        table: {
          head: ['Plan', 'Paid monthly', 'Paid yearly', 'Best for'],
          rows: [
            ['Basic', '$39 / month', '$29 / month', 'New stores and small catalogues'],
            ['Grow', '$105 / month', '$79 / month', 'Growing stores with staff and more sales'],
            ['Advanced', '$399 / month', '$299 / month', 'High-volume stores needing advanced reports'],
          ],
        },
      },
      {
        h: 'Other running costs',
        list: [
          '<b>Payment processing:</b> a small percentage plus a fixed fee on each card sale. The rate depends on your plan and country, so check Shopify’s pricing page for yours.',
          '<b>Apps:</b> many essential apps (reviews, email sign-up, WhatsApp chat) have free plans. Paid apps usually cost $5–$50 a month each. Most new stores need only a few.',
          '<b>Domain:</b> roughly $10–$20 a year for a .com.',
          '<b>Theme:</b> Shopify offers free themes; premium themes are a one-time purchase. A good free theme, well customised, is enough for most new brands.',
        ],
      },
      {
        h: 'One-time cost to build the store',
        p: ['This is where costs vary most. There are three common routes:'],
        table: {
          head: ['Route', 'Typical cost', 'What you get'],
          rows: [
            ['Do it yourself', 'Your time', 'A store on a template. Works if you have time and an eye for design.'],
            ['Freelancer or agency package', '$500 – $1,500', 'A complete, professionally set-up store on a customised theme.'],
            ['Custom design & development', '$3,000+', 'A fully custom design, custom features and integrations.'],
          ],
        },
      },
      {
        h: 'Example budgets',
        list: [
          '<b>Starting out on a tight budget:</b> Basic plan paid yearly ($29/month), free theme, free apps, built yourself. Around $350 for the first year, plus your time.',
          '<b>Professional launch:</b> Basic plan paid yearly, two or three paid apps, and a professionally built store. Around $500–$700 a year to run, plus a one-time build cost such as Codvilo’s $799 complete store.',
          '<b>Established brand:</b> Grow plan, several paid apps and a custom design. Expect $1,500+ a year to run and a larger build budget.',
        ],
      },
      {
        h: 'How to keep the cost down',
        list: [
          'Pay for Shopify yearly: it is about 25% cheaper than monthly on the Basic plan.',
          'Start on Basic; upgrade only when you need staff accounts or lower card fees.',
          'Install apps only when they earn their place; every app adds cost and can slow the store.',
          'Have your photos, product descriptions and logo ready before the build. It saves time and money.',
        ],
      },
      {
        h: 'What Codvilo’s $799 Shopify store includes',
        p: ['A complete, ready-to-sell store: custom design on a premium theme, up to 25 products, core and policy pages, payments, shipping and tax set up, essential apps, basic SEO, Google Analytics and Meta Pixel, and a handover video with 14 days of support, delivered in 7–10 working days. Your Shopify plan and any paid theme or app fees are separate.'],
      },
    ],
    faq: [
      { q: 'Is Shopify free to use?', a: 'No. Shopify offers a free trial, then you need a paid plan. The Basic plan is $39 a month, or $29 a month when paid yearly (December 2026 prices).' },
      { q: 'Do I have to buy a Shopify theme?', a: 'No. Shopify has free themes that work well for most new stores. Premium themes are a one-time purchase and can be worth it for larger catalogues or specific layouts.' },
      { q: 'How much does it cost to hire someone to build a Shopify store?', a: 'A professionally built store on a customised theme typically costs $500–$1,500. Fully custom designs usually start around $3,000. Codvilo builds a complete store for $799.' },
      { q: 'Are there fees on every sale?', a: 'Yes. Card payments have a processing fee per transaction, which depends on your plan and country. Shopify lists the current rates on its pricing page.' },
    ],
    cta: { text: 'Get a complete Shopify store for $799', href: '/services/shopify-development/#pricing' },
    related: ['/services/shopify-development/', '/guides/shopify-vs-woocommerce/', '/free-store-audit/'],
    sources: [{ name: 'Shopify pricing', url: 'https://www.shopify.com/pricing' }],
  },
  {
    slug: 'shopify-vs-woocommerce',
    title: 'Shopify vs WooCommerce: Which Is Better for Your Store?',
    seoTitle: 'Shopify vs WooCommerce (2026): Which Is Better? | Codvilo',
    description: 'Shopify vs WooCommerce compared on cost, ease of use, design, speed, payments and growth, with a clear recommendation for every kind of business.',
    eyebrow: 'Guide · Ecommerce',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMins: 6,
    answer: 'Choose Shopify if you want a store that is quick to launch, easy to run and handles hosting and security for you: it suits most brands. Choose WooCommerce if you already run a WordPress site, need deep customisation, or want full control of your hosting and code.',
    sections: [
      {
        h: 'The quick comparison',
        table: {
          head: ['', 'Shopify', 'WooCommerce'],
          rows: [
            ['What it is', 'An all-in-one hosted platform', 'A free plugin that turns WordPress into a store'],
            ['Monthly cost', 'From $39/month ($29 paid yearly)', 'Plugin is free; you pay for hosting, domain and extensions'],
            ['Ease of use', 'Very easy; no technical upkeep', 'Easy once set up; you manage updates and hosting'],
            ['Hosting & security', 'Included', 'Your responsibility (via your host)'],
            ['Customisation', 'Wide, within Shopify’s system', 'Almost unlimited; full access to the code'],
            ['Best for', 'Most brands, especially fashion, beauty and DTC', 'WordPress sites, content-led brands, custom builds'],
          ],
        },
      },
      {
        h: 'Cost',
        p: ['Shopify has a predictable monthly fee that includes hosting. WooCommerce itself is free, but you pay for hosting, and often for premium extensions and a theme. A small WooCommerce store can be cheaper to run; a larger one with many paid extensions can cost as much as Shopify or more, and needs more maintenance time.'],
      },
      {
        h: 'Ease of use and upkeep',
        p: ['Shopify takes care of hosting, updates, security and speed, so you can focus on selling. WooCommerce runs on your own WordPress site, which means keeping WordPress, the theme and plugins updated, and making sure backups and security are in place. If no one on your team wants that job, Shopify is the safer choice.'],
      },
      {
        h: 'Design and flexibility',
        p: ['Both can look premium. Shopify’s themes are polished and consistent, and most design needs can be met without code. WooCommerce gives complete freedom, which is ideal for unusual product setups or heavily customised layouts, but that freedom takes more development time.'],
      },
      {
        h: 'Payments and selling channels',
        p: ['Shopify connects to many payment gateways and makes it simple to sell on Instagram, Facebook and Google from one dashboard. WooCommerce supports a wide range of gateways through extensions, including local providers, which can be useful in some countries.'],
      },
      {
        h: 'Our recommendation',
        list: [
          '<b>Launching a new brand or moving from Instagram/WhatsApp selling:</b> Shopify.',
          '<b>Fashion, beauty and lifestyle brands:</b> Shopify, for its polished themes and social selling.',
          '<b>Already on WordPress with lots of content:</b> WooCommerce.',
          '<b>Need unusual custom features or full code control:</b> WooCommerce.',
          '<b>Not sure?</b> Send us your plans and we will recommend one honestly; we build on both.',
        ],
      },
    ],
    faq: [
      { q: 'Is Shopify easier than WooCommerce?', a: 'Yes, for most people. Shopify includes hosting, security and updates, so there is less to manage. WooCommerce gives more control but needs more upkeep.' },
      { q: 'Is WooCommerce cheaper than Shopify?', a: 'The WooCommerce plugin is free, but you pay for hosting and often for extensions. Small stores can be cheaper to run on WooCommerce; larger stores can end up costing about the same once extensions and maintenance are included.' },
      { q: 'Can I move from WooCommerce to Shopify later?', a: 'Yes. Products, customers and orders can be moved to Shopify, with redirects so you keep your search rankings. Codvilo handles WooCommerce to Shopify migrations.' },
    ],
    cta: { text: 'Not sure? Get a free store audit', href: '/free-store-audit/' },
    related: ['/services/shopify-development/', '/services/woocommerce-development/', '/services/woocommerce-to-shopify-migration/'],
    sources: [{ name: 'Shopify pricing', url: 'https://www.shopify.com/pricing' }],
  },
  {
    slug: 'shopify-store-not-getting-sales',
    title: 'Why Is My Shopify Store Not Getting Sales? 10 Fixes',
    seoTitle: 'Shopify Store Not Getting Sales? 10 Fixes That Work | Codvilo',
    description: 'Getting visitors but no sales on Shopify? The 10 most common causes, from slow pages and weak product photos to checkout friction, and how to fix each.',
    eyebrow: 'Guide · Conversion',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMins: 8,
    answer: 'Most Shopify stores that get visitors but no sales have one of a few problems: the store is slow or awkward on phones, product pages don’t build enough trust, prices and shipping costs are unclear until checkout, or the traffic isn’t the right audience. Fix the mobile experience and product pages first: they cause the most lost sales.',
    sections: [
      {
        h: 'First, check where people drop off',
        p: ['In Shopify Analytics, look at the online store conversion funnel: sessions, added to cart, reached checkout and completed. If few people add to cart, the problem is usually the product page. If many add to cart but few finish, the problem is usually shipping costs, trust or the checkout itself.'],
      },
      {
        h: '10 common reasons and how to fix them',
        list: [
          '<b>1. The store is slow.</b> Compress images, remove apps you don’t use, and avoid heavy pop-ups. Every extra second costs sales, especially on mobile data.',
          '<b>2. It doesn’t work well on phones.</b> Most shoppers buy on mobile. Check that buttons are easy to tap, text is readable and the “Add to cart” button is visible without scrolling far.',
          '<b>3. Weak product photos.</b> Use clear, well-lit photos from several angles, plus lifestyle shots and, for clothing, photos on a model. Photos sell more than words.',
          '<b>4. Thin product descriptions.</b> Answer the questions a shopper would ask in person: size, material, fit, care, what’s included and delivery time.',
          '<b>5. No reviews or social proof.</b> Add a reviews app and ask every early customer for a review. Show real customer photos if you can.',
          '<b>6. Surprise shipping costs.</b> Show shipping costs and delivery times on product pages. Unexpected costs at checkout are one of the biggest reasons people abandon carts.',
          '<b>7. Unclear returns and contact details.</b> Make your return policy, contact options and WhatsApp easy to find. Trust grows when help is visible.',
          '<b>8. Too few payment options.</b> Offer the payment methods your customers expect, including cash on delivery where it is common.',
          '<b>9. The wrong traffic.</b> Visitors from broad, untargeted ads rarely buy. Target people who match your customer and send them to the most relevant product, not just the homepage.',
          '<b>10. No reason to buy now.</b> Use launches, limited stock, bundles or a first-order offer, honestly, to give people a reason to decide today.',
        ],
      },
      {
        h: 'A quick 15-minute check',
        list: [
          'Open your store on your phone using mobile data, not Wi-Fi. Is it fast?',
          'Pick your best-selling product. Would you buy it from these photos and this description?',
          'Add it to the cart and go to checkout. Was anything confusing or surprising?',
          'Can you find shipping costs, returns and a way to contact you within two taps?',
        ],
      },
      {
        h: 'Want a second pair of eyes?',
        p: ['Codvilo offers a free store audit: send your store link and Mohsin will review it personally and email you the quick wins that would make the biggest difference, with no obligation.'],
      },
    ],
    faq: [
      { q: 'Why do I get visitors but no sales on Shopify?', a: 'Usually the product pages don’t build enough trust, the store is slow or awkward on phones, shipping costs appear as a surprise at checkout, or the traffic is not the right audience.' },
      { q: 'What is a good conversion rate for a Shopify store?', a: 'It varies by industry, price and traffic source. Rather than chasing an average, track your own rate month to month and improve the step where most people drop off.' },
      { q: 'How can I get a free review of my Shopify store?', a: 'Use Codvilo’s free store audit at codvilo.com/free-store-audit. Mohsin reviews the store personally and emails the most valuable quick wins.' },
    ],
    cta: { text: 'Get a free store audit', href: '/free-store-audit/' },
    related: ['/free-store-audit/', '/services/shopify-development/', '/services/photography-video/'],
    sources: [],
  },
];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
