import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsNoAdCopyBody() {
  return (
    <>
      <P>
        Search results ads do not have a headline field. Apple builds the ad
        from the App Store product page: the name, icon, subtitle, and
        screenshots you already uploaded. Every placement also shows an ad
        disclosure.
      </P>
      <P>
        If the page is vague, the ad is vague. The fix is the page, or a
        custom product page for one keyword theme.
      </P>

      <H2>What you can change</H2>
      <UL>
        <LI>
          <Strong>The default page.</Strong>{" "}
          This is the ad for any search results ad group without a variation.
          A metadata edit can take up to two hours to show on the store, and
          up to 24 hours in the ads-account preview. See{" "}
          <A href="/blog/changing-app-store-metadata-while-apple-search-ads-run">
            changing the page while ads run
          </A>
          .
        </LI>
        <LI>
          <Strong>One custom product page per theme that already pays.</Strong>{" "}
          That is the creative. Screenshots and promotional text have to match
          the campaign&rsquo;s country and device or the variation will not
          run. See{" "}
          <A href="/blog/apple-search-ads-ad-variations">ad variations</A>.
        </LI>
        <LI>
          <Strong>A deep link, on new systems only.</Strong>{" "}
          Search results variations can deep link on iOS and iPadOS 18 and
          later. It does not replace a clear first screenshot.
        </LI>
      </UL>

      <H2>Leave the other placements alone</H2>
      <P>
        Today tab ads also use a custom product page, and the name, icon,
        subtitle, and assets have to be approved before they run. Search tab
        ads sit above suggested apps, before someone has typed a query.
        Product-page ads, while someone is browsing, use your name, icon, and
        subtitle at the top of You Might Also Like, and they are not available
        in mainland China.
      </P>
      <P>
        None of those give you a text ad to write. They also do not tell you
        which search term paid. Start on search results. See{" "}
        <A href="/blog/apple-search-ads-placements-search-results-first">
          which placement to use first
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-custom-product-pages-when">
          when a custom product page is worth it
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows whether the keywords behind that page produced revenue. A new
        screenshot is a win only if those keywords pay.
      </P>

      <H2>Where to go next</H2>
      <P>
        Write the product page as the ad. Use a second page only for a theme
        you already trust. There is no third field where better copy can hide
        a confusing screenshot.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
          taps versus installs
        </A>
        ,{" "}
        <A href="/blog/how-to-improve-your-app-store-keyword-rankings-in-2026">
          App Store keyword rankings
        </A>
        , and{" "}
        <A href="/blog/apple-search-ads-for-beginners">
          Apple Search Ads for beginners
        </A>
        .
      </P>
    </>
  );
}
