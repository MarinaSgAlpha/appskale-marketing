import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function ChangingAppStoreMetadataWhileAppleSearchAdsRunBody() {
  return (
    <>
      <P>
        Your Apple Search Ads creative is your App Store product page. Change
        the name, subtitle, or screenshots on Tuesday, then judge Wednesday
        morning, and you will blame the keywords for a page that has not
        finished updating.
      </P>
      <P>
        Apple says a metadata edit can take up to two hours to show on the ad
        in the App Store, and up to 24 hours to show in the ad preview inside
        your ads account. The auction also uses that metadata to decide
        whether you are relevant at all.
      </P>

      <H2>What the ads are actually reading</H2>
      <P>
        Search results ads are built from the product page: name, icon,
        subtitle, screenshots. Apple also uses your title, description, and
        keyword field when it judges relevance for a query. A subtitle that
        no longer matches the keyword you are buying can lower tap-through
        rate even when the bid did not move. See{" "}
        <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
          taps versus installs
        </A>
        .
      </P>
      <P>
        Custom product pages are a separate layer. They do not replace the
        default page for every query, and they are not the first edit. See{" "}
        <A href="/blog/apple-search-ads-custom-product-pages-when">
          when custom product pages are worth it
        </A>
        .
      </P>

      <H2>Change one story at a time</H2>
      <UL>
        <LI>
          <Strong>Name or subtitle.</Strong>{" "}This is the line next to the ad.
          Treat it as a conversion test, not a casual rename.
        </LI>
        <LI>
          <Strong>First screenshot.</Strong>{" "}This is what the product page
          has to live up to after the tap. A new first frame can fix a weak
          install rate or make it worse.
        </LI>
        <LI>
          <Strong>Keyword field.</Strong>{" "}This is an App Store search field,
          not your Apple Ads keyword list. It can change which queries Apple
          considers you relevant for. Do not edit it the same day you rebuild
          the ads account.
        </LI>
      </UL>
      <P>
        Hold the Exact list, the bids, and the daily budget still while the
        page changes. Otherwise you cannot tell a metadata win from a bid
        win. See{" "}
        <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
          raise the budget or the bid
        </A>
        .
      </P>

      <H2>A practical sequence</H2>
      <OL>
        <LI>
          Note the current tap-through rate and install rate on the Exact
          keywords you care about, before the edit ships.
        </LI>
        <LI>
          Ship one change. Wait a day before you read the ads account, even
          if the store listing looks updated sooner.
        </LI>
        <LI>
          Judge after enough new taps to talk about installs, not after the
          first afternoon. See{" "}
          <A href="/blog/how-long-run-asa-keyword-before-deciding">
            how long to run a keyword
          </A>
          .
        </LI>
        <LI>
          If installs improve and revenue does not, the page did its job and
          the paywall did not. See{" "}
          <A href="/blog/asa-cpi-great-paywall-conversion-terrible">
            CPI looks great, paywall conversion is terrible
          </A>
          .
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}keeps keyword revenue next
        to spend, so a prettier subtitle is only a win if subscribers show up
        after it.
      </P>

      <H2>Where to go next</H2>
      <P>
        The product page is the ad. Change it on purpose, wait out the
        preview lag, and keep the auction still while you read the result.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/how-to-improve-your-app-store-keyword-rankings-in-2026">
          App Store keyword rankings
        </A>
        ,{" "}
        <A href="/blog/seo-for-apps-beginners-guide">SEO for apps</A>, and{" "}
        <A href="/blog/apple-search-ads-for-beginners">
          Apple Search Ads for beginners
        </A>
        .
      </P>
    </>
  );
}
