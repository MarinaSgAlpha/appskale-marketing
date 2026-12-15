import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsLocationTargetingBody() {
  return (
    <>
      <P>
        An ad group reaches everyone in the countries on its campaign, unless
        you narrow location. Apple only offers that narrowing inside a fixed
        list of storefronts, including the United States and the United
        Kingdom. A campaign that already runs in more than one country cannot
        use it.
      </P>
      <P>
        The control is for an app that genuinely cannot serve the rest of the
        country. A food delivery area. A business licensed in one city. It is
        a poor way to guess which city has better subscribers.
      </P>

      <H2>What the setting changes</H2>
      <UL>
        <LI>
          <Strong>It cuts impressions.</Strong>{" "}
          Any audience edit does. Location is one more cut, on top of device,
          customer type, or age. See{" "}
          <A href="/blog/apple-search-ads-all-eligible-users">
            all eligible users
          </A>
          .
        </LI>
        <LI>
          <Strong>It does not split reporting by city.</Strong>{" "}
          You still read the campaign&rsquo;s country. If two cities need
          different bids, this checkbox will not give you two rows of revenue.
        </LI>
        <LI>
          <Strong>It is unavailable on a multi-country campaign.</Strong>{" "}
          Split the storefront first if you truly need a local radius. See{" "}
          <A href="/blog/when-to-split-asa-by-country">
            splitting by country
          </A>
          .
        </LI>
      </UL>

      <H2>Leave it alone for a normal subscription app</H2>
      <P>
        If the app works for anyone in the United States, run the United
        States. A city filter makes the keyword sample smaller before you
        know which searches pay. Zero impressions after a location edit are
        often the fence, not a dead keyword. See{" "}
        <A href="/blog/apple-search-ads-campaign-not-spending">
          a campaign that is not spending
        </A>
        .
      </P>
      <P>
        Use it when showing the ad outside your service area would buy taps
        you cannot fulfill. Then keep a separate campaign, without the fence,
        only if the rest of the country is actually a market.
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows keyword revenue for the storefront you bought. It cannot repair
        a campaign that never entered auctions outside one city.
      </P>

      <H2>Where to go next</H2>
      <P>
        Target a place when the product only works there. For everyone else,
        the country on the campaign is the audience. Split countries when
        their revenue diverges, not when a city sounds expensive.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-roas-by-country">ROAS by country</A>,{" "}
        <A href="/blog/apple-search-ads-age-and-gender-targeting">
          age and gender
        </A>
        , and{" "}
        <A href="/blog/apple-search-ads-dayparting">dayparting</A>.
      </P>
    </>
  );
}
