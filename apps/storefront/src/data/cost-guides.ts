import type { CostGuide } from "./content-types";

export const COST_GUIDES: CostGuide[] = [
  {
    slug: "how-much-does-a-shipping-container-cost",
    title: "How Much Does a Shipping Container Cost?",
    metaTitle: "Shipping Container Cost: What You'll Actually Pay | Ironwood Equipment LLC",
    metaDescription:
      "Shipping containers run $2,600 to $5,500 depending on size and condition, with most buyers landing near $3,200. See pricing by 10ft, 20ft, and 40ft size.",
    category: "Shipping Containers",
    priceSummary:
      "Shipping containers run $2,600 to $5,500, with most buyers paying around $3,200 for a standard used 20ft unit.",
    intro:
      "Container pricing tracks length and condition far more than brand, since containers worldwide are built to the same ISO specs. A small used 10ft box sits at one end, a new 40ft high cube at the other, with the 20ft container as the default middle-ground buy.",
    tiers: [
      {
        label: "10ft container (used)",
        range: "$2,600–$3,400",
        note: "Smallest footprint on the lot, good for tight spaces and light storage, usually shows some cosmetic wear.",
      },
      {
        label: "20ft container (used, cargo-worthy)",
        range: "$3,000–$4,200",
        note: "The volume seller; fits most driveways and job sites without a fuss.",
      },
      {
        label: "20ft container (new/one-trip)",
        range: "$4,000–$4,900",
        note: "Made one ocean crossing before resale, so rust and dents are minimal.",
      },
      {
        label: "40ft container (used to new)",
        range: "$4,200–$5,500",
        note: "Roughly double the interior space of a 20ft box for conversions or bulk storage.",
      },
    ],
    factors: [
      {
        factor: "Size",
        detail: "Price steps up from 10ft to 20ft to 40ft, though not in strict proportion to length.",
      },
      {
        factor: "Condition grade",
        detail: "Used/cargo-worthy units cost less than one-trip or new containers, which show little to no rust or denting.",
      },
      {
        factor: "High cube vs standard height",
        detail: "High cube containers (9'6\" tall) run a bit more than standard 8'6\" units of the same length.",
      },
      {
        factor: "Delivery/freight",
        detail: "Quoted separately at checkout based on distance from the depot and site access, not folded into the prices above.",
      },
      {
        factor: "Modifications",
        detail: "Cut-in doors, windows, shelving, or paint push the price above these base ranges.",
      },
    ],
    bottomLine:
      "For straightforward storage, a used 20ft container in the $3,000-$4,200 range covers most jobs. Step up to new or 40ft only if minimal wear or maximum capacity actually matters to you, and get a delivery quote for your address before you commit.",
    shop: { label: "Shop Shipping Containers", href: "/storage-structures/shipping-containers" },
    faqs: [
      {
        q: "Is a used container cheaper than new?",
        a: "Yes. Used units typically run $2,600-$4,200 versus $4,000-$5,500 for new or one-trip containers, though used ones may carry surface rust or dents that don't affect structural use.",
      },
      {
        q: "Does container pricing include delivery?",
        a: "No. The prices above cover the container only; delivery and freight are quoted separately at checkout based on distance and site access.",
      },
      {
        q: "Why doesn't a 40ft container cost double a 20ft?",
        a: "Steel and manufacturing cost don't scale straight-line with length, so a 40ft unit usually runs 30-70% more than a 20ft unit, not a full 100% more.",
      },
    ],
  },
  {
    slug: "dump-trailer-cost",
    title: "How Much Does a Dump Trailer Cost?",
    metaTitle: "Dump Trailer Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Dump trailers run $4,995 to $18,995, with a median near $10,995. See pricing broken down by size, axle count, steel gauge, and hydraulic lift type below.",
    category: "Dump Trailers",
    priceSummary:
      "Dump trailers run $4,995 to $18,995, with most mid-size hydraulic models landing near $10,995.",
    intro:
      "Dump trailer pricing is driven mainly by capacity, axle configuration, and the steel gauge in the bed and sides. Small single-axle utility dumps sit at the bottom of the range; heavy-duty tandem or gooseneck-style dumps built for construction debris and heavy aggregate top it out.",
    tiers: [
      {
        label: "Compact single-axle dump",
        range: "$4,995–$7,500",
        note: "Light-duty capacity for landscaping debris, mulch, and small loads behind a half-ton truck.",
      },
      {
        label: "Standard tandem-axle dump",
        range: "$7,500–$12,995",
        note: "The default configuration for contractors hauling gravel, dirt, and construction debris.",
      },
      {
        label: "Heavy-duty tandem dump",
        range: "$12,995–$16,995",
        note: "Thicker steel and higher weight ratings for daily commercial use and heavier aggregate.",
      },
      {
        label: "High-capacity/deluxe dump",
        range: "$16,995–$18,995",
        note: "Largest bed volume, tallest sides, premium hydraulic and tarp options.",
      },
    ],
    factors: [
      {
        factor: "Axle configuration",
        detail: "Single-axle trailers cost less but haul less; tandem axles raise both capacity and price.",
      },
      {
        factor: "Steel gauge and bed size",
        detail: "Thicker floor and side steel adds durability and price, especially on trailers rated for rock or debris.",
      },
      {
        factor: "Hydraulic lift system",
        detail: "Scissor-lift hydraulics that raise the bed higher for a full dump cost more than basic telescopic cylinders.",
      },
      {
        factor: "Weight rating (GVWR)",
        detail: "Higher-rated trailers use heavier axles and frames, pushing price toward the top of the range.",
      },
      {
        factor: "Delivery",
        detail: "Quoted separately at checkout, not folded into the trailer price.",
      },
    ],
    bottomLine:
      "A standard tandem-axle dump trailer in the $7,500-$12,995 range covers most contractor and homeowner hauling needs. Only go heavy-duty or high-capacity if you're regularly moving dense material, gravel, rock, dirt, in commercial volume.",
    shop: { label: "Shop Dump Trailers", href: "/trailers-towables/dump-trailers" },
    faqs: [
      {
        q: "What's the price gap between single and tandem-axle dump trailers?",
        a: "Single-axle models start around $4,995; tandem-axle models start around $7,500, reflecting the added capacity and the cost of a second axle.",
      },
      {
        q: "Why do some dump trailers run close to $19,000?",
        a: "The top-priced units combine heavy-duty steel gauge, high GVWR ratings, larger bed volume, and premium hydraulic lift systems built for daily commercial hauling.",
      },
      {
        q: "Does the price include a hydraulic lift?",
        a: "Yes. Hydraulic lift is standard across the dump trailer lineup; the lift type (telescopic vs scissor) and its speed vary by model and price tier.",
      },
    ],
  },
  {
    slug: "gooseneck-trailer-cost",
    title: "How Much Does a Gooseneck Trailer Cost?",
    metaTitle: "Gooseneck Trailer Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Gooseneck trailers run $9,995 to $18,995, with a median near $13,995. See pricing broken down by deck length, axle count, and weight capacity below.",
    category: "Gooseneck Trailers",
    priceSummary:
      "Gooseneck trailers run $9,995 to $18,995, with most standard flatbed goosenecks priced near $13,995.",
    intro:
      "Gooseneck trailers cost more than bumper-pull trailers of similar length because of heavier frames and higher weight capacities, which is why the category starts near $10,000. Price climbs from there with deck length, axle count, and weight rating.",
    tiers: [
      {
        label: "Entry flatbed gooseneck",
        range: "$9,995–$12,000",
        note: "Shorter deck lengths and tandem-axle configurations for equipment and vehicle hauling.",
      },
      {
        label: "Standard flatbed gooseneck",
        range: "$12,000–$14,995",
        note: "The most common deck length and capacity for hauling skid steers, tractors, and vehicles.",
      },
      {
        label: "Heavy-duty gooseneck",
        range: "$14,995–$16,995",
        note: "Higher GVWR and reinforced frame for larger equipment or multiple vehicles.",
      },
      {
        label: "Extended-deck/tri-axle gooseneck",
        range: "$16,995–$18,995",
        note: "Longest decks and highest capacity, built for heavy commercial and construction equipment.",
      },
    ],
    factors: [
      {
        factor: "Deck length",
        detail: "Longer decks, needed for larger equipment or multiple vehicles, raise the price within the range.",
      },
      {
        factor: "Axle count and GVWR",
        detail: "Tandem-axle trailers cost less than tri-axle models rated for heavier gross weight.",
      },
      {
        factor: "Deck material",
        detail: "Steel decks are the standard base; treated wood decking shows up on mid-tier models.",
      },
      {
        factor: "Ramps and tie-down features",
        detail: "Fold-out ramps, dovetails, and extra D-ring tie-downs add modestly to the total.",
      },
      {
        factor: "Delivery",
        detail: "Quoted separately at checkout, based on distance from the depot.",
      },
    ],
    bottomLine:
      "Most equipment haulers land in the $12,000-$14,995 standard flatbed tier. Only move up to heavy-duty or tri-axle pricing if you're regularly hauling equipment near or above a tandem trailer's weight limit.",
    shop: { label: "Shop Gooseneck Trailers", href: "/trailers-towables/gooseneck-trailers" },
    faqs: [
      {
        q: "Why are gooseneck trailers pricier than bumper-pull?",
        a: "Gooseneck trailers use heavier frames and hitch directly over the truck bed axle, which improves weight distribution and towing stability but adds material and engineering cost, starting near $9,995 versus lower starting prices for bumper-pull models.",
      },
      {
        q: "What's included in the gooseneck trailer price?",
        a: "The listed price covers the trailer itself: frame, deck, and axles. Delivery to your location is quoted separately at checkout.",
      },
      {
        q: "Do I need a tri-axle gooseneck for a skid steer?",
        a: "Not usually. Most skid steers and compact tractors fit comfortably within a standard tandem-axle gooseneck's capacity in the $12,000-$14,995 range, with tri-axle models reserved for heavier equipment.",
      },
    ],
  },
  {
    slug: "utility-trailer-cost",
    title: "How Much Does a Utility Trailer Cost?",
    metaTitle: "Utility Trailer Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Utility trailers run $1,399 to $6,495, with a median near $3,795. See pricing broken down by deck size, side height, and axle configuration below.",
    category: "Utility Trailers",
    priceSummary:
      "Utility trailers run $1,399 to $6,495, with most mid-size single-axle models priced near $3,795.",
    intro:
      "Utility trailers are the most affordable trailer category since they're built with lighter frames and open decks instead of enclosed bodies. Price tracks deck size, side rail height, and whether you're looking at a single or tandem axle.",
    tiers: [
      {
        label: "Compact single-axle utility",
        range: "$1,399–$2,200",
        note: "Small deck for light hauling, lawn equipment, and ATVs behind smaller vehicles.",
      },
      {
        label: "Standard single-axle utility",
        range: "$2,200–$3,795",
        note: "The most common size and price point for general hauling and yard work.",
      },
      {
        label: "Tandem-axle utility",
        range: "$3,795–$5,200",
        note: "More capacity and steadier towing for heavier loads like mowers or small equipment.",
      },
      {
        label: "Heavy-duty/high-side utility",
        range: "$5,200–$6,495",
        note: "Tallest side rails and highest GVWR in the category, for bulk material or larger equipment.",
      },
    ],
    factors: [
      {
        factor: "Deck size",
        detail: "Longer, wider deck footprints cost more from the added steel and towing capacity required.",
      },
      {
        factor: "Axle count",
        detail: "Single-axle trailers are the most affordable; tandem axles add stability and capacity at a higher price.",
      },
      {
        factor: "Side height and mesh vs solid",
        detail: "Higher solid side rails, useful for loose material, cost more than open mesh or low-rail designs.",
      },
      {
        factor: "Ramp gate vs tailgate",
        detail: "A fold-down ramp gate for loading equipment adds to the price versus a basic tailgate.",
      },
      {
        factor: "Delivery",
        detail: "Quoted separately at checkout, not folded into the trailer price.",
      },
    ],
    bottomLine:
      "Most homeowners and landscapers do fine with a standard single-axle utility trailer in the $2,200-$3,795 range. Step up to tandem-axle or high-side models only if you're regularly hauling near the single-axle weight limit.",
    shop: { label: "Shop Utility Trailers", href: "/trailers-towables/utility-trailers" },
    faqs: [
      {
        q: "What's the cheapest utility trailer?",
        a: "Compact single-axle models start around $1,399, suited for light loads like lawn equipment and small ATVs.",
      },
      {
        q: "Is a tandem-axle utility trailer worth the extra cost?",
        a: "Yes, if you regularly haul near or above a single-axle trailer's weight limit. Tandem axles, priced from about $3,795, improve towing stability and capacity.",
      },
      {
        q: "Does the price include a ramp gate?",
        a: "It varies by model. Ramp gates show up more often on mid-to-upper tier trailers, while entry-level models may use a simpler tailgate. Check each listing's features.",
      },
    ],
  },
  {
    slug: "enclosed-cargo-trailer-cost",
    title: "How Much Does an Enclosed Cargo Trailer Cost?",
    metaTitle: "Enclosed Cargo Trailer Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Enclosed cargo trailers run $2,995 to $12,995, with a median near $7,995. See pricing broken down by box length, interior height, and axle count below.",
    category: "Enclosed Cargo Trailers",
    priceSummary:
      "Enclosed cargo trailers run $2,995 to $12,995, with most standard 6x12 to 7x14 models priced near $7,995.",
    intro:
      "Enclosed cargo trailers cost more than open utility trailers because of the fully welded steel frame, walls, and roof that protect cargo and allow secure lock-up storage. Price increases mainly with box length, interior height, and axle count.",
    tiers: [
      {
        label: "Compact enclosed cargo (4x6 to 5x8)",
        range: "$2,995–$4,500",
        note: "Small lockable box for tools, motorcycles, or light equipment.",
      },
      {
        label: "Standard enclosed cargo (6x12)",
        range: "$4,500–$7,995",
        note: "The most popular size for contractors and small-business cargo hauling.",
      },
      {
        label: "Large enclosed cargo (7x14 to 7x16)",
        range: "$7,995–$10,500",
        note: "Taller interior and tandem axles for larger equipment or multiple items.",
      },
      {
        label: "Extended/high-capacity enclosed cargo",
        range: "$10,500–$12,995",
        note: "Longest box lengths and highest GVWR for commercial and full-load hauling.",
      },
    ],
    factors: [
      {
        factor: "Box length and height",
        detail: "Longer, taller boxes need more material and raise the price throughout the range.",
      },
      {
        factor: "Axle count",
        detail: "Single-axle trailers sit at the lower end; tandem axles add capacity and cost for larger boxes.",
      },
      {
        factor: "Ramp door vs barn doors",
        detail: "A rear ramp door for driving equipment in and out costs more than simple barn-style swing doors.",
      },
      {
        factor: "Interior features",
        detail: "Shelving, e-track tie-downs, and extra roof vents add to the base trailer price.",
      },
      {
        factor: "Delivery",
        detail: "Quoted separately at checkout based on distance and site access, not included above.",
      },
    ],
    bottomLine:
      "A standard 6x12 enclosed cargo trailer around $4,500-$7,995 covers most contractor and small-business needs. Go larger only if you need to haul equipment that requires a ramp door or extra interior height.",
    shop: { label: "Shop Enclosed Cargo Trailers", href: "/trailers-towables/enclosed-cargo-trailers" },
    faqs: [
      {
        q: "Why do enclosed cargo trailers cost more than open utility trailers?",
        a: "Enclosed trailers add a fully framed box with walls, a roof, and lockable doors, protecting cargo from weather and theft, but that adds material and labor cost over an open utility trailer deck.",
      },
      {
        q: "What size enclosed trailer is most popular?",
        a: "6x12 trailers, priced roughly $4,500-$7,995, are the most common size for contractors and small businesses hauling tools and equipment.",
      },
      {
        q: "Does a ramp door cost extra?",
        a: "Ramp doors, useful for driving equipment straight in and out, typically show up on mid-to-large trailers and factor into the higher end of the $2,995-$12,995 range compared to simpler barn-door models.",
      },
    ],
  },
  {
    slug: "horse-trailer-cost",
    title: "How Much Does a Horse Trailer Cost?",
    metaTitle: "Horse Trailer Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Horse and livestock trailers run $6,995 to $16,995, with a median near $9,995. See pricing broken down by stall count, trailer type, and hitch style.",
    category: "Horse & Livestock Trailers",
    priceSummary:
      "Horse and livestock trailers run $6,995 to $16,995, with most 2-horse bumper-pull models priced near $9,995.",
    intro:
      "Horse and livestock trailer pricing depends mainly on how many animals it's built to haul and whether it's bumper-pull or gooseneck. Stock trailers for cattle or general livestock tend to price close to comparable-size horse trailers.",
    tiers: [
      {
        label: "2-horse bumper-pull",
        range: "$6,995–$9,995",
        note: "The default configuration for owners hauling one or two horses to local events.",
      },
      {
        label: "Stock/livestock trailer",
        range: "$8,995–$11,995",
        note: "Open slat sides for cattle, hogs, or general livestock rather than individual horse stalls.",
      },
      {
        label: "3-horse slant-load",
        range: "$10,995–$13,995",
        note: "An extra stall and slant loading for easier hauling of multiple horses.",
      },
      {
        label: "Gooseneck horse trailer",
        range: "$13,995–$16,995",
        note: "Gooseneck hitch for better stability, often with tack or living quarter space.",
      },
    ],
    factors: [
      {
        factor: "Stall/animal capacity",
        detail: "Trailers built for 2 head cost less than 3-plus head models with additional length and stalls.",
      },
      {
        factor: "Bumper-pull vs gooseneck",
        detail: "Gooseneck trailers tow more stably and cost more than comparable bumper-pull models.",
      },
      {
        factor: "Interior finish",
        detail: "Padded walls, rubber mats, and finished dividers add to the base cost over simple slat-side stock trailers.",
      },
      {
        factor: "Tack room or living quarters",
        detail: "Added tack storage or a small living quarters area pushes price toward the top of the range.",
      },
      {
        factor: "Delivery",
        detail: "Quoted separately at checkout to your farm or property.",
      },
    ],
    bottomLine:
      "Most owners hauling one or two horses do well with a bumper-pull model in the $6,995-$9,995 range. Move up to slant-load or gooseneck only if you regularly haul three or more animals or want extra tack storage.",
    shop: { label: "Shop Horse & Livestock Trailers", href: "/trailers-towables/horse-livestock-trailers" },
    faqs: [
      {
        q: "How much does a basic 2-horse trailer cost?",
        a: "A 2-horse bumper-pull typically runs $6,995 to $9,995, the entry point for the horse and livestock trailer category.",
      },
      {
        q: "Is a gooseneck horse trailer worth the extra cost?",
        a: "Gooseneck models, priced $13,995-$16,995, tow more stably and often include tack or living quarters space, worth it for frequent long-distance hauling or larger loads.",
      },
      {
        q: "Are stock trailers cheaper than horse trailers?",
        a: "They're similarly priced for comparable size, typically $8,995-$11,995, since the main difference is open slat sides versus individual finished stalls rather than build cost.",
      },
    ],
  },
  {
    slug: "zero-turn-mower-cost",
    title: "How Much Does a Zero-Turn Mower Cost?",
    metaTitle: "Zero-Turn Mower Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Zero-turn mowers run $3,699 to $8,999, with a median near $5,999. See pricing broken down by deck size, engine, and residential vs commercial duty.",
    category: "Zero-Turn Mowers",
    priceSummary:
      "Zero-turn mowers run $3,699 to $8,999, with most mid-size residential models priced near $5,999.",
    intro:
      "Zero-turn mower pricing tracks deck width, engine horsepower, and whether the frame is built for residential or commercial-duty use. A smaller deck for a modest yard sits well below a wide-deck commercial unit built for daily mowing routes.",
    tiers: [
      {
        label: "Entry residential (30\"–42\" deck)",
        range: "$3,699–$4,800",
        note: "Compact deck for smaller residential yards under about an acre.",
      },
      {
        label: "Mid-size residential (42\"–52\" deck)",
        range: "$4,800–$5,999",
        note: "The most popular size for typical suburban and rural residential lawns.",
      },
      {
        label: "Upper residential/light commercial (52\"–60\" deck)",
        range: "$5,999–$7,500",
        note: "Larger deck and higher horsepower for bigger properties or light commercial use.",
      },
      {
        label: "Commercial-duty (60\"+ deck)",
        range: "$7,500–$8,999",
        note: "Heaviest-duty frame, largest deck, and highest horsepower for daily commercial mowing.",
      },
    ],
    factors: [
      {
        factor: "Deck width",
        detail: "Wider decks cut more grass per pass and cost more, but need adequate storage and trailer space.",
      },
      {
        factor: "Engine horsepower and brand",
        detail: "Higher-horsepower engines from name-brand manufacturers add to the price over base engines.",
      },
      {
        factor: "Residential vs commercial frame",
        detail: "Commercial-duty frames and spindles built for daily, all-day use cost more than residential-duty components.",
      },
      {
        factor: "Suspension and seat",
        detail: "Premium suspension systems and high-back suspension seats add comfort at a higher price point.",
      },
      {
        factor: "Delivery",
        detail: "Local delivery or freight shipping is quoted separately at checkout.",
      },
    ],
    bottomLine:
      "For most residential lawns, a mid-size zero-turn in the $4,800-$5,999 range delivers the best balance of cut speed and price. Only pay for a commercial-duty frame if you're mowing multiple properties or large acreage on a regular schedule.",
    shop: { label: "Shop Zero-Turn Mowers", href: "/outdoor-power/zero-turn-mowers" },
    faqs: [
      {
        q: "What's a fair price for a zero-turn on a half-acre yard?",
        a: "An entry to mid-size residential zero-turn in the $3,699-$5,999 range with a 30\"-52\" deck is typically enough for a half-acre lawn.",
      },
      {
        q: "Why do commercial zero-turn mowers cost so much more?",
        a: "Commercial models, priced up to $8,999, use heavier-duty frames, spindles, and engines rated for daily all-day mowing rather than occasional residential use.",
      },
      {
        q: "Does deck size alone set the price?",
        a: "No, deck size is a major factor, but engine horsepower, brand, and whether the frame is residential or commercial-duty also move the price within the $3,699-$8,999 range.",
      },
    ],
  },
  {
    slug: "whole-house-generator-cost",
    title: "How Much Does a Whole-House Generator Cost?",
    metaTitle: "Whole-House Generator Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Fuel generators run $999 to $6,499, with a median near $1,399. Standby installation typically adds several thousand dollars on top of the unit price.",
    category: "Generators",
    priceSummary:
      "Fuel generators run $999 to $6,499, with portable and mid-size backup units near $1,399, while larger standby-capable units reach the top of the range before installation costs.",
    intro:
      "Generator pricing depends mainly on running wattage and fuel type, portable gas units at the low end, larger standby-capable units at the high end. Whole-house standby installations also require professional electrical work priced separately from the unit itself.",
    tiers: [
      {
        label: "Portable generator (small wattage)",
        range: "$999–$1,399",
        note: "Covers essentials like a fridge, lights, and a sump pump during an outage.",
      },
      {
        label: "Mid-size portable generator",
        range: "$1,399–$2,800",
        note: "The most common backup unit, powering multiple circuits or a small workshop.",
      },
      {
        label: "Large portable/dual-fuel generator",
        range: "$2,800–$4,500",
        note: "Higher running wattage for larger homes or job sites needing more simultaneous power.",
      },
      {
        label: "Standby-capable/highest-output unit",
        range: "$4,500–$6,499",
        note: "Highest wattage in the lineup, suited to near-whole-house backup before installation costs.",
      },
    ],
    factors: [
      {
        factor: "Running wattage",
        detail: "Higher continuous wattage output raises price since it requires a larger engine and alternator.",
      },
      {
        factor: "Fuel type",
        detail: "Dual-fuel (gas/propane) units typically cost more than single-fuel gas models of similar output.",
      },
      {
        factor: "Portable vs standby-ready",
        detail: "Units designed for permanent standby installation with automatic transfer switch compatibility cost more.",
      },
      {
        factor: "Noise reduction and inverter technology",
        detail: "Quieter inverter generators with cleaner power output for electronics add to the price.",
      },
      {
        factor: "Professional installation (additional)",
        detail: "For whole-house standby setups, professional electrical work, transfer switch, and permitting typically add several thousand dollars on top of the unit price and aren't included in the ranges above.",
      },
    ],
    bottomLine:
      "A mid-size portable generator in the $1,399-$2,800 range covers most home backup needs for essential circuits. For true whole-house standby coverage, budget for a higher-output unit near $4,500-$6,499 plus several thousand dollars in separate professional installation costs.",
    shop: { label: "Shop Generators", href: "/outdoor-power/generators" },
    faqs: [
      {
        q: "Does the generator price include installation?",
        a: "No. The $999-$6,499 range covers the generator unit only; whole-house standby installation with a transfer switch and electrical work is done by a licensed professional and typically adds several thousand dollars on top.",
      },
      {
        q: "What size generator do I need for my whole house?",
        a: "It depends on your home's total electrical load, but the highest-output standby-capable units in the $4,500-$6,499 range are built for near-whole-house coverage. A licensed electrician can confirm the exact wattage you need.",
      },
      {
        q: "Is a portable generator cheaper than a standby generator?",
        a: "Yes. Portable generators start around $999 and cover essential circuits, while standby-capable units near $4,500-$6,499 plus installation costs are needed for whole-house coverage.",
      },
    ],
  },
  {
    slug: "portable-power-station-cost",
    title: "How Much Does a Portable Power Station Cost?",
    metaTitle: "Portable Power Station Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Portable power stations run $230 to $1,847, with a median near $923. See pricing broken down by battery capacity, output wattage, and features below.",
    category: "Power Stations",
    priceSummary:
      "Portable power stations run $230 to $1,847, with most mid-capacity units priced near $923.",
    intro:
      "Power station pricing tracks battery capacity (watt-hours) and maximum output wattage, since bigger batteries and inverters cost more to build. Small units are meant for charging phones and small electronics, while larger units can run appliances or serve as home backup.",
    tiers: [
      {
        label: "Small capacity (under 300Wh)",
        range: "$230–$400",
        note: "Charges phones, laptops, and small electronics; good for camping or emergency kits.",
      },
      {
        label: "Mid capacity (300–700Wh)",
        range: "$400–$923",
        note: "The most popular size, running small appliances or CPAP machines for a night or two.",
      },
      {
        label: "Large capacity (700Wh–1.5kWh)",
        range: "$923–$1,400",
        note: "Enough capacity to run a mini-fridge or power tools for extended periods.",
      },
      {
        label: "Extra-large capacity (1.5kWh+)",
        range: "$1,400–$1,847",
        note: "Highest capacity in the lineup, suited for home backup of multiple essential devices.",
      },
    ],
    factors: [
      {
        factor: "Battery capacity (watt-hours)",
        detail: "Larger watt-hour ratings mean longer runtime and a higher price from more battery cells.",
      },
      {
        factor: "Maximum output wattage",
        detail: "Higher continuous and surge wattage ratings, needed to run larger appliances, raise the price.",
      },
      {
        factor: "Battery chemistry",
        detail: "LiFePO4 (lithium iron phosphate) batteries typically cost more than standard lithium-ion but last through more charge cycles.",
      },
      {
        factor: "Recharge options",
        detail: "Units that support fast AC charging or solar panel input tend to sit at the higher end of the price range.",
      },
      {
        factor: "Number of outlets/ports",
        detail: "More AC outlets, USB-C, and 12V ports add to the unit's cost and price.",
      },
    ],
    bottomLine:
      "For most emergency kits and camping use, a mid-capacity unit in the $400-$923 range covers phones, lights, and small devices for a couple of days. Go larger only if you need to run a fridge, CPAP machine, or multiple devices through extended outages.",
    shop: { label: "Shop Power Stations", href: "/outdoor-power/power-stations" },
    faqs: [
      {
        q: "How much does a power station big enough to run a fridge cost?",
        a: "Running a mini-fridge for extended periods typically requires a large-capacity unit in the $923-$1,400 range or higher, depending on the fridge's wattage draw.",
      },
      {
        q: "Are power stations cheaper than whole-house generators?",
        a: "Yes, for smaller needs. Power stations start around $230, well below generator pricing, but they store a fixed amount of energy rather than running continuously on fuel.",
      },
      {
        q: "Does battery chemistry affect price?",
        a: "Yes. LiFePO4 batteries generally cost more than standard lithium-ion cells at a given capacity but offer a longer cycle life, which is reflected in the $230-$1,847 range.",
      },
    ],
  },
  {
    slug: "sauna-cost",
    title: "How Much Does a Sauna Cost?",
    metaTitle: "Sauna Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Saunas and cold plunge tubs run $1,599 to $5,999, with a median near $2,399. See pricing broken down by size, capacity, and heater type below.",
    category: "Saunas & Cold Plunge",
    priceSummary:
      "Saunas run $1,599 to $5,999, with most 1-2 person home saunas priced near $2,399.",
    intro:
      "Sauna pricing depends mainly on size (how many people it fits), heater type, and build material. Compact infrared saunas for one or two people sit at the lower end, while larger traditional or combination sauna/cold plunge setups reach the top of the range.",
    tiers: [
      {
        label: "1-person infrared sauna",
        range: "$1,599–$2,000",
        note: "Smallest footprint, fits in a bedroom or small room for personal use.",
      },
      {
        label: "2-person sauna",
        range: "$2,000–$2,399",
        note: "The most popular size for home use, fitting two people comfortably.",
      },
      {
        label: "3-4 person sauna",
        range: "$2,399–$3,800",
        note: "Larger cabin size for families or those who want to share sessions.",
      },
      {
        label: "Premium/combo sauna with cold plunge",
        range: "$3,800–$5,999",
        note: "Largest units, often paired with a cold plunge tub for contrast therapy.",
      },
    ],
    factors: [
      {
        factor: "Capacity/size",
        detail: "More seating capacity means a larger cabin and more heating elements or wood, raising the price.",
      },
      {
        factor: "Heater type",
        detail: "Infrared panel heaters versus traditional electric or wood-burning stoves affect both price and heat-up time.",
      },
      {
        factor: "Build material",
        detail: "Cedar and hemlock wood cabins typically cost more than basic wood or composite builds.",
      },
      {
        factor: "Indoor vs outdoor-rated",
        detail: "Outdoor-rated saunas with weatherproofing cost more than indoor-only models.",
      },
      {
        factor: "Cold plunge add-on",
        detail: "Bundling a cold plunge tub with a sauna pushes the total toward the top of the price range.",
      },
    ],
    bottomLine:
      "A 2-person infrared sauna around $2,000-$2,399 is the sweet spot for most home buyers. Go bigger or add a cold plunge only if you plan to share sessions regularly or want contrast therapy built in from the start.",
    shop: { label: "Shop Saunas & Cold Plunge", href: "/outdoor-living/saunas-cold-plunge" },
    faqs: [
      {
        q: "What's the cheapest home sauna option?",
        a: "A 1-person infrared sauna starts around $1,599, the most affordable entry point into home sauna ownership.",
      },
      {
        q: "How much more does a sauna with a cold plunge cost?",
        a: "Combination sauna and cold plunge setups run $3,800-$5,999, reflecting the added cost of a separate cold water tub and its own chiller or ice system.",
      },
      {
        q: "Is a wood-fired sauna more expensive than infrared?",
        a: "It depends on the model. Heater type is one of several factors, along with size and build material, that spread sauna prices across the $1,599-$5,999 range.",
      },
    ],
  },
  {
    slug: "hot-tub-cost",
    title: "How Much Does a Hot Tub Cost?",
    metaTitle: "Hot Tub Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Hot tubs run $3,299 to $6,999, with a median near $5,499. See pricing broken down by seating capacity, jet count, and feature package below.",
    category: "Hot Tubs",
    priceSummary:
      "Hot tubs run $3,299 to $6,999, with most 5-6 person models priced near $5,499.",
    intro:
      "Hot tub pricing scales with seating capacity, jet count, and features like lighting and insulation quality. Smaller 2-3 person plug-and-play tubs sit at the entry end, while larger multi-seat tubs with more jets and premium features reach the top of the range.",
    tiers: [
      {
        label: "Compact 2-3 person hot tub",
        range: "$3,299–$4,200",
        note: "Smallest footprint, fits patios and small decks, good for couples.",
      },
      {
        label: "Mid-size 4-5 person hot tub",
        range: "$4,200–$5,499",
        note: "The most common size for family use with a moderate jet count.",
      },
      {
        label: "Standard 5-6 person hot tub",
        range: "$5,499–$6,200",
        note: "More seating and jets, popular for households that entertain regularly.",
      },
      {
        label: "Premium/high-jet-count hot tub",
        range: "$6,200–$6,999",
        note: "Highest jet count and premium features like upgraded lighting and insulation.",
      },
    ],
    factors: [
      {
        factor: "Seating capacity",
        detail: "More seats mean a larger shell and more water volume, raising both material and pump costs.",
      },
      {
        factor: "Jet count and pump power",
        detail: "More jets and higher-powered pumps for stronger hydrotherapy add to the price.",
      },
      {
        factor: "Insulation quality",
        detail: "Full-foam insulation improves energy efficiency and typically costs more than basic insulation.",
      },
      {
        factor: "Lighting and control features",
        detail: "LED lighting packages and digital touch controls add to the price over basic analog controls.",
      },
      {
        factor: "Delivery",
        detail: "Delivery and placement are quoted separately at checkout based on your site access.",
      },
    ],
    bottomLine:
      "A mid-size 4-5 person hot tub in the $4,200-$5,499 range fits most households and budgets. Only pay for premium jet counts or lighting packages if hydrotherapy features or entertaining a larger group are priorities.",
    shop: { label: "Shop Hot Tubs", href: "/outdoor-living/hot-tubs" },
    faqs: [
      {
        q: "What's the most affordable hot tub size?",
        a: "Compact 2-3 person hot tubs start around $3,299, the lowest entry point in the lineup and a good fit for smaller patios.",
      },
      {
        q: "Does more jets always mean a better hot tub?",
        a: "More jets generally mean stronger hydrotherapy but also push price toward the $6,200-$6,999 premium tier. A mid-size tub around $4,200-$5,499 is plenty for most everyday soaking.",
      },
      {
        q: "Is hot tub delivery included in the price?",
        a: "No. Delivery and placement at your site are quoted separately at checkout and depend on access and distance from the depot.",
      },
    ],
  },
  {
    slug: "metal-carport-cost",
    title: "How Much Does a Metal Carport Cost?",
    metaTitle: "Metal Carport Cost: Pricing Broken Down | Ironwood Equipment LLC",
    metaDescription:
      "Carports and metal garages run $2,199 to $7,499, with a median near $3,999. See pricing broken down by size, enclosure type, and roof style below.",
    category: "Carports & Metal Garages",
    priceSummary:
      "Metal carports and garages run $2,199 to $7,499, with most single-vehicle carports priced near $3,999.",
    intro:
      "Carport and metal garage pricing depends mainly on footprint size, whether the sides are open or fully enclosed, and roof style. A basic open single-vehicle carport sits at the low end, while a fully enclosed multi-vehicle metal garage reaches the top of the range.",
    tiers: [
      {
        label: "Open single-vehicle carport",
        range: "$2,199–$3,200",
        note: "Basic roof and support posts for covering one vehicle or piece of equipment.",
      },
      {
        label: "Standard single-vehicle carport",
        range: "$3,200–$3,999",
        note: "The most common configuration, often with partial side panels for wind protection.",
      },
      {
        label: "Double-vehicle carport",
        range: "$3,999–$5,500",
        note: "Wider footprint covering two vehicles side by side.",
      },
      {
        label: "Enclosed metal garage",
        range: "$5,500–$7,499",
        note: "Fully enclosed walls with garage door options, largest footprint in the category.",
      },
    ],
    factors: [
      {
        factor: "Footprint size",
        detail: "Wider and longer structures need more steel framing and roofing, raising the price.",
      },
      {
        factor: "Open vs enclosed sides",
        detail: "Fully enclosed structures with walls and doors cost significantly more than open carports.",
      },
      {
        factor: "Roof style",
        detail: "Regular (A-frame) roofs cost less than boxed-eave or vertical roof styles that shed snow and rain better.",
      },
      {
        factor: "Gauge of steel framing",
        detail: "Heavier gauge steel tubing for the frame adds durability and price, especially in high-wind or snow-load regions.",
      },
      {
        factor: "Site prep and anchoring",
        detail: "Concrete pad installation or additional anchoring for your soil type is typically quoted separately from the structure price.",
      },
    ],
    bottomLine:
      "A standard single-vehicle carport around $3,200-$3,999 covers most homeowners' needs for basic vehicle or equipment protection. Move up to a double carport or enclosed garage only if you need to cover multiple vehicles or want lockable storage.",
    shop: { label: "Shop Carports & Metal Garages", href: "/storage-structures/carports-garages" },
    faqs: [
      {
        q: "What's the price gap between an open carport and an enclosed metal garage?",
        a: "Open carports start around $2,199, while fully enclosed metal garages with walls and doors run $5,500-$7,499, reflecting the added steel paneling and door hardware.",
      },
      {
        q: "Does the carport price include site prep or a concrete pad?",
        a: "No. Site prep like a concrete pad or ground anchoring is typically quoted separately from the $2,199-$7,499 structure price based on your site conditions.",
      },
      {
        q: "How much more does a double carport cost than a single?",
        a: "Double-vehicle carports run $3,999-$5,500, roughly 25-70% more than a single-vehicle carport at $2,199-$3,999, since the wider footprint needs additional framing and roofing.",
      },
    ],
  },
];
