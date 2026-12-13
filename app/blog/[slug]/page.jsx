import Link from 'next/link';
import { notFound } from 'next/navigation';

const PHONE     = '(972) 755-9019';
const PHONE_TEL = '9727559019';

/* ════════════════════════════════════════════════════════════
   ALL 13 BLOG POSTS, phone number added
════════════════════════════════════════════════════════════ */
const posts = {

  /* ── NEW BLOG 13 ── */
  'how-much-water-do-sprinklers-use': {
    title:    `How Much Water Do Your Sprinklers Use? 6 Ways to Find Out`,
    date:     `May 2025`,
    readTime: `8 min read`,
    category: `Water Conservation`,
    image:    `https://images.unsplash.com/photo-1743742566156-f1745850281a?w=1200&q=85&fit=crop`,
    excerpt:  `Not sure how much water your sprinklers use? Learn 6 simple ways to measure gallons and inches per week so you can cut waste and lower your water bill.`,
    keywords: [`how much water do sprinklers use`, `calculate sprinkler water usage`, `irrigation water calculator`, `how much to water lawn per week`, `sprinkler run time Texas`],
    sections: [
      {
        heading: null,
        body: `Most homeowners have no idea how much water their sprinkler system uses until the water bill arrives. Knowing your numbers helps you avoid overwatering, protect your lawn, and cut waste.\n\nThis guide shares 6 ways to calculate your irrigation water usage, from a quick rule of thumb to a precise zone by zone method. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth understand and control their water use.`,
      },
      {
        heading: `Why It Pays to Know Your Sprinkler Water Usage`,
        body: `A well planned irrigation system gives each zone the amount of water it actually needs. When you know how much water you use, you can:`,
        list: [`Spot overwatering before it hurts your lawn`, `Lower your monthly water bill`, `Build a schedule that fits your yard`, `Follow city watering rules with confidence`, `Compare your results to the 1 inch per week guideline`],
        listNote: `The six methods below move from easy to detailed. Pick the one that matches how precise you want to be.`,
      },
      {
        heading: `Method 1: The Simple Rule of Thumb`,
        body: `Most homes have a 5/8 inch water meter, which can supply about 20 gallons per minute. In a well designed system, each zone uses about 15 gallons per minute. One start time means every zone runs once, so the total run time of all zones makes up one cycle.\n\nHere is an example with 6 zones that each run for 15 minutes:`,
        list: [`One start time: 15 minutes x 6 zones x 15 gallons per minute = 1,350 gallons`, `One week (2 start times a day, 3 days a week): 1,350 x 2 x 3 = 8,100 gallons`, `One month (4 weeks): 8,100 x 4 = 32,400 gallons`],
        listNote: `This method gets you close, but it treats every zone the same. In real yards, zones have different run times and flow rates. Compare your result with your water bill to see how well it matches.`,
      },
      {
        heading: `Method 2: The Most Precise Way`,
        body: `Every sprinkler nozzle and drip emitter has a published flow rate in gallons per minute (GPM). Manufacturers list these numbers on their websites. Add up the flow rate of every head in a zone, then multiply by the zone run time.\n\nExample zone with 9 nozzles:`,
        list: [`2 nozzles at 1.9 GPM each = 3.8 GPM`, `3 nozzles at 2.4 GPM each = 7.2 GPM`, `4 nozzles at 1.3 GPM each = 5.2 GPM`, `Total zone flow rate = 16.2 GPM`, `16.2 GPM x 15 minutes = 243 gallons per cycle`],
        listNote: `If this zone runs twice a day, 3 days a week, it uses 243 x 2 x 3 = 1,458 gallons per week. Repeat the math for every zone to see the full picture.`,
      },
      {
        heading: `Putting All Six Zones Together`,
        body: `Real zones rarely match, so here is what the numbers look like when each zone has its own flow rate and runs 15 minutes:`,
        list: [`Zone 1: 16.2 GPM = 243 gallons`, `Zone 2: 15.6 GPM = 234 gallons`, `Zone 3: 13.9 GPM = 208.5 gallons`, `Zone 4: 12.3 GPM = 184.5 gallons`, `Zone 5: 14.1 GPM = 211.5 gallons`, `Zone 6: 10.1 GPM = 151.5 gallons`],
        listNote: `All six zones together use 1,233 gallons per start time. At 2 start times a day, 3 days a week, that is 7,398 gallons per week, or 29,592 gallons over 4 weeks.\n\nThis is lower than the Method 1 estimate because four of the six zones use less than 15 GPM. Real flow rates give you a more honest number.`,
      },
      {
        heading: `Method 3: Check If You Are Watering Too Much or Too Little`,
        body: `This method turns your water use into inches per week. In the DFW area, local references recommend about 1 inch of water per week during peak summer heat. If your total goes above that at peak times, you are likely watering too much.\n\nYou need two facts about each zone: the head spacing and the precipitation rate for that spacing. Most systems use square spacing, where heads sit in a grid. Triangular spacing is the other common layout. The throw radius is printed on top of each nozzle, so you can read the nozzle size or measure the distance between heads. Then look up the precipitation rate on the manufacturer chart.\n\nNot every zone is perfect. One zone may mix 8, 10, 12 and 15 foot nozzles, and yards are rarely perfect rectangles, so treat the result as a smart estimate.\n\nExample using 15 foot square spacing and Rain Bird MPR fixed nozzles. Assume this particular zone has full, half, and quarter circle spray patterns. Maintaining head to head spacing, the area this zone covers will maintain a 1.58 inches per hour precipitation rate with water pressure at 30 psi:`,
        list: [`Published precipitation rate for 15 foot, 180 degree pattern nozzles: 1.58 inches per hour`, `Per minute: 1.58 divided by 60 = about 0.026 inches per minute`, `15 minute run time: 15 x 0.026 = about 0.39 inches per cycle`, `Twice a day, 3 days a week: 0.39 x 6 = about 2.34 inches per week`],
        listNote: `This is more than double the 1 inch guideline, so this zone is overwatering. In short, reduce the run time to about half of 15 minutes to stay near the recommended 1 inch per week. The correct run time should be as follows:`,
      },
      {
        heading: null,
        list: [`7 minute run time: 7 x 0.026 = about 0.18 inches per cycle`, `Twice a day, 3 days a week: 0.18 x 6 = about 1.09 inches per week`],
        listNote: `Repeat the steps for every zone, using the chart that best matches the heads and spacing being used.`,
      },
      {
        heading: `Method 4: The Tuna Can Test`,
        body: `This is the easiest hands on test. Place straight sided cans, such as tuna cans, in the center of each zone. Run each zone for 10 minutes and measure the water collected. Ten minutes divides evenly into an hour, which keeps the math simple.\n\nFor example, if each can collects 1/4 inch in 10 minutes and you run 6 start times per week:`,
        list: [`1/4 inch x 6 start times = 1.5 inches per week`, `Local guidance for peak summer is about 1 inch per week`],
        listNote: `So 1.5 inches is a little too much for peak summer, and far too much for spring, when lawns need much less water. Test each zone on its own, because zones rarely match.`,
      },
      {
        heading: `Method 5: Build a Schedule That Fits Your Soil`,
        body: `Every zone should be sized for its own needs. Slope, soil, sun, shade, new or established plants, and the season all change how much water an area needs. This example is for a full sun, level area with heavy clay soil, which is common across North Texas.\n\nIn clay soil, water often starts to puddle after about 6 minutes of watering. Visible puddles do not mean your lawn has had enough water. Puddles mean that water is being applied at a rate faster than the soil can absorb it. Using the same 15 foot square spacing and Rain Bird MPR nozzles (0.026 inches per minute):`,
        list: [`At 6 minute run time: 6 min x 0.026 = 0.156 inches per cycle x 6 cycles = about 0.94 inches per week (36 minutes of run time per zone per week)`, `At 7 minute run time: 7 min x 0.026 = 0.182 inches per cycle x 6 cycles = about 1.09 inches per week (42 minutes of run time per zone per week)`],
        listNote: `The recommended amount of about 1 inch per week applies at peak times, which occur during the hottest part of the summer. Both options land close to the ideal 1 inch per week. Short cycles let water soak in instead of running off.`,
      },
      {
        heading: `How to Space Your Start Times`,
        body: `With 6 zones running 7 minutes each, one full cycle takes 42 minutes. The next start time should begin at least 42 minutes after the first one so cycles never overlap.\n\nIf you can, leave at least 2 hours between start times. This gives water time to move down through the soil, and more time between cycles means deeper soaking.`,
      },
      {
        heading: `Watering Under City Restrictions`,
        body: `During drought, many North Texas cities limit watering to 2 days a week, and many also block automatic sprinklers between 10 AM and 6 PM. Rules change, so always check your city for the current schedule.\n\nA workable plan is 3 start times on each allowed day, such as 4 AM, 8 AM and 9 PM. Add up the run times of all zones to find the length of one cycle, and make sure every cycle finishes before the next start time or the restricted window begins.`,
      },
      {
        heading: `Method 6: Match Water to Each Landscape Area`,
        body: `Different plants need different amounts of water. These Rain Bird guidelines are a good starting point:`,
        list: [`Lawn areas: 1 to 1.5 inches per week, depending on grass type and climate`, `Flower beds: about 1 inch per week, adjusted for plant type and weather`, `Shrubs and trees: deep watering that soaks the soil 12 to 18 inches, with frequency based on soil type`, `Vegetable gardens: 1 to 1.5 inches per week, with extra during hot spells`],
        listNote: `Trees and shrubs do best with deep, less frequent watering that builds strong roots. Frequent shallow watering never reaches the root zone. Hot, dry weather may call for extra water, so check soil moisture often.`,
      },
      {
        heading: `Which Method Should You Use?`,
        list: [`Quick estimate: Method 1`, `Exact gallons used: Method 2`, `Overwatering check: Methods 3 and 4`, `Setting a smart schedule: Method 5`, `Plant by plant needs: Method 6`],
        listNote: `Keep in mind that math only works when the system is healthy. Leaks, clogged nozzles, and misaligned heads waste water that no formula will show. Regular checks keep your numbers close to reality.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience with North Texas clay soil and heat`, `Zone by zone water use evaluations`, `Smart schedules built around local watering rules`, `Focus on water savings and lawn health`, `Clear, honest recommendations`],
        listNote: `We help homeowners understand their water use and turn that knowledge into real savings.`,
      },
    ],
    ctaText: `Want to know exactly how much water your system uses?\n\nCall ${PHONE} to schedule a water usage and system evaluation in DFW.\n\nSprinklers and Lawns helps you stop wasting water and keep your lawn healthy.`,
  },

  /* ── NEW BLOG 12 ── */
  'repair-or-replace-sprinkler-system': {
    title:    `Repair or Replace Your Sprinkler System? A Smart Way to Decide`,
    date:     `April 2025`,
    readTime: `6 min read`,
    category: `System Maintenance`,
    image:    `https://images.unsplash.com/photo-1692369584496-3216a88f94c1?w=1200&q=85&fit=crop`,
    excerpt:  `Is it time for a quick fix or a full upgrade? Learn the warning signs, typical repair costs in Dallas/Ft. Worth, and when replacing your sprinkler system saves money.`,
    keywords: [`repair or replace sprinkler system`, `sprinkler repair cost Dallas Fort Worth`, `when to replace irrigation system`, `smart irrigation controller upgrade`, `sprinkler system upgrade North Texas`],
    sections: [
      {
        heading: null,
        body: `A failing sprinkler system wastes water, raises your utility bills, and damages your lawn. Many DFW homeowners keep paying for repairs on an aging system without realizing that replacement could save more over time.\n\nSprinklers and Lawns helps homeowners across North Texas decide between repair and replacement based on system condition, performance, and long term efficiency.`,
      },
      {
        heading: `Why This Decision Matters`,
        body: `Irrigation systems wear out. Valves fail, heads break, underground leaks develop, and controllers become outdated. Small problems only need a repair, but older systems with repeated failures often become wasteful and expensive to maintain.\n\nAn efficient system helps you:`,
        list: [`Reduce water waste`, `Lower monthly utility bills`, `Improve lawn health`, `Prevent runoff and overspray`, `Keep zone coverage even`, `Protect your landscaping investment`],
        listNote: `Texas heat, drought, and shifting soil put extra stress on irrigation systems, so wear shows up faster here.`,
      },
      {
        heading: `Signs Your Sprinkler System Needs a Repair`,
        body: `Many problems can be fixed without replacing the whole system. Common repair situations include:`,
        list: [`One or two damaged sprinkler heads`, `Small pipe or valve leaks`, `Low pressure in a single zone`, `Uneven spray in isolated areas`, `Controller programming issues`, `Minor wiring concerns`],
        listNote: `Systems under 10 years old with limited problems usually do well with targeted repairs. Typical sprinkler repairs in DFW run from about $75 to $250 for materials, plus labor.`,
      },
      {
        heading: `Signs It May Be Time to Replace the System`,
        body: `Some systems are too old or too inefficient to meet increased watering requirements, or they suffer from bad design or constant repair bills due to poor installation procedures and craftsmanship. The cost of a new installation for 4 to 5 zones starts around $5,500. This number varies based on the number of heads. Replacement may be the better choice when:`,
        list: [`The system is more than 15 years old`, `Underground leaks keep appearing`, `Repair costs keep climbing`, `The controller has no modern smart features`, `Several zones fail again and again`, `Water waste has become excessive`, `You are planning a landscape renovation`, `Your grass type or watering needs are changing`],
        listNote: `Older systems often struggle to meet modern water efficiency standards.`,
      },
      {
        heading: `Repair vs Replace at a Glance`,
        body: `Each option has its own strengths.`,
        subsections: [
          { sub: `Repairing Usually Means`, items: [`Lower upfront cost`, `Faster service`, `Short term performance gains`] },
          { sub: `Replacing Usually Means`, items: [`Better long term efficiency`, `Improved water savings`, `Smart technology built in`, `A longer system lifespan`, `Fewer repair bills down the road`] },
        ],
        listNote: `The right choice depends on the age of your system, its condition, and your long term goals for the property.`,
      },
      {
        heading: `Smart Upgrades Worth Considering`,
        body: `Modern upgrades improve efficiency, convenience, and performance.`,
        subsections: [
          { sub: `Smart Irrigation Controllers`, items: [`Adjust watering based on weather and season`, `Reduce unnecessary watering`, `Make scheduling easier`] },
          { sub: `Pressure Regulated Sprinkler Heads`, items: [`Improve spray accuracy`, `Reduce misting, runoff, and uneven coverage`] },
          { sub: `Drip Irrigation`, items: [`Waters foundations, flower beds, and shrubs directly`, `Targets water exactly where plants need it`] },
        ],
        listNote: `Many North Texas cities also offer rebates for water efficient irrigation upgrades, so check with your city before you buy.`,
      },
      {
        heading: `A Quick Self Check Before You Call`,
        body: `A few minutes in the yard can tell you a lot.`,
        list: [`Run each zone and look for geysers, soggy spots, or dry patches`, `Count how many repairs you have paid for in the last two years`, `Find out how old your controller and valves are`, `Compare your summer water bill to last year`],
        listNote: `If you keep finding new problems, your system may be telling you it is time for a bigger fix.`,
      },
      {
        heading: `What a Professional Evaluation Covers`,
        body: `Small symptoms can point to larger underground issues. A professional evaluation looks at:`,
        list: [`Zone performance`, `Water pressure`, `Valve operation`, `Controller efficiency`, `Pipe and wiring condition`, `Drainage and runoff concerns`, `Overall system efficiency`],
        listNote: `This helps you avoid unnecessary repairs and spot long term savings.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience with North Texas irrigation systems`, `Knowledge of local watering requirements`, `Smart irrigation upgrade options`, `Focus on water conservation and efficiency`, `Clear recommendations and transparent pricing`, `Residential and commercial experience`],
        listNote: `We give honest recommendations designed to improve performance, reduce waste, and protect your landscape investment.`,
      },
    ],
    ctaText: `Not sure whether your sprinkler system needs a repair or a replacement?\n\nCall ${PHONE} to schedule a professional irrigation system evaluation in Dallas/Ft. Worth.\n\nSprinklers and Lawns gives honest advice that saves water and protects your lawn.`,
  },

  /* ── NEW BLOG 11 ── */
  'seasonal-sprinkler-system-maintenance': {
    title:    `Seasonal Sprinkler Maintenance: Greener Lawn, Lower Water Bill`,
    date:     `March 2025`,
    readTime: `6 min read`,
    category: `System Maintenance`,
    image:    `https://images.unsplash.com/photo-1780772415259-bda4359205a8?w=1200&q=85&fit=crop`,
    excerpt:  `Routine sprinkler maintenance prevents dry spots, leaks, and wasted water. Follow this seasonal checklist to keep your lawn green and your utility bill low.`,
    keywords: [`seasonal sprinkler maintenance`, `sprinkler system checkup`, `winterize sprinkler system Texas`, `sprinkler overspray code violation`, `rain sensor sprinkler`],
    sections: [
      {
        heading: null,
        body: `An efficient irrigation system keeps your lawn healthy, especially through hot Texas summers. But like any mechanical system, sprinklers need regular care. Skipping seasonal maintenance leads to wasted water, dry patches, fungus, lost plants, and even city code violations.\n\nThis guide covers the most important seasonal sprinkler maintenance tasks so you can improve efficiency, follow local rules, and lower your water bill all year.`,
      },
      {
        heading: `Start Each Season With an Inspection`,
        body: `Begin every spring or summer with a full check of your system:`,
        list: [`Inspect heads for clogs, cracks, or misalignment`, `Look for leaks around valves, pipes, and connections`, `Check for broken risers, clogged nozzles, or heads that will not retract back into the head`, `Run every zone to confirm full, even coverage`],
        listNote: `Tip: A head that sprays a sidewalk or driveway wastes water and may violate city code. Many Texas cities have updated their irrigation rules since the early 2000s and can issue fines for noncompliance.`,
      },
      {
        heading: `Adjust Spray Patterns and Coverage`,
        body: `Over time, heads shift or get blocked. They may spray areas that do not need water or miss turf completely. Adjust nozzles so that:`,
        list: [`Spray lands only on grass and planting beds`, `Adjacent heads overlap fully to prevent dry spots`, `Hard surfaces stay dry, which saves water and often follows local code`],
        listNote: `Even coverage matters. A poorly adjusted system creates hot spots that get too little water and soggy zones that get too much. Both stress your lawn and raise your bill.`,
      },
      {
        heading: `Update Your Schedule as Shade and Seasons Change`,
        body: `As trees and plants grow, shade can reduce the water some zones need while sunny spots need more. Revisit your schedule when you notice:`,
        list: [`More shade from trees or new structures`, `New flower beds or plantings`, `Lawn renovations or turf replacement`],
        listNote: `Efficiency tip: A rain sensor or smart irrigation controller stops watering during and after rain. This saves water and reduces disease caused by overly wet soil. There are 2 types of rain sensor: wireless and hard-wired. The wireless type is the most common today. Keep in mind that the power source (battery) needs to be replaced on a regular basis, or the sensor will not do its job.`,
      },
      {
        heading: `Winterizing Your System`,
        body: `If you live where freezing temperatures happen often and last a long time, winterizing protects your system. Failing to prepare can lead to cracked pipes, damaged valves, and costly spring repairs. In the northern US, a typical winterizing routine includes:`,
        list: [`Shutting off the irrigation water supply at the main valve`, `Blowing out the lines with a high volume air compressor to remove standing water`],
        listNote: `In the southern US, where freezing temperatures occur periodically and last for a short time, winterizing looks different:`,
      },
      {
        heading: null,
        list: [`Draining water through a drain valve to keep backflow preventers, valves, and heads from freezing`, `Using weatherproof controllers and sensors when they are installed outdoors`],
        listNote: `In the North Texas area, it is recommended to run the system at least once a month as a preventive measure. This means the water needs to be turned on and back off as freezing weather approaches. The preventive measure consists of the following: start a manual cycle and run water through each zone briefly (5 to 10 seconds). This needs to occur at least once a month.\n\nThe objective is to make sure the diaphragm does not stick within the valve. This is especially true for older systems installed 15 to 20 years ago. Valves that sit closed under pressure for months can stick and be damaged when the system is operated in the spring.`,
      },
      {
        heading: `Common Mistakes to Avoid`,
        body: `These three problems show up again and again.`,
        subsections: [
          { sub: `Assuming Every Zone Matches Its Plants`, items: [`Many systems water turf and shrubs in the same zone`, `The only true fix is a redesign, which can cost more`, `Adjusting run times or nozzle types can still cut waste`] },
          { sub: `Skipping Regular Tests`, items: [`Battery operated rain and freeze sensors need seasonal checks, just like smoke detectors`, `A failed sensor can cause months of inefficient watering before anyone notices`] },
          { sub: `Not Checking After Lawn Service`, items: [`Landscapers can damage or bury sprinkler heads`, `Walk your yard and test every zone after any major lawn work`] },
        ],
      },
      {
        heading: `Your Seasonal Sprinkler Checklist`,
        subsections: [
          { sub: `Spring`, items: [`Inspect every head and valve`, `Test each zone for coverage`, `Check rain and freeze sensors`, `Look for leaks and soggy spots`] },
          { sub: `Summer`, items: [`Watch for dry spots and overspray`, `Adjust run times as shade and weather change`, `Check your water bill for unexpected jumps`] },
          { sub: `Fall`, items: [`Reduce run times as temperatures drop`, `Test the system again after fall lawn work`] },
          { sub: `Winter`, items: [`Protect exposed parts from freezing`, `Run each zone manually from time to time`] },
        ],
        listNote: `Regular inspections, smart upgrades like rain sensors, and small seasonal adjustments keep your landscape lush without wasting a drop.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Seasonal inspections for North Texas systems`, `Knowledge of local irrigation codes`, `Smart controller and rain sensor installation`, `Focus on water savings`, `Clear communication and reliable service`],
        listNote: `A healthy system means a healthy lawn, and we help you keep both in top shape.`,
      },
    ],
    ctaText: `Ready for a seasonal sprinkler checkup?\n\nCall ${PHONE} to schedule seasonal irrigation maintenance in DFW.\n\nSprinklers and Lawns helps you save water, avoid fines, and keep your lawn green.`,
  },

  /* ── NEW BLOG 10 ── */
  'how-often-to-water-lawn-texas-by-season': {
    title:    `How Often to Water Your Lawn in Texas, Season by Season`,
    date:     `February 2025`,
    readTime: `6 min read`,
    category: `Lawn Care`,
    image:    `https://images.unsplash.com/photo-1614014246262-3cc8b5db87bf?w=1200&q=85&fit=crop`,
    excerpt:  `How often should you water your Texas lawn? Get a simple season by season guide for cool season and warm season grasses, plus the best time of day to water.`,
    keywords: [`how often to water lawn Texas`, `Texas lawn watering schedule`, `Bermuda grass watering`, `St Augustine watering guide`, `cool season vs warm season grass watering`],
    sections: [
      {
        heading: null,
        body: `Watering sounds simple, but it is one of the biggest lawn care puzzles in Texas. Too much water wastes money, feeds fungus, and keeps roots shallow. Too little leaves dry patches and thin, stressed grass.\n\nThe secret is matching your watering to your grass type and the season. This guide covers cool season and warm season grasses, so you can water efficiently and grow a stronger lawn. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth build smart watering plans.`,
      },
      {
        heading: `3 Watering Rules for Every Lawn`,
        subsections: [
          { sub: `Water Deeply and Less Often`, items: [`Aim to moisten the soil 6 to 8 inches deep. On days when watering is allowed, water multiple times that day, allowing time to pass between each watering and avoiding puddles (an overwatering condition)`, `Deep watering builds deep roots`, `Frequent shallow watering keeps roots near the surface and makes grass weaker in drought. This occurs when watering happens every day. After each thorough day of watering, allow days to pass. This approach dries the surface of the soil and makes the roots grow deeper, following the moisture`] },
          { sub: `Water Early in the Morning`, items: [`The best window is between 5 AM and 10 AM`, `Watering in the late afternoon allows time for the grass leaves to dry, while evening watering leaves grass wet overnight, which invites disease and fungus`] },
          { sub: `Adjust for Rainfall`, items: [`Use a rain gauge or a smart controller to track rain`, `About 1 inch of rain in a week usually means you can skip irrigation`] },
        ],
      },
      {
        heading: `Watering Cool Season Grasses`,
        body: `Common types include Kentucky bluegrass, tall fescue, and perennial ryegrass. These grasses grow actively in spring and fall, and many go dormant in hot Texas summers.`,
        subsections: [
          { sub: `Spring and Fall`, items: [`Apply about 1 inch of water per week`, `Split it into 2 or 3 watering sessions`, `Steady moisture supports a vibrant lawn and strong roots`] },
          { sub: `Summer`, items: [`Grass may turn brown but is usually still alive`, `Apply about 0.5 inch per week to protect the roots`, `Do not try to force green growth, because overwatering dormant grass causes more harm`] },
          { sub: `Winter`, items: [`Irrigation is usually not needed`, `In dry spells with no rain, water dry areas about once every 3 to 4 weeks`] },
        ],
      },
      {
        heading: `Watering Warm Season Grasses`,
        body: `Common types include Bermuda, Zoysia, and St Augustine. These grasses love summer heat and go dormant in winter.`,
        subsections: [
          { sub: `Spring`, items: [`Start with light watering once soil temperature reaches about 65°F`, `Increase as new leaves appear`, `One to two sessions per week is usually enough early in the season`] },
          { sub: `Summer`, items: [`Water 4 times per week: 1.58 in/hr ÷ 60 = 0.026 x 7 minutes x 2 times per day x 2 days (4 times per week) = 0.73 inches of water per week`, `Water 6 times per week: 1.58 in/hr ÷ 60 = 0.026 x 7 minutes x 2 times per day x 3 days (6 times per week) = 1.1 inches of water per week`, `This should be a gradual progression from late spring to the end of summer`, `Apply about 1 inch of water per week in total`, `St Augustine has broad blades and needs extra water in extreme heat due to the greater evapotranspiration that occurs`] },
          { sub: `Fall`, items: [`Cut back to about once a week and watch how the lawn responds`, `Fall is a great time to fertilize, and steady watering helps grass absorb nutrients`] },
          { sub: `Winter`, items: [`Dormant grass needs very little water`, `Water only if you go 3 to 4 weeks without rain, to keep roots healthy`] },
        ],
      },
      {
        heading: `Tools That Help You Water Smarter`,
        list: [`Smart irrigation controllers: adjust your schedule using local weather so you avoid overwatering and watering right before rain`, `Soil moisture meters: show how wet the soil really is before you run the sprinklers`, `Rain gauges: track how much rain your lawn actually received`, `Hose timers: an affordable way to keep a steady schedule when you water with a hose end sprinkler`],
      },
      {
        heading: `Not Sure What Grass You Have?`,
        body: `Knowing your grass type is the first step to a good watering plan. It also guides your mowing, fertilizing, and seasonal care. If you are unsure, ask a lawn professional to identify it for you.`,
      },
      {
        heading: `Water Smarter, Not More`,
        body: `Better watering builds a stronger, better looking lawn, and it does not require more water. Match your schedule to your grass and the season, and your lawn will handle Texas heat and dry spells with less help from you.\n\nWhether you have cool season fescue or warm season Bermuda, the right plan and the right tools will keep your lawn thriving all year.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Knowledge of Texas grass types`, `Watering schedules built for local conditions`, `Smart controller setup and programming`, `Focus on water savings and lawn health`, `Clear, practical guidance`],
        listNote: `We help homeowners water with confidence in every season.`,
      },
    ],
    ctaText: `Want a watering schedule built for your lawn?\n\nCall ${PHONE} to schedule an irrigation and lawn watering evaluation in DFW.\n\nSprinklers and Lawns helps you save water and grow a healthier lawn.`,
  },

  /* ── NEW BLOG 9 ── */
  'sprinkler-zones-explained-how-they-work': {
    title:    `Sprinkler Zones Explained: Why Some Lawn Areas Stay Dry`,
    date:     `January 2025`,
    readTime: `6 min read`,
    category: `Irrigation Tips`,
    image:    `https://images.unsplash.com/photo-1761867660739-cdafe1141021?w=1200&q=85&fit=crop`,
    excerpt:  `Why is part of your lawn lush while another part stays dry or soggy? Learn how sprinkler zones work and how to manage them for a greener, healthier Texas yard.`,
    keywords: [`how sprinkler zones work`, `sprinkler zones explained`, `irrigation zones Texas lawn`, `uneven sprinkler coverage`, `sprinkler zone design`],
    sections: [
      {
        heading: null,
        body: `Ever wonder why one part of your lawn looks lush while another stays dry or soggy? The answer often comes down to your sprinkler zones. Many new homeowners do not realize that sprinkler systems are split into zones for a very good reason: every section of your yard has different watering needs.\n\nSoil type, slope, sun exposure, and grass variety all change how much water an area needs. A properly zoned system delivers the right amount of water to the right place, which saves time, money, and gallons. This guide explains how zones work and why they matter for Texas lawns. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth get their zones right.`,
      },
      {
        heading: `What Is a Sprinkler Zone?`,
        body: `A sprinkler zone is an area of your lawn or landscape that is watered separately from other areas. Each zone has its own valve and a group of sprinkler heads or drip lines that water that area evenly.\n\nYards are divided this way because they are not one size fits all. Areas differ in:`,
        list: [`Soil type, such as sandy, clay, or loam`, `Sun or shade exposure`, `Plant type, such as turf, garden beds, or shrubs`, `Slope or elevation`, `Available water pressure`],
        listNote: `Zoning lets your system adapt to these differences without flooding or starving any spot. Your controller then lets you water some zones and skip others on different days.`,
      },
      {
        heading: `How Many Zones Does a Texas Home Have?`,
        body: `Most average size Texas homes have anywhere from 6 to 10 zones, and the most common is about 8. The number of zones depends on several variables: yard size, the size of the water meter, water pressure, and the complexity of the landscape.\n\nYards with larger meters and higher pressure can run 20 to 40 heads on a single zone, which means fewer zones overall. That is why no two yards are designed exactly alike. In short, the number of heads needed for each design will be the same; the difference comes from these variables.`,
      },
      {
        heading: `How Zones Are Designed`,
        body: `When designing a system, irrigation professionals look at:`,
        subsections: [
          { sub: `Water Pressure`, items: [`Too many heads on one line cause weak spray and uneven coverage`] },
          { sub: `Head Type`, items: [`Spray heads, rotors, rotators, and drip lines each have different flow rates and coverage areas`] },
          { sub: `Plant Material`, items: [`Turf, flower beds, and shrubs all need different watering schedules`] },
          { sub: `Sunlight Exposure`, items: [`Full sun zones need more water than shaded zones`] },
          { sub: `Soil Drainage`, items: [`Clay heavy Texas soil needs slower, more controlled watering to prevent runoff`] },
        ],
        listNote: `Each zone is mapped to fully cover an area of the landscape without overlapping areas that have different watering requirements. When one zone waters two areas with different watering requirements, one area ends up too wet or too dry.\n\nEach start time initiates a program for all zones identified on that program, with each zone operating one at a time. That is normal, and it is how the design is meant to work.`,
      },
      {
        heading: `Why Sprinkler Zones Matter`,
        body: `Zones are about more than splitting up your lawn. They deliver efficiency, conservation, and better results.`,
        subsections: [
          { sub: `Better Water Efficiency`, items: [`Each area gets only what it needs`, `Less overwatering and runoff, which matters during Texas droughts`] },
          { sub: `Healthier Grass and Plants`, items: [`Grass, flowers, and trees each get the right amount and frequency`] },
          { sub: `Fewer Lawn Problems`, items: [`Even, consistent watering helps prevent disease, fungus, root rot, and stressed grass`] },
          { sub: `Lower Water Bills`, items: [`Less waste means smaller bills`, `Proper watering also helps you avoid costly landscape repairs`] },
        ],
      },
      {
        heading: `Tips for Managing Your Sprinkler Zones`,
        list: [`Label your zones so you know which area each one covers`, `Adjust seasonally by adding start times in summer and cutting back in fall or after rain`, `Use a smart controller that adjusts watering based on local weather`, `Run each zone manually every few weeks to check for clogged heads, leaks, and coverage problems`],
      },
      {
        heading: `Signs Your Zones Need Changes`,
        body: `If you have added garden beds, trees, or hardscaping, your system may need new zones or adjustments. Watch for these signs:`,
        list: [`Pooled water in one area and dry patches in another`, `Frequent sprinkler head damage from too much pressure or a poor layout`, `Low pressure or uneven spray patterns`],
        listNote: `Fixes may include adding flex pipe, upgrading to pressure regulated spray heads, or redesigning zone coverage.\n\nSprinkler zones are the backbone of a smart, water efficient system. When in doubt, talk with a local irrigation professional. They can review your yard, suggest zoning improvements, and program your controller so watering becomes effortless.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Experience designing and adjusting zones for North Texas yards`, `Knowledge of local soil and water pressure conditions`, `Smart controller setup`, `Focus on water efficiency`, `Clear recommendations without guesswork`],
        listNote: `A well zoned sprinkler system is a long term investment in your curb appeal and water savings.`,
      },
    ],
    ctaText: `Seeing dry patches next to soggy spots?\n\nCall ${PHONE} to schedule a sprinkler zone evaluation in DFW.\n\nSprinklers and Lawns helps you balance your zones for a greener, healthier yard.`,
  },

  /* ── NEW BLOG 8 ── */
  'watering-by-temperature-texas-lawns': {
    title:    `Watering by Temperature: A Simple Rule for Texas Lawns`,
    date:     `December 2024`,
    readTime: `6 min read`,
    category: `Water Conservation`,
    image:    `https://images.unsplash.com/photo-1777120765956-97edeef2bc23?w=1200&q=85&fit=crop`,
    excerpt:  `How much water does your lawn really need? Use this simple temperature based rule, learn the 4 sprinkler types, and protect your valves through winter.`,
    keywords: [`how much to water lawn by temperature`, `types of sprinkler heads`, `fixed spray vs rotor vs multistream`, `winter sprinkler valve care`, `reduce sprinkler run time`],
    sections: [
      {
        heading: null,
        body: `How much water does my lawn need, and how often should I water? Every homeowner asks it. There is no single formula that fits every yard, but there is a simple rule of thumb that works well across North Texas.\n\nThis guide explains the 4 main sprinkler types, a temperature based watering guide, and an easy winter habit that protects your valves. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth water smarter.`,
      },
      {
        heading: `The 4 Types of Sprinkler Watering Methods`,
        body: `Most irrigation systems use one or more of these. Each one applies water at various amounts, called its precipitation rate. Manufacturer charts list these in 2 forms: gallons per minute or inches per hour.`,
        subsections: [
          { sub: `Fixed Sprays`, items: [`Cover smaller areas at close range`, `Apply water quickly, so run times are shorter`] },
          { sub: `Rotors`, items: [`Cover larger lawn areas`, `Apply water more slowly, so run times are longer`] },
          { sub: `Multistream Nozzles`, items: [`Use several thin streams that soak in slowly`, `Help reduce runoff on clay soil and slopes`] },
          { sub: `Dripline`, items: [`Delivers water slowly (gallons per hour) right at the roots`, `Works well for flower beds, shrubs, and foundations`] },
        ],
        listNote: `Because each type of head or emitter applies water at various amounts (precipitation rate), zones should not all be treated the same way (share the same run time).`,
      },
      {
        heading: `The Temperature Rule of Thumb`,
        body: `Here is a simple guide you can use to decide how much of a 1 inch per week schedule to apply:`,
        list: [`Dog days of summer (about 100°F most of the day, staying hot until around 10 PM): water 100% of 1 inch per week`, `Most daytime temperatures at 90°F or higher: water about 90% of 1 inch per week`, `Most daytime temperatures above 80°F: water about 80% of 1 inch per week`, `Temperatures staying below 80°F: nature usually provides ideal growing conditions and plenty of rain, so scale back`, `Temperatures below 60°F: grass and deciduous trees begin to lose leaves and go dormant, so cut watering to about 10%`],
        listNote: `A single hour at 100°F does not count as the dog days of summer. Look at what the temperature does for most of the day, not just the peak.`,
      },
      {
        heading: `Winter Care for Your Sprinkler Valves`,
        body: `In winter months, run each zone manually at least once a month during pleasant weather. This simple step is preventive maintenance, and it helps extend the life of your valves. The objective is to run water through your valves, not to water the landscape. This is especially important for irrigation systems that were installed 15 to 20 years ago.\n\nMany homeowners turn the controller off for the season. That may be fine for newer systems, but it is risky for older ones. Valves that stay closed under pressure for 5 to 8 months can stick when you turn the system back on. A short manual start of each zone keeps them moving.`,
      },
      {
        heading: `Ways to Reduce Controller Run Time`,
        body: `You can cut water use without hurting your lawn. Try these steps:`,
        list: [`Lower run times as temperatures drop, using the guide above`, `Add a rain sensor so the system skips watering after rain`, `Switch to a smart controller that adjusts to the weather`, `Split watering into shorter cycles so water soaks in instead of running off`, `Fix leaks and adjust misaligned heads so every drop reaches the lawn`],
      },
      {
        heading: `Why a Properly Designed System Saves Money`,
        body: `A well designed system gives each area what it needs, whether that area is full sun, shade, flower beds, foundation plantings, or a slope. It also accounts for soil type and the season.\n\nThe savings may seem small at first, but they add up quickly, especially on larger yards with more zones. Saving water also protects a natural resource that all of us share.`,
      },
      {
        heading: `Why Choose Sprinklers and Lawns`,
        list: [`Practical watering advice built for North Texas weather`, `Experience with spray, rotor, multistream, and drip systems`, `Controller programming that follows the seasons`, `Focus on water savings and valve health`, `Clear, honest recommendations`],
        listNote: `We help homeowners water the right amount, at the right time, all year long.`,
      },
    ],
    ctaText: `Want to know if your lawn is getting the right amount of water?\n\nCall ${PHONE} to schedule an irrigation system review in DFW.\n\nSprinklers and Lawns helps you water smarter and keep your system running for years.`,
  },


  /* ── BLOG 1 ── */
  'backflow-prevention-code-compliance': {
    title:    'Backflow Prevention and Code Compliance Services',
    date:     'November 2024',
    readTime: '5 min read',
    category: 'Code Compliance',
    image:    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85&fit=crop',
    excerpt:  'Backflow prevention protects your drinking water and keeps your irrigation system compliant with local codes. Many homeowners overlook this part of the system.',
    sections: [
      {
        heading: null,
        body: `Backflow prevention protects your drinking water. It also keeps your irrigation system compliant with local codes. Many homeowners overlook this part of the system. It is not visible like a lawn or landscape. But it plays a critical role in protecting your home and the public water supply. Sprinklers and Lawns provides backflow prevention services across Dallas/Ft. Worth to keep your system safe and compliant.`,
      },
      {
        heading: 'What Backflow Is and Why It Matters',
        body: `Backflow occurs when water flows in the wrong direction into the potable (drinking) water supply. The water supplied to the irrigation system is clean and safe, the same water used for your house. A backflow situation occurs when contaminated water is mixed with clean water. Any contaminated water that enters the irrigation system, most likely through the heads, can move back into your home's water supply if there is no backflow device. The most common contaminants from the landscape are:`,
        list: ['Fertilizers','Bacteria','Chemicals','Dirty water from irrigation lines'],
        listNote: 'This creates a serious health risk.',
      },
      {
        heading: 'When Backflow Happens',
        body: `Backflow usually occurs when water pressure drops. Common causes include:`,
        list: ['Water main breaks','Fire hydrant use','High demand during peak usage','System pressure changes'],
        listNote: 'Without proper protection, contamination can spread through your home and nearby properties.',
      },
      {
        heading: 'Backflow Prevention Devices',
        body: `Different systems require different levels of protection.`,
        subsections: [
          { sub:'Pressure Vacuum Breaker', items:['Used in most residential irrigation systems','Installed above ground','Protects against basic contamination'] },
          { sub:'Double Check Valve Assembly', items:['Used where risk is lower','Installed in standard irrigation setups','Provides moderate protection'] },
          { sub:'Reduced Pressure Zone Device', items:['Used in high risk systems','Required when chemicals or fertilizers are injected','Provides the highest level of protection'] },
        ],
        listNote: 'Local codes determine which device is required.',
      },
      {
        heading: 'Code Compliance Requirements',
        body: `Installing a device is not enough. Most cities in North Texas require ongoing compliance. This includes:`,
        list: ['Proper installation','System testing after installation','Annual inspections','Submission of test results to the city','Device registration in some areas'],
        listNote: 'Failure to follow these steps can lead to fines and violations.',
      },
      {
        heading: 'Testing and Certification',
        body: `A certified backflow tester must inspect the device. If it passes, it receives certification. This confirms that the system meets local code requirements. Annual testing is required to keep the system compliant and working properly.`,
      },
      {
        heading: 'Why Compliance Is Important',
        body: `Backflow prevention protects more than your home. It helps:`,
        list: ['Protect your drinking water','Prevent contamination','Meet city regulations','Avoid fines and penalties','Maintain a safe irrigation system'],
        listNote: 'Ignoring this part of the system can lead to serious issues.',
      },
      {
        heading: 'Our Backflow Prevention Services',
        body: `Sprinklers and Lawns provides complete backflow services. We handle:`,
        list: ['Device installation','System inspection','Backflow testing coordination','Code compliance guidance','System evaluation'],
        listNote: 'We make sure your system meets all local requirements.',
      },
      {
        heading: 'Important for Homeowners',
        body: `Do not assume your system is compliant. Even if a contractor installed the system, testing and documentation must be verified. Many homeowners only find issues after receiving notices or penalties. A simple system check can prevent these problems.`,
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        list: ['Knowledge of North Texas irrigation codes','Proper device selection and installation','Support with testing and compliance','Clear communication','Reliable service'],
        listNote: 'We focus on protecting your water supply and keeping your system compliant.',
      },
    ],
    ctaText: `Not sure if your system meets local code?\n\nCall ${PHONE} to schedule a backflow inspection in DFW.\n\nSprinklers and Lawns helps protect your water supply and keep your irrigation system compliant.`,
  },

  /* ── BLOG 2 ── */
  'lawn-care-equipment-texas': {
    title:    'Choosing the Right Lawn Care Equipment for Texas Yards',
    date:     'October 2024',
    readTime: '5 min read',
    category: 'Lawn Care',
    image:    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85&fit=crop',
    excerpt:  'Lawn care in Texas is not simple. Heat, clay soil, and fast growing grass make it harder to maintain a healthy lawn. Using the wrong equipment makes the job even more difficult.',
    sections: [
      {
        heading: null,
        body: `Lawn care in Texas is not simple. Heat, clay soil, and fast growing grass make it harder to maintain a healthy lawn. Using the wrong equipment makes the job even more difficult. Sprinklers and Lawns helps homeowners across Dallas/Ft. Worth understand which lawn care equipment works best for local conditions.`,
      },
      {
        heading: 'Why Equipment Selection Matters',
        body: `Texas lawns face constant stress.`,
        list: ['High temperatures','Dense soil','Rapid grass growth','Seasonal changes'],
        listNote: 'The right tools help you manage these conditions and maintain a consistent lawn.',
      },
      {
        heading: 'Lawn Mowers for Different Yard Sizes',
        body: `Every lawn needs the right mower.`,
        subsections: [
          { sub:'Push Mowers',          items:['Best for small yards','Easy to store and maintain'] },
          { sub:'Self Propelled Mowers', items:['Work well for medium yards','Help reduce physical effort','Good for uneven terrain'] },
          { sub:'Riding Mowers',         items:['Best for large properties','Save time and effort','Provide consistent cutting'] },
        ],
        listNote: 'Sharp blades are important. Clean cuts improve lawn health and prevent damage.',
      },
      {
        heading: 'Trimmers and Edgers for Clean Results',
        body: `Mowing alone is not enough.`,
        subsections: [
          { sub:'String Trimmers', items:['Reach areas mowers cannot','Useful near fences and garden beds'] },
          { sub:'Edgers',          items:['Create clean lines along sidewalks and driveways','Improve overall lawn appearance'] },
        ],
        listNote: 'Both tools help maintain a finished and professional look.',
      },
      {
        heading: 'Irrigation Tools for Texas Heat',
        body: `Water management is critical in Texas.`,
        subsections: [
          { sub:'Smart Controllers',      items:['Adjust watering based on weather','Help reduce water waste'] },
          { sub:'Drip Irrigation Systems', items:['Deliver water directly to plants','Improve efficiency and reduce runoff'] },
        ],
        listNote: 'Proper irrigation tools protect your lawn during hot weather.',
      },
      {
        heading: 'Fertilizer Spreaders for Even Coverage',
        body: `Fertilizer must be applied evenly.`,
        subsections: [
          { sub:'Broadcast Spreaders', items:['Best for large lawns','Distribute material across wide areas'] },
          { sub:'Handheld Spreaders',  items:['Work well for small areas','Useful for spot treatments'] },
        ],
        listNote: 'Even application improves growth and prevents patchy areas.',
      },
      {
        heading: 'Aeration Equipment for Soil Health',
        body: `Compacted soil limits growth.`,
        subsections: [
          { sub:'Manual Aerators', items:['Work for small areas','Used for light compaction'] },
          { sub:'Core Aerators',   items:['Best for large lawns','Remove soil plugs','Improve airflow and water absorption'] },
        ],
        listNote: 'Aeration is important for clay soil conditions in Dallas/Ft. Worth.',
      },
      {
        heading: 'Basic Lawn Tools Every Homeowner Needs',
        body: `Simple tools support regular maintenance.`,
        list: ['Gloves for protection','Rakes for cleanup and thatch control','Pruning shears for trimming plants','Wheelbarrows for moving materials','Soil test kits to check nutrient levels'],
        listNote: 'These tools help maintain a clean and healthy lawn.',
      },
      {
        heading: 'Building the Right Equipment Setup',
        body: `Start with the basics. A mower, trimmer, and proper watering system cover most needs. Additional tools can be added based on lawn size and condition. Choosing the right equipment saves time, reduces effort, and improves results.`,
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        list: ['Experience with Texas lawn conditions','Practical equipment recommendations','Focus on efficiency and performance','Knowledge of local soil and climate','Clear and direct guidance'],
        listNote: 'We help homeowners maintain strong and healthy lawns with the right tools and approach.',
      },
    ],
    ctaText: `Not sure which equipment your lawn needs?\n\nCall ${PHONE} to schedule a lawn care consultation in DFW.\n\nSprinklers and Lawns helps you choose the right tools for better lawn performance.`,
  },

  /* ── BLOG 3 ── */
  'identifying-fixing-common-irrigation-issues': {
    title:    'Identifying and Fixing Common Irrigation Issues',
    date:     'September 2024',
    readTime: '6 min read',
    category: 'Irrigation Tips',
    image:    'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=85&fit=crop',
    excerpt:  'Irrigation systems do not fail overnight. Small issues develop over time. Soil movement, weather changes, and system age all affect performance.',
    sections: [
      {
        heading: null,
        body: `Irrigation systems do not fail overnight. Small issues develop over time. Soil movement, weather changes, and system age all affect performance. These problems lead to uneven watering, dry spots, and water waste.\n\nSprinklers and Lawns helps property owners across Dallas/Ft. Worth identify irrigation issues early and fix them before they become costly repairs.`,
      },
      {
        heading: 'Why Irrigation Problems Occur',
        body: `Irrigation systems work under changing conditions.`,
        list: ['Soil shifts over time','Weather changes stress the system','Landscaping is modified','Components wear out'],
        listNote: 'Even a well designed and installed system can lose efficiency if not checked regularly.',
      },
      {
        heading: 'Common Irrigation Issues',
        body: `Irrigation can have multiple problems that require solutions. Understanding the problem helps fix it quickly.`,
        subsections: [
          { sub:'Clogged or Broken Sprinkler Heads',  items:['Debris and damage can block water flow','Spray becomes weak or uneven','Water may pool around the head'] },
          { sub:'Leaky Valves or Cracked Pipes',       items:['Underground leaks waste water','Wet spots stay visible','Zones may not shut off completely'] },
          { sub:'Misaligned Sprinkler Heads',          items:['Heads may spray sidewalks or miss grass areas','Soil movement and foot traffic often cause this'] },
          { sub:'Low Pressure in One Zone',            items:['A single weak zone usually points to a pipe break or valve issue','Coverage becomes inconsistent'] },
          { sub:'Oversaturated Areas',                 items:['Too much water in one area can come from leaks or incorrect programming','Soil stays soft and water collects on the surface'] },
        ],
      },
      {
        heading: 'Understanding Flex Pipe in Irrigation Systems',
        body: `The flex pipe connects sprinkler heads to the main irrigation line. It allows movement and helps prevent breakage. It is commonly used in:`,
        list: ['High traffic areas','Areas near sidewalks and driveways','Locations with shifting soil'],
        listNote: 'This flexibility protects the system but can also create problems if not managed properly.',
      },
      {
        heading: 'When Flex Pipe Causes Problems',
        body: `Flex pipe can allow too much movement over time. This can lead to:`,
        list: ['Sprinkler heads shifting out of position','Uneven spray coverage','Heads sinking below ground level','Poor pop up performance'],
        listNote: 'If a head keeps moving or spraying unevenly, the flex pipe connection may need adjustment.',
      },
      {
        heading: 'Monthly Irrigation System Checks',
        body: `Regular checks help catch problems early. Look for:`,
        list: ['Dry spots in the lawn','Water pooling or soggy areas','Tilted or sunken sprinkler heads','Unusual sounds during operation','Zones not turning on or off correctly'],
        listNote: 'Early detection reduces repair costs and prevents larger system failures.',
      },
      {
        heading: 'Basic Repair Tools to Keep on Hand',
        body: `Simple tools can help with minor fixes.`,
        list: ['Spare nozzles','Replacement risers','Flex pipe connectors','Hand tools','Sprinkler adjustment tools'],
        listNote: 'For larger issues, professional service is recommended.',
      },
      {
        heading: 'Why Early Repairs Matter',
        body: `Ignoring small irrigation issues leads to bigger problems.`,
        list: ['Water bills increase','Plant health declines','Soil erosion can occur','System damage becomes more expensive'],
        listNote: 'Fixing problems early keeps your system efficient and your landscape healthy.',
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        list: ['Accurate irrigation system diagnosis','Professional repair solutions','Experience with North Texas conditions','Focus on water efficiency','Clear communication and service'],
        listNote: 'We focus on fixing the problem correctly and improving system performance.',
      },
    ],
    ctaText: `Noticing dry spots, leaks, or uneven watering?\n\nCall ${PHONE} to schedule an irrigation system inspection in DFW.\n\nSprinklers and Lawns helps identify issues early and restore proper system performance.`,
  },

  /* ── BLOG 4 ── */
  'lawn-aeration-north-texas': {
    title:    'Lawn Aeration Services in North Texas',
    date:     'August 2024',
    readTime: '5 min read',
    category: 'Lawn Care',
    image:    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&q=85&fit=crop',
    excerpt:  'Soil compaction is one of the most common problems in Texas lawns. When soil becomes dense, grass roots struggle to grow. Water does not absorb properly.',
    sections: [
      {
        heading: null,
        body: `Soil compaction is one of the most common problems in Texas lawns. When soil becomes dense, grass roots struggle to grow. Water does not absorb properly. Nutrients stay on the surface. Over time, the lawn becomes thin, patchy, and weak.\n\nSprinklers and Lawns provides professional lawn aeration services across Dallas/Ft. Worth to restore soil structure and improve lawn health.`,
      },
      {
        heading: 'What Lawn Aeration Does',
        body: `Lawn aeration opens the soil and allows air, water, and nutrients to reach the roots. This process creates space below the surface so roots can grow deeper and stronger.\n\nWithout aeration, compacted soil blocks root development and reduces overall lawn performance.`,
      },
      {
        heading: 'Types of Lawn Aeration',
        body: `There are two common methods used for aeration.`,
        subsections: [
          { sub:'Spike Aeration', items:['This method pushes holes into the soil','It is quick but does not remove soil','In clay soils, it can increase compaction around the hole'] },
          { sub:'Core Aeration',  items:['This method removes small plugs of soil from the ground','It creates open channels that allow better movement of water and nutrients'] },
        ],
        listNote: 'Core aeration works best for North Texas lawns with heavy clay soil.',
      },
      {
        heading: 'Why Aeration Is Important in North Texas',
        body: `Soil conditions in Dallas/Ft. Worth create ongoing stress on lawns.`,
        list: ['Clay soil holds water and compacts easily','Heat dries out shallow roots','Foot traffic and mowing increase soil density'],
        listNote: 'Aeration helps correct these issues. It improves water absorption and reduces runoff. It allows nutrients to reach deeper into the soil. It supports stronger root systems that handle heat and drought better.',
      },
      {
        heading: 'Signs Your Lawn Needs Aeration',
        body: `You may need aeration if you notice:`,
        list: ['Water pooling or runoff','Dry or thin patches','Hard soil that is difficult to penetrate','Uneven growth across the lawn','Thatch buildup on the surface'],
        listNote: 'These signs show that the soil is not allowing proper movement of water and nutrients.',
      },
      {
        heading: 'Best Time to Aerate in Texas',
        body: `Timing is important for recovery.\n\nFor warm season grasses such as Bermuda, Zoysia, and St Augustine, aeration works best in late spring or early summer. This is when the grass is actively growing.\n\nFor cool season grasses, early fall is the best time.\n\nAvoid aeration during peak summer heat or drought. Stressed grass will not recover properly.`,
      },
      {
        heading: 'How Lawn Aeration Is Performed',
        body: `A proper aeration process includes:`,
        list: ['Watering the lawn before service to soften the soil','Using core aeration equipment to remove soil plugs','Passing over the lawn for full coverage','In most cases, plugs are left on the surface to break down naturally. In the best cases, plugs are gathered to keep them from hardening and becoming a nuisance','Top dressing is highly recommended. Top dressing is when the cores (the voids in the ground) are filled with a soil amendment that helps the process'],
        listNote: 'After aeration, the lawn absorbs water and nutrients more effectively.',
      },
      {
        heading: 'Post Aeration Benefits',
        body: `Aeration improves several key areas of lawn performance.`,
        list: ['Stronger root growth','Better water absorption','Reduced soil compaction','Improved nutrient uptake','Thicker and healthier turf'],
        listNote: 'It also prepares the lawn for fertilization and overseeding.',
      },
      {
        heading: 'Professional vs DIY Aeration',
        body: `Aeration can be done by homeowners, but results vary. Small lawns may be handled with rented equipment. Larger lawns require more time and effort.\n\nProfessional aeration provides deeper soil penetration and better coverage. It is more effective for compacted soil and long term improvement.`,
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        list: ['Experience with North Texas soil conditions','Proper equipment for deep core aeration','Focus on long term lawn health','Efficient and reliable service','Clear recommendations based on lawn condition'],
        listNote: 'We focus on improving soil structure and helping your lawn recover and grow stronger.',
      },
    ],
    ctaText: `If your lawn shows signs of compaction or poor growth, aeration can help restore its health.\n\nCall ${PHONE} to schedule lawn aeration service in DFW.\n\nSprinklers and Lawns helps improve soil conditions and support stronger, healthier lawns.`,
  },

  /* ── BLOG 5 ── */
  'lawn-fertilization-grass-type-texas': {
    title:    'Lawn Fertilization by Grass Type in Texas',
    date:     'July 2024',
    readTime: '6 min read',
    category: 'Lawn Care',
    image:    'https://images.unsplash.com/photo-1563906267088-b029e7101114?w=1200&q=85&fit=crop',
    excerpt:  'Fertilizer is not one size fits all. Each grass type in Texas requires a different nutrient plan. Using the wrong fertilizer leads to weak growth, poor color, and wasted money.',
    sections: [
      {
        heading: null,
        body: `Fertilizer is not one size fits all. Each grass type in Texas requires a different nutrient plan. Using the wrong fertilizer leads to weak growth, poor color, and wasted money. Sprinklers and Lawns provides lawn fertilization guidance across Dallas/Ft. Worth based on grass type, season, and soil conditions.`,
      },
      {
        heading: 'Why Grass Type Matters',
        body: `Texas lawns include different grass species. Each one grows at a different rate. Each one reacts differently to heat and watering.\n\nUsing the correct fertilizer improves:`,
        list: ['Lawn color','Thickness','Root strength','Heat resistance'],
        listNote: 'Matching fertilizer to grass type is key to long term lawn health.',
      },
      {
        heading: 'Bermuda Grass Fertilization',
        body: `Bermuda grass grows fast and needs regular feeding.\n\nRecommended Fertilizer: High nitrogen blend such as 16-4-8\nBest Timing: Late spring through early fall\nApplication Guidance: Apply every 6 to 8 weeks and reduce the amount of nitrogen in the fall, especially late fall`,
        list: ['Use slow release fertilizer','Water deeply after application'],
        listNote: 'Bermuda responds well to nitrogen. Proper feeding creates a dense and durable lawn.',
      },
      {
        heading: 'St Augustine Grass Fertilization',
        body: `St Augustine requires controlled feeding.\n\nRecommended Fertilizer: Moderate nitrogen with higher potassium such as 15-0-15\nBest Timing: Early spring and mid summer`,
        list: ['Use slow release products','Water after application','Avoid feeding during dormancy'],
        listNote: 'Too much nitrogen can damage this grass. Balanced feeding helps it handle heat and stress.',
      },
      {
        heading: 'Zoysia Grass Fertilization',
        body: `Zoysia grows slowly and needs balanced nutrients.\n\nRecommended Fertilizer: Balanced blend such as 10-10-10 or 15-5-10\nBest Timing: Spring and early fall`,
        list: ['Fertilize during active growth','Avoid feeding during extreme heat','Use moderate nitrogen levels'],
        listNote: 'Too much nitrogen can create thatch buildup. Balanced feeding supports steady growth.',
      },
      {
        heading: 'Fescue Grass Fertilization',
        body: `Fescue performs best in cooler conditions.\n\nRecommended Fertilizer: Higher nitrogen and phosphorus such as 20-10-10\nBest Timing: Fall and early spring`,
        list: ['Apply before winter and again in early spring','Avoid fertilizing in summer heat','Water after application'],
        listNote: 'Fescue needs strong root development to handle seasonal changes.',
      },
      {
        heading: 'Soil Testing for Better Results',
        body: `Soil testing helps identify what nutrients may be deficient in your lawn. A soil test checks more than N-P-K. It checks the pH of the soil and all 16 nutrients (17 if one counts nickel, and 18 if one counts cobalt). Applying fertilizer without knowing the deficiencies can lead to additional problems, such as too much or too little fertilizer. The visual symptoms can be conflicting and add confusion about the right corrective action. Testing prevents over fertilizing and improves efficiency. It shows:`,
        list: ['Nutrient levels','Soil condition','Fertilizer requirements'],
      },
      {
        heading: 'Proper Fertilization Practices',
        body: `Fertilizer works best with correct application.`,
        list: ['Use slow release products','Apply during active growth','Follow proper watering','Avoid over application'],
        listNote: 'Good timing and proper amounts improve results.',
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        list: ['Knowledge of Texas grass types','Proper fertilizer recommendations','Focus on long term lawn health','Experience with local conditions','Clear and practical guidance'],
        listNote: 'We help homeowners maintain strong and healthy lawns throughout the year.',
      },
    ],
    ctaText: `Not sure which fertilizer your lawn needs?\n\nCall ${PHONE} to schedule lawn fertilization service in DFW.\n\nSprinklers and Lawns helps match the right nutrients to your lawn for better growth and stronger results.`,
  },

  /* ── BLOG 6 ── */
  'lowering-ph-inert-potting-mixes-acid-plants': {
    title:    'Lowering pH in Inert Potting Mixes for Acid Loving Plants',
    date:     'June 2024',
    readTime: '6 min read',
    category: 'Plant Health',
    image:    'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1200&q=85&fit=crop',
    excerpt:  'Healthy plants start with proper root zone pH. Blueberries, azaleas, camellias, and gardenias require acidic growing conditions to absorb nutrients properly.',
    sections: [
      {
        heading: null,
        body: `Healthy plants start with proper root zone pH. Some common plants, such as blueberries, azaleas, camellias, and gardenias, require acidic growing conditions to absorb nutrients properly. When these plants are grown in inert potting mixes such as coco coir, perlite, rockwool, or peat-lite blends, pH management becomes extremely important. These growing media provide excellent drainage but offer very little natural buffering capacity. Buffering is the resistance to how quickly pH can change, up or down. This means adjustments need to be small, and the pH of the growing medium should be checked often. Without proper pH control, plants may struggle to absorb nutrients even when fertilization programs are correct. When the pH is higher, the nutrients in the growing medium are not accessible to the plant.`,
      },
      {
        heading: 'Why pH Matters in Inert Potting Mixes',
        body: `Acid loving plants perform best when the root zone remains slightly acidic.\n\nProper pH levels help improve the availability of important nutrients such as:`,
        list: ['Iron','Manganese','Zinc','Copper','Phosphorus'],
        listNote: 'When pH levels rise too high, nutrient lockout can occur. Plants may begin showing yellow leaves, weak growth, or poor flowering even when nutrients are present in the growing medium.\n\nIn inert growing media, growers must actively manage pH because the growing mix does not naturally stabilize nutrient availability.',
      },
      {
        heading: 'Chelated Nutrients and pH Control',
        body: `Chelated nutrients help improve micronutrient availability, but they do not replace proper pH management.\n\nCommon chelate types include:`,
        list: ['EDDHA (used to produce chelated iron)','DTPA','EDTA'],
        listNote: 'Chelated iron can temporarily reduce deficiency symptoms, but high pH levels still limit the uptake of other nutrients such as phosphorus, manganese, and zinc. Maintaining proper pH remains the foundation of healthy plant growth.',
      },
      {
        heading: 'Methods for Lowering pH in Inert Growing Media',
        body: `Several methods can help maintain proper pH levels in soilless growing systems.\n\nUse fertilizers (nutrients) that have been through the chelation process. These nutrients will be labeled on the container.`,
        subsections: [
          { sub:'Use Reverse Osmosis or Soft Water',    items:['Hard water often contains bicarbonates and calcium that naturally increase pH levels','Reverse osmosis water gives growers more control over nutrient management'] },
          { sub:'Add Acid to the Nutrient Solution',    items:['Phosphoric acid','Nitric acid','Citric acid','Acetic acid','Synthetic nutrient programs commonly use phosphoric or nitric acid, while organic growers may prefer citric or acetic acid for smaller adjustments'] },
          { sub:'Maintain a pH Between 5.2 and 5.8',   items:['Most acid loving plants grown in inert media perform best within this range'] },
          { sub:'Monitor pH Regularly',                 items:['Nutrient solution pH','Pot runoff or leachate pH','Small adjustments made regularly provide more stable growing conditions'] },
          { sub:'Avoid Overcorrecting',                 items:['Extremely low pH levels may damage roots and create nutrient toxicity issues','Gradual adjustments are safer and more effective'] },
        ],
      },
      {
        heading: 'Common pH Management Mistakes',
        body: `Several common mistakes can negatively affect acid loving plants.`,
        list: ['Relying only on chelated nutrients','Using high alkalinity tap water','Skipping runoff testing','Making large pH adjustments too quickly','Ignoring plant growth stages'],
        listNote: 'These issues often create nutrient imbalances and unnecessary plant stress.',
      },
      {
        heading: 'Benefits of Proper pH Management',
        body: `Maintaining stable pH levels helps:`,
        list: ['Improve nutrient uptake','Promote healthier roots','Increase flowering and fruit production','Reduce nutrient deficiencies','Improve overall plant vigor'],
        listNote: 'Healthy root zone conditions create stronger and more productive plants throughout the growing season.',
      },
      {
        heading: 'Why Monitoring Matters',
        body: `Inert growing systems provide excellent control, but successful growing depends on consistency.\n\nProper pH management helps growers:`,
        list: ['Avoid nutrient lockout','Improve fertilizer efficiency','Reduce plant stress','Maintain stable growing conditions','Support long term plant health'],
        listNote: 'Regular testing and gradual adjustments often produce the best results.',
      },
      {
        heading: 'Why Proper pH Control Is Important',
        body: `Acid loving plants require specific conditions to thrive. Proper pH management helps protect your growing investment and supports healthier plants from root development to flowering and fruit production.\n\nWhether growing in containers, greenhouse systems, or hydroponic setups, stable pH management remains one of the most important parts of successful plant care.`,
      },
      {
        heading: 'Final Thoughts',
        body: `Inert potting mixes offer excellent drainage and flexibility, but they require active pH management to maintain proper nutrient availability. Chelated nutrients can support plant health, but they should never replace consistent pH monitoring and adjustment.\n\nMaintaining a pH between 5.2 and 5.8 helps acid loving plants absorb nutrients efficiently and grow stronger throughout the season.`,
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        body: `Sprinklers and Lawns understands the importance of proper soil chemistry, irrigation balance, and nutrient management for healthy plant growth. Years of experience working with irrigation systems, soil conditions, and landscape management across North Texas allows the team to identify pH related problems before they become costly plant losses.\n\nServices focus on long term plant health, efficient water usage, and proper growing conditions for both residential and specialty landscape applications.`,
      },
    ],
    ctaText: `Unhealthy plants, yellowing leaves, or poor growth may be signs of improper pH balance or irrigation problems.\n\nCall ${PHONE} to schedule a professional evaluation for your irrigation system, soil conditions, and plant health requirements in Dallas/Ft. Worth.`,
  },

  /* ── BLOG 7 ── */
  'lawn-soil-test-read-results': {
    title:    'How to Perform a Lawn Soil Test and Read the Results',
    date:     'May 2024',
    readTime: '5 min read',
    category: 'Lawn Care',
    image:    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=1200&q=85&fit=crop',
    excerpt:  'Healthy grass starts below the surface. Many lawn problems in Texas are caused by poor soil conditions, not bad grass. A soil test helps identify these problems early.',
    sections: [
      {
        heading: null,
        body: `Healthy grass starts below the surface. Many lawn problems in Texas are caused by poor soil conditions, not bad grass. Compacted soil, nutrient deficiencies, and incorrect pH levels can weaken lawns and limit growth. A soil test helps identify these problems before they become expensive to fix.\n\nSprinklers and Lawns helps homeowners across Dallas/Ft. Worth understand their soil conditions and make informed lawn care decisions.`,
      },
      {
        heading: 'Why Soil Testing Matters',
        body: `Soil testing removes guesswork from lawn care.\n\nA proper test helps identify:`,
        list: ['Nutrient deficiencies','Soil pH imbalance','Drainage concerns','Overfertilization problems','Soil composition issues'],
        listNote: 'Texas soil conditions vary widely. Some properties contain dense clay soil while others contain sandy or compacted areas. Testing helps determine what your lawn actually needs.',
      },
      {
        heading: 'Benefits of Soil Testing',
        body: `Regular soil testing helps:`,
        list: ['Improve lawn color and thickness','Promote stronger root growth','Increase drought resistance','Improve fertilizer efficiency','Reduce water waste','Prevent unnecessary chemical applications'],
        listNote: 'Understanding soil conditions allows homeowners to treat problems accurately instead of relying on trial and error.',
      },
      {
        heading: 'Tools Needed for a Lawn Soil Test',
        body: `Basic soil testing requires only a few items:`,
        list: ['Soil test kit','Small shovel or trowel','Clean bucket or container','Plastic bag or sample container','Pen and labels for tracking samples'],
        listNote: 'Some soil test kits provide instant results while others require sending samples to a lab for detailed analysis.',
      },
      {
        heading: 'How to Collect a Soil Sample',
        body: `Accurate samples are important.\n\nFollow these steps:`,
        list: ['Select 5 to 10 random areas across the lawn','Dig approximately 4 to 6 inches deep','Remove grass, roots, and debris','Place small soil samples into a clean bucket','Mix the samples together thoroughly','Allow the sample to dry if required by the kit instructions'],
        listNote: 'Combining multiple samples creates a better representation of the entire lawn.',
      },
      {
        heading: 'Testing the Soil',
        body: `Follow the instructions included with the soil test kit carefully.\n\nAt home kits typically measure:`,
        list: ['Soil pH','Nitrogen levels','Phosphorus levels','Potassium levels'],
        listNote: 'Lab testing may also include micronutrients, organic matter levels, and soil composition analysis. Always label samples properly if testing multiple lawn areas.',
      },
      {
        heading: 'Understanding Soil Test Results',
        body: `Soil test reports provide important information about lawn health.`,
        subsections: [
          { sub:'Soil pH',     items:['Most Texas grasses perform best between a pH of 6.0 and 7.0','Low pH means the soil is acidic','High pH means the soil is alkaline','Soil amendments such as lime or sulfur may help correct imbalance'] },
          { sub:'Nitrogen',    items:['Nitrogen supports green color, leaf growth, and overall lawn density','Low nitrogen often causes pale or weak grass'] },
          { sub:'Phosphorus',  items:['Phosphorus supports root development and establishment','Many Texas lawns already contain sufficient phosphorus','Excess application may create unnecessary buildup'] },
          { sub:'Potassium',   items:['Potassium improves drought resistance, stress tolerance, and disease resistance','Balanced potassium levels help lawns handle Texas heat more effectively'] },
        ],
      },
      {
        heading: 'When Soil Testing Is Recommended',
        body: `Soil testing is especially useful when:`,
        list: ['Grass appears thin or yellow','Bare spots develop','Fertilizer results are inconsistent','Water runoff increases','New sod is installed','Lawn renovations are planned'],
        listNote: 'Testing once every few years helps maintain long term lawn performance.',
      },
      {
        heading: 'Why Professional Guidance Matters',
        body: `Soil testing provides data, but understanding how to apply the results is equally important.\n\nSprinklers and Lawns helps homeowners interpret soil conditions and recommend:`,
        list: ['Proper fertilization schedules','Irrigation adjustments','Soil amendments','Water management strategies','Long term lawn improvement plans'],
      },
      {
        heading: 'Why Choose Sprinklers and Lawns',
        list: ['Knowledge of North Texas soil conditions','Experience with irrigation and lawn health','Focus on water efficiency','Clear recommendations without guesswork','Professional lawn and irrigation evaluations'],
        listNote: 'Our goal is to help homeowners create stronger and healthier lawns through proper soil and irrigation management.',
      },
    ],
    ctaText: `Not sure what your lawn needs?\n\nCall ${PHONE} to schedule a professional lawn and irrigation evaluation in DFW.\n\nSprinklers and Lawns helps homeowners build healthier lawns from the ground up.`,
  },
};

