import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsAllEligibleUsersBody() {
  return (
    <>
      <P>
        A new ad group reaches all eligible users. Apple&rsquo;s audience
        controls sit on the ad group: device, customer type, age, gender, and
        location. Each one you turn on narrows who can see the ad and cuts
        impressions.
      </P>
      <P>
        If you narrow a campaign, Apple recommends also keeping a campaign
        that still reaches all eligible users. A small account that only runs
        the narrow version often learns nothing.
      </P>

      <H2>What each cut actually removes</H2>
      <UL>
        <LI>
          <Strong>Age or gender.</Strong>{" "}
          Only people with Personalized Ads on. Most search volume is outside
          that. See{" "}
          <A href="/blog/apple-search-ads-age-and-gender-targeting">
            age and gender
          </A>
          .
        </LI>
        <LI>
          <Strong>New users.</Strong>{" "}
          Aimed at first-time downloads, and leaky. See{" "}
          <A href="/blog/asa-customer-types-new-vs-returning">
            new vs returning
          </A>
          .
        </LI>
        <LI>
          <Strong>iPhone only.</Strong>{" "}
          Drops iPad. Apple may still show that ad group on iPod touch. See{" "}
          <A href="/blog/apple-search-ads-iphone-vs-ipad">iPhone vs iPad</A>.
        </LI>
        <LI>
          <Strong>A city or region.</Strong>{" "}
          Only in some countries, and not on a multi-country campaign. See{" "}
          <A href="/blog/apple-search-ads-location-targeting">
            location targeting
          </A>
          .
        </LI>
      </UL>

      <H2>How to narrow without going dark</H2>
      <OL>
        <LI>
          Leave the campaign that already has search terms on all eligible
          users.
        </LI>
        <LI>
          Put one change in a separate campaign with its own daily budget, so
          you can pause the test without pausing the account.
        </LI>
        <LI>
          Stack a second filter only after the first one still spends and
          still pays.
        </LI>
        <LI>
          If impressions fall to zero the day you edit the audience, undo the
          audience before you raise the bid. See{" "}
          <A href="/blog/apple-search-ads-campaign-not-spending">
            a campaign that is not spending
          </A>
          .
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        needs those impressions to become installs before keyword revenue
        means anything. A fully filtered ad group can look like a tracking
        failure when it is just a tiny audience.
      </P>

      <H2>Where to go next</H2>
      <P>
        Keep one search campaign open to everyone the storefront allows.
        Test a narrower audience beside it, with its own budget, and only
        one change at a time.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-one-campaign-one-placement">
          one campaign, one placement
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-relevance">relevance</A>, and{" "}
        <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>.
      </P>
    </>
  );
}
