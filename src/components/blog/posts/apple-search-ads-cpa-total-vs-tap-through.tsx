import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsCpaTotalVsTapThroughBody() {
  return (
    <>
      <P>
        Avg CPA (Tap-Through) is your spend divided by installs from taps.
        Avg CPA (Total) is the same spend divided by installs from taps and
        from views. The total number is smaller whenever someone installed
        after only seeing the ad.
      </P>
      <P>
        Sorting by the total CPA makes a keyword look cheaper than the taps
        you paid for.
      </P>

      <H2>The two rates do the same thing</H2>
      <UL>
        <LI>
          <Strong>CR (Tap-Through)</Strong>{" "}
          is tap-through installs divided by taps.
        </LI>
        <LI>
          <Strong>CR (Total)</Strong>{" "}
          puts view-through installs in the numerator and still divides by
          taps. A keyword with few taps and a pile of view-throughs can show
          a conversion rate that no product page could earn.
        </LI>
      </UL>
      <P>
        View-through installs are real, and they use a one-day window. They
        are a bad reason to raise a bid. The windows are in{" "}
        <A href="/blog/apple-search-ads-view-through-installs">
          view-through installs
        </A>
        .
      </P>

      <H2>Which column to keep on screen</H2>
      <P>
        Decide from tap-through CPA, tap-through conversion rate, and
        revenue. Hide the total CPA while you are choosing what to scale. A
        keyword that only looks efficient after the views are added has not
        been chosen by anyone. See{" "}
        <A href="/blog/apple-search-ads-ttr-vs-conversion-rate">
          taps versus installs
        </A>{" "}
        and{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>.
      </P>
      <P>
        Brand terms are the exception to notice, not to scale from. People
        often see your name and download without tapping. That view-through
        can be demand you already had. Defend the name with Exact, and still
        judge it on revenue. See{" "}
        <A href="/blog/brand-vs-category-keywords-first-500">
          brand vs category
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        compares keyword spend with RevenueCat revenue. That check does not
        get cheaper because Apple&rsquo;s total CPA dropped.
      </P>

      <H2>Where to go next</H2>
      <P>
        Keep tap-through CPA on the screen when you sort. Use the total
        column as a footnote. Scale a keyword when the taps, and the
        subscribers after those taps, pay for themselves.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-install-is-a-download">
          an install is a download
        </A>
        ,{" "}
        <A href="/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat">
          ROAS with RevenueCat
        </A>
        , and{" "}
        <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>.
      </P>
    </>
  );
}
