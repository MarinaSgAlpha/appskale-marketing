import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsReportingDelayBody() {
  return (
    <>
      <P>
        The Campaigns dashboard opens on the last seven days and leaves today
        out. A campaign you turned on this morning can show nothing for a day
        or two. That empty chart is the default view and a new campaign
        gathering data, not proof the keyword failed.
      </P>

      <H2>What Apple actually delays</H2>
      <UL>
        <LI>
          <Strong>A new campaign.</Strong>{" "}
          Apple says performance data may take 24 to 48 hours to gather after
          you activate it, and recommends letting it run several days before
          major changes.
        </LI>
        <LI>
          <Strong>The default date range.</Strong>{" "}
          Last seven days excludes the current day. Pick Today if you want
          the current day. Do not treat a quiet morning on that view as a
          dead account. See{" "}
          <A href="/blog/apple-search-ads-suddenly-stopped-spending">
            a campaign that suddenly stopped
          </A>
          .
        </LI>
        <LI>
          <Strong>Long ranges.</Strong>{" "}
          On the Charts dashboard, more than 30 days can only be viewed by
          week. A single bad Tuesday disappears into the week.
        </LI>
        <LI>
          <Strong>The clock.</Strong>{" "}
          Metrics use the time zone on the Apple Ads account. Billing history
          is easier to match in UTC, from the time zone menu in the footer.
          Search terms, age, gender, and location reports are not available
          in UTC. See{" "}
          <A href="/blog/apple-search-ads-dayparting">dayparting</A>.
        </LI>
      </UL>

      <H2>What to change, and when</H2>
      <OL>
        <LI>
          If the campaign is under two days old and spend is zero, check
          delivery settings before you rewrite the keyword list. See{" "}
          <A href="/blog/apple-search-ads-campaign-not-spending">
            a campaign that is not spending
          </A>
          .
        </LI>
        <LI>
          Leave bids alone until the date range includes full days. A partial
          day is not a ROAS result.
        </LI>
        <LI>
          Judge a keyword on the window you already use for trials, not on
          the hour the chart updated. See{" "}
          <A href="/blog/how-long-run-asa-keyword-before-deciding">
            how long to run a keyword
          </A>
          .
        </LI>
        <LI>
          A product-page edit is a separate lag: up to two hours on the store
          ad, up to 24 hours in the account preview. See{" "}
          <A href="/blog/changing-app-store-metadata-while-apple-search-ads-run">
            changing the page while ads run
          </A>
          .
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        still needs those installs to exist before keyword revenue means
        anything. Waiting for Apple&rsquo;s report is part of waiting for the
        trial.
      </P>

      <H2>Where to go next</H2>
      <P>
        Select the date on purpose. Give a new campaign the 24 to 48 hours
        Apple names, then several full days, before you call a keyword a
        failure or a win.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>,{" "}
        <A href="/blog/trial-started-roas-didnt-move">
          trial started, ROAS didn&rsquo;t move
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
