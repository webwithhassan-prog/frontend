// Blog posts: in-depth guides for the searches the program pages can't
// answer on their own ("pcos diet plan", "7 day meal plan for weight loss",
// "home workout for women"). Fitness Zone is a worldwide platform, so guides
// are written for every country and background: food people can buy
// anywhere, and no guide for one country or religion.
//
// Rendered by BlogPost and, word for word, into the crawler-readable HTML,
// BlogPosting and FAQPage data by seo/build.js. Health guidance here stays
// with mainstream, widely published advice and always points to a doctor
// for medical decisions. `reviewedBy` is the id of the person in
// content/team.js who reviewed the post, and `reviewed` the date — set only
// once they actually have; never fill it in for them.
//
// `sources` are ids from content/sources.js.
//
// Section shape: { heading, paragraphs?, bullets?, table?: { head, rows },
// note?, avoid? (bullets are things to avoid: a cross, not a tick) }.

export const posts = [
  {
    slug: "how-to-choose-online-fitness-program-women",
    title: "How to Choose an Online Fitness Program for Women: A Simple Checklist",
    metaTitle: "How to Choose an Online Fitness Program",
    description:
      "Live classes, recorded videos or an app? Compare online fitness programs for women, what to check before you pay, and the warning signs to avoid.",
    category: "Home workouts",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    program: ["/plans", "Packages"],
    sources: ["nhsActivity"],
    intro:
      "The best online fitness program for you is one you'll still be using in three months. That depends less on the brand and more on the format, the class times, who's teaching and whether it covers food as well as exercise. We run one of these programs ourselves, but you can use this checklist to compare any of them.",
    sections: [
      {
        heading: "Which type of online program suits you?",
        table: {
          head: ["Type", "Good for", "Less good for"],
          rows: [
            ["Free YouTube videos", "Trying a workout before you pay for a program", "Staying consistent, or knowing what to do next"],
            ["Workout app", "Exercising alone, at any time of day", "Staying motivated without a trainer"],
            ["Live group classes", "A fixed routine, with a trainer leading you live", "Changing schedules, unless you also get recordings"],
            ["One-to-one coaching", "Personal attention, or a very specific goal", "Keeping the cost low"],
            ["Diet plan with workouts", "Losing weight, because food and exercise work together", "Women who only want to exercise"],
          ],
        },
      },
      {
        heading: "What to check before you pay",
        bullets: [
          "Class times in your own time zone, and whether you get recordings if you miss one.",
          "Who teaches the classes. If you'd rather train with women, check that every trainer is a woman.",
          "Who writes the diet plan, and what qualification they have.",
          "Whether the diet plan uses food you already cook, or needs powders and supplements.",
          "The full price, how many days you get for it, and the refund policy.",
          "A real way to contact them, such as WhatsApp or email, and a registered business name.",
        ],
      },
      {
        heading: "Warning signs",
        avoid: true,
        bullets: [
          "Promises of a fixed amount of weight loss in a few days.",
          "Very low-calorie diets with no medical supervision.",
          "Pills, teas or detox products you have to buy as part of the program.",
          "No refund policy, no address and no named staff.",
          "Nobody asks about your health, pregnancy or medication before you start.",
        ],
      },
      {
        heading: "How much exercise should the program include?",
        paragraphs: [
          "Health guidance for adults is at least 150 minutes of moderate activity a week, plus strengthening exercises for all the major muscles on at least two days. A good program gives you a mix of both, with easier versions of each move.",
        ],
      },
      {
        heading: "Where Fitness Zone fits",
        paragraphs: [
          "Fitness Zone is an online program for women, running since 2023. Live group classes last 50–55 minutes, six days a week, and every one is led by a female trainer. There are several class times a day, shown in your time zone, and recordings are provided. Customized diet plans are made by a dietitian from the food you cook at home, with no pills or powders, and you can take classes, a diet plan or both.",
          "It isn't the right choice if you want to train in person, or if you need medical treatment rather than fitness and nutrition support.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are online workout classes as good as a gym?",
        a: "For general fitness and weight loss, they can be, as long as you do them regularly and the exercises get harder over time. A gym is better if you want heavy weights or machines.",
      },
      {
        q: "Do I need equipment for online classes?",
        a: "Not to start. A mat, a chair and some space are enough for most beginner home workouts.",
      },
      {
        q: "Are live classes better than recorded workouts?",
        a: "Live classes help if you struggle with motivation, because there's a set time and a trainer. Recorded workouts are more flexible. A program that offers both gives you the most choice.",
      },
      {
        q: "Should I choose a diet plan, workouts or both?",
        a: "If your main goal is losing weight, start with a diet plan, or choose both. If you're happy with your weight and want strength and energy, workouts alone can be enough.",
      },
    ],
  },

  {
    slug: "pcos-diet-plan-weight-loss",
    title: "PCOS Diet Plan for Weight Loss (Sample Day Included)",
    metaTitle: "PCOS Diet Plan for Weight Loss: What to Eat",
    description:
      "What to eat with PCOS or PCOD using ordinary home-cooked food: five simple rules, easy swaps, a sample day and the myths you can safely ignore.",
    category: "PCOS & PCOD",
    date: "2026-10-22",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/pcos-diet-plan", "PCOS, PCOD & thyroid diet plan"],
    sources: ["nhsPcos", "whoPcos", "pcosReview"],
    intro:
      "You don't need expensive superfoods or a diet that bans bread and rice to manage PCOS. Most women with PCOS can make real progress with the food already cooked at home — by changing what goes on the plate, how much, and when. This guide shows how, whatever cuisine you cook.",
    sections: [
      {
        heading: "Why diet matters so much with PCOS",
        paragraphs: [
          "Many women with PCOS (polycystic ovary syndrome, also called PCOD, and now renamed PMOS by the NHS) have insulin resistance: the body needs more insulin than usual to handle the sugar from food. Higher insulin can push the ovaries to make more androgens, which is linked to irregular periods, acne, unwanted hair and weight that's hard to shift — especially around the belly.",
          "Even a small loss can help. Losing around 5–10% of your body weight — 4 to 8 kg for someone who weighs 80 kg — is widely reported to improve periods, insulin levels and other symptoms. You don't have to reach a 'perfect' weight to feel the difference.",
        ],
      },
      {
        heading: "The five rules that matter most",
        bullets: [
          "Protein at every meal — eggs, chicken, fish, beans, lentils, tofu or yogurt. Protein keeps you full and slows the rise in blood sugar.",
          "Fibre before refined carbs — fill half the plate with vegetables or salad, and choose wholegrain over white flour.",
          "Smaller portions of bread, rice and pasta, not zero — about a quarter of the plate works for most people.",
          "Drink fewer calories — sugar in tea and coffee, soft drinks and packaged juice add up fast.",
          "Eat at regular times — long gaps followed by a big dinner make cravings and blood sugar swings worse.",
        ],
      },
      {
        heading: "Easy food swaps",
        paragraphs: [
          "Small swaps you repeat every day beat a strict diet you abandon after a week.",
        ],
        table: {
          head: ["Instead of", "Try"],
          rows: [
            ["White bread or pastries", "Wholegrain bread, with an egg or yogurt"],
            [
              "A full plate of white rice or pasta",
              "A small portion with extra vegetables and protein",
            ],
            ["Two sugars in tea or coffee", "Cut down half a spoon at a time"],
            [
              "Crisps and fried snacks",
              "Roasted chickpeas or a small handful of nuts",
            ],
            ["Packaged juice", "A whole fruit — apple, orange, pear or berries"],
            ["Biscuits with tea", "Tea on its own, or with a few almonds"],
            [
              "Food cooked in a lot of oil",
              "The same dish with a measured spoon or two of oil",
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
              "Two-egg omelette with tomato and spinach and one slice of wholegrain toast — or oats cooked in milk with a few nuts",
            ],
            ["Mid-morning", "One fruit and 5–6 almonds"],
            [
              "Lunch",
              "Chicken or lentils with a big salad and a small portion of wholegrain bread or rice",
            ],
            ["Evening", "Plain yogurt, or a handful of roasted chickpeas"],
            [
              "Dinner",
              "Grilled chicken, fish or tofu with plenty of cooked vegetables",
            ],
          ],
        },
        note: "Have a thyroid condition or diabetes, or take medication such as metformin? Plan around it with your doctor or dietitian.",
      },
      {
        heading: "Movement: the other half of PCOS care",
        paragraphs: [
          "Exercise improves how your body responds to insulin, even before you lose any weight. The general guidance for adults is at least 150 minutes of moderate activity a week — a brisk 30-minute walk five days a week counts — plus strength training on two days.",
          "Strength work matters with PCOS because muscle uses blood sugar. Squats, lunges, push-ups against a wall and glute bridges at home are a good start.",
        ],
      },
      {
        heading: "PCOS diet myths",
        avoid: true,
        bullets: [
          'Myth: "You must stop eating bread and rice." In fact, the portion and the type of grain matter far more than cutting them out.',
          'Myth: "Dairy and gluten are banned." In fact, there\'s no need to cut them unless you have a diagnosed intolerance or your doctor advises it.',
          'Myth: "A PCOS tea or supplement will fix it." In fact, none replaces a balanced diet, movement and medical care.',
          'Myth: "Skipping breakfast helps." In fact, for many women it leads to bigger cravings later in the day.',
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
        q: "Is PMOS the same as PCOS?",
        a: "Yes. The NHS now uses the name PMOS, short for polyendocrine metabolic ovarian syndrome, for the condition that was called PCOS. The food advice in this guide applies to both names.",
      },
      {
        q: "Can I eat rice with PCOS?",
        a: "Yes, in a smaller portion. A small cup of rice with plenty of vegetables and some protein is a better choice than a full plate of rice on its own.",
      },
      {
        q: "Is bread good or bad for PCOS?",
        a: "Wholegrain bread is a reasonable choice in a sensible portion — usually one or two slices a meal, depending on your needs. White bread and pastries are best kept occasional.",
      },
      {
        q: "How much weight do I need to lose to help PCOS?",
        a: "Losing around 5–10% of your body weight is widely reported to improve periods and other PCOS symptoms.",
      },
      {
        q: "Which fruits are best with PCOS?",
        a: "Whole fruits with fibre — apples, pears, oranges and berries — eaten one portion at a time. Juice is better kept occasional.",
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
      "Postpartum Weight Loss While Breastfeeding: A Safe Guide for New Moms",
    metaTitle: "Postpartum Weight Loss While Breastfeeding",
    description:
      "When to start losing baby weight, how fast is safe while breastfeeding, which foods help most, and a sample day of simple meals for new moms.",
    category: "Postpartum",
    date: "2026-10-22",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/postpartum-weight-loss", "Postpartum weight loss program"],
    sources: ["eatrightBreastfeeding", "nichdBreastfeeding"],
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
          "Most women lose pregnancy weight gradually over six months to a year. That's a normal pace.",
        ],
      },
      {
        heading: "Do special foods help you make more milk?",
        paragraphs: [
          "Many families give new mothers rich, sweet foods, and shops sell lactation cookies and teas. There's little evidence they increase milk supply, and many are high in sugar, butter and calories.",
          "You can still enjoy a small portion, but count it as part of your day's food, not an extra. Get most of your nourishment from regular food: eggs, chicken, fish, beans, vegetables, whole grains and yogurt. Check with your doctor or midwife before using herbal teas or supplements while breastfeeding.",
        ],
      },
      {
        heading: "What to eat: the breastfeeding plate",
        bullets: [
          "Protein at each meal — eggs, chicken, fish, beans, lentils, tofu, milk or yogurt.",
          "Calcium every day — milk, yogurt, cheese or fortified plant milk.",
          "Iron-rich food — meat, beans, lentils, spinach and eggs — especially if you lost a lot of blood at delivery.",
          "Whole grains — wholegrain bread, oats and brown rice rather than white flour.",
          "Plenty of vegetables and fruit for fibre, which also helps with constipation after birth.",
          "Water by your side whenever you feed. Drink whenever you're thirsty.",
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
              "Oats cooked in milk with nuts, or two eggs with wholegrain toast",
            ],
            ["Mid-morning", "A fruit and a glass of milk"],
            [
              "Lunch",
              "Chicken or lentils with vegetables, and rice or wholegrain bread",
            ],
            [
              "Evening",
              "Yogurt, nuts, or hummus with vegetable sticks",
            ],
            [
              "Dinner",
              "Fish, chicken or beans with a big serving of vegetables and a portion of rice, pasta or potatoes",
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
        q: "Do lactation cookies and teas work?",
        a: "There's little good evidence that they increase milk supply, and the cookies are often high in sugar and calories. If you're worried about your supply, speak to your doctor, midwife or a lactation consultant.",
      },
      {
        q: "When can I exercise after a C-section?",
        a: "Gentle walking is usually encouraged early, but wait for your doctor's go-ahead — often after your postpartum check-up — before anything more.",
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
    sources: ["nhsActivity"],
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
    slug: "7-day-weight-loss-meal-plan-women",
    title: "7-Day Weight Loss Meal Plan for Women (Simple Home Cooking)",
    metaTitle: "7-Day Weight Loss Meal Plan for Women",
    description:
      "A simple 7-day weight loss meal plan for women using home-cooked food you can find in any country, with a plate rule, snacks and easy swaps.",
    category: "Weight loss",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/online-diet-plan", "Customized online diet plan"],
    sources: ["harvardPlate"],
    intro:
      "You don't need special products to lose weight, or to cook separately from your family. This 7-day plan uses ordinary food you can buy almost anywhere, and every meal can be changed to suit your own cuisine. Use it as a starting point and adjust the portions to your hunger and routine.",
    sections: [
      {
        heading: "The plate rule behind every meal",
        bullets: [
          "Half the plate: vegetables or salad.",
          "A quarter: protein, such as chicken, fish, eggs, beans, lentils, tofu or yogurt.",
          "A quarter: rice, bread, pasta or potatoes. Choose wholegrain when you can.",
          "A small amount of healthy fat, such as olive oil, nuts or avocado.",
        ],
      },
      {
        heading: "The 7-day meal plan",
        paragraphs: [
          "This is a general example, not a prescription.",
        ],
        table: {
          head: ["Day", "Breakfast", "Lunch", "Dinner"],
          rows: [
            [
              "Monday",
              "Two eggs with vegetables, one slice of wholegrain toast",
              "Lentil soup with a large salad",
              "Grilled chicken, roasted vegetables, a small potato",
            ],
            [
              "Tuesday",
              "Oats cooked in milk with fruit and a few nuts",
              "Chicken and salad wrap",
              "Baked fish, vegetables, a small portion of rice",
            ],
            [
              "Wednesday",
              "Plain yogurt with berries or chopped fruit and oats",
              "Chickpea salad with olive oil and lemon",
              "Stir-fried chicken or tofu with vegetables and rice",
            ],
            [
              "Thursday",
              "Omelette with spinach and tomato",
              "Tuna or bean salad with one slice of bread",
              "Lean mince with tomato sauce, vegetables and a little pasta",
            ],
            [
              "Friday",
              "Oats with banana and cinnamon",
              "Leftover mince with a large salad",
              "Fish or prawns with vegetables and rice",
            ],
            [
              "Saturday",
              "Boiled eggs, one slice of toast, one fruit",
              "Vegetable and bean soup, plain yogurt",
              "Homemade chicken curry with vegetables and a small portion of rice",
            ],
            [
              "Sunday",
              "Vegetable omelette with one slice of toast",
              "Grilled chicken or bean bowl with rice and salad",
              "Lentil stew with vegetables",
            ],
          ],
        },
        note: "Pregnant, breastfeeding, diabetic, or on regular medication? Ask your doctor or dietitian before following any meal plan.",
      },
      {
        heading: "Snacks and drinks",
        bullets: [
          "One whole fruit, or vegetable sticks with hummus.",
          "A small handful of unsalted nuts.",
          "Plain yogurt.",
          "Water, or tea and coffee with little or no sugar.",
        ],
      },
      {
        heading: "Swap meals for your own cuisine",
        paragraphs: [
          "Keep the plate rule and change the food. That way the plan works wherever you live and whatever you like to cook.",
        ],
        table: {
          head: ["In the plan", "Swap with"],
          rows: [
            ["Rice or bread", "Pasta, potatoes, couscous, tortillas or flatbread"],
            ["Chicken", "Fish, eggs, lean beef, beans, lentils or tofu"],
            ["Oats", "Wholegrain cereal without added sugar, or eggs and toast"],
            ["Salad", "Any cooked vegetables, soup or slaw"],
            ["Milk or yogurt", "Unsweetened fortified soya milk or yogurt"],
          ],
        },
      },
      {
        heading: "How much weight can you lose in 7 days?",
        paragraphs: [
          "About half a kilo a week is a realistic pace, sometimes up to one kilo. The first week can show a bigger drop, but part of that is water. Plans that promise much more rely on eating far too little, and the weight usually comes back.",
        ],
      },
      {
        heading: "How to keep going after week one",
        bullets: [
          "Repeat the meals you enjoyed and swap the ones you didn't.",
          "Weigh yourself once a week, at the same time of day.",
          "Add a brisk walk or a home workout on most days.",
          "If nothing changes after 3–4 weeks, look first at how much cooking oil you use, sugary drinks and portion sizes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I follow this meal plan for a month?",
        a: "Yes. Repeat the week and swap meals for variety. Your portions should change as your weight and routine change, which is where a personal plan helps.",
      },
      {
        q: "Do I have to give up bread, rice or pasta?",
        a: "No. Keep them to about a quarter of your plate and fill the rest with vegetables and protein.",
      },
      {
        q: "Is this plan suitable for vegetarians?",
        a: "Yes. Replace the meat and fish with eggs, beans, lentils, chickpeas, tofu or yogurt.",
      },
      {
        q: "What if I'm still hungry?",
        a: "Add more vegetables and protein first. If you feel weak or dizzy, you're probably eating too little, so eat more and speak to your doctor if it continues.",
      },
    ],
  },

  {
    slug: "food-calorie-chart",
    title: "Food Calorie Chart: Everyday Foods and Portions from Around the World",
    metaTitle: "Food Calorie Chart for Everyday Foods",
    description:
      "A simple calorie chart for everyday foods: bread, rice, pasta, chicken, eggs, fruit, snacks and drinks, with easy ways to cut calories without dieting.",
    category: "Weight loss",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/online-diet-plan", "Customized online diet plan"],
    sources: ["usda"],
    intro:
      "Home-cooked food doesn't come with a label, so it's hard to know what you're really eating. This chart gives approximate calories for common foods from different cuisines. Brands, recipes and portions vary, so use it to compare foods rather than to count every bite.",
    sections: [
      {
        heading: "Bread, rice, pasta and grains",
        table: {
          head: ["Food", "Portion", "Calories (approx.)"],
          rows: [
            ["Wholegrain bread", "1 medium slice", "80"],
            ["Roti or chapati", "1 medium, plain", "120"],
            ["Naan", "1 small (90 g)", "260"],
            ["White rice", "1 cup, cooked", "205"],
            ["Pasta", "1 cup, cooked", "200–220"],
            ["Oats", "1 cup, cooked in water", "155"],
            ["Baked potato", "1 medium", "160"],
          ],
        },
      },
      {
        heading: "Protein and dairy",
        table: {
          head: ["Food", "Portion", "Calories (approx.)"],
          rows: [
            ["Chicken breast", "100 g, cooked, no skin", "165"],
            ["Salmon", "100 g, cooked", "205"],
            ["Egg", "1 large, boiled", "75–80"],
            ["Lentils", "1 cup, cooked", "230"],
            ["Chickpeas", "1 cup, cooked", "270"],
            ["Whole milk", "1 cup", "150"],
            ["Cheddar cheese", "30 g", "120"],
          ],
        },
      },
      {
        heading: "Fruit, nuts and fats",
        table: {
          head: ["Food", "Portion", "Calories (approx.)"],
          rows: [
            ["Apple", "1 medium", "95"],
            ["Banana", "1 medium", "105"],
            ["Avocado", "Half a medium one", "160"],
            ["Almonds", "10 nuts", "70"],
            ["Olive or cooking oil", "1 tablespoon", "120"],
            ["Butter", "1 tablespoon", "100"],
          ],
        },
      },
      {
        heading: "Takeaway food, snacks and drinks",
        table: {
          head: ["Food", "Portion", "Calories (approx.)"],
          rows: [
            ["Cheese pizza", "1 slice", "285"],
            ["Chicken biryani", "1 cup", "290 or more"],
            ["Samosa", "1 small to large", "80–310"],
            ["Cola", "1 can (330 ml)", "140"],
            ["Sugar", "1 teaspoon", "16"],
          ],
        },
        note: "Restaurant portions are usually larger and cooked with more oil than home food, so the real number is often higher.",
      },
      {
        heading: "Where the hidden calories are",
        bullets: [
          "Cooking oil and butter: four extra tablespoons of oil in a family dish add nearly 500 calories to the pot.",
          "Drinks: juice, soft drinks and sweet coffee add calories without filling you up.",
          "Second helpings: one more cup of rice adds about 200 calories.",
          "Dressings, sauces and tasting while you cook.",
        ],
      },
      {
        heading: "Simple ways to cut calories and keep your usual meals",
        bullets: [
          "Measure oil with a spoon instead of pouring from the bottle.",
          "Fill half your plate with vegetables before adding anything else.",
          "Grill, bake or air-fry food you'd normally deep-fry.",
          "Cut the sugar in your tea or coffee by half a spoon each week.",
        ],
      },
      {
        heading: "How many calories do you need?",
        paragraphs: [
          "That depends on your age, height, weight and how active you are. Use our free calorie and BMI calculator for women to get your own number, then use this chart to see how your usual day compares.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is bread or rice better for weight loss?",
        a: "Neither is better on its own. What matters is how much you eat: a slice of wholegrain bread has about 80 calories and a cup of cooked rice about 205. Wholegrain versions have more fibre, which helps you stay full.",
      },
      {
        q: "Which foods are low in calories but filling?",
        a: "Vegetables, broth-based soups, boiled potatoes, eggs, beans, lentils, plain yogurt and whole fruit are filling for the calories they contain.",
      },
      {
        q: "Do I need to count calories to lose weight?",
        a: "No. Many women do well with smaller portions, less oil and more vegetables and protein. Counting for a few days can help you spot where the extra calories come from.",
      },
      {
        q: "Why do calorie charts show different numbers?",
        a: "Portion sizes, brands and recipes differ, and so does the amount of oil used. Treat every chart as an estimate.",
      },
    ],
  },

  {
    slug: "thyroid-diet-plan-weight-loss",
    title: "Thyroid Diet Plan for Weight Loss (Hypothyroidism)",
    metaTitle: "Thyroid Diet Plan for Weight Loss",
    description:
      "What to eat with an underactive thyroid using everyday home-cooked food, a sample day, and how coffee, tea and supplements affect your tablet.",
    category: "Thyroid",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/pcos-diet-plan", "PCOS, PCOD & thyroid diet plan"],
    sources: ["nhsLevothyroxine", "uclaThyroid"],
    intro:
      "An underactive thyroid (hypothyroidism) can make weight harder to lose, but it doesn't make it impossible. No food cures a thyroid condition. What works is the right treatment from your doctor, plus steady, filling meals from the food you already cook.",
    sections: [
      {
        heading: "Why weight is harder to lose with hypothyroidism",
        paragraphs: [
          "Thyroid hormones help set how fast your body uses energy. When levels are low, that slows down, and many women feel tired, cold and heavier than usual. Some of the gain is often water rather than fat.",
          "Once treatment brings your levels back to normal, weight loss works much as it does for anyone else: eating slightly less than you use, moving regularly and being patient. That's why testing and the right dose come first, and diet second.",
        ],
      },
      {
        heading: "Your thyroid tablet, coffee and breakfast",
        paragraphs: [
          "Food and drinks can stop levothyroxine from being absorbed properly, so when you take it matters.",
        ],
        bullets: [
          "It's usually taken on an empty stomach with water, 30–60 minutes before breakfast, tea or coffee.",
          "Keep calcium and iron supplements at least 4 hours apart from it.",
          "If you eat soya often, tell your doctor, as your levels may need closer checks.",
          "Never change or stop your dose because you're dieting. Ask your doctor to review it if your weight changes a lot.",
        ],
      },
      {
        heading: "What to put on your plate",
        bullets: [
          "Protein at every meal: eggs, chicken, fish, beans, lentils or yogurt.",
          "Fibre from vegetables, salad, whole fruit and whole grains, which also helps with constipation, a common thyroid symptom.",
          "A small portion of bread, rice, pasta or potatoes at main meals, rather than none.",
          "Iodised salt in normal cooking amounts. Avoid kelp or high-dose iodine supplements unless your doctor prescribes them.",
          "Less sugar, pastries and deep-fried snacks, which add calories without filling you up.",
        ],
      },
      {
        heading: "A sample day for hypothyroidism",
        table: {
          head: ["Time", "Example"],
          rows: [
            ["On waking", "Thyroid tablet with plain water, as prescribed"],
            [
              "Breakfast",
              "30–60 minutes later: two eggs with vegetables and one slice of wholegrain toast, then tea or coffee with little sugar",
            ],
            ["Mid-morning", "One fruit, such as an apple, orange or pear"],
            [
              "Lunch",
              "Chicken or lentils with cooked vegetables, salad and a small portion of rice or bread",
            ],
            ["Evening", "Plain yogurt or a few nuts"],
            [
              "Dinner",
              "Grilled fish or chicken with vegetables, and a small potato if you're hungry",
            ],
          ],
        },
        note: "This is a general example. Your tablet timing and portions should follow your own doctor's and dietitian's advice.",
      },
      {
        heading: "Do you need to avoid cabbage and broccoli?",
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
        a: "Yes. Once your thyroid levels are well controlled with treatment, eating slightly fewer calories than you use, getting enough protein and moving regularly work as they do for other women.",
      },
      {
        q: "Can I drink coffee or tea after my thyroid tablet?",
        a: "Wait 30–60 minutes. Tea and coffee taken with the tablet can reduce how much of it your body absorbs.",
      },
      {
        q: "Is rice bad for thyroid patients?",
        a: "No. For weight loss, keep to a small cup with some protein and plenty of vegetables.",
      },
      {
        q: "Should I go gluten-free for my thyroid?",
        a: "Not unless you've been diagnosed with coeliac disease or your doctor advises it. Wholegrain bread is fine for most women with hypothyroidism.",
      },
    ],
  },

  {
    slug: "how-to-lose-belly-fat-at-home-women",
    title: "How to Lose Belly Fat at Home for Women: Food, Exercise and Habits",
    metaTitle: "How to Lose Belly Fat at Home for Women",
    description:
      "What reduces belly fat at home: simple food changes, a weekly workout with no equipment, and why crunches and detox drinks don't work on their own.",
    category: "Weight loss",
    date: "2026-12-23",
    updated: "2026-12-23",
    author: "Fitness Zone Team",
    reviewedBy: "sobia-sadia",
    reviewed: "2026-12-23",
    program: ["/home-workout-for-women", "Live home workouts for women"],
    sources: ["bhfBelly", "sydneySpot", "nhsActivity"],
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
          "Cut sugar in tea and coffee, soft drinks and packaged juice first.",
          "Have protein at every meal: eggs, chicken, fish, beans, lentils or yogurt.",
          "Fill half your plate with vegetables or salad.",
          "Keep a small portion of bread, rice or pasta at meals instead of cutting them out.",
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
        avoid: true,
        bullets: [
          "Hundreds of crunches: they strengthen muscle but don't burn the fat above it.",
          "Green tea, lemon water and detox drinks: fine to drink, but they don't burn fat.",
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
        q: "Does lemon water or green tea reduce belly fat?",
        a: "Not by itself. It helps only when it replaces a sugary drink.",
      },
      {
        q: "How do I lose belly fat after pregnancy?",
        a: "Wait for your doctor's clearance, then build up slowly with walking, gentle core work and balanced meals. If you're breastfeeding, avoid strict dieting.",
      },
    ],
  },
];

// Guides that were renamed or replaced: old slug -> new slug. vercel.json
// redirects these for search engines; BlogPost covers links opened in the app.
export const movedPosts = {
  "pcos-diet-plan-desi-food": "pcos-diet-plan-weight-loss",
  "thyroid-diet-plan-weight-loss-desi-food": "thyroid-diet-plan-weight-loss",
  "pakistani-diet-plan-for-weight-loss-women": "7-day-weight-loss-meal-plan-women",
  "7-day-pakistani-diet-plan-weight-loss": "7-day-weight-loss-meal-plan-women",
  "ramadan-diet-plan-weight-loss-women": "7-day-weight-loss-meal-plan-women",
};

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
