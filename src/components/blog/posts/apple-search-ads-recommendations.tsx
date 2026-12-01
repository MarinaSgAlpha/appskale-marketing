import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsRecommendationsBody() {
  return (
    <>
      <P>
        The Recommendations page, in the upper-right of the campaign
        dashboards, lists keywords, bids, a target CPA when you have one, and
        daily budget ideas. Apple refreshes it daily. Applying the whole list
        is how a small account buys a month of terms it never chose.
      </P>
      <P>
        The estimates beside each row are installs, spend, and average CPA
        over seven days, based on historical data. They are not subscription
        revenue.
      </P>

      <H2>Four lists, four different decisions</H2>
      <UL>
        <LI>
          <Strong>Keywords.</Strong>{" "}
          Terms Apple says people use when they search for apps like yours,
          plus a recommended max CPT. Add a term only if you would have typed
          it yourself and you know which ad group it belongs in. See{" "}
          <A href="/blog/how-many-keywords-apple-search-ads">
            how many keywords
          </A>
          .
        </LI>
        <LI>
          <Strong>Bids.</Strong>{" "}
          Adjustments for Manage Bids search results. Apple only offers these
          for Exact match. A campaign that is Broad or Search Match only will
          not get bid recommendations. See{" "}
          <A href="/blog/apple-search-ads-suggested-bid">the suggested bid</A>.
        </LI>
        <LI>
          <Strong>Target CPA.</Strong>{" "}
          A Maximize Conversions setting. It aims at installs per week, not at
          your renewal. See{" "}
          <A href="/blog/manage-bids-vs-maximize-conversions">
            Manage Bids vs Maximize Conversions
          </A>
          .
        </LI>
        <LI>
          <Strong>Daily budget.</Strong>{" "}
          Available for every placement. Raise it when a profitable keyword is
          already hitting the cap. A recommendation alone is not that
          evidence. See{" "}
          <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
            raise the budget or the bid
          </A>
          .
        </LI>
      </UL>

      <H2>A way to use the page without funding it</H2>
      <OL>
        <LI>
          Open it once a week, with the weekly review, not every morning.
          See{" "}
          <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>.
        </LI>
        <LI>
          Keep keywords that match one theme you already run. Pause the rest
          of the idea. Search popularity of 5 is still just a popularity
          bucket. See{" "}
          <A href="/blog/apple-search-ads-search-popularity">
            search popularity
          </A>
          .
        </LI>
        <LI>
          Treat estimated spend as a ceiling to notice, then set your own max
          CPT from what a tap can cost you.
        </LI>
        <LI>
          Judge the keywords you did add on revenue after a full trial
          window. The seven-day estimate will not update itself into ROAS.
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        is the column the Recommendations page does not have: which of those
        accepted keywords produced RevenueCat revenue, and which only
        produced the installs Apple estimated.
      </P>

      <H2>Where to go next</H2>
      <P>
        Read the page. Apply a keyword you already understand, at a bid you
        can lose. Leave the rest of the list for a week when you have a
        reason.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-discovery-campaigns">
          discovery campaigns
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-impression-share">impression share</A>
        , and{" "}
        <A href="/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat">
          ROAS with RevenueCat
        </A>
        .
      </P>
    </>
  );
}
