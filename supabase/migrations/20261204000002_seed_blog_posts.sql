-- Seed: the six launch articles that were previously hard-coded in src/lib/posts.ts.
-- Content is stored as Markdown. Safe to re-run (existing slugs are skipped).
insert into public.blog_posts (title, slug, category, cover_url, excerpt, content, seo_title, meta_description, author, is_featured, status, published_at)
values
  ('What Makes a Business Website Actually Bring in Enquiries', 'what-makes-a-business-website-convert', 'Website Development', '/blog/cover-website.svg', 'A beautiful website is a good start. A website that turns visitors into enquiries needs clarity, speed and a few deliberate decisions.',
   'Most business owners judge their website by how it looks. Visitors judge it by something simpler: can I quickly understand what this business does, and is it easy to get in touch? A website that answers both questions well will almost always outperform one that only looks impressive.

## Say what you do in the first few seconds

The top of your homepage should explain, in plain language, what you offer and who it is for. Clever slogans are tempting, but a visitor who has to guess will usually leave. Lead with clarity, then add personality.

## Design for the phone first

Most people will see your website on a phone, often while doing something else. Large readable text, buttons that are easy to tap and short sections make a big difference. If something is awkward on mobile, it is awkward for most of your customers.

## Make the next step obvious

- Use one clear main action on each page — call, enquire, book or buy.
- Keep forms short. Ask only for what you genuinely need.
- Repeat the call to action after key sections, not only at the bottom.
- Show how to reach you on every page, including on mobile.

## Speed is part of the design

A slow website feels unreliable. Optimised images, lean code and good hosting help pages load quickly — which keeps visitors on the page and helps search engines see your site as a good result.

> Your website is not a brochure. It is the start of a conversation.

## Build trust along the way

Real project photos, genuine client feedback, clear information about your process and a professional design all reduce hesitation. Avoid generic stock claims; specific, honest detail builds far more confidence.

Get these fundamentals right and every rupee you spend on advertising works harder, because the traffic you pay for lands somewhere that is built to convert.',
   'What Makes a Business Website Actually Bring in Enquiries', 'A beautiful website is a good start. A website that turns visitors into enquiries needs clarity, speed and a few deliberate decisions.', 'Kayra Team', true, 'published', '2026-11-24T09:00:00+05:30'),
  ('Meta Ads for Lead Generation: Getting the Basics Right', 'meta-ads-lead-generation-basics', 'Meta Ads', '/blog/cover-meta.svg', 'Facebook and Instagram can be a reliable source of leads — if the audience, offer and follow-up are planned together.',
   'Meta Ads let you put your business in front of people on Facebook and Instagram based on where they live, what they are interested in and how they behave online. For lead generation, that reach is powerful — but only when the pieces fit together.

## Start with the offer, not the ad

People scrolling social media are not searching for you. Your ad needs a reason for them to stop: a clear benefit, a useful consultation, a limited launch or a simple next step. A weak offer cannot be rescued by targeting.

## Choose the right lead capture

- Instant forms keep people inside Facebook or Instagram and are quick to fill in.
- Landing pages give more space to explain and can qualify leads better.
- Adding one or two qualifying questions can improve lead quality.

## Creative does the heavy lifting

On Meta platforms, the image or video is what earns attention. Test different angles — the problem you solve, the result customers want, the experience of working with you — and let real performance tell you which one resonates.

## Follow up fast

A lead is interest at a moment in time. The faster someone hears back, the more likely the conversation continues. Make sure enquiries reach the right person immediately and that there is a simple process for responding.

> Good campaigns are not set and forgotten. They are watched, tested and improved.

With a clear offer, thoughtful creative and quick follow-up, Meta Ads can become a dependable part of your growth — rather than a monthly experiment.',
   'Meta Ads for Lead Generation: Getting the Basics Right', 'Facebook and Instagram can be a reliable source of leads — if the audience, offer and follow-up are planned together.', 'Kayra Team', false, 'published', '2026-11-17T09:00:00+05:30'),
  ('Why Google Search Ads Work: Understanding Buyer Intent', 'google-search-ads-intent', 'Google Ads', '/blog/cover-google.svg', 'Search ads reach people at the exact moment they are looking. Here is how to make the most of that intent.',
   'When someone types a search into Google, they are telling you what they need right now. That makes search advertising different from almost every other channel: you are not interrupting people, you are answering them.

## Keywords are about meaning

Not every search is equal. Someone searching for a specific service in their city is usually much closer to buying than someone searching for general information. Good campaigns focus budget on high-intent searches and exclude the rest.

## Match the ad to the search

The closer your ad reflects what someone searched for, the more relevant it feels. Grouping keywords by theme and writing specific ads for each group usually performs better than one generic ad for everything.

## Send people to the right page

- The landing page should continue the promise made in the ad.
- Keep the page focused on one service and one action.
- Make calling or enquiring possible within seconds on mobile.

## Track what matters

Clicks are not the goal — enquiries are. Setting up conversion tracking for calls and form submissions lets you see which keywords and ads are genuinely contributing, so you can invest in those and cut what does not work.

> Search ads reward relevance. The more useful your answer, the better your campaign performs.',
   'Why Google Search Ads Work: Understanding Buyer Intent', 'Search ads reach people at the exact moment they are looking. Here is how to make the most of that intent.', 'Kayra Team', false, 'published', '2026-11-10T09:00:00+05:30'),
  ('A Practical Checklist for a Stronger Digital Presence', 'digital-presence-checklist', 'Business Growth', '/blog/cover-growth.svg', 'Before investing in more advertising, make sure these digital foundations are working for your business.',
   'Growth online rarely comes from a single tactic. It comes from a set of foundations that work together, so that every new visitor has a good experience wherever they find you.

## The foundations

- A fast, mobile-friendly website that clearly explains what you offer.
- An up-to-date Google Business Profile with correct contact details and hours.
- Consistent branding across your website and social media profiles.
- A simple way for people to contact you — and someone to respond quickly.
- Basic analytics, so you know where visitors come from and what they do.

## Then, add reach

Once the foundations are in place, paid campaigns on Meta and Google can bring more of the right people to your business. Advertising amplifies whatever is already there — which is why fixing the basics first usually makes campaigns more effective.

## Review regularly

Set a simple routine to review your enquiries, your website and your campaigns. Small, regular improvements add up much faster than occasional big overhauls.

> Strategy before execution: know what you want to achieve before deciding how to get there.',
   'A Practical Checklist for a Stronger Digital Presence', 'Before investing in more advertising, make sure these digital foundations are working for your business.', 'Kayra Team', false, 'published', '2026-11-03T09:00:00+05:30'),
  ('Real Estate Digital Marketing: What Every Project Launch Needs', 'real-estate-digital-marketing-essentials', 'Real Estate Marketing', '/blog/cover-realestate.svg', 'From project landing pages to location targeting, these are the essentials for generating serious property enquiries online.',
   'Property buyers research extensively before they ever visit a site. By the time they call, they have often compared projects, locations and prices online. Your digital presence is where that first impression is formed.

## A dedicated project landing page

Sending ad traffic to a general homepage wastes interest. A focused landing page for each project — with highlights, configurations, amenities, location advantages and a clear enquiry form — gives buyers what they need in one place.

## Show the project properly

- High-quality renders, walkthroughs and real site photography.
- Clear configuration and size information.
- Location maps with nearby schools, offices and transport.
- Approvals and legal information buyers look for.

## Target by location and intent

Combine Google search campaigns for people actively looking for property in your area with Meta campaigns that build awareness among likely buyers. Always follow platform rules for housing advertising, which limit some targeting options.

## Speed of response matters

Property enquiries cool quickly. Make sure leads reach your sales team immediately, and have a clear plan for calls, site visit scheduling and follow-up.

> Great property marketing makes it easy to go from interest to site visit.',
   'Real Estate Digital Marketing: What Every Project Launch Needs', 'From project landing pages to location targeting, these are the essentials for generating serious property enquiries online.', 'Kayra Team', false, 'published', '2026-10-27T09:00:00+05:30'),
  ('Why Your Website, Ads and Content Should Work Together', 'integrated-digital-marketing', 'Digital Marketing', '/blog/cover-digital.svg', 'Running channels in isolation leaves results on the table. An integrated approach turns attention into growth.',
   'Many businesses treat their website, social media and advertising as separate projects, often handled by different people. The result is a disconnected experience: an ad promises one thing, the website says another, and the visitor leaves confused.

## One message, many channels

When your brand message, offer and visual style are consistent everywhere, every touchpoint reinforces the last. Someone who sees your Instagram ad, searches your name on Google and lands on your website should feel they are in the same place.

## Each channel has a role

- Meta Ads build awareness and reach new audiences.
- Google Ads capture people actively searching for your service.
- Your website converts interest into enquiries.
- Content builds trust and answers questions over time.

## Learn across channels

Insights from one channel improve the others. Search terms reveal what customers care about; ad tests show which messages resonate; website behaviour shows where people hesitate. Bringing these together leads to better decisions everywhere.

> Digital growth is a system, not a set of separate tactics.',
   'Why Your Website, Ads and Content Should Work Together', 'Running channels in isolation leaves results on the table. An integrated approach turns attention into growth.', 'Kayra Team', false, 'published', '2026-10-20T09:00:00+05:30')
on conflict (slug) do nothing;
