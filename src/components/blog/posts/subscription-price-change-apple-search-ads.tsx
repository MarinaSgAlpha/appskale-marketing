import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function SubscriptionPriceChangeAppleSearchAdsBody() {
  return (
    <>
      <P>
        You raise the subscription from one price to another and the Apple
        Search Ads dashboard does not flinch. CPT and CPI can look identical
        while every future subscriber is worth a different amount. ROAS is
        the column that should move, and only after the new price has had
        time to convert.
      </P>
      <P>
        Do not retune bids on the morning you change the price. You will mix
        two businesses into one week of charts.
      </P>

      <H2>What stays the same</H2>
      <UL>
        <LI>
          The auction still sells taps. A higher app price does not lower
          your max CPT by itself.
        </LI>
        <LI>
          Install rate is about the product page and the query, not the
          renewal price buried in the paywall. See{" "}
          <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
            taps versus installs
          </A>
          .
        </LI>
        <LI>
          People already in a trial keep the offer they started. New taps are
          the cohort on the new price.
        </LI>
      </UL>

      <H2>What should change, later</H2>
      <P>
        A higher price can mean fewer trials and more revenue per paid user,
        or fewer paid users and a worse ROAS. You cannot know which from the
        first day of CPI. Wait through one trial cycle on the new price
        before you pause a keyword that was fine last month. See{" "}
        <A href="/blog/trial-started-roas-didnt-move">
          trial started, ROAS didn&rsquo;t move
        </A>{" "}
        and{" "}
        <A href="/blog/how-long-run-asa-keyword-before-deciding">
          how long to run a keyword
        </A>
        .
      </P>
      <P>
        A lower price can make CPI look &ldquo;efficient&rdquo; while revenue
        per keyword falls. Cheap installs into a cheaper plan are not an
        automatic scale. See{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>.
      </P>

      <H2>Keep the test readable</H2>
      <OL>
        <LI>
          Change the price. Leave keywords, bids, budget, and the paywall
          layout alone.
        </LI>
        <LI>
          Mark the date. Compare the new cohort with the old one after trials
          can convert, not against yesterday&rsquo;s spend.
        </LI>
        <LI>
          Split brand and category. A price increase often hurts cold
          category traffic before it hurts people who searched your name. See{" "}
          <A href="/blog/brand-vs-category-keywords-first-500">
            brand vs category
          </A>
          .
        </LI>
        <LI>
          Only then raise or cut bids. A keyword that still returns revenue
          at the new price can take a higher ceiling. One that does not
          should be paused, not &ldquo;given more data&rdquo; at the old bid.
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}shows keyword revenue
        from RevenueCat, which is the only way a price change shows up next
        to Apple Search Ads spend.
      </P>

      <H2>Where to go next</H2>
      <P>
        The ads account will keep reporting taps. Your price change lives in
        the revenue that follows. Hold the bids until that revenue has a
        chance to arrive.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/soft-vs-hard-paywall-asa-traffic">
          soft vs hard paywall
        </A>
        ,{" "}
        <A href="/blog/asa-subscription-vs-one-time-purchase">
          subscription vs one-time purchase
        </A>
        , and{" "}
        <A href="/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat">
          ROAS with RevenueCat
        </A>
        .
      </P>
    </>
  );
}
