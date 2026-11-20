import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsIphoneVsIpadBody() {
  return (
    <>
      <P>
        Apple Ads can show your app on iPhone, iPad, or both. The default is
        every device type your app supports. Splitting them on day one mostly
        cuts an already small sample in half.
      </P>
      <P>
        Split when the two devices are different businesses. Leave them
        together while you are still learning which searches pay.
      </P>

      <H2>What the setting actually does</H2>
      <P>
        Device type sits on the ad group. You can keep both, or limit the ad
        group to iPhone or iPad and give each its own max CPT. If you choose
        iPhone, Apple says the ad may also show on iPod touch.
      </P>
      <P>
        This is not age or gender targeting. Those filters only reach people
        with Personalized Ads on. Device type is a normal control Apple
        expects you to use once the economics differ. See{" "}
        <A href="/blog/apple-search-ads-age-and-gender-targeting">
          age and gender targeting
        </A>
        .
      </P>

      <H2>Leave them together at the start</H2>
      <UL>
        <LI>
          You do not yet know whether iPad taps become subscribers
        </LI>
        <LI>
          The daily budget is already thin for one keyword list
        </LI>
        <LI>
          A second ad group means a second history for the same queries
        </LI>
      </UL>
      <P>
        Run one storefront, both devices, and readable Exact keywords until a
        device is clearly the expensive one. See{" "}
        <A href="/blog/how-long-run-asa-keyword-before-deciding">
          how long to run a keyword
        </A>
        .
      </P>

      <H2>When a split is worth it</H2>
      <P>
        Apple&rsquo;s own tip is to wait until you can see a difference, then
        give the stronger device its own ad group and bid. Useful reasons:
      </P>
      <UL>
        <LI>
          <Strong>The product is not the same.</Strong>{" "}iPad is a real layout
          with its own price, or iPhone is the only version you monetize.
        </LI>
        <LI>
          <Strong>The page converts differently.</Strong>{" "}Tap-through rate or
          install rate on one device stays worse after a fair sample. See{" "}
          <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
            taps versus installs
          </A>
          .
        </LI>
        <LI>
          <Strong>Revenue, not taps, diverges.</Strong>{" "}One device installs
          cheaply and does not subscribe. Judge that in{" "}
          <A href="https://appskale.ai/">AppSkale</A>, not on CPI alone.
        </LI>
      </UL>

      <H2>How to split without losing the plot</H2>
      <OL>
        <LI>
          Copy the ad group. Change only the device and, if you must, the bid.
        </LI>
        <LI>
          Keep the same keywords and the same storefront so the comparison is
          the device. See{" "}
          <A href="/blog/ad-groups-vs-campaigns-apple-search-ads">
            ad groups vs campaigns
          </A>
          .
        </LI>
        <LI>
          Do not also change the paywall or the product page that week.
        </LI>
        <LI>
          Give it a full trial cycle before you call one device the winner.
          See{" "}
          <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>.
        </LI>
      </OL>

      <H2>Where to go next</H2>
      <P>
        Start on both devices. Split when iPhone and iPad stop being the same
        customer. A separate bid is a response to revenue, not a setup step.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/asa-customer-types-new-vs-returning">
          new vs returning users
        </A>
        ,{" "}
        <A href="/blog/max-cpt-bidding-apple-search-ads">max CPT bidding</A>
        , and{" "}
        <A href="/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat">
          ROAS with RevenueCat
        </A>
        .
      </P>
    </>
  );
}
