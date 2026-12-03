import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsInstallIsADownloadBody() {
  return (
    <>
      <P>
        Apple Ads counts an install when the App Store records a download
        after the ad. A tap-through download counts for 30 days. A
        view-through download counts for one day. Opening the app is a later
        event, and Apple&rsquo;s install column does not wait for it.
      </P>
      <P>
        A measurement partner usually counts the first open. That is why a
        keyword can show installs in Apple Ads and nothing yet in RevenueCat.
      </P>

      <H2>The two clocks</H2>
      <UL>
        <LI>
          <Strong>Apple&rsquo;s download.</Strong>{" "}
          Includes new downloads and redownloads. Both sit inside Installs.
          See{" "}
          <A href="/blog/apple-search-ads-redownloads">redownloads</A> and{" "}
          <A href="/blog/apple-search-ads-view-through-installs">
            view-through installs
          </A>
          .
        </LI>
        <LI>
          <Strong>The first open.</Strong>{" "}
          This is what a subscription SDK can see. Someone who downloads and
          never launches is an Apple install with no trial, no paywall, and
          no revenue.
        </LI>
        <LI>
          <Strong>The windows differ.</Strong>{" "}
          Apple holds a tap-through download for 30 days. A partner&rsquo;s
          window for an open can be shorter, and some partners treat
          redownloads differently. The two reports will not match line for
          line.
        </LI>
      </UL>

      <H2>How to read a gap</H2>
      <P>
        A small gap is normal. Downloads that never open, redownloads Apple
        counted and your SDK folded into an existing user, and view-throughs
        you are not using for decisions will all do it.
      </P>
      <P>
        A keyword with many Apple installs and no opens after a full trial
        window is a different problem. The store accepted the download. The
        app did not get a session. Fix the page or the first-run experience
        before you raise the bid. See{" "}
        <A href="/blog/asa-cpi-great-paywall-conversion-terrible">
          a great CPI and a bad paywall
        </A>
        .
      </P>
      <P>
        Give the download time to become an open, and the open time to become
        a trial, before you pause on a one-day mismatch. See{" "}
        <A href="/blog/apple-search-ads-reporting-delay">
          reporting delay
        </A>{" "}
        and{" "}
        <A href="/blog/how-long-run-asa-keyword-before-deciding">
          how long to run a keyword
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        lines Apple Ads spend up with RevenueCat revenue, which starts at the
        events after the open. Use Apple&rsquo;s install count to see who
        downloaded. Use revenue to see who was worth it.
      </P>

      <H2>Where to go next</H2>
      <P>
        Expect Apple&rsquo;s install number to be larger than the number of
        people who opened the app. Decide from the open and the payment, not
        from making the two dashboards agree.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/how-to-track-apple-search-ads-conversions-complete-2026-guide">
          tracking Apple Search Ads conversions
        </A>
        ,{" "}
        <A href="/blog/trial-started-roas-didnt-move">
          trial started, ROAS didn&rsquo;t move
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
