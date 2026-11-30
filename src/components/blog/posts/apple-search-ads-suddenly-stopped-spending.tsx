import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsSuddenlyStoppedSpendingBody() {
  return (
    <>
      <P>
        Yesterday the campaign spent. Today it does not. That is different
        from a campaign that never delivered. Something that used to be open
        is now shut: a date, a cap, a bid edit, or a page Apple will not run.
      </P>
      <P>
        Look for the change you made, or the limit you forgot, before you
        raise the budget.
      </P>

      <H2>The usual doors that close</H2>
      <OL>
        <LI>
          <Strong>An end date arrived.</Strong>{" "}Ad groups can have end
          dates. If every ad group in the campaign has ended, the campaign
          stops. See{" "}
          <A href="/blog/apple-search-ads-dayparting">dayparting</A>.
        </LI>
        <LI>
          <Strong>The daily budget was hit.</Strong>{" "}Spend stopping in the
          afternoon is often the cap, not a dead keyword. Check the account
          clock, which is the time zone on the Apple Ads account. See{" "}
          <A href="/blog/apple-search-ads-daily-budget">daily budget</A>.
        </LI>
        <LI>
          <Strong>A bid edit has not landed.</Strong>{" "}Apple notes that a
          max CPT change may not take effect right away, so a lower bid can
          look like a stop until it lands. A CPA cap set below that bid is a
          different door: it can cut delivery on purpose. See{" "}
          <A href="/blog/apple-search-ads-cpa-cap">the CPA cap</A>.
        </LI>
        <LI>
          <Strong>The ad itself cannot run.</Strong>{" "}A new custom product
          page in the wrong language or device size, or Today tab assets that
          are not approved yet, will look like a keyword failure. See{" "}
          <A href="/blog/apple-search-ads-ad-variations">ad variations</A>.
        </LI>
        <LI>
          <Strong>You narrowed the audience.</Strong>{" "}Age or gender targeting
          only reaches people with Personalized Ads on. A campaign that was
          spending on all users can go quiet the hour you add a demographic.
          See{" "}
          <A href="/blog/apple-search-ads-age-and-gender-targeting">
            age and gender targeting
          </A>
          .
        </LI>
      </OL>

      <H2>Do not restart by spending more</H2>
      <P>
        If the daily cap is the reason, and the traffic was already
        profitable, a higher budget is the right lever. If the reason is an
        ended schedule, a broken page, or a bid that no longer clears, more
        budget sits unused. See{" "}
        <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
          raise the budget or the bid
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-campaign-not-spending">
          a campaign that never spends
        </A>
        .
      </P>
      <UL>
        <LI>
          Compare today with the same weekday last week before you call it a
          market change.
        </LI>
        <LI>
          Check whether a second campaign took the keyword. See{" "}
          <A href="/blog/same-keyword-two-apple-search-ads-campaigns">
            the same keyword in two campaigns
          </A>
          .
        </LI>
        <LI>
          Leave a keyword that is merely between trial conversions alone.
          Quiet revenue is not the same as quiet delivery. See{" "}
          <A href="/blog/trial-started-roas-didnt-move">
            trial started, ROAS didn&rsquo;t move
          </A>
          .
        </LI>
      </UL>
      <P>
        When delivery returns,{" "}
        <A href="https://appskale.ai/">AppSkale</A>{" "}shows whether the
        keywords that started spending again are the ones that make
        subscribers.
      </P>

      <H2>Where to go next</H2>
      <P>
        A sudden stop has a cause you can find: a date, a cap, a bid still
        updating, or an ad Apple will not show. Open that door. Add budget
        only if the old traffic was already worth buying.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/weekly-apple-search-ads-review">
          a weekly review
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-impression-share">impression share</A>
        , and{" "}
        <A href="/blog/apple-search-ads-for-beginners">
          Apple Search Ads for beginners
        </A>
        .
      </P>
    </>
  );
}
