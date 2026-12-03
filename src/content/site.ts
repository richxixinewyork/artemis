/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to change text, links and SEO.
 *  Projects live in ./projects.ts. Images live in /src/assets.
 * ─────────────────────────────────────────────────────────────
 */

export type SocialLink = {
  label: string;
  /** Leave empty ('') to hide the link entirely. */
  url: string;
  /** true = temporary demo link. Replace with the real profile before launch. */
  demo?: boolean;
};

export const site = {
  name: 'Artemis Wang',
  /** Used in the browser tab and search results. */
  title: 'Artemis Wang — Building Brands, Creator Communities & Cultural Narratives',
  description:
    'Artemis Wang builds brands, creator programs and consumer communities across AI, social technology, content and art. Based in New York, USA.',
  location: 'New York, USA',
  /** Shown in the footer. */
  copyrightYear: new Date().getFullYear(),

  hero: {
    /** Discipline line under the name. */
    eyebrow: 'AI & Consumer Tech · Marketing · Creator Ecosystems · Brand Strategy · Art Business',
    /*
     * Statement options considered:
     *   A. "Where culture meets commerce."
     *   B. "Building communities around things worth wanting."
     *   C. "From creator ecosystems to collectible objects."
     *   D. "Strategy, with a curator’s eye."   ← chosen
     * Wrap a word in *asterisks* to set it in italic accent.
     */
    headline: 'Strategy, with a curator’s *eye*.',
    /** Positioning line under the name (not a job title). */
    role: 'Building Brands, Creator Communities & Cultural Narratives Across Tech and Art',
    /** Small figures under the hero buttons. Every one is documented in the résumé. */
    meta: [
      // Japan, South Korea, Vietnam (MoMo) + Taiwan, Hong Kong, Germany (Tan Tan)
      { value: '6+', label: 'Global launch markets' },
      // Missingcity, Esoteric Studios, Baoxiang (in development)
      { value: '3', label: 'Cross-border brands founded' },
      // Missingcity 43,000+ and Esoteric Studios 27,000+ followers
      { value: '70K+', label: 'Organic brand community' },
      // Korea, China (incl. Hong Kong), Canada, Thailand, USA — Artemis confirmed she lived and worked in each
      { value: '5+', label: 'Countries lived & worked' },
    ],
    /** Hero introduction, one string per paragraph. */
    intro: [
      'With nearly a decade of cross-border experience since 2017, I build culturally resonant brands, creator programs and consumer communities where AI, social technology, content operations and art intersect. Currently based in New York, USA, and pursuing an M.A. in Art Business, I’m bringing my background in digital growth and brand storytelling into consumer technology and the art market.',
      'Living across Seoul, Beijing, Hong Kong, Vancouver and Thailand, I bring a cross-cultural perspective to global go-to-market launches, strategic partnerships and business operations — from scaling 0-to-1 AI and social-audio products at Hello Group to founding three cross-border brands in beauty, fashion and lifestyle. Across these ventures, my work spans brand positioning, social storytelling, exclusive partnerships and US–Korea supply chains.',
    ],
    /** Small vertical caption beside the portrait. */
    portraitAlt: 'Portrait of Artemis Wang in a navy ribbed top against a pale studio backdrop',
  },

  about: {
    heading: 'Commercial rigor, *cultural fluency*.',
    /** Opening statement, set large. */
    lead: 'Nearly a decade of building creator programs, communities and businesses — across consumer technology, fashion and beauty, and now art and culture.',
    /** The story in three chapters. */
    chapters: [
      {
        label: 'Consumer technology',
        body: 'At Hello Group (Nasdaq: MOMO) I worked on 0-to-1 consumer launches — the AI face, hair and makeup products ZAO and Moxie at MoMo, and the live-audio Voice Rooms feature at Tan Tan. I built the creator programs, partner contracting, incentive structures and payment processes behind their growth, and led intern teams taking them into Japan, South Korea, Vietnam, Taiwan, Hong Kong and Germany.',
      },
      {
        label: 'Entrepreneurship',
        body: 'Alongside that path runs a founder’s one. Since 2017 I have run Missingcity, an online boutique introducing emerging international designers to global consumers. In 2023 I launched Esoteric Studios, bringing Korean professional salon and skincare brands to global customers. Both grew on curation, trusted relationships and community rather than paid reach.',
      },
      {
        label: 'Art & culture',
        body: 'My work in the cultural sector spans exhibition production, artist relations, digital exhibitions, collector engagement and international cultural programming. At No Space Gallery in Beijing, I supported exhibition installation, artist coordination, online exhibition promotion and collector-facing events. At the Communication University of China’s School of Drama and Film, I contributed to international cultural exchange exhibitions, institutional partnerships, fundraising initiatives and cross-cultural audience engagement. Today I am pursuing an M.A. in Art Business in New York, USA, while developing Baoxiang, a cultural design venture inspired by Chinese zodiac symbolism and Five Elements philosophy.',
      },
    ],
    /** Core Skills tags under the biography — one skill per tag, wording as supplied by Artemis. */
    coreSkills: [
      'Go-to-Market Strategy',
      'Growth & Lifecycle',
      'Cross-Border Expansion',
      'Brand Storytelling',
      'Content & Social Strategy',
      'Cultural Positioning',
      'Creator & Talent Partnerships',
      'Community Building',
      'VIP & Client Engagement',
      'Campaign Analytics & Reporting',
      'Audience Insights & Research',
      'Event & Experience Execution',
      'Cross-Functional Leadership',
      'AI & Digital Tools',
      'Operations & CRM',
    ],
    /** "What I bring" columns. */
    capabilities: [
      {
        title: 'Growth & Creators',
        items: [
          'Creator & influencer marketing',
          'Creator commercialization',
          'Growth & user acquisition',
          'Community growth & retention',
        ],
      },
      {
        title: 'Brand & Commerce',
        items: [
          'Brand & creator partnerships',
          'Cross-border e-commerce',
          'Merchandising & curation',
          'Supplier partnerships',
        ],
      },
      {
        title: 'Insight & Operations',
        items: [
          'Consumer insights & market research',
          'Go-to-market & product operations',
          'Localization & international expansion',
          'AI-output evaluation & training data',
          'Content strategy · Trust & safety',
        ],
      },
    ],
    languages: [
      { name: 'Mandarin Chinese', level: 'Native' },
      { name: 'English', level: 'Fluent' },
      { name: 'Korean', level: 'Conversational' },
    ],
    platforms: ['Taobao', 'Xiaohongshu (RED)', 'WeChat'],
    tools: ['ChatGPT & other generative AI tools', 'Analytics dashboards', 'Microsoft Office', 'Canva', 'Figma', 'CapCut'],
  },

  /**
   * Career timeline (newest first). `slug` pulls dates, bullets and the case-study
   * link from `projects` or `roleStudies` in projects.ts.
   */
  timeline: [
    { years: '2025 — Now', slug: 'baoxiang', title: 'Baoxiang (The Eternal Path)', role: 'Founder & Creative Director', note: 'Cultural design project · in development' },
    { years: '2024 — 2026', slug: 'marie-gallery', title: 'Marie Gallery', role: 'Gallery Assistant', note: 'Shanghai, China' },
    { years: '2023 — Now', slug: 'esoteric-studios', title: 'Esoteric Studios', role: 'Founder & Brand Director', note: 'Luxury Korean beauty · cross-border commerce · New York & Seoul' },
    { years: 'Spring 2023', slug: 'no-space-gallery', title: 'No Space Gallery', role: 'Exhibition & Gallery Operations Assistant', note: 'Beijing, China' },
    { years: '2022 — 2023', slug: 'communication-university-of-china', title: 'Communication University of China', role: 'Cultural Exchange & Exhibition Coordinator', note: 'School of Drama and Film · Beijing, China' },
    { years: '2021 — 2022', slug: 'tantan', title: 'Tan Tan (Hello Group)', role: 'Operations Lead, Voice Communities', note: 'Hong Kong' },
    { years: '2019 — 2021', slug: 'momo', title: 'MoMo Inc. (Hello Group)', role: 'Senior Product Operations, AI Products', note: 'Hong Kong' },
    { years: '2017 — Now', slug: 'missingcity', title: 'Missingcity', role: 'Founder & Curator', note: 'Independent fashion boutique' },
  ],

  education: {
    /*
     * From the latest résumé (Artemis_Wang Resume.pdf). The school is not named
     * there — add it here once confirmed. Earlier drafts listed UIBE, Beijing.
     */
    school: '',
    location: 'New York, USA',
    degree: 'M.A.',
    field: 'Art Business',
    period: 'Aug 2026 – 2027',
    status: 'In progress',
    coursework: [
      'Art History through Contemporary Art',
      'Art Market Research & Valuation',
      'Art Law',
      'Art Finance',
      'Collection Management & Logistics',
    ],
  },

  /**
   * Earlier roles on the résumé page: `responsibilities` (area + full description,
   * wording supplied by Artemis). Their case studies live in `roleStudies` (projects.ts).
   */
  otherExperience: [
    {
      org: 'Marie Gallery',
      role: 'Gallery Assistant',
      period: 'May 2024 – Aug 2026',
      location: 'Shanghai, China',
      responsibilities: [
        {
          area: 'Artists, Clients & Exhibitions',
          text: 'Helped oversee a roster of five active artists, an extensive client list, and multiple upcoming exhibitions and opening events.',
        },
        {
          area: 'Gallery Operations',
          text: 'Managed daily gallery operations, including accounting support, artwork inventory tracking, and shipment coordination.',
        },
        {
          area: 'Artwork Research & Sales Support',
          text: 'Conducted in-depth artwork research for public and private sales, and assisted with client proposals and sales presentations.',
        },
        {
          area: 'E-Commerce & Digital Marketing',
          text: 'Designed, launched, and maintained an e-commerce boutique featuring exclusive artist-collaboration products, and managed digital marketing and content strategy.',
        },
      ],
    },
    {
      org: 'No Space Gallery',
      role: 'Exhibition & Gallery Operations Assistant',
      period: 'Spring 2023',
      location: 'Beijing, China',
      responsibilities: [
        {
          area: 'Exhibition Production & Artist Relations',
          text: 'Partnered with curatorial teams and exhibiting artists to coordinate end-to-end exhibition installation, artwork logistics, and gallery presentation, ensuring alignment with institutional standards.',
        },
        {
          area: 'Digital Exhibition & Marketing Execution',
          text: 'Spearheaded content editing, promotional copywriting, and the multi-channel launch of the gallery’s Online Viewing Room, using digital storytelling to elevate artist visibility and expand audience reach.',
        },
        {
          area: 'VIP Events & Collector Engagement',
          text: 'Managed exhibition openings, private viewings, and public programs, overseeing RSVP tracking, invitation management, and on-site hospitality for collectors, curators, and VIP guests.',
        },
        {
          area: 'Archives, Documentation & Sales Collateral',
          text: 'Maintained exhibition archives, artwork documentation, and collector contact databases while assisting with exhibition materials and pricing checklists, maintaining strict confidentiality.',
        },
      ],
    },
    {
      org: 'Communication University of China, School of Drama and Film',
      role: 'Cultural Exchange & Exhibition Coordinator',
      period: '2022 – 2023',
      location: 'Beijing, China',
      // Event names and the CCTV / Ministry of Culture and Tourism attribution are as supplied by Artemis.
      responsibilities: [
        {
          area: 'National-Level Cultural & Exhibition Execution',
          text: 'Supported the production and exhibition of “Beauty and Sharing” — an international cultural exchange initiative described as co-presented by CCTV and the Ministry of Culture and Tourism — alongside the Second China Musical Creation Forum Exhibition.',
        },
        {
          area: 'Institutional Partnerships & Fundraising',
          text: 'Assisted faculty leadership with sponsor outreach, fundraising proposals, and formal partnership agreements, bridging academic research with public and private cultural funding.',
        },
        {
          area: 'Cross-Cultural Audience Strategy & Publicity',
          text: 'Conducted international audience research to tailor exhibition narratives, bilingual publicity materials, and localization strategies for global viewers.',
        },
      ],
    },
  ],

  resume: {
    /**
     * Path to the approved PDF inside /public. Leave empty to hide the download buttons.
     * Note: the PDF itself includes a phone number.
     */
    pdf: '/resume/Artemis-Wang-Resume.pdf',
    headline: 'Partner Programs · Community Operations · AI Product Operations',
    summary:
      'Partner and community operations professional who has built creator programs, launched consumer AI products and run cross-border businesses — from recruitment, onboarding, incentives and revenue sharing to team leadership and research-led iteration. Experience spans 500+ creator and influencer partnerships, international localization and hands-on AI quality evaluation.',
  },

  contact: {
    heading: 'Let’s *talk*.',
    blurb:
      'Open to roles and collaborations in growth, creator partnerships, brand strategy and art business — in New York, USA, and across markets.',
    /** Public contact email (shown in Contact and on the résumé page). */
    email: 'Artemisnewyork@outlook.com',
  },

  /**
   * Social & business links.
   *  - url: ''      → hidden
   *  - demo: true   → PLACEHOLDER. Shown with a visible "Placeholder" tag and kept out
   *                   of search-engine structured data. Replace the url with Artemis's
   *                   real profile and delete `demo: true` to publish it as hers.
   */
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/', demo: true }, // PLACEHOLDER — replace with real profile URL
    { label: 'Instagram', url: 'https://www.instagram.com/', demo: true }, // PLACEHOLDER — replace with real profile URL
    { label: 'Xiaohongshu / RED', url: 'https://www.xiaohongshu.com/', demo: true }, // PLACEHOLDER — replace with real profile URL
    { label: 'WeChat', url: '' },
    { label: 'Missingcity', url: '' },
    { label: 'Esoteric Studios', url: '' },
  ] satisfies SocialLink[],
};

