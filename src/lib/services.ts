import type { ProjectCategory } from "./projects";

export type ServiceVisualKind = "web" | "meta" | "google" | "realestate";

export type Service = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  visual: ServiceVisualKind;
  cardDescription: string;
  cardPoints: string[];
  hero: { kicker: string; headline: string; text: string };
  intro: { heading: string; body: string[] };
  features: { title: string; text: string }[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  relatedCategories: ProjectCategory[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-design-development",
    index: "01",
    title: "Website Design & Development",
    shortTitle: "Websites",
    visual: "web",
    cardDescription:
      "Fast, beautiful websites that make a strong first impression and turn visitors into enquiries.",
    cardPoints: ["Business websites", "Landing pages", "E-commerce websites", "Custom website solutions"],
    hero: {
      kicker: "Website Design & Development",
      headline: "Websites That Work as Hard as You Do.",
      text: "Your website is often the first conversation a customer has with your business. We design and build sites that look premium, load fast and guide people towards getting in touch.",
    },
    intro: {
      heading: "More than a good-looking page.",
      body: [
        "A great website is clear about what you offer, easy to use on any phone, and built so that search engines can understand it. We plan the structure around your customers' questions, write the layout around your goals, and develop everything with modern, reliable technology.",
        "Whether you need a simple business website, a high-converting landing page for an ad campaign, or an online store, we build it to be easy for your team to update and ready to grow with you.",
      ],
    },
    features: [
      { title: "Business websites", text: "Professional multi-page sites that explain who you are, what you do and why customers should choose you." },
      { title: "Landing pages", text: "Focused single pages built for one goal — getting enquiries, calls or bookings from your ad campaigns." },
      { title: "E-commerce websites", text: "Online stores with clear product pages, simple checkout and the payment options your customers expect." },
      { title: "Custom website solutions", text: "Booking flows, listing portals, dashboards and integrations designed around how your business actually works." },
      { title: "Mobile-first design", text: "Every layout is designed for small screens first, because that is where most of your visitors arrive." },
      { title: "Search-friendly build", text: "Clean structure, fast loading and proper page information so search engines can find and understand you." },
    ],
    benefits: [
      { title: "A stronger first impression", text: "A premium design builds trust before you have said a word." },
      { title: "More enquiries", text: "Clear calls to action and simple forms make it easy for interested visitors to reach you." },
      { title: "Less hassle", text: "We handle design, development and launch so you can focus on running your business." },
      { title: "Room to grow", text: "Your site is built to add pages, products and features as your business expands." },
    ],
    process: [
      { title: "Discover", text: "We learn about your business, customers, competitors and what the website needs to achieve." },
      { title: "Plan & design", text: "We map the pages, write the structure and design the look — and you review it before we build." },
      { title: "Develop", text: "We build the site, connect forms and tools, and test it across phones, tablets and desktops." },
      { title: "Launch & support", text: "We put the site live, check everything works, and help you with updates afterwards." },
    ],
    relatedCategories: ["Business Websites", "E-commerce", "Landing Pages"],
    faqs: [
      { q: "How long does a website take?", a: "It depends on the number of pages and features. A focused landing page is much quicker than a full online store. We share a clear timeline after our first discussion, before any work begins." },
      { q: "Will I be able to update the website myself?", a: "Yes. Where you need to edit content regularly, we set up an easy way to do it and show you how." },
      { q: "Do you write the content?", a: "We can help shape your messaging and page structure. You know your business best, so we work with you to get the words right." },
      { q: "Will my website work on mobile phones?", a: "Always. Every website we build is designed and tested for phones, tablets and desktops." },
      { q: "Can you redesign my existing website?", a: "Yes. We review what is working and what is not, then redesign it with a clearer structure and a modern look." },
    ],
  },
  {
    slug: "meta-ads",
    index: "02",
    title: "Meta Ads Management",
    shortTitle: "Meta Ads",
    visual: "meta",
    cardDescription:
      "Facebook and Instagram campaigns that reach the right people and bring in quality leads.",
    cardPoints: ["Facebook advertising", "Instagram advertising", "Lead generation", "Campaign optimization"],
    hero: {
      kicker: "Meta Ads Management",
      headline: "Reach the Right People on Facebook & Instagram.",
      text: "Your customers are scrolling every day. We plan, create and manage Meta ad campaigns that stop the scroll, start conversations and bring genuine leads into your business.",
    },
    intro: {
      heading: "Ads that people actually notice.",
      body: [
        "Running ads is easy. Running ads that bring in the right customers at a sensible cost takes planning. We start with who you want to reach and what you want them to do, then build the audience, creative and campaign structure around that goal.",
        "Once your campaigns are live, we keep watching them, testing new ideas and moving budget towards what works — so your money is spent where it brings results.",
      ],
    },
    features: [
      { title: "Facebook advertising", text: "Campaigns built to reach people by location, interests and behaviour on Facebook." },
      { title: "Instagram advertising", text: "Scroll-stopping Feed, Stories and Reels ads designed for how people use Instagram." },
      { title: "Lead generation", text: "Lead forms and landing pages that make it simple for interested people to share their details." },
      { title: "Audience strategy", text: "Careful targeting, lookalike audiences and retargeting to reach people likely to become customers." },
      { title: "Creative direction", text: "Ad visuals and copy planned around your offer, with variations to test what resonates." },
      { title: "Campaign optimization", text: "Regular review of results, budget and creative to keep improving performance over time." },
    ],
    benefits: [
      { title: "Reach beyond word of mouth", text: "Put your business in front of new people in the areas you serve." },
      { title: "Better quality leads", text: "Targeting and qualifying questions help filter out people who are not a good fit." },
      { title: "Clear reporting", text: "Simple updates on what is running, what it is achieving and what we are improving next." },
      { title: "Budget control", text: "You decide the spend. We make every rupee work harder." },
    ],
    process: [
      { title: "Understand", text: "We learn your offer, customers, past ad experience and goals." },
      { title: "Plan", text: "We define audiences, budgets, campaign structure and the creative approach." },
      { title: "Launch", text: "We set up tracking, build the campaigns and put your ads live." },
      { title: "Optimize", text: "We monitor results, test new ideas and adjust to improve performance." },
    ],
    relatedCategories: ["Marketing Projects", "Landing Pages"],
    faqs: [
      { q: "How much should I spend on Meta Ads?", a: "It depends on your goals, location and competition. We recommend a starting budget after understanding your business, and we never push you to spend more than makes sense." },
      { q: "Is the ad budget included in your fee?", a: "No. The ad budget is paid directly to Meta. Our fee covers strategy, setup, creative direction and ongoing management." },
      { q: "How soon will I see results?", a: "Campaigns usually need some time to learn and settle. We share early observations quickly and keep improving from there. We do not promise specific numbers we cannot guarantee." },
      { q: "Do you create the ad designs?", a: "Yes, we plan and create ad creatives and copy, or work with the material you already have." },
      { q: "Will I own my ad account?", a: "Yes. Your ad account, page and data stay yours. We work with access you grant us." },
    ],
  },
  {
    slug: "google-ads",
    index: "03",
    title: "Google Ads Management",
    shortTitle: "Google Ads",
    visual: "google",
    cardDescription:
      "Show up at the exact moment customers search for what you offer — and turn that intent into leads.",
    cardPoints: ["Search advertising", "Lead generation", "Campaign management", "Performance optimization"],
    hero: {
      kicker: "Google Ads Management",
      headline: "Be Found When Customers Are Ready to Buy.",
      text: "When someone searches for your service, they already have a need. We build and manage Google Ads campaigns that put your business at the top of those searches and turn clicks into conversations.",
    },
    intro: {
      heading: "Capture demand that already exists.",
      body: [
        "Google Ads is about intent. We research the words your customers actually search for, write ads that answer their questions, and send them to pages designed to convert.",
        "We then manage the campaigns closely — refining keywords, removing wasted spend and improving ads — so your budget keeps working towards real enquiries.",
      ],
    },
    features: [
      { title: "Search advertising", text: "Text ads at the top of Google results for the searches that matter to your business." },
      { title: "Keyword research", text: "Finding the terms with genuine buying intent, and excluding the ones that waste money." },
      { title: "Lead generation", text: "Campaigns focused on calls, form submissions and enquiries — not just clicks." },
      { title: "Conversion tracking", text: "Proper tracking so we know which searches and ads actually bring in leads." },
      { title: "Campaign management", text: "Ongoing bid, budget and ad management to keep campaigns healthy and efficient." },
      { title: "Performance optimization", text: "Regular testing of ads, keywords and landing pages to improve results over time." },
    ],
    benefits: [
      { title: "High-intent visitors", text: "Reach people who are actively looking for what you offer." },
      { title: "Visible fast", text: "Appear on search results once campaigns are approved, while longer-term SEO builds." },
      { title: "Less wasted spend", text: "Careful keyword control keeps your budget away from irrelevant searches." },
      { title: "Measurable", text: "Know what you are spending and what it is bringing back." },
    ],
    process: [
      { title: "Research", text: "We study your market, competitors and the searches your customers make." },
      { title: "Build", text: "We structure campaigns, write ads and set up conversion tracking." },
      { title: "Launch", text: "Campaigns go live with careful budgets and close monitoring." },
      { title: "Refine", text: "We optimise keywords, bids and ads, and report clearly on progress." },
    ],
    relatedCategories: ["Marketing Projects", "Landing Pages"],
    faqs: [
      { q: "What is the difference between Google Ads and SEO?", a: "Google Ads places paid ads on search results and can show your business quickly. SEO improves your free (organic) ranking over time. Many businesses benefit from both." },
      { q: "Is the ad budget included in your fee?", a: "No. Your ad spend is paid directly to Google. Our fee covers strategy, setup and ongoing management." },
      { q: "Do I need a website to run Google Ads?", a: "A focused landing page usually performs much better than sending people to a general page. We can build one for your campaign." },
      { q: "Will you guarantee the top position?", a: "No one can honestly guarantee a fixed position. We focus on relevance, quality and budget strategy to compete effectively." },
      { q: "How do you report results?", a: "We share clear, easy-to-read updates on spend, enquiries and what we are improving next." },
    ],
  },
  {
    slug: "real-estate-marketing",
    index: "04",
    title: "Real Estate Digital Marketing",
    shortTitle: "Real Estate",
    visual: "realestate",
    cardDescription:
      "Specialised digital campaigns that help builders and brokers generate genuine property enquiries.",
    cardPoints: ["Property lead generation", "Builder marketing", "Broker marketing", "Digital property campaigns"],
    hero: {
      kicker: "Real Estate Digital Marketing",
      headline: "Fill Your Pipeline With Serious Property Buyers.",
      text: "Property buyers research online long before they visit a site. We help builders, developers and brokers reach them with focused campaigns, project websites and landing pages built to capture genuine enquiries.",
    },
    intro: {
      heading: "Marketing built for how property is sold.",
      body: [
        "Real estate decisions are big, considered and local. That needs a different approach from general advertising: the right location targeting, strong project visuals, clear pricing and configuration information, and a fast way to book a site visit.",
        "We bring together project landing pages, Meta Ads and Google Ads into one focused campaign, so every enquiry has the best chance of becoming a site visit.",
      ],
    },
    features: [
      { title: "Property lead generation", text: "Campaigns designed to collect enquiries from people genuinely interested in your project." },
      { title: "Builder marketing", text: "End-to-end digital launches for new projects — from landing page to ad campaigns." },
      { title: "Broker marketing", text: "Ongoing visibility and lead flow for brokers across multiple properties and locations." },
      { title: "Project landing pages", text: "Fast pages with highlights, floor plans, amenities and location — built to convert." },
      { title: "Digital property campaigns", text: "Coordinated Meta and Google campaigns targeted by location, budget and buyer interest." },
      { title: "Lead follow-up support", text: "Simple ways to capture, organise and respond to enquiries quickly." },
    ],
    benefits: [
      { title: "Focused on buyers", text: "Targeting built around location, budget and property interest." },
      { title: "Stronger project presentation", text: "Premium visuals and pages that do justice to your project." },
      { title: "One connected campaign", text: "Website, ads and lead capture working together, not separately." },
      { title: "Faster response", text: "Enquiries reach you quickly, so you can follow up while interest is high." },
    ],
    process: [
      { title: "Project discovery", text: "We understand the project, target buyers, pricing and unique selling points." },
      { title: "Campaign build", text: "We create the landing page, creatives and targeting strategy." },
      { title: "Go live", text: "Campaigns launch across the right platforms with tracking in place." },
      { title: "Optimize & scale", text: "We refine targeting and creative and scale what brings serious enquiries." },
    ],
    relatedCategories: ["Real Estate", "Landing Pages", "Marketing Projects"],
    faqs: [
      { q: "Do you work with both builders and brokers?", a: "Yes. We work with developers launching projects as well as brokers who market multiple properties." },
      { q: "Which platforms work best for property marketing?", a: "It depends on the project and audience. Most campaigns combine Meta Ads for reach with Google Ads for people actively searching, supported by a dedicated landing page." },
      { q: "Can you create a website for my project?", a: "Yes. We design project landing pages and websites with highlights, configurations, amenities, location and enquiry forms." },
      { q: "Do you follow advertising rules for real estate?", a: "Yes. We follow platform advertising policies, including the special category rules that apply to housing ads." },
      { q: "How do enquiries reach me?", a: "We set up lead delivery so enquiries reach you or your sales team quickly — for example by email or in your preferred tool." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
