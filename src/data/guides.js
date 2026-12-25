// Guides: answer-first articles that bring buyers to the site from Google and AI assistants.
import { moreGuides } from './guides-more.js';
import { guides3 } from './guides-3.js';

// Section shape: { h, p?, list?, steps?, table?: { head, rows }, sub?: [{ h, p?, list? }], tip? }.
// Keep facts current: the Shopify plan prices below were checked against shopify.com/pricing in December 2026.

export const guides = [
  {
    slug: 'shopify-store-cost',
    category: 'Ecommerce',
    title: 'How Much Does a Shopify Store Cost in 2026? Full Price Breakdown',
    seoTitle: 'How Much Does a Shopify Store Cost in 2026? | Codvilo',
    description: 'What a Shopify store really costs in 2026: Shopify plan prices, apps, themes, payment fees, design and setup, with example budgets for new brands.',
    eyebrow: 'Guide · Ecommerce',
    published: '2026-12-07',
    updated: '2026-12-15',
    answer: 'A Shopify store costs from $39 a month for the Shopify plan ($29 a month if you pay yearly), plus a one-time setup cost. Building it yourself with a free theme costs almost nothing upfront; a professionally designed and built store typically costs from a few hundred to a few thousand dollars. Most new brands spend $40–$150 a month to run their store. Codvilo builds a complete store for $799.',
    sections: [
      {
        h: 'Shopify cost at a glance',
        p: [
          'Running a Shopify store has two kinds of cost: <b>monthly costs</b> to keep it live (your Shopify plan, any paid apps, and payment fees on each sale) and a <b>one-time cost</b> to get it designed, filled with products and launched.',
          'Most new brands spend between $40 and $150 a month to run the store, plus a one-time build cost that depends on whether you do it yourself or hire someone. The rest of this guide breaks down every cost so you can plan a realistic budget.',
        ],
        table: {
          head: ['Cost', 'Type', 'Typical amount'],
          rows: [
            ['Shopify plan', 'Monthly', '$29–$399 (Basic to Advanced)'],
            ['Payment processing', 'Per sale', 'A percentage + fixed fee per card payment'],
            ['Apps', 'Monthly', '$0–$100+, depending on how many'],
            ['Domain', 'Yearly', '$10–$20 for a .com'],
            ['Theme', 'One-time', 'Free, or a one-time premium theme fee'],
            ['Design & setup', 'One-time', 'Your time, or about $500–$5,000+ to hire help'],
          ],
        },
      },
      {
        h: 'Shopify plan prices (2026)',
        p: ['Every store needs a Shopify plan. These are Shopify’s published prices in US dollars (December 2026). Prices can vary by country, so check shopify.com/pricing for yours.'],
        table: {
          head: ['Plan', 'Paid monthly', 'Paid yearly', 'Best for'],
          rows: [
            ['Basic', '$39 / month', '$29 / month', 'New stores and small catalogues'],
            ['Grow', '$105 / month', '$79 / month', 'Growing stores with staff and more sales'],
            ['Advanced', '$399 / month', '$299 / month', 'High-volume stores needing advanced reports'],
            ['Plus', 'From about $2,300 / month', 'n/a', 'Large, established brands'],
          ],
        },
        tip: 'Paying yearly saves about 25% on the Basic plan. If you are serious about launching, it is the easiest saving you will make.',
      },
      {
        h: 'Other monthly running costs',
        sub: [
          {
            h: 'Payment processing fees',
            p: ['Every card payment carries a small percentage plus a fixed fee. The exact rate depends on your plan and country, and higher plans have lower rates. If you use a payment provider other than Shopify Payments, Shopify may also add its own transaction fee on top of the provider’s fee, so check the current rates on Shopify’s pricing page.'],
          },
          {
            h: 'Shopify apps',
            p: ['Apps add features such as reviews, email sign-up, WhatsApp chat, upsells and subscriptions. Many essential apps have free plans; paid apps usually cost $5–$50 a month each. Most new stores need only three to five apps.'],
          },
          {
            h: 'Domain and email',
            p: ['A .com domain costs roughly $10–$20 a year. A business email address usually costs a few dollars per user per month.'],
          },
          {
            h: 'Email marketing',
            p: ['Most email marketing apps are free up to a certain number of contacts, then charge monthly as your list grows. It is usually worth it: email is one of the cheapest ways to get repeat sales.'],
          },
        ],
      },
      {
        h: 'One-time cost to build a Shopify store',
        p: ['This is where costs vary most. There are three common routes:'],
        table: {
          head: ['Route', 'Typical cost', 'What you get', 'Best for'],
          rows: [
            ['Do it yourself', 'Your time', 'A store on a template', 'Tight budgets, people with time and an eye for design'],
            ['Freelancer or studio package', '$500 – $1,500', 'A complete, professionally set-up store on a customised theme', 'Most new and growing brands'],
            ['Custom design & development', '$3,000+', 'A fully custom design, custom features and integrations', 'Established brands with specific needs'],
          ],
        },
        sub: [
          {
            h: 'Free theme or premium theme?',
            p: ['Shopify offers free themes that look good and load fast. Premium themes are a one-time purchase and add layouts and features that suit larger catalogues or specific styles. A well-customised free theme is enough for most new brands; what matters more is your photos, product pages and brand.'],
          },
        ],
      },
      {
        h: 'Example Shopify budgets',
        table: {
          head: ['Scenario', 'First-year running cost', 'One-time build'],
          rows: [
            ['Starting on a tight budget: Basic yearly, free theme, free apps, DIY', 'About $350', 'Your time'],
            ['Professional launch: Basic yearly, 2–3 paid apps, built by a studio', 'About $500–$700', 'For example, $799 with Codvilo'],
            ['Established brand: Grow plan, several apps, custom design', '$1,500+', '$3,000+'],
          ],
        },
        p: ['These figures cover the store itself. Plan a separate budget for stock, photography and marketing.'],
      },
      {
        h: 'Costs people often forget',
        list: [
          '<b>Product photography:</b> professional photos and reels for your products and launch. See our <a href="/guides/product-photography-guide/">product photography guide</a>.',
          '<b>Marketing budget:</b> a store needs visitors. Set aside a monthly budget for ads, creators or content from day one.',
          '<b>Packaging and shipping supplies:</b> mailers, boxes, tissue and thank-you cards.',
          '<b>Samples and test orders:</b> ordering your own products and testing delivery.',
          '<b>Your time:</b> orders, customer messages and content take hours every week.',
        ],
      },
      {
        h: 'How to keep your Shopify costs down',
        steps: [
          'Pay for Shopify yearly instead of monthly.',
          'Start on the Basic plan; upgrade only when you need more staff accounts, lower card rates or better reports.',
          'Install apps only when they earn their place. Every app adds cost and can slow the store.',
          'Use a free theme and spend the money on great product photos instead.',
          'Have your logo, photos, product names, prices and descriptions ready before the build. It saves time and money.',
        ],
      },
      {
        h: 'Which Shopify plan should you choose?',
        table: {
          head: ['If you are…', 'Start with'],
          rows: [
            ['Launching your first store', 'Basic, paid yearly'],
            ['Selling regularly with a small team', 'Grow'],
            ['Doing high volume and need advanced reports', 'Advanced'],
            ['An established brand with complex needs', 'Plus'],
          ],
        },
        p: ['You can upgrade at any time, so there is no reason to pay for features you don’t need yet. Shopify Plus adds more checkout customisation, automation and staff accounts, but most new and growing brands don’t need it.'],
      },
      {
        h: 'Questions to ask before hiring a Shopify developer',
        list: [
          'Is the price fixed, and exactly what does it include (pages, number of products, apps, revisions)?',
          'Will the store be built on my own Shopify account, so I own it?',
          'Which theme will you use, and is it free or paid?',
          'Will you set up payments, shipping, taxes, SEO and analytics?',
          'Do I get training or a handover video, and support after launch?',
          'Can I see Shopify stores you have built before?',
        ],
        tip: 'Before you launch, run through our <a href="/guides/shopify-launch-checklist/">Shopify launch checklist</a>.',
      },
      {
        h: 'What Codvilo’s $799 Shopify store includes',
        list: [
          'Custom store design on a premium theme, styled to your brand.',
          'Homepage, collection, product, cart, About, Contact, FAQ and policy pages.',
          'Up to 25 products uploaded with variants and collections.',
          'Payments, shipping and tax settings configured.',
          'Essential apps: reviews, email sign-up and WhatsApp chat.',
          'Basic SEO, Google Search Console, Google Analytics and Meta Pixel.',
          'A handover video and 14 days of support, delivered in 7–10 working days.',
        ],
        p: ['Your Shopify plan and any paid theme or app fees are separate. See the full <a href="/services/shopify-development/">Shopify store package</a>.'],
      },
    ],
    faq: [
      { q: 'Is Shopify free to use?', a: 'No. Shopify offers a free trial, then you need a paid plan. The Basic plan is $39 a month, or $29 a month when paid yearly (December 2026 prices).' },
      { q: 'How much does Shopify cost per month?', a: 'Shopify plans cost $39, $105 or $399 a month paid monthly, or $29, $79 or $299 a month paid yearly, for Basic, Grow and Advanced. Shopify Plus starts from about $2,300 a month. Apps and payment fees are extra.' },
      { q: 'Do I have to buy a Shopify theme?', a: 'No. Shopify has free themes that work well for most new stores. Premium themes are a one-time purchase and can be worth it for larger catalogues or specific layouts.' },
      { q: 'How much does it cost to hire someone to build a Shopify store?', a: 'A professionally built store on a customised theme typically costs $500–$1,500. Fully custom designs usually start around $3,000. Codvilo builds a complete store for $799.' },
      { q: 'Are there fees on every Shopify sale?', a: 'Yes. Card payments have a processing fee per transaction, which depends on your plan and country. Using a third-party payment provider can add a Shopify transaction fee. Shopify lists current rates on its pricing page.' },
    ],
    cta: { text: 'Get a complete Shopify store for $799', href: '/services/shopify-development/#pricing' },
    related: ['/tools/shopify-cost-calculator/', '/services/shopify-development/', '/guides/shopify-vs-woocommerce/', '/guides/shopify-launch-checklist/', '/free-store-audit/'],
    sources: [{ name: 'Shopify pricing', url: 'https://www.shopify.com/pricing' }],
  },
  {
    slug: 'shopify-vs-woocommerce',
    category: 'Ecommerce',
    title: 'Shopify vs WooCommerce (2026): Which Is Better for Your Store?',
    seoTitle: 'Shopify vs WooCommerce (2026): Which Is Better? | Codvilo',
    description: 'Shopify vs WooCommerce compared on cost, ease of use, design, SEO, speed, security and growth, with a clear recommendation for every kind of business.',
    eyebrow: 'Guide · Ecommerce',
    published: '2026-12-07',
    updated: '2026-12-15',
    answer: 'Choose Shopify if you want a store that is quick to launch, easy to run and handles hosting, security and updates for you: it suits most brands, especially fashion, beauty and lifestyle. Choose WooCommerce if you already run a WordPress site, need deep customisation, or want full control of your hosting and code.',
    sections: [
      {
        h: 'Shopify vs WooCommerce: the quick comparison',
        table: {
          head: ['', 'Shopify', 'WooCommerce'],
          rows: [
            ['What it is', 'An all-in-one hosted ecommerce platform', 'A free plugin that turns WordPress into a store'],
            ['Monthly cost', 'From $39/month ($29 paid yearly)', 'Plugin is free; you pay for hosting, domain and extensions'],
            ['Ease of use', 'Very easy; no technical upkeep', 'Easy once set up; you manage updates and hosting'],
            ['Hosting & security', 'Included', 'Your responsibility (via your host)'],
            ['Customisation', 'Wide, within Shopify’s system', 'Almost unlimited; full access to the code'],
            ['SEO', 'Strong technical base out of the box', 'Full control, excellent for content'],
            ['Support', '24/7 Shopify support', 'Your host, developer and community forums'],
            ['Best for', 'Most brands, especially fashion, beauty and DTC', 'WordPress sites, content-led brands, custom builds'],
          ],
        },
      },
      {
        h: 'What is Shopify?',
        p: ['Shopify is a hosted ecommerce platform. You pay a monthly plan, and Shopify runs the servers, security, checkout and updates. You choose a theme, add products and apps, and start selling. It is built for people who want to focus on their products and marketing, not on running a website.'],
      },
      {
        h: 'What is WooCommerce?',
        p: ['WooCommerce is a free, open-source plugin for WordPress. You install it on your own WordPress site, hosted wherever you choose. Because you own the whole setup, you can change almost anything, but you are also responsible for hosting, updates, backups and security.'],
      },
      {
        h: 'Cost: which is cheaper?',
        p: [
          'Shopify has a predictable monthly fee that includes hosting. WooCommerce itself is free, but you pay for hosting, and often for premium extensions and a theme.',
          'A small WooCommerce store can be cheaper to run. A larger one with many paid extensions, better hosting and regular developer time can cost as much as Shopify or more. Read our <a href="/guides/shopify-store-cost/">Shopify cost guide</a> for a full breakdown.',
        ],
        table: {
          head: ['Cost', 'Shopify', 'WooCommerce'],
          rows: [
            ['Platform', '$29–$399/month', 'Free'],
            ['Hosting', 'Included', 'Paid separately; varies widely'],
            ['Theme', 'Free or one-time premium', 'Free or one-time / yearly premium'],
            ['Apps / extensions', 'Often monthly', 'Often yearly licences'],
            ['Maintenance', 'Minimal', 'Updates, backups and security, by you or a developer'],
          ],
        },
      },
      {
        h: 'Ease of use and day-to-day running',
        p: ['Shopify’s admin is designed for store owners: adding products, managing orders and editing pages is straightforward, and there is nothing to update. WooCommerce uses the WordPress dashboard, which is familiar to many people, but you need to keep WordPress, the theme and plugins updated and make sure backups run. If no one on your team wants that job, Shopify is the safer choice.'],
      },
      {
        h: 'Design and flexibility',
        p: ['Both can look premium. Shopify’s themes are polished and consistent, and most design needs can be met without code. WooCommerce gives complete freedom, which is ideal for unusual product setups or heavily customised layouts, but that freedom takes more development time.'],
      },
      {
        h: 'Payments, checkout and selling channels',
        p: ['Shopify has a fast, trusted checkout and makes it simple to sell on Instagram, Facebook and Google from one dashboard. WooCommerce supports a wide range of payment gateways through extensions, including local providers that can be useful in some countries, and lets you fully customise the checkout.'],
      },
      {
        h: 'SEO: Shopify vs WooCommerce',
        p: ['Both platforms can rank very well. Shopify gives you a clean technical base out of the box (sitemap, canonical tags, SSL) with some fixed URL patterns such as /products/ and /collections/. WooCommerce, running on WordPress, gives full control over URLs and content, and WordPress is excellent for blogging. In practice, your content, speed and links matter far more than the platform. See our <a href="/guides/shopify-seo-guide/">Shopify SEO guide</a>.'],
      },
      {
        h: 'Speed and performance',
        p: ['Shopify hosts every store on its own global infrastructure, so speed mostly depends on your theme, images and apps. WooCommerce speed depends on your hosting, caching and plugins: it can be very fast on good hosting and slow on cheap shared hosting.'],
      },
      {
        h: 'Security and maintenance',
        list: [
          '<b>Shopify:</b> security, updates, SSL and PCI compliance for payments are handled by Shopify.',
          '<b>WooCommerce:</b> you (or your developer) keep WordPress, the theme and plugins updated, run backups and secure the site. Outdated plugins are a common cause of problems.',
        ],
        tip: 'If you choose WooCommerce, budget for good hosting and regular maintenance from day one. It prevents most problems.',
      },
      {
        h: 'Apps vs plugins',
        p: ['Shopify has an App Store with thousands of apps, many with monthly fees. WordPress has a huge plugin library, many free or with one-time or yearly licences. Both can do almost anything; the difference is cost structure and who maintains it.'],
      },
      {
        h: 'Growing and scaling',
        p: ['Shopify scales smoothly from a first sale to very high volume by moving up plans, without you managing servers. WooCommerce can scale too, but busy stores need better hosting and more technical care as traffic grows.'],
      },
      {
        h: 'How to decide in 5 questions',
        steps: [
          'Do you already have a WordPress website with lots of content? If yes, WooCommerce is worth a serious look.',
          'Does anyone on your team want to manage hosting, updates and backups? If not, choose Shopify.',
          'Do you need unusual features that no app offers? WooCommerce may be more flexible.',
          'Will you sell mainly through Instagram, Facebook and ads? Shopify makes this simpler.',
          'Do you want predictable monthly costs? Shopify is easier to budget for.',
        ],
      },
      {
        h: 'Our recommendation',
        list: [
          '<b>Launching a new brand or moving from Instagram/WhatsApp selling:</b> Shopify.',
          '<b>Fashion, beauty and lifestyle brands:</b> Shopify, for its polished themes and social selling. See <a href="/services/shopify-for-fashion-brands/">Shopify for fashion</a> and <a href="/services/shopify-for-beauty-brands/">Shopify for beauty</a>.',
          '<b>Already on WordPress with lots of content:</b> WooCommerce.',
          '<b>Need unusual custom features or full code control:</b> WooCommerce.',
          '<b>Not sure?</b> Send us your plans and we will recommend one honestly; we build on both.',
        ],
      },
      {
        h: 'Switching from WooCommerce to Shopify',
        p: ['Many brands start on WooCommerce and later move to Shopify to spend less time on maintenance. Products, customers and orders can be moved, and every old URL can be redirected so you keep your Google rankings. See our <a href="/services/woocommerce-to-shopify-migration/">WooCommerce to Shopify migration service</a>.'],
      },
    ],
    faq: [
      { q: 'Is Shopify easier than WooCommerce?', a: 'Yes, for most people. Shopify includes hosting, security and updates, so there is less to manage. WooCommerce gives more control but needs more upkeep.' },
      { q: 'Is WooCommerce cheaper than Shopify?', a: 'The WooCommerce plugin is free, but you pay for hosting and often for extensions. Small stores can be cheaper to run on WooCommerce; larger stores can end up costing about the same once extensions and maintenance are included.' },
      { q: 'Which is better for SEO, Shopify or WooCommerce?', a: 'Both can rank well. Shopify has a strong technical base out of the box, while WooCommerce offers more control over URLs and content. Content, speed and links matter more than the platform.' },
      { q: 'Which is better for a clothing brand?', a: 'Shopify suits most clothing brands, thanks to its polished fashion themes, easy size and colour variants, and simple selling on Instagram and Facebook.' },
      { q: 'Can I move from WooCommerce to Shopify later?', a: 'Yes. Products, customers and orders can be moved to Shopify, with redirects so you keep your search rankings. Codvilo handles WooCommerce to Shopify migrations.' },
    ],
    cta: { text: 'Not sure which to choose? Get a free store audit', href: '/free-store-audit/' },
    related: ['/services/shopify-development/', '/services/woocommerce-development/', '/services/woocommerce-to-shopify-migration/', '/guides/shopify-store-cost/'],
    sources: [{ name: 'Shopify pricing', url: 'https://www.shopify.com/pricing' }],
  },
  {
    slug: 'shopify-store-not-getting-sales',
    category: 'Ecommerce',
    title: 'Why Is My Shopify Store Not Getting Sales? 10 Fixes That Work',
    seoTitle: 'Shopify Store Not Getting Sales? 10 Fixes That Work | Codvilo',
    description: 'Getting visitors but no sales on Shopify? The 10 most common causes, from slow pages and weak product photos to checkout friction, and how to fix each.',
    eyebrow: 'Guide · Conversion',
    published: '2026-12-07',
    updated: '2026-12-15',
    answer: 'Most Shopify stores that get visitors but no sales have one of a few problems: the store is slow or awkward on phones, product pages don’t build enough trust, shipping costs are a surprise at checkout, or the traffic isn’t the right audience. Check your conversion funnel to find where people drop off, then fix the mobile experience and product pages first: they cause the most lost sales.',
    sections: [
      {
        h: 'Step 1: Find where people drop off',
        p: ['Before changing anything, find out where you are losing shoppers. In Shopify Analytics, open the online store conversion report and look at each step:'],
        steps: [
          '<b>Sessions:</b> how many visits your store gets.',
          '<b>Added to cart:</b> how many visitors add something to the cart.',
          '<b>Reached checkout:</b> how many start checking out.',
          '<b>Completed checkout:</b> how many actually buy.',
        ],
        tip: 'If few people add to cart, the problem is usually the product page. If many add to cart but few finish, it’s usually shipping costs, trust or the checkout itself.',
      },
      {
        h: 'Know your numbers',
        p: ['Track these numbers monthly and work on the weakest one first.'],
        table: {
          head: ['Number', 'What it tells you', 'If it’s low, look at…'],
          rows: [
            ['Sessions', 'How many visits you get', 'Traffic: content, ads, SEO, social'],
            ['Added to cart rate', 'How convincing your product pages are', 'Photos, descriptions, price, reviews'],
            ['Reached checkout rate', 'How smooth the cart step is', 'Shipping costs, surprises, upsell pop-ups'],
            ['Conversion rate', 'Share of visits that buy', 'The whole journey, especially mobile'],
            ['Average order value', 'How much each order is worth', 'Bundles, free-shipping threshold, cross-sells'],
          ],
        },
      },
      {
        h: '10 reasons your Shopify store isn’t selling (and how to fix them)',
        sub: [
          { h: '1. Your store is slow', p: ['Slow pages lose shoppers before they see a product, especially on mobile data. <b>Fix:</b> compress images, remove apps you don’t use, avoid heavy sliders and pop-ups, and test your homepage and a product page with Google PageSpeed Insights.'] },
          { h: '2. It doesn’t work well on phones', p: ['Most shoppers browse and buy on their phones. <b>Fix:</b> check that buttons are easy to tap, text is readable without zooming, and the Add to cart button is visible without scrolling far.'] },
          { h: '3. Your product photos are weak', p: ['Shoppers can’t touch the product, so photos do the selling. <b>Fix:</b> use clear, well-lit photos from several angles, detail shots, lifestyle images and, for clothing, photos on a model. Our <a href="/guides/product-photography-guide/">product photography guide</a> shows how.'] },
          { h: '4. Your product descriptions are thin', p: ['A single line of text leaves shoppers with unanswered questions. <b>Fix:</b> cover size, material, fit, care, what’s included and delivery time, with 3–5 key benefits as bullet points at the top.'] },
          { h: '5. There are no reviews or social proof', p: ['New visitors want proof that real people bought and liked it. <b>Fix:</b> add a reviews app, ask every early customer for a review, and show customer photos and Instagram content.'] },
          { h: '6. Shipping costs are a surprise', p: ['Unexpected costs at checkout are one of the biggest reasons people abandon carts. <b>Fix:</b> show shipping costs and delivery times on product pages, and consider a free-shipping threshold.'] },
          { h: '7. Returns and contact details are hard to find', p: ['Shoppers hesitate when they can’t see how to get help. <b>Fix:</b> make your return or exchange policy, contact options and WhatsApp easy to find, including near the Add to cart button.'] },
          { h: '8. Too few payment options', p: ['If a shopper’s preferred payment method isn’t there, they leave. <b>Fix:</b> offer the methods your customers expect: cards, wallets and cash on delivery where it’s common.'] },
          { h: '9. The wrong traffic', p: ['Visitors from broad, untargeted ads or unrelated content rarely buy. <b>Fix:</b> target people who match your customer, and send them to the most relevant product or collection, not just the homepage.'] },
          { h: '10. No reason to buy now', p: ['Without a reason to decide today, people say “later” and forget. <b>Fix:</b> use launches, limited drops, bundles or a first-order offer, honestly, and remind visitors by email and retargeting.'] },
        ],
      },
      {
        h: 'Anatomy of a product page that sells',
        list: [
          '<b>Above the fold on mobile:</b> main photo, product name, price, rating, size/colour selector and Add to cart.',
          '<b>Photos:</b> 4–6 images plus a short video, including on-model or in-use shots.',
          '<b>Key benefits:</b> 3–5 short bullet points before the long description.',
          '<b>Delivery and returns:</b> delivery time and exchange policy right next to the button.',
          '<b>Size guide</b> (for clothing) and a quick way to ask a question.',
          '<b>Reviews</b> with photos, near the top and in full further down.',
          '<b>Related products</b> or “complete the look” to raise order value.',
        ],
      },
      {
        h: 'A quick 15-minute store check',
        steps: [
          'Open your store on your phone using mobile data, not Wi-Fi. Is it fast?',
          'Pick your best-selling product. Would you buy it from these photos and this description?',
          'Add it to the cart and go to checkout. Was anything confusing or surprising?',
          'Can you find shipping costs, returns and a way to contact you within two taps?',
          'Ask a friend to buy something while you watch silently. Note every moment they hesitate.',
        ],
      },
      {
        h: 'Where sales-ready traffic comes from',
        list: [
          '<b>Search (SEO):</b> people searching for exactly what you sell. Slow to build, but free and long-lasting. See our <a href="/guides/shopify-seo-guide/">Shopify SEO guide</a>.',
          '<b>Instagram and TikTok:</b> discovery and trust. See <a href="/guides/how-to-sell-on-instagram/">how to sell on Instagram</a>.',
          '<b>Retargeting ads:</b> people who visited but didn’t buy, often your cheapest sales.',
          '<b>Email and WhatsApp:</b> past visitors and customers; great for launches and restocks.',
          '<b>Creators:</b> borrowed trust from people your customers already follow.',
        ],
      },
      {
        h: 'Recover the sales you almost made',
        list: [
          '<b>Abandoned checkout emails:</b> Shopify can email shoppers who start checkout but don’t finish. Make sure it’s on and the message sounds like your brand.',
          '<b>Email sign-up with a welcome offer:</b> capture visitors who aren’t ready to buy today.',
          '<b>Retargeting:</b> show your best products to recent visitors on Instagram and Facebook.',
          '<b>Back-in-stock alerts:</b> let shoppers know when their size returns.',
        ],
      },
      {
        h: 'Want a second pair of eyes?',
        p: ['Codvilo offers a <a href="/free-store-audit/">free store audit</a>: send your store link and Mohsin will review it personally and email you the quick wins that would make the biggest difference, with no obligation.'],
      },
    ],
    faq: [
      { q: 'Why do I get visitors but no sales on Shopify?', a: 'Usually the product pages don’t build enough trust, the store is slow or awkward on phones, shipping costs appear as a surprise at checkout, or the traffic is not the right audience.' },
      { q: 'What is a good conversion rate for a Shopify store?', a: 'It varies by industry, price and traffic source. Rather than chasing an average, track your own rate month to month and improve the step where most people drop off.' },
      { q: 'How do I increase sales on my Shopify store?', a: 'Improve your product photos and descriptions, add reviews, show shipping costs early, make the store fast on mobile, target the right audience, and recover lost sales with abandoned checkout emails and retargeting.' },
      { q: 'How long does it take for a new Shopify store to get sales?', a: 'It depends on your traffic. A store with no marketing may get no sales at all. Brands that launch with an audience, creators or ads can sell from day one.' },
      { q: 'How can I get a free review of my Shopify store?', a: 'Use Codvilo’s free store audit at codvilo.com/free-store-audit. Mohsin reviews the store personally and emails the most valuable quick wins.' },
    ],
    cta: { text: 'Get a free store audit', href: '/free-store-audit/' },
    related: ['/tools/profit-margin-calculator/', '/free-store-audit/', '/guides/shopify-seo-guide/', '/services/shopify-development/', '/services/photography-video/'],
    sources: [],
  },
];

guides.push(...moreGuides, ...guides3);

// Reading time from the real word count (about 220 words a minute).
const textOf = (g) => [g.answer, ...g.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), ...(s.steps || []), s.tip || '', ...(s.sub || []).flatMap((x) => [x.h, ...(x.p || []), ...(x.list || [])]), ...(s.table ? s.table.rows.flat() : [])]), ...g.faq.flatMap((f) => [f.q, f.a])].join(' ').replace(/<[^>]+>/g, ' ');
guides.forEach((g) => { g.words = textOf(g).split(/\s+/).filter(Boolean).length; g.readMins = Math.max(3, Math.round(g.words / 220)); });

export const guideCategories = [...new Set(guides.map((g) => g.category))];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
