import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsPreOrderBody() {
  return (
    <>
      <P>
        A pre-order has no subscribers yet. It has a promise and a product
        page. Apple Search Ads can still show that page, but the settings
        built for a live app will spend against a conversion you cannot see.
      </P>
      <P>
        Apple designs Maximize Conversions for apps that have already
        launched. For a pre-order, use manual bidding.
      </P>

      <H2>What you can actually measure</H2>
      <P>
        Taps and pre-orders are the honest columns. Trial starts, renewals,
        and ROAS are not available yet, so a target CPA copied from a live
        app is a guess. See{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A> and{" "}
        <A href="/blog/manage-bids-vs-maximize-conversions">
          Manage Bids vs Maximize Conversions
        </A>
        .
      </P>
      <UL>
        <LI>
          <Strong>Brand Exact.</Strong>{" "}People searching the name you
          announced should find you. That is the one term worth defending
          before launch day.
        </LI>
        <LI>
          <Strong>A short list of obvious category terms.</Strong>{" "}Only if
          the product page already explains the job. A vague pre-order page
          will not convert cold search.
        </LI>
        <LI>
          <Strong>No discovery budget you cannot watch.</Strong>{" "}Search Match
          will find queries. You will not know which of them become paying
          users until after launch. See{" "}
          <A href="/blog/search-match-eating-your-budget">Search Match</A>.
        </LI>
      </UL>

      <H2>Keep the account small on purpose</H2>
      <OL>
        <LI>
          One storefront. The country you will actually support on day one.
          See{" "}
          <A href="/blog/when-to-split-asa-by-country">
            splitting by country
          </A>
          .
        </LI>
        <LI>
          Manage Bids, Search Match off, Exact only.
        </LI>
        <LI>
          A daily budget you can turn off the morning you look at search
          terms. See{" "}
          <A href="/blog/apple-search-ads-daily-budget">daily budget</A>.
        </LI>
        <LI>
          No CPA cap and no Maximize Conversions target. Both assume an
          install outcome you are not collecting yet. See{" "}
          <A href="/blog/apple-search-ads-cpa-cap">the CPA cap</A>.
        </LI>
      </OL>

      <H2>The day the app ships</H2>
      <P>
        Pre-order taps are not a keyword ranking. After launch, give those
        Exact terms a fresh window: installs, trials, then revenue. Do not
        scale a term because it collected pre-orders from people who already
        knew you.
      </P>
      <P>
        Hold the bids still for that first trial cycle. Changing the price,
        the page, and the bid on launch morning makes the first week
        unreadable. See{" "}
        <A href="/blog/how-long-run-asa-keyword-before-deciding">
          how long to run a keyword
        </A>
        .
      </P>
      <P>
        Once real subscriptions exist,{" "}
        <A href="https://appskale.ai/">AppSkale</A>{" "}can show which of those
        pre-order keywords produced revenue. Until then, spend is a listing
        test, not a ROAS test.
      </P>

      <H2>Where to go next</H2>
      <P>
        Pre-order ads are a brand and page check. Manual bids, a short Exact
        list, and no autopilot. Judge profit only after the app is actually
        for sale.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-for-beginners">
          Apple Search Ads for beginners
        </A>
        ,{" "}
        <A href="/blog/brand-vs-category-keywords-first-500">
          brand vs category
        </A>
        , and{" "}
        <A href="/blog/how-to-launch-an-ios-app-in-2026">
          launching an iOS app
        </A>
        .
      </P>
    </>
  );
}
