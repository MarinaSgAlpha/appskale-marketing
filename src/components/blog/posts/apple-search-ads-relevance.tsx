import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsRelevanceBody() {
  return (
    <>
      <P>
        Apple looks at relevance and the bid together. If your app is not a
        match for the search, it does not enter the auction. A higher max CPT
        does not buy that query.
      </P>
      <P>
        You also cannot pick the ad position. The ad can show in any slot
        Apple gives it. Paying more is not a button for &ldquo;first
        result.&rdquo;
      </P>

      <H2>What relevance is using</H2>
      <P>
        For a search, Apple uses the query and the app: the title, the
        description, and the keywords on the product page, plus how well the
        page matches the job the person typed. A metadata edit can take up to
        two hours to reach the ad on the store. See{" "}
        <A href="/blog/changing-app-store-metadata-while-apple-search-ads-run">
          changing the page while ads run
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-no-ad-copy">
          the ad is the product page
        </A>
        .
      </P>
      <UL>
        <LI>
          <Strong>Zero impressions on a term the page does not describe.</Strong>{" "}
          That is a match problem. Raising the bid spends nothing and teaches
          nothing. See{" "}
          <A href="/blog/apple-search-ads-campaign-not-spending">
            a campaign that is not spending
          </A>
          .
        </LI>
        <LI>
          <Strong>Impressions, then weak taps.</Strong>{" "}
          You entered the auction. The page is the next thing to read, not
          another dollar on the bid. See{" "}
          <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
            taps versus installs
          </A>
          .
        </LI>
        <LI>
          <Strong>A popular keyword your app only half answers.</Strong>{" "}
          Search popularity of 5 still has to clear relevance. See{" "}
          <A href="/blog/apple-search-ads-search-popularity">
            search popularity
          </A>
          .
        </LI>
      </UL>

      <H2>What to change first</H2>
      <P>
        Bid on queries the current page can answer. Add a custom product page
        only after one of those themes already pays. A new screenshot does
        not make an unrelated head term relevant. See{" "}
        <A href="/blog/apple-search-ads-custom-product-pages-when">
          when a custom product page is worth it
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows revenue for the keywords that were allowed to run. It will not
        invent results for a query Apple refused to auction.
      </P>

      <H2>Where to go next</H2>
      <P>
        Raise a bid when a relevant keyword is losing auctions you want.
        Rewrite the page, or pick a closer keyword, when the ad is not
        allowed into the auction at all.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-impression-share">impression share</A>
        ,{" "}
        <A href="/blog/competitor-keywords-apple-search-ads">
          competitor keywords
        </A>
        , and{" "}
        <A href="/blog/max-cpt-bidding-apple-search-ads">max CPT bidding</A>.
      </P>
    </>
  );
}
