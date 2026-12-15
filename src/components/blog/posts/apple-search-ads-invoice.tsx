import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsInvoiceBody() {
  return (
    <>
      <P>
        An Apple Ads invoice lists each campaign by name, region, and ad
        model. The model tells you whether the line is taps or installs, and
        which placement you bought. Match that name to the campaign in the
        dashboard before you decide the bill is wrong.
      </P>

      <H2>The five ad models</H2>
      <UL>
        <LI>
          <Strong>CPI-KW.</Strong>{" "}
          Cost per install, search results, Apple Ads Basic only.
        </LI>
        <LI>
          <Strong>CPT-KW.</Strong>{" "}
          Cost per tap, search results, Apple Ads Advanced.
        </LI>
        <LI>
          <Strong>CPT-ST.</Strong>{" "}
          Cost per tap on the Search tab.
        </LI>
        <LI>
          <Strong>CPT-TT.</Strong>{" "}
          Cost per tap on the Today tab.
        </LI>
        <LI>
          <Strong>CPT-WB.</Strong>{" "}
          Cost per tap on product pages while someone is browsing.
        </LI>
      </UL>
      <P>
        Units follow the model. A CPT line counts taps. A Basic CPI line
        counts installs. See{" "}
        <A href="/blog/apple-ads-basic-vs-advanced">Basic vs Advanced</A> and{" "}
        <A href="/blog/cpt-vs-cpi-apple-search-ads">CPT vs CPI</A>.
      </P>

      <H2>What else is on the charge</H2>
      <P>
        Advanced lines include a campaign ID and the campaign name. Basic
        lines use an app promotion ID, plus the app name and app ID. Region
        is the countries on that campaign. Spend amount and invoiced amount
        are both shown by campaign and region. Read those two figures off the
        invoice rather than assuming they are the same number.
      </P>
      <P>
        A Search tab or Today tab test should appear as its own campaign. If
        those taps are mixed into a search campaign&rsquo;s name, the
        structure is the problem. One placement per campaign keeps the
        invoice readable. See{" "}
        <A href="/blog/apple-search-ads-one-campaign-one-placement">
          one campaign, one placement
        </A>
        .
      </P>
      <P>
        The invoice is what Apple billed. It is not keyword revenue.{" "}
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        puts the search spend next to RevenueCat. Use the invoice to see
        which campaign and which country created the charge.
      </P>

      <H2>Where to go next</H2>
      <P>
        Find the campaign name, the region, and the ad model. Then open that
        campaign. A surprising bill is usually a placement or a country you
        forgot was still running.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-daily-budget-is-an-average">
          the daily budget
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-product-page-categories">
          product-page categories
        </A>
        , and{" "}
        <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>.
      </P>
    </>
  );
}
