import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsSearchPopularityBody() {
  return (
    <>
      <P>
        Search popularity is a score from 1 to 5. Five means the keyword is
        among the most searched, relative to other keywords. It is not a
        search volume, and it is not a reason to raise your bid.
      </P>
      <P>
        Apple shows it in the keyword suggestion tool and on the
        Recommendations page. The job of the score is to tell you which
        terms people actually type. Your job is to decide which of those
        terms your app can answer.
      </P>

      <H2>What a 5 is allowed to mean</H2>
      <UL>
        <LI>
          <Strong>More people search it than a 1.</Strong>{" "}
          That is the whole scale. A 5 can still be the wrong product, the
          wrong country, or a head term you cannot afford.
        </LI>
        <LI>
          <Strong>Relevance still gates the auction.</Strong>{" "}
          A popular query your app does not match will not show the ad, no
          matter the bid. See{" "}
          <A href="/blog/apple-search-ads-campaign-not-spending">
            a campaign that is not spending
          </A>
          .
        </LI>
        <LI>
          <Strong>A 1 can be the better keyword.</Strong>{" "}
          A specific Exact term with a low score often converts better than
          a famous category word, because the person described the job. See{" "}
          <A href="/blog/how-many-keywords-apple-search-ads">
            how many keywords
          </A>
          .
        </LI>
      </UL>

      <H2>How to use the score</H2>
      <P>
        Glance at it when you are choosing what to test. Prefer a relevant 4
        or 5 over a relevant 1 if you can only afford a few Exact terms and
        you want enough impressions to learn. Skip a 5 that is a competitor&rsquo;s
        brand, a different job, or a word so broad that Search Match would
        have found the junk for you. See{" "}
        <A href="/blog/competitor-keywords-apple-search-ads">
          competitor keywords
        </A>{" "}
        and{" "}
        <A href="/blog/exact-vs-broad-match-apple-search-ads">
          Exact vs Broad
        </A>
        .
      </P>
      <P>
        Do not copy the recommended max CPT that sits next to a popular
        keyword just because the score is high. That number is a separate
        suggestion. See{" "}
        <A href="/blog/apple-search-ads-suggested-bid">
          the suggested bid
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        is the later check: after the popular keyword spends, keyword revenue
        tells you whether the searches were your customers.
      </P>

      <H2>Where to go next</H2>
      <P>
        Use 1 to 5 to avoid bidding on words nobody searches. Use your
        product, and then revenue, to avoid bidding on words everybody
        searches for someone else.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/brand-vs-category-keywords-first-500">
          brand vs category
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-discovery-campaigns">
          discovery campaigns
        </A>
        , and{" "}
        <A href="/blog/apple-search-ads-recommendations">
          Apple&rsquo;s Recommendations page
        </A>
        .
      </P>
    </>
  );
}