/* ════════════════════════════════
   METADATA
════════════════════════════════ */
export async function generateMetadata({ params }) {
  const post = posts[params.slug];
  if (!post) return {};
  const url = `https://sprinklersandlawns.com/blog/${params.slug}`;
  return {
    title: `${post.title} | Sprinklers and Lawns`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      siteName: 'Sprinklers and Lawns',
      images: [{ url: post.image, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

/* ════════════════════════════════
   RENDER HELPERS
════════════════════════════════ */
function RenderSection({ sec }) {
  return (
    <div style={{ marginBottom:'28px' }}>
      {sec.heading && (
        <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(22px,2.5vw,28px)', fontWeight:400, color:'var(--text)', margin:'36px 0 14px', lineHeight:1.2 }}>
          {sec.heading}
        </h2>
      )}
      {sec.body && sec.body.split('\n\n').map((para, i) => (
        <p key={i} style={{ fontSize:'17px', color:'var(--text-muted)', lineHeight:1.80, marginBottom:'14px' }}>{para}</p>
      ))}
      {sec.list && (
        <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'9px', margin:'14px 0' }}>
          {sec.list.map(item => (
            <li key={item} style={{ display:'flex', gap:'10px', fontSize:'16px', color:'var(--text-muted)', alignItems:'flex-start' }}>
              <span style={{ color:'var(--green)', fontWeight:700, flexShrink:0, marginTop:'2px' }}>✓</span> {item}
            </li>
          ))}
        </ul>
      )}
      {sec.listNote && sec.listNote.split('\n\n').map((para, i) => (
        <p key={i} style={{ fontSize:'16px', color:'var(--text-muted)', lineHeight:1.75, marginTop:'10px', marginBottom:'10px' }}>{para}</p>
      ))}
      {sec.subsections && sec.subsections.map(sub => (
        <div key={sub.sub} style={{ marginTop:'18px', paddingLeft:'16px', borderLeft:'3px solid var(--green-light)' }}>
          <h3 style={{ fontFamily:'var(--sans)', fontSize:'16px', fontWeight:700, color:'var(--green-dark)', marginBottom:'10px' }}>{sub.sub}</h3>
          <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'7px' }}>
            {sub.items.map(item => (
              <li key={item} style={{ display:'flex', gap:'10px', fontSize:'15px', color:'var(--text-muted)', alignItems:'flex-start' }}>
                <span style={{ color:'var(--green)', fontWeight:700, flexShrink:0 }}>✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════
   PAGE
════════════════════════════════ */

/* ════════════════════════════════
   STATIC PARAMS — required for Vercel
   Tells Next.js which slugs to pre-build
════════════════════════════════ */
export async function generateStaticParams() {
  return Object.keys(posts).map(slug => ({ slug }));
}

export default function BlogPostPage({ params }) {
  const post = posts[params.slug];
  if (!post) notFound();

  const slugList = Object.keys(posts);
  const currentIdx = slugList.indexOf(params.slug);
  const related = [
    ...slugList.filter(s => s !== params.slug && posts[s].category === post.category),
    ...slugList.filter(s => s !== params.slug && posts[s].category !== post.category),
  ].slice(0, 4);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    mainEntityOfPage: `https://sprinklersandlawns.com/blog/${params.slug}`,
    author: { '@type': 'Person', name: 'Joe Davis' },
    publisher: { '@type': 'Organization', name: 'Sprinklers and Lawns' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* HERO */}
      <section style={{ position:'relative', height:'420px', overflow:'hidden', background:'#081a0a' }}>
        <img src={post.image} alt={post.title}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:.32 }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, rgba(8,26,10,.65) 0%, rgba(8,26,10,.92) 100%)' }} />
        <div className="container" style={{ position:'relative', zIndex:2, padding:'88px 28px 52px', height:'100%', display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
          <nav style={{ marginBottom:'14px', fontSize:'13px', color:'rgba(255,255,255,.5)' }}>
            <Link href="/" style={{ color:'rgba(255,255,255,.5)', textDecoration:'none' }}>Home</Link>
            <span style={{ margin:'0 8px' }}>›</span>
            <Link href="/blog" style={{ color:'rgba(255,255,255,.5)', textDecoration:'none' }}>Blog</Link>
            <span style={{ margin:'0 8px' }}>›</span>
            <span style={{ color:'rgba(255,255,255,.85)' }}>{post.category}</span>
          </nav>
          <span style={{ display:'inline-flex', alignItems:'center', gap:'6px', background:'rgba(74,144,32,.3)', color:'var(--green-light)', fontSize:'11px', fontWeight:700, padding:'4px 12px', borderRadius:'20px', marginBottom:'12px', width:'fit-content' }}>
            {post.category}
          </span>
          <h1 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,3.8vw,44px)', fontWeight:400, color:'white', lineHeight:1.15, maxWidth:'760px', marginBottom:'14px' }}>
            {post.title}
          </h1>
          <div style={{ display:'flex', gap:'18px', flexWrap:'wrap' }}>
            <span style={{ color:'rgba(255,255,255,.55)', fontSize:'14px' }}>📅 {post.date}</span>
            <span style={{ color:'rgba(255,255,255,.55)', fontSize:'14px' }}>⏱ {post.readTime}</span>
            <span style={{ color:'rgba(255,255,255,.55)', fontSize:'14px' }}>✍️ Sprinklers and Lawns</span>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section bg-white">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:'60px', alignItems:'start' }}>

            {/* Article */}
            <article>
              {post.sections.map((sec, i) => <RenderSection key={i} sec={sec} />)}

              {/* Service Areas */}
              <div style={{ background:'var(--green-xlight)', border:'1px solid var(--green-light)', borderRadius:'var(--r-lg)', padding:'24px', marginTop:'36px', marginBottom:'28px' }}>
                <h3 style={{ fontFamily:'var(--sans)', fontSize:'16px', fontWeight:700, color:'var(--green-dark)', marginBottom:'10px' }}>Areas We Serve</h3>
                <p style={{ fontSize:'15px', color:'var(--green-dark)', marginBottom:'12px' }}>
                  Sprinklers and Lawns serves homeowners throughout Dallas County, Tarrant County, Denton County, and Rockwall County, including:
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'7px' }}>
                  {['Plano','Frisco','McKinney','Allen','Flower Mound','Lewisville','Richardson','Garland','Irving','Carrollton','Anna','Melissa','Princeton'].map(c => (
                    <span key={c} style={{ background:'white', border:'1px solid var(--green-light)', color:'var(--green-dark)', padding:'4px 12px', borderRadius:'20px', fontSize:'13px', fontWeight:500 }}>{c}</span>
                  ))}
                </div>
              </div>

              {/* CTA box */}
              <div style={{ background:'var(--green-deeper)', borderRadius:'var(--r-lg)', padding:'28px 32px', color:'white' }}>
                {post.ctaText.split('\n\n').map((para, i) => (
                  <p key={i} style={{ fontSize: i === 0 ? '17px' : '15px', color: i === 0 ? 'white' : 'rgba(255,255,255,.80)', lineHeight:1.75, marginBottom:'12px', fontWeight: i === 0 ? 500 : 400 }}>{para}</p>
                ))}
                <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginTop:'8px' }}>
                  <a href={`tel:${PHONE_TEL}`} className="btn-white" style={{ fontSize:'15px', padding:'12px 26px' }}>📞 Call {PHONE}</a>
                  <Link href="/contact" className="btn-ghost" style={{ fontSize:'15px', padding:'12px 26px' }}>Book Online</Link>
                </div>
              </div>

              {/* Author */}
              <div style={{ background:'var(--off-white)', border:'1px solid var(--gray-100)', borderRadius:'var(--r-lg)', padding:'22px', marginTop:'28px', display:'flex', gap:'14px', alignItems:'flex-start' }}>
                <div style={{ width:'48px', height:'48px', borderRadius:'50%', background:'var(--green)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', flexShrink:0 }}>🌿</div>
                <div>
                  <div style={{ fontFamily:'var(--sans)', fontSize:'14px', fontWeight:700, color:'var(--green-dark)', marginBottom:'4px' }}>Joe Davis, Sprinklers and Lawns</div>
                  <div style={{ fontSize:'14px', color:'var(--text-muted)', lineHeight:1.65 }}>
                    Joe Davis earned a Bachelor of Science in Horticulture from Texas A&M University in 1989. He has provided professional irrigation services across Dallas/Ft. Worth for over 25 years. License #8146.
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside style={{ position:'sticky', top:'88px', display:'flex', flexDirection:'column', gap:'20px' }}>
              {/* Call card */}
              <div style={{ background:'var(--green)', borderRadius:'var(--r-lg)', padding:'24px', color:'white', textAlign:'center' }}>
                <div style={{ fontSize:'32px', marginBottom:'8px' }}>📞</div>
                <p style={{ fontSize:'12px', color:'rgba(255,255,255,.7)', fontWeight:700, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:'6px' }}>Call Us Directly</p>
                <a href={`tel:${PHONE_TEL}`} style={{ fontFamily:'var(--serif)', fontSize:'22px', fontWeight:400, color:'white', display:'block', marginBottom:'6px', textDecoration:'none' }}>{PHONE}</a>
                <p style={{ fontSize:'13px', color:'rgba(255,255,255,.65)' }}>Same-day or next-day service available</p>
              </div>

              {/* Related posts */}
              <div className="card">
                <h3 style={{ fontFamily:'var(--sans)', fontSize:'14px', fontWeight:700, color:'var(--text)', marginBottom:'14px', textTransform:'uppercase', letterSpacing:'.06em' }}>More Articles</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
                  {related.map(slug => {
                    const p = posts[slug];
                    return (
                      <Link key={slug} href={`/blog/${slug}`} style={{ textDecoration:'none' }}>
                        <div style={{ display:'flex', gap:'10px', alignItems:'flex-start' }}>
                          <div style={{ width:'52px', height:'44px', borderRadius:'var(--r-sm)', overflow:'hidden', flexShrink:0 }}>
                            <img src={p.image.replace('1200','120')} alt={p.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                          </div>
                          <div>
                            <p style={{ fontSize:'13px', fontWeight:600, color:'var(--text)', lineHeight:1.4, marginBottom:'3px' }}>{p.title}</p>
                            <span style={{ fontSize:'11px', color:'var(--green)', fontWeight:600 }}>{p.category}</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Services */}
              <div className="card" style={{ background:'var(--off-white)' }}>
                <h3 style={{ fontFamily:'var(--sans)', fontSize:'14px', fontWeight:700, color:'var(--text)', marginBottom:'12px', textTransform:'uppercase', letterSpacing:'.06em' }}>Our Services</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                  {[['Sprinkler Repair','/sprinkler-repair'],['Sprinkler Installation','/sprinkler-installation'],['Smart Controllers','/smart-controllers'],['Seasonal Maintenance','/seasonal-maintenance'],['Irrigation Design','/irrigation-design']].map(([label,href]) => (
                    <Link key={href} href={href} style={{ fontSize:'14px', color:'var(--green-dark)', textDecoration:'none', fontWeight:500, display:'flex', alignItems:'center', gap:'5px' }}>
                      → {label}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ position:'relative', zIndex:2 }}>
          <h2 style={{ fontFamily:'var(--serif)', fontSize:'clamp(26px,4vw,40px)', fontWeight:400, color:'white', marginBottom:'14px' }}>
            Need Irrigation Service in <em style={{ color:'var(--green-light)' }}>Dallas/Ft. Worth?</em>
          </h2>
          <p style={{ fontSize:'17px', color:'rgba(255,255,255,.72)', maxWidth:'500px', margin:'0 auto 32px', lineHeight:1.75 }}>
            Call {PHONE} to schedule professional irrigation service. Licensed. 1-year warranty. Same-day service available.
          </p>
          <div style={{ display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap' }}>
            <a href={`tel:${PHONE_TEL}`} className="btn-white" style={{ fontSize:'16px', padding:'14px 32px' }}>📞 Call {PHONE}</a>
            <Link href="/book" className="btn-ghost" style={{ fontSize:'16px', padding:'14px 32px' }}>Book Online</Link>
          </div>
        </div>
      </section>
    </>
  );
}