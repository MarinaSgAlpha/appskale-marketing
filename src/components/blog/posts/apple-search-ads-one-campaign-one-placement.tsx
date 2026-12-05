import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsOneCampaignOnePlacementBody() {
  return (
    <>
      <P>
        A campaign promotes one app in one place: Today tab, Search tab,
        search results, or product pages while people browse. You pick both
        when you create it. Keywords exist only on search results.
      </P>
      <P>
        A Search tab ad group cannot hold the Exact terms from your search
        results campaign. It has a bid and an audience. That is the whole
        object.
      </P>

      <H2>What lives where</H2>
      <UL>
        <LI>
          <Strong>Search results.</Strong>{" "}
          Keywords, negative keywords, Search Match, match types, and, on
          Manage Bids, a max CPT. Maximize Conversions and a target CPA exist
          only here. See{" "}
          <A href="/blog/apple-search-ads-placements-search-results-first">
            which placement to use first
          </A>
          .
        </LI>
        <LI>
          <Strong>Today tab, Search tab, and product pages.</Strong>{" "}
          Ad groups carry a bid and audience settings. Product-page ads are
          not available in mainland China.
        </LI>
        <LI>
          <Strong>The daily budget.</Strong>{" "}
          It belongs to the campaign. A second placement needs its own
          campaign and its own monthly pace. See{" "}
          <A href="/blog/apple-search-ads-daily-budget-is-an-average">
            the daily budget
          </A>
          .
        </LI>
      </UL>

      <H2>Keep the first campaign boring</H2>
      <P>
        One search results campaign, one storefront or a small group of
        similar countries, and ad groups split by theme. Apple will let you
        put several countries in a single campaign. Split them when the
        revenue stops being one story. See{" "}
        <A href="/blog/when-to-split-asa-by-country">splitting by country</A>{" "}
        and{" "}
        <A href="/blog/ad-groups-vs-campaigns-apple-search-ads">
          ad groups vs campaigns
        </A>
        .
      </P>
      <P>
        Add Today tab or Search tab only after search results has keywords
        you trust. Those placements cannot tell you which query paid, and
        they spend from a budget that could have stayed on search. A second
        app is a second campaign, because the campaign was created for the
        app you chose.
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        attributes RevenueCat revenue to the search keywords inside that
        campaign. A placement with no keywords has nothing for that report
        to sort.
      </P>

      <H2>Where to go next</H2>
      <P>
        One app, one placement, one budget. Learn on search results. Open
        another campaign when you are ready to fund a different place or a
        different app, not when the first one still has no answers.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-today-tab-iphone-only">
          Today tab on iPhone
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-for-beginners">
          Apple Search Ads for beginners
        </A>
        , and{" "}
        <A href="/blog/brand-vs-category-keywords-first-500">
          brand vs category
        </A>
        .
      </P>
    </>
  );
}
