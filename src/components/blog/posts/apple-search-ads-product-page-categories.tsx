import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsProductPageCategoriesBody() {
  return (
    <>
      <P>
        Product-page ads sit at the top of You Might Also Like, after someone
        scrolls to the bottom of another app. There is no keyword. Apple
        gives you three category choices: every category, categories like
        yours, or categories different from yours.
      </P>
      <P>
        The placement is not available on the App Store in mainland China. It
        needs its own campaign and its own daily budget.
      </P>

      <H2>What the three choices mean</H2>
      <UL>
        <LI>
          <Strong>Categories like yours.</Strong>{" "}
          The person is already reading a neighbor of your app. This is the
          closest thing the placement has to intent, and it is still not a
          search query.
        </LI>
        <LI>
          <Strong>Categories different from yours.</Strong>{" "}
          Wider browsing. You are paying for a tap from someone who was
          researching a different kind of app.
        </LI>
        <LI>
          <Strong>All categories.</Strong>{" "}
          The widest net. Use it only after the narrower one has revenue you
          would buy again.
        </LI>
      </UL>
      <P>
        The ad itself is your name, icon, and subtitle. You cannot see which
        product page triggered it, and you cannot add a negative. See{" "}
        <A href="/blog/apple-search-ads-no-ad-copy">
          the ad is the product page
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-one-campaign-one-placement">
          one campaign, one placement
        </A>
        .
      </P>

      <H2>When it earns a budget</H2>
      <P>
        Search results should already have Exact themes you trust. This
        placement cannot tell you which words to keep. Judge it as its own
        campaign: taps, installs, and RevenueCat revenue, with a cap you can
        turn off. See{" "}
        <A href="/blog/apple-search-ads-placements-search-results-first">
          which placement to use first
        </A>
        .
      </P>
      <P>
        On an invoice, these charges are CPT-WB, cost per tap for product
        pages while browsing. That line should match this campaign&rsquo;s
        name, not your search campaign. See{" "}
        <A href="/blog/apple-search-ads-invoice">the invoice</A>.
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        is built for keyword revenue. A placement with no keywords still
        needs its spend kept in a separate campaign so it cannot hide inside
        search results.
      </P>

      <H2>Where to go next</H2>
      <P>
        Start with categories like yours, in a campaign you can pause without
        touching search. Widen the category only if that limited version is
        already paying for its taps.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/competitor-keywords-apple-search-ads">
          competitor keywords
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-discovery-campaigns">
          discovery campaigns
        </A>
        , and{" "}
        <A href="/blog/apple-search-ads-daily-budget-is-an-average">
          the daily budget
        </A>
        .
      </P>
    </>
  );
}
