// Free interactive tools. Each has its own page in src/pages/tools/.
export const tools = [
  {
    slug: 'shopify-cost-calculator',
    title: 'Shopify Store Cost Calculator',
    short: 'Shopify cost calculator',
    description: 'Work out what your Shopify store will really cost each month and in the first year: plan, apps, theme, domain, payment fees and build.',
    eyebrow: 'Free tool · Ecommerce',
    icon: '$',
  },
  {
    slug: 'profit-margin-calculator',
    title: 'Product Profit Margin & Pricing Calculator',
    short: 'Profit margin calculator',
    description: 'Find your landed cost, profit per sale, margin and break-even ad spend, and get suggested retail prices for any product.',
    eyebrow: 'Free tool · Pricing',
    icon: '%',
  },
  {
    slug: 'shopify-launch-checklist',
    title: 'Interactive Shopify Launch Checklist',
    short: 'Launch checklist',
    description: 'Tick off 70+ checks before your Shopify store goes live. Your progress is saved in your browser, so you can come back any time.',
    eyebrow: 'Free tool · Launch',
    icon: '✓',
  },
];
export const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
