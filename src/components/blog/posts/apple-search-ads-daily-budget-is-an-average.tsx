import {
  A,
  H2,
  LI,
  P,
  Strong,
  UL,
} from "@/components/blog/Prose";

export function AppleSearchAdsDailyBudgetIsAnAverageBody() {
  return (
    <>
      <P>
        Apple&rsquo;s daily budget is the average you want to spend per day
        across a month. On a busy day the campaign can spend more than that
        number. The limit is the month: daily budget times 30.4, which is
        Apple&rsquo;s average month length.
      </P>
      <P>
        A $100 daily budget can pass $100 on a Tuesday. Apple&rsquo;s own
        example puts the monthly ceiling at $3,040. It should not keep
        spending past that for the month.
      </P>

      <H2>What actually stops the spend</H2>
      <UL>
        <LI>
          <Strong>The monthly multiple.</Strong>{" "}
          No end date means the campaign starts a new month against the same
          daily budget. Pause, remove, or an end date is what stops that. An
          end date caps spend at the number of campaign days times the daily
          budget.
        </LI>
        <LI>
          <Strong>A cut below today&rsquo;s spend.</Strong>{" "}
          Lowering the budget under the amount already spent today stops
          serving until the next day. The change itself usually lands the
          same day.
        </LI>
        <LI>
          <Strong>A bid that does not fit.</Strong>{" "}
          Apple requires the bid to be lower than the daily budget. A ceiling
          under the bid is a delivery problem, not a savings plan. See{" "}
          <A href="/blog/apple-search-ads-campaign-not-spending">
            a campaign that is not spending
          </A>
          .
        </LI>
      </UL>
      <P>
        Campaigns that used a lifetime budget were paused in June 2026.
        Campaigns that had both a lifetime budget and a daily budget were
        switched to the daily budget only.
      </P>

      <H2>How to change it mid-month</H2>
      <P>
        Raising the number on the 15th does not grant a fresh 30.4 days at
        the new amount. Apple prorates the rest of the month. Read the new
        monthly ceiling before you tell yourself the higher budget is
        &ldquo;only for this week.&rdquo;
      </P>
      <P>
        Spend over the daily figure on one day is allowed. Spend over the
        monthly multiple is the signal to look at bids and keywords, not to
        assume the dashboard broke. See{" "}
        <A href="/blog/raise-budget-vs-raise-bids-apple-search-ads">
          raise the budget or the bid
        </A>{" "}
        and{" "}
        <A href="/blog/apple-search-ads-daily-budget">
          how large a daily budget to set
        </A>
        .
      </P>
      <P>
        <A href="https://appskale.ai/">AppSkale</A>{" "}
        shows whether the extra taps on a heavy day produced RevenueCat
        revenue. The budget rule only tells you the month has room.
      </P>

      <H2>Where to go next</H2>
      <P>
        Set the daily budget as a monthly pace you can pay. Expect individual
        days to run hot. Judge the keyword on revenue before you treat one
        expensive day as a broken cap.
      </P>
      <P>
        Related:{" "}
        <A href="/blog/apple-search-ads-reporting-delay">
          why today&rsquo;s numbers are incomplete
        </A>
        ,{" "}
        <A href="/blog/apple-search-ads-suddenly-stopped-spending">
          a campaign that suddenly stopped
        </A>
        , and{" "}
        <A href="/blog/weekly-apple-search-ads-review">a weekly review</A>.
      </P>
    </>
  );
}
