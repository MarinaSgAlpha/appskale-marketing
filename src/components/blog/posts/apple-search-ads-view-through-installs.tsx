import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsViewThroughInstallsBody() {
  return (
    <>
      <P>
        Someone saw your ad, did not tap it, and installed later. Apple can
        count that as a view-through install. It is a real column. It is a
        bad reason to keep a keyword that nobody chooses.
      </P>
      <P>
        Tap-through installs are people who tapped the ad and downloaded
        within 30 days, including redownloads. View-through installs are
        people who saw the ad, did not tap, and downloaded within one day.
      </P>

      <H2>Why the total column flatters you</H2>
      <P>
        Total installs add the view-throughs to the tap-throughs. A keyword
        can look alive because people who were going to download you anyway
        happened to see the ad on the way. That is not the same as the ad
        winning the search.
      </P>
      <P>
        Read tap-through rate and tap-through conversion rate first. If those
        are empty, view-throughs do not rescue the keyword. See{" "}
        <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
          taps versus installs
        </A>
        .
      </P>

      <H2>When a view-through is still information</H2>
      <UL>
        <LI>
          <Strong>Brand terms.</Strong>{" "}People often see your name and open
          the page without tapping the ad. A view-through there can be demand
          you already own. Still defend the name with Exact. See{" "}
          <A href="/blog/brand-vs-category-keywords-first-500">
            brand vs category
          </A>
          .
        </LI>
        <LI>
          <Strong>A one-day window.</Strong>{" "}Apple&rsquo;s view-through count
          stops at one day. It is not a week of &ldquo;influenced&rdquo;
          installs. Do not stretch it into a story the report does not tell.
        </LI>
        <LI>
          <Strong>Not a bid signal by itself.</Strong>{" "}Raising max CPT to
          buy more impressions, so more people might install without tapping,
          is how a small budget disappears. See{" "}
          <A href="/blog/max-cpt-bidding-apple-search-ads">max CPT bidding</A>
          .
        </LI>
      </UL>

      <H2>What to optimize instead</H2>
      <OL>
        <LI>
          Keep or pause on taps, tap-through installs, and revenue after the
          trial window. See{" "}
          <A href="/blog/trial-started-roas-didnt-move">
            trial started, ROAS didn&rsquo;t move
          </A>
          .
        </LI>
        <LI>
          Treat a keyword with spend, no taps, and a handful of view-throughs
          as a relevance or creative problem, not a hidden winner.
        </LI>
        <LI>
          Do not add view-through installs into CPI and then call the keyword
          cheap. CPI from tap-through installs is already a weak goal. See{" "}
          <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>.
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}ties the keyword to
        subscription revenue. A view-through that never becomes a subscriber
        is a footnote, not a scale decision.
      </P>

      <H2>Where to go next</H2>
      <P>
        View-throughs tell you the ad was on screen. Taps tell you someone
        chose it. Revenue tells you the choice was worth paying for. Scale
        the last of those.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-impression-share">impression share</A>
        ,{" "}
        <A href="/blog/how-to-track-apple-search-ads-conversions-complete-2026-guide">
          conversion tracking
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
