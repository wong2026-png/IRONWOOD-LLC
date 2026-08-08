import type { Comparison } from "./content-types";

export const COMPARISONS: Comparison[] = [
  {
    slug: "fire-pit-vs-chiminea",
    title: "Fire Pit vs Chiminea",
    metaTitle: "Fire Pit or Chiminea: Picking the Right Backyard Heat | Ironwood Equipment LLC",
    metaDescription:
      "Weigh fire pits against chimineas on heat spread, group capacity, upkeep, and durability so you put the right heat source in the right spot.",
    optionA: "Fire Pit",
    optionB: "Chiminea",
    intro:
      "Both put fire in your backyard, but they're built for different jobs. A fire pit throws heat in every direction so a crowd can circle up around it. A chiminea funnels heat upward and outward from one side through an enclosed chamber, warming one or two people at a time. Match the tool to your space and how you actually use it, not just the look.",
    rows: [
      { attribute: "Price", a: "$150-$1,500+, scaling with size and fuel type", b: "$100-$500 for clay or cast-iron builds" },
      { attribute: "Heat output", a: "Open design radiates heat 360 degrees, built for a group", b: "Enclosed draft channels heat in one direction, warming a tighter zone" },
      { attribute: "Best for", a: "Crowds, backyard cookouts, patio centerpiece", b: "Tight patios, single corner, one or two people" },
      { attribute: "Portability", a: "Ranges from permanent in-ground builds to wheeled units you can roll", b: "Freestanding, but clay versions are heavy and break easily if moved" },
      { attribute: "Maintenance", a: "Clear ash, scrub the grate or bowl now and then", b: "Keep clay dry under cover, moisture and frost crack it" },
      { attribute: "Safety", a: "Open flame demands wider clearance and a spark screen", b: "Chamber and flue keep sparks contained better" },
      { attribute: "Lifespan", a: "10-20+ years out of steel or copper", b: "5-10 years for clay; cast iron or steel lasts longer" },
      { attribute: "Footprint", a: "Bigger diameter, needs clearance on every side", b: "Small footprint, fits a tight patio corner" },
    ],
    chooseA: "Go with a fire pit if you host groups, want the flame visible from every angle, and have open patio space to give it the clearance it needs.",
    chooseB: "Go with a chiminea if you're filling a small patio or corner, heating one or two people, and like the rustic look of an enclosed clay or cast-iron chamber.",
    verdict:
      "For group gatherings and raw heat output, the fire pit wins outright. For a tight footprint and a distinct look, the chiminea holds its ground. When you can't decide, default to the fire pit; it flexes for both small nights in and bigger get-togethers.",
    shopA: { label: "Shop Fire Pits", href: "/grilling-cooking/fire-pits-kitchens" },
    shopB: { label: "Shop Fire Pits", href: "/grilling-cooking/fire-pits-kitchens" },
    faqs: [
      {
        q: "Is a chiminea safe on a wood deck?",
        a: "Only with a fire-rated pad underneath and real clearance from railings and siding. Check the manufacturer's manual and your local fire code, because radiant heat and stray sparks still damage wood decking.",
      },
      {
        q: "Which burns more wood, a fire pit or a chiminea?",
        a: "Fire pits typically go through more wood per hour since the open design bleeds heat in every direction. A chiminea's enclosed chamber concentrates airflow, so it can hold a smaller, steady flame more efficiently.",
      },
      {
        q: "Are gas fire pits a better call than wood-burning chimineas?",
        a: "Gas fire pits light instantly, skip the smoke and ash, and are simpler around kids and pets. Wood-burning chimineas deliver the traditional crackle and smell, but expect more cleanup and tending.",
      },
    ],
  },
  {
    slug: "standby-vs-portable-generator",
    title: "Standby vs Portable Generator",
    metaTitle: "Standby vs Portable Generator: Backup Power Decision Guide | Ironwood Equipment LLC",
    metaDescription:
      "See how standby and portable generators stack up on cost, install work, output, and hands-on effort so you pick the backup power that fits how you actually lose power.",
    optionA: "Standby Generator",
    optionB: "Portable Generator",
    intro:
      "A standby generator is hardwired into your house and fires up on its own the moment the grid drops. A portable generator is a cheaper, unhooked unit you wheel out and connect when you need it. The decision comes down to how often your power actually goes out, what you're willing to spend, and whether someone's around to run a portable unit when it happens.",
    rows: [
      { attribute: "Price", a: "$5,000-$15,000+ installed, transfer switch included", b: "$400-$2,500 for the unit alone" },
      { attribute: "Power output", a: "10,000-50,000+ watts, enough for a whole house", b: "2,000-10,000 watts, covers the essentials" },
      { attribute: "Installation", a: "Licensed electrician, transfer switch, permit required", b: "None; plug it in with cords or a manual inlet" },
      { attribute: "Fuel source", a: "Natural gas or propane, tied into a supply line", b: "Gasoline, propane, or dual-fuel; refuel every 8-12 hours" },
      { attribute: "Startup", a: "Fires automatically within seconds, whether you're home or not", b: "You start it by hand; someone has to be there" },
      { attribute: "Maintenance", a: "Yearly professional service plus built-in self-test cycles", b: "Oil changes, carburetor care, off-season prep" },
      { attribute: "Noise", a: "Runs quieter, usually inside a sound-dampened enclosure", b: "Runs louder, especially on non-inverter models" },
      { attribute: "Best for", a: "Frequent or extended outages, owners who travel", b: "Occasional outages, renters, tighter budgets" },
    ],
    chooseA: "Pick a standby generator if outages hit often or run long, you want the whole house covered, and you don't want to think about backup power when the grid drops.",
    chooseB: "Pick a portable generator if outages are rare, your budget's tighter, or you need power that can also ride along to a job site or campsite.",
    verdict:
      "Standby costs a lot more going in, but it delivers automatic, whole-house power without you lifting a finger, worth it where outages are routine. Portable generators are the practical call for occasional outages or anyone who needs power that moves beyond the house.",
    shopA: { label: "Shop Generators", href: "/outdoor-power/generators" },
    shopB: { label: "Shop Generators", href: "/outdoor-power/generators" },
    faqs: [
      {
        q: "Can a portable generator cover a whole house?",
        a: "A big portable (7,000+ watts) paired with a manual transfer switch can carry most essential circuits, but few portables match a standby unit's capacity to run central AC, a well pump, and everything else at the same time.",
      },
      {
        q: "Do standby generators run on natural gas or propane?",
        a: "Most run on either, tied directly into your home's gas line or a dedicated propane tank, so there's no manual refueling required even through a long outage.",
      },
      {
        q: "How long will a portable generator run without stopping?",
        a: "Usually 8-12 hours on a full tank of gas, so a multi-day outage means you're getting up to refuel, unlike a standby unit tied to a continuous fuel source.",
      },
    ],
  },
  {
    slug: "portable-power-station-vs-generator",
    title: "Portable Power Station vs Generator",
    metaTitle: "Power Station vs Gas Generator: Which Backup Power Wins | Ironwood Equipment LLC",
    metaDescription:
      "Line up battery power stations against gas generators on runtime, noise, indoor safety, and cost to find the backup power source that matches your load.",
    optionA: "Portable Power Station",
    optionB: "Gas Generator",
    intro:
      "A portable power station is a large rechargeable battery with outlets built in. A gas generator burns fuel to make power on demand. Power stations win on quiet, indoor-safe convenience for smaller loads. Generators win on raw output and runtime that only ends when the fuel does.",
    rows: [
      { attribute: "Price", a: "$300-$3,000+, tied to battery capacity", b: "$400-$2,500 for a comparable output range" },
      { attribute: "Power output", a: "300-3,600 watts, capped by battery size", b: "2,000-10,000+ watts, scales with engine size" },
      { attribute: "Runtime", a: "Fixed by battery capacity; recharging takes hours", b: "Unlimited as long as fuel keeps coming" },
      { attribute: "Noise", a: "Silent", b: "60-80 decibels depending on load and model" },
      { attribute: "Indoor use", a: "Safe indoors, no exhaust", b: "Never indoors, produces carbon monoxide" },
      { attribute: "Maintenance", a: "Minimal; occasional firmware update or battery check", b: "Oil changes, spark plugs, fuel stabilizer" },
      { attribute: "Recharge options", a: "Wall outlet, solar panel, or car charger", b: "Refuel with gasoline or propane on hand" },
      { attribute: "Best for", a: "Camping, CPAP machines, laptops, short outages", b: "Whole-appliance backup, job sites, long outages" },
    ],
    chooseA: "Pick a power station if you need silent, indoor-safe power for electronics or medical devices during short outages, and you want zero-maintenance operation.",
    chooseB: "Pick a gas generator if you need to run a refrigerator, sump pump, or other high-draw appliance for hours or days and can live with the noise and fuel runs.",
    verdict:
      "For quiet, everyday power in smaller doses, especially paired with solar, the power station is the better tool. For serious wattage over an extended stretch, the generator still wins; no battery yet outlasts a full fuel tank.",
    shopA: { label: "Shop Power Stations", href: "/outdoor-power/power-stations" },
    shopB: { label: "Shop Generators", href: "/outdoor-power/generators" },
    faqs: [
      {
        q: "Will a power station run a refrigerator?",
        a: "A mid-size unit (1,000+ watt output) can run a standard fridge for several hours, but a full-size fridge running for days will drain most batteries faster than a generator can be refueled.",
      },
      {
        q: "Is it safe to run a power station indoors?",
        a: "Yes. Unlike a gas generator, a power station produces no exhaust or carbon monoxide, so it's fine to run in a bedroom, office, or anywhere else indoors.",
      },
      {
        q: "How long does a power station take to recharge?",
        a: "Wall-outlet charging generally takes 1-4 hours depending on capacity; solar recharging can eat a full day of sun, so plan ahead if you're counting on one through a multi-day outage.",
      },
    ],
  },
  {
    slug: "gooseneck-vs-bumper-pull-trailer",
    title: "Gooseneck vs Bumper Pull Trailer",
    metaTitle: "Gooseneck vs Bumper Pull Trailer: Hitch Comparison | Ironwood Equipment LLC",
    metaDescription:
      "Compare gooseneck and bumper pull trailers on stability, capacity, ease of towing, and cost to match the hitch setup to your hauling load.",
    optionA: "Gooseneck Trailer",
    optionB: "Bumper Pull Trailer",
    intro:
      "A gooseneck trailer hitches into the truck bed for a lower center of gravity and a bigger weight capacity. A bumper pull trailer connects to a rear receiver hitch for a simpler setup that works with more tow vehicles. Heavy, regular hauling points toward gooseneck; lighter or occasional loads point toward bumper pull.",
    rows: [
      { attribute: "Price", a: "$8,000-$30,000+, based on size and deck type", b: "$2,000-$15,000, based on size and deck type" },
      { attribute: "Towing capacity", a: "Typically 15,000-40,000+ lbs", b: "Typically up to 10,000-14,000 lbs" },
      { attribute: "Stability", a: "Lower center of gravity, steadier at highway speed", b: "More prone to sway with heavy or tall loads" },
      { attribute: "Maneuverability", a: "Tighter turning radius since the pivot sits over the rear axle", b: "Wider turns, but forgiving for casual or first-time towers" },
      { attribute: "Tow vehicle needs", a: "Needs a pickup with an in-bed hitch installed", b: "Works with trucks, SUVs, or vans with a receiver hitch" },
      { attribute: "Setup", a: "More hookup steps, needs truck bed access", b: "Quicker, simpler hookup with no bed intrusion" },
      { attribute: "Best for", a: "Livestock, heavy equipment, large flatbeds, frequent hauling", b: "Utility loads, small equipment, occasional towing" },
    ],
    chooseA: "Go gooseneck if you're regularly hauling loads at or above 10,000 lbs and already tow with a pickup that has bed clearance for the hitch.",
    chooseB: "Go bumper pull if you tow occasionally, want a simpler setup, or need the flexibility to tow with an SUV or smaller truck.",
    verdict:
      "Gooseneck trailers take the win for heavy, frequent, or long-haul work thanks to superior stability and capacity, but that means real cost and a truck-bed commitment. Bumper pull trailers stay the practical, lower-cost pick for lighter loads and casual towing.",
    shopA: { label: "Shop Gooseneck Trailers", href: "/trailers-towables/gooseneck-trailers" },
    shopB: { label: "Shop Utility Trailers", href: "/trailers-towables/utility-trailers" },
    faqs: [
      {
        q: "Does a gooseneck trailer need a special truck bed?",
        a: "You need a gooseneck ball or coupler mounted in the bed, which means enough clearance and a compatible frame. Many pickups can be retrofitted, but confirm compatibility before you buy.",
      },
      {
        q: "Is a gooseneck trailer really more stable than a bumper pull?",
        a: "Yes. The hitch point over the rear axle and the lower center of gravity make gooseneck trailers noticeably steadier at highway speed and less prone to sway, especially with heavy or unevenly loaded cargo.",
      },
      {
        q: "Can a bumper pull trailer be converted to a gooseneck?",
        a: "Generally, no. Frame, axle placement, and hitch mounting are engineered differently from the start, so conversion isn't practical or safe. If you need gooseneck capacity, buy a trailer built for it.",
      },
    ],
  },
  {
    slug: "dump-trailer-vs-equipment-trailer",
    title: "Dump Trailer vs Equipment Trailer",
    metaTitle: "Dump Trailer vs Equipment Trailer: Job Site Comparison | Ironwood Equipment LLC",
    metaDescription:
      "Compare dump trailers and equipment trailers on hauling capability, hydraulics, deck design, and cost to match the trailer to the job.",
    optionA: "Dump Trailer",
    optionB: "Equipment Trailer",
    intro:
      "A dump trailer hauls loose material, dirt, gravel, debris, and unloads it through a hydraulic lift bed. An equipment trailer is a flat, low deck built to load machinery on and off with ramps. The choice is simple: are you moving material, or moving machines?",
    rows: [
      { attribute: "Price", a: "$6,000-$20,000+, based on capacity and hydraulics", b: "$3,000-$15,000+, based on deck length and axle rating" },
      { attribute: "Primary use", a: "Loose material: dirt, gravel, mulch, debris", b: "Machinery: skid steers, tractors, ATVs, vehicles" },
      { attribute: "Unloading", a: "Hydraulic lift dumps the load in seconds", b: "Drive-off or winch on and off via fold-down ramps" },
      { attribute: "Deck height", a: "Taller sides to hold loose material in", b: "Low, flat deck for easy loading of wheeled equipment" },
      { attribute: "Capacity", a: "Typically 3-7 cubic yards, 7,000-25,000 lb GVWR", b: "Typically 7,000-25,000 lb GVWR depending on deck size" },
      { attribute: "Maintenance", a: "Hydraulic pump, battery, cylinder upkeep", b: "Ramps, tie-downs, deck surface wear" },
      { attribute: "Best for", a: "Landscaping, excavation, demolition cleanup", b: "Construction crews, equipment rental, vehicle transport" },
    ],
    chooseA: "Go with a dump trailer if you're regularly moving loose material, dirt, gravel, debris, and want to unload without shoveling by hand.",
    chooseB: "Go with an equipment trailer if you need to load skid steers, tractors, mowers, or vehicles on and off a flat deck.",
    verdict:
      "These two rarely compete for the same job: a dump trailer earns its keep moving bulk material fast, while an equipment trailer is built to load and secure machinery safely. Landscapers and excavation crews often end up owning both.",
    shopA: { label: "Shop Dump Trailers", href: "/trailers-towables/dump-trailers" },
    shopB: { label: "Shop Utility Trailers", href: "/trailers-towables/utility-trailers" },
    faqs: [
      {
        q: "Can a dump trailer also haul equipment?",
        a: "Some flatbed-style dump trailers with removable sides can carry small equipment, but the taller deck and hydraulic hardware make loading and securing machinery less convenient than on a dedicated equipment trailer.",
      },
      {
        q: "How much weight can a dump trailer carry?",
        a: "Most dump trailers run 3 to 7 cubic yards of loose material and 7,000-25,000 lb GVWR, but check the rating against the material's density, since a full load of wet dirt or gravel weighs more than it looks.",
      },
      {
        q: "Does a dump trailer need a special power source for the lift?",
        a: "Most run the hydraulic pump off a 12-volt deep-cycle battery, charged by your tow vehicle or a solar trickle charger; keep that battery maintained during storage.",
      },
    ],
  },
  {
    slug: "enclosed-vs-open-utility-trailer",
    title: "Enclosed vs Open Utility Trailer",
    metaTitle: "Enclosed vs Open Utility Trailer: What to Buy | Ironwood Equipment LLC",
    metaDescription:
      "Compare enclosed and open utility trailers on cargo protection, weight, cost, and loading flexibility to find the trailer built for how you haul.",
    optionA: "Enclosed Trailer",
    optionB: "Open Utility Trailer",
    intro:
      "An enclosed trailer locks cargo inside a weatherproof box. An open utility trailer is a flat or side-railed deck exposed to the elements. The tradeoff is straightforward: protection and security against weight, cost, and loading flexibility.",
    rows: [
      { attribute: "Price", a: "$4,000-$15,000+, based on size and build", b: "$1,500-$6,000, based on size and deck type" },
      { attribute: "Cargo protection", a: "Fully enclosed from weather, dust, and theft", b: "Exposed to rain, road debris, and easy sightlines for theft" },
      { attribute: "Weight", a: "Heavier from the walls, roof, and frame", b: "Lighter, easier to tow with smaller vehicles" },
      { attribute: "Storage use", a: "Doubles as a lockable, mobile storage unit", b: "Not built for leaving cargo unattended long-term" },
      { attribute: "Loading", a: "Ramp or rear doors, sometimes side doors", b: "Open access from any angle, easier for oversized loads" },
      { attribute: "Maintenance", a: "Roof seals, door hardware, ventilation checks", b: "Simpler structure, fewer parts to maintain" },
      { attribute: "Best for", a: "Tools, motorcycles, moving, mobile businesses", b: "Landscaping, general hauling, oversized or irregular loads" },
    ],
    chooseA: "Go enclosed if you're hauling valuable tools or equipment, need weather protection, or want a lockable mobile storage unit.",
    chooseB: "Go open if you're hauling bulky or irregular loads, want to keep weight and cost down, or don't need long-term security.",
    verdict:
      "Enclosed trailers cost more and weigh more, but they pay for themselves in security and weather protection for valuable cargo. Open utility trailers stay the practical, budget workhorse for general hauling where exposure isn't a dealbreaker.",
    shopA: { label: "Shop Enclosed Trailers", href: "/trailers-towables/enclosed-cargo-trailers" },
    shopB: { label: "Shop Utility Trailers", href: "/trailers-towables/utility-trailers" },
    faqs: [
      {
        q: "Is an enclosed trailer worth the extra money?",
        a: "Yes, if you're hauling tools, equipment, or anything else that needs protection from weather and theft. The enclosed box doubles as lockable mobile storage between jobs.",
      },
      {
        q: "Can an open trailer carry as much weight as an enclosed one?",
        a: "Open trailers start lighter, so they can carry more payload within the same GVWR rating compared to an enclosed trailer of similar frame and axle capacity, since less weight goes into walls and roof.",
      },
      {
        q: "Do enclosed trailers take more maintenance?",
        a: "A bit more. Roof seams, door seals, and hinges need periodic checks to prevent leaks, while an open trailer's simpler structure has fewer parts that can fail.",
      },
    ],
  },
  {
    slug: "traditional-vs-infrared-sauna",
    title: "Traditional vs Infrared Sauna",
    metaTitle: "Traditional vs Infrared Sauna: Home Sauna Comparison | Ironwood Equipment LLC",
    metaDescription:
      "Compare traditional and infrared saunas on heat type, install demands, energy draw, and feel to pick the right sauna for your home.",
    optionA: "Traditional Sauna",
    optionB: "Infrared Sauna",
    intro:
      "A traditional sauna heats the air around you with a wood or electric stove, often with steam off water poured on hot rocks. An infrared sauna uses radiant panels to heat your body directly at a lower ambient temperature. Both get you sweating, but they differ in feel, install complexity, and what it costs to run.",
    rows: [
      { attribute: "Price", a: "$3,000-$10,000+, based on size and heater type", b: "$1,500-$6,000, based on size and panel quality" },
      { attribute: "Operating temperature", a: "150-195°F, heats the air", b: "120-150°F, heats the body directly" },
      { attribute: "Heat-up time", a: "30-45 minutes to reach temperature", b: "10-15 minutes to reach temperature" },
      { attribute: "Install requirements", a: "Higher-power electrical circuit or wood stove venting", b: "Standard 110V or 220V outlet, easy retrofit" },
      { attribute: "Energy use", a: "Higher, heats the whole cabin's air volume", b: "Lower, panels target the body, not the air" },
      { attribute: "Experience", a: "Intense heat, optional steam, a social ritual feel", b: "Gentler heat, often used for longer sessions" },
      { attribute: "Maintenance", a: "Rock replacement, stove upkeep, ventilation checks", b: "Panel bulb or emitter replacement over time" },
      { attribute: "Best for", a: "Traditional ritual, steam lovers, higher heat tolerance", b: "Easy install, lower running cost, gentler daily use" },
    ],
    chooseA: "Go traditional if you want authentic high heat with steam, have the electrical or venting capacity to support it, and like the ritual of a hotter, shorter session.",
    chooseB: "Go infrared if you want an easier install, lower energy bills, and gentler heat you can sit in longer.",
    verdict:
      "Traditional saunas deliver the more intense, classic experience, but they ask more of your electrical setup and energy bill. Infrared trades some of that intensity for a simpler install, faster heat-up, and lower running cost, the easier entry point for most backyards.",
    shopA: { label: "Shop Saunas", href: "/outdoor-living/saunas-cold-plunge" },
    shopB: { label: "Shop Saunas", href: "/outdoor-living/saunas-cold-plunge" },
    faqs: [
      {
        q: "Is infrared sauna heat as effective as traditional sauna heat?",
        a: "Both trigger a genuine sweat and relaxation response, but differently: infrared heats your body directly at a lower temperature, while traditional saunas heat the surrounding air at a much higher temperature. The intensity and sensation differ, even though both work your cardiovascular system.",
      },
      {
        q: "Does a home sauna need special electrical work?",
        a: "Traditional electric heaters often need a dedicated 220V circuit sized to their wattage, while many infrared saunas run on a standard 110V household outlet, much easier to retrofit into an existing space.",
      },
      {
        q: "Which sauna type uses less energy?",
        a: "Infrared, generally. It heats your body directly instead of the full air volume of the cabin, and it reaches usable temperature faster, which shortens total run time.",
      },
    ],
  },
  {
    slug: "charcoal-vs-gas-grill",
    title: "Charcoal vs Gas Grill",
    metaTitle: "Charcoal vs Gas Grill: Which One Earns a Spot on Your Patio | Ironwood Equipment LLC",
    metaDescription:
      "Compare charcoal and gas grills on flavor, speed, cost, and cleanup to figure out which grilling style actually fits how you cook.",
    optionA: "Charcoal Grill",
    optionB: "Gas Grill",
    intro:
      "Charcoal grills deliver the smoky, high-heat sear plenty of grillers won't trade for anything. Gas grills prioritize speed, consistency, and easy cleanup. The choice usually comes down to how much you value flavor and ritual against weeknight convenience.",
    rows: [
      { attribute: "Price", a: "$50-$1,000+, based on size and build quality", b: "$200-$3,000+, based on burners and features" },
      { attribute: "Flavor", a: "Smoky, higher-heat sear many consider unbeatable", b: "Cleaner, more neutral flavor" },
      { attribute: "Startup time", a: "15-25 minutes to get coals ready", b: "5-10 minutes with push-button ignition" },
      { attribute: "Temperature control", a: "Manual, via airflow and coal placement", b: "Precise dial control per burner" },
      { attribute: "Cleanup", a: "Ash removal and grate scrubbing after each use", b: "Grease tray and grate wipe-down, less ash mess" },
      { attribute: "Fuel cost", a: "Charcoal bags, moderate ongoing cost", b: "Propane tank or gas line, generally cheaper per cook" },
      { attribute: "Portability", a: "Lighter, simpler models move easily", b: "Larger cart-mounted units are harder to move" },
      { attribute: "Best for", a: "Flavor purists, low-and-slow smoking, weekend grilling", b: "Weeknight convenience, consistent heat, larger cookouts" },
    ],
    chooseA: "Go charcoal if smoky flavor and a hard sear matter more to you than the extra time to light and clean up.",
    chooseB: "Go gas if you want fast, consistent heat for weeknight cooking and easier cleanup after each use.",
    verdict:
      "Charcoal wins on flavor and searing power for anyone willing to put in the time. Gas wins on convenience, consistency, and weeknight practicality. Plenty of serious grillers eventually own both instead of picking a side.",
    shopA: { label: "Shop Grills", href: "/grilling-cooking/gas-charcoal-grills" },
    shopB: { label: "Shop Grills", href: "/grilling-cooking/gas-charcoal-grills" },
    faqs: [
      {
        q: "Does charcoal actually taste better than gas?",
        a: "Most grillers pick up a smokier flavor from charcoal, driven by fat drippings vaporizing on hot coals, most noticeable at high heat. Gas grills can close the gap with wood chip boxes or smoker attachments.",
      },
      {
        q: "Which is cheaper to run long-term?",
        a: "Gas, usually. A propane tank covers many meals and a gas hookup runs pennies per session, while charcoal means buying a fresh bag of briquettes or lump charcoal almost every cook.",
      },
      {
        q: "Can a gas grill get a good sear?",
        a: "Yes, especially with a high-BTU searing burner or infrared side burner, though many purists still say charcoal's direct coal contact puts a slightly deeper crust on steaks and burgers.",
      },
    ],
  },
  {
    slug: "gas-vs-battery-chainsaw",
    title: "Gas vs Battery Chainsaw",
    metaTitle: "Gas vs Battery Chainsaw: Picking the Right Saw | Ironwood Equipment LLC",
    metaDescription:
      "Compare gas and battery chainsaws on power, runtime, noise, and upkeep to find the saw that matches your cutting workload.",
    optionA: "Gas Chainsaw",
    optionB: "Battery Chainsaw",
    intro:
      "Gas chainsaws deliver more sustained power for heavy cutting and all-day jobs. Battery chainsaws run quieter with less maintenance for lighter yard work. The right call depends on how much wood you're cutting and how long you need to run before a break.",
    rows: [
      { attribute: "Price", a: "$150-$700, based on bar length and brand", b: "$150-$600 including battery and charger" },
      { attribute: "Power", a: "Higher sustained power, better for large trees and firewood", b: "Strong for limbing and small-to-medium trees, tapers on heavy use" },
      { attribute: "Runtime", a: "Unlimited with extra fuel and bar oil on hand", b: "20-40 minutes per charge, depending on battery size" },
      { attribute: "Startup", a: "Pull-start, can be finicky cold or after storage", b: "Instant push-button start" },
      { attribute: "Noise", a: "Loud, typically 100-115 decibels", b: "Quieter, roughly 90-100 decibels" },
      { attribute: "Maintenance", a: "Spark plugs, air filter, carburetor, fuel mix", b: "Minimal; battery care and chain sharpening only" },
      { attribute: "Weight", a: "Heavier from the engine and fuel tank", b: "Lighter, easier for extended one-handed limbing" },
      { attribute: "Best for", a: "Felling large trees, firewood cutting, all-day jobs", b: "Yard cleanup, pruning, occasional or homeowner use" },
    ],
    chooseA: "Go gas if you're felling large trees, cutting firewood in volume, or need to run all day without recharging.",
    chooseB: "Go battery if you do occasional yard work, want less maintenance and noise, and don't need more than 30-40 minutes of continuous cutting.",
    verdict:
      "Gas chainsaws remain the tool of choice for serious, sustained cutting where runtime and raw power matter most. Battery chainsaws have closed the gap for homeowner-scale tasks and reward you with far less maintenance, but they still can't touch gas for all-day, heavy-duty work.",
    shopA: { label: "Shop Chainsaws", href: "/outdoor-power/chainsaws-handheld" },
    shopB: { label: "Shop Chainsaws", href: "/outdoor-power/chainsaws-handheld" },
    faqs: [
      {
        q: "Are battery chainsaws strong enough to fell a tree?",
        a: "A higher-voltage battery chainsaw can fell small-to-medium trees, but for large trunks or long felling sessions, gas chainsaws still deliver more sustained torque and don't need battery swaps.",
      },
      {
        q: "How long does a battery chainsaw run per charge?",
        a: "Typically 20-40 minutes of active cutting, depending on battery size and wood density, fine for occasional pruning or limbing, limiting for a full day of firewood cutting.",
      },
      {
        q: "Do gas chainsaws need more maintenance than battery models?",
        a: "Yes. Gas saws need regular attention to the air filter, spark plug, carburetor, and fuel mix ratio, while battery saws mainly need chain sharpening and basic battery care, making them far lower-maintenance overall.",
      },
    ],
  },
  {
    slug: "gas-vs-electric-pressure-washer",
    title: "Gas vs Electric Pressure Washer",
    metaTitle: "Gas vs Electric Pressure Washer: Which to Buy | Ironwood Equipment LLC",
    metaDescription:
      "Compare gas and electric pressure washers on cleaning power, portability, noise, and upkeep to match the washer to the job.",
    optionA: "Gas Pressure Washer",
    optionB: "Electric Pressure Washer",
    intro:
      "Gas pressure washers put out more pressure and flow for big, tough jobs. Electric pressure washers are lighter, quieter, and simpler for routine cleaning around the house. Match the tool to the size and toughness of the job, not just the price tag.",
    rows: [
      { attribute: "Price", a: "$300-$1,200, based on PSI and GPM", b: "$100-$500, based on PSI and GPM" },
      { attribute: "Cleaning power", a: "2,800-4,000+ PSI, cuts through heavy grime and paint prep", b: "1,300-2,300 PSI, fine for dirt, mildew, and light grime" },
      { attribute: "Portability", a: "Heavier, needs fuel on hand, fully cordless", b: "Lighter, but tethered to an extension cord and outlet" },
      { attribute: "Noise", a: "Loud engine noise, best for daytime outdoor use", b: "Quieter, more neighbor-friendly" },
      { attribute: "Maintenance", a: "Oil changes, spark plugs, fuel stabilization", b: "Minimal; mostly hose and nozzle care" },
      { attribute: "Startup", a: "Pull-start engine, can be balky when cold", b: "Instant power at the push of a button" },
      { attribute: "Best for", a: "Driveways, decks, siding, heavy-duty stripping jobs", b: "Cars, patio furniture, grills, light deck cleaning" },
    ],
    chooseA: "Go gas if you're cleaning large driveways, stripping paint, or tackling heavy jobs that need serious PSI and full cordless mobility.",
    chooseB: "Go electric if you're doing routine cleaning around cars, patios, and furniture, and want something quieter and lower-maintenance.",
    verdict:
      "Gas pressure washers put out more raw cleaning power and go anywhere without a cord, the better call for serious or large-scale jobs. Electric models run quieter, lighter, and nearly maintenance-free, which covers most routine homeowner cleaning.",
    shopA: { label: "Shop Pressure Washers", href: "/outdoor-power/pressure-washers" },
    shopB: { label: "Shop Pressure Washers", href: "/outdoor-power/pressure-washers" },
    faqs: [
      {
        q: "Is a gas pressure washer worth it over electric for home use?",
        a: "For occasional car washing or patio cleaning, electric is usually plenty. A gas washer earns its higher price and upkeep when you're regularly cleaning large driveways, siding, or need to strip old paint or heavy grime.",
      },
      {
        q: "What PSI do I need to clean a driveway?",
        a: "Most concrete driveways clean up well at 2,500-3,000 PSI, within reach of a mid-range gas washer. Electric washers under 2,000 PSI need more passes and time for the same result.",
      },
      {
        q: "Can an electric pressure washer be used away from an outlet?",
        a: "Only with a long, properly rated extension cord or a portable power station. Unlike gas models, electric washers need a continuous power source, which limits their range around larger properties.",
      },
    ],
  },
  {
    slug: "single-stage-vs-two-stage-snow-blower",
    title: "Single-Stage vs Two-Stage Snow Blower",
    metaTitle: "Single-Stage vs Two-Stage Snow Blower: Which Fits Your Driveway | Ironwood Equipment LLC",
    metaDescription:
      "Compare single-stage and two-stage snow blowers on snowfall capacity, surface type, and price to pick the right machine for your winter.",
    optionA: "Single-Stage Snow Blower",
    optionB: "Two-Stage Snow Blower",
    intro:
      "A single-stage snow blower uses one auger to scoop and throw snow in a single motion. A two-stage machine uses an auger to gather snow and a separate impeller to throw it farther and faster. Snowfall depth, driveway surface, and how much snow you typically clear should drive the decision.",
    rows: [
      { attribute: "Price", a: "$300-$700, based on clearing width", b: "$700-$2,000+, based on width and engine size" },
      { attribute: "Snow depth", a: "Best up to 8-10 inches of light, powdery snow", b: "Handles 12+ inches, including wet or heavy snow" },
      { attribute: "Surface type", a: "Best on paved driveways and walkways; auger touches ground", b: "Works on gravel and uneven surfaces via adjustable skid shoes" },
      { attribute: "Throw distance", a: "Shorter throw, 15-20 feet", b: "Longer throw, 30-40+ feet" },
      { attribute: "Weight", a: "Lighter, easier to maneuver and store", b: "Heavier, often self-propelled" },
      { attribute: "Maintenance", a: "Simpler engine, fewer moving parts", b: "More components: auger gearbox, impeller, drive system" },
      { attribute: "Best for", a: "Small driveways, sidewalks, light annual snowfall", b: "Long driveways, heavy snowfall regions, gravel surfaces" },
    ],
    chooseA: "Go single-stage if you have a small paved driveway or walkway and typically deal with light, powdery snowfall under 10 inches.",
    chooseB: "Go two-stage if you clear a long driveway, live where snow piles up, or need to handle wet, heavy snow and gravel or uneven surfaces.",
    verdict:
      "Single-stage blowers are lighter, cheaper, and plenty capable for small paved areas with modest snowfall. Two-stage blowers cost more but handle deeper, heavier snow and rougher surfaces without straining the machine, the better investment if you clear serious snow every winter.",
    shopA: { label: "Shop Snow Blowers", href: "/outdoor-power/snow-blowers" },
    shopB: { label: "Shop Snow Blowers", href: "/outdoor-power/snow-blowers" },
    faqs: [
      {
        q: "Can a single-stage snow blower handle a gravel driveway?",
        a: "Not well. The auger makes direct contact with the ground, which can pick up and throw gravel, so a two-stage model with adjustable skid shoes is the safer choice for gravel or unpaved surfaces.",
      },
      {
        q: "How much snow can a two-stage blower clear in one pass?",
        a: "Most handle 12 inches or more per pass, including heavier wet snow, thanks to the separate impeller that throws snow farther than a single-stage auger alone can manage.",
      },
      {
        q: "Do I need a two-stage blower if I only get light snow?",
        a: "Probably not. If your area typically sees under 10 inches per storm and you're clearing a paved driveway, a single-stage blower is lighter, cheaper, and easier to store without giving up much clearing ability.",
      },
    ],
  },
  {
    slug: "hot-tub-vs-swim-spa",
    title: "Hot Tub vs Swim Spa",
    metaTitle: "Hot Tub vs Swim Spa: Which Fits Your Backyard | Ironwood Equipment LLC",
    metaDescription:
      "Compare hot tubs and swim spas on size, cost, use case, and install requirements to pick the water feature that fits your space and your goals.",
    optionA: "Hot Tub",
    optionB: "Swim Spa",
    intro:
      "A hot tub is built for relaxing and soaking in heated water with jets. A swim spa is a longer vessel that adds a current for swimming or aquatic exercise alongside a warm-water zone. Decide based on the goal, unwinding or getting a workout, and let that pick the unit.",
    rows: [
      { attribute: "Price", a: "$4,000-$15,000, based on size and jet count", b: "$15,000-$35,000+, based on length and features" },
      { attribute: "Footprint", a: "Compact, typically 6-8 feet across", b: "Long, typically 12-19 feet, needs more yard space" },
      { attribute: "Primary use", a: "Relaxation, hydrotherapy, soaking", b: "Swimming against a current, exercise, plus a soak zone" },
      { attribute: "Water temperature", a: "Usually kept hot, 100-104°F", b: "Often split into a cooler swim zone and a hot soak zone" },
      { attribute: "Operating cost", a: "Lower energy use, smaller water volume", b: "Higher energy use, more water to heat and filter" },
      { attribute: "Installation", a: "Simpler pad and electrical requirements", b: "Needs a reinforced pad and higher-capacity electrical" },
      { attribute: "Best for", a: "Small yards, relaxation-focused households", b: "Swimmers, fitness-focused households, larger yards" },
    ],
    chooseA: "Go hot tub if relaxation and hydrotherapy are the goal, your yard space is limited, or you want a lower upfront and running cost.",
    chooseB: "Go swim spa if you want year-round swimming or exercise alongside relaxation, and you've got the yard space and budget for a bigger install.",
    verdict:
      "Hot tubs are the simpler, cheaper option for pure relaxation in a smaller footprint. Swim spas justify the higher price and space needs by combining a workout pool with a soak zone in one unit. If lap swimming matters to you, that added versatility is worth the extra cost; if not, a hot tub covers the relaxation job for less.",
    shopA: { label: "Shop Hot Tubs", href: "/outdoor-living/hot-tubs" },
    shopB: { label: "Shop Hot Tubs", href: "/outdoor-living/hot-tubs" },
    faqs: [
      {
        q: "Can you swim laps in a swim spa?",
        a: "Yes. Swim spas use a continuous current or jet propulsion system so you can swim in place, making them workable for lap-style exercise even though the vessel itself may only run 12-19 feet.",
      },
      {
        q: "Do swim spas cost more to run than hot tubs?",
        a: "Yes. Swim spas hold significantly more water and often maintain both a cooler swim zone and a heated soak zone, meaning more energy spent on heating and filtration than a standard hot tub.",
      },
      {
        q: "Does a swim spa need a special foundation?",
        a: "Yes. Because of the added water weight and length, swim spas typically need a reinforced concrete pad, while many hot tubs can sit on a solid deck or a simple gravel-and-paver base.",
      },
    ],
  },
];
