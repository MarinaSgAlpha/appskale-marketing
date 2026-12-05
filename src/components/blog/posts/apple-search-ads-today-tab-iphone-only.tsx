import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsTodayTabIphoneOnlyBody() {
  return (
    <>
      <P>
        Today tab ads run on iPhone. They do not run on iPad, and they do not
        run on iOS 16.3 or earlier. The current ad format needs iOS 17.1 or
        later. iPhones on iOS 16.4 through 17.0 can still see the older ad,
        which is the icon, name, and subtitle.
      </P>
      <P>
        An iPad-only custom product page puts the ad on hold. Apple cannot
        use those assets on a placement that never shows on iPad.
      </P>

      <H2>What has to be approved</H2>
      <P>
        You need a custom product page, which takes the Marketing role in
        App Store Connect. After you create the campaign, Apple reviews the
        icon, name, subtitle, and page assets. The ad runs once that review
        passes, unless you paused it or set a start date.
      </P>
      <UL>
        <LI>
          <Strong>Approval sticks for that country.</Strong>{" "}
          The same assets do not need another review for another Today tab
          campaign in a country where they already ran, until you change them
          in App Store Connect.
        </LI>
        <LI>
          <Strong>A deep link is iOS 18 and later.</Strong>{" "}
          It is optional. It does not get the ad onto iPad.
        </LI>
        <LI>
          <Strong>There are no keywords.</Strong>{" "}
          A Today tab campaign cannot tell you which search paid. See{" "}
          <A href="/blog/apple-search-ads-one-campaign-one-placement">
            one campaign, one placement
          </A>
          .
        </LI>
      </UL>

      <H2>Leave it until search results is boring</H2>
      <P>
        Search results is where a small account learns. Today tab spends from
        its own daily budget, on iPhone only, against people who have not
        typed your category. That is a reach buy. It is a poor first test.
        See{" "}
        <A href="/blog/apple-search-ads-placements-search-results-first">
          which placement to use first
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-iphone-vs-ipad">iPhone vs iPad</A>.
      </P>
      <P>
        If you do run it, use a product page with iPhone screenshots in the
        campaign&rsquo;s language. Then judge taps and revenue, not the fact
        that the ad was approved.{" "}
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        still needs a keyword, or a campaign you can separate, before that
        spend can sit next to RevenueCat revenue in a useful way. Keep this
        budget in its own campaign so it cannot hide inside search results.
      </P>

      <H2>Where to go next</H2>
      <P>
        Treat Today tab as an iPhone placement with a review step and no
        queries. Build it after you already know which searches pay. Until
        then the same money belongs on search results.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-no-ad-copy">
          the ad is the product page
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-ad-variations">ad variations</A>, and{" "}
        <A href="/blog/apple-search-ads-daily-budget-is-an-average">
          the daily budget
        </A>
        .
      </P>
    </>
  );
}