/**
 * Headline figures in the dark band under the hero. Each names its company and
 * product so figures from different roles are never read as one result.
 */
export const stats = [
  { value: '+67%', label: 'Daily active users', source: 'Tan Tan — Social-audio app' },
  { value: '+600%', label: 'First-week creator room launches', source: 'Tan Tan — Social-audio app' },
  { value: '20,000+', label: 'AI-generated creator works', source: 'Moxie — AI beauty creator program' },
  // The résumé ties the 500+ figure to ZAO and Moxie; Artemis confirmed it also covers Tan Tan.
  { value: '500+', label: 'Creator & MCN partnerships', source: 'Hello Group — ZAO, Moxie & Tan Tan' },
];

/** "Areas of Expertise" cards. Examples are documented results; `slug` links the related case study. */
export const expertise = [
  {
    icon: 'users',
    title: 'Creator Partnerships & Community Growth',
    tag: 'Partnerships',
    body: 'Recruiting, onboarding, rewarding and retaining creators — and the communities that form around them.',
    examples: [
      'Managed 500+ creator and influencer partnerships across Moxie and ZAO at MoMo',
      'Redesigned creator incentives and community programs for Tan Tan Voice Rooms; daily active users rose 67%',
      'Built a 43,000+ follower community for Missingcity across Taobao, RED and WeChat',
    ],
    slug: 'tantan',
  },
  {
    icon: 'trend',
    title: 'Growth Marketing & Campaign Strategy',
    tag: 'Growth',
    body: 'Campaigns and programs designed around a measurable growth outcome.',
    examples: [
      'Campaigns across Moxie and ZAO contributed to +45% daily and +200% total active users (team outcomes)',
      'A festival-makeup campaign reached 35% next-day retention among participants',
      // Source figure: RMB 700K+. At the 2017–2022 yearly average rates (6.45–6.91 RMB per US$) any two years come to about US$101K–109K.
      'Grew Missingcity to US$100K+ in Taobao revenue without paid advertising',
    ],
    slug: 'momo',
  },
  {
    icon: 'launch',
    title: 'Product Operations & Launches',
    tag: 'Operations',
    body: 'Taking products from concept to launch, then iterating from creator feedback and usage data.',
    examples: [
      'Led Moxie’s product operations from concept through launch',
      'Led Voice Rooms product and content operations from concept to launch',
      'Turned feedback into three Moxie iterations; feature engagement and content-save rates rose 40%',
    ],
    slug: 'momo',
  },
  {
    icon: 'content',
    title: 'Content, Media & Brand Strategy',
    tag: 'Content & Brand',
    body: 'Content and brand storytelling that educates, builds trust and keeps people coming back.',
    examples: [
      'Grew Esoteric Studios to 27,000+ followers and 100,000+ content views through educational content',
      'Developed room themes, conversation topics and interactive formats for Voice Rooms',
      'Set content review standards and moderation keyword lists for Voice Rooms',
    ],
    slug: 'esoteric-studios',
  },
  {
    icon: 'globe',
    title: 'International Expansion & Localization',
    tag: 'Global',
    body: 'Market research, localized launch content and local creator recruitment.',
    examples: [
      'Led intern teams on expansion into Japan, South Korea and Vietnam (MoMo)',
      'Led intern teams on expansion into Taiwan, Hong Kong and Germany (Tan Tan)',
      'Integrated a third-party payment provider to launch partner payouts in Taiwan',
    ],
    slug: 'tantan',
  },
  {
    icon: 'culture',
    title: 'Creative & Cultural Project Operations',
    tag: 'Culture',
    body: 'Exhibition production, artist and collector relations, institutional partnerships, cultural programming, and contemporary creative ventures.',
    examples: [
      'Coordinated exhibition production, artist relations, digital exhibition promotion and VIP events at No Space Gallery',
      'Supported international cultural exchange exhibitions, institutional partnerships, fundraising and audience localization at Communication University of China',
      'Developing Baoxiang, a contemporary collectible-objects venture inspired by Chinese cultural symbolism',
    ],
    slug: 'baoxiang',
    /** The link covers Baoxiang only, so it is named — the other examples have no case study. */
    linkLabel: 'Read the Baoxiang case study',
  },
] as const;
