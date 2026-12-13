import Link from 'next/link';

/* ════════════════════════════════════════════════════════════
   GARDEN POSTS — batch 1 (5 posts)
   Same shape as the posts in page.jsx, plus these OPTIONAL fields:
     isoDate            → '2026-12-13' (used for schema datePublished)
     faq: [{q, a}]      → FAQ block + FAQPage schema (answers = plain text)
   Section extras:
     image: {src, alt, caption}   → inline image
     table: {headers, rows}       → responsive table
   Inline internal links in any text: [anchor text](/blog/slug)
   To add more posts later: create gardenPosts2.js in the same shape
   and spread it in page.jsx.
════════════════════════════════════════════════════════════ */

const PHONE = '(972) 755-9019';

export const gardenPosts = {

  /* ─────────────── 1. SEED SPACING ─────────────── */
  'vegetable-seed-spacing-guide-texas': {
    title:    `Vegetable Spacing Chart: How Far Apart to Plant in Texas`,
    date:     `December 2026`,
    isoDate:  `2026-12-13`,
    readTime: `7 min read`,
    category: `Vegetable Gardening`,
    image:    `https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&q=85&fit=crop`,
    excerpt:  `Use this vegetable spacing chart for Texas gardens. Learn how far apart to plant lettuce, tomatoes, squash and more, plus raised bed and drip irrigation tips.`,
    keywords: [`vegetable spacing chart`, `how far apart to plant vegetables`, `vegetable seed spacing guide`, `square foot gardening spacing`, `Texas vegetable garden spacing`, `Dallas vegetable garden`],
    sections: [
      {
        heading: null,
        body: `Spacing is the most overlooked decision in a vegetable garden. Most gardeners think about soil, sun, and water, then plant by eye. Crowded plants compete for water, nutrients, light, and root space, and the result is smaller harvests and more disease.\n\nThis vegetable spacing chart tells you how far apart to plant the most common crops, how to space them in rows and raised beds, and how to adjust for Texas heat. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth set up gardens that grow well and use water wisely.`,
      },
      {
        heading: `Why Vegetable Spacing Matters`,
        body: `Every plant needs room both above and below the soil. When vegetables are packed too tightly, they compete for:`,
        list: [`Water and nutrients`, `Sunlight`, `Root space`, `Air circulation`],
        listNote: `Poor airflow keeps leaves wet longer, which invites powdery mildew, fungus, and pests. In humid North Texas springs, that matters even more. Proper spacing also makes watering, weeding, and harvesting much easier.`,
      },
      {
        heading: `Seed Spacing vs. Final Plant Spacing`,
        body: `Seed packets can be confusing because they often list two numbers. Sow spacing is how far apart you drop seeds. Final spacing is how far apart plants should stand after you thin them. The charts below show final spacing, which is the number that matters for healthy growth.\n\nIt is normal to sow a little thicker than the final spacing and thin seedlings later. Thinning is covered below.`,
      },
      {
        heading: `Leafy Greens Spacing`,
        body: `Leafy crops tolerate closer spacing, but they still need airflow to prevent moisture buildup.`,
        table: {
          headers: [`Vegetable`, `Plant Spacing`, `Row Spacing`],
          rows: [
            [`Lettuce`, `6–8 inches`, `12–18 inches`],
            [`Spinach`, `3–4 inches`, `12 inches`],
            [`Kale`, `12–18 inches`, `18–24 inches`],
          ],
        },
      },
      {
        heading: `Root Vegetable Spacing`,
        body: `Root crops need room underground. Plant them too close and they come out misshapen or undersized.`,
        table: {
          headers: [`Vegetable`, `Plant Spacing`, `Row Spacing`],
          rows: [
            [`Carrots`, `2–3 inches`, `12 inches`],
            [`Radishes`, `1–2 inches`, `12 inches`],
            [`Beets`, `3–4 inches`, `12–18 inches`],
          ],
        },
        image: {
          src: `https://images.unsplash.com/photo-1447175008436-054170c2e979?w=1000&q=80&fit=crop`,
          alt: `Freshly harvested carrots with full, evenly shaped roots from properly spaced garden rows`,
          caption: `Properly spaced root crops grow straight and evenly sized.`,
        },
      },
      {
        heading: `Tomato, Pepper, and Eggplant Spacing`,
        body: `Fruiting vegetables get large, so plan for the mature plant, not the seedling. Good spacing improves sun exposure and reduces disease pressure.`,
        table: {
          headers: [`Vegetable`, `Plant Spacing`, `Row Spacing`],
          rows: [
            [`Tomatoes`, `18–24 inches`, `24–36 inches`],
            [`Peppers`, `12–18 inches`, `18–24 inches`],
            [`Eggplant`, `18–24 inches`, `24–36 inches`],
          ],
        },
      },
      {
        heading: `Vine Crop Spacing`,
        body: `Vining plants need the most room. A trellis can cut the ground space you need significantly, and it lifts leaves and fruit off hot, damp soil.`,
        table: {
          headers: [`Vegetable`, `Plant Spacing`, `Row Spacing`],
          rows: [
            [`Cucumbers`, `12–18 inches`, `36–48 inches`],
            [`Squash`, `24–36 inches`, `36–60 inches`],
            [`Watermelon`, `36–48 inches`, `60–96 inches`],
          ],
        },
      },
      {
        heading: `Raised Bed and Square Foot Spacing`,
        body: `Raised beds allow tighter planting than traditional rows because you never walk on the soil and can feed and water the whole bed evenly. The square foot method divides a bed into 1 foot squares:`,
        table: {
          headers: [`Vegetable`, `Plants per Square Foot`],
          rows: [
            [`Tomato (caged or trellised)`, `1`],
            [`Lettuce`, `4`],
            [`Spinach`, `9`],
            [`Carrots`, `16`],
          ],
        },
        listNote: `As a rule of thumb, small crops fit 4 to 16 per square foot, medium crops fit 1 per square foot, and large sprawling crops need 2 to 4 square feet each. Raised beds also warm up faster in spring, which helps in the clay soil common across North Texas.`,
      },
      {
        heading: `How to Thin Seedlings the Right Way`,
        body: `Even perfectly spaced seeds often come up too thick. Thinning feels wasteful, but it is what gives the remaining plants room to thrive.`,
        list: [`Wait until seedlings have their first true leaves, usually 2 to 3 inches tall`, `Water the bed first so the soil is soft`, `Use small scissors to snip extra seedlings at soil level instead of pulling them, which can damage the roots of the plants you are keeping`, `Thin to the final spacing in the charts above`, `Eat the thinnings. Baby lettuce, spinach, beets, and radish greens are all edible`],
      },
      {
        heading: `Spacing Tips for Texas Gardens`,
        body: `In Dallas and across North Texas, spacing also helps you manage heat and humidity.`,
        list: [`Slightly closer spacing in summer can shade the soil and hold moisture, but never close enough to block airflow`, `Tomatoes, peppers, squash, and cucumbers need the most airflow in peak summer humidity`, `Space plants so a drip line or soaker hose can run beside each row, which keeps water at the roots and leaves dry`, `Group plants with similar water needs together so one irrigation zone can serve them all`],
        listNote: `Not sure how to water a garden bed? Our guide to [how much water your sprinklers use](/blog/how-much-water-do-sprinklers-use) shows how to measure what each zone delivers. Pair spacing with [the right soil temperature for planting](/blog/seed-germination-soil-temperature-texas) and you remove most of the guesswork.`,
      },
      {
        heading: `Common Spacing Mistakes`,
        list: [`Spacing by seed size instead of mature plant size. A tiny tomato seed becomes a plant several feet wide`, `Skipping thinning after seeds come up`, `Planting in rows too narrow to walk, weed, or harvest`, `Ignoring trellis needs until vines are already tangled`, `Mixing thirsty and drought tolerant crops in the same irrigation zone`],
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience with North Texas clay soil and heat`, `Drip and zone layouts for garden beds`, `Smart controller setup that matches plant water needs`, `Focus on water savings and plant health`, `Clear, honest recommendations`],
        listNote: `A well spaced garden is only half the equation. Even watering finishes the job.`,
      },
    ],
    faq: [
      { q: `How far apart should I plant tomatoes in Texas?`, a: `Space tomato plants 18 to 24 inches apart in rows 24 to 36 inches apart. Cage or stake them early so the plants stay upright and air can move through the leaves.` },
      { q: `Can I plant vegetables closer together in a raised bed?`, a: `Yes. Raised beds allow tighter spacing than rows. A common approach is 1 tomato, 4 lettuce, 9 spinach, or 16 carrots per square foot.` },
      { q: `Do I need to thin seedlings?`, a: `Yes. Even if you plant seeds at the right spacing, thin crowded seedlings once they have their first true leaves so the remaining plants have room to grow.` },
      { q: `Does spacing affect disease in humid weather?`, a: `Yes. Crowded plants stay wet longer and trap humidity, which encourages powdery mildew and fungus. Good spacing improves airflow and helps leaves dry faster.` },
    ],
    ctaText: `Want your garden beds watered evenly without waste?\n\nCall ${PHONE} to schedule a garden and irrigation evaluation in Dallas/Ft. Worth.\n\nSprinklers and Lawns helps you set up drip and zone watering that fits how your garden is planted.`,
  },

  /* ─────────────── 2. GERMINATION TEMPERATURE ─────────────── */
  'seed-germination-soil-temperature-texas': {
    title:    `Seed Germination Temperature Chart for Texas Gardens`,
    date:     `December 2026`,
    isoDate:  `2026-12-12`,
    readTime: `8 min read`,
    category: `Vegetable Gardening`,
    image:    `https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?w=1200&q=85&fit=crop`,
    excerpt:  `Check soil temperature before you plant. Our germination chart shows minimum and ideal soil temps for common vegetables, plus Dallas timing tips.`,
    keywords: [`seed germination temperature chart`, `soil temperature for planting vegetables`, `best soil temperature for seeds`, `when to plant vegetables in Texas`, `germination time vegetables`, `soil thermometer`],
    sections: [
      {
        heading: null,
        body: `Getting seeds to sprout is not just about water and sunshine. Soil temperature decides whether a seed sprouts in four days, sprouts in three weeks, or rots in the ground.\n\nThis guide gives you a seed germination temperature chart for common vegetables, explains how long each crop takes to emerge, and shows how to read your soil before you plant. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth get more from their gardens by watering at the right time and in the right amount.`,
      },
      {
        heading: `Why Soil Temperature Matters for Germination`,
        body: `Every seed has a temperature range where it germinates best. Soil temperature, not air temperature, is what counts at planting time.`,
        subsections: [
          { sub: `When Soil Is Too Cold`, items: [`Germination slows down or stops`, `Seeds are more likely to rot`, `Seedlings come up unevenly`] },
          { sub: `When Soil Is in the Ideal Range`, items: [`Seeds sprout faster`, `Roots develop stronger`, `Plants establish earlier and grow more evenly`] },
        ],
      },
      {
        heading: `Cool-Season Vegetables`,
        body: `These seeds germinate in cooler soil, so they are the first crops of the year and the first of the fall garden.`,
        table: {
          headers: [`Vegetable`, `Minimum Soil Temp`, `Ideal Range`],
          rows: [
            [`Lettuce`, `35°F`, `45–75°F`],
            [`Spinach`, `40°F`, `45–70°F`],
            [`Peas`, `40°F`, `45–75°F`],
            [`Carrots`, `45°F`, `55–75°F`],
            [`Radishes`, `40°F`, `50–75°F`],
          ],
        },
      },
      {
        heading: `Warm-Season Vegetables`,
        body: `Planting these too early is one of the most common causes of poor germination.`,
        table: {
          headers: [`Vegetable`, `Minimum Soil Temp`, `Ideal Range`],
          rows: [
            [`Tomatoes`, `50°F`, `65–85°F`],
            [`Peppers`, `60°F`, `70–90°F`],
            [`Cucumbers`, `60°F`, `70–95°F`],
            [`Squash`, `60°F`, `70–95°F`],
            [`Beans`, `60°F`, `70–90°F`],
          ],
        },
        listNote: `Most Texas gardeners set out tomato and pepper transplants rather than direct seeding. For transplants, wait until soil is consistently above 65°F so the roots can establish.`,
      },
      {
        heading: `Heat-Loving Vegetables`,
        body: `These crops struggle in cool soil and perform best once the ground has fully warmed.`,
        table: {
          headers: [`Vegetable`, `Minimum Soil Temp`, `Ideal Range`],
          rows: [
            [`Okra`, `65°F`, `80–95°F`],
            [`Watermelon`, `70°F`, `80–95°F`],
            [`Sweet Potatoes`, `65°F`, `75–95°F`],
          ],
        },
        image: {
          src: `https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1000&q=80&fit=crop`,
          alt: `Watering young vegetable seedlings in a garden bed with a watering can`,
          caption: `Gentle, consistent moisture matters more than heavy watering while seeds germinate.`,
        },
      },
      {
        heading: `A Texas Catch: Soil Can Be Too Hot Too`,
        body: `Most charts only warn about cold soil, but in North Texas heat is a problem for cool-season seeds. Lettuce and spinach germinate poorly when soil climbs above roughly 75 to 80°F, which describes a typical August or early September bed in Dallas.\n\nIf you are starting a fall garden, shade the seedbed with a cloth, water lightly twice a day to cool the surface, and consider planting in the evening. Keep the soil evenly moist, and expect better results as temperatures ease into fall.`,
      },
      {
        heading: `How Long Do Seeds Take to Germinate?`,
        body: `Knowing the timeline keeps you from digging up seeds that are simply taking their time.`,
        table: {
          headers: [`Vegetable`, `Typical Germination Time`],
          rows: [
            [`Radishes`, `3–5 days`],
            [`Lettuce`, `3–7 days`],
            [`Beans`, `7–10 days`],
            [`Carrots`, `10–14 days`],
            [`Peppers`, `10–21 days`],
          ],
        },
        listNote: `Rule of thumb: wait 1.5 times the expected germination time before you replant. Carrots listed at 10 to 14 days can reasonably take up to 21 days in cool soil.`,
      },
      {
        heading: `How to Check Soil Temperature`,
        body: `Guessing leads to inconsistent results. A soil thermometer costs very little and is the most useful gardening tool you can own.`,
        list: [`Insert the probe 2 to 4 inches deep, which is typical planting depth`, `Check early in the morning, when soil is at its coolest and the reading is most consistent`, `Take readings for 3 to 5 days in a row to confirm a trend rather than one warm afternoon`, `Check before planting sensitive crops like tomatoes, peppers, and okra`],
      },
      {
        heading: `Choosing a Soil Thermometer`,
        subsections: [
          { sub: `Analog Soil Thermometer`, items: [`Simple, durable, and effective for most gardeners`, `Look for a stainless steel probe and clear markings`] },
          { sub: `Digital Probe Thermometer`, items: [`Faster, more precise readings`, `Great if you start seeds often or manage several beds`] },
          { sub: `Smart Garden Sensors`, items: [`Track temperature and moisture over time`, `Helpful for fine-tuning irrigation and planting schedules`] },
        ],
      },
      {
        heading: `Best Practices for Germination Success`,
        list: [`Plant by soil temperature, not the calendar`, `Wait for consistent readings over several days`, `Use mulch or row covers to stabilize soil warmth`, `Keep seeds evenly moist, but avoid overwatering in cool soil because wet, cold soil is where seeds rot`, `Water gently, in short cycles, so seeds are not washed out or buried`],
        listNote: `If your garden beds run on an automatic system, short morning cycles work better than one long soak while seeds are germinating. Our guide to [watering by temperature](/blog/watering-by-temperature-texas-lawns) explains how to scale run times as the weather changes.`,
      },
      {
        heading: `Seed Starting Tips for Dallas/Ft. Worth`,
        body: `Soil in North Texas warms quickly in spring, but it can swing back after a late cold snap. Early spring warmth can tempt you into planting tomatoes and peppers too soon.`,
        list: [`Check soil temperature, not just warm daytime air`, `Use raised beds to warm soil faster in early spring`, `Keep row cover or frost cloth on hand for late cold snaps`, `Wait for soil to stay above 65°F before planting tomatoes and peppers`],
        listNote: `Once seeds are up, set the right [plant spacing](/blog/vegetable-seed-spacing-guide-texas) and follow the [bloom-based planting guide](/blog/texas-bloom-based-vegetable-planting-guide) to time each crop.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience with North Texas soil and weather swings`, `Smart controllers that adjust run times to conditions`, `Drip irrigation for garden beds`, `Focus on water savings and healthy plants`, `Clear, practical guidance`],
      },
    ],
    faq: [
      { q: `What is the best soil temperature for planting vegetable seeds?`, a: `It depends on the crop. Cool-season vegetables like lettuce, spinach, and peas germinate in soil from about 40 to 75°F. Warm-season crops like beans, squash, and cucumbers need at least 60°F, and okra and watermelon do best above 65 to 70°F.` },
      { q: `How do I check soil temperature without a thermometer?`, a: `A soil thermometer is the most reliable method. Without one, you can use natural signals such as spring blooms, but a thermometer reading at 2 to 4 inches deep is far more accurate.` },
      { q: `How long should I wait before replanting seeds that did not sprout?`, a: `Wait about 1.5 times the expected germination time. For example, if carrots usually take 10 to 14 days, give them up to three weeks before you replant.` },
      { q: `Can soil be too hot for seeds in Texas?`, a: `Yes. Lettuce and spinach germinate poorly when soil is above about 75 to 80°F, so shade and cool the seedbed when starting a fall garden in late summer.` },
    ],
    ctaText: `Want your garden beds watered correctly from seed to harvest?\n\nCall ${PHONE} to schedule a garden and irrigation evaluation in Dallas/Ft. Worth.\n\nSprinklers and Lawns helps you set watering schedules that match the season and your soil.`,
  },

  /* ─────────────── 3. BLOOM-BASED PLANTING ─────────────── */
  'texas-bloom-based-vegetable-planting-guide': {
    title:    `Texas Planting Guide: Plant Vegetables by What's Blooming`,
    date:     `December 2026`,
    isoDate:  `2026-12-11`,
    readTime: `7 min read`,
    category: `Vegetable Gardening`,
    image:    `https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=85&fit=crop`,
    excerpt:  `Skip the calendar. Use daffodils, redbuds, roses and other blooms as nature's planting signals for your Texas vegetable garden, with matching soil temps.`,
    keywords: [`when to plant vegetables in Texas`, `Texas vegetable planting guide`, `plant by blooms`, `phenology gardening`, `Texas planting calendar`, `North Texas vegetable garden`],
    sections: [
      {
        heading: null,
        body: `Planting by the calendar is a gamble in Texas. One year we get a 75°F February, the next year a freeze in April. A date on a chart cannot tell you what the soil is doing.\n\nThere is a better way: let the plants around your home tell you when to plant. Trees and flowers respond to the same soil warmth and day length your vegetables do, so their bloom times make reliable signals. This guide pairs eight local bloom signals with the crops to plant and the soil temperature behind each one. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth get their gardens and irrigation ready for every season.`,
      },
      {
        heading: `How Bloom-Based Planting Works`,
        body: `This approach is called phenology: using natural events to time garden tasks. It works because a redbud does not bloom on March 15. It blooms when conditions are right, and those conditions are close to what your seeds need.\n\nTwo cautions keep it accurate. Bloom times shift from year to year and between neighborhoods, so treat them as a signal, not a guarantee. And always confirm with a soil thermometer, since a thermometer reading at 2 to 4 inches deep is the final word. Our [seed germination temperature chart](/blog/seed-germination-soil-temperature-texas) lists the numbers.`,
      },
      {
        heading: `Spring Planting Signals`,
        subsections: [
          { sub: `Daffodils Bloom: Plant Cool-Season Crops`, items: [`Plant: lettuce, spinach, carrots, radishes, onions`, `Why it works: soil is just warming (about 40 to 45°F), ideal for frost-tolerant crops`, `Pro tip: work compost into beds now to set up the whole season`] },
          { sub: `Redbuds Bloom: Plant Root Crops and Early Producers`, items: [`Plant: potatoes, peas, beets, turnips`, `Why it works: soil reaches about 50 to 55°F, good for root development`, `Pro tip: loosen heavy clay so roots can expand and water can drain`] },
          { sub: `Tulips Bloom: Set Out Cool-Season Transplants`, items: [`Plant: broccoli, cabbage, cauliflower`, `Why it works: frost risk is fading, so these crops can mature before summer heat`, `Pro tip: add mulch to hold moisture and stabilize soil temperature`] },
          { sub: `Oak Leaves Reach Squirrel-Ear Size: Start the Summer Garden`, items: [`Plant: corn, beans, squash, cucumbers`, `Why it works: soil reaches 60°F and higher, which these seeds need to germinate`, `Pro tip: check your irrigation now, because these fast growers need steady water`] },
        ],
        image: {
          src: `https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=1000&q=80&fit=crop`,
          alt: `Ripening tomatoes on the vine in a warm-season vegetable garden`,
          caption: `Warm-season crops like tomatoes need steady soil warmth, not just warm afternoons.`,
        },
      },
      {
        heading: `Summer Planting Signals`,
        subsections: [
          { sub: `Roses in Full Bloom: Plant Heat-Loving Crops`, items: [`Plant: tomatoes, peppers, eggplant`, `Why it works: warm nights and stable soil (65°F and up) create ideal growing conditions`, `Pro tip: install cages or stakes at planting time so you do not damage roots later`, `Note: many North Texas gardeners set tomato transplants earlier, once nights hold above 50°F and frost has passed. Treat full rose bloom as the latest comfortable window`] },
          { sub: `Daylilies Bloom: Plant Peak-Heat Crops`, items: [`Plant: okra, southern peas, sweet potatoes`, `Why it works: these crops thrive in high heat and long days`, `Pro tip: switch to deep, less frequent watering to build strong roots`] },
        ],
      },
      {
        heading: `Fall Planting Signals`,
        body: `Fall is one of the best gardening seasons in Texas. Cooler nights, warm soil, and fewer pests give cool-season crops a strong start.`,
        subsections: [
          { sub: `Goldenrod Blooms: Start the Fall Garden`, items: [`Plant: fall broccoli, kale, Swiss chard, carrots`, `Why it works: cool-season crops do best when they mature in fall temperatures`, `Pro tip: fall gardens in Texas often outperform spring gardens because of lower pest pressure`] },
          { sub: `Leaves Begin to Turn: Prep for Next Season`, items: [`Plant: garlic, onions, spinach`, `Why it works: roots establish now and take off in early spring`, `Pro tip: rebuild beds with compost after the summer`] },
        ],
      },
      {
        heading: `Quick Reference Chart`,
        table: {
          headers: [`Bloom Signal`, `Soil Temp`, `Plant Now`],
          rows: [
            [`Daffodils`, `40–45°F`, `Lettuce, spinach, carrots, radishes, onions`],
            [`Redbuds`, `50–55°F`, `Potatoes, peas, beets, turnips`],
            [`Tulips`, `Cooling frost risk`, `Broccoli, cabbage, cauliflower transplants`],
            [`Oak leaves (squirrel ear)`, `60°F+`, `Corn, beans, squash, cucumbers`],
            [`Roses in full bloom`, `65°F+`, `Tomatoes, peppers, eggplant`],
            [`Daylilies`, `Hot and stable`, `Okra, southern peas, sweet potatoes`],
            [`Goldenrod`, `Cooling off`, `Fall broccoli, kale, chard, carrots`],
            [`Leaves turning`, `Cool`, `Garlic, onions, spinach`],
          ],
        },
      },
      {
        heading: `Why This Beats a Planting Calendar`,
        list: [`It adapts to unpredictable Texas weather`, `It tracks real soil conditions, not just dates`, `It works across Texas, since each region blooms on its own timeline`, `It reduces crop failure and wasted seed`],
      },
      {
        heading: `Homeowner Success Tips`,
        list: [`Use native and well-adapted plants for better results`, `Improve your soil every year, because it is your biggest asset`, `Install efficient irrigation. Drip systems save water and money`, `Do not skip the fall garden`],
        listNote: `Once crops are in, match plant spacing to mature size with our [vegetable spacing chart](/blog/vegetable-seed-spacing-guide-texas), and tie it all together with the [Planting Success System](/blog/planting-success-system-texas-gardens).`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience with North Texas seasons and soil`, `Irrigation tuned for garden beds as well as lawns`, `Smart controllers that follow the season`, `Focus on water savings`, `No-pressure advice`],
      },
    ],
    faq: [
      { q: `When should I plant tomatoes in North Texas?`, a: `Set out transplants after the last frost, once nights hold above about 50°F and soil is consistently near 65°F. Many gardeners plant from mid-spring, and the bloom signal for tomatoes is roses coming into full bloom.` },
      { q: `Is planting by blooms accurate?`, a: `It is a reliable guide because plants respond to the same soil warmth and day length as your vegetables. Bloom times vary by year and location, so confirm with a soil thermometer before you plant.` },
      { q: `When do I start a fall garden in Texas?`, a: `Start when goldenrod blooms and the worst heat has passed. Plant broccoli, kale, Swiss chard, and carrots so they mature in cool fall weather.` },
      { q: `What should I plant when leaves start to turn?`, a: `Plant garlic, onions, and spinach. Their roots establish in cool soil and grow quickly in early spring.` },
    ],
    ctaText: `Want your garden and irrigation ready for every planting window?\n\nCall ${PHONE} to schedule a free property assessment in Dallas/Ft. Worth.\n\nSprinklers and Lawns reviews your irrigation efficiency, soil and drainage conditions, and seasonal maintenance needs, with no pressure.`,
  },

  /* ─────────────── 4. NATURAL FERTILIZERS ─────────────── */
  'natural-fertilizers-coffee-grounds-eggshells-garden': {
    title:    `Coffee Grounds, Eggshells & Wood Ash: What Works in Texas`,
    date:     `December 2026`,
    isoDate:  `2026-12-10`,
    readTime: `7 min read`,
    category: `Plant Health`,
    image:    `https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1200&q=85&fit=crop`,
    excerpt:  `Do coffee grounds acidify soil? Do eggshells stop blossom end rot? Learn what natural fertilizers really do in Texas gardens and how to use them safely.`,
    keywords: [`coffee grounds in garden`, `do coffee grounds acidify soil`, `eggshells blossom end rot`, `wood ash garden`, `natural fertilizer for vegetables`, `compost Texas garden`],
    sections: [
      {
        heading: null,
        body: `Coffee grounds, eggshells, milk, and wood ash are popular household garden fixes. Some help. Some are overhyped. A few can cause trouble in Texas soil if you use them the wrong way.\n\nThis guide sorts fact from garden folklore, explains what each material really does, and shows how to use it without upsetting your soil. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth get better results from their gardens, starting with soil and water.`,
      },
      {
        heading: `Quick Comparison`,
        table: {
          headers: [`Material`, `What It Gives Plants`, `Best Use`, `Watch Out For`],
          rows: [
            [`Coffee grounds`, `Slow-release nitrogen, organic matter`, `Compost, thin soil mixes`, `Not a strong acidifier; thick layers crust over`],
            [`Crushed eggshells`, `Calcium (slowly)`, `Compost, long-term soil building`, `Too slow to fix blossom end rot quickly`],
            [`Diluted milk`, `Possible mildew suppression`, `Light foliar spray on squash and cucumbers`, `Results vary; can smell and attract pests`],
            [`Wood ash`, `Potassium, raises soil pH`, `Acidic soils only, after a soil test`, `Most North Texas soil is already alkaline`],
          ],
        },
      },
      {
        heading: `Coffee Grounds: Useful, but Not for the Reason Most People Think`,
        body: `The popular claim is that coffee grounds acidify soil. Used grounds are close to neutral, because brewing removes most of the acidity. What they do offer is nitrogen, organic matter, and a texture that earthworms love.\n\nThat still makes them a worthwhile amendment, just not a reliable way to lower pH. Nitrogen in grounds also releases slowly as microbes break them down, so grounds are not an instant boost.`,
        list: [`Best method: mix grounds into your compost pile rather than applying heavy amounts directly`, `If you apply them directly, work a thin layer into the soil. A thick layer mats down, crusts, and can shed water`, `Keep grounds away from seed rows and young seedlings`, `Use them sparingly on houseplants such as snake plants and pothos`],
        image: {
          src: `https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1000&q=80&fit=crop`,
          alt: `Coffee beans and used coffee grounds that can be added to a compost pile`,
          caption: `Coffee grounds work best as a compost ingredient.`,
        },
      },
      {
        heading: `Which Plants Benefit From Coffee Grounds?`,
        subsections: [
          { sub: `Vegetables and Herbs`, items: [`Tomatoes, carrots, radishes, spinach, basil, peppers, parsley, and broccoli respond well to the nitrogen`, `Work a thin layer in at planting or add the grounds to compost`] },
          { sub: `Acid-Loving Flowers`, items: [`Roses, hydrangeas, azaleas, and camellias prefer slightly acidic soil (about 5.5 to 6.5)`, `Grounds will not shift pH much, but they add organic matter that supports healthy soil life`] },
          { sub: `Fruits`, items: [`Blueberries and strawberries benefit mostly from organic matter and better drainage`, `For blueberries, if soil pH is above 5.5, add sulfur rather than relying on grounds`] },
        ],
        listNote: `Most native soil in North Texas is alkaline clay, and coffee grounds will not change that. If you grow acid-loving plants, read our guide to [lowering pH for acid-loving plants](/blog/lowering-ph-inert-potting-mixes-acid-plants).`,
      },
      {
        heading: `Crushed Eggshells: Calcium, But Slowly`,
        body: `Eggshells are mostly calcium carbonate, and calcium does matter for tomatoes, peppers, and squash. The problem is speed. Whole or coarsely broken shells take a very long time to break down, so they do not fix a calcium problem in the current season.\n\nBlossom end rot, the dark, leathery patch on the bottom of tomatoes and peppers, is usually not caused by a lack of calcium in the soil. It is typically caused by uneven watering, which interrupts calcium uptake by the plant. Clay soils in North Texas generally contain plenty of calcium already.`,
        list: [`Rinse, dry, and grind shells into a fine powder before adding them to compost or soil`, `Do not count on eggshells to cure blossom end rot`, `Water consistently instead. Drip irrigation and mulch are the real fix`],
      },
      {
        heading: `Diluted Milk: A Spray With Mixed Results`,
        body: `Diluted milk is sometimes sprayed on squash, cucumbers, and melons to reduce powdery mildew. Some small studies show a benefit, but results vary, and it works best as prevention rather than a cure.`,
        list: [`A common home mix is about 1 part milk to 9 parts water`, `Test the spray on a few leaves first and spray in the morning so leaves dry quickly`, `Do not pour milk on the soil, where it can sour and attract pests`, `Combine it with good spacing and airflow. See our [vegetable spacing chart](/blog/vegetable-seed-spacing-guide-texas)`],
      },
      {
        heading: `Wood Ash: Use With Caution in Texas`,
        body: `Wood ash contains potassium and trace minerals, but it also acts like lime and raises soil pH. Since most North Texas soil is already neutral to alkaline, extra ash can push it too high and lock up nutrients such as iron, which causes yellowing leaves.`,
        list: [`Run a soil test first. Only use ash if your soil is acidic and low in potassium`, `Use only ash from clean, untreated wood. Never use ash from charcoal briquettes, painted wood, or treated lumber`, `Apply a light dusting and mix it in, rather than piling it on`, `Never use ash around acid-loving plants`],
        listNote: `Not sure what your soil needs? Our guide on [how to perform a lawn soil test](/blog/lawn-soil-test-read-results) works for garden beds too.`,
      },
      {
        heading: `The Real Secret: Water Management`,
        body: `Fertilizer only works when roots can take it up, and roots need steady moisture to do that. Many nutrient problems that look like deficiencies, including blossom end rot, leaf curl, and yellowing, are actually water problems.\n\nDrip irrigation, mulch, and a controller adjusted for the season keep soil moisture even, which does more for plants than any household fertilizer.`,
      },
      {
        heading: `Moderation Rule`,
        body: `Use any natural amendment in moderation. Too much of even a good thing can disrupt soil balance, burn roots, or change pH in the wrong direction. When in doubt, test your soil first and add compost, which supplies a little of everything.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Knowledge of North Texas clay and alkaline soil`, `Drip irrigation for gardens, beds, and shrubs`, `Smart schedules that keep soil moisture steady`, `Focus on water savings and plant health`, `Clear, honest recommendations`],
      },
    ],
    faq: [
      { q: `Do coffee grounds make soil acidic?`, a: `Not significantly. Used coffee grounds are close to neutral because brewing removes most of the acidity. They add nitrogen and organic matter but are not a reliable way to lower soil pH.` },
      { q: `Can I put coffee grounds directly on my garden plants?`, a: `In thin layers worked into the soil, yes. Thick layers can crust over and repel water. Composting the grounds first is the safest method.` },
      { q: `Do eggshells prevent blossom end rot?`, a: `Not reliably. Eggshells break down very slowly, and blossom end rot is usually caused by uneven watering rather than missing calcium. Consistent irrigation is the more effective fix.` },
      { q: `Is wood ash good for Texas soil?`, a: `Usually not. Wood ash raises soil pH, and most North Texas soil is already neutral to alkaline. Only use it after a soil test shows the soil is acidic.` },
    ],
    ctaText: `Plants struggling even though you feed them?\n\nCall ${PHONE} to schedule an irrigation and soil evaluation in Dallas/Ft. Worth.\n\nSprinklers and Lawns helps you fix the water side of plant health so your soil care actually works.`,
  },

  /* ─────────────── 5. PLANTING SUCCESS SYSTEM (PILLAR) ─────────────── */
  'planting-success-system-texas-gardens': {
    title:    `Texas Garden Planting System: Temperature, Timing, Spacing`,
    date:     `December 2026`,
    isoDate:  `2026-12-09`,
    readTime: `8 min read`,
    category: `Vegetable Gardening`,
    image:    `https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=1200&q=85&fit=crop`,
    excerpt:  `Combine soil temperature, germination timing and plant spacing into one simple system for a stronger, more predictable Texas vegetable garden.`,
    keywords: [`Texas vegetable gardening guide`, `Dallas vegetable garden`, `vegetable garden planning`, `seed spacing and germination`, `garden irrigation Texas`, `vegetable garden system`],
    sections: [
      {
        heading: null,
        body: `Most garden problems do not come from bad seeds. They come from bad timing, wrong spacing, and planting in the wrong soil conditions.\n\nThe Planting Success System brings three decisions together so you can grow vegetables with fewer mistakes, stronger plants, and steadier harvests: temperature, timing, and spacing. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth turn the backyard garden into a system that behaves predictably.`,
      },
      {
        heading: `The Three Factors That Decide Garden Success`,
        subsections: [
          { sub: `Temperature`, items: [`Determines whether seeds sprout at all`] },
          { sub: `Timing`, items: [`Determines how fast seedlings emerge and when to replant`] },
          { sub: `Spacing`, items: [`Determines how strong plants grow and how well they resist disease`] },
        ],
        listNote: `Most gardeners focus on one or two. This system connects all three, then adds the fourth ingredient that makes them work: even watering.`,
      },
      {
        heading: `Step 1: Check Soil Temperature`,
        body: `Seeds only germinate in the right temperature range, so start with a soil thermometer at 2 to 4 inches deep.`,
        table: {
          headers: [`Crop Group`, `Examples`, `Soil Temp to Aim For`],
          rows: [
            [`Cool-season`, `Lettuce, spinach, peas, carrots, radishes`, `About 45–75°F`],
            [`Warm-season`, `Tomatoes, peppers, cucumbers, squash, beans`, `About 65–90°F`],
            [`Heat-loving`, `Watermelon, okra, sweet potatoes`, `About 75–95°F`],
          ],
        },
        listNote: `Need exact minimums for each crop? See the full [seed germination temperature chart](/blog/seed-germination-soil-temperature-texas). For plant-based signals, use the [bloom-based planting guide](/blog/texas-bloom-based-vegetable-planting-guide).`,
      },
      {
        heading: `Step 2: Plan for Germination Timing`,
        body: `Knowing how long seeds take stops you from replanting too soon or overwatering while you wait.`,
        table: {
          headers: [`Vegetable`, `Typical Time to Sprout`],
          rows: [
            [`Radishes`, `3–5 days`],
            [`Lettuce`, `3–7 days`],
            [`Beans`, `7–10 days`],
            [`Carrots`, `10–14 days`],
            [`Peppers`, `10–21 days`],
          ],
        },
        listNote: `Rule of thumb: wait 1.5 times the expected germination time before replanting.`,
        image: {
          src: `https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=1000&q=80&fit=crop`,
          alt: `Young lettuce seedlings growing in neat rows in a vegetable garden bed`,
          caption: `Evenly spaced seedlings grow stronger and more uniformly.`,
        },
      },
      {
        heading: `Step 3: Space for Mature Size`,
        body: `Proper spacing prevents overcrowding and increases yield.`,
        table: {
          headers: [`Vegetable`, `Plant Spacing`],
          rows: [
            [`Lettuce`, `6–8 inches`],
            [`Carrots`, `2–3 inches`],
            [`Tomatoes`, `18–24 inches`],
            [`Cucumbers`, `12–18 inches`],
            [`Squash`, `24–36 inches`],
          ],
        },
        listNote: `Raised bed shortcut: small crops fit 4 to 16 per square foot, medium crops 1 per square foot, and large crops 1 per 2 to 4 square feet. See the full [vegetable spacing chart](/blog/vegetable-seed-spacing-guide-texas) for every crop.`,
      },
      {
        heading: `Step 4: Water to Match the Stage`,
        body: `This is where many Texas gardens fall short. Watering needs change as plants grow.`,
        subsections: [
          { sub: `Germination`, items: [`Keep soil evenly moist with short, gentle cycles`, `Avoid soaking cool soil, which causes seeds to rot`] },
          { sub: `Seedlings`, items: [`Water often enough to keep the root zone from drying out`, `Mulch to hold moisture and moderate soil temperature`] },
          { sub: `Established Plants`, items: [`Switch to deeper, less frequent watering for strong roots`, `Use drip irrigation or a soaker hose to keep water at the root zone and leaves dry`] },
        ],
        listNote: `Use our guide on [how much water your sprinklers use](/blog/how-much-water-do-sprinklers-use) to measure what your garden zone really delivers.`,
      },
      {
        heading: `Step 5: Support With the Right Tools`,
        list: [`Soil thermometer (the most important tool)`, `Drip irrigation or soaker hose`, `A simple garden layout plan drawn to scale`, `Mulch for moisture control`, `Cages or trellises installed at planting time`],
      },
      {
        heading: `What Happens When All Three Align`,
        list: [`Faster, more even germination`, `Stronger root development`, `Better water efficiency`, `Fewer plant failures`, `Higher overall yield`],
      },
      {
        heading: `Common Mistakes This System Prevents`,
        list: [`Planting too early in cold soil`, `Overcrowding seedlings`, `Overwatering during slow germination`, `Replanting too soon`, `Ignoring mature plant size`],
      },
      {
        heading: `Local Conditions in Dallas/Ft. Worth`,
        body: `In Dallas, soil temperatures rise quickly in spring, and so does heat stress. That makes timing and irrigation matter more than most gardeners realize. Heavy clay holds water and drains slowly, which means seeds can sit in soggy soil after a rain, while summer heat dries beds fast.\n\nRaised beds, mulch, and a drip line set on its own irrigation zone solve most of these problems. Fall gardens often outperform spring gardens, so plan a second season.`,
      },
      {
        heading: `Garden and Irrigation Optimization Check`,
        body: `If your garden is not performing, the problem is often the system around the plants, not the plants themselves. The most common causes are:`,
        list: [`Incorrect spacing and bed layout`, `Uneven watering or poor irrigation coverage`, `Planting before soil is ready`, `Heat stress from poor water distribution`],
        listNote: `Our evaluation looks at plant spacing and layout, soil readiness and temperature timing, irrigation coverage and water waste, and drainage and plant stress points. You get a clear plan to improve growth, reduce water use, and make your results more consistent.`,
      },
      {
        heading: `Final Takeaway`,
        body: `Gardening success is not luck. It is timing, spacing, and water management working together. When those three line up, your garden stops being unpredictable and starts performing season after season.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience with North Texas soil, heat, and water rules`, `Drip and zone design for garden beds`, `Smart controller setup`, `Focus on water savings and plant health`, `Clear, honest recommendations`],
      },
    ],
    faq: [
      { q: `What are the most important factors for a successful vegetable garden?`, a: `Soil temperature, germination timing, and plant spacing. Together with consistent watering, they determine how quickly seeds sprout, how strong plants grow, and how well they resist disease.` },
      { q: `How far apart should I plant vegetables?`, a: `It varies by crop. Lettuce needs 6 to 8 inches, carrots 2 to 3 inches, tomatoes 18 to 24 inches, cucumbers 12 to 18 inches, and squash 24 to 36 inches.` },
      { q: `Why are my seeds not sprouting?`, a: `The most common causes are soil that is too cold or too hot, overwatering in cool soil, and impatience. Wait about 1.5 times the expected germination time before replanting.` },
      { q: `Does irrigation really affect vegetable garden results?`, a: `Yes. Uneven watering causes stress, blossom end rot, and poor germination. Drip irrigation and a schedule adjusted for the season keep moisture steady and reduce water waste.` },
    ],
    ctaText: `Ready to turn your backyard into a predictable growing system?\n\nCall ${PHONE} to book your Garden and Irrigation Optimization Check in Dallas/Ft. Worth.\n\nSprinklers and Lawns gives you a clear plan to improve growth, reduce water use, and stabilize your garden results.`,
  },
};


/* ═══ RENDER HELPERS (tables, images, inline links, FAQ) ═══ */

/* Turns [anchor](/blog/slug) into real internal links */
export function Inline({ text }) {
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  const out = [];
  let last = 0, m, k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <Link key={k++} href={m[2]} style={{ color:'var(--green)', fontWeight:600, textDecoration:'underline' }}>{m[1]}</Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function RenderSection({ sec }) {
  return (
    <div style={{ marginBottom:'28px' }}>
      {sec.heading && (
        <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(22px,2.5vw,28px)', fontWeight:400, color:'var(--text)', margin:'36px 0 14px', lineHeight:1.2 }}>
          {sec.heading}
        </h2>
      )}

      {sec.body && sec.body.split('\n\n').map((para, i) => (
        <p key={i} style={{ fontSize:'17px', color:'var(--text-muted)', lineHeight:1.80, marginBottom:'14px' }}><Inline text={para} /></p>
      ))}

      {sec.table && (
        <div style={{ overflowX:'auto', margin:'16px 0' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'15px', background:'white', border:'1px solid var(--gray-100)', borderRadius:'8px', overflow:'hidden' }}>
            <thead>
              <tr>
                {sec.table.headers.map(h => (
                  <th key={h} style={{ textAlign:'left', padding:'11px 14px', background:'var(--green-xlight)', color:'var(--green-dark)', fontWeight:700, fontSize:'14px', borderBottom:'1px solid var(--green-light)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sec.table.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{ padding:'10px 14px', color:'var(--text-muted)', borderBottom:'1px solid var(--gray-100)', fontWeight: ci === 0 ? 600 : 400 }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sec.list && (
        <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'9px', margin:'14px 0', padding:0 }}>
          {sec.list.map((item, i) => (
            <li key={i} style={{ display:'flex', gap:'10px', fontSize:'16px', color:'var(--text-muted)', alignItems:'flex-start' }}>
              <span style={{ color:'var(--green)', fontWeight:700, flexShrink:0, marginTop:'2px' }}>✓</span>
              <span><Inline text={item} /></span>
            </li>
          ))}
        </ul>
      )}

      {sec.listNote && sec.listNote.split('\n\n').map((para, i) => (
        <p key={i} style={{ fontSize:'16px', color:'var(--text-muted)', lineHeight:1.75, marginTop:'10px', marginBottom:'10px' }}><Inline text={para} /></p>
      ))}

      {sec.subsections && sec.subsections.map(sub => (
        <div key={sub.sub} style={{ marginTop:'18px', paddingLeft:'16px', borderLeft:'3px solid var(--green-light)' }}>
          <h3 style={{ fontFamily:'var(--sans)', fontSize:'16px', fontWeight:700, color:'var(--green-dark)', marginBottom:'10px' }}>{sub.sub}</h3>
          <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'7px', padding:0 }}>
            {sub.items.map((item, i) => (
              <li key={i} style={{ display:'flex', gap:'10px', fontSize:'15px', color:'var(--text-muted)', alignItems:'flex-start' }}>
                <span style={{ color:'var(--green)', fontWeight:700, flexShrink:0 }}>✓</span>
                <span><Inline text={item} /></span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {sec.image && (
        <figure style={{ margin:'22px 0 8px' }}>
          <img src={sec.image.src} alt={sec.image.alt} loading="lazy"
            style={{ width:'100%', height:'auto', maxHeight:'420px', objectFit:'cover', borderRadius:'12px', display:'block' }} />
          {sec.image.caption && (
            <figcaption style={{ fontSize:'13px', color:'var(--text-muted)', marginTop:'8px', textAlign:'center' }}>{sec.image.caption}</figcaption>
          )}
        </figure>
      )}
    </div>
  );
}

export function FaqBlock({ faq }) {
  return (
    <div style={{ marginTop:'36px' }}>
      <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(22px,2.5vw,28px)', fontWeight:400, color:'var(--text)', margin:'0 0 16px', lineHeight:1.2 }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
        {faq.map((f, i) => (
          <div key={i} style={{ background:'var(--off-white)', border:'1px solid var(--gray-100)', borderRadius:'10px', padding:'16px 18px' }}>
            <h3 style={{ fontFamily:'var(--sans)', fontSize:'16px', fontWeight:700, color:'var(--green-dark)', margin:'0 0 6px' }}>{f.q}</h3>
            <p style={{ fontSize:'15px', color:'var(--text-muted)', lineHeight:1.7, margin:0 }}>{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}