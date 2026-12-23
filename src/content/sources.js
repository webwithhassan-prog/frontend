// Outside sources the health content relies on, shown under "Sources" on
// guides and the calculator and given as citations in the page data. Each
// was opened and checked against the text that cites it (Dec 2026): only
// add one after doing the same.
export const sources = {
  nhsPcos: ["NHS: PCOS, now called PMOS", "https://www.nhs.uk/conditions/polycystic-ovary-syndrome-pcos/"],
  whoPcos: ["World Health Organization: polycystic ovary syndrome", "https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome"],
  pcosReview: [
    "Proceedings of the Nutrition Society: lifestyle interventions in PCOS",
    "https://www.cambridge.org/core/journals/proceedings-of-the-nutrition-society/article/evidence-based-lifestyle-interventions-in-polycystic-ovary-syndrome/36A101540ED363067345D2CC3CD600C8",
  ],
  nhsLevothyroxine: ["NHS: levothyroxine", "https://www.nhs.uk/medicines/levothyroxine/"],
  uclaThyroid: [
    "UCLA Health: how to take thyroid hormone",
    "https://www.uclahealth.org/medical-services/surgery/endocrine-surgery/conditions-treated/thyroid/how-should-i-take-thyroid-hormone",
  ],
  eatrightBreastfeeding: [
    "Academy of Nutrition and Dietetics: losing weight while breastfeeding",
    "https://www.eatright.org/health/pregnancy/breastfeeding-and-formula/losing-weight-while-breastfeeding",
  ],
  nichdBreastfeeding: [
    "US National Institutes of Health: calories while breastfeeding",
    "https://www.nichd.nih.gov/health/topics/breastfeeding/conditioninfo/calories",
  ],
  bhfBelly: [
    "British Heart Foundation: best exercise to lose belly fat",
    "https://www.bhf.org.uk/informationsupport/heart-matters-magazine/activity/best-exercise-to-lose-belly-fat",
  ],
  sydneySpot: [
    "University of Sydney: why spot reduction is a myth",
    "https://www.sydney.edu.au/news-opinion/news/2023/11/07/spot-reduction--why-targeting-weight-loss-to-a-specific-area-is-.html",
  ],
  nhsActivity: [
    "NHS: physical activity guidelines for adults",
    "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/",
  ],
  harvardPlate: ["Harvard: Healthy Eating Plate", "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/"],
  usda: ["US Department of Agriculture: FoodData Central", "https://fdc.nal.usda.gov/"],
  nhsObesity: ["NHS: obesity and BMI", "https://www.nhs.uk/conditions/obesity/"],
  niceBmi: [
    "NICE: BMI thresholds for adults",
    "https://www.nice.org.uk/guidance/NG246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity",
  ],
};

export const sourceList = (ids = []) => ids.map((id) => sources[id]);
