import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsOpenButtonBody() {
  return (
    <>
      <P>
        Someone who already has your app on that device sees an Open button
        on the ad. Someone who had it before, but not on this device, sees a
        redownload icon. Advanced bills either one as a tap.
      </P>
      <P>
        An Open tap is not a new download. A brand campaign aimed at
        &ldquo;all users&rdquo; can spend a real share of its budget on
        people who already installed.
      </P>

      <H2>Where those taps show up</H2>
      <UL>
        <LI>
          <Strong>Taps rise, installs do not.</Strong>{" "}
          Conversion rate is installs divided by taps. Open taps pull that
          rate down even when the product page is fine. See{" "}
          <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
            taps versus installs
          </A>
          .
        </LI>
        <LI>
          <Strong>Brand terms collect them first.</Strong>{" "}
          People searching your name often already have the app. See{" "}
          <A href="/blog/brand-vs-category-keywords-first-500">
            brand vs category
          </A>
          .
        </LI>
        <LI>
          <Strong>Redownloads are the other column.</Strong>{" "}
          A redownload is a real install after a delete, or on another
          device. Open is the case where the app is already on the device in
          front of them. See{" "}
          <A href="/blog/apple-search-ads-redownloads">redownloads</A>.
        </LI>
      </UL>

      <H2>What to do with them</H2>
      <P>
        All users is the default, and it includes current customers. That is
        reasonable on a few Exact category terms while you are learning. It
        is expensive as the only setting on a brand ad group that already
        converts. Returning users is the setting for people you want back.
        New users is the setting when the job is first-time downloads, and it
        is leaky. See{" "}
        <A href="/blog/asa-customer-types-new-vs-returning">
          new vs returning
        </A>
        .
      </P>
      <P>
        Do not pause a brand keyword only because install rate looks weak. An
        Open can still become a renewal if they launch and pay. Check revenue
        before you cut it. Basic is different: it prices search results by
        install, so an Open that never downloads is not the same charge. See{" "}
        <A href="/blog/apple-ads-basic-vs-advanced">Basic vs Advanced</A>.
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows whether those brand taps produced RevenueCat revenue. The ads
        account will only show that the tap was cheap and the install was
        missing.
      </P>

      <H2>Where to go next</H2>
      <P>
        Treat Open taps as taps you paid for from people who already had the
        app. Keep them when they pay. Stop buying them on purpose when a
        first-time download is the goal.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>,{" "}
        <A href="/blog/apple-search-ads-search-terms-report">
          the search terms report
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
