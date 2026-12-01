import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function PauseDontRemoveAppleSearchAdsBody() {
  return (
    <>
      <P>
        Pause is reversible. Remove is not. Apple keeps the history of a
        removed campaign, and it will not let you restore or edit that
        campaign. The ads are simply gone.
      </P>
      <P>
        Clean up a messy account by pausing. Delete only something you are
        sure you will never turn on again.
      </P>

      <H2>What each action does</H2>
      <UL>
        <LI>
          <Strong>Pause.</Strong>{" "}
          You can activate the campaign, ad group, or keyword later. Apple
          notes that a paused campaign may still show some ads for a few
          hours, so spend does not always hit zero the minute you click.
        </LI>
        <LI>
          <Strong>Remove.</Strong>{" "}
          Permanent. You can still view and download the old reporting. You
          cannot put the campaign back, change its keywords, or start those
          ads again. The same rule applies to an ad group.
        </LI>
        <LI>
          <Strong>The automatic Maximize Conversions ad group.</Strong>{" "}
          Apple does not let you remove that one. Pause keywords inside it,
          or pause the campaign. See{" "}
          <A href="/blog/manage-bids-vs-maximize-conversions">
            Manage Bids vs Maximize Conversions
          </A>
          .
        </LI>
      </UL>

      <H2>When pause is the whole fix</H2>
      <P>
        A keyword with the wrong intent should be paused, not erased. You may
        want its search-term history next month. Lowering the bid is the
        other option, when the intent might still be right. That choice is
        in{" "}
        <A href="/blog/pause-vs-lower-bids-apple-search-ads">
          pause vs lower bids
        </A>
        .
      </P>
      <P>
        Create new campaigns in a paused state when you are not ready for
        them to spend. If the account has no payment method yet, Apple will
        start a campaign that is left running as soon as a valid payment
        method is added. Pausing at creation stops that.
      </P>
      <P>
        Duplicating is safer than removing and rebuilding. A duplicate can
        start paused so you can check the keywords before it buys a tap. See{" "}
        <A href="/blog/same-keyword-two-apple-search-ads-campaigns">
          the same keyword in two campaigns
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        reads the keyword history you still have. A removed campaign&rsquo;s
        old rows do not help you bid next week. A paused keyword still can.
      </P>

      <H2>Where to go next</H2>
      <P>
        Pause what you might restart. Remove only after you have downloaded
        anything you still want, and only when you accept that the campaign
        cannot come back.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-keyword-audit">a keyword audit</A>,{" "}
        <A href="/blog/ad-groups-vs-campaigns-apple-search-ads">
          ad groups vs campaigns
        </A>
        , and{" "}
        <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>.
      </P>
    </>
  );
}
