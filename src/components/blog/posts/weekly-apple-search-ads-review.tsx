import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function WeeklyAppleSearchAdsReviewBody() {
  return (
    <>
      <P>
        A small Apple Search Ads account does not need a daily stand-up. It
        needs one hour a week where you harvest waste, protect the keywords
        that pay, and refuse to change five things at once.
      </P>
      <P>
        This is that hour. It assumes one storefront, Manage Bids, and a
        budget you can actually feel.
      </P>

      <H2>Before you touch a bid</H2>
      <OL>
        <LI>
          <Strong>Brand Exact.</Strong>{" "}Is your name showing, and are the
          search terms actually your name? If not, that is the first fix. See{" "}
          <A href="/blog/brand-vs-category-keywords-first-500">
            brand vs category
          </A>
          .
        </LI>
        <LI>
          <Strong>Search terms.</Strong>{" "}Read what Search Match and Broad
          bought. Promote a clear winner to Exact. Negative the obvious junk.
          See{" "}
          <A href="/blog/apple-search-ads-search-terms-report">
            the search terms report
          </A>
          .
        </LI>
        <LI>
          <Strong>Duplicates.</Strong>{" "}A term you already own on Exact should
          not still be spending in discovery. See{" "}
          <A href="/blog/same-keyword-two-apple-search-ads-campaigns">
            the same keyword in two campaigns
          </A>
          .
        </LI>
      </OL>

      <H2>Then make one money decision</H2>
      <P>
        Pick the keyword or ad group with real spend. Ask which room failed:
      </P>
      <UL>
        <LI>
          Impressions and no taps: the query or the first line of the ad
        </LI>
        <LI>
          Taps and no installs: the product page
        </LI>
        <LI>
          Installs and no revenue: the paywall or the trial lag
        </LI>
        <LI>
          Budget left over on a term you want: the bid
        </LI>
        <LI>
          Budget gone by noon on a term that pays: the daily cap
        </LI>
      </UL>
      <P>
        Change the one lever that matches. Do not raise the bid and the
        budget, and rewrite the subtitle, in the same sitting. See{" "}
        <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
          taps versus installs
        </A>{" "}
        and{" "}
        <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
          raise the budget or the bid
        </A>
        .
      </P>

      <H2>What to leave alone</H2>
      <UL>
        <LI>
          A keyword inside its first trial cycle, unless the search term is
          obviously the wrong product. See{" "}
          <A href="/blog/how-long-run-asa-keyword-before-deciding">
            how long to run a keyword
          </A>
          .
        </LI>
        <LI>
          Impression share on an unproven head term. Coverage is not profit.
          See{" "}
          <A href="/blog/apple-search-ads-impression-share">impression share</A>
          .
        </LI>
        <LI>
          A new country, a new placement, or Maximize Conversions, until this
          account already has Exact terms you would keep.
        </LI>
      </UL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}is the revenue check in
        that hour: which of the terms you are about to scale actually produced
        subscribers, not just taps.
      </P>

      <H2>Where to go next</H2>
      <P>
        Once a week: clean search terms, defend brand, and make one decision
        you can still explain next week. The account gets smarter from the
        notes you do not overwrite.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-negative-keywords">
          negative keywords
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-keyword-audit">a keyword audit</A>
        , and{" "}
        <A href="/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat">
          ROAS with RevenueCat
        </A>
        .
      </P>
    </>
  );
}
