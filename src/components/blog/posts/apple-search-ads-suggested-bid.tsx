import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsSuggestedBidBody() {
  return (
    <>
      <P>
        Apple will suggest a max CPT when you add a keyword. The number is
        based on your app and what advertisers with similar apps are willing
        to pay. It is a reference point. It is not the price your subscribers
        can support.
      </P>
      <P>
        Starting every term at the suggestion is how a small account buys
        head terms it has not earned.
      </P>

      <H2>What the suggestion is for</H2>
      <P>
        The suggestion raises the chance your ad is shown. If you bid far
        under it, you may sit at zero impressions and learn nothing. That is
        a delivery problem, not proof the keyword is bad. See{" "}
        <A href="/blog/apple-search-ads-campaign-not-spending">
          a campaign that is not spending
        </A>
        .
      </P>
      <P>
        Use it as a ceiling to glance at, then set your own max CPT from the
        job of the keyword. Brand defense can sit closer to a competitive
        bid. An unproven category head should not. See{" "}
        <A href="/blog/max-cpt-bidding-apple-search-ads">max CPT bidding</A>.
      </P>

      <H2>When to ignore it</H2>
      <UL>
        <LI>
          <Strong>You have no revenue yet.</Strong>{" "}A suggested tap price
          from other apps does not know your trial length or your price.
        </LI>
        <LI>
          <Strong>The term is broad or Search Match.</Strong>{" "}The suggestion
          is not a license to fund every query Apple might match. See{" "}
          <A href="/blog/search-match-eating-your-budget">Search Match</A>.
        </LI>
        <LI>
          <Strong>Impression share is the only reason.</Strong>{" "}Low share on
          a term that does not pay is not a bid you need to match. See{" "}
          <A href="/blog/apple-search-ads-impression-share">
            impression share
          </A>
          .
        </LI>
        <LI>
          <Strong>You already have your own CPT.</Strong>{" "}After a keyword
          has spend and revenue, your history beats the suggestion.
        </LI>
      </UL>

      <H2>A calmer way to use it</H2>
      <OL>
        <LI>
          Look at the suggestion so you know the neighborhood.
        </LI>
        <LI>
          Bid enough to get impressions on brand and a few Exact long-tail
          terms. Leave head terms alone until those pay.
        </LI>
        <LI>
          Raise toward the suggestion only after trials or revenue show up
          and the keyword still looks bid-limited. See{" "}
          <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
            raise the budget or the bid
          </A>
          .
        </LI>
        <LI>
          If matching the suggestion would make a tap cost more than the
          install is worth, do not match it. Pause or keep a lower ceiling.
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}is the check against the
        suggestion: keyword revenue, not Apple&rsquo;s estimate of what other
        people pay for a tap.
      </P>

      <H2>Where to go next</H2>
      <P>
        Read the suggested bid. Do not obey it. Your max CPT is what you can
        lose on a tap while you learn, then what a proven keyword returns.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>,{" "}
        <A href="/blog/how-many-keywords-apple-search-ads">
          how many keywords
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
