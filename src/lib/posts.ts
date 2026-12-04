export const blogCategories = [
  "Digital Marketing",
  "Meta Ads",
  "Google Ads",
  "Website Development",
  "Business Growth",
  "Real Estate Marketing",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO yyyy-mm-dd
  author: string;
  cover: string;
  featured?: boolean;
  content: Block[];
};

export const posts: Post[] = [
  {
    slug: "what-makes-a-business-website-convert",
    title: "What Makes a Business Website Actually Bring in Enquiries",
    excerpt:
      "A beautiful website is a good start. A website that turns visitors into enquiries needs clarity, speed and a few deliberate decisions.",
    category: "Website Development",
    date: "2026-11-24",
    author: "Kayra Team",
    cover: "/blog/cover-website.svg",
    featured: true,
    content: [
      { type: "p", text: "Most business owners judge their website by how it looks. Visitors judge it by something simpler: can I quickly understand what this business does, and is it easy to get in touch? A website that answers both questions well will almost always outperform one that only looks impressive." },
      { type: "h2", text: "Say what you do in the first few seconds" },
      { type: "p", text: "The top of your homepage should explain, in plain language, what you offer and who it is for. Clever slogans are tempting, but a visitor who has to guess will usually leave. Lead with clarity, then add personality." },
      { type: "h2", text: "Design for the phone first" },
      { type: "p", text: "Most people will see your website on a phone, often while doing something else. Large readable text, buttons that are easy to tap and short sections make a big difference. If something is awkward on mobile, it is awkward for most of your customers." },
      { type: "h2", text: "Make the next step obvious" },
      { type: "ul", items: [
        "Use one clear main action on each page — call, enquire, book or buy.",
        "Keep forms short. Ask only for what you genuinely need.",
        "Repeat the call to action after key sections, not only at the bottom.",
        "Show how to reach you on every page, including on mobile.",
      ] },
      { type: "h2", text: "Speed is part of the design" },
      { type: "p", text: "A slow website feels unreliable. Optimised images, lean code and good hosting help pages load quickly — which keeps visitors on the page and helps search engines see your site as a good result." },
      { type: "quote", text: "Your website is not a brochure. It is the start of a conversation." },
      { type: "h2", text: "Build trust along the way" },
      { type: "p", text: "Real project photos, genuine client feedback, clear information about your process and a professional design all reduce hesitation. Avoid generic stock claims; specific, honest detail builds far more confidence." },
      { type: "p", text: "Get these fundamentals right and every rupee you spend on advertising works harder, because the traffic you pay for lands somewhere that is built to convert." },
    ],
  },
  {
    slug: "meta-ads-lead-generation-basics",
    title: "Meta Ads for Lead Generation: Getting the Basics Right",
    excerpt:
      "Facebook and Instagram can be a reliable source of leads — if the audience, offer and follow-up are planned together.",
    category: "Meta Ads",
    date: "2026-11-17",
    author: "Kayra Team",
    cover: "/blog/cover-meta.svg",
    content: [
      { type: "p", text: "Meta Ads let you put your business in front of people on Facebook and Instagram based on where they live, what they are interested in and how they behave online. For lead generation, that reach is powerful — but only when the pieces fit together." },
      { type: "h2", text: "Start with the offer, not the ad" },
      { type: "p", text: "People scrolling social media are not searching for you. Your ad needs a reason for them to stop: a clear benefit, a useful consultation, a limited launch or a simple next step. A weak offer cannot be rescued by targeting." },
      { type: "h2", text: "Choose the right lead capture" },
      { type: "ul", items: [
        "Instant forms keep people inside Facebook or Instagram and are quick to fill in.",
        "Landing pages give more space to explain and can qualify leads better.",
        "Adding one or two qualifying questions can improve lead quality.",
      ] },
      { type: "h2", text: "Creative does the heavy lifting" },
      { type: "p", text: "On Meta platforms, the image or video is what earns attention. Test different angles — the problem you solve, the result customers want, the experience of working with you — and let real performance tell you which one resonates." },
      { type: "h2", text: "Follow up fast" },
      { type: "p", text: "A lead is interest at a moment in time. The faster someone hears back, the more likely the conversation continues. Make sure enquiries reach the right person immediately and that there is a simple process for responding." },
      { type: "quote", text: "Good campaigns are not set and forgotten. They are watched, tested and improved." },
      { type: "p", text: "With a clear offer, thoughtful creative and quick follow-up, Meta Ads can become a dependable part of your growth — rather than a monthly experiment." },
    ],
  },
  {
    slug: "google-search-ads-intent",
    title: "Why Google Search Ads Work: Understanding Buyer Intent",
    excerpt:
      "Search ads reach people at the exact moment they are looking. Here is how to make the most of that intent.",
    category: "Google Ads",
    date: "2026-11-10",
    author: "Kayra Team",
    cover: "/blog/cover-google.svg",
    content: [
      { type: "p", text: "When someone types a search into Google, they are telling you what they need right now. That makes search advertising different from almost every other channel: you are not interrupting people, you are answering them." },
      { type: "h2", text: "Keywords are about meaning" },
      { type: "p", text: "Not every search is equal. Someone searching for a specific service in their city is usually much closer to buying than someone searching for general information. Good campaigns focus budget on high-intent searches and exclude the rest." },
      { type: "h2", text: "Match the ad to the search" },
      { type: "p", text: "The closer your ad reflects what someone searched for, the more relevant it feels. Grouping keywords by theme and writing specific ads for each group usually performs better than one generic ad for everything." },
      { type: "h2", text: "Send people to the right page" },
      { type: "ul", items: [
        "The landing page should continue the promise made in the ad.",
        "Keep the page focused on one service and one action.",
        "Make calling or enquiring possible within seconds on mobile.",
      ] },
      { type: "h2", text: "Track what matters" },
      { type: "p", text: "Clicks are not the goal — enquiries are. Setting up conversion tracking for calls and form submissions lets you see which keywords and ads are genuinely contributing, so you can invest in those and cut what does not work." },
      { type: "quote", text: "Search ads reward relevance. The more useful your answer, the better your campaign performs." },
    ],
  },
  {
    slug: "digital-presence-checklist",
    title: "A Practical Checklist for a Stronger Digital Presence",
    excerpt:
      "Before investing in more advertising, make sure these digital foundations are working for your business.",
    category: "Business Growth",
    date: "2026-11-03",
    author: "Kayra Team",
    cover: "/blog/cover-growth.svg",
    content: [
      { type: "p", text: "Growth online rarely comes from a single tactic. It comes from a set of foundations that work together, so that every new visitor has a good experience wherever they find you." },
      { type: "h2", text: "The foundations" },
      { type: "ul", items: [
        "A fast, mobile-friendly website that clearly explains what you offer.",
        "An up-to-date Google Business Profile with correct contact details and hours.",
        "Consistent branding across your website and social media profiles.",
        "A simple way for people to contact you — and someone to respond quickly.",
        "Basic analytics, so you know where visitors come from and what they do.",
      ] },
      { type: "h2", text: "Then, add reach" },
      { type: "p", text: "Once the foundations are in place, paid campaigns on Meta and Google can bring more of the right people to your business. Advertising amplifies whatever is already there — which is why fixing the basics first usually makes campaigns more effective." },
      { type: "h2", text: "Review regularly" },
      { type: "p", text: "Set a simple routine to review your enquiries, your website and your campaigns. Small, regular improvements add up much faster than occasional big overhauls." },
      { type: "quote", text: "Strategy before execution: know what you want to achieve before deciding how to get there." },
    ],
  },
  {
    slug: "real-estate-digital-marketing-essentials",
    title: "Real Estate Digital Marketing: What Every Project Launch Needs",
    excerpt:
      "From project landing pages to location targeting, these are the essentials for generating serious property enquiries online.",
    category: "Real Estate Marketing",
    date: "2026-10-27",
    author: "Kayra Team",
    cover: "/blog/cover-realestate.svg",
    content: [
      { type: "p", text: "Property buyers research extensively before they ever visit a site. By the time they call, they have often compared projects, locations and prices online. Your digital presence is where that first impression is formed." },
      { type: "h2", text: "A dedicated project landing page" },
      { type: "p", text: "Sending ad traffic to a general homepage wastes interest. A focused landing page for each project — with highlights, configurations, amenities, location advantages and a clear enquiry form — gives buyers what they need in one place." },
      { type: "h2", text: "Show the project properly" },
      { type: "ul", items: [
        "High-quality renders, walkthroughs and real site photography.",
        "Clear configuration and size information.",
        "Location maps with nearby schools, offices and transport.",
        "Approvals and legal information buyers look for.",
      ] },
      { type: "h2", text: "Target by location and intent" },
      { type: "p", text: "Combine Google search campaigns for people actively looking for property in your area with Meta campaigns that build awareness among likely buyers. Always follow platform rules for housing advertising, which limit some targeting options." },
      { type: "h2", text: "Speed of response matters" },
      { type: "p", text: "Property enquiries cool quickly. Make sure leads reach your sales team immediately, and have a clear plan for calls, site visit scheduling and follow-up." },
      { type: "quote", text: "Great property marketing makes it easy to go from interest to site visit." },
    ],
  },
  {
    slug: "integrated-digital-marketing",
    title: "Why Your Website, Ads and Content Should Work Together",
    excerpt:
      "Running channels in isolation leaves results on the table. An integrated approach turns attention into growth.",
    category: "Digital Marketing",
    date: "2026-10-20",
    author: "Kayra Team",
    cover: "/blog/cover-digital.svg",
    content: [
      { type: "p", text: "Many businesses treat their website, social media and advertising as separate projects, often handled by different people. The result is a disconnected experience: an ad promises one thing, the website says another, and the visitor leaves confused." },
      { type: "h2", text: "One message, many channels" },
      { type: "p", text: "When your brand message, offer and visual style are consistent everywhere, every touchpoint reinforces the last. Someone who sees your Instagram ad, searches your name on Google and lands on your website should feel they are in the same place." },
      { type: "h2", text: "Each channel has a role" },
      { type: "ul", items: [
        "Meta Ads build awareness and reach new audiences.",
        "Google Ads capture people actively searching for your service.",
        "Your website converts interest into enquiries.",
        "Content builds trust and answers questions over time.",
      ] },
      { type: "h2", text: "Learn across channels" },
      { type: "p", text: "Insights from one channel improve the others. Search terms reveal what customers care about; ad tests show which messages resonate; website behaviour shows where people hesitate. Bringing these together leads to better decisions everywhere." },
      { type: "quote", text: "Digital growth is a system, not a set of separate tactics." },
    ],
  },
];

/** A blog article as the website renders it (from Supabase or the static fallback). */
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date or timestamp
  author: string;
  cover: string | null;
  featured: boolean;
  /** Markdown */
  body: string;
  seoTitle?: string | null;
  metaDescription?: string | null;
};

export function blocksToMarkdown(blocks: Block[]) {
  return blocks
    .map((b) =>
      b.type === "h2" ? `## ${b.text}` : b.type === "p" ? b.text : b.type === "quote" ? `> ${b.text}` : b.items.map((i) => `- ${i}`).join("\n"),
    )
    .join("\n\n");
}

/** The original launch articles, used until Supabase is connected. */
export const staticArticles: Article[] = [...posts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    author: p.author,
    cover: p.cover,
    featured: Boolean(p.featured),
    body: blocksToMarkdown(p.content),
  }));

export function readingTime(article: { title: string; body: string }) {
  const words = (article.title + " " + article.body.replace(/[#>*_`\[\]()!-]/g, " ")).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string) {
  const d = iso.length === 10 ? new Date(iso + "T00:00:00+05:30") : new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
}
