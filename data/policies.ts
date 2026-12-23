/**
 * Proposed wording. The studio's original policy contradicts itself on the two-hour window, so the owner
 * should approve this version. Until `ownerApproved` is true, the page stays out of search results.
 */
export const cancellationPolicy = {
  ownerApproved: false,
  intro: "We value the time of every client and every talented artist at Members Only Hair Studio.",
  rules: [
    { term: "Two hours or more before", detail: "Appointments canceled or rescheduled at least two hours before the scheduled appointment time will not be subject to a cancellation fee." },
    { term: "Less than two hours before", detail: "Late cancellations may be charged 100% of the scheduled service price. If you are unable to attend, please provide at least two hours' advance notice." },
    { term: "Missed appointments", detail: "Missed appointments may be charged 100% of the scheduled service price." },
  ],
  courtesy: "As a courtesy, please contact our studio if your plans change.",
  thanks: "Thank you for respecting our artists and helping us provide an exceptional experience for every client.",
};
