export type BlogFAQ = { question: string; answer: string };

export type BlogStep = { name: string; text: string };

export type BlogAuthor = { name: string; url?: string };

/** Schema.org `Thing` entry used in the `about` array. */
export type BlogThing = { name: string; url?: string };

/** Schema.org `mentions` entry. Supports software, website, and generic `Thing` references. */
export type BlogMention =
  | {
      type: "SoftwareApplication";
      name: string;
      applicationCategory: string;
      operatingSystem: string;
      description: string;
      url?: string;
    }
  | {
      type: "WebSite";
      name: string;
      url?: string;
    }
  | {
      type: "Thing";
      name: string;
      url?: string;
    };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** Optional cover. Index cards and social previews fall back gracefully when omitted. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  author?: BlogAuthor;
  faq?: BlogFAQ[];
  /** HowToStep entries for posts structured as step-by-step guides. */
  steps?: BlogStep[];
  /** Schema.org `about` entries — high-level topics covered by the article. */
  about?: BlogThing[];
  /** Schema.org `mentions` — specific products, sites, or things referenced in the article. */
  mentions?: BlogMention[];
  /** SEO keyword array surfaced as `keywords` in the BlogPosting JSON-LD. */
  keywords?: string[];
  /** When true, the `[slug]` route renders the full article body component for this post. */
  hasBody?: boolean;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "apple-search-ads-campaign-vs-ad-group-negatives",
    title: "Put Apple Search Ads Negatives on the Right Level",
    description:
      "A campaign negative covers that campaign. An ad group negative covers one theme. Search results is the only placement that has them.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Do campaign negative keywords apply to every ad group?",
        answer:
          "A negative you save on the campaign covers that campaign. A negative you save on an ad group stays on that ad group. Use the campaign only for queries every theme in it should refuse.",
      },
      {
        question: "Can I add negative keywords to a Today tab campaign?",
        answer:
          "No. Negative keywords exist on search results campaigns. Today tab, Search tab, and product-page campaigns have bids and audience settings, not keywords.",
      },
      {
        question: "How many negative keywords can an Apple Search Ads ad group have?",
        answer:
          "Up to 5,000 per ad group and 5,000 per campaign. A bulk upload is limited to 5,000 rows. Adding existing keywords as negatives is limited to 50 at a time.",
      },
      {
        question: "What match type do new negative keywords use?",
        answer:
          "Exact. An Exact negative blocks that phrase. It does not block a close variant or a different word order.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Negative Keywords" },
      { name: "Ad Groups" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads campaign negative keywords",
      "asa ad group vs campaign negatives",
      "negative keyword limit apple ads",
      "where to add apple ads negatives",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-location-targeting",
    title: "Location Targeting in Apple Search Ads",
    description:
      "Location narrowing works in some countries only, and not on a campaign that already runs in more than one country.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can I target a city in Apple Search Ads?",
        answer:
          "In some countries, including the United States and the United Kingdom, an ad group can narrow location inside the campaign’s storefront. The default is everyone in the campaign’s countries.",
      },
      {
        question: "Why can’t I set a location on my Apple Search Ads campaign?",
        answer:
          "Location refinement is unavailable when the campaign runs in more than one country. It is also limited to Apple’s list of supported storefronts.",
      },
      {
        question: "Should a subscription app target one city?",
        answer:
          "Only if the product cannot serve the rest of the country. A city filter cuts impressions. It does not give you separate revenue by city.",
      },
      {
        question: "Does location targeting change my bids?",
        answer:
          "No. It limits who can see the ad. Bids, keywords, and the daily budget stay what you set.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Location Targeting" },
      { name: "Audience Settings" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads location targeting",
      "asa city targeting",
      "apple ads location refinement multiple countries",
      "target a city apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-product-page-categories",
    title: "Product-Page Ads Let You Pick a Category",
    description:
      "These ads appear in You Might Also Like. You can run them in every category, categories like yours, or categories different from yours.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Where do Apple Search Ads product-page ads appear?",
        answer:
          "At the top of You Might Also Like, after someone scrolls to the bottom of another app’s product page. They are not available in mainland China.",
      },
      {
        question: "Can I choose which apps show my product-page ad?",
        answer:
          "You choose a category scope: all categories, categories like yours, or categories different from yours. There is no keyword and no list of specific apps.",
      },
      {
        question: "Do product-page ads have negative keywords?",
        answer:
          "No. The campaign has a bid and audience settings. Search results is the placement with keywords and negatives.",
      },
      {
        question: "How do product-page ads appear on an Apple Ads invoice?",
        answer:
          "As CPT-WB, cost per tap for product pages while browsing, on that campaign’s name and region.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Product Pages" },
      { name: "App Categories" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads product page ads",
      "you might also like apple ads",
      "asa product page categories",
      "cpt-wb apple ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-invoice",
    title: "How to Read an Apple Ads Invoice",
    description:
      "Each line is a campaign, a region, and an ad model. The model tells you whether Apple billed taps or installs, and which placement.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What do the Apple Ads invoice codes mean?",
        answer:
          "CPI-KW is Basic search results, billed per install. CPT-KW is Advanced search results, CPT-ST is the Search tab, CPT-TT is the Today tab, and CPT-WB is product pages while browsing. Those CPT lines bill per tap.",
      },
      {
        question: "Why does my Apple Ads invoice show a campaign name?",
        answer:
          "Advanced charges are tied to a campaign ID and campaign name. Basic charges use an app promotion ID, plus the app name and app ID.",
      },
      {
        question: "What is the difference between units and spend on an Apple Ads invoice?",
        answer:
          "Units are the customer interactions for that ad model, such as taps or installs. Spend amount and invoiced amount are both listed by campaign and region.",
      },
      {
        question: "Can one invoice line mix Search tab and search results?",
        answer:
          "Each line has one ad model. A separate placement should be its own campaign, so its taps show under that campaign name.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Billing" },
      { name: "Invoices" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple ads invoice",
      "cpt-kw cpt-st cpt-tt cpt-wb",
      "apple search ads billing",
      "how to read apple ads invoice",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-all-eligible-users",
    title: "Keep One Apple Search Ads Campaign on All Eligible Users",
    description:
      "Device, customer type, age, gender, and location each cut impressions. If you narrow one campaign, keep another open to everyone.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What does all eligible users mean in Apple Search Ads?",
        answer:
          "It is the default audience. The ad group can reach people in the campaign’s countries without an extra device, demographic, customer-type, or location limit.",
      },
      {
        question: "Do audience settings reduce impressions?",
        answer:
          "Yes. Apple says modifying audience settings narrows who can see the ad and reduces impressions. Age and gender also only reach people with Personalized Ads on.",
      },
      {
        question: "Should I turn off the broad campaign after I add a narrow one?",
        answer:
          "No. Apple recommends keeping a campaign that still reaches all eligible users when you modify audience settings somewhere else.",
      },
      {
        question: "Why did my Apple Search Ads campaign stop spending after an audience edit?",
        answer:
          "The audience may now be too small to enter auctions. Undo the audience change before you raise the bid.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Audience Settings" },
      { name: "All Eligible Users" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads all eligible users",
      "asa audience settings impressions",
      "apple ads narrow audience no spend",
      "keep a broad apple search ads campaign",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-cpa-total-vs-tap-through",
    title: "Sort Apple Search Ads by Tap-Through CPA",
    description:
      "Avg CPA (Total) divides your spend by taps and views. It looks cheaper than the installs people actually chose.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is the difference between Avg CPA (Total) and Avg CPA (Tap-Through)?",
        answer:
          "Tap-through CPA is spend divided by installs from taps. Total CPA is the same spend divided by installs from both taps and views, so it is lower whenever view-through installs exist.",
      },
      {
        question: "Why is my Apple Search Ads conversion rate over 100%?",
        answer:
          "CR (Total) puts view-through installs in the numerator and divides by taps. A few taps plus many view-throughs can produce a rate no product page could earn. Use CR (Tap-Through).",
      },
      {
        question: "Should I scale a keyword with a low total CPA?",
        answer:
          "Only if tap-through CPA and revenue still look fine. A low total CPA can be view-through installs added to spend you already paid for taps.",
      },
      {
        question: "Do view-through installs count for a month?",
        answer:
          "No. Apple counts a view-through install within one day of the view. A tap-through install counts within 30 days of the tap.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Cost Per Acquisition" },
      { name: "Tap-Through Installs" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads cpa total vs tap through",
      "avg cpa total apple ads",
      "asa conversion rate over 100",
      "which cpa column apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-keyword-bid-vs-ad-group-bid",
    title: "A Keyword Bid Overrides the Ad Group Default",
    description:
      "Once a keyword has its own max CPT, changing the ad group default leaves that keyword where it is. New keywords still inherit the default.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Does the Apple Search Ads ad group bid apply to every keyword?",
        answer:
          "It applies to keywords without their own bid, including keywords you add later. A keyword-level max CPT overrides the ad group default for that keyword.",
      },
      {
        question: "If I raise the ad group default, do old keyword bids change?",
        answer:
          "No. Keywords that already have their own max CPT stay on that bid. Edit those rows, or use Edit Max CPT Bid for all keywords in the ad group.",
      },
      {
        question: "Can I bulk edit Apple Search Ads keyword bids?",
        answer:
          "Yes. From the ad group keyword list, choose Edit Max CPT Bid for selected keywords or all keywords. You can set an amount or change bids by an amount or a percentage.",
      },
      {
        question: "Do Maximize Conversions campaigns use a max CPT?",
        answer:
          "No. Maximize Conversions uses an auto-bidder and a target CPA. There is no keyword max CPT to edit.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Max CPT" },
      { name: "Ad Groups" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads keyword bid vs ad group bid",
      "asa default max cpt",
      "keyword bid overrides ad group",
      "bulk edit apple ads bids",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-relevance",
    title: "Relevance Decides Whether Your Apple Search Ad Can Run",
    description:
      "If the app is not a match for the search, Apple does not put it in the auction. A higher bid does not buy that query.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can I bid my way into an irrelevant Apple Search Ads query?",
        answer:
          "No. Apple says an app that is not relevant to the search will not be shown, regardless of the bid. Relevance and the bid are both required.",
      },
      {
        question: "Can I pay for the first ad position?",
        answer:
          "No. Apple says the ad may appear in any available position, and you cannot select or bid for a particular position.",
      },
      {
        question: "What does Apple use to judge relevance?",
        answer:
          "The search query and the app metadata, including the title, description, and keywords, plus how well the product page matches the search.",
      },
      {
        question: "Should I raise the bid if a keyword has zero impressions?",
        answer:
          "Only if the page actually answers that query and the bid is too low to enter auctions. If the app is not a match, fix the keyword or the page first.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Relevance" },
      { name: "Search Results" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads relevance",
      "asa bid does not show ad",
      "apple ads ad position",
      "why apple search ads no impressions relevance",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-one-campaign-one-placement",
    title: "One Apple Search Ads Campaign Is One Placement",
    description:
      "You pick one app and one placement when you create a campaign. Keywords exist only on search results.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can one Apple Search Ads campaign run on the Today tab and in search results?",
        answer:
          "No. Each campaign is one placement: Today tab, Search tab, search results, or product pages. A second placement needs its own campaign and its own daily budget.",
      },
      {
        question: "Which Apple Search Ads placement has keywords?",
        answer:
          "Search results. Today tab, Search tab, and product-page campaigns have bids and audience settings, not keywords.",
      },
      {
        question: "Can I advertise two apps in one Apple Search Ads campaign?",
        answer:
          "You choose the app when you create the campaign. A second app needs its own campaign.",
      },
      {
        question: "Can one search results campaign include several countries?",
        answer:
          "Yes. Apple lets you group countries in one campaign. Split them when revenue in those countries stops being one story.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Campaign Structure" },
      { name: "Ad Placements" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads one campaign one placement",
      "asa campaign structure",
      "apple ads keywords only search results",
      "separate today tab campaign",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-today-tab-iphone-only",
    title: "Today Tab Ads Run on iPhone",
    description:
      "Today tab ads do not run on iPad or on iOS 16.3 and earlier. The current format needs iOS 17.1 or later, plus an approved product page.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Do Apple Search Ads Today tab ads show on iPad?",
        answer:
          "No. Today tab ads run on iPhone. They are not available on iPad, or on iOS 16.3 and earlier.",
      },
      {
        question: "Which iOS versions can see a Today tab ad?",
        answer:
          "The current format runs on iPhone with iOS 17.1 or later. iPhones on iOS 16.4 through 17.0 can see the older icon, name, and subtitle format.",
      },
      {
        question: "Why is my Today tab ad on hold?",
        answer:
          "A custom product page with iPad-only assets is incompatible, because the placement only runs on iPhone. The ad can also be waiting on review of the icon, name, subtitle, and page assets.",
      },
      {
        question: "Does a Today tab campaign have keywords?",
        answer:
          "No. It has a bid, an audience, and a custom product page as the tap destination. It cannot tell you which search query paid.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Today Tab" },
      { name: "iPhone" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads today tab iphone",
      "today tab ads not on ipad",
      "asa today tab ios version",
      "today tab ad on hold ipad assets",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-daily-budget-is-an-average",
    title: "Apple Search Ads Daily Budget Is a Monthly Average",
    description:
      "The daily budget can be exceeded on a busy day. Apple caps the month at that amount times 30.4.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can Apple Search Ads spend more than my daily budget in one day?",
        answer:
          "Yes. Apple treats the daily budget as an average across the month. On days with more download opportunities, spend can go over that amount.",
      },
      {
        question: "What is the monthly limit for an Apple Search Ads daily budget?",
        answer:
          "Your monthly spend will not be more than the daily budget times 30.4. Apple’s example is a $100 daily budget, which caps the month at $3,040.",
      },
      {
        question: "What happens if I lower the daily budget below today’s spend?",
        answer:
          "The campaign stops serving until the next day. A budget change otherwise typically takes effect the same day.",
      },
      {
        question: "Do Apple Search Ads campaigns still use a lifetime budget?",
        answer:
          "No. Campaigns that used a lifetime budget were paused in June 2026. Campaigns that used both were switched to a daily budget only.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Daily Budget" },
      { name: "Campaign Spend" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads daily budget exceeded",
      "asa daily budget 30.4",
      "apple ads monthly spend cap",
      "apple ads lifetime budget",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-match-type-cant-change",
    title: "How to Change an Apple Search Ads Match Type",
    description:
      "After you save a keyword, its match type is fixed. Pause it and add it again. The new row starts with empty history.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can I switch an Apple Search Ads keyword from Broad to Exact?",
        answer:
          "Not on the same row. Apple says match type cannot be changed after a keyword is saved. Pause it and add it again with the other match type.",
      },
      {
        question: "What match type do new Apple Search Ads keywords use?",
        answer:
          "Broad match. Exact match is the default for negative keywords.",
      },
      {
        question: "Does Exact match only show for the exact words I typed?",
        answer:
          "No. Exact match can include misspellings, plurals, rearranged words, translations, and other close variants. It is tighter than Broad match.",
      },
      {
        question: "Does an Exact negative block close variants?",
        answer:
          "No. An Exact negative blocks that specific phrase. It does not block a different word order or other close variants.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Match Types" },
      { name: "Keywords" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "change apple search ads match type",
      "asa exact to broad",
      "apple ads keyword match type locked",
      "exact match close variants apple ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-open-button",
    title: "Open-Button Taps in Apple Search Ads",
    description:
      "People who already have your app see Open, not Get. On Advanced, that tap is still billed, and it is not a new download.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Why do people see Open on my Apple Search Ads ad?",
        answer:
          "The app is already on that device. If they had it before but it is not on this device, they see a redownload icon instead.",
      },
      {
        question: "Do I pay for an Open tap in Apple Search Ads?",
        answer:
          "On Apple Ads Advanced, yes. Advanced bills a tap. An Open tap is not a new download.",
      },
      {
        question: "Does a low install rate mean my product page failed?",
        answer:
          "Not always. Open taps increase taps without increasing installs, which pulls conversion rate down. Check brand terms and revenue before you blame the page.",
      },
      {
        question: "How do I stop buying taps from people who already have the app?",
        answer:
          "Use the New users customer type when the goal is first-time downloads. All users includes current customers. New users is leaky, so a few returning people can still appear.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Open Button" },
      { name: "Customer Types" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads open button",
      "asa taps without installs",
      "apple ads existing users",
      "why apple ads conversion rate dropped",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-install-is-a-download",
    title: "Apple Search Ads Counts the Download",
    description:
      "An Apple Ads install is an App Store download, not an app open. RevenueCat can only see someone who launches the app.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What does Apple Search Ads count as an install?",
        answer:
          "A new download or redownload recorded by the App Store. A tap-through install counts for 30 days after the tap. A view-through install counts for one day after the view.",
      },
      {
        question: "Why do Apple Search Ads installs exceed RevenueCat users?",
        answer:
          "Apple counts the download. A subscription platform counts people who open the app and send events. Someone who never launches is an Apple install with no trial and no revenue.",
      },
      {
        question: "Should the two dashboards match exactly?",
        answer:
          "No. Redownloads, view-throughs, and different attribution windows keep the counts apart. Decide from opens and revenue.",
      },
      {
        question: "When should I worry about the gap?",
        answer:
          "When a keyword keeps producing Apple installs and still has no opens after a full trial window. That is a page or first-run problem, not a bid to raise.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Attribution" },
      { name: "Installs" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads install vs open",
      "asa installs higher than revenuecat",
      "apple ads download attribution",
      "apple search ads first open",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-no-ad-copy",
    title: "Your Apple Search Ads Creative Is the Product Page",
    description:
      "Search results ads have no headline field. Apple builds the ad from your App Store name, icon, subtitle, and screenshots.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can I write a headline for an Apple Search Ads search result?",
        answer:
          "No. The default ad uses your App Store product page. A custom product page is how you change screenshots and promotional text for one keyword theme.",
      },
      {
        question: "How fast does a product page edit show in the ad?",
        answer:
          "Up to two hours on the App Store ad, and up to 24 hours in the ad preview inside your Apple Ads account.",
      },
      {
        question: "Do Apple Search Ads deep links work on every iPhone?",
        answer:
          "Search results ad variations can deep link on iOS and iPadOS 18 and later. A deep link does not replace a clear first screenshot.",
      },
      {
        question: "Which placement should I use if I only have a product page?",
        answer:
          "Search results. Today tab ads need an approved custom product page. Search tab and product-page ads also use your existing assets, and they are not where you learn which query paid.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Product Page" },
      { name: "Ad Creative" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads ad copy",
      "asa product page creative",
      "apple ads no headline",
      "custom product page search results ad",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-redownloads",
    title: "Redownloads Are Installs in Apple Search Ads",
    description:
      "Tap-through installs include people who already had your app. Read New Downloads and Redownloads before you scale a cheap CPI.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Do Apple Search Ads installs include redownloads?",
        answer:
          "Yes. Installs (Tap-Through) are new downloads plus redownloads from people who tapped the ad, counted inside a 30-day window.",
      },
      {
        question: "What is a redownload in Apple Search Ads?",
        answer:
          "Someone who downloaded your app, deleted it, and downloaded it again on the same device or a different one after an ad tap or view.",
      },
      {
        question: "Should I optimize for redownloads?",
        answer:
          "Only if those people pay again. A cheap CPI full of former users is not new acquisition. Check the New Downloads column and your revenue.",
      },
      {
        question: "How long is the redownload window?",
        answer:
          "A tap-through redownload is counted within 30 days of the tap. A view-through redownload is counted within one day of the view.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Redownloads" },
      { name: "New Downloads" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads redownloads",
      "asa new downloads vs redownloads",
      "apple ads install includes redownload",
      "cheap cpi returning users",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-reporting-delay",
    title: "Why Today’s Apple Search Ads Numbers Are Incomplete",
    description:
      "The dashboard hides today by default, and a new campaign can take 24 to 48 hours before performance data shows up.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Why can’t I see today’s Apple Search Ads spend?",
        answer:
          "The Campaigns dashboard defaults to the last seven days and excludes the current day. Choose Today if you want the current day.",
      },
      {
        question: "How long does a new Apple Search Ads campaign take to report?",
        answer:
          "Apple says performance data may take 24 to 48 hours to gather after you activate a campaign, and recommends several days before major changes.",
      },
      {
        question: "Which time zone do Apple Search Ads reports use?",
        answer:
          "The time zone on the Apple Ads account. You can switch the footer menu to UTC to line reports up with billing. Search terms, age, gender, and location reports are not available in UTC.",
      },
      {
        question: "Can I see daily data for a long Apple Search Ads range?",
        answer:
          "On the Charts dashboard, a range longer than 30 days can only be viewed by week.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Reporting" },
      { name: "Campaign Measurement" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads reporting delay",
      "asa data not updating",
      "apple ads dashboard excludes today",
      "how long for apple ads data",
    ],
    hasBody: true,
  },
  {
    slug: "pause-dont-remove-apple-search-ads",
    title: "Pause an Apple Search Ads Campaign Before You Remove It",
    description:
      "Pause is reversible. Remove is permanent. Apple keeps the history and will not let you restore or edit a removed campaign.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can I restore a removed Apple Search Ads campaign?",
        answer:
          "No. Removing a campaign is permanent. You can still view and download its history. You cannot restore it, modify it, or start those ads again.",
      },
      {
        question: "Does pausing stop Apple Search Ads immediately?",
        answer:
          "Not always. Apple says a paused campaign may still show some ads for a few hours.",
      },
      {
        question: "Can I remove the automatic Maximize Conversions ad group?",
        answer:
          "No. Apple does not let you remove the ad group it creates for a Maximize Conversions search results campaign.",
      },
      {
        question: "Should I create campaigns as paused?",
        answer:
          "Yes, if you are not ready to spend. A campaign left running will start automatically when a valid payment method is added to the account.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Campaign Status" },
      { name: "Pause" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "pause vs remove apple search ads",
      "delete apple ads campaign",
      "restore removed asa campaign",
      "pause apple search ads campaign",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-search-popularity",
    title: "Search Popularity Is Not a Bid",
    description:
      "Apple’s search popularity score runs from 1 to 5. It says which words people type. It does not say what a tap is worth.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is search popularity in Apple Search Ads?",
        answer:
          "A relative score from 1 to 5 based on App Store searches. Five is the most popular. It is not a search-volume count.",
      },
      {
        question: "Where do I see search popularity?",
        answer:
          "In the keyword suggestion tool and on keyword and bid recommendations.",
      },
      {
        question: "Should I bid more because a keyword is a 5?",
        answer:
          "No. A 5 only means more people search it than a lower score. Relevance and revenue still decide whether you should pay for the tap.",
      },
      {
        question: "Can a low search popularity keyword be worth bidding on?",
        answer:
          "Yes. A specific Exact term with a low score can be the query that matches the product, even when a popular head term does not.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Search Popularity" },
      { name: "Keywords" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads search popularity",
      "asa keyword popularity 1 to 5",
      "apple ads keyword score",
      "search popularity vs bid",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-recommendations",
    title: "Do Not Apply Every Apple Ads Recommendation",
    description:
      "The Recommendations page estimates installs, spend, and CPA over seven days. It does not know which keywords make subscribers.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is the Apple Ads Recommendations page?",
        answer:
          "A page in the campaign dashboards that lists keyword, bid, target CPA, and daily budget recommendations. Apple updates it daily.",
      },
      {
        question: "Are Apple Ads recommendation estimates guaranteed?",
        answer:
          "No. Estimated installs, spend, and average CPA are seven-day figures based on historical data if you apply the recommendation.",
      },
      {
        question: "Why don’t I see bid recommendations?",
        answer:
          "Bid recommendations are only for Exact match in Manage Bids search results campaigns. Broad match or Search Match alone will not show them.",
      },
      {
        question: "Should I raise my budget because Apple recommended it?",
        answer:
          "Only if a keyword you want is already profitable and hitting the daily cap. A budget recommendation is not that evidence by itself.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Recommendations" },
      { name: "Keyword Bids" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple ads recommendations",
      "apple search ads keyword recommendations",
      "asa bid recommendations",
      "should I apply apple ads recommendations",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-pre-order",
    title: "Apple Search Ads for a Pre-Order",
    description:
      "A pre-order has taps, not subscribers. Use manual bids, a short Exact list, and wait until launch before you judge ROAS.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Can I use Maximize Conversions for a pre-order app?",
        answer:
          "No. Apple designs Maximize Conversions for post-launch campaigns. If the app is in pre-order, Apple recommends the manual bid strategy.",
      },
      {
        question: "What should I measure on a pre-order campaign?",
        answer:
          "Taps and pre-orders. Trials, renewals, and ROAS are not available until the app is for sale.",
      },
      {
        question: "Should I turn Search Match on before launch?",
        answer:
          "Not on a small account. Search Match will find queries you cannot tie to revenue yet. Use Exact brand and a few obvious category terms.",
      },
      {
        question: "Should I scale keywords that collected pre-orders?",
        answer:
          "Not on launch day. Pre-orders are not a keyword ranking. Give those Exact terms a fresh window of installs, trials, and revenue after the app ships.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Pre-Order" },
      { name: "Manage Bids" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads pre-order",
      "asa before app launch",
      "maximize conversions pre-order",
      "apple ads pre order campaign",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-suggested-bid",
    title: "When to Ignore Apple’s Suggested Bid",
    description:
      "Apple’s suggested max CPT is a reference based on similar apps. It is not the price your subscribers can support.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is Apple’s suggested max CPT bid?",
        answer:
          "It is a reference Apple shows when you create a Manage Bids campaign or ad group. It is based on what Apple knows about your app and what advertisers with similar apps are willing to pay.",
      },
      {
        question: "Should I start every keyword at the suggested bid?",
        answer:
          "No. The suggestion raises the chance your ad is shown. It does not know your trial length or subscription price. Bid enough to learn on brand and proven Exact terms, and leave unproven head terms lower.",
      },
      {
        question: "Does bidding under the suggestion mean the keyword is bad?",
        answer:
          "No. A bid far under the suggestion can produce zero impressions. That is a delivery problem. It is not a ROAS result.",
      },
      {
        question: "When should I move toward the suggested bid?",
        answer:
          "After the keyword has impressions, taps, and revenue, and it still looks bid-limited. Your own history beats the suggestion.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Suggested Bid" },
      { name: "Max CPT" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads suggested bid",
      "asa recommended max cpt",
      "should I use apple ads bid suggestion",
      "apple ads bid recommendations",
    ],
    hasBody: true,
  },
  {
    slug: "subscription-price-change-apple-search-ads",
    title: "Changing Your Subscription Price While Apple Search Ads Run",
    description:
      "A price change does not move CPT. Hold your bids until one trial cycle on the new price has had time to convert.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Does Apple Search Ads change my bids when I change my price?",
        answer:
          "No. The auction still sells taps. A higher or lower subscription price does not change your max CPT by itself.",
      },
      {
        question: "Should I retune bids the day I change the subscription price?",
        answer:
          "No. Leave keywords, bids, budget, and the paywall layout alone until one trial cycle on the new price can convert.",
      },
      {
        question: "Will CPI show the price change?",
        answer:
          "Not reliably. Install rate is about the product page and the query. ROAS is the column that should move, and only after new subscribers pay.",
      },
      {
        question: "Which keywords feel a price increase first?",
        answer:
          "Cold category traffic usually feels it before people who searched your brand name. Compare those groups separately.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Subscription Pricing" },
      { name: "ROAS" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "subscription price change apple search ads",
      "asa roas after price increase",
      "change app price while ads run",
      "apple search ads pricing test",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-ad-variations",
    title: "Ad Variations in Apple Search Ads",
    description:
      "A custom product page can match one keyword theme. Use it after that theme already pays, and make sure the assets match the campaign.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is an ad variation in Apple Search Ads?",
        answer:
          "It is a search results ad built from a custom product page, so screenshots and promotional text can match a keyword theme instead of the default product page.",
      },
      {
        question: "Why is my ad variation not running?",
        answer:
          "Apple will not run it if the custom product page assets are the wrong language or device for that ad group’s country, region, or targeted device. The status can show as incompatible or on hold.",
      },
      {
        question: "Should I build a custom page for every keyword?",
        answer:
          "No. Build one variation for a theme that already produces trials or revenue. Leave unproven terms on the default page.",
      },
      {
        question: "Do Today tab ads use the same variations?",
        answer:
          "Today tab ads use a custom product page, and the icon, name, subtitle, and page assets have to be approved before the ad can run. Start with search results.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Ad Variations" },
      { name: "Custom Product Pages" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads ad variations",
      "custom product page apple ads",
      "asa ad variation not running",
      "apple ads custom ad",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-suddenly-stopped-spending",
    title: "Why Your Apple Search Ads Campaign Suddenly Stopped Spending",
    description:
      "A campaign that spent yesterday and is quiet today has a closed door: an end date, a daily cap, a bid still updating, or an ad Apple will not run.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Why did my Apple Search Ads campaign stop spending overnight?",
        answer:
          "Check an end date on the campaign or on every ad group, a daily budget that was already hit, a max CPT change that has not landed yet, an ad variation Apple cannot run, or audience settings you just narrowed.",
      },
      {
        question: "Do ad group end dates stop the whole campaign?",
        answer:
          "Yes, if every ad group in the campaign has an end date. Apple stops spend and stops showing ads once all of those end dates have been reached.",
      },
      {
        question: "Should I raise the budget when spend drops to zero?",
        answer:
          "Only if the daily cap is what stopped a campaign that was already profitable. A higher budget does not fix an ended schedule, a bid that no longer clears, or a page Apple will not run.",
      },
      {
        question: "How long does a bid change take?",
        answer:
          "Apple says a max CPT update at the ad group or keyword level may not take effect right away. Do not treat the first quiet hours as a dead keyword.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Campaign Delivery" },
      { name: "Ad Scheduling" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads stopped spending",
      "asa campaign stopped overnight",
      "apple ads no spend today",
      "ad group end date stops campaign",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-campaign-not-spending",
    title: "Why Your Apple Search Ads Campaign Is Not Spending",
    description:
      "A campaign at zero spend has not been tested. Here is the order to check bids, caps, audience, and keywords before you add budget.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Why is my Apple Search Ads campaign not spending?",
        answer:
          "Usually the ad is not entering auctions. Check that the campaign is serving, the max CPT can win, a CPA cap is not below the tap price, audience settings are not tiny, and the keywords match real searches.",
      },
      {
        question: "Should I raise my daily budget if spend is zero?",
        answer:
          "No. A higher budget does not enter auctions you are losing or excluded from. Fix delivery first. Raise budget only after a keyword you want is spending and hitting the cap.",
      },
      {
        question: "Does zero spend mean the keyword is bad?",
        answer:
          "No. Zero spend means the keyword was not tested. Do not pause it for poor ROAS. Fix delivery, get impressions, then judge taps and revenue.",
      },
      {
        question: "Can a CPA cap stop an Apple Search Ads campaign from spending?",
        answer:
          "Yes. Apple warns that a CPA cap set too low, or below your max CPT, can cut impressions and installs.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Campaign Delivery" },
      { name: "Max CPT" },
      { name: "CPA Cap" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads not spending",
      "asa campaign zero spend",
      "why apple ads no impressions",
      "apple search ads not delivering",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-view-through-installs",
    title: "View-Through Installs in Apple Search Ads",
    description:
      "A view-through install is someone who saw the ad and downloaded without tapping. It is not a reason to scale a keyword nobody chose.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is a view-through install in Apple Search Ads?",
        answer:
          "It is a new download or redownload from someone who saw your ad, did not tap it, and installed within one day.",
      },
      {
        question: "What is a tap-through install in Apple Search Ads?",
        answer:
          "It is a new download or redownload from someone who tapped your ad and installed within 30 days.",
      },
      {
        question: "Should I optimize Apple Search Ads for view-through installs?",
        answer:
          "No. Judge keywords on taps, tap-through installs, and revenue. View-throughs can flatter a keyword that nobody chose.",
      },
      {
        question: "Do view-through installs last a week?",
        answer:
          "No. Apple counts view-through installs in a one-day window. Tap-through installs use a 30-day window.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "View-Through Installs" },
      { name: "Tap-Through Installs" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads view through installs",
      "asa tap through vs view through",
      "view-through attribution apple ads",
      "should I count view through installs",
    ],
    hasBody: true,
  },
  {
    slug: "weekly-apple-search-ads-review",
    title: "A Weekly Apple Search Ads Review for Indie Apps",
    description:
      "One hour a week is enough. Harvest search terms, protect brand, and change one lever you can still explain next week.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "How often should I check Apple Search Ads?",
        answer:
          "Once a week is enough for a small account. Daily bid edits make it harder to see what worked.",
      },
      {
        question: "What should a weekly ASA review include?",
        answer:
          "Confirm brand Exact is serving, read search terms, negative junk, promote clear winners to Exact, and make one budget or bid decision on a keyword with real spend.",
      },
      {
        question: "Should I change bids every day in Apple Search Ads?",
        answer:
          "No. Change one lever at a time, and leave a keyword inside its trial window alone unless the search term is obviously wrong.",
      },
      {
        question: "What should I ignore in a weekly ASA check?",
        answer:
          "Impression share on unproven head terms, and any plan to add a country or placement before Exact keywords are worth keeping.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Campaign Optimization" },
      { name: "Search Terms" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "weekly apple search ads review",
      "asa optimization routine",
      "how often to check apple search ads",
      "indie apple ads management",
    ],
    hasBody: true,
  },
  {
    slug: "changing-app-store-metadata-while-apple-search-ads-run",
    title: "Changing Your App Store Page While Apple Search Ads Are Running",
    description:
      "The product page is the ad. A name, subtitle, or screenshot change needs a day before you judge the keywords.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "How fast do App Store metadata changes show in Apple Search Ads?",
        answer:
          "Apple says an edit can take up to two hours to appear on the ad in the App Store, and up to 24 hours to appear in the ad preview inside the ads account.",
      },
      {
        question: "Should I change bids when I change my App Store subtitle?",
        answer:
          "No. Hold keywords, bids, and budget still so you can tell a page change from an auction change.",
      },
      {
        question: "Does the App Store keyword field change my Apple Ads keywords?",
        answer:
          "No. It is a separate App Store search field. Apple does use title, description, and keywords when judging relevance, so edit it on its own day.",
      },
      {
        question: "What should I measure after a product page change?",
        answer:
          "Tap-through rate and install rate on the Exact keywords you already buy, then revenue after the usual trial lag.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "App Store Metadata" },
      { name: "Product Page" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "change app store page apple search ads",
      "asa metadata update delay",
      "subtitle change apple ads",
      "product page and apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-iphone-vs-ipad",
    title: "iPhone vs iPad in Apple Search Ads",
    description:
      "Start with both devices. Split iPhone and iPad only when conversion or revenue is actually different.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should I separate iPhone and iPad in Apple Search Ads?",
        answer:
          "Not at the start. Apple defaults to every device your app supports. Split after one device converts or monetizes differently.",
      },
      {
        question: "Does an iPhone ad group also show on iPod touch?",
        answer:
          "Yes. Apple says an ad set to iPhone may also show on iPod touch.",
      },
      {
        question: "Is device targeting the same as age and gender targeting?",
        answer:
          "No. Age and gender only reach people with Personalized Ads on. Device type is a separate control for when iPhone and iPad economics differ.",
      },
      {
        question: "When should I give iPad its own bid?",
        answer:
          "After a fair sample shows a different tap-through rate, install rate, or subscriber revenue. Change the device and the bid, not the keywords and the paywall in the same week.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "iPhone" },
      { name: "iPad" },
      { name: "Device Targeting" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads iphone vs ipad",
      "asa device targeting",
      "split ipad campaigns apple ads",
      "ipod touch apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-cpa-cap",
    title: "Should You Set a CPA Cap in Apple Search Ads?",
    description:
      "A CPA cap set below your max CPT can quietly stop delivery. Here is when to leave it off, and when a cap is a real control.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is a CPA cap in Apple Search Ads?",
        answer:
          "It is an optional ceiling on what you will pay per acquisition in a Manage Bids search results ad group. It is separate from max CPT, and separate from the target CPA used by Maximize Conversions.",
      },
      {
        question: "Should beginners set a CPA cap?",
        answer:
          "Usually not. Learn with a max CPT and a daily budget first. A cap set too low, or below your max CPT, can cut impressions before a keyword gets a fair sample.",
      },
      {
        question: "Can a CPA cap be lower than max CPT?",
        answer:
          "Apple warns that a cap below your max CPT, or a cap set too low, can cause you to miss impressions and installs. If you use one, keep it above the tap price.",
      },
      {
        question: "How should I remove a CPA cap?",
        answer:
          "Apple suggests lowering the bid, waiting a day for that bid to take effect, and then removing the cap. Removing a cap that sat below max CPT can increase the bid you experience.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "CPA Cap" },
      { name: "Max CPT" },
      { name: "Bid Management" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads cpa cap",
      "asa cpa goal vs max cpt",
      "should I set a cpa cap apple ads",
      "cpa cap limiting impressions",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-ttr-vs-conversion-rate",
    title: "Impressions but No Taps, or Taps but No Installs",
    description:
      "Tap-through rate and conversion rate break in different places. Here is which one to fix before you raise a bid.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is tap-through rate in Apple Search Ads?",
        answer:
          "TTR is taps divided by impressions. It tells you whether people who saw the ad chose it.",
      },
      {
        question: "What is conversion rate in Apple Search Ads?",
        answer:
          "Tap-through conversion rate is installs from taps divided by taps. Apple counts those installs, including redownloads, in a 30-day window after the tap.",
      },
      {
        question: "Should I raise my bid if nobody taps?",
        answer:
          "Not if the ad is already getting impressions. Low TTR means the query or the ad’s first impression is wrong. Raising CPT buys more views of an ad people scroll past.",
      },
      {
        question: "What if people tap but do not install?",
        answer:
          "The product page is the leak. Fix screenshots, ratings, and the promise in the subtitle before you buy more taps. A higher bid does not repair a page that does not convert.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Tap-Through Rate" },
      { name: "Conversion Rate" },
      { name: "App Store Product Page" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads tap through rate",
      "asa conversion rate vs ttr",
      "impressions but no taps apple ads",
      "taps but no installs apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-age-and-gender-targeting",
    title: "Age and Gender Targeting in Apple Search Ads",
    description:
      "Demographic targeting only reaches people with Personalized Ads on. Apple says that is a minority of search volume. Here is when to leave it open.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should I target age or gender in Apple Search Ads?",
        answer:
          "Usually not at the start. Those settings only reach people with Personalized Ads turned on. Apple reports that 78 percent of App Store search volume on iOS 17 and later came from devices with Personalized Ads off.",
      },
      {
        question: "Does age targeting reduce impressions?",
        answer:
          "Yes. Narrowing demographics excludes people in that age or gender who turned Personalized Ads off, so a keyword can look dead when the audience filter is the cause.",
      },
      {
        question:
          "Is device targeting the same as age and gender targeting?",
        answer:
          "No. iPhone versus iPad is a device control. Age and gender are demographic filters tied to Personalized Ads. Leave demographics open and split devices only when your own economics differ.",
      },
      {
        question: "How should I reach a specific audience without demographics?",
        answer:
          "Use the search term and the product page. A custom product page can match the query without throwing away most search volume.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Audience Targeting" },
      { name: "Personalized Ads" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads age targeting",
      "apple ads gender targeting",
      "personalized ads apple search ads",
      "asa demographic targeting impressions",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-dayparting",
    title: "Should You Daypart Apple Search Ads?",
    description:
      "Apple Ads can limit an ad group to hours and days. The schedule uses your account time zone. Most small accounts should leave it off.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Does Apple Search Ads support dayparting?",
        answer:
          "Yes. Each ad group can have a start date, an optional end date, and a grid of days and hours. The default is to start today and run without an end date or an hour limit.",
      },
      {
        question: "Which time zone does Apple Ads dayparting use?",
        answer:
          "The time zone on the Apple Ads account. That same zone drives reporting. It is not the App Store user’s local time.",
      },
      {
        question: "Should beginners daypart Apple Search Ads?",
        answer:
          "No. Restricting hours shrinks an already small sample. Use a schedule for a real event, closed operations, or a pattern you have already measured.",
      },
      {
        question: "Do campaign dates override ad group dates?",
        answer:
          "Yes. If an ad group would start before the campaign or end after it, the campaign dates win. A campaign also stops spending once every ad group in it has passed its end date.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Ad Scheduling" },
      { name: "Dayparting" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads dayparting",
      "apple ads ad scheduling",
      "asa daypart time zone",
      "should I schedule apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "same-keyword-two-apple-search-ads-campaigns",
    title: "The Same Keyword in Two Apple Search Ads Campaigns",
    description:
      "Bidding the same term in brand and discovery splits one query across two histories. Here is how to give each keyword a single home.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "What happens if I bid on the same keyword in two Apple Search Ads campaigns?",
        answer:
          "Your app still has one ad in that auction. Spend and results for the query split across two rows, and discovery can keep buying a term you already moved to Exact unless you negative it.",
      },
      {
        question: "Should discovery include keywords I already bid on exactly?",
        answer:
          "No. Apple’s structure guidance is to add those exact keywords as exact negatives in discovery, so discovery can find related searches without rebidding the terms you already own.",
      },
      {
        question: "When is it fine to use a keyword twice?",
        answer:
          "When the split is the point: a different country, or a new-users ad group versus a returning-users ad group. Same storefront, same audience, and same match type should have one copy.",
      },
      {
        question: "How do I stop Search Match from recapturing a keyword?",
        answer:
          "Pause the extra copy and add the keyword as an exact negative in discovery and in any Broad ad group. Deleting the duplicate without the negative lets Search Match buy it again.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Keyword Structure" },
      { name: "Negative Keywords" },
      { name: "Discovery Campaigns" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "duplicate keywords apple search ads",
      "same keyword two campaigns asa",
      "apple ads keyword cannibalization",
      "exact negative discovery campaign",
    ],
    hasBody: true,
  },
  {
    slug: "manage-bids-vs-maximize-conversions",
    title: "Manage Bids vs Maximize Conversions in Apple Search Ads",
    description:
      "Manage Bids is how you learn which searches pay. Maximize Conversions automates toward a target CPA. Here is which one a small account should open with.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "What is the difference between Manage Bids and Maximize Conversions?",
        answer:
          "Manage Bids lets you choose keywords and a max cost per tap. Maximize Conversions uses an auto-bidder and Search Match to pursue installs around a target CPA. Both charge per tap and apply to search results campaigns.",
      },
      {
        question:
          "Should beginners use Maximize Conversions in Apple Search Ads?",
        answer:
          "Usually not first. Start with Manage Bids so brand and category keywords stay readable. Use Maximize Conversions later, as a capped expansion, once you have a CPA based on real revenue.",
      },
      {
        question: "Does Maximize Conversions charge per install?",
        answer:
          "No. You still pay when someone taps the ad. The target CPA is the average acquisition cost the strategy aims for on a weekly basis, and a single day can land above or below it.",
      },
      {
        question: "Can I use Maximize Conversions for a pre-order app?",
        answer:
          "Apple recommends manual bidding for pre-order campaigns. Maximize Conversions is designed for apps that have already launched.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Manage Bids" },
      { name: "Maximize Conversions" },
      { name: "Target CPA" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "manage bids vs maximize conversions",
      "apple search ads maximize conversions",
      "apple ads target cpa",
      "asa auto bidder vs manual bids",
    ],
    hasBody: true,
  },
  {
    slug: "raise-budget-vs-raise-bids-apple-search-ads",
    title: "Raise the Budget or Raise the Bid in Apple Search Ads?",
    description:
      "A bigger daily budget and a higher max CPT fix different stalls. Here is how to tell which lever is actually binding.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Should I raise my Apple Search Ads budget or my bids?",
        answer:
          "Raise the bid when budget is left over and a keyword you already want is losing auctions. Raise the budget when a proven keyword hits the daily cap. Do not raise either for unproven or messy traffic.",
      },
      {
        question: "What does bid-limited mean in Apple Search Ads?",
        answer:
          "The campaign is not spending its daily budget because the max CPT is too low to win auctions for that keyword. A higher budget will not create more impressions.",
      },
      {
        question: "What does budget-limited mean in Apple Search Ads?",
        answer:
          "Spend hits the daily cap and delivery stops while demand remains. Raising the bid makes the taps you already win more expensive. Raising the budget adds volume if the traffic already pays.",
      },
      {
        question:
          "Should I raise budget and bids at the same time?",
        answer:
          "No. Change one number so you can tell which constraint moved. If junk search terms or a shared campaign budget are the real problem, fix those before scaling.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Daily Budget" },
      { name: "Max CPT" },
      { name: "Bid Management" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "raise budget or bids apple search ads",
      "asa budget limited vs bid limited",
      "apple search ads daily budget vs cpt",
      "when to raise max cpt",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-placements-search-results-first",
    title:
      "Search Results vs Today Tab, Search Tab, and Product Page Ads",
    description:
      "Apple Ads has four placements. Only search results has a query you can learn from. Here is why small budgets should start there.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Which Apple Search Ads placement should I start with?",
        answer:
          "Search results. It is the only placement with keywords, so you can read, negative, and promote queries. Today tab, Search tab, and product-page ads are browse placements.",
      },
      {
        question: "Do Today tab ads use keywords?",
        answer:
          "No. Today tab, Search tab, and product-page placements do not use keywords. Keywords, Manage Bids, and Maximize Conversions apply to search results.",
      },
      {
        question: "When should I test the Search tab?",
        answer:
          "After search results already has Exact themes worth keeping. Give Search tab its own campaign and daily cap, then judge trials and revenue rather than adding it on day one.",
      },
      {
        question: "Are product page ads available everywhere?",
        answer:
          "Product page ads, shown in You Might Also Like, are not available on the App Store in mainland China. The other three placements have broader availability.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Search Results" },
      { name: "Today Tab" },
      { name: "Search Tab" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads placements",
      "search results vs today tab asa",
      "apple ads search tab",
      "product page ads apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "asa-customer-types-new-vs-returning",
    title: "New Users vs Returning Users in Apple Search Ads",
    description:
      "The default audience mixes first installs with redownloads. Here is when to split new users from returning users, and where the filter leaks.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "What is the default customer type in Apple Search Ads?",
        answer:
          "All users. That includes prospective, former, and current customers, so a campaign can buy first downloads and redownloads in the same row.",
      },
      {
        question:
          "Should I target only new users in Apple Search Ads?",
        answer:
          "For category acquisition, yes once you have a readable keyword list. Brand defense can include returning users. Judge each group on its own revenue, not on a cheaper blended CPI.",
      },
      {
        question:
          "Does the new users setting block every redownload?",
        answer:
          "No. Personalized Ads being off, customers under 18, a delay of up to seven days the first time you enable it, and very recent downloads can still produce some redownloads.",
      },
      {
        question: "What are returning users in Apple Ads?",
        answer:
          "People who downloaded the app before. They may have deleted it, have it on another device, or still have it installed. Installed users see Open. Others see a redownload.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Customer Types" },
      { name: "New Users" },
      { name: "Returning Users" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads new users",
      "asa returning users",
      "apple ads customer types",
      "new downloads vs redownloads asa",
    ],
    hasBody: true,
  },
  {
    slug: "apple-ads-basic-vs-advanced",
    title: "Apple Ads Basic vs Advanced: Which Should Indie Apps Use?",
    description:
      "Basic buys installs with no keywords. Advanced buys taps and shows which searches you paid for. Here is how a small app should choose.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is the difference between Apple Ads Basic and Advanced?",
        answer:
          "Basic runs in search results only, charges a cost per install you cap, and does not use keywords. Advanced can run on more placements, charges per tap, and lets you manage keywords, bids, and detailed reports.",
      },
      {
        question: "Should indie apps use Apple Ads Basic or Advanced?",
        answer:
          "Use Advanced if you need to learn which searches produce subscribers. Basic fits a short hands-off test where a CPI cap is the only constraint and keyword economics do not matter.",
      },
      {
        question: "Can I run Apple Ads Basic and Advanced on the same app?",
        answer:
          "Apple allows it, but only one ad for the same app is eligible in a given auction, and Advanced optimizations are not applied to Basic. Pick one.",
      },
      {
        question: "Does Apple Ads Basic include keyword reporting?",
        answer:
          "No. Basic has a quick-view dashboard and the AdServices attribution API. It does not provide keyword rows or the Apple Ads Platform API.",
      },
    ],
    about: [
      { name: "Apple Ads" },
      { name: "Apple Ads Basic" },
      { name: "Apple Ads Advanced" },
      { name: "Apple Search Ads" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple ads basic vs advanced",
      "apple search ads basic or advanced",
      "apple ads basic for indie apps",
      "apple ads advanced keywords",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-custom-product-pages-when",
    title: "Custom Product Pages for Apple Search Ads: When They’re Worth It",
    description:
      "Custom Product Pages can improve ASA relevance, but only after Exact structure and revenue tracking work. Here is when to bother.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should beginners use Custom Product Pages with Apple Search Ads?",
        answer:
          "Usually not first. Get Exact brand/category structure, Search Match control, and revenue tracking working before building CPP variants.",
      },
      {
        question: "When are Custom Product Pages worth it for ASA?",
        answer:
          "When you have distinct winning Exact intents, the default page is a compromise across those intents, and you can measure install and revenue impact by keyword.",
      },
      {
        question: "How should I test a Custom Product Page in Apple Search Ads?",
        answer:
          "Attach one CPP to one high-intent Exact theme, keep bids and budgets steady, compare against the default page, and judge trials/revenue after the normal conversion lag.",
      },
      {
        question: "Can Custom Product Pages fix a weak App Store listing?",
        answer:
          "No. If the default listing fails organic users, more page variants usually multiply work without fixing the core conversion problem.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Custom Product Pages" },
      { name: "App Store Conversion" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "custom product pages apple search ads",
      "when to use cpp asa",
      "asa custom product pages beginners",
      "app store cpp keyword matching",
    ],
    hasBody: true,
  },
  {
    slug: "asa-subscription-vs-one-time-purchase",
    title:
      "Apple Search Ads for Subscription Apps vs One-Time Purchase Apps",
    description:
      "ASA mechanics are the same, but payback clocks differ. Here is what changes between subscriptions and one-time purchase apps.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Does Apple Search Ads work differently for subscription apps?",
        answer:
          "The auction is the same, but subscriptions delay revenue through trials, so ROAS needs a longer window and CPI is more misleading.",
      },
      {
        question:
          "Can one-time purchase apps judge ASA keywords faster?",
        answer:
          "Often yes, because purchase revenue usually lands closer to install. They still need enough sample and should optimize revenue per keyword, not installs alone.",
      },
      {
        question:
          "What ASA advice applies to both subscription and paid apps?",
        answer:
          "Exact brand defense first, long-tail over head terms while learning, Search Match control, clean campaign structure, and search-term harvest.",
      },
      {
        question: "What metric should both models optimize?",
        answer:
          "Revenue per keyword. CPT and CPI remain diagnostics for both subscription and one-time purchase apps.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Subscription Apps" },
      { name: "One-Time Purchases" },
      { name: "Return on Ad Spend" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads subscription vs paid app",
      "asa for one time purchase apps",
      "subscription app apple search ads metrics",
      "paid app asa learning window",
    ],
    hasBody: true,
  },
  {
    slug: "when-to-split-asa-by-country",
    title: "When to Split Apple Search Ads by Country",
    description:
      "Multi-country ASA too early hides bad economics in averages. Here is when one storefront is enough, and when country splits are worth it.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should beginners run Apple Search Ads in multiple countries?",
        answer:
          "Usually no. Start with one storefront until Exact brand and category keywords produce clear keep/pause decisions.",
      },
      {
        question: "When should I split ASA campaigns by country?",
        answer:
          "After you have a home-market baseline, real demand in a second market, likely different LTV or pricing, and enough budget to fund both without starvation.",
      },
      {
        question: "Why is blended multi-country ROAS misleading?",
        answer:
          "The same keyword can have different CPT, trial rates, and LTV by storefront. Blended ROAS averages winners and losers into a mediocre number.",
      },
      {
        question: "How should I expand to a second country in ASA?",
        answer:
          "Use a separate campaign, copy proven Exact themes first, recheck search terms per market, and judge each country on its own revenue timeline.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "International Growth" },
      { name: "ROAS by Country" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads by country",
      "when to split asa countries",
      "multi country apple search ads beginners",
      "asa storefront strategy",
    ],
    hasBody: true,
  },
  {
    slug: "soft-vs-hard-paywall-asa-traffic",
    title: "Soft vs Hard Paywall for Apple Search Ads Traffic",
    description:
      "Hard paywalls can work for high-intent ASA traffic and fail for cold category search. Here is how to choose and measure with keyword cohorts.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should Apple Search Ads traffic use a hard paywall?",
        answer:
          "It can, especially for brand and high-intent long-tail traffic, if organic conversion on that gate is already decent. Cold category traffic often needs proof first.",
      },
      {
        question: "When is a soft paywall better for ASA?",
        answer:
          "When category keywords need a quick aha moment, setup is required before value, or hard-paywall trial starts stay near zero despite decent CPI.",
      },
      {
        question: "How do I know if my paywall is killing ASA performance?",
        answer:
          "Compare organic vs paid trial rates, split brand vs category, and check whether users reach the paywall at all before judging keyword quality alone.",
      },
      {
        question: "Should I change paywall and ASA keywords at the same time?",
        answer:
          "No. Hold the keyword mix and budget steady while testing the gate, then compare trial and revenue outcomes after one trial cycle.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Paywalls" },
      { name: "Subscription Conversion" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "soft vs hard paywall apple search ads",
      "asa traffic paywall",
      "hard paywall subscription asa",
      "paywall conversion apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "how-long-run-asa-keyword-before-deciding",
    title: "How Long Should You Run an Apple Search Ads Keyword Before Deciding?",
    description:
      "Pause too fast and you kill winners. Wait forever and you fund losers. Here is a practical timeline for Exact keyword decisions on indie budgets.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "How long should I run an ASA keyword before pausing?",
        answer:
          "Wait for both enough auction sample and enough conversion time. For plausible intent, that usually means through at least one trial cycle. Pause earlier only for clear intent mismatches.",
      },
      {
        question: "Can I pause an Apple Search Ads keyword after a few days?",
        answer:
          "Yes for obvious waste like wrong-platform or junk search terms. No for uncertain economics on a plausible keyword with tiny sample or unfinished trial lag.",
      },
      {
        question: "What is enough sample for indie ASA accounts?",
        answer:
          "Relative to your daily budget: meaningful spend with zero trials after about two weeks is often enough to pause, while a handful of taps is not enough to crown or kill.",
      },
      {
        question: "Should Broad match keywords use the same wait window?",
        answer:
          "Judge Broad through search-term harvest, not one averaged keyword row. Promote winners to Exact and negative waste on a weekly loop.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Keyword Testing" },
      { name: "Conversion Lag" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "how long run apple search ads keyword",
      "when to pause asa keyword",
      "asa keyword testing timeline",
      "apple search ads learning window",
    ],
    hasBody: true,
  },
  {
    slug: "pause-vs-lower-bids-apple-search-ads",
    title: "When to Pause vs Lower Bids in Apple Search Ads",
    description:
      "Pause bad intent. Lower bids on expensive-but-plausible keywords. Wait when the sample is incomplete. Here is how to choose without weekly panic edits.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should I pause or lower bids in Apple Search Ads?",
        answer:
          "Pause when intent is clearly wrong or a keyword repeatedly spends without trials or revenue. Lower max CPT when the intent still looks right but the price looks too high. Wait when the sample or trial window is incomplete.",
      },
      {
        question: "When should I pause an Apple Search Ads keyword?",
        answer:
          "Pause after meaningful spend shows installs with no trial path, clear search-term mismatches, failed competitor conquest, or head terms you added too early.",
      },
      {
        question: "When should I lower max CPT instead of pausing?",
        answer:
          "Lower bids when trials or early revenue exist but CPT climbed, or when you want less volume without deleting the keyword’s learning history.",
      },
      {
        question: "Should I change Apple Search Ads bids every day?",
        answer:
          "No. Review weekly, change one lever at a time, and avoid pause/unpause/bid-cut cycles before a clean sample finishes.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Bid Management" },
      { name: "Keyword Optimization" },
      { name: "Campaign Operations" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "pause apple search ads keyword",
      "lower bids apple search ads",
      "when to pause asa keywords",
      "max cpt vs pause",
      "apple search ads bid management",
      "asa keyword optimization beginners",
    ],
    hasBody: true,
  },
  {
    slug: "ad-groups-vs-campaigns-apple-search-ads",
    title: "Ad Groups vs Campaigns in Apple Search Ads",
    description:
      "Campaigns hold budgets and kill switches. Ad groups hold match types and keyword themes. Here is a clean beginner structure that keeps learning readable.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "What is the difference between campaigns and ad groups in Apple Search Ads?",
        answer:
          "Campaigns are outer containers for budget, storefront, and major strategy buckets. Ad groups sit inside campaigns and hold match type, keyword theme, and default max CPT settings.",
      },
      {
        question: "How should beginners structure Apple Search Ads campaigns?",
        answer:
          "Start with separate campaigns for brand Exact and category Exact in one storefront. Add discovery or competitor tests later in their own capped campaigns.",
      },
      {
        question:
          "Should brand and category keywords share one Apple Search Ads campaign?",
        answer:
          "Usually no. Brand defense and category learning need separate budgets and clearer reporting, so keep them in different campaigns.",
      },
      {
        question: "Can I put Exact and Broad match in the same ad group?",
        answer:
          "Avoid it while learning. One match type per ad group keeps bids and search-term harvest readable.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Campaign Structure" },
      { name: "Ad Groups" },
      { name: "Keyword Strategy" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads campaign structure",
      "ad groups vs campaigns asa",
      "asa beginner campaign setup",
      "brand category separate campaigns",
      "apple search ads ad group match type",
    ],
    hasBody: true,
  },
  {
    slug: "max-cpt-bidding-apple-search-ads",
    title: "Max CPT Bidding for Beginners: How High Should You Go?",
    description:
      "Max CPT is a ceiling, not a goal. Here is how indie apps should set Apple Search Ads bids for brand and long-tail learning without overpaying.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is max CPT in Apple Search Ads?",
        answer:
          "Max CPT is the most you are willing to pay for a tap. Apple may charge less, but your ceiling controls how aggressive you are in the auction.",
      },
      {
        question: "How should beginners set max CPT?",
        answer:
          "Bid competitively enough to defend brand Exact, start more modestly on long-tail category Exact, keep one storefront, and adjust from delivery plus conversion—not from fear of missing head-term auctions.",
      },
      {
        question: "When should I raise max CPT?",
        answer:
          "Raise when brand is under-showing, or when a keyword already produces trials or revenue and looks bid-limited. Do not raise CPT just because impression share is low on an unproven term.",
      },
      {
        question: "When should I lower max CPT?",
        answer:
          "Lower it when intent still looks right but price looks too high, or when junk search terms are riding an expensive ceiling. Pause instead when intent is clearly wrong.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Cost Per Tap" },
      { name: "Bid Strategy" },
      { name: "Keyword Auctions" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads max cpt",
      "how to set cpt asa",
      "asa bidding for beginners",
      "raise max cpt apple search ads",
      "apple search ads bid ceiling",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-impression-share",
    title: "Apple Search Ads Impression Share: What It Actually Means",
    description:
      "Low impression share does not automatically mean raise bids. Here is when coverage matters for brand and revenue winners, and when chasing share wastes budget.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is impression share in Apple Search Ads?",
        answer:
          "Impression share is the portion of eligible impressions your ad received versus impressions available in auctions you qualified for. Low share means you are missing some eligible impressions.",
      },
      {
        question: "Should I raise bids when impression share is low?",
        answer:
          "Only after the keyword already shows trials or revenue and looks bid- or budget-limited. Do not chase share on unproven head terms or discovery junk.",
      },
      {
        question: "Does low brand impression share matter?",
        answer:
          "Yes, more than low share on generic category heads. If people search your app name and you are often absent, competitors can capture that demand.",
      },
      {
        question: "Is impression share a profit metric?",
        answer:
          "No. It is a coverage metric. Revenue per keyword still decides keep, pause, and scale.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Impression Share" },
      { name: "Auction Insights" },
      { name: "Bid Management" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads impression share",
      "asa impression share meaning",
      "low impression share raise bids",
      "brand impression share apple search ads",
      "apple search ads coverage metric",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-discovery-campaigns",
    title: "Should You Use Apple Search Ads Discovery Campaigns?",
    description:
      "Discovery can find new keywords or burn learning budget. Here is when to skip it, when to run a capped test, and how to harvest search terms properly.",
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Should beginners use Apple Search Ads discovery campaigns?",
        answer:
          "Usually not in the first learning phase. Prove Exact brand and long-tail category first, then add a capped discovery test only if you will harvest search terms weekly.",
      },
      {
        question: "What are Apple Search Ads discovery campaigns for?",
        answer:
          "They expand beyond your Exact list to surface new search terms. The point is a harvest loop: promote winners to Exact and negative waste, not unlimited install volume.",
      },
      {
        question: "How should I budget an ASA discovery test?",
        answer:
          "Give discovery its own hard daily cap, smaller than Exact learning spend, so expansion cannot starve brand and category campaigns.",
      },
      {
        question: "How do I know if discovery is working?",
        answer:
          "It works when it produces Exact keywords worth promoting after a fair window. If it only creates a messy search-terms table and flat revenue, pause it.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Discovery Campaigns" },
      { name: "Search Match" },
      { name: "Broad Match" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads discovery campaigns",
      "should i use asa discovery",
      "asa search match discovery",
      "apple search ads find new keywords",
      "discovery campaign harvest search terms",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-search-terms-report",
    title: "How to Read the Apple Search Ads Search Terms Report",
    description:
      "The keyword report shows what you meant to buy. The search terms report shows what actually spent. Here is how to promote winners, negative waste, and ignore noise.",
    image: {
      src: "/images/blog/apple-search-ads-search-terms-report/cover.png",
      alt: "Diagram showing Apple Search Ads keywords you bid on versus search terms that actually triggered the ads",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "What is the difference between keywords and search terms in Apple Search Ads?",
        answer:
          "A keyword is the term you add with a match type. A search term is the actual App Store query that matched and spent. On Broad match or Search Match, one keyword can trigger many different search terms.",
      },
      {
        question: "How often should I check the Apple Search Ads search terms report?",
        answer:
          "Weekly is enough for most indie budgets. Sort by spend for the last seven days, promote clear winners to Exact, negative clear waste, and leave tiny no-pattern rows alone.",
      },
      {
        question:
          "Should I add converting search terms as Exact keywords?",
        answer:
          "Yes. If a Broad or discovery query clearly produces trials or revenue, promote it to Exact so you can bid and measure it deliberately instead of leaving it buried in expansion.",
      },
      {
        question:
          "When should I negative a search term in Apple Search Ads?",
        answer:
          "Negative a term when the intent is clearly wrong for your app, or when it repeatedly spends without meaningful trials or revenue. Avoid blocking after only one or two taps unless the mismatch is obvious.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Search Terms Report" },
      { name: "Keyword Optimization" },
      { name: "Negative Keywords" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads search terms report",
      "how to read asa search terms",
      "apple search ads search terms vs keywords",
      "asa search query report",
      "promote search terms to exact match",
      "apple search ads weekly optimization",
      "search terms negative keywords",
      "asa broad match search terms",
      "apple search ads beginner reporting",
      "keyword level search terms analysis",
    ],
    hasBody: true,
  },
  {
    slug: "cpt-vs-cpi-apple-search-ads",
    title: "CPT vs CPI in Apple Search Ads: Which Number Should You Trust?",
    description:
      "CPT is tap cost. CPI is install cost. Neither is ROAS. Here is how to use each Apple Search Ads metric without optimizing the wrong number.",
    image: {
      src: "/images/blog/cpt-vs-cpi-apple-search-ads/cover.png",
      alt: "Diagram comparing Apple Search Ads CPT cost per tap with CPI cost per install and revenue per keyword",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is CPT in Apple Search Ads?",
        answer:
          "CPT is cost per tap. It is what you pay when someone taps your ad. Your max CPT bid is the auction ceiling; average CPT is what you actually paid across taps.",
      },
      {
        question: "What is CPI in Apple Search Ads?",
        answer:
          "CPI is cost per install: spend divided by attributed installs. It includes tap-to-install conversion, so listing quality and relevance affect CPI even when CPT stays the same.",
      },
      {
        question: "Should I optimize Apple Search Ads for CPT or CPI?",
        answer:
          "Use CPT for bid and auction context, and CPI for install efficiency. For subscription apps, scale decisions should follow revenue or ROAS by keyword, not the lowest CPT or CPI alone.",
      },
      {
        question: "Why can low CPI still be bad in Apple Search Ads?",
        answer:
          "A low CPI only means downloads were cheap. If those users never start a trial or pay, the keyword still loses money. Cheap installs into a weak funnel or bad intent are not a win.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Cost Per Tap" },
      { name: "Cost Per Install" },
      { name: "Return on Ad Spend" },
      { name: "Keyword-Level Analytics" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads cpt vs cpi",
      "cost per tap apple search ads",
      "cost per install apple search ads",
      "asa cpt meaning",
      "asa cpi meaning",
      "which metric apple search ads",
      "cpt or cpi optimize",
      "apple search ads metrics beginners",
      "revenue per keyword vs cpi",
      "apple search ads bid metrics",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-daily-budget",
    title: "Apple Search Ads Daily Budget: How Much Is Enough to Learn?",
    description:
      "Too little Apple Search Ads budget starves keywords. Too much burns cash early. Here is a practical daily range for indie apps and when to raise spend.",
    image: {
      src: "/images/blog/apple-search-ads-daily-budget/cover.png",
      alt: "Diagram showing Apple Search Ads daily budget as multi-week learning runway rather than one-day install chasing",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "How much should I spend per day on Apple Search Ads?",
        answer:
          "For many indie subscription apps testing in one storefront, about $10–15/day is a minimum viable learning budget on a tight Exact keyword list, with about $15–25/day often more comfortable. Below roughly $10/day, most keyword lists never get a fair sample.",
      },
      {
        question: "Is $5 a day enough for Apple Search Ads?",
        answer:
          "Usually not across a full beginner keyword list. At $5/day, terms starve and decisions get noisy. If that is all you can risk, shrink the test to brand Exact or a handful of long-tail terms in one storefront.",
      },
      {
        question: "How long should I run an Apple Search Ads learning budget?",
        answer:
          "Plan for four to six weeks of steady daily spend so keywords get repeated auctions and trials have time to convert. A one-day spend spike is not the same as multi-week runway.",
      },
      {
        question: "When should I raise my Apple Search Ads daily budget?",
        answer:
          "Raise budget when specific Exact keywords show trials or revenue and are limited by budget, not when blended CPI looks cheap. Fix funnel leaks and pause losers before scaling the whole account.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Daily Budget" },
      { name: "Learning Campaigns" },
      { name: "Keyword Testing" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads daily budget",
      "how much to spend on apple search ads",
      "asa learning budget",
      "apple search ads $10 a day",
      "asa budget for beginners",
      "apple search ads minimum budget",
      "when to raise asa budget",
      "apple search ads runway",
      "indie app apple search ads spend",
      "asa daily cap strategy",
    ],
    hasBody: true,
  },
  {
    slug: "competitor-keywords-apple-search-ads",
    title: "Should You Bid on Competitor Keywords in Apple Search Ads?",
    description:
      "Competitor keywords in Apple Search Ads can steal demand or burn budget. Here is when conquest is worth testing, and how to run it without wrecking learning.",
    image: {
      src: "/images/blog/competitor-keywords-apple-search-ads/cover.png",
      alt: "Diagram comparing brand defense, category keywords, and competitor conquest keywords in Apple Search Ads",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Should beginners bid on competitor keywords in Apple Search Ads?",
        answer:
          "Usually not in the first learning month. Defend your own brand and test long-tail category keywords first. Add a small Exact-match competitor test only after you can measure trials and revenue by keyword.",
      },
      {
        question: "Do competitor keywords work in Apple Search Ads?",
        answer:
          "They can, when your listing can win the side-by-side comparison and users are open to alternatives. They often fail when you bid on giant brands, lack reviews, or judge success on installs instead of subscription revenue.",
      },
      {
        question:
          "Should competitor keywords be in the same ad group as category keywords?",
        answer:
          "No. Keep competitor conquest in a separate Exact-match ad group with its own budget cap so it does not pollute brand defense or category learning.",
      },
      {
        question:
          "How many competitor keywords should I test in Apple Search Ads?",
        answer:
          "Start with two to five Exact rival names, a hard daily cap, Search Match off, and a clear decision after one trial conversion window. Scale only if revenue justifies it versus your best category terms.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Competitor Keywords" },
      { name: "Brand Defense" },
      { name: "Conquest Advertising" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "competitor keywords apple search ads",
      "bid on competitor keywords ASA",
      "apple search ads conquest",
      "should I bid on competitor app names",
      "asa brand vs competitor keywords",
      "apple search ads competitor bidding",
      "conquest keywords ios apps",
      "apple search ads rival brand keywords",
      "asa competitor keyword strategy",
      "defend brand before competitor keywords",
    ],
    hasBody: true,
  },
  {
    slug: "how-many-keywords-apple-search-ads",
    title: "How Many Keywords Should You Run in Apple Search Ads?",
    description:
      "More Apple Search Ads keywords are not more coverage on a small budget. Here is a practical range for beginners, how to structure them, and when to grow the list.",
    image: {
      src: "/images/blog/how-many-keywords-apple-search-ads/cover.png",
      alt: "Diagram showing a focused Apple Search Ads keyword list versus an overcrowded account that cannot produce clear signal",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "How many keywords should beginners run in Apple Search Ads?",
        answer:
          "For a first learning phase in one storefront, roughly 12–20 Exact keywords is a practical range: a few brand variants plus about 10–15 long-tail category terms. Smaller daily budgets should stay toward the low end.",
      },
      {
        question: "Is it bad to run 50+ keywords in Apple Search Ads?",
        answer:
          "On a small budget, yes, often. Too many keywords starve each term of spend, slow decisions, and blur reporting. Grow past twenty only after the current list produces clear keep, pause, and scale decisions.",
      },
      {
        question:
          "Should brand and category keywords be in the same ad group?",
        answer:
          "No. Keep brand Exact separate from category Exact, and put discovery (Broad or Search Match tests) in its own ad group later. One match type per ad group while you learn.",
      },
      {
        question: "When should I add more Apple Search Ads keywords?",
        answer:
          "Add keywords after existing Exact terms show which intents convert, or when discovery surfaces a converting search term you can promote to Exact. Do not add keywords just because the account feels quiet.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Keyword Strategy" },
      { name: "Ad Group Structure" },
      { name: "Exact Match Campaigns" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "how many keywords apple search ads",
      "asa keyword count beginners",
      "apple search ads keyword list size",
      "too many keywords apple search ads",
      "asa ad group structure",
      "brand vs category keyword count",
      "apple search ads 15 keywords",
      "when to add keywords asa",
      "exact match keyword limit indie apps",
      "apple search ads campaign structure",
    ],
    hasBody: true,
  },
  {
    slug: "asa-cpi-great-paywall-conversion-terrible",
    title: "Your ASA CPI Looks Great. Your Paywall Conversion Is Terrible.",
    description:
      "Cheap Apple Search Ads installs are not a win if users never convert. Here is how to tell channel failure from paywall failure, and what to fix first.",
    image: {
      src: "/images/blog/asa-cpi-great-paywall-conversion-terrible/cover.png",
      alt: "Diagram showing strong Apple Search Ads CPI collapsing into weak paywall conversion and flat subscription revenue",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Why is my Apple Search Ads CPI good but revenue still flat?",
        answer:
          "CPI only measures how cheaply you bought installs. Revenue stays flat when users bounce before the paywall, skip the trial offer, or fail to convert after trial. That can be a funnel problem, a traffic-quality problem, or both.",
      },
      {
        question:
          "How do I know if Apple Search Ads or my paywall is the problem?",
        answer:
          "Compare organic and paid conversion in the same storefront. If organic converts and paid does not, inspect keyword intent and match expansion. If both convert poorly, fix onboarding and the paywall before scaling ASA.",
      },
      {
        question:
          "What should I track after cost per install in Apple Search Ads?",
        answer:
          "Track install to activation, activation to paywall view, paywall to trial start, trial to paid, and revenue per keyword. Those handoffs show where the funnel breaks after a cheap install.",
      },
      {
        question:
          "Should I pause Apple Search Ads if CPI is low but trials are weak?",
        answer:
          "Not automatically. First check whether users reach the paywall and whether organic traffic converts. Pause clear junk keywords, but fix offer and onboarding issues before killing the whole channel.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Cost Per Install" },
      { name: "Paywall Conversion" },
      { name: "Subscription Funnel" },
      { name: "Keyword-Level Revenue" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads cpi good revenue flat",
      "asa paywall conversion",
      "cheap installs no subscribers",
      "apple search ads funnel leak",
      "cpi vs revenue apple search ads",
      "subscription app paywall asa",
      "organic vs paid conversion ios",
      "apple search ads trial conversion",
      "fix asa or fix paywall",
      "revenue per keyword apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-negative-keywords",
    title: "Apple Search Ads Negative Keywords: The Quiet Budget Saver",
    description:
      "Negative keywords stop Apple Search Ads from spending on searches you never meant to buy. Here is what to block early, and how to harvest more weekly.",
    image: {
      src: "/images/blog/apple-search-ads-negative-keywords/cover.png",
      alt: "Diagram showing Apple Search Ads negative keywords blocking irrelevant search terms while keeping converting queries",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What are negative keywords in Apple Search Ads?",
        answer:
          "Negative keywords tell Apple not to show your ad for specific searches. They help block irrelevant queries that waste spend, especially in Broad match or Search Match expansion.",
      },
      {
        question:
          "Should beginners add negative keywords to Apple Search Ads?",
        answer:
          "Yes. Start with obvious mismatches like wrong platform, free-only hunters that never convert, or audience modifiers that do not fit your app. Then harvest more from the search terms report weekly.",
      },
      {
        question:
          "When should I add a search term as a negative keyword?",
        answer:
          "Add it when the intent is clearly wrong for your app, or when a query repeatedly spends without meaningful trials or revenue. Avoid blocking after only one or two taps.",
      },
      {
        question:
          "Should I use Exact or Broad negative keywords in ASA?",
        answer:
          "Use Exact negatives when one query is bad but nearby variants may still be useful. Use Broad negatives for clear waste themes like android or free. When unsure, Exact-negative first and widen later.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Negative Keywords" },
      { name: "Search Terms Report" },
      { name: "Broad Match Discovery" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads negative keywords",
      "asa negative keywords",
      "negative keywords apple search ads beginners",
      "block search terms apple search ads",
      "apple search ads search terms report",
      "asa budget waste negatives",
      "exact vs broad negative keywords",
      "apple search ads irrelevant queries",
      "negative keyword strategy ASA",
      "apple search ads weekly optimization",
    ],
    hasBody: true,
  },
  {
    slug: "exact-vs-broad-match-apple-search-ads",
    title:
      "Exact Match vs Broad Match in Apple Search Ads: What Beginners Should Use",
    description:
      "Exact match gives beginners clean keyword signal. Broad match expands reach later. Here is which Apple Search Ads match type to use first, and when to switch.",
    image: {
      src: "/images/blog/exact-vs-broad-match-apple-search-ads/cover.png",
      alt: "Diagram comparing Apple Search Ads Exact match keywords to Broad match expansion for beginner campaigns",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Should beginners use Exact or Broad match in Apple Search Ads?",
        answer:
          "Start with Exact match. It keeps learning clean by tying spend to specific search phrases. Add Broad match later in a separate discovery ad group once Exact keywords show which intents convert.",
      },
      {
        question: "What is the difference between Exact and Broad match in ASA?",
        answer:
          "Exact match shows your ad for a keyword and close variants like plurals or misspellings. Broad match lets Apple show your ad for related searches, including looser variations and synonyms, which increases reach but reduces control.",
      },
      {
        question:
          "Is Broad match the same as Search Match in Apple Search Ads?",
        answer:
          "No. Broad match expands around keywords you added. Search Match lets Apple bid on additional terms beyond your keyword list using app metadata and other signals. Beginners should usually turn Search Match off and start with Exact match.",
      },
      {
        question: "When should I turn on Broad match in Apple Search Ads?",
        answer:
          "After Exact brand and long-tail category campaigns have produced clear conversion lessons, attribution is working, and you can review search terms weekly to promote winners into Exact and negative out junk.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Exact Match Keywords" },
      { name: "Broad Match Keywords" },
      { name: "Keyword Bidding Strategy" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads exact match",
      "apple search ads broad match",
      "exact vs broad match ASA",
      "apple search ads match types",
      "asa exact match for beginners",
      "when to use broad match apple search ads",
      "search match vs broad match",
      "apple search ads keyword match type",
      "asa beginner keyword setup",
      "exact match apple search ads strategy",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-vs-facebook-ads-ios-2026",
    title: "Apple Search Ads vs Facebook Ads for iOS Apps in 2026",
    description:
      "Apple Search Ads and Facebook Ads are not interchangeable for iOS apps. Here is when each wins after ATT, and how to choose your first paid channel.",
    image: {
      src: "/images/blog/apple-search-ads-vs-facebook-ads-ios-2026/cover.png",
      alt: "Comparison diagram of Apple Search Ads high-intent App Store search versus Facebook Ads feed discovery for iOS apps",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Should I run Apple Search Ads or Facebook Ads first for my iOS app?",
        answer:
          "If people already search for your category in the App Store and you can track subscription revenue, Apple Search Ads is usually the cleaner first test. Choose Facebook Ads first when search demand is thin and your growth depends on creative-led discovery.",
      },
      {
        question:
          "Is Apple Search Ads cheaper than Facebook Ads for iOS apps?",
        answer:
          "Not always. ASA can be more expensive per install on competitive terms, but high-intent search often converts better. Compare channels on trial and revenue outcomes over a full conversion window, not day-three CPI.",
      },
      {
        question:
          "Why is Apple Search Ads easier to measure than Facebook Ads after ATT?",
        answer:
          "ASA attribution sits inside Apple's ecosystem and can be joined to subscription revenue at the keyword level more cleanly. Meta on iOS relies more on limited ATT opt-ins, SKAdNetwork, and modeled conversions, which often makes paying-user attribution noisier for indie apps.",
      },
      {
        question:
          "Can I run Apple Search Ads and Facebook Ads at the same time?",
        answer:
          "Yes, once you can measure revenue by source and have enough budget for both to produce signal. For a first learning test, run one channel cleanly instead of splitting a small budget across both.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Facebook Ads" },
      { name: "iOS User Acquisition" },
      { name: "App Tracking Transparency" },
      { name: "Subscription App Marketing" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
      {
        type: "SoftwareApplication",
        name: "Meta Ads",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Meta's advertising platform for Facebook, Instagram, and related placements.",
      },
    ],
    keywords: [
      "apple search ads vs facebook ads",
      "asa vs meta ads ios",
      "apple search ads vs meta 2026",
      "best paid acquisition channel ios app",
      "facebook ads for subscription apps",
      "apple search ads after ATT",
      "ios user acquisition 2026",
      "asa or facebook ads first",
      "app store search ads vs social ads",
      "indie app paid acquisition",
    ],
    hasBody: true,
  },
  {
    slug: "trial-started-roas-didnt-move",
    title: "Your Trial Started. Your ROAS Didn't Move. Now What?",
    description:
      "Apple Search Ads installs and trials look fine but ROAS stays flat. Here is why subscription revenue lags spend, what to watch during the wait, and when to pause.",
    image: {
      src: "/images/blog/trial-started-roas-didnt-move/cover.png",
      alt: "Timeline diagram showing Apple Search Ads spend happening immediately while subscription revenue from trials arrives days or weeks later",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Why is my Apple Search Ads ROAS zero even though trials are starting?",
        answer:
          "Subscription ROAS often lags because you pay for taps immediately but trial users convert to paid only after their trial ends. Until enough cohorts complete that window, revenue stays near zero while spend accumulates.",
      },
      {
        question:
          "How long should I wait before judging Apple Search Ads ROAS?",
        answer:
          "Wait at least one full trial cycle plus a short buffer before making scale decisions. For a seven-day trial that often means two to three weeks minimum; for a thirty-day trial, six weeks or more.",
      },
      {
        question:
          "Should I pause Apple Search Ads if ROAS is flat after two weeks?",
        answer:
          "Not automatically. If trials are starting and you are still inside the conversion window, waiting is reasonable. Pause keywords with meaningful spend and installs but zero trial starts, or terms that remain clearly unprofitable after a full trial cycle.",
      },
      {
        question:
          "What should I track before ROAS is meaningful for a trial app?",
        answer:
          "Track trial start rate by keyword, brand vs category performance, and spend on terms with zero engagement. These leading indicators help you cut waste without killing keywords that need time to convert.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Return on Ad Spend" },
      { name: "Free Trial Conversion" },
      { name: "Subscription Revenue Attribution" },
      { name: "Keyword-Level Analytics" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads roas flat",
      "trial app apple search ads",
      "asa roas lag subscription",
      "apple search ads trial conversion",
      "when to pause apple search ads",
      "roas zero apple search ads",
      "subscription app asa metrics",
      "trial start rate by keyword",
      "apple search ads revenue delay",
      "revenue per keyword apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "brand-vs-category-keywords-first-500",
    title:
      "Brand Keywords vs Category Keywords: Where Your First $500 Should Go",
    description:
      "Your first Apple Search Ads budget should defend your brand name first, then test long-tail category keywords. Here is why head terms burn cash before you have revenue data.",
    image: {
      src: "/images/blog/brand-vs-category-keywords-first-500/cover.png",
      alt: "Diagram showing Apple Search Ads budget split between brand defense keywords and long-tail category keywords",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Should I bid on my own app name in Apple Search Ads?",
        answer:
          "Yes. Brand defense is usually the cheapest, highest-intent place to start. Bidding on your app name protects against competitors and captures users who already searched for you specifically.",
      },
      {
        question:
          "What is the difference between brand and category keywords in ASA?",
        answer:
          "Brand keywords are searches for your app by name. Category keywords describe what your app does without naming it, such as 'habit tracker for ADHD' or 'couples budget app'.",
      },
      {
        question:
          "Why avoid head category keywords in Apple Search Ads at first?",
        answer:
          "Short, high-volume category terms like 'notes app' or 'meditation' are expensive, competitive, and often have generic intent. Beginners burn budget on installs that never convert before they have keyword-level revenue data.",
      },
      {
        question:
          "How should I split my first $500 Apple Search Ads budget?",
        answer:
          "A common approach for indie developers is roughly $50–$100 on brand Exact match keywords and $400–$450 on ten to fifteen long-tail category Exact match keywords in one storefront, over four to six weeks.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Brand Keyword Bidding" },
      { name: "Category Keywords" },
      { name: "Long-Tail Keyword Strategy" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads brand keywords",
      "category keywords apple search ads",
      "brand vs category keywords ASA",
      "first apple search ads budget",
      "apple search ads $500 budget",
      "long tail keywords apple search ads",
      "head keywords apple search ads trap",
      "brand defense apple search ads",
      "apple search ads keyword strategy beginners",
      "revenue per keyword apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "search-match-eating-your-budget",
    title: "Search Match Is Eating Your Budget: When to Turn It Off",
    description:
      "Apple Search Ads Search Match is on by default and often burns budget on irrelevant taps. Here is what it does, when to keep it, and what to run instead.",
    image: {
      src: "/images/blog/search-match-eating-your-budget/cover.png",
      alt: "Diagram showing Apple Search Ads Search Match expanding bids beyond chosen keywords into unrelated App Store searches",
      width: 1024,
      height: 681,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "What is Search Match in Apple Search Ads?",
        answer:
          "Search Match is an Apple Search Ads setting that lets Apple bid on App Store search terms beyond the keywords you manually added. Apple uses your app metadata and other signals to match your ad to searches it considers relevant.",
      },
      {
        question: "Should I turn off Search Match in Apple Search Ads?",
        answer:
          "Many indie developers should turn Search Match off during their first learning phase, especially on a budget under about $500. Exact match on a small, intentional keyword list usually produces cleaner signal than broad auto-matching.",
      },
      {
        question: "Why is Search Match spending my Apple Search Ads budget?",
        answer:
          "Search Match expands your campaign to additional search queries Apple selects automatically. That often increases tap volume on terms you did not choose, including broad or low-intent searches that drive installs but little revenue.",
      },
      {
        question: "What should I use instead of Search Match?",
        answer:
          "Start with Exact match ad groups: one for brand defense on your app name, and one for ten to fifteen long-tail category keywords. Add a separate discovery ad group with Search Match later only if you can track revenue per keyword.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Search Match" },
      { name: "Keyword Bidding Strategy" },
      { name: "Exact Match Campaigns" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows keyword-level spend and RevenueCat subscription revenue on the same screen.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "apple search ads search match",
      "turn off search match",
      "search match eating budget",
      "apple search ads exact match",
      "asa search match vs exact match",
      "apple search ads irrelevant keywords",
      "search match discovery campaign",
      "apple search ads beginner mistakes",
      "keyword level revenue apple search ads",
      "asa budget waste",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-for-beginners",
    title: "Apple Search Ads for Beginners: Should You Actually Run Them?",
    description:
      "Apple Search Ads sounds like an easy install shortcut. It is not always the right move. Here is who should run ASA, what it costs, and when to wait.",
    image: {
      src: "/images/blog/apple-search-ads-for-beginners/cover.png",
      alt: "Apple Search Ads beginner guide showing paid App Store search placement and keyword bidding basics",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Is Apple Search Ads worth it for indie apps?",
        answer:
          "It can be, if your app monetizes, converts installs reasonably well, and you can measure revenue per keyword. It is usually not worth it yet if you have zero paying users, weak ratings, or no revenue tracking set up.",
      },
      {
        question: "How much does Apple Search Ads cost for beginners?",
        answer:
          "Cost per tap often falls roughly in the $0.30–$2.00 range for many subscription app keywords, with cost per install often around $2–$8 in indie categories. A realistic learning budget is about $300–$600 over four to six weeks in one storefront.",
      },
      {
        question: "Should I run Apple Search Ads or focus on ASO first?",
        answer:
          "Do the free ASO basics first: app name, subtitle, keywords field, and screenshots. Apple Search Ads can then seed download velocity and help you learn faster, but ASA works best when your listing converts and you can track revenue after the install.",
      },
      {
        question: "What is the minimum Apple Search Ads budget to learn?",
        answer:
          "Many solo developers need at least a few hundred dollars over four to six weeks to get enough keyword-level signal. Spending below about $10/day often produces too little data to make clear decisions.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "App Store Optimization" },
      { name: "iOS App Marketing" },
      { name: "Subscription Revenue Attribution" },
      { name: "Keyword-Level ROAS" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that connects keyword-level spend to RevenueCat subscription revenue.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
      {
        type: "SoftwareApplication",
        name: "App Store Connect",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        description:
          "Apple's platform for managing app metadata, pricing, and distribution on the App Store.",
      },
    ],
    keywords: [
      "is apple search ads worth it",
      "apple search ads for beginners",
      "apple search ads cost",
      "should i run apple search ads",
      "apple search ads vs aso",
      "minimum apple search ads budget",
      "apple search ads indie developers",
      "when to start apple search ads",
      "apple search ads cost per install",
      "revenue per keyword apple search ads",
    ],
    hasBody: true,
  },
  {
    slug: "seo-for-apps-beginners-guide",
    title: "SEO for Apps: A Beginner's Guide (It's Actually Called ASO)",
    description:
      "You searched SEO for apps and got web advice. The real term is ASO. Here's how App Store ranking works, why new apps stall, and where Apple Search Ads fits.",
    image: {
      src: "/images/blog/seo-for-apps-beginners-guide/cover.png",
      alt: "Diagram comparing web SEO levers with App Store ASO levers for mobile apps",
      width: 1024,
      height: 682,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Is SEO for apps the same as ASO?",
        answer:
          "Not exactly. People search 'SEO for apps' when they mean App Store Optimization (ASO): getting your app found in App Store search. Web SEO targets Google rankings for websites. Same broad goal (search visibility), different platforms and levers.",
      },
      {
        question: "What is ASO for iOS apps?",
        answer:
          "ASO (App Store Optimization) is the practice of improving your app's visibility in App Store search. The main levers are app name, subtitle, keywords field, screenshots, ratings, and download velocity.",
      },
      {
        question: "Why do new apps struggle to rank in the App Store?",
        answer:
          "App Store search rewards download velocity. New apps with few installs send a weak ranking signal, which means fewer impressions and fewer organic downloads. Metadata alone rarely breaks this cold-start loop without a way to seed installs.",
      },
      {
        question: "How do Apple Search Ads help with ASO?",
        answer:
          "Apple Search Ads puts your app at the top of App Store search results for specific keywords. Paid installs tied to a search term can help seed download velocity for that term while you learn which keywords actually convert to paying users.",
      },
    ],
    about: [
      { name: "App Store Optimization" },
      { name: "SEO for Apps" },
      { name: "Apple Search Ads" },
      { name: "iOS App Marketing" },
      { name: "Download Velocity" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that connects keyword-level spend to RevenueCat subscription revenue.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
      {
        type: "SoftwareApplication",
        name: "App Store Connect",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        description:
          "Apple's platform for managing app metadata, pricing, and distribution on the App Store.",
      },
    ],
    keywords: [
      "SEO for apps",
      "ASO for beginners",
      "App Store Optimization guide",
      "SEO vs ASO",
      "how to rank app in App Store",
      "Apple Search Ads for indie devs",
      "App Store download velocity",
      "keyword field iOS ASO",
      "revenue per keyword Apple Search Ads",
      "App Store cold start problem",
    ],
    hasBody: true,
  },
  {
    slug: "how-to-track-apple-search-ads-conversions-complete-2026-guide",
    title:
      "How to Track Apple Search Ads Conversions in 2026 (Revenue Guide)",
    description:
      "Learn how to track Apple Search Ads conversions from install to revenue, fix the keyword profitability blind spot, and connect campaign spend to real subscription ROAS.",
    image: {
      src: "/images/blog/how-to-track-apple-search-ads-conversions-complete-2026-guide/cover.png",
      alt: "AppSkale Apple Search Ads analytics dashboard showing keyword-level revenue and ROAS",
      width: 1024,
      height: 533,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question:
          "Does Apple Search Ads (ASA) attribution still work without ATT permission?",
        answer:
          "Yes. Unlike Facebook or Google Ads, ASA attribution via the AdServices framework does not require User Tracking Transparency (ATT) consent. Because the attribution happens within Apple's own first-party ecosystem, you can still track keyword-level installs for users who have opted out of tracking, though the payload may contain less granular timestamp data.",
      },
      {
        question:
          "Why can't I see keyword-level revenue in the Apple Search Ads dashboard?",
        answer:
          "The native Apple Search Ads dashboard is built to track top-of-funnel metrics like impressions, taps, and installs. It does not have access to your post-install purchase data. To see ROAS and revenue per keyword, you must use a tool like AppSkale to bridge the gap between Apple's attribution API and your revenue source (like RevenueCat or App Store Connect).",
      },
      {
        question:
          "Can I track Apple Search Ads conversions without a traditional MMP?",
        answer:
          "Yes. While traditional MMPs like AppsFlyer are common, they can be expensive for solo developers. You can use the Apple AdServices API to retrieve an attribution token in your app, send it to your backend, and link it to your purchase events. AppSkale simplifies this process by providing a lightweight way to see these metrics without the complexity of a full-scale MMP.",
      },
      {
        question:
          "How do I know which Apple Search Ads keywords are worth scaling?",
        answer:
          "You should not scale based on Cost Per Acquisition (CPA) alone. A keyword might have a low CPA but a 0% conversion rate to paid subscriptions. The only way to scale effectively is to track Keyword ARPU (Average Revenue Per User). Focus your budget on keywords that drive Trial Starts and Purchases, even if their initial tap-to-install cost is slightly higher.",
      },
    ],
    about: [
      { name: "Apple Search Ads" },
      { name: "Conversion Tracking" },
      { name: "App Store Attribution" },
      { name: "Subscription Revenue Attribution" },
      { name: "Keyword-Level ROAS" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics and conversion tracking tool that connects campaign and keyword spend to subscription revenue.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
      {
        type: "SoftwareApplication",
        name: "AppsFlyer",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android",
        description:
          "A mobile measurement partner (MMP) for app attribution and analytics.",
      },
    ],
    keywords: [
      "track Apple Search Ads conversions",
      "Apple Search Ads conversion tracking 2026",
      "ASA keyword revenue tracking",
      "Apple Search Ads ROAS by keyword",
      "keyword profitability blind spot",
      "Apple Search Ads attribution without ATT",
      "AdServices framework attribution",
      "Apple Search Ads conversion tracker",
      "keyword level Apple Search Ads analytics",
      "RevenueCat Apple Search Ads integration",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-roas-by-country",
    title:
      "Your Apple Search Ads ROAS Is Lying to You Until You Split It by Country",
    description:
      "Blended Apple Search Ads ROAS averages wildly different markets into one misleading number. Here's how to split ROAS by country, read the tiers, and use localization to lower CPI and lift ROI.",
    image: {
      src: "/images/blog/apple-search-ads-roas-by-country/cover.png",
      alt: "A single blended Apple Search Ads ROAS figure splitting into separate per-country ROAS values, some profitable and some losing money.",
      width: 1536,
      height: 1024,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    about: [
      { name: "Apple Search Ads" },
      { name: "ROAS by Country" },
      { name: "App Store Localization" },
      { name: "Subscription Revenue Attribution" },
      { name: "International App Growth" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows ROAS by country and by keyword within each country, tied to RevenueCat subscription revenue.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
    ],
    keywords: [
      "Apple Search Ads ROAS by country",
      "ASA country level ROAS",
      "blended ROAS misleading",
      "Apple Search Ads localization",
      "reduce CPT with localization",
      "App Store LTV by country",
      "cheap install trap",
      "ASA geo bidding strategy",
      "purchasing power parity app pricing",
      "international Apple Search Ads strategy",
    ],
    hasBody: true,
  },
  {
    slug: "apple-search-ads-keyword-audit",
    title:
      "The 30-Day Keyword Audit: Which Keywords to Kill, Keep, and Scale",
    description:
      "A monthly Apple Search Ads keyword audit framework. Sort every keyword into kill, keep, scale, or investigate using spend, organic rank, and revenue per keyword.",
    image: {
      src: "/images/blog/apple-search-ads-keyword-audit/cover.png",
      alt: "A four-quadrant Apple Search Ads keyword audit framework sorting keywords into kill, keep, scale, and investigate based on revenue and install volume.",
      width: 1536,
      height: 1024,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    about: [
      { name: "Apple Search Ads" },
      { name: "Keyword Audit" },
      { name: "App Store Optimization" },
      { name: "ROAS Analysis" },
      { name: "Subscription Revenue Attribution" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that puts spend, organic rank, and subscription revenue per keyword on the same screen for fast monthly audits.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
      {
        type: "SoftwareApplication",
        name: "AppTweak",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "A third-party App Store keyword rank tracking tool.",
      },
      {
        type: "SoftwareApplication",
        name: "AppFigures",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An App Store analytics and keyword rank tracking tool.",
      },
    ],
    keywords: [
      "Apple Search Ads keyword audit",
      "ASA keyword audit framework",
      "which keywords to pause Apple Search Ads",
      "scale Apple Search Ads keywords",
      "keyword level ROAS audit",
      "Apple Search Ads optimization checklist",
      "revenue per keyword ASA",
      "ASA budget reallocation",
      "monthly Apple Search Ads review",
      "kill keep scale keywords",
    ],
    hasBody: true,
  },
  {
    slug: "long-tail-keywords-main-keyword-rank",
    title:
      "How long-tail keywords push your main keyword's App Store rank",
    description:
      "Your head keyword is capped and bidding higher does nothing. Here's how long-tail install velocity feeds it through Apple's token system — and the mistake that wastes the whole play.",
    image: {
      src: "/images/blog/long-tail-keywords-main-keyword-rank/cover.png",
      alt: "Diagram showing five long-tail App Store search variants — 'ai note taker for students', 'ai note taker for meetings', 'ai voice note taker', 'best ai note taker', 'ai note taker app' — flowing into the head keyword 'ai note taker' via shared tokens.",
      width: 1024,
      height: 576,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    about: [
      { name: "App Store Optimization" },
      { name: "Apple Search Ads" },
      { name: "Long-Tail Keyword Strategy" },
      { name: "App Store Ranking Algorithm" },
      { name: "Keyword Token Relevance" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that ties keyword bids to subscription revenue, surfacing which long-tail terms actually drive paying users.",
      },
    ],
    keywords: [
      "long-tail keywords App Store",
      "App Store keyword token relevance",
      "Apple Search Ads long-tail strategy",
      "head keyword ranking ceiling",
      "App Store install velocity",
      "ASA keyword popularity floor",
      "ASA conversion rate ranking factor",
      "long-tail keyword cluster ASO",
      "App Store ranking algorithm 2026",
      "keyword cannibalization App Store",
    ],
    hasBody: true,
  },
  {
    slug: "appsflyer-alternative-indie-devs",
    title:
      "AppsFlyer Alternative for Indie Devs: See which keywords actually sell",
    description:
      "AppsFlyer alternative for indie devs using Apple Search Ads and RevenueCat. See which keywords actually drive subscriptions, ROAS, and profit.",
    image: {
      src: "/images/blog/appsflyer-alternative-indie-devs/appsflyer-alternative-indie-devs.png",
      alt: "AppSkale Apple Search Ads analytics dashboard",
      width: 2010,
      height: 1466,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    faq: [
      {
        question: "Is there a budget-friendly AppsFlyer alternative?",
        answer:
          "Yes, AppSkale is designed for indie developers who need keyword-level revenue attribution without the enterprise price tag of AppsFlyer.",
      },
      {
        question: "Do I need an SDK for AppSkale like I do for AppsFlyer?",
        answer:
          "No. Unlike enterprise MMPs that require complex SDK integrations, AppSkale connects directly to Apple Search Ads and RevenueCat to track attribution server-to-server.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "how-to-scale-your-app-with-custom-product-pages",
    title:
      "How to Scale Your App with Custom Product Pages (The Right Way)",
    description:
      "Learn how Custom Product Pages improve Apple Search Ads relevance, lower CPI, and help scale profitable keywords based on LTV, not just installs.",
    image: {
      src: "/images/blog/how-to-scale-your-app-with-custom-product-pages/how-to-scale-your-app-with-custom-product-pages.png",
      alt: "Apple Search Ads Analytics",
      width: 2101,
      height: 1061,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    steps: [
      {
        name: "Find What Actually Sells",
        text: "Identify which keywords convert into paying users using revenue data from AppSkale and RevenueCat.",
      },
      {
        name: "Build CPPs Around Proven Keywords",
        text: "Create Custom Product Pages that mirror the exact user intent behind your winning keywords.",
      },
      {
        name: "Lower Costs via Relevance",
        text: "Improve your tap-to-install conversion to increase your relevance score and lower your effective cost per tap.",
      },
      {
        name: "Turn LTV Into a Scaling Switch",
        text: "Compare keyword-level LTV to CPI and scale spend aggressively on profitable keywords.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "how-to-calculate-apple-search-ads-roas-with-revenuecat",
    title:
      "How to Calculate Apple Search Ads ROAS with RevenueCat (And Why Most Developers Get It Wrong)",
    description:
      "Learn how to calculate Apple Search Ads ROAS using RevenueCat, measure renewal-driven profitability, and avoid misleading campaign-level averages.",
    image: {
      src: "/images/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat/how-to-calculate-apple-search-ads-roas-with-revenuecat.png",
      alt: "RevenueCat Demo",
      width: 2438,
      height: 1142,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    steps: [
      {
        name: "Pull your spend data from Apple Search Ads",
        text: "Log into your Apple Search Ads dashboard and export a campaign report with total spend by campaign, date range, and ad group.",
      },
      {
        name: "Pull revenue attribution from RevenueCat",
        text: "Once attribution is set up, filter your RevenueCat Revenue chart by your Apple Search Ads campaign using the same date range as your spend export.",
      },
      {
        name: "Apply the ROAS formula",
        text: "Divide revenue from the campaign by spend on the campaign. Use cohort data, not total revenue, to avoid mixing in renewals from older users.",
      },
      {
        name: "Repeat for each time window",
        text: "Calculate Day-7, Day-30, and Day-90 ROAS separately to account for trial conversions and renewal revenue stacking over time.",
      },
      {
        name: "Automate with AppSkale",
        text: "Use AppSkale to connect Apple Search Ads spend data directly to RevenueCat revenue in real-time, eliminating manual exports and spreadsheet work.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "adapty-vs-appskale",
    title:
      "Adapty vs AppSkale: Which Apple Search Ads Attribution Tool Is Right for You?",
    description:
      "Adapty vs AppSkale: learn which tool fits Apple Search Ads attribution, RevenueCat users, subscription analytics, and keyword-level ROAS tracking.",
    image: {
      src: "/images/blog/adapty-vs-appskale/adapty-vs-appskale.png",
      alt: "Adapty vs AppSkale Comparison",
      width: 3072,
      height: 2048,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    hasBody: true,
  },
  {
    slug: "how-to-launch-an-ios-app-in-2026",
    title: "How to Launch an iOS App in 2026: A Step-by-Step Playbook",
    description:
      "A practical iOS app launch playbook for 2026: how to use the App Store honeymoon window, lifetime deals, and keyword-level revenue data to get traction without a big budget.",
    image: {
      src: "/images/blog/how-to-launch-an-ios-app-in-2026/dashboard.png",
      alt: "Apple Search Ads keyword attribution dashboard showing ROAS and revenue by keyword for an iOS app.",
      width: 2880,
      height: 1500,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    about: [
      { name: "iOS App Launch" },
      { name: "Apple Search Ads" },
      { name: "App Store Optimization" },
      { name: "Subscription Revenue Attribution" },
      { name: "RevenueCat" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool for RevenueCat users focused on keyword-level ROAS and subscription revenue attribution.",
      },
      {
        type: "SoftwareApplication",
        name: "RevenueCat",
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS, Android, Web",
        description: "A subscription management platform for mobile apps.",
      },
      { type: "WebSite", name: "iGeeksBlog", url: "https://www.igeeksblog.com" },
      { type: "WebSite", name: "AppSliced", url: "https://www.appsliced.co" },
      { type: "WebSite", name: "9to5Toys", url: "https://9to5toys.com" },
      { type: "WebSite", name: "ProductHunt", url: "https://www.producthunt.com" },
    ],
    keywords: [
      "how to launch an iOS app",
      "iOS app launch strategy 2026",
      "App Store honeymoon period",
      "Apple Search Ads for indie developers",
      "keyword-level ROAS",
      "RevenueCat attribution",
      "App Store lifetime deal",
      "iOS app marketing",
      "subscription revenue attribution",
      "App Store algorithm",
    ],
    hasBody: true,
  },
  {
    slug: "how-to-improve-your-app-store-keyword-rankings-in-2026",
    title: "How to Improve Your App Store Keyword Rankings in 2026",
    description:
      "Learn what actually moves App Store keyword rankings — from cross-localization and screenshot captions to Apple Search Ads as a long-term ASO strategy.",
    image: {
      src: "/images/blog/how-to-improve-your-app-store-keyword-rankings-in-2026/cross-localization.png",
      alt: "Diagram of App Store cross-localization showing how 10 locales contribute keywords to the US App Store ranking.",
      width: 2832,
      height: 1656,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    about: [
      { name: "App Store Optimization" },
      { name: "App Store Keyword Rankings" },
      { name: "Apple Search Ads" },
      { name: "ASO Strategy" },
      { name: "Cross-Localization" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows which keywords drive real subscription revenue, not just installs.",
      },
      {
        type: "SoftwareApplication",
        name: "App Store Connect",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        description:
          "Apple's platform for managing app metadata, pricing, and distribution on the App Store.",
      },
    ],
    keywords: [
      "how to improve App Store keyword rankings",
      "App Store keyword ranking factors 2026",
      "ASO cross-localization",
      "App Store screenshot captions SEO",
      "Apple Search Ads organic ranking",
      "App Store optimization strategy",
      "improve app store rankings",
      "ASO keyword strategy",
      "Apple Search Ads download velocity",
      "Custom Product Pages ASO",
    ],
    hasBody: true,
  },
  {
    slug: "does-apple-search-ads-spend-actually-affect-your-organic-app-store-ranking",
    title:
      "Does Apple Search Ads spend actually affect your organic App Store ranking?",
    description:
      "Apple Search Ads spend can pull organic rank up, leave it flat, or release it once you stop bidding. Here's the three patterns and how to spot yours.",
    image: {
      src: "/images/blog/does-apple-search-ads-spend-actually-affect-your-organic-app-store-ranking/spend-vs-rank.png",
      alt: 'AppSkale dashboard showing Apple Search Ads spend versus organic App Store ranking for the keyword "voice recorder" over 30 days. Spend ramps from $0 to $40 per day while organic rank improves from #6 to #2.',
      width: 2391,
      height: 1434,
    },
    author: { name: "Sam H", url: "https://www.linkedin.com/in/mghtut/" },
    about: [
      { name: "Apple Search Ads" },
      { name: "App Store Optimization" },
      { name: "Organic App Store Ranking" },
      { name: "ASA Keyword Strategy" },
      { name: "Brand Keyword Bidding" },
    ],
    mentions: [
      {
        type: "SoftwareApplication",
        name: "AppSkale",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An Apple Search Ads analytics tool that shows paid spend and organic ranking on the same chart, plus keyword-level subscription revenue.",
      },
      {
        type: "SoftwareApplication",
        name: "AppTweak",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "A third-party App Store keyword rank tracking tool.",
      },
      {
        type: "SoftwareApplication",
        name: "AppFigures",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "An App Store analytics and keyword rank tracking tool.",
      },
    ],
    keywords: [
      "does Apple Search Ads affect organic ranking",
      "Apple Search Ads spend vs rank",
      "ASA organic ranking impact",
      "Apple Search Ads keyword strategy",
      "brand keyword bidding ASA",
      "Apple Search Ads install velocity",
      "ASA paid spend organic rank correlation",
      "App Store ranking from paid ads",
      "Apple Search Ads ROAS",
      "ASA brand arbitrage",
    ],
    hasBody: true,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Posts shown per page on the blog index (two-column grid). */
export const BLOG_POSTS_PER_PAGE = 8;

export function getBlogPageCount(): number {
  return Math.max(1, Math.ceil(BLOG_POSTS.length / BLOG_POSTS_PER_PAGE));
}

export function getPostsForPage(page: number): BlogPost[] {
  const totalPages = getBlogPageCount();
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * BLOG_POSTS_PER_PAGE;
  return BLOG_POSTS.slice(start, start + BLOG_POSTS_PER_PAGE);
}

export function getBlogPageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

/**
 * Return the chronologically adjacent posts for a given slug.
 * BLOG_POSTS is ordered newest → oldest, so the newer post sits at index - 1
 * and the older post sits at index + 1.
 */
export function getAdjacentPosts(slug: string): {
  newer: BlogPost | null;
  older: BlogPost | null;
} {
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { newer: null, older: null };
  return {
    newer: index > 0 ? BLOG_POSTS[index - 1] : null,
    older: index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null,
  };
}
