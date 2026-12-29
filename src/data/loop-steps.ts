// The four steps of the Ube loop. The hero's wheel, the "How Ube works"
// overview and the step-by-step bands all read them from here, so a step's
// name, number and anchor stay the same everywhere.
export const loopSteps = [
  {
    id: "understand",
    num: "01",
    label: "Understand",
    summary: {
      rest: "your customers",
      body: "Describe who you’re for in plain words. Ube turns it into a go-to-market playbook and targeting every ad network understands.",
    },
    title: "Start with who you’re for, in your own words.",
    body: "No targeting menus. Write a customer profile the way you’d explain it to a friend, and Ube makes the facts explicit for every network.",
    points: [
      "A GTM Playbook written for your app",
      "Customer profiles that become Meta and Google audiences",
      "Connects to GitHub and your ad accounts in minutes",
    ],
    screens: "Customer Profiles · Playbook",
  },
  {
    id: "create",
    num: "02",
    label: "Create",
    summary: {
      rest: "the ads",
      body: "Ube briefs, produces and scores new creative in batches, so you always know which ideas are worth paying to run.",
    },
    title: "A steady supply of ads, scored before you spend.",
    body: "Pick a brief Ube suggests or write your own. Ube produces the batch in every format, then gives each ad an Ube Score so the best ideas go first.",
    points: [
      "Ad briefs drawn from your playbook and your competitors",
      "Every size, from square to 9:16",
      "An Ube Score on every creative",
    ],
    screens: "Creatives · Create · Library",
  },
  {
    id: "launch",
    num: "03",
    label: "Launch",
    summary: {
      rest: "where they work",
      body: "Campaigns go out across Meta, Google and TikTok. Ube watches them and flags what needs you, before it costs you.",
    },
    title: "Runs your campaigns, and tells you only what needs you.",
    body: "Ube places the ads where your customers are and keeps watching. When something needs a human, it shows up as a clear notice with a due date.",
    points: [
      "Meta, Google and TikTok from one place",
      "Notices that say exactly what to fix",
      "Live activity, so you can see the work happen",
    ],
    screens: "Campaigns · Notices · Activity",
  },
  {
    id: "learn",
    num: "04",
    label: "Learn",
    summary: {
      rest: "what paid off",
      body: "Revenue, retention and return on ad spend, in plain sentences. What worked feeds the next turn of the loop.",
    },
    title: "See what the ads bought, in plain sentences.",
    body: "Revenue, retention and lifetime value, side by side with what you spent. No dashboard to build, no SQL. Every answer feeds the next turn of the loop.",
    points: [
      "Revenue split between ads and organic",
      "Retention and LTV to CAC, explained",
      "What worked goes straight back into Understand",
    ],
    screens: "Overview",
  },
] as const

export type LoopStep = (typeof loopSteps)[number]
