import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsCampaignNotSpendingBody() {
  return (
    <>
      <P>
        You turned the campaign on, set a daily budget, and the spend column
        stays at zero. That is not a mystery metric. Something in front of
        the auction is closed: the bid, the query, the audience, or a cap
        you added for safety.
      </P>
      <P>
        Walk the list in order. Raising the budget does nothing if you are
        not entering auctions.
      </P>

      <H2>Check these before you add money</H2>
      <OL>
        <LI>
          <Strong>The campaign and ad group are actually serving.</Strong>{" "}
          A paused ad group, an end date that already passed, or a daypart
          grid with no hours selected will sit at zero. See{" "}
          <A href="/blog/apple-search-ads-dayparting">dayparting</A>.
        </LI>
        <LI>
          <Strong>The bid can win anything.</Strong>{" "}A max CPT under the
          auction, on a keyword with real searches, produces silence. Budget
          left over is the clue. See{" "}
          <A href="/blog/max-cpt-bidding-apple-search-ads">max CPT bidding</A>{" "}
          and{" "}
          <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
            raise the budget or the bid
          </A>
          .
        </LI>
        <LI>
          <Strong>A CPA cap is tighter than the tap price.</Strong>{" "}Apple
          warns that a cap set too low, or below your max CPT, can cut
          impressions. See{" "}
          <A href="/blog/apple-search-ads-cpa-cap">the CPA cap</A>.
        </LI>
        <LI>
          <Strong>The audience is a sliver.</Strong>{" "}Age or gender targeting
          only reaches people with Personalized Ads on. A &ldquo;precise&rdquo;
          ad group can have nothing to bid on. See{" "}
          <A href="/blog/apple-search-ads-age-and-gender-targeting">
            age and gender targeting
          </A>
          .
        </LI>
        <LI>
          <Strong>The keywords are not the searches.</Strong>{" "}Exact terms
          nobody types, or Search Match off plus a tiny list, will not spend.
          Relevance still matters: Apple will not enter you into an auction
          the app does not match, no matter the bid.
        </LI>
      </OL>

      <H2>Zero spend is not the same as a bad keyword</H2>
      <P>
        A keyword that spends and does not convert has been tested. A keyword
        at zero has not. Do not pause it for &ldquo;poor ROAS&rdquo; when it
        never entered the auction. Fix delivery, then judge. See{" "}
        <A href="/blog/how-long-run-asa-keyword-before-deciding">
          how long to run a keyword
        </A>
        .
      </P>
      <UL>
        <LI>
          Brand Exact at zero is an emergency. People searching your name
          should be able to find the ad.
        </LI>
        <LI>
          A long-tail Exact at zero may simply have no volume. That is not a
          bid you need to chase.
        </LI>
        <LI>
          Another campaign may be eating the only budget. Look at the account,
          not one row. See{" "}
          <A href="/blog/apple-search-ads-daily-budget">daily budget</A>.
        </LI>
      </UL>

      <H2>A short recovery</H2>
      <P>
        Turn Search Match off if you want a clean test, keep one storefront,
        put a modest max CPT on a few Exact terms you would actually want,
        and remove any CPA cap until those terms show impressions. Then wait
        for taps before you call the test a failure.
      </P>
      <P>
        When spend does start,{" "}
        <A href="https://appskale.ai/">AppSkale</A>{" "}is how you tell a keyword
        that is merely delivering from a keyword that returns subscribers.
      </P>

      <H2>Where to go next</H2>
      <P>
        Zero is a delivery problem until proven otherwise. Open the gate that
        is shut, get impressions on purpose, and only then decide whether the
        keyword deserves the budget.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-impression-share">impression share</A>
        ,{" "}
        <A href="/blog/search-match-eating-your-budget">Search Match</A>, and{" "}
        <A href="/blog/apple-search-ads-for-beginners">
          Apple Search Ads for beginners
        </A>
        .
      </P>
    </>
  );
}
