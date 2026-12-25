// Long-form guides (part 2). Same shape as guides.js, plus optional:
//   section.steps: numbered list, section.sub: [{ h, p, list }], section.tip: callout text.
// Paragraphs and list items may contain simple HTML links to internal pages.

const U = '2026-12-15';

export const moreGuides = [
  {
    slug: 'how-to-start-a-clothing-brand',
    category: 'Fashion',
    title: 'How to Start a Clothing Brand Online in 2026: Step-by-Step Guide',
    seoTitle: 'How to Start a Clothing Brand Online (2026 Guide) | Codvilo',
    description: 'How to start a clothing brand online, step by step: niche, brand name, production, pricing, product photos, your Shopify store, launch plan and first 90 days.',
    eyebrow: 'Guide · Fashion',
    published: U, updated: '2026-12-21',
    answer: 'To start a clothing brand online: pick a clear niche and customer, create a brand name and identity, choose a production model (print-on-demand, private label or cut-and-sew), price for profit, shoot strong product photos, build a Shopify store with size guides and clear policies, then launch with a planned drop on Instagram and keep growing with email, reels and reviews.',
    sections: [
      {
        h: 'Before you start: what a clothing brand really needs',
        p: [
          'Most clothing brands don’t fail because the clothes are bad. They fail because nobody knows who the brand is for, the prices leave no profit, or the launch is a single Instagram post and silence. This guide walks you through the whole journey in the order that saves the most money and the most mistakes.',
          'You don’t need a big budget to start. Many successful brands began with one design, a small batch and a phone camera. What you do need is a clear customer, a product they want, and a store that makes buying easy.',
        ],
      },
      {
        h: 'Step 1: Choose your niche and your customer',
        p: [
          '“Clothing for everyone” is a brand for no one. A niche gives you a clear customer, clear content and cheaper ads, because you know exactly who to target.',
        ],
        list: [
          '<b>By style:</b> streetwear, modest wear, minimal basics, occasion wear, athleisure, vintage-inspired.',
          '<b>By customer:</b> kidswear, plus-size, maternity, students, working women, gym-goers.',
          '<b>By value:</b> sustainable fabrics, locally made, handcrafted, premium basics at fair prices.',
          '<b>By occasion:</b> Eid and festive collections, wedding guests, holidays, gym and travel.',
        ],
        tip: 'Write one sentence: “We make ___ for ___ who want ___.” If you can’t fill it in, your niche isn’t clear yet.',
      },
      {
        h: 'Step 2: Research the market (in an afternoon)',
        steps: [
          'List 10 brands your customer already buys from. Note their prices, best-sellers, photo style and what customers praise or complain about in reviews and comments.',
          'Search Instagram and TikTok hashtags in your niche. Which posts get the most saves and comments? That is what your customer cares about.',
          'Look for gaps: sizes nobody stocks, fabrics people ask for, styles that sell out, or a price point that is missing.',
          'Ask 10–20 people who match your customer what they would buy, and what they would pay. Real answers beat guesses.',
        ],
      },
      {
        h: 'Step 3: Create a brand name and identity',
        p: [
          'Your brand is how people remember you and why they choose you over a cheaper copy. At minimum you need a name, a logo, a colour palette, fonts and a tone of voice that fits your customer.',
        ],
        list: [
          '<b>Name:</b> short, easy to spell and say, and available as a .com (or your country’s domain) and an Instagram handle. Check it isn’t already a trademark in your market.',
          '<b>Logo:</b> simple enough to work on a woven label, a swing tag and a tiny Instagram profile picture.',
          '<b>Look and feel:</b> 2–3 brand colours, 1–2 fonts and a photo style you repeat everywhere, so your feed and store look like one brand.',
          '<b>Packaging:</b> a branded mailer, tissue or thank-you card makes a small brand feel premium and gets you shared unboxing videos.',
        ],
      },
      {
        h: 'Step 4: Choose how your clothes will be made',
        p: ['This is the biggest decision for your budget and your risk. Here are the four common production models:'],
        table: {
          head: ['Model', 'Upfront cost', 'Control & quality', 'Best for'],
          rows: [
            ['Print-on-demand', 'Very low; items made when ordered', 'Limited; standard blanks and print methods', 'Testing designs and graphic tees with almost no risk'],
            ['Private label / blank + customise', 'Low to medium', 'Good; you choose blanks and add prints, embroidery and labels', 'Streetwear and basics brands starting small'],
            ['Cut-and-sew (manufacturer)', 'Medium to high; minimum order quantities apply', 'Full control of fabric, fit and finish', 'Brands with original designs and a clear customer'],
            ['Made-to-order / in-house', 'Low stock cost, high time cost', 'Full control, slower to scale', 'Handmade, tailoring and premium occasion wear'],
          ],
        },
        tip: 'Always order samples before you commit to a production run. Check fit on real people in several sizes, wash them, and photograph them.',
      },
      {
        h: 'Step 5: Price your clothes for profit',
        p: [
          'Start with your full cost per item, not just the fabric. Add up the garment, printing or embroidery, labels and tags, packaging, and the share of shipping you will absorb. This is your <b>landed cost</b>.',
          'Many fashion brands use a retail price of at least 2–3 times the landed cost. That margin pays for photography, ads, discounts, returns and your time. If the price that gives you a healthy margin feels too high for your customer, change the product or the production model, not the margin.',
        ],
        table: {
          head: ['Example (illustrative)', 'Amount'],
          rows: [
            ['Garment + print', '$9.00'],
            ['Labels, tags and packaging', '$1.50'],
            ['Shipping you absorb (average)', '$2.50'],
            ['Landed cost', '$13.00'],
            ['Retail price at ~2.5× landed cost', '$32–35'],
          ],
        },
      },
      {
        h: 'Step 6: Get product photos that sell',
        p: [
          'Online, the photo is the product. Shoppers can’t touch the fabric, so your photos need to show colour, texture, fit and how it looks on a real person.',
        ],
        list: [
          'A clean front, back and detail shot of every product, all in the same style and ratio.',
          'On-model photos for fit, ideally with the model’s height and size in the description.',
          'Lifestyle and campaign shots for your homepage, ads and Instagram.',
          'Short reels showing movement, fabric and styling ideas: these often outperform photos on social.',
        ],
        tip: 'Read our <a href="/guides/product-photography-guide/">product photography guide</a> for a full shot list and phone set-up, or see our <a href="/services/photography-video/">photography and reels service</a>.',
      },
      {
        h: 'Step 7: Build your online store',
        p: [
          'You can start selling through Instagram DMs, but a proper store builds trust, takes payments 24/7, and lets you run ads that track sales. For most clothing brands, <a href="/guides/shopify-vs-woocommerce/">Shopify is the easiest choice</a>: it handles sizes and colours well, includes hosting and security, and connects to Instagram and Facebook.',
        ],
        sub: [
          {
            h: 'Pages every clothing store needs',
            list: [
              'Homepage with your newest collection and best-sellers.',
              'Collection pages (New in, Tops, Dresses, Sale…) with filters for size and colour.',
              'Product pages with clear photos, price, size selector, size guide, fabric and care, and delivery time.',
              'About page with your story: people buy from people.',
              'Contact, FAQ, shipping, returns/exchanges and privacy policy pages.',
            ],
          },
          {
            h: 'Features that reduce returns and increase sales',
            list: [
              '<b>Size guide</b> on every product page, with measurements in cm and inches.',
              '<b>Colour swatches</b> so shoppers see every option at a glance.',
              '<b>Reviews with photos</b> from real customers.',
              '<b>WhatsApp or chat</b> for quick sizing questions.',
              '<b>Clear delivery times and exchange policy</b> near the Add to cart button.',
            ],
          },
        ],
        tip: 'Codvilo builds complete Shopify stores for clothing brands for $799, including design, up to 25 products with variants, size guides and policies. See <a href="/services/shopify-for-fashion-brands/">Shopify for fashion brands</a>.',
      },
      {
        h: 'Step 8: Sort out the business basics',
        p: ['Requirements depend on your country, so check local rules, but every brand should think about:'],
        list: [
          'Registering your business and opening a separate bank account for it.',
          'Payment methods your customers trust, including cash on delivery where it’s common.',
          'A courier partner, shipping rates and delivery times for each region you sell to.',
          'Sales tax or VAT rules for where you sell.',
          'A written returns and exchanges policy, and a plan for handling them.',
        ],
      },
      {
        h: 'Step 9: Plan your launch',
        p: ['Treat your launch like an event, not a single post. A simple 4-week plan:'],
        table: {
          head: ['When', 'What to do'],
          rows: [
            ['4 weeks before', 'Tease the brand on Instagram and TikTok: behind-the-scenes, fabric, sampling. Start a waitlist or “notify me” sign-up.'],
            ['3 weeks before', 'Send samples to 5–15 creators in your niche. Shoot the launch campaign.'],
            ['2 weeks before', 'Reveal the collection piece by piece. Share the launch date. Test the full checkout yourself.'],
            ['1 week before', 'Email and message the waitlist with an early-access time. Prepare launch reels and ads.'],
            ['Launch day', 'Open early access, then go public. Post, go live, reply to every comment and DM fast.'],
            ['Week after', 'Share customer photos and reviews, restock updates and “almost sold out” sizes, honestly.'],
          ],
        },
      },
      {
        h: 'Step 10: Grow after launch',
        list: [
          '<b>Email and WhatsApp lists:</b> your cheapest repeat sales. Send new drops, restocks and styling ideas.',
          '<b>Reels and short videos:</b> try-ons, styling one item three ways, behind-the-scenes and packing orders.',
          '<b>Reviews and UGC:</b> ask every customer for a photo review; repost them.',
          '<b>Paid ads:</b> start small on Meta (Instagram and Facebook) once your store, photos and Pixel are ready, and scale what works. See our <a href="/services/paid-ads/">paid ads service</a>.',
          '<b>Search:</b> write collection descriptions and guides that match what customers search for. Our <a href="/guides/shopify-seo-guide/">Shopify SEO guide</a> shows how.',
        ],
      },
    ],
    faq: [
      { q: 'How much does it cost to start a clothing brand?', a: 'It can start from a few hundred dollars with print-on-demand and a self-built store, to several thousand dollars for cut-and-sew production, a professional store and a photoshoot. Your production model is the biggest factor.' },
      { q: 'Can I start a clothing brand with no money?', a: 'You can start with very little using print-on-demand, where items are made only after a customer orders. You will still need to pay for a store plan, samples and some marketing.' },
      { q: 'Is Shopify good for a clothing brand?', a: 'Yes. Shopify handles sizes and colours well, has strong fashion themes, includes hosting and security, and connects to Instagram and Facebook, which is why many clothing brands use it.' },
      { q: 'How many designs should I launch with?', a: 'Many brands launch with a small, focused collection of around 3–10 pieces. It keeps stock costs down and makes the launch easier to market.' },
      { q: 'How do I get my first customers?', a: 'Start with people who already follow you, build a waitlist before launch, send samples to creators in your niche, and post consistently on Instagram and TikTok. Then use small, targeted ads.' },
    ],
    cta: { text: 'Launch your clothing brand on Shopify for $799', href: '/services/shopify-for-fashion-brands/' },
    related: ['/tools/profit-margin-calculator/', '/services/shopify-for-fashion-brands/', '/guides/product-photography-guide/', '/guides/how-to-sell-on-instagram/', '/guides/shopify-launch-checklist/'],
    sources: [],
  },

  {
    slug: 'shopify-seo-guide',
    category: 'SEO',
    title: 'Shopify SEO: The Complete Guide to Ranking Your Store on Google',
    seoTitle: 'Shopify SEO Guide 2026: Rank Your Store on Google | Codvilo',
    description: 'Complete Shopify SEO guide: keyword research, titles and meta descriptions, product and collection pages, images, speed, redirects and a full SEO checklist.',
    eyebrow: 'Guide · SEO',
    published: U, updated: '2026-12-21',
    answer: 'To improve Shopify SEO: target one main keyword per collection and product page, write unique titles and meta descriptions, add helpful product and collection descriptions, use descriptive image alt text, keep the store fast by limiting apps and compressing images, redirect old URLs, connect Google Search Console and submit your sitemap, then publish helpful content your customers search for.',
    sections: [
      {
        h: 'What Shopify does for SEO automatically',
        p: ['Shopify takes care of a lot of technical SEO for you, so you can focus on content. Out of the box, every Shopify store gets:'],
        list: [
          '<b>An XML sitemap</b> at yourstore.com/sitemap.xml, updated automatically as you add products and pages.',
          '<b>Canonical tags</b>, which tell Google the main version of each page. For example, a product reached through a collection link points back to its main /products/ address.',
          '<b>A robots.txt file</b> with sensible defaults, which can be customised with a robots.txt.liquid template if you really need to.',
          '<b>Free SSL (https)</b> on every store, which browsers and search engines expect.',
          '<b>Mobile-friendly themes</b>, as long as you keep the layout clean and fast.',
        ],
        tip: 'Shopify gives you a solid technical base. Most Shopify stores that don’t rank are missing content and keywords, not technical settings.',
      },
      {
        h: 'Step 1: Keyword research for an online store',
        p: [
          'Keywords are the words your customers type into Google. For a store, think in three layers:',
        ],
        table: {
          head: ['Page type', 'Keyword type', 'Example'],
          rows: [
            ['Homepage', 'Brand + main category', '“[brand name] modest clothing”'],
            ['Collection pages', 'Category keywords (bigger searches)', '“women’s linen co-ord sets”'],
            ['Product pages', 'Specific, long-tail keywords', '“black linen co-ord set with wide-leg trousers”'],
            ['Blog posts and guides', 'Questions and how-to searches', '“what to wear to an Eid dinner”'],
          ],
        },
        list: [
          'Type a product idea into Google and note the autocomplete suggestions and the “People also ask” questions.',
          'Use Google Search Console (free) to see which searches already show your store.',
          'Look at the words customers use in reviews, DMs and comments; they are often better than the words you use internally.',
          'Give each page one main keyword so your pages don’t compete with each other.',
        ],
      },
      {
        h: 'Step 2: Titles and meta descriptions',
        p: [
          'The page title is the blue link in Google, and the meta description is the text beneath it. In Shopify, you edit both in the <b>Search engine listing</b> section at the bottom of each product, collection, page and blog post editor.',
        ],
        list: [
          '<b>Title:</b> put the main keyword near the start, add your brand at the end, and keep it to about 60 characters so it isn’t cut off. Example: “Women’s Linen Co-ord Sets | Brand Name”.',
          '<b>Meta description:</b> about 150–160 characters that sell the click: what’s on the page, a benefit and a reason to choose you (free delivery, easy exchanges, new arrivals).',
          '<b>Make every title unique.</b> Duplicate titles across products make it harder for Google to pick the right page.',
        ],
      },
      {
        h: 'Step 3: Optimise your collection pages',
        p: [
          'Collection pages are often the most valuable SEO pages in a store, because they match broad, high-volume searches like “linen dresses” or “kids party wear”. Yet many stores leave them as a grid of products with no text.',
        ],
        list: [
          'Add a short introduction (1–3 sentences) above the products and a longer, helpful description below: materials, how to choose, styling tips, sizing.',
          'Use the collection’s keyword in the title, the heading, the description and the URL handle.',
          'Create collections that match real searches, such as “Eid collection”, “cotton kurtas” or “gifts under $50”, not only your internal categories.',
          'Link between related collections and from your menu, so Google and shoppers can find them.',
        ],
      },
      {
        h: 'Step 4: Optimise your product pages',
        list: [
          '<b>Write unique descriptions.</b> Don’t copy the manufacturer’s text: Google may see it on hundreds of sites. Describe the fabric, fit, sizing, care, use cases and what makes it special.',
          '<b>Use a clear product name</b> that includes what it is: “Oversized Cotton Hoodie – Sand” beats “The Sahara”.',
          '<b>Answer questions on the page:</b> delivery time, returns, size advice. This helps both rankings and sales.',
          '<b>Add reviews.</b> Fresh, unique customer content helps shoppers decide, and many review apps can add review stars to your product structured data.',
          '<b>Keep URL handles short and descriptive</b>, such as /products/oversized-cotton-hoodie-sand.',
        ],
      },
      {
        h: 'Step 5: Images and alt text',
        p: ['Images matter for Google Images, accessibility and page speed.'],
        list: [
          'Name files descriptively before uploading: <i>black-linen-co-ord-set-front.jpg</i>, not <i>IMG_4821.jpg</i>.',
          'Add alt text to every product image describing what it shows, such as “Black linen co-ord set, front view on model”. You can edit it by clicking the image in the product editor.',
          'Compress images before upload and avoid giant files. Square product photos around 2048 × 2048 px are a common choice for Shopify themes.',
        ],
      },
      {
        h: 'Step 6: Site structure and navigation',
        list: [
          'Keep important pages within a few clicks of the homepage: Home → Collection → Product.',
          'Use a clear main menu with your top collections and a footer with policies, FAQ and contact.',
          'Link from blog posts and guides to the relevant collections and products.',
          'Use breadcrumbs if your theme supports them; they help shoppers and search engines understand your structure.',
        ],
      },
      {
        h: 'Step 7: Speed and Core Web Vitals',
        p: [
          'A slow store loses both rankings and sales, especially on mobile data. The most common causes on Shopify are too many apps, oversized images, heavy sliders and pop-ups, and lots of third-party scripts.',
        ],
        list: [
          'Remove apps you don’t use; some leave code behind, so check your theme after uninstalling.',
          'Compress images and avoid autoplay videos above the fold on mobile.',
          'Use one or two fonts, not five.',
          'Test key pages with Google PageSpeed Insights and fix the biggest issues first.',
        ],
      },
      {
        h: 'Step 8: Structured data (rich results)',
        p: [
          'Structured data is code that tells Google what a page contains: a product, its price, availability and reviews. It can make your listing show extra details such as price and review stars. Many modern Shopify themes include product structured data; check yours with Google’s Rich Results Test and fix any errors your theme or review app reports.',
        ],
      },
      {
        h: 'Step 9: Redirects and duplicate content',
        list: [
          'When you change a product or collection URL handle, Shopify offers to create a URL redirect. Keep that box ticked so old links and rankings carry over.',
          'When you delete a product for good, redirect its URL to the closest product or collection rather than leaving a 404 page.',
          'If you are moving from another platform, map every old URL to its new Shopify URL before launch. See our <a href="/services/woocommerce-to-shopify-migration/">WooCommerce to Shopify migration service</a>.',
        ],
      },
      {
        h: 'Step 10: Content marketing with a Shopify blog',
        p: [
          'A blog lets you rank for questions your customers ask before they’re ready to buy: buying guides, how-to-style posts, size and care guides, gift guides. Each post should link to the products and collections it mentions.',
          'Good post ideas come from customer questions. If three people asked it in DMs this month, write the answer once and link to it forever.',
        ],
      },
      {
        h: 'Step 11: Google Search Console and tracking',
        steps: [
          'Add your store to Google Search Console and verify it (Shopify supports adding the verification meta tag through your theme).',
          'Submit yourstore.com/sitemap.xml in the Sitemaps report.',
          'Check the Pages report for errors and pages that aren’t indexed.',
          'Review the Performance report monthly: which searches bring clicks, which pages are close to page one, and which titles could get more clicks.',
        ],
      },
      {
        h: 'Shopify SEO checklist',
        table: {
          head: ['Area', 'Check'],
          rows: [
            ['Keywords', 'One main keyword per collection, product and post'],
            ['Titles', 'Unique, keyword first, about 60 characters'],
            ['Meta descriptions', 'Unique, persuasive, about 150–160 characters'],
            ['Collections', 'Intro text + helpful description on every main collection'],
            ['Products', 'Unique descriptions, clear names, reviews'],
            ['Images', 'Descriptive file names, alt text, compressed'],
            ['Speed', 'Unused apps removed, PageSpeed checked'],
            ['Structured data', 'Rich Results Test passes for products'],
            ['Redirects', 'Old and deleted URLs redirected'],
            ['Search Console', 'Verified, sitemap submitted, checked monthly'],
            ['Content', 'Blog or guides answering customer questions'],
          ],
        },
      },
    ],
    faq: [
      { q: 'Is Shopify good for SEO?', a: 'Yes. Shopify handles sitemaps, canonical tags, SSL and mobile-friendly themes automatically. Ranking well mostly depends on your keywords, content, speed and links.' },
      { q: 'How long does Shopify SEO take to work?', a: 'New pages usually take weeks to months to rank, depending on competition. Improvements to existing pages, such as better titles, can show changes sooner.' },
      { q: 'Do I need an SEO app for Shopify?', a: 'Not necessarily. You can edit titles, descriptions, alt text and redirects in Shopify itself. Apps can help with bulk edits or audits, but keep the number of apps low for speed.' },
      { q: 'Where is the Shopify sitemap?', a: 'Every Shopify store has an automatic sitemap at yourstore.com/sitemap.xml. Submit it in Google Search Console.' },
      { q: 'Should my Shopify store have a blog?', a: 'A blog helps you rank for the questions customers ask before buying, and gives you content for email and social. Link each post to relevant products and collections.' },
    ],
    cta: { text: 'Get a free SEO and conversion audit of your store', href: '/free-store-audit/' },
    related: ['/glossary/', '/free-store-audit/', '/services/shopify-development/', '/guides/shopify-launch-checklist/', '/guides/shopify-store-not-getting-sales/'],
    sources: [],
  },

  {
    slug: 'how-to-sell-on-instagram',
    category: 'Social media',
    title: 'How to Sell on Instagram in 2026: A Complete Guide for Small Brands',
    seoTitle: 'How to Sell on Instagram (2026): Complete Guide | Codvilo',
    description: 'How to sell on Instagram: set up your business profile, connect your Shopify shop, plan content that sells, and use reels, DMs, creators and ads.',
    eyebrow: 'Guide · Social media',
    published: U, updated: '2026-12-21',
    answer: 'To sell on Instagram: switch to a professional account, optimise your profile with a clear bio and store link, connect your product catalogue through Shopify’s Facebook & Instagram app where shopping features are available, post reels and carousels that show your products in use, answer DMs quickly, work with creators in your niche, and run small Meta ads to the people most likely to buy.',
    sections: [
      {
        h: 'Why Instagram still sells',
        p: [
          'For fashion, beauty, home and lifestyle brands, Instagram is often where customers first discover a product, check whether a brand is real, and ask questions before buying. The goal isn’t to replace your store; it’s to bring the right people to it and make them trust you enough to buy.',
        ],
      },
      {
        h: 'Step 1: Set up a professional account',
        steps: [
          'Switch to a professional account (Business) in your Instagram settings. This unlocks insights, contact buttons and ads.',
          'Choose the category that best describes your brand.',
          'Add contact options: email, phone or WhatsApp, so customers can reach you in one tap.',
          'Connect your Facebook Page and Meta Business account; you’ll need them for the shop and ads.',
        ],
      },
      {
        h: 'Step 2: Optimise your profile to convert visitors',
        list: [
          '<b>Name field:</b> include what you sell, e.g. “Brand Name | Linen Clothing”. The name field is searchable on Instagram.',
          '<b>Bio:</b> who it’s for, what makes you different and a reason to act now: “Breathable linen for hot summers · Free delivery over $50 · New drop Friday”.',
          '<b>Link:</b> link straight to your store or a specific collection, not a page of ten links.',
          '<b>Highlights:</b> New in, Reviews, Sizing, Delivery, How to order. These answer the questions that stop people buying.',
          '<b>Profile photo:</b> your logo, clear at small sizes.',
        ],
      },
      {
        h: 'Step 3: Connect your shop',
        p: [
          'If you use Shopify, the free <b>Facebook & Instagram</b> sales channel by Meta syncs your products to a Meta catalogue. Where Instagram shopping features are available for your account and country, you can then tag products in posts and reels so shoppers can tap through to the product.',
          'Meta changes its shopping features often and availability varies by country and account. If product tagging isn’t available to you, you can still sell well by linking to your store from your bio, stories and DMs.',
        ],
        tip: 'Even if Instagram adds new in-app shopping features, keep your own store. You own the customer list, the data and the brand experience, and it works with Google, email and every other channel.',
      },
      {
        h: 'Step 4: Plan content that sells (without being salesy)',
        p: ['Use content pillars so you always know what to post. A simple mix for a product brand:'],
        table: {
          head: ['Pillar', 'Share of posts', 'Examples'],
          rows: [
            ['Product', '~40%', 'New arrivals, details, try-ons, “3 ways to style”'],
            ['Proof', '~20%', 'Customer photos, reviews, unboxings, creator videos'],
            ['Behind the scenes', '~20%', 'Making, packing orders, the team, the founder story'],
            ['Value', '~20%', 'Size help, care tips, styling or how-to advice'],
          ],
        },
        sub: [
          {
            h: 'Formats that work',
            list: [
              '<b>Reels:</b> the best format for reaching new people. Hook in the first second, show the product in use, keep it short, add captions.',
              '<b>Carousels:</b> great for saves and shares: styling guides, size comparisons, “what’s in the drop”.',
              '<b>Stories:</b> daily, casual updates, polls, countdowns to a launch and links to products.',
              '<b>Lives:</b> launches, Q&As and try-on sessions that create urgency.',
            ],
          },
          {
            h: 'How often to post',
            p: ['Consistency beats volume. A realistic starting point is 3–5 feed posts or reels a week plus stories most days. Choose a pace you can keep for months, not just a week.'],
          },
        ],
      },
      {
        h: 'Step 5: Turn DMs into sales',
        list: [
          'Reply fast. A question answered in minutes is far more likely to become an order than one answered tomorrow.',
          'Save quick replies for common questions: price, sizing, delivery time, payment options.',
          'Always send a direct product link, not “check our website”.',
          'Use WhatsApp for order updates if your customers prefer it.',
          'Follow up politely with people who asked but didn’t buy, especially when a size is restocked.',
        ],
      },
      {
        h: 'Step 6: Work with creators and customers',
        list: [
          '<b>Gifting (seeding):</b> send products to small creators in your niche whose audience matches your customer. Smaller creators often bring better engagement than big ones.',
          '<b>Paid collaborations:</b> agree the deliverables, dates and usage rights in writing.',
          '<b>Collab posts:</b> publish the same post on both accounts to reach both audiences.',
          '<b>UGC:</b> ask customers to tag you and repost their photos (with permission).',
        ],
      },
      {
        h: 'Step 7: Run Instagram ads the smart way',
        list: [
          'Install the Meta Pixel (and the Conversions API, which Shopify’s Facebook & Instagram app can set up) so Meta can track purchases.',
          'Use Ads Manager rather than the Boost button when you want sales; it gives you better objectives and targeting.',
          'Start with your best-performing organic reels as ads; they already proved people like them.',
          'Retarget people who visited your store or engaged with your profile.',
          'Test small budgets, keep what brings sales, and cut what doesn’t.',
        ],
        tip: 'Need help? See our <a href="/services/paid-ads/">paid ads</a> and <a href="/services/social-media-management/">social media management</a> services.',
      },
      {
        h: 'Step 8: Track what works',
        list: [
          'Check Instagram Insights weekly: reach, saves, shares, profile visits and link taps.',
          'Add UTM tags to your bio and story links so you can see Instagram sales in Shopify or Google Analytics.',
          'Compare posts by saves and shares, not just likes; they predict reach and buying intent better.',
          'Each month, make more of what worked and drop what didn’t.',
        ],
      },
      {
        h: 'Common Instagram selling mistakes',
        list: [
          '<b>Only posting products:</b> people follow for value and personality, not a catalogue.',
          '<b>No clear way to buy:</b> make the link, price and ordering steps obvious.',
          '<b>Slow replies:</b> a DM answered tomorrow is often a lost sale.',
          '<b>Inconsistent posting:</b> a burst of posts then silence loses momentum.',
          '<b>Buying followers:</b> fake followers don’t buy and hurt your reach.',
          '<b>Ignoring insights:</b> learn from what gets saved, shared and clicked.',
        ],
      },
      {
        h: 'A 30-day plan to start selling on Instagram',
        table: {
          head: ['Week', 'Focus'],
          rows: [
            ['Week 1', 'Set up the professional account, optimise the bio and highlights, connect the shop and Meta Pixel.'],
            ['Week 2', 'Post 3–5 reels and carousels using content pillars; stories daily.'],
            ['Week 3', 'Send products to creators; share customer photos and reviews.'],
            ['Week 4', 'Promote the best reel as an ad; retarget profile visitors; review insights.'],
          ],
        },
        tip: 'Need content ideas? Use <a href="/guides/instagram-content-ideas-for-clothing-brands/">60 Instagram content ideas for clothing brands</a>.',
      },
    ],
    faq: [
      { q: 'Can you sell directly on Instagram?', a: 'Where Meta’s shopping features are available for your account and country, you can tag products so shoppers can tap through to buy. Availability changes, so most brands also link to their own store from their bio, stories and DMs.' },
      { q: 'Do I need a website to sell on Instagram?', a: 'You can start with DMs, but a store makes buying easier, takes payments any time, lets you track ad sales and is needed for Instagram product tagging through Shopify.' },
      { q: 'How many followers do you need to sell on Instagram?', a: 'None. Small accounts sell every day. What matters is reaching the right people, building trust and making buying easy.' },
      { q: 'What should a small business post on Instagram?', a: 'Mix product posts, customer proof, behind-the-scenes and helpful tips. Reels are best for reaching new people; carousels are great for saves.' },
      { q: 'How do I connect Shopify to Instagram?', a: 'Install Shopify’s free Facebook & Instagram sales channel by Meta, connect your Meta business accounts, and sync your product catalogue. Product tagging depends on Meta approving your account in your country.' },
    ],
    cta: { text: 'Turn your Instagram into a proper Shopify store', href: '/services/shopify-development/' },
    related: ['/services/social-media-management/', '/services/photography-video/', '/guides/how-to-start-a-clothing-brand/', '/services/shopify-development/'],
    sources: [{ name: 'Shopify Help Center: Instagram Shopping', url: 'https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/instagram' }],
  },

  {
    slug: 'website-cost',
    category: 'Websites',
    title: 'How Much Does a Website Cost in 2026? Full Price Breakdown',
    seoTitle: 'How Much Does a Website Cost in 2026? Price Guide | Codvilo',
    description: 'How much a website costs in 2026: prices by website type, DIY vs freelancer vs agency, domain, hosting, maintenance and hidden costs, explained simply.',
    eyebrow: 'Guide · Websites',
    published: U, updated: '2026-12-21',
    answer: 'A simple website can cost almost nothing if you build it yourself on a website builder, while a professionally designed small business website typically costs from several hundred to a few thousand dollars. Online stores and custom web apps cost more. Ongoing costs (domain, hosting, builder plans and maintenance) usually add $15–$100+ a month.',
    sections: [
      {
        h: 'Why website prices vary so much',
        p: [
          'Asking “how much is a website?” is like asking “how much is a house?”. The answer depends on size, quality and who builds it. A one-page site on a template and a custom online store are both “websites”, but they are very different projects.',
          'This guide breaks the cost into clear pieces so you can set a realistic budget and compare quotes fairly. The ranges below are typical market ranges, not fixed prices.',
        ],
      },
      {
        h: 'Website cost by type',
        table: {
          head: ['Type of website', 'Typical cost (professional)', 'Typical timeline'],
          rows: [
            ['One-page / landing page', '$300 – $1,500', '1–2 weeks'],
            ['Small business website (5–10 pages)', '$1,000 – $5,000', '2–6 weeks'],
            ['Online store (Shopify / WooCommerce)', '$500 – $5,000+', '1–6 weeks'],
            ['Custom-designed brand website with animations', '$3,000 – $15,000+', '4–10 weeks'],
            ['Web app or custom platform', '$10,000+', 'Months'],
          ],
        },
      },
      {
        h: 'Who builds it: DIY vs freelancer vs agency',
        table: {
          head: ['Option', 'Cost', 'Pros', 'Cons'],
          rows: [
            ['DIY website builder', 'Builder plan + your time', 'Cheapest, fast to start', 'Takes time; can look like a template; you handle everything'],
            ['Freelancer', 'Low to medium', 'Personal, flexible, often good value', 'Quality varies; one person’s availability'],
            ['Small studio / agency', 'Medium', 'Design + build + strategy in one team; reliable process', 'Costs more than a freelancer'],
            ['Large agency', 'High', 'Big teams, complex projects', 'Expensive; slower; you may not work with senior people'],
          ],
        },
      },
      {
        h: 'Ongoing costs to run a website',
        list: [
          '<b>Domain name:</b> around $10–$20 a year for a .com.',
          '<b>Hosting:</b> from free (for simple static sites on modern platforms) to $5–$50+ a month for typical business hosting.',
          '<b>Website builder or platform plan:</b> Shopify, Wix, Squarespace and Webflow charge monthly. Shopify’s Basic plan, for example, is $39 a month or $29 paid yearly. See our <a href="/guides/shopify-store-cost/">Shopify cost guide</a>.',
          '<b>Business email:</b> usually a few dollars per user per month.',
          '<b>Plugins, apps and premium themes:</b> optional, but they add up.',
          '<b>Maintenance:</b> updates, backups, security and small changes, either your time or a monthly retainer.',
        ],
      },
      {
        h: 'What drives the price up (or down)',
        list: [
          '<b>Custom design vs template:</b> a bespoke design takes more time but makes you stand out.',
          '<b>Number of pages and templates:</b> more unique layouts mean more design and build time.',
          '<b>Content:</b> who writes the text and who provides the photos? Copywriting and photography are often separate costs.',
          '<b>Features:</b> booking, memberships, multi-language, custom calculators, integrations with your CRM or ERP.',
          '<b>Ecommerce:</b> number of products, variants, payment and shipping rules.',
          '<b>Animations and interactions:</b> premium motion takes extra design and development time.',
          '<b>SEO and performance:</b> proper structure, speed optimisation and analytics set-up.',
        ],
      },
      {
        h: 'Hidden costs to ask about',
        list: [
          'Are revisions included, and how many rounds?',
          'Who owns the design files, code and accounts at the end?',
          'Are premium themes, plugins, fonts or stock photos included or extra?',
          'Is there support after launch, and for how long?',
          'What does it cost to add a page or make changes later?',
        ],
      },
      {
        h: 'How to get an accurate quote',
        steps: [
          'Write down your goal: more enquiries, online sales, bookings or credibility.',
          'List the pages you need and any features (contact form, booking, store, blog).',
          'Share 3–5 websites you like, and say what you like about each.',
          'Say what content you have ready (logo, text, photos) and what you need help with.',
          'Give a budget range. A good studio will tell you honestly what fits it.',
        ],
      },
      {
        h: 'Is a cheap website worth it?',
        p: [
          'A cheap website that doesn’t win customers is expensive. Your website is often the first thing a customer sees; if it looks dated, loads slowly or is hard to use on a phone, people leave and buy elsewhere. Spend where it affects results: clear messaging, good design, fast loading, and an easy way to contact or buy.',
        ],
      },
      {
        h: 'What Codvilo charges',
        p: [
          'Our <a href="/services/shopify-development/">complete Shopify store</a> is a fixed $799. <a href="/services/website-design/">Website design and development</a> projects are quoted after a short call, with a fixed price and scope in writing before work starts.',
        ],
      },
      {
        h: 'Website cost by platform',
        table: {
          head: ['Platform', 'Monthly running cost', 'Good for'],
          rows: [
            ['Shopify', 'From $29–$39/month plus apps', 'Online stores of every size'],
            ['WordPress / WooCommerce', 'Hosting + plugins; varies widely', 'Content-heavy sites and custom builds'],
            ['Wix / Squarespace', 'Monthly plan; varies by country', 'Simple business sites and portfolios'],
            ['Webflow / Framer', 'Monthly site plan', 'Premium marketing sites with animation'],
            ['Custom code (e.g. Astro, Next.js)', 'Low hosting cost; developer time for changes', 'Fast, fully custom sites'],
          ],
        },
        p: ['Platform prices change and vary by country, so check each platform’s pricing page before you decide. For stores, compare <a href="/guides/shopify-vs-woocommerce/">Shopify vs WooCommerce</a> and <a href="/guides/shopify-vs-wix/">Shopify vs Wix</a>.'],
      },
      {
        h: 'What a professional website project includes',
        steps: [
          '<b>Discovery:</b> goals, audience, competitors and the pages you need.',
          '<b>Sitemap and wireframes:</b> the structure of each page before any styling.',
          '<b>Visual design:</b> desktop and mobile designs in your brand style.',
          '<b>Development:</b> building the site, forms, integrations and content.',
          '<b>SEO and speed:</b> titles, descriptions, structure, image optimisation and analytics.',
          '<b>Testing and launch:</b> checks on real devices, domain connection and go-live.',
          '<b>Handover and support:</b> training and a support period after launch.',
        ],
      },
      {
        h: 'How to judge a website quote',
        list: [
          'Does it list every page and feature, or just say “website”?',
          'Is the design custom, or a template with your logo added?',
          'Is mobile design included and tested?',
          'Are SEO basics, analytics and speed optimisation included?',
          'What are the payment terms and timeline?',
          'Can you see real examples of their work? Browse <a href="/work/">our case studies</a> to see what to look for.',
        ],
      },
    ],
    faq: [
      { q: 'How much does a small business website cost?', a: 'A professionally designed small business website of 5–10 pages typically costs between $1,000 and $5,000, depending on design, features and content. DIY website builders cost less but take your time.' },
      { q: 'How much does it cost to maintain a website per month?', a: 'Most small sites cost roughly $15–$100+ a month for the domain, hosting or platform plan, email and apps, plus any maintenance retainer.' },
      { q: 'Is it cheaper to build a website yourself?', a: 'Upfront, yes. But it takes time to learn and do well, and a template site may not stand out or convert as well as a professionally designed one.' },
      { q: 'How long does it take to build a website?', a: 'A landing page can take 1–2 weeks, a small business website 2–6 weeks, and larger custom sites or web apps can take months.' },
      { q: 'Do I own my website after it’s built?', a: 'You should. Make sure the quote states that you own the domain, accounts, design and content, and that everything is handed over at the end.' },
    ],
    cta: { text: 'Get a clear, fixed quote for your website', href: '/contact/?service=website-design' },
    related: ['/tools/shopify-cost-calculator/', '/services/website-design/', '/guides/shopify-store-cost/', '/services/branding/', '/work/'],
    sources: [{ name: 'Shopify pricing', url: 'https://www.shopify.com/pricing' }],
  },

  {
    slug: 'product-photography-guide',
    category: 'Photography',
    title: 'Product Photography for Ecommerce: The Complete Guide (with Phone Tips)',
    seoTitle: 'Ecommerce Product Photography Guide (Phone Tips) | Codvilo',
    description: 'Ecommerce product photography: the shots every product needs, a simple phone set-up, lighting, styling, editing, image sizes and when to hire a pro.',
    eyebrow: 'Guide · Photography',
    published: U, updated: '2026-12-21',
    answer: 'Great ecommerce product photos need soft, even light (a big window or two softboxes), a clean background, a tripod, consistent angles and framing, and light editing for true colour. Shoot a main image, front, back, detail, scale and lifestyle or on-model shots for every product, keep the same ratio across your store, compress the files and add descriptive alt text.',
    sections: [
      {
        h: 'Why product photos matter so much',
        p: [
          'Online shoppers can’t touch, try or turn your product. Photos do that job. Clear, consistent photos build trust, help people choose the right size and colour, reduce returns, and make your ads and social posts look professional.',
        ],
      },
      {
        h: 'The shots every product needs',
        table: {
          head: ['Shot', 'What it does', 'Tips'],
          rows: [
            ['Main (hero) image', 'Wins the click in collections and ads', 'Clean background, product fills most of the frame'],
            ['Front, back and side', 'Shows the full product', 'Same angles for every product'],
            ['Detail / close-up', 'Shows fabric, texture, stitching, finish', 'Use natural light to show texture'],
            ['Scale', 'Shows real size', 'In a hand, on a person or next to a familiar object'],
            ['On-model', 'Shows fit and how it moves (fashion)', 'Add model height and size to the description'],
            ['Lifestyle', 'Shows the product in real life', 'Great for homepage, ads and Instagram'],
            ['Video / reel', 'Shows movement and use', 'Short, vertical, captioned'],
          ],
        },
      },
      {
        h: 'Simple set-up: shooting products with a phone',
        p: ['Modern phones take excellent product photos when the light and set-up are right. You need:'],
        list: [
          '<b>A phone with a good camera</b>; use the main lens (1×), not digital zoom.',
          '<b>A tripod</b> with a phone clamp, so every shot is sharp and the same angle.',
          '<b>A large window</b> with indirect daylight, or two softbox lights.',
          '<b>A white sweep:</b> a large sheet of white card or paper curved from wall to table, so there’s no horizon line.',
          '<b>A reflector:</b> white foam board to bounce light into shadows.',
          '<b>Tape, pins and clips</b> to style clothing and hold products in place.',
        ],
        tip: 'Turn off the room lights when shooting with daylight. Mixing light colours gives odd colour casts that are hard to fix.',
      },
      {
        h: 'Lighting made simple',
        steps: [
          'Place your table beside the window so light comes from the side.',
          'If the sun is direct, diffuse it with a thin white curtain or baking paper.',
          'Put the white reflector on the opposite side to soften shadows.',
          'For shiny products, move the light further away or diffuse it more to reduce glare.',
          'Lock the focus and exposure on your phone (press and hold on the product) so they don’t change between shots.',
        ],
      },
      {
        h: 'Styling and consistency',
        list: [
          'Steam or iron clothing; lint-roll dark fabrics; wipe glass and metal.',
          'Use the same background, angle, distance and ratio for every product in a collection.',
          'Square (1:1) or portrait (4:5) ratios work well for most stores and Instagram. Pick one and stick to it.',
          'For clothing, choose between on-model, flat lay or ghost mannequin, and use it consistently.',
          'Show every colour variant; shoppers want to see the exact colour they’re buying.',
        ],
      },
      {
        h: 'Editing your photos',
        list: [
          'Correct the white balance so whites look white and colours look true.',
          'Crop and straighten to your chosen ratio, with similar space around every product.',
          'Clean small dust marks and stray threads.',
          'Keep edits honest: customers return products that don’t match the photos.',
          'Use background removal carefully; check the edges look natural.',
        ],
      },
      {
        h: 'Image sizes, file names and SEO',
        list: [
          'Square product images around 2048 × 2048 px are a common choice for Shopify stores and allow zoom.',
          'Compress images before uploading so pages stay fast.',
          'Name files descriptively: <i>sand-oversized-cotton-hoodie-front.jpg</i>.',
          'Write alt text that describes the image for people using screen readers and for Google Images.',
          'Marketplaces have their own rules. Amazon, for example, requires a pure white background for main product images.',
        ],
        tip: 'More on images and rankings in our <a href="/guides/shopify-seo-guide/">Shopify SEO guide</a>.',
      },
      {
        h: 'DIY or hire a photographer?',
        table: {
          head: ['', 'DIY', 'Professional shoot'],
          rows: [
            ['Best for', 'Small catalogues, frequent new products, tight budgets', 'Launches, campaigns, on-model and lifestyle content'],
            ['Cost', 'Equipment + your time', 'Per product, per look or per day'],
            ['Quality', 'Good with practice and a solid set-up', 'Consistent, styled and campaign-ready'],
          ],
        },
        p: ['Many brands do both: DIY for everyday product shots and a professional shoot for each new collection and its reels. See our <a href="/services/photography-video/">photography, video and reel editing service</a>.'],
      },
      {
        h: 'Product photography for clothing',
        sub: [
          {
            h: 'On-model',
            p: ['The best way to show fit and movement. Use models who match your customer, list the model’s height and size, and shoot front, back, side and a walking or movement shot.'],
          },
          {
            h: 'Flat lay',
            p: ['Lay garments flat on a clean background and shoot from directly above. Smooth wrinkles, fold sleeves neatly and add accessories to style a full outfit.'],
          },
          {
            h: 'Ghost mannequin',
            p: ['Shoot the garment on a mannequin, then remove the mannequin in editing so the piece appears to be worn by an invisible body. It shows shape without a model.'],
          },
        ],
      },
      {
        h: 'Product photography for beauty and small products',
        list: [
          'Shoot on a clean background with soft light to avoid harsh reflections on glass and metal.',
          'Show textures: a swatch of cream, a drop of serum, a smear of lipstick.',
          'Show scale with a hand holding the product.',
          'Photograph packaging front, back (ingredients) and open.',
          'Use props that match your brand, but keep the product the hero.',
        ],
      },
      {
        h: 'Your product shoot shot list',
        table: {
          head: ['Shot', 'Clothing', 'Beauty / small products'],
          rows: [
            ['Main image', 'Front on model or flat lay', 'Front of product, clean background'],
            ['Angles', 'Back and side', 'Back (label) and side'],
            ['Detail', 'Fabric, stitching, buttons', 'Texture, cap, applicator'],
            ['Scale', 'Model height and size noted', 'In hand'],
            ['Lifestyle', 'Styled outfit in a setting', 'On a vanity, in a bag, in use'],
            ['Video', 'Walking, turning, fabric movement', 'Application, texture, unboxing'],
          ],
        },
      },
      {
        h: 'Turn your shoot into reels',
        list: [
          'Film short vertical clips during every photoshoot: movement, details and behind the scenes.',
          'Start each reel with the most striking shot in the first second.',
          'Keep it short and add on-screen text and captions.',
          'Use the same clips across Instagram, TikTok, ads and product pages.',
        ],
        tip: 'Need ideas? See <a href="/guides/instagram-content-ideas-for-clothing-brands/">60 Instagram content ideas for clothing brands</a>.',
      },
    ],
    faq: [
      { q: 'Can I take product photos with my phone?', a: 'Yes. With soft window light, a white background, a tripod and consistent angles, a modern phone can take professional-looking product photos.' },
      { q: 'What background is best for product photos?', a: 'A clean white or light neutral background works best for main product images. Lifestyle backgrounds are great for extra images, social and ads.' },
      { q: 'What size should Shopify product images be?', a: 'Square images around 2048 × 2048 px are a common choice for Shopify. Keep every product in the same ratio and compress the files.' },
      { q: 'How many photos should each product have?', a: 'Aim for at least 4–6: a main image, front, back, detail, scale or on-model, and a lifestyle image. Add a short video if you can.' },
      { q: 'How do I make product photos look professional?', a: 'Use soft, even light, a tripod, a clean background, consistent angles, steamed and styled products, and light, honest editing.' },
    ],
    cta: { text: 'Book a product shoot and reels for your next drop', href: '/services/photography-video/' },
    related: ['/services/photography-video/', '/guides/how-to-start-a-clothing-brand/', '/guides/shopify-seo-guide/', '/services/shopify-development/'],
    sources: [],
  },

  {
    slug: 'shopify-launch-checklist',
    category: 'Ecommerce',
    title: 'Shopify Store Launch Checklist: 70+ Things to Check Before You Go Live',
    seoTitle: 'Shopify Launch Checklist: 70+ Things to Check | Codvilo',
    description: 'The complete Shopify launch checklist: settings, products, policies, payments, shipping, checkout, SEO, analytics, speed and marketing, before and after launch.',
    eyebrow: 'Guide · Ecommerce',
    published: U, updated: '2026-12-21',
    answer: 'Before launching a Shopify store, check your store settings and domain, product details and photos, legal and policy pages, payments, shipping and taxes, a full test order, SEO titles and descriptions, analytics and the Meta Pixel, speed and mobile layout, and email notifications. Then remove the password page and announce your launch.',
    sections: [
      {
        h: 'How to use this checklist',
        p: ['Work through each group in order, ticking off each item. Most stores can complete it in a day or two. Bookmark this page: it’s also useful after big changes, such as a new theme or a new collection.'],
      },
      {
        h: '1. Store settings and domain',
        list: [
          'Store name, contact email and sender email are correct.',
          'Store address and currency are set.',
          'Your custom domain is connected and set as the primary domain.',
          'www and non-www versions both open your store.',
          'Logo and favicon are uploaded.',
          'Staff accounts are set up with the right permissions.',
        ],
      },
      {
        h: '2. Products and collections',
        list: [
          'Every product has a clear title, price and description.',
          'Variants (size, colour) and SKUs are correct.',
          'Stock levels are set, and “continue selling when out of stock” is set the way you want.',
          'Every product has several high-quality photos in the same ratio.',
          'Image alt text is filled in.',
          'Compare-at prices are only used for real discounts.',
          'Products are added to the right collections.',
          'Products are published to the Online Store sales channel.',
          'Product weights are set if you calculate shipping by weight.',
          'Size guides are on clothing product pages.',
        ],
      },
      {
        h: '3. Pages and policies',
        list: [
          'About page tells your story.',
          'Contact page with form, email and WhatsApp or phone.',
          'FAQ page answers sizing, delivery, returns and payment questions.',
          'Refund/returns, privacy, terms of service and shipping policies are added (Settings → Policies).',
          'Policies are linked in the footer.',
          'There is no placeholder or demo text left anywhere in the theme.',
        ],
      },
      {
        h: '4. Navigation and design',
        list: [
          'Main menu links to your key collections.',
          'Footer menu links to policies, FAQ and contact.',
          'Every link works; no 404 pages.',
          'Homepage shows new arrivals and best-sellers above the fold.',
          'Fonts and colours match your brand.',
          'A custom 404 page helps lost visitors find products.',
        ],
      },
      {
        h: '5. Payments, shipping and taxes',
        list: [
          'Payment provider is activated and payouts go to the right bank account.',
          'Payment methods your customers expect are enabled (cards, wallets, cash on delivery where relevant).',
          'Shipping zones cover every country or region you sell to.',
          'Shipping rates and free-shipping thresholds are correct.',
          'Delivery times are shown on product pages or in the FAQ.',
          'Tax settings are correct for where you sell; check with an accountant if unsure.',
        ],
      },
      {
        h: '6. Checkout and test orders',
        list: [
          'Place a full test order (with a test payment or a real order you refund).',
          'Test a discount code.',
          'Check the order confirmation and shipping confirmation emails look right and carry your logo.',
          'Check abandoned checkout emails are turned on.',
          'Checkout shows your logo and brand colours.',
          'Customer accounts are set the way you want (optional or required).',
        ],
      },
      {
        h: '7. SEO',
        list: [
          'Homepage title and meta description are written (Online Store → Preferences).',
          'Every main product, collection and page has a unique title and meta description.',
          'URL handles are short and descriptive.',
          'Collection pages have helpful descriptions.',
          'Google Search Console is verified and the sitemap is submitted.',
          'If you moved from another platform, old URLs are redirected.',
        ],
        tip: 'Full details in our <a href="/guides/shopify-seo-guide/">Shopify SEO guide</a>.',
      },
      {
        h: '8. Analytics and tracking',
        list: [
          'Google Analytics 4 is connected.',
          'Meta Pixel and Conversions API are set up (via Shopify’s Facebook & Instagram app).',
          'TikTok or Pinterest tags are added if you advertise there.',
          'Cookie consent is set up if you sell in regions that require it.',
          'A test purchase shows up in your analytics.',
        ],
      },
      {
        h: '9. Speed and mobile',
        list: [
          'Open every key page on your phone, on mobile data.',
          'Buttons are easy to tap; text is readable without zooming.',
          'Add to cart is visible without scrolling far on product pages.',
          'Unused apps are removed.',
          'Images are compressed; there are no giant hero videos on mobile.',
          'PageSpeed Insights shows no major issues on the homepage and a product page.',
        ],
      },
      {
        h: '10. Apps and marketing',
        list: [
          'Reviews app installed and styled to match your store.',
          'Email sign-up form, with a welcome email or first-order offer.',
          'WhatsApp or chat button for quick questions.',
          'Social links in the footer go to the right accounts.',
          'Instagram and Facebook shops are connected where available.',
        ],
      },
      {
        h: '11. Launch day',
        steps: [
          'Remove the password page (Online Store → Preferences).',
          'Place one real order yourself and check everything again.',
          'Announce on Instagram, TikTok, WhatsApp and email.',
          'Offer a launch reason to buy: early access, a limited first drop or a first-order offer.',
          'Watch your inbox and DMs closely and reply fast.',
        ],
      },
      {
        h: '12. First 30 days after launch',
        list: [
          'Ask every early customer for a review.',
          'Check analytics weekly: where visitors come from and where they drop off.',
          'Fix any questions customers keep asking by improving your product pages and FAQ.',
          'Start small ads with your best content.',
          'Plan your next drop or collection.',
        ],
        tip: 'Not getting sales yet? Read <a href="/guides/shopify-store-not-getting-sales/">why your Shopify store isn’t getting sales</a>, or <a href="/free-store-audit/">get a free store audit</a>.',
      },
      {
        h: 'Common launch mistakes to avoid',
        list: [
          '<b>Launching without a test order:</b> always buy something yourself first.',
          '<b>Placeholder text left in the theme:</b> “Lorem ipsum” and demo images hurt trust.',
          '<b>Missing policies:</b> no returns or shipping policy makes shoppers hesitate.',
          '<b>Too many apps:</b> they slow the store and add monthly costs.',
          '<b>No tracking:</b> without analytics and the Meta Pixel, you can’t learn what works.',
          '<b>Launching quietly:</b> a store with no announcement gets no visitors.',
        ],
      },
      {
        h: 'Your launch marketing plan',
        steps: [
          'Build a waitlist or early-access list before launch.',
          'Tease the launch on Instagram and TikTok for 2–4 weeks.',
          'Send products to a few creators in your niche.',
          'Announce the launch by email, WhatsApp and social on the day.',
          'Run small ads to your best content and retarget visitors.',
          'Share customer reviews and photos in the weeks after launch.',
        ],
        p: ['More detail in <a href="/guides/how-to-sell-on-instagram/">how to sell on Instagram</a> and <a href="/guides/email-marketing-for-shopify/">email marketing for Shopify</a>.'],
      },
    ],
    faq: [
      { q: 'How long does it take to launch a Shopify store?', a: 'A simple store can be launched in a few days if your products, photos and content are ready. A complete, professionally designed store usually takes 1–2 weeks.' },
      { q: 'What do I need before launching a Shopify store?', a: 'A Shopify plan, products with photos and descriptions, policies, payments, shipping rates, a custom domain and a tested checkout.' },
      { q: 'How do I remove the password page on Shopify?', a: 'You need a paid plan. Then go to Online Store → Preferences and turn off password protection.' },
      { q: 'Should I launch before everything is perfect?', a: 'Yes, as long as the basics work: products, payments, shipping, policies and a tested checkout. You will learn more from real customers than from waiting.' },
    ],
    cta: { text: 'Want it done for you? Complete Shopify store for $799', href: '/services/shopify-development/#pricing' },
    related: ['/tools/shopify-launch-checklist/', '/services/shopify-development/', '/guides/shopify-seo-guide/', '/guides/shopify-store-cost/', '/free-store-audit/'],
    sources: [],
  },
];
