import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsRedownloadsBody() {
  return (
    <>
      <P>
        Apple&rsquo;s Installs column is two different people. A new download
        is someone who has never had your app. A redownload is someone who
        had it, deleted it, and installed it again, on the same device or
        another one. Both sit inside tap-through installs.
      </P>
      <P>
        A cheap CPI can be former users coming back. That is not the same as
        a keyword that finds new subscribers.
      </P>

      <H2>Read the split, not the total</H2>
      <P>
        On the Campaigns dashboard, Installs (Tap-Through) is new downloads
        plus redownloads from people who tapped the ad, inside a 30-day
        window. New Downloads and Redownloads are their own columns. If you
        only sort by installs, a brand term full of returning users looks
        like your best acquisition keyword.
      </P>
      <UL>
        <LI>
          <Strong>New Downloads (Tap-Through).</Strong>{" "}
          First-time downloads after a tap. This is the column that should
          feed a paywall you have not shown them before.
        </LI>
        <LI>
          <Strong>Redownloads (Tap-Through).</Strong>{" "}
          They already had the app. They may already have churned, already
          paid, or already decided the product was not for them.
        </LI>
        <LI>
          <Strong>View-through redownloads.</Strong>{" "}
          Someone saw the ad, did not tap, and reinstalled within one day.
          Leave those out of a scale decision. See{" "}
          <A href="/blog/apple-search-ads-view-through-installs">
            view-through installs
          </A>
          .
        </LI>
      </UL>

      <H2>What a redownload is worth</H2>
      <P>
        Sometimes it is worth a lot. A lapsed subscriber who reinstalls and
        pays again is a real return. Sometimes it is a tap you bought to
        reopen an app they still had on another device, and the Open button
        was the whole story. Apple&rsquo;s install count cannot tell those
        apart. Revenue can. See{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A> and{" "}
        <A href="/blog/asa-cpi-great-paywall-conversion-terrible">
          a great CPI and a bad paywall
        </A>
        .
      </P>
      <P>
        If redownloads dominate a keyword, decide whether you meant to buy
        them. Returning users is a customer-type setting for that job. New
        users is leaky, so a few redownloads can still appear there. The
        setting is covered in{" "}
        <A href="/blog/asa-customer-types-new-vs-returning">
          new vs returning
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        puts keyword spend next to RevenueCat revenue, which is the check
        the install total does not do. A redownload that never pays should
        not keep the bid that a new subscriber earned.
      </P>

      <H2>Where to go next</H2>
      <P>
        Sort keywords by new downloads when you are trying to grow. Keep
        redownloads when those people pay again. Do not scale a blended CPI
        that is mostly people who already knew the app.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/brand-vs-category-keywords-first-500">
          brand vs category
        </A>
        ,{" "}
        <A href="/blog/how-to-calculate-apple-search-ads-roas-with-revenuecat">
          ROAS with RevenueCat
        </A>
        , and{" "}
        <A href="/blog/apple-search-ads-keyword-audit">a keyword audit</A>.
      </P>
    </>
  );
}
