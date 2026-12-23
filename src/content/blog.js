// Blog posts: in-depth guides for the searches the program pages can't
// answer on their own ("pcos diet plan", "postpartum weight loss while
// breastfeeding", "pakistani diet plan for weight loss", "home workout for
// women"). Research, Oct 2026: the pages ranking for these are 900–2,400
// word articles with a sample day built from local food, a table of
// contents and FAQs (Marham, Oladoc, ProPakistani) — almost none are written
// around desi food for PCOS or for breastfeeding moms, which is the gap.
//
// Rendered by BlogPost and, word for word, into the crawler-readable HTML,
// BlogPosting and FAQPage data by seo/build.js. Health guidance here stays
// with mainstream, widely published advice and always points to a doctor
// for medical decisions. `reviewedBy` is the id of the person in
// content/team.js who reviewed the post, and `reviewed` the date — set only
// once they actually have; never fill it in for them.
//
// Section shape: { heading, paragraphs?, bullets?, table?: { head, rows },
// note? }.

export const posts = [
  {
    slug: "pcos-diet-plan-desi-food",
    title:
      "PCOS Diet Plan for Weight Loss with Desi Food (Sample Day Included)",
    metaTitle: "PCOS Diet Plan for Weight Loss with Desi Food",
    description:
      "What to eat with PCOS or PCOD using everyday Pakistani and Indian food — roti, daal, salan and chai — with simple swaps and a sample day.",
    category: "PCOS & PCOD",
    date: "2026-10-22",
    updated: "2026-10-22",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-10-22",
    program: ["/pcos-diet-plan", "PCOS, PCOD & thyroid diet plan"],
    intro:
      "You don't need imported superfoods or a diet that bans roti to manage PCOS. Most women with PCOS can make real progress with the food already cooked at home — by changing what goes on the plate, how much, and when. This guide shows how, using desi food.",
    sections: [
      {
        heading: "Why diet matters so much with PCOS",
        paragraphs: [
          "Many women with PCOS (polycystic ovary syndrome, often called PCOD in South Asia) have insulin resistance: the body needs more insulin than usual to handle the sugar from food. Higher insulin can push the ovaries to make more androgens, which is linked to irregular periods, acne, unwanted hair and weight that's hard to shift — especially around the belly.",
          "The encouraging part is how little it can take. Losing around 5–10% of your body weight — 4 to 8 kg for someone who weighs 80 kg — is widely reported to improve periods, insulin levels and other symptoms. You don't have to reach a 'perfect' weight to feel the difference.",
        ],
      },
      {
        heading: "The five rules that matter most",
        bullets: [
          "Protein at every meal — eggs, daal, chana, chicken, fish, yogurt or paneer. Protein keeps you full and slows the rise in blood sugar.",
          "Fibre before refined carbs — fill half the plate with sabzi or salad, and choose chakki atta over maida.",
          "Smaller portions of rice and roti, not zero — one roti or a small cup of rice with plenty of daal and sabzi works for most people.",
          "Drink your calories less — sugar in chai, cold drinks, packaged juice and sweet lassi add up fast.",
          "Eat at regular times — long gaps followed by a big dinner make cravings and blood sugar swings worse.",
        ],
      },
      {
        heading: "Easy desi swaps",
        paragraphs: [
          "Small swaps you repeat every day beat a strict diet you abandon after a week.",
        ],
        table: {
          head: ["Instead of", "Try"],
          rows: [
            [
              "Maida naan or paratha",
              "One chakki atta roti, or roti with an egg",
            ],
            [
              "A full plate of white rice",
              "A small cup of rice with extra daal and sabzi",
            ],
            [
              "Chai with two spoons of sugar",
              "Cut down half a spoon at a time",
            ],
            [
              "Samosa, pakora or nimko",
              "Roasted chana or a small handful of nuts",
            ],
            ["Packaged juice", "A whole fruit — guava, apple, orange or pear"],
            [
              "Biscuits or rusk with chai",
              "Chai on its own, or with a few almonds",
            ],
            [
              "Salan floating in oil",
              "The same salan with a measured spoon or two of oil",
            ],
          ],
        },
      },
      {
        heading: "A sample PCOS-friendly day",
        paragraphs: [
          "An example of how a day can look — not a prescription. Portions depend on your weight, height, activity and goals, which is why a personal plan works better than any chart.",
        ],
        table: {
          head: ["Meal", "Example"],
          rows: [
            [
              "Breakfast",
              "Two-egg omelette with onion, tomato and spinach, plus one small chakki atta roti — or daliya cooked in milk with a few nuts",
            ],
            ["Mid-morning", "One fruit (guava or apple) and 5–6 almonds"],
            [
              "Lunch",
              "One roti, chicken or daal salan with little oil, a big salad and a small bowl of raita",
            ],
            ["Evening", "Chai with less sugar and a handful of roasted chana"],
            [
              "Dinner",
              "Chicken, fish or paneer tikka or karahi with sabzi; half a roti or none",
            ],
          ],
        },
        note: "Have a thyroid condition or diabetes, or take medication such as metformin? Plan around it with your doctor or dietitian.",
      },
      {
        heading: "Movement: the other half of PCOS care",
        paragraphs: [
          "Exercise improves how your body responds to insulin even before the scale moves. The general guidance for adults is at least 150 minutes of moderate activity a week — a brisk 30-minute walk five days a week counts — plus strength training on two days.",
          "Strength work matters with PCOS because muscle uses blood sugar. Squats, lunges, push-ups against a wall and glute bridges at home are a good start.",
        ],
      },
      {
        heading: "PCOS diet myths",
        bullets: [
          '"You must stop eating roti." Portion and atta type matter far more than cutting it out.',
          '"Dairy and gluten are banned." There\'s no need to cut them unless you have a diagnosed intolerance or your doctor advises it.',
          '"A PCOS tea or supplement will fix it." None replaces a balanced diet, movement and medical care.',
          '"Skipping breakfast helps." For many women it leads to bigger cravings later in the day.',
        ],
      },
      {
        heading: "When to see a doctor",
        paragraphs: [
          "See a doctor if your periods are very irregular or absent, if you're trying to get pregnant, or if you have symptoms such as heavy hair growth, severe acne or dark patches of skin. PCOS is diagnosed by a doctor, and some women need medication alongside diet and exercise.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I eat rice with PCOS?",
        a: "Yes, in a smaller portion. A small cup of rice with plenty of daal, sabzi and some protein is a better choice than a full plate of rice on its own.",
      },
      {
        q: "Is roti good or bad for PCOS?",
        a: "Roti made from chakki (whole wheat) atta is a reasonable choice in a sensible portion — usually one or two a meal, depending on your needs. Maida naan and paratha are best kept occasional.",
      },
      {
        q: "How much weight do I need to lose to help PCOS?",
        a: "Losing around 5–10% of your body weight is widely reported to improve periods and other PCOS symptoms.",
      },
      {
        q: "Which fruits are best with PCOS?",
        a: "Whole fruits with skin and fibre — guava, apple, pear, orange and berries — eaten one portion at a time. Juice and very large portions of mango are better kept occasional.",
      },
      {
        q: "Should I avoid dairy with PCOS?",
        a: "Not unless you have an intolerance or your doctor advises it. Plain yogurt and milk can be part of a PCOS-friendly diet.",
      },
    ],
  },

  {
    slug: "postpartum-weight-loss-breastfeeding",
    title:
      "Postpartum Weight Loss While Breastfeeding: A Safe Guide for Desi Moms",
    metaTitle: "Postpartum Weight Loss While Breastfeeding",
    description:
      "When to start losing baby weight, how fast is safe while breastfeeding, what panjiri and ghee really do, and a sample day of desi meals for new moms.",
    category: "Postpartum",
    date: "2026-10-22",
    updated: "2026-10-22",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-10-22",
    program: ["/postpartum-weight-loss", "Postpartum weight loss program"],
    intro:
      "After having a baby, the pressure to 'get your body back' can start in the hospital. But losing weight while breastfeeding is something to do slowly and safely — for you and for your milk supply. Here's what's realistic, with food you already eat.",
    sections: [
      {
        heading: "When can I start losing weight after delivery?",
        paragraphs: [
          "Your body needs time to recover first. Most mothers have a postpartum check-up around six weeks after birth, and that's the usual point to ask your doctor about exercise — after a C-section or a difficult delivery, it can take longer.",
          "If you're breastfeeding, many experts suggest waiting until about two months after birth before actively cutting calories, so your milk supply has time to settle. Until then, focus on eating well, gentle walks and rest when you can.",
        ],
      },
      {
        heading: "How fast is safe while breastfeeding?",
        paragraphs: [
          "Aim for slow and steady: around half a kilo (about 1 lb) a week. Losing weight faster than that, or eating very little, can lower your energy and may reduce your milk supply.",
          "Breastfeeding uses energy — roughly 400–500 extra calories a day. Most guidance advises breastfeeding mothers not to go much below about 1,800 calories a day without medical advice. That's why crash diets and long fasts are a bad fit right now.",
          "Most women lose pregnancy weight gradually over six months to a year. That's normal, not slow.",
        ],
      },
      {
        heading: "Panjiri, ghee and traditional foods",
        paragraphs: [
          "Panjiri, gond ke laddoo, harira and extra desi ghee are a loving tradition in many families. There's little evidence they increase milk supply, and they're very high in calories — a single laddoo can carry as much energy as a full meal.",
          "You don't have to refuse them. Enjoy a small portion as part of your day rather than on top of three full meals, and lean on regular food — roti, daal, sabzi, eggs, chicken and yogurt — for your actual nourishment.",
        ],
      },
      {
        heading: "What to eat: the breastfeeding plate",
        bullets: [
          "Protein at each meal — eggs, daal, chana, chicken, fish, yogurt, milk or paneer.",
          "Calcium every day — milk, yogurt, lassi without sugar, or paneer.",
          "Iron-rich food — daal, chana, spinach, eggs and meat — especially if you lost a lot of blood at delivery.",
          "Whole grains — chakki atta roti and daliya rather than maida.",
          "Plenty of sabzi and fruit for fibre, which also helps with constipation after birth.",
          "Water by your side whenever you feed, and drink to thirst.",
        ],
      },
      {
        heading: "A sample day for a breastfeeding mom",
        paragraphs: [
          "An example only — you may need more or less depending on your size, activity and how much you're feeding.",
        ],
        table: {
          head: ["Meal", "Example"],
          rows: [
            [
              "Breakfast",
              "Daliya cooked in milk with nuts, or two eggs with one chakki atta roti",
            ],
            ["Mid-morning", "A fruit and a glass of milk or unsweetened lassi"],
            [
              "Lunch",
              "One or two roti, daal or chicken salan with light oil, sabzi and raita",
            ],
            [
              "Evening",
              "Chai with less sugar, roasted chana or a small piece of panjiri",
            ],
            [
              "Dinner",
              "Rice or roti with fish, chicken or chana, and a big serving of sabzi",
            ],
            [
              "Night feed",
              "If you're hungry: a small bowl of yogurt or a few nuts",
            ],
          ],
        },
      },
      {
        heading: "Exercise after pregnancy",
        bullets: [
          "Start with walking and pelvic floor exercises — usually fine early on, but check with your doctor.",
          "After your doctor clears you, build up to strength exercises such as squats, glute bridges and gentle core work.",
          "Notice a bulge down the middle of your tummy when you sit up? It may be diastasis recti (separated tummy muscles) — ask your doctor or a physiotherapist before doing crunches.",
          "Stop and seek advice if you have pain, heavy bleeding or leaking when you exercise.",
        ],
        note: "After a C-section, recovery usually takes longer. Wait for your doctor's go-ahead before any exercise beyond gentle walking.",
      },
      {
        heading: "Sleep, stress and being kind to yourself",
        paragraphs: [
          "Broken nights make cravings stronger and make it harder to stick to anything. Rest when the baby rests if you can, accept help from family, and keep healthy snacks within reach so tiredness doesn't decide what you eat.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will dieting reduce my breast milk?",
        a: "Eating too little or losing weight too quickly can affect your energy and may reduce supply. A slow loss of about half a kilo a week, with regular balanced meals, is the usual advice.",
      },
      {
        q: "How long does it take to lose baby weight?",
        a: "Most women lose it gradually over six months to a year. Every body and every pregnancy is different.",
      },
      {
        q: "Can I do workouts while breastfeeding?",
        a: "Yes, once your doctor has cleared you to exercise. Feeding or pumping before a workout and wearing a supportive bra can make it more comfortable.",
      },
      {
        q: "Is panjiri fattening?",
        a: "It's very high in calories because of the ghee, sugar and nuts. A small portion can fit into your day — it just shouldn't come on top of three full meals.",
      },
      {
        q: "When can I exercise after a C-section?",
        a: "Gentle walking is usually encouraged early, but wait for your doctor's go-ahead — often after your postpartum check-up — before anything more.",
      },
    ],
  },

  {
    slug: "pakistani-diet-plan-for-weight-loss-women",
    title:
      "Pakistani Diet Plan for Weight Loss for Women: Simple Rules and a 3-Day Sample",
    metaTitle: "Pakistani Diet Plan for Weight Loss for Women",
    description:
      "Lose weight on the food you already cook: the desi plate method, the hidden calories in oil and chai, a 3-day sample menu and dawat tips.",
    category: "Weight loss",
    date: "2026-10-22",
    updated: "2026-10-22",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-10-22",
    program: ["/online-diet-plan", "Customized online diet plan"],
    intro:
      "Most weight loss plans fail in Pakistani homes for one reason: they ask you to eat food nobody else in the family is eating. You don't need a separate pot. These simple rules work with the same roti, daal and salan the whole family eats.",
    sections: [
      {
        heading: "How weight loss actually works",
        paragraphs: [
          "You lose weight when you take in a little less energy than your body uses. A steady pace of about half a kilo a week is realistic and easier to keep off than fast loss from a crash diet.",
          "That doesn't mean counting every calorie. For most women, the changes below create that gap on their own.",
        ],
      },
      {
        heading: "The desi plate method",
        bullets: [
          "Half the plate: sabzi or salad — cooked vegetables, kachumber, cucumber, raita.",
          "A quarter: protein — chicken, fish, eggs, daal, chana or paneer.",
          "A quarter: roti or rice — usually one chakki atta roti or a small cup of rice.",
          "Use your own plate at family meals: the same food, different proportions.",
        ],
      },
      {
        heading: "The hidden calories: oil, chai and drinks",
        paragraphs: [
          "One tablespoon of cooking oil carries roughly 120 calories. Many salans are cooked with several tablespoons per person, which can quietly double the calories in an otherwise healthy meal. Measuring the oil — and taking curry from the bottom of the pot rather than the oily top — makes a big difference.",
          "Drinks are the other hidden source. Two or three cups of chai a day with two spoons of sugar, a cold drink with lunch or a glass of sweet lassi can add several hundred calories without filling you up.",
        ],
      },
      {
        heading: "A 3-day sample menu",
        paragraphs: [
          "An example to show the idea — portions vary from person to person.",
        ],
        table: {
          head: ["", "Day 1", "Day 2", "Day 3"],
          rows: [
            [
              "Breakfast",
              "Two-egg omelette with vegetables, one roti",
              "Daliya cooked in milk with nuts",
              "Yogurt with fruit and a few almonds",
            ],
            [
              "Snack",
              "One fruit",
              "Roasted chana",
              "Chai with less sugar and 5–6 almonds",
            ],
            [
              "Lunch",
              "One roti, daal, sabzi, salad",
              "Small cup of rice, chana, raita, salad",
              "One roti, chicken salan with light oil, salad",
            ],
            [
              "Evening",
              "Chai with less sugar",
              "One fruit",
              "Roasted makhana or chana",
            ],
            [
              "Dinner",
              "Grilled chicken or fish with sabzi",
              "Chicken karahi with little oil, half a roti, salad",
              "Daal with sabzi and one roti",
            ],
          ],
        },
      },
      {
        heading: "Dawats, weddings and eating out",
        bullets: [
          "Don't arrive starving — eat a small snack with protein before you go.",
          "Fill half your plate with salad, tikka or grilled items first.",
          "Pick one favourite — biryani or naan or dessert — instead of all three.",
          "Skip the cold drink and have water or a lemon soda without sugar.",
          "One heavy meal doesn't undo your progress. Go back to your usual plate the next day.",
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "Skipping breakfast, then overeating at night.",
          "Cutting out roti completely for a week, then giving up.",
          "Relying on green tea, detox drinks or pills instead of meals.",
          "Weighing yourself every day — weight goes up and down with water; weekly is enough.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many calories should a woman eat to lose weight?",
        a: "It depends on your age, height, weight and activity. Many women lose weight at around 1,400–1,600 calories a day, but most guidance advises not going below about 1,200 without medical supervision.",
      },
      {
        q: "Can I lose weight without exercise?",
        a: "Yes — diet drives most weight loss. Exercise helps you keep muscle, lose more fat than muscle, and keep the weight off, so it's worth adding.",
      },
      {
        q: "Do I need green tea or detox drinks?",
        a: "No. They don't cause meaningful weight loss on their own. Regular meals, sensible portions and fewer sugary drinks matter far more.",
      },
      {
        q: "Is skipping dinner a good way to lose weight?",
        a: "It works for some people but often backfires with late-night snacking. A lighter dinner with protein and sabzi is easier to keep up.",
      },
    ],
  },

  {
    slug: "home-workout-routine-for-women",
    title:
      "Home Workout Routine for Women: A 6-Day Weekly Plan (No Gym Needed)",
    metaTitle: "Home Workout Routine for Women: 6-Day Plan",
    description:
      "A simple 6-day home workout plan for women and beginners — yoga, upper body, lower body, cardio, abs and full body — with sets and reps. No equipment needed.",
    category: "Home workouts",
    date: "2026-10-22",
    updated: "2026-10-22",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-10-22",
    program: ["/home-workout-for-women", "Live home workouts for women"],
    intro:
      "You don't need a gym or equipment to get fitter at home. A week that trains something different each day keeps your whole body working and stops it feeling repetitive. This is the same weekly structure our live classes follow, written out so you can start on your own.",
    sections: [
      {
        heading: "Before you start",
        bullets: [
          "Warm up for 5 minutes: march on the spot, arm circles and gentle squats.",
          "Cool down for 5 minutes with slow stretches.",
          "Beginners: start with 2 rounds of each workout; build up to 3 over a few weeks.",
          "Rest 30–60 seconds between exercises.",
          "If you're pregnant, recently gave birth, or have a heart, joint or blood pressure condition, check with your doctor first.",
        ],
      },
      {
        heading: "Your weekly plan",
        table: {
          head: ["Day", "Focus", "Exercises"],
          rows: [
            [
              "Monday",
              "Yoga and stretching",
              "Cat-cow, child's pose, downward dog, low lunge stretch, seated forward bend — hold each for 30–45 seconds",
            ],
            [
              "Tuesday",
              "Upper body",
              "Wall or knee push-ups ×10, chair dips ×10, plank shoulder taps ×10 each side, superman hold ×20 seconds",
            ],
            [
              "Wednesday",
              "Lower body",
              "Squats ×15, reverse lunges ×10 each leg, glute bridges ×15, side-lying leg lifts ×12 each side",
            ],
            [
              "Thursday",
              "Cardio and tabata",
              "20 seconds on, 10 seconds rest, 8 rounds: jumping jacks or step jacks, high knees, squat to reach, skaters",
            ],
            [
              "Friday",
              "Abs and core",
              "Dead bug ×10 each side, bird dog ×10 each side, plank ×20–30 seconds, heel taps ×20",
            ],
            [
              "Saturday",
              "Full body",
              "Squat to press-up from knees ×10, glute bridges ×15, mountain climbers ×20, plank ×30 seconds",
            ],
            [
              "Sunday",
              "Rest",
              "A relaxed walk, stretching — and planning your meals for the week",
            ],
          ],
        },
      },
      {
        heading: "Can home workouts reduce belly fat?",
        paragraphs: [
          "Abs and core work make your middle stronger, but you can't choose where your body loses fat. Belly fat comes off as part of overall fat loss — from regular full-body training together with the right food.",
          "That's why the plan mixes strength, cardio and core rather than doing hundreds of crunches.",
        ],
      },
      {
        heading: "How to keep progressing",
        bullets: [
          "When an exercise feels easy, add 2–3 reps or a third round.",
          "Move from wall push-ups to knee push-ups, then full push-ups.",
          "Hold water bottles or a filled school bag for squats and lunges.",
          "Slow the lowering part of each move — it makes it harder without equipment.",
        ],
      },
      {
        heading: "Why a live class helps",
        paragraphs: [
          "The hardest part of working out at home is keeping going. A trainer leading you live checks your form, sets the pace, and gives you a fixed time to show up — which is often what turns a plan on paper into a habit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this home workout plan good for beginners?",
        a: "Yes. Start with two rounds of each workout and the easier versions of each move, then add rounds and reps as you get stronger.",
      },
      {
        q: "How long should a home workout be?",
        a: "Around 30–50 minutes including warm-up and cool-down works well. Even 20 minutes is worthwhile on a busy day.",
      },
      {
        q: "Do I need any equipment?",
        a: "No. Everything here uses your body weight. Water bottles or a bag can add weight as you progress.",
      },
      {
        q: "How soon will I see results?",
        a: "Most people feel fitter and stronger within 3–4 weeks of training regularly. Visible changes usually take a few months, and depend a lot on food too.",
      },
    ],
  },

  {
    slug: "7-day-pakistani-diet-plan-weight-loss",
    title: "7-Day Pakistani Diet Plan for Weight Loss (Full Weekly Chart)",
    metaTitle: "7-Day Pakistani Diet Plan for Weight Loss",
    description:
      "A full 7-day Pakistani diet chart for women: breakfast, lunch and dinner every day with roti, daal, sabzi, chicken and rice, plus snacks and easy swaps.",
    category: "Weight loss",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/online-diet-plan", "Customized online diet plan"],
    intro:
      "This is a complete week of ordinary Pakistani food, arranged for weight loss: chakki atta roti, daal, sabzi, chicken, fish, eggs and a little rice. Nothing is imported, and nothing has to be cooked separately from the family's food. Use it as a starting point and adjust the portions to your own hunger and routine.",
    sections: [
      {
        heading: "The 7-day diet chart",
        paragraphs: [
          "Every day has protein at each meal, plenty of vegetables, and a measured portion of roti or rice. This is a general example, not a prescription.",
        ],
        table: {
          head: ["Day", "Breakfast", "Lunch", "Dinner"],
          rows: [
            [
              "Monday",
              "Two-egg omelette with vegetables, one small roti",
              "One roti, daal, mixed sabzi, salad",
              "Grilled chicken with sautéed vegetables",
            ],
            [
              "Tuesday",
              "Daliya cooked in milk with a few nuts",
              "Small cup of rice, chana, raita, salad",
              "Chicken salan with little oil, half a roti, salad",
            ],
            [
              "Wednesday",
              "Plain yogurt with fruit and almonds",
              "One roti, palak with chicken, salad",
              "Daal with a large bowl of sabzi",
            ],
            [
              "Thursday",
              "Two boiled eggs, one slice of brown bread, one fruit",
              "One roti, lobia or chana salan, kachumber",
              "Baked or grilled fish with vegetables",
            ],
            [
              "Friday",
              "Besan chilla with vegetables and yogurt",
              "Small plate of chicken pulao with raita and a big salad",
              "Chicken and vegetable soup, one boiled egg",
            ],
            [
              "Saturday",
              "Omelette with spinach, one small roti",
              "One roti, bhindi or lauki, a bowl of daal",
              "Chicken tikka with salad and mint raita",
            ],
            [
              "Sunday",
              "One egg and one roti, cooked with very little oil",
              "One roti, lean qeema with peas, salad",
              "Moong daal with sabzi, half a roti",
            ],
          ],
        },
        note: "Pregnant, breastfeeding, diabetic, or on regular medication? Ask your doctor or dietitian before following any diet chart.",
      },
      {
        heading: "Snacks and drinks for the week",
        bullets: [
          "Mid-morning: one whole fruit, such as guava, apple, orange or pear.",
          "Evening: a handful of roasted chana, or 5–6 almonds.",
          "Chai: one or two cups a day, cutting the sugar down half a spoon at a time.",
          "Water through the day, or lemon water without sugar if you like some flavour.",
        ],
      },
      {
        heading: "How much roti and rice?",
        paragraphs: [
          "For many women, one medium chakki atta roti or a small cup of cooked rice at a main meal is a workable place to start. If you're tall, very active, or still hungry after plenty of sabzi and protein, you may need more. Feeling weak or dizzy is a sign to eat more, not to push through.",
        ],
      },
      {
        heading: "Easy swaps when you don't have something",
        table: {
          head: ["If you don't have", "Use"],
          rows: [
            ["Chicken", "Eggs, fish, daal, chana or paneer"],
            ["Fish", "Grilled chicken or a bowl of lobia"],
            ["Palak", "Methi, bhindi, lauki, tori or cabbage"],
            ["Daliya", "Oats, or an egg with a small roti"],
            ["Almonds", "Roasted chana or unsalted peanuts"],
          ],
        },
      },
      {
        heading: "How much weight can you lose in 7 days?",
        paragraphs: [
          "A realistic pace is about half a kilo a week, sometimes up to one kilo. The scale can drop faster in the first week, but part of that is water, not fat. Charts that promise 5 or 10 kilos in a week rely on eating far too little, and the weight usually comes back.",
          "What matters is the second, third and tenth week. If you can picture yourself eating this way next month, you're on the right plan.",
        ],
      },
      {
        heading: "After the first week",
        bullets: [
          "Repeat the days you enjoyed and replace the ones you didn't.",
          "Weigh yourself once a week, at the same time of day.",
          "Add movement: a brisk 30-minute walk or a home workout most days.",
          "If nothing changes after 3–4 weeks, look at cooking oil, sugar and portions first.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I follow this Pakistani diet chart for a month?",
        a: "Yes, you can repeat the week and swap meals for variety. As your weight and routine change, your portions should change too, which is where a personal plan helps.",
      },
      {
        q: "Can I eat rice on a weight loss diet?",
        a: "Yes. A small cup of cooked rice with daal or chicken and plenty of salad fits a weight loss diet. The portion matters more than avoiding rice completely.",
      },
      {
        q: "Can I have paratha for breakfast?",
        a: "Occasionally. A paratha carries far more oil than a plain roti, so keep it for once in a while and have it with an egg or yogurt.",
      },
      {
        q: "Is this diet plan suitable for PCOS or thyroid problems?",
        a: "It's a general chart. If you have PCOS, a thyroid condition or diabetes, a plan built around your diagnosis and medication is a better choice.",
      },
    ],
  },

  {
    slug: "thyroid-diet-plan-weight-loss-desi-food",
    title: "Thyroid Diet Plan for Weight Loss with Desi Food (Hypothyroidism)",
    metaTitle: "Thyroid Diet Plan for Weight Loss: Desi Food",
    description:
      "What to eat with an underactive thyroid using everyday Pakistani and Indian food, a sample day chart, and how chai and supplements affect your tablet.",
    category: "Thyroid",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/pcos-diet-plan", "PCOS, PCOD & thyroid diet plan"],
    intro:
      "An underactive thyroid (hypothyroidism) can make weight harder to lose, but it doesn't make it impossible. No food cures a thyroid condition. What works is the right treatment from your doctor, plus steady, filling meals from the food you already cook.",
    sections: [
      {
        heading: "Why weight is harder to lose with hypothyroidism",
        paragraphs: [
          "Thyroid hormones help set how fast your body uses energy. When levels are low, that slows down, and many women feel tired, cold and heavier than usual. Some of the gain is often water rather than fat.",
          "Once treatment brings your levels back to normal, weight loss works much as it does for anyone else: slightly less energy in, regular movement and patience. That's why testing and the right dose come first, and diet second.",
        ],
      },
      {
        heading: "Your thyroid tablet, chai and breakfast",
        paragraphs: [
          "Food and drinks can stop levothyroxine from being absorbed properly, so when you take it matters.",
        ],
        bullets: [
          "It's usually taken on an empty stomach with water, 30–60 minutes before breakfast, chai or coffee.",
          "Keep calcium and iron supplements at least 4 hours apart from it.",
          "If you eat soya often, tell your doctor, as your levels may need closer checks.",
          "Never change or stop your dose because you're dieting. Ask your doctor to review it if your weight changes a lot.",
        ],
      },
      {
        heading: "What to put on your plate",
        bullets: [
          "Protein at every meal: eggs, daal, chana, chicken, fish or yogurt.",
          "Fibre from sabzi, salad, whole fruit and chakki atta, which also helps with constipation, a common thyroid symptom.",
          "One roti or a small cup of rice per main meal, rather than none.",
          "Iodised salt in normal cooking amounts. Avoid kelp or high-dose iodine supplements unless your doctor prescribes them.",
          "Less sugar, bakery food and deep-fried snacks, which add calories without filling you up.",
        ],
      },
      {
        heading: "A sample day chart for hypothyroidism",
        table: {
          head: ["Time", "Example"],
          rows: [
            ["On waking", "Thyroid tablet with plain water, as prescribed"],
            [
              "Breakfast",
              "30–60 minutes later: two eggs with vegetables and one small roti, then chai with little sugar",
            ],
            ["Mid-morning", "One fruit, such as guava, apple or orange"],
            [
              "Lunch",
              "One roti, daal or chicken salan with little oil, cooked sabzi and salad",
            ],
            ["Evening", "Roasted chana or a few nuts"],
            [
              "Dinner",
              "Grilled fish or chicken with vegetables, and half a roti if you're hungry",
            ],
          ],
        },
        note: "This is a general example. Your tablet timing and portions should follow your own doctor's and dietitian's advice.",
      },
      {
        heading: "Do you need to avoid gobi and cabbage?",
        paragraphs: [
          "Usually not. Cauliflower, cabbage, broccoli and similar vegetables are only a concern in very large, mostly raw amounts, particularly if you're short of iodine. Cooked in normal portions, they're filling and low in calories.",
        ],
      },
      {
        heading: "Thyroid and PCOS together",
        paragraphs: [
          "Some women have both. The basics overlap well: protein with each meal, more fibre, fewer sugary drinks and regular strength exercise. The details, such as medication timing and carbohydrate portions, are worth planning with a dietitian.",
        ],
      },
      {
        heading: "When to see your doctor",
        paragraphs: [
          "Ask for a blood test if you have ongoing tiredness, unexplained weight gain, hair loss or heavy periods, or always feel cold. If you're pregnant or planning to be, tell your doctor about your thyroid condition straight away, because your dose may need to change.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I lose weight with hypothyroidism?",
        a: "Yes. Once your thyroid levels are well controlled with treatment, eating a little less energy than you use, getting enough protein and moving regularly work as they do for other women.",
      },
      {
        q: "Can I drink chai after my thyroid tablet?",
        a: "Wait 30–60 minutes. Tea and coffee taken with the tablet can reduce how much of it your body absorbs.",
      },
      {
        q: "Is rice bad for thyroid patients?",
        a: "No. For weight loss, keep to a small cup with daal or chicken and plenty of vegetables.",
      },
      {
        q: "Should I go gluten-free for my thyroid?",
        a: "Not unless you've been diagnosed with coeliac disease or your doctor advises it. Chakki atta roti is fine for most women with hypothyroidism.",
      },
    ],
  },

  {
    slug: "ramadan-diet-plan-weight-loss-women",
    title: "Ramadan Diet Plan for Weight Loss for Women (Sehri to Iftar)",
    metaTitle: "Ramadan Diet Plan for Weight Loss for Women",
    description:
      "Lose weight in Ramadan without feeling weak: what to eat at sehri and iftar, a 7-day desi menu, pakora and sharbat swaps, and when to exercise.",
    category: "Ramadan",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/online-diet-plan", "Customized online diet plan"],
    intro:
      "Many women fast for a month and still finish Ramadan heavier than they started. Fasting isn't the problem; fried iftars, sweet drinks and missed sehri are. Here is a simple way to eat from iftar to sehri so you keep your energy for fasting and ibadah, and lose weight steadily.",
    sections: [
      {
        heading: "Why people gain weight in Ramadan",
        bullets: [
          "Pakoras, samosas and rolls every day, often before the actual meal.",
          "Sharbat, soft drinks and packaged juice at iftar.",
          "Skipping sehri, then overeating at sunset.",
          "Moving much less than usual for a whole month.",
        ],
      },
      {
        heading: "What to eat at sehri",
        paragraphs: [
          "Choose food that digests slowly: protein, whole grains and some healthy fat. Very salty food makes you thirstier, so go easy on achar, chips and processed meat.",
        ],
        bullets: [
          "Two eggs with one chakki atta roti and a bowl of yogurt.",
          "Daliya or oats cooked in milk with nuts and a chopped apple.",
          "Leftover chicken or daal with one roti.",
          "Two glasses of water, sipped rather than rushed.",
        ],
      },
      {
        heading: "How to break your fast at iftar",
        bullets: [
          "Start with one to three dates and water.",
          "Have a bowl of fruit without sugar or cream, chana chaat or a light soup.",
          "Pause for Maghrib. The break gives your body time to notice it's been fed.",
          "Then eat your main meal: protein, plenty of sabzi or salad, and one roti or a small cup of rice.",
        ],
      },
      {
        heading: "A 7-day Ramadan menu",
        table: {
          head: ["Day", "Sehri", "Iftar", "Dinner"],
          rows: [
            [
              "Day 1",
              "Two eggs, one roti, yogurt",
              "Dates, fruit bowl",
              "Chicken salan, one roti, salad",
            ],
            [
              "Day 2",
              "Daliya in milk with nuts",
              "Dates, chana chaat",
              "Grilled fish, sabzi, half a roti",
            ],
            [
              "Day 3",
              "Omelette with vegetables, one roti",
              "Dates, chicken soup",
              "Daal, small cup of rice, salad",
            ],
            [
              "Day 4",
              "Oats with banana and almonds",
              "Dates, a small bowl of dahi baray",
              "Chicken tikka, raita, salad",
            ],
            [
              "Day 5",
              "Lean qeema with one roti, yogurt",
              "Dates, fruit bowl",
              "Mixed sabzi, daal, one roti",
            ],
            [
              "Day 6",
              "Two boiled eggs, one roti, one fruit",
              "Dates, chana chaat",
              "Small plate of chicken pulao, raita",
            ],
            [
              "Day 7",
              "Yogurt with oats, nuts and fruit",
              "Dates, vegetable soup",
              "Chicken karahi with little oil, one roti",
            ],
          ],
        },
      },
      {
        heading: "Pakora and sharbat swaps",
        table: {
          head: ["Instead of", "Try"],
          rows: [
            ["Fried pakoras daily", "Air-fried or baked, twice a week"],
            ["Samosas", "Chana chaat"],
            ["Sweet red sharbat", "Water with lemon and mint"],
            ["Cream fruit chaat", "Plain fruit with a pinch of chaat masala"],
            ["Mithai every night", "One small piece at the weekend"],
          ],
        },
      },
      {
        heading: "When to exercise while fasting",
        paragraphs: [
          "One to two hours after iftar suits most women, because you can drink and eat around it. Gentle stretching or a slow walk shortly before iftar is another option. Keep harder workouts for after you've eaten, and stop if you feel dizzy.",
        ],
      },
      {
        heading: "Who should take advice before fasting",
        paragraphs: [
          "Speak to your doctor before Ramadan if you have diabetes, kidney or heart disease or a history of an eating disorder, or if you take daily medication, including thyroid tablets, whose timing will need planning. The same goes if you're pregnant or breastfeeding. If you become faint, confused or seriously unwell while fasting, get medical help.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much weight can I lose in Ramadan?",
        a: "Around 2 kg over the month is a realistic, steady result for many women. Some early loss is water and returns after Eid.",
      },
      {
        q: "When does Ramadan 2027 start?",
        a: "It's expected to begin around 8 or 9 February 2027, depending on the moon sighting in your country.",
      },
      {
        q: "Can I skip sehri to lose weight faster?",
        a: "It's not a good idea. Missing sehri usually means less energy, stronger cravings and a much bigger iftar.",
      },
      {
        q: "How much water should I drink between iftar and sehri?",
        a: "Around 8 glasses suits many women, spread through the evening rather than all at once. You may need more in hot weather.",
      },
    ],
  },

  {
    slug: "how-to-lose-belly-fat-at-home-women",
    title: "How to Lose Belly Fat at Home for Women: Food, Exercise and Habits",
    metaTitle: "How to Lose Belly Fat at Home for Women",
    description:
      "What reduces belly fat at home: simple desi food changes, a weekly workout with no equipment, and why crunches and detox drinks don't work on their own.",
    category: "Weight loss",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/home-workout-for-women", "Live home workouts for women"],
    intro:
      "You can't choose to lose fat from your belly alone, but you can reduce it at home by losing fat overall. That takes three things working together: eating a little less than your body uses, exercise that works your whole body, and enough sleep to keep both going.",
    sections: [
      {
        heading: "Why belly fat is stubborn",
        paragraphs: [
          "Where your body stores fat depends on genetics, hormones, age, stress and sleep. After pregnancy, around menopause and with PCOS, more of it tends to settle around the waist.",
          "Fat around the organs is also linked with a higher risk of type 2 diabetes and heart disease, so reducing it is worth doing for your health, not only for how clothes fit.",
        ],
      },
      {
        heading: "Food changes that make the most difference",
        bullets: [
          "Measure cooking oil. One tablespoon is roughly 120 calories.",
          "Cut sugar in chai, cold drinks and packaged juice first.",
          "Have protein at every meal: eggs, daal, chicken, fish, chana or yogurt.",
          "Fill half your plate with sabzi or salad.",
          "Keep one roti or a small cup of rice per meal instead of cutting them out.",
        ],
      },
      {
        heading: "A weekly home workout for belly fat",
        paragraphs: [
          "Warm up for 5 minutes first. Do 2 rounds as a beginner and 3 when it feels comfortable.",
        ],
        table: {
          head: ["Day", "Workout"],
          rows: [
            [
              "Monday",
              "Squats ×15, knee push-ups ×10, glute bridges ×15, plank ×20 seconds",
            ],
            ["Tuesday", "Brisk walk or marching on the spot, 30 minutes"],
            [
              "Wednesday",
              "Reverse lunges ×10 each leg, dead bug ×10 each side, bird dog ×10 each side",
            ],
            [
              "Thursday",
              "20 seconds on, 10 seconds rest, 8 rounds: step jacks, high knees, skaters",
            ],
            [
              "Friday",
              "Squat to reach ×15, wall push-ups ×12, heel taps ×20, side plank ×15 seconds each side",
            ],
            ["Saturday", "Yoga and stretching, 30 minutes"],
            ["Sunday", "Rest"],
          ],
        },
        note: "Recently had a baby, or have back pain or a gap in your tummy muscles? Check with your doctor or a physiotherapist before doing planks and other core exercises.",
      },
      {
        heading: "What doesn't work on its own",
        bullets: [
          "Hundreds of crunches: they strengthen muscle but don't burn the fat above it.",
          "Green tea, zeera water and detox drinks: fine as a drink, not a treatment.",
          "Waist trainers and sweat belts: they squeeze and make you sweat, and the change is temporary.",
          "Skipping meals: it often ends in overeating at night.",
        ],
      },
      {
        heading: "Sleep and stress count too",
        paragraphs: [
          "Short sleep makes you hungrier and more drawn to sweet, fatty food the next day. Aim for at least 7 hours where life allows. A short walk or 10 minutes of stretching is a useful way to deal with stress without snacking.",
        ],
      },
      {
        heading: "How to measure progress",
        paragraphs: [
          "Measure your waist midway between your lowest rib and the top of your hip bone, once every two weeks, after breathing out normally. It can go down even in weeks when the scale doesn't move. Give it two to three months of consistency before you judge the result.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I lose belly fat in 7 days?",
        a: "Not in any meaningful amount. You may feel less bloated in a week, but losing fat takes several weeks of steady eating and exercise.",
      },
      {
        q: "Which exercise burns the most belly fat?",
        a: "No single exercise targets the belly. Full-body strength moves such as squats and lunges, combined with brisk walking or cardio, help you lose fat overall.",
      },
      {
        q: "Does lemon or zeera water reduce belly fat?",
        a: "Not by itself. It helps only when it replaces a sugary drink.",
      },
      {
        q: "How do I lose belly fat after pregnancy?",
        a: "Wait for your doctor's clearance, then build up slowly with walking, gentle core work and balanced meals. If you're breastfeeding, avoid strict dieting.",
      },
    ],
  },
];

export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));

export const postPath = (post) => `/blog/${post.slug}`;

// Three other guides to read next: those about the same program first, then
// the ones listed after this post (wrapping round), so every guide gets
// links from others instead of the same two being shown everywhere.
export const relatedPosts = (post) => {
  const i = posts.indexOf(post);
  const others = [...posts.slice(i + 1), ...posts.slice(0, i)];
  const same = others.filter((p) => p.program[0] === post.program[0]);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, 3);
};

// Rough reading time from all the post's words.
export const readingMinutes = (post) => {
  const text = [
    post.intro,
    ...post.sections.flatMap((s) => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.table ? s.table.rows.flat() : []),
      s.note || "",
    ]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
};

// Section ids for the table of contents.
export const sectionId = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
