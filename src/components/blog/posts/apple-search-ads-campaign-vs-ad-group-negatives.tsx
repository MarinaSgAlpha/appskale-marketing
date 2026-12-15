import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsCampaignVsAdGroupNegativesBody() {
  return (
    <>
      <P>
        A negative keyword in Apple Ads lives on a search results campaign or
        on one ad group. The campaign list is for a query every ad group in
        that campaign should refuse. The ad group list is for a query only
        that theme should lose.
      </P>
      <P>
        Today tab, Search tab, and product-page campaigns do not have
        negatives. There is no search query to block.
      </P>

      <H2>Which level to use</H2>
      <UL>
        <LI>
          <Strong>Ad group.</Strong>{" "}
          Discovery is matching junk, and your Exact ad group in the same
          campaign should still be allowed to buy the useful neighbor. Block
          it on the discovery ad group only.
        </LI>
        <LI>
          <Strong>Campaign.</Strong>{" "}
          The query is wrong for every theme in that campaign: a different
          product, a support lookup, a platform you do not ship. One entry
          covers the campaign.
        </LI>
        <LI>
          <Strong>Do not campaign-block your own name</Strong>{" "}
          if a brand ad group sits in that same campaign. Move brand to its
          own campaign first. See{" "}
          <A href="/blog/brand-vs-category-keywords-first-500">
            brand vs category
          </A>
          .
        </LI>
      </UL>
      <P>
        New negatives default to Exact. Exact blocks that phrase. It does not
        block a rearranged or close variant. See{" "}
        <A href="/blog/apple-search-ads-match-type-cant-change">
          match types
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-negative-keywords">
          which negatives to add
        </A>
        .
      </P>

      <H2>Limits worth knowing</H2>
      <P>
        Each campaign and each ad group can hold up to 5,000 negative
        keywords. A bulk upload is capped at 5,000 rows, and adding existing
        keywords as negatives is capped at 50 at a time. If a copy would push
        the destination over 5,000, Apple aborts the duplicate. A negative
        that already exists there with the same match type is skipped.
      </P>
      <P>
        Harvest the words from the search terms report, then pick the level
        before you save. A negative saved on the campaign covers that
        campaign. One saved on the ad group stays on that ad group. See{" "}
        <A href="/blog/apple-search-ads-search-terms-report">
          the search terms report
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows whether the keywords you kept are the ones producing RevenueCat
        revenue. A negative only tells you which query you stopped buying.
      </P>

      <H2>Where to go next</H2>
      <P>
        Block a bad query on the ad group that is finding it. Promote the
        block to the campaign only when every ad group there should refuse
        it. Keep brand where a campaign negative cannot erase it.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/search-match-eating-your-budget">Search Match</A>,{" "}
        <A href="/blog/apple-search-ads-discovery-campaigns">
          discovery campaigns
        </A>
        , and{" "}
        <A href="/blog/ad-groups-vs-campaigns-apple-search-ads">
          ad groups vs campaigns
        </A>
        .
      </P>
    </>
  );
}
