import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsAdVariationsBody() {
  return (
    <>
      <P>
        Search results ads can use your default product page or a variation
        built from a custom product page. The variation is how a fitness
        keyword and a meal-plan keyword stop sharing one set of screenshots.
      </P>
      <P>
        It is also how a small account creates an ad that never runs, because
        the page assets do not match the campaign&rsquo;s country or device.
      </P>

      <H2>One intent, one page</H2>
      <P>
        Apple&rsquo;s ad-variation guidance treats the search term as the
        signal, not an age or gender setting. If two Exact themes promise
        different jobs, they should not share one screenshot story. See{" "}
        <A href="/blog/apple-search-ads-custom-product-pages-when">
          when custom product pages are worth it
        </A>
        .
      </P>
      <UL>
        <LI>
          <Strong>Default page.</Strong>{" "}Fine while you have one message and
          you are still learning which queries pay.
        </LI>
        <LI>
          <Strong>One variation per winning theme.</Strong>{" "}Attach it to the
          ad group that already owns those Exact keywords. Do not build five
          pages for terms you might pause next week.
        </LI>
        <LI>
          <Strong>Assets have to match the campaign.</Strong>{" "}If the
          screenshots are the wrong language or the wrong device for that
          campaign, Apple says the ad cannot run. A silent ad group is often
          a broken variation, not a bid problem. See{" "}
          <A href="/blog/apple-search-ads-campaign-not-spending">
            a campaign that is not spending
          </A>
          .
        </LI>
      </UL>

      <H2>Do this after the keyword is real</H2>
      <OL>
        <LI>
          Get Exact structure and revenue tracking working on the default
          page first. See{" "}
          <A href="/blog/exact-vs-broad-match-apple-search-ads">
            Exact vs Broad
          </A>
          .
        </LI>
        <LI>
          Pick one theme that already produces trials or revenue.
        </LI>
        <LI>
          Point only that ad group at the new page. Leave bids and budget
          where they were.
        </LI>
        <LI>
          Compare tap-through rate, installs, and revenue with the default
          page after the usual lag. A prettier page that does not move
          subscribers was a design project. See{" "}
          <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
            taps versus installs
          </A>
          .
        </LI>
      </OL>
      <P>
        Today tab ads also require a custom product page, and the assets have
        to be approved before that ad can run. That is a different placement.
        Do not start there. See{" "}
        <A href="/blog/apple-search-ads-placements-search-results-first">
          which placement to use first
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}shows whether the
        keywords behind the variation made money. The ads account will only
        show whether the new page got taps.
      </P>

      <H2>Where to go next</H2>
      <P>
        Variations are for intents you already trust. One page per theme,
        assets that match the campaign, and a revenue check before you build
        the next one.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/changing-app-store-metadata-while-apple-search-ads-run">
          changing the product page while ads run
        </A>
        ,{" "}
        <A href="/blog/ad-groups-vs-campaigns-apple-search-ads">
          ad groups vs campaigns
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
