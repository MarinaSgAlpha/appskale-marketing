import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsKeywordBidVsAdGroupBidBody() {
  return (
    <>
      <P>
        The ad group default max CPT applies to keywords that do not have
        their own bid, including keywords you add later. The moment you set a
        bid on one keyword, that number overrides the default for that
        keyword only.
      </P>
      <P>
        Raising the ad group default the next week does not move the keywords
        you already edited.
      </P>

      <H2>Which number is live</H2>
      <UL>
        <LI>
          <Strong>No keyword bid yet.</Strong>{" "}
          The ad group default is the ceiling. New keywords inherit it.
        </LI>
        <LI>
          <Strong>A keyword bid exists.</Strong>{" "}
          Apple uses that keyword&rsquo;s max CPT. The default can change
          underneath it and the keyword stays where you left it.
        </LI>
        <LI>
          <Strong>Maximize Conversions.</Strong>{" "}
          There is no max CPT to edit. The auto-bidder sets the tap price
          against your target CPA. See{" "}
          <A href="/blog/manage-bids-vs-maximize-conversions">
            Manage Bids vs Maximize Conversions
          </A>
          .
        </LI>
      </UL>
      <P>
        A bid edit may not take effect right away. The new amount also has to
        sit under the daily budget. See{" "}
        <A href="/blog/max-cpt-bidding-apple-search-ads">max CPT bidding</A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-daily-budget-is-an-average">
          the daily budget
        </A>
        .
      </P>

      <H2>How to change a set of keywords</H2>
      <OL>
        <LI>
          Open the ad group&rsquo;s keyword list, not the ad group default,
          when the keywords already have their own bids.
        </LI>
        <LI>
          Use Edit Max CPT Bid for the selected rows, or for every keyword in
          the ad group. You can set an amount, or move the bids by an amount
          or a percentage.
        </LI>
        <LI>
          Leave a proven Exact term on its own bid. Let the default stay
          modest so the next keyword you add does not inherit a brand-sized
          ceiling.
        </LI>
        <LI>
          Wait a day before you read the result as a failure. See{" "}
          <A href="/blog/apple-search-ads-reporting-delay">
            reporting delay
          </A>
          .
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows which of those keyword bids produced RevenueCat revenue. The
        default bid cannot tell you that, because it is not the bid most of
        your old keywords are using.
      </P>

      <H2>Where to go next</H2>
      <P>
        Edit the keyword when you mean that keyword. Edit every keyword in
        the ad group when you mean the whole list. Changing only the default
        updates the keywords you have not touched yet.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
          raise the budget or the bid
        </A>
        ,{" "}
        <A href="/blog/ad-groups-vs-campaigns-apple-search-ads">
          ad groups vs campaigns
        </A>
        , and{" "}
        <A href="/blog/apple-search-ads-suggested-bid">the suggested bid</A>.
      </P>
    </>
  );
}
