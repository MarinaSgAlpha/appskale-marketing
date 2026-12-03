import {
  A,
  H2,
  LI,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsMatchTypeCantChangeBody() {
  return (
    <>
      <P>
        New keywords in Apple Ads default to Broad match. After you save one,
        the match type is fixed. Switching it means pausing that keyword and
        adding it again with the other type selected.
      </P>
      <P>
        The new row starts with empty history. The paused row keeps the old
        spend. They are not one keyword with a setting flipped.
      </P>

      <H2>What you are actually changing</H2>
      <UL>
        <LI>
          <Strong>Broad is the default for keywords you add.</Strong>{" "}
          It can match related searches, not only the words you typed. See{" "}
          <A href="/blog/exact-vs-broad-match-apple-search-ads">
            Exact vs Broad
          </A>
          .
        </LI>
        <LI>
          <Strong>Exact is tighter, and still not literal.</Strong>{" "}
          Apple can include misspellings, plurals, rearranged words,
          translations, and other close variants. Brackets, as in [keyword],
          are how you mark Exact when you add it.
        </LI>
        <LI>
          <Strong>Exact is the default for negative keywords.</Strong>{" "}
          An Exact negative blocks that phrase. It does not block a close
          variant or a different word order. See{" "}
          <A href="/blog/apple-search-ads-negative-keywords">
            negative keywords
          </A>
          .
        </LI>
      </UL>

      <H2>How to switch without mixing the story</H2>
      <OL>
        <LI>
          Pause the keyword. Leave it in the account so the old taps stay
          attached to the old match type.
        </LI>
        <LI>
          Add the same text again with the match type you want. Put Exact
          terms in the ad group that already owns that theme.
        </LI>
        <LI>
          Read search terms on the new row before you raise its bid. The old
          Broad history does not prove the Exact version. See{" "}
          <A href="/blog/apple-search-ads-search-terms-report">
            the search terms report
          </A>
          .
        </LI>
        <LI>
          Do not run both rows live unless you mean to. Two live copies split
          delivery. See{" "}
          <A href="/blog/same-keyword-two-apple-search-ads-campaigns">
            the same keyword in two campaigns
          </A>
          .
        </LI>
      </OL>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        can show revenue on each row. After a match-type change, judge the
        new keyword on its own installs and RevenueCat revenue.
      </P>

      <H2>Where to go next</H2>
      <P>
        Add the match type you meant the first time. If you did not, pause
        and re-add. Keep the old row for the record, and give the new row its
        own window before you scale it.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/how-many-keywords-apple-search-ads">
          how many keywords
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-discovery-campaigns">
          discovery campaigns
        </A>
        , and{" "}
        <A href="/blog/pause-vs-lower-bids-apple-search-ads">
          pause vs lower bids
        </A>
        .
      </P>
    </>
  );
}
