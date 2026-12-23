// "Find the right plan for you" on the homepage: a link to every program
// page, in the words people search for. Shown by GoalLinks and, word for
// word, in the crawler-readable HTML (seo/build.js). These pages were only
// linked from the footer, and in Dec 2026 Google still hadn't crawled the
// first two — links from the homepage are what tell it they matter.
export const goalLinks = [
  {
    to: "/online-diet-plan",
    title: "Online diet plan",
    desc: "Made by a dietitian from the food you cook at home.",
  },
  {
    to: "/online-workout-classes",
    title: "Online workout classes",
    desc: "Join from home, with female trainers, six days a week.",
  },
  {
    to: "/home-workout-for-women",
    title: "Home workouts for women",
    desc: "A different workout every day. No gym needed.",
  },
  {
    to: "/pcos-diet-plan",
    title: "PCOS and thyroid diet plan",
    desc: "Built around your diagnosis and your own meals.",
  },
  {
    to: "/postpartum-weight-loss",
    title: "Weight loss after pregnancy",
    desc: "A plan that fits around you and your baby.",
  },
  {
    to: "/menopause-weight-loss",
    title: "Menopause weight loss",
    desc: "Food and movement for women over 40 and 50.",
  },
];
