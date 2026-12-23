// Text of /calorie-calculator — shown on the page and, word for word, in the
// crawler-readable HTML and FAQPage data (seo/build.js).

export const calculatorTitle = "Calorie and BMI Calculator for Women";

export const calculatorIntro =
  "Find out how many calories you need a day to keep your weight or lose it, and check your BMI. It's free, made for women, and works in any country.";

export const calculatorSections = [
  {
    heading: "How your calories are worked out",
    paragraphs: [
      "The calculator uses the Mifflin-St Jeor equation for women: 10 × weight in kg, plus 6.25 × height in cm, minus 5 × age, minus 161. That gives the energy your body uses at rest, which is then multiplied by how active you are.",
      "To lose weight, it takes 500 calories off that daily figure, which works out at roughly half a kilo a week for many women. It never suggests less than 1,200 calories a day, because eating below that needs medical supervision.",
    ],
  },
  {
    heading: "Why some women have lower BMI limits",
    paragraphs: [
      "People from South Asian, Middle Eastern, Chinese, other Asian, Black African and African-Caribbean backgrounds tend to develop problems such as type 2 diabetes at a lower weight. For these groups, health guidance counts a BMI of 23 as overweight and 27.5 as obese, instead of 25 and 30.",
      "BMI is only a guide. It can't tell muscle from fat, and it isn't meant for use in pregnancy.",
    ],
  },
  {
    heading: "Turning the number into meals",
    paragraphs: [
      "A calorie target only helps if you know what it looks like on a plate. As a rough guide, a slice of wholegrain bread is about 80 calories, a cup of cooked rice about 205, and a tablespoon of cooking oil about 120.",
    ],
    links: [
      ["See the food calorie chart", "/blog/food-calorie-chart"],
      ["Follow a 7-day meal plan", "/blog/7-day-weight-loss-meal-plan-women"],
      ["Get a plan made by a dietitian", "/online-diet-plan"],
    ],
  },
];

export const calculatorSources = ["nhsObesity", "niceBmi"];

// As on the guides: set only once she has read the current text.
export const calculatorReview = { reviewedBy: "sobia-sadia", reviewed: "2026-12-23" };

export const calculatorFaqs = [
  {
    q: "How many calories should a woman eat to lose weight?",
    a: "It depends on your age, height, weight and activity. A common approach is to eat about 500 calories a day less than your body uses, without going below 1,200 unless a doctor is supervising you.",
  },
  {
    q: "Can I use this while pregnant or breastfeeding?",
    a: "Not for a weight loss target. Your body needs extra energy, so tick the box and the calculator won't suggest eating less. Ask your doctor or dietitian for advice that suits you.",
  },
  {
    q: "Is the calorie calculator accurate for PCOS or thyroid conditions?",
    a: "Treat it as a starting estimate. An untreated thyroid condition, PCOS and some medicines can change how much energy you use, so a plan built around your diagnosis is more reliable.",
  },
  {
    q: "Do you save the details I enter?",
    a: "No. The calculation happens on your own device, and the numbers you enter aren't sent to us or saved.",
  },
];
