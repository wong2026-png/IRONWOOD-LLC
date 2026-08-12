/**
 * Ironwood US SEO buyer guides — self-contained (Ironwood has no AU blog layer).
 * Distinct content from the sister brand; honest articles that help buyers shop
 * horse/utility trailers and never claim inventory we don't carry.
 */
export interface BlogSection {
  heading: string;
  paragraphs: string[];
}
export interface BlogFaq {
  q: string;
  a: string;
}
export interface BlogPost {
  slug: string;
  title: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
}

export const US_BLOG: BlogPost[] = [
  {
    slug: "2-horse-trailer-types-what-to-look-for",
    title: "2-Horse Trailer Types & What to Look For: Straight-Load, Slant, Bumper-Pull and Living Quarters",
    keyword: "used 2 horse bumper pull trailer for sale",
    metaTitle: "2-Horse Trailer Types Explained: Bumper-Pull, Straight-Load, Slant & Living Quarters",
    metaDescription:
      "Understand 2-horse trailer types before you buy: bumper-pull vs gooseneck, straight-load vs slant, and living-quarters units, plus the frame and floor checks that matter most.",
    excerpt:
      "The configurations that define a 2-horse trailer — and the structural checks that decide whether a used one is a bargain or a liability.",
    intro:
      "'2-horse trailer' covers a wide range of builds, and the label alone won't tell you whether a unit is right for you or safe to buy. Before you shop a used 2-horse bumper-pull trailer for sale or an older straight-load, it pays to know the four things that actually change the price and the tow: hitch type, load orientation, whether it has living quarters, and — above everything — structural condition.",
    sections: [
      {
        heading: "Hitch: bumper-pull or gooseneck",
        paragraphs: [
          "A bumper-pull 2-horse hitches to a ball on the truck's rear and is the lightest, simplest, most common option — the natural pick for occasional hauling and half-ton or SUV tow vehicles. It's also the easiest to store and register, which is why the used-2-horse-bumper-pull market is by far the biggest.",
          "A gooseneck hitches over the rear axle in the bed, tows more steadily, and turns tighter — the better choice for frequent hauling or living-quarters builds, at the cost of needing a bed hitch and usually a bigger truck.",
        ],
      },
      {
        heading: "Load orientation: straight vs slant",
        paragraphs: [
          "Straight-load trailers face horses forward side-by-side. For two horses it's the traditional layout, tends to give larger animals more room, and loads simply. A 2-horse straight-load trailer for sale is often the roomier buy for big warmbloods or drafts.",
          "Slant-load angles the stalls, which packs more animals into a longer trailer but shortens each stall. In a dedicated two-horse unit the advantage is small, so orientation usually comes down to your horses' size and your loading preference.",
        ],
      },
      {
        heading: "Living quarters — and whether you need them",
        paragraphs: [
          "A used 2-horse trailer with living quarters adds a compact camp/kitchen area, almost always on a gooseneck. It's ideal for shows and multi-day trips, but it multiplies both the price and the inspection list — you're now checking plumbing, propane, 12V/shore power, and seals on top of the trailer itself.",
          "If you don't overnight with your horses, skip it. A plain 2-horse is cheaper, lighter, and has far fewer systems to fail.",
        ],
      },
      {
        heading: "Structure: the checks that actually matter",
        paragraphs: [
          "On any used or old 2-horse trailer, condition beats configuration. Pull the mats and inspect the floor — rotten wood or corroded aluminum is the number-one killer of older horse trailers and the most expensive to fix. Then go over the frame and welds for rust-through, the tires by their date code (rubber ages out before tread wears), bearings, brakes, breakaway, and every light.",
          "Confirm the title and VIN match the trailer and seller. A private sale has no warranty, so your inspection is the whole safety net — if you can't verify structure and paperwork, don't buy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a bumper-pull fine for two horses?",
        a: "Yes — for occasional hauling with a capable half-ton or SUV, a sound bumper-pull 2-horse is the simplest option to tow, store, and register. Step to a gooseneck only for frequent hauling or living quarters.",
      },
      {
        q: "What fails first on an old 2-horse trailer?",
        a: "The floor. Lift the mats and check for rotten wood or corroded aluminum — it's the most common and most dangerous fault, followed by frame rust and age-cracked tires.",
      },
    ],
  },
  {
    slug: "buying-used-horse-trailers-online-usa",
    title: "Buying Used Horse Trailers Online: Craigslist, eBay, By-Owner and Repo Listings",
    keyword: "2 horse trailer for sale usa ebay",
    metaTitle: "Used Horse Trailers Online: eBay, Craigslist, By-Owner & Bank-Owned — Buyer's Guide",
    metaDescription:
      "How to buy a used 2-horse trailer online in the USA — vetting eBay and craigslist listings, by-owner sales, and bank-owned/repo units — plus when delivered stock is the safer bet.",
    excerpt:
      "A field guide to online horse-trailer listings — eBay, craigslist, by-owner and repo — and how to avoid the traps each one hides.",
    intro:
      "Search '2 horse trailer for sale USA eBay' or the craigslist and by-owner boards and you'll find real deals sitting next to real problems. Online listings hide exactly what matters on a horse trailer — the floor, the title, the seller. Here's how to work each channel, what a bank-owned or repo unit really is, and where delivered stock removes the guesswork.",
    sections: [
      {
        heading: "eBay and online auctions",
        paragraphs: [
          "eBay Motors and similar auctions can surface good trailers, but you're usually committing to condition you can't touch. Check whether the seller is a dealer or private party, read the feedback, and keep the whole transaction inside the platform's payment and protection tools — the fastest way to get scammed is to move a deal off-platform to 'save fees.'",
          "Price in transport before you bid. A cheap unit far away can cost more to haul home than buying something nearer or delivered.",
        ],
      },
      {
        heading: "Craigslist and by-owner",
        paragraphs: [
          "Used-trailers-for-sale-by-owner ads are unverified by default. Demand the VIN and a title in the seller's name, and get real photos — floor with mats up, frame underside, tire date codes, coupler. Reverse-image-search them; stock photos are a scam signature.",
          "Inspect in daylight at the trailer's actual location, and never send a deposit to hold a trailer you haven't seen. Under-market price plus pressure to pay first equals walk away.",
        ],
      },
      {
        heading: "Bank-owned and repo trailers",
        paragraphs: [
          "'Bank-owned horse trailers for sale' generally means repossessed units moved through auctions or liquidators — sold as-is, no inspection, no warranty, sometimes with thin paperwork. The price can look great, but you inherit whatever was neglected, on a trailer that hauls live animals.",
          "Only consider one if you can inspect it in person and confirm a clean, transferable title. Otherwise the risk outweighs the discount.",
        ],
      },
      {
        heading: "When delivered stock wins",
        paragraphs: [
          "Buying from a seller with a clear title, stated condition, and freight to your address removes the online-listing risks: no cross-country drive to inspect a maybe, no wire-transfer scams, no mystery floor. Ironwood ships trailers with flat-rate US delivery and an itemized invoice you approve before paying.",
          "Shop privately if you enjoy the hunt and inspect ruthlessly — or let us quote a delivered trailer to your ZIP and skip the gamble.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I trust a 2-horse trailer listed on eBay?",
        a: "Sometimes — verify whether the seller is a dealer or private, read feedback, keep payment inside eBay's protection, and budget transport. Treat any off-platform payment request as a scam.",
      },
      {
        q: "Are bank-owned / repo horse trailers worth it?",
        a: "Only if you can inspect in person and confirm a clean title. They're sold as-is with no warranty, so an unknown-history repo is a real gamble on a trailer carrying animals.",
      },
    ],
  },
  {
    slug: "utility-trailers-for-sale-usa-sizing-axles",
    title: "Utility Trailers for Sale in the USA: Sizing, Axles and New vs Used",
    keyword: "used trailer for sale usa",
    metaTitle: "Utility Trailers for Sale USA: Size, Single vs Tandem Axle & New vs Used Guide",
    metaDescription:
      "Choosing a utility trailer in the USA: how to size the deck, single vs tandem axle, reading GVWR, and weighing used-by-owner against new-with-delivery.",
    excerpt:
      "Match a utility or small trailer to your real loads — deck size, axle count, and GVWR — and decide between a used-by-owner deal and delivered new stock.",
    intro:
      "The right utility trailer is the one sized to what you actually haul — not the biggest one on the lot. Whether you're after a used trailer for sale in the USA, a small trailer for a mower and a quad, or a tandem-axle hauler for real weight, three numbers decide the buy: deck size, axle count, and GVWR. Here's how to read them.",
    sections: [
      {
        heading: "Deck size: small vs full-size",
        paragraphs: [
          "A small utility trailer (around 4x8 to 5x8, single axle) covers mowers, a couple of ATVs, and dump runs — light to tow, simple to store, easy to back. If your loads are light and occasional, that's usually the smart, economical answer.",
          "Move to 6x12 or 7x16 for garden tractors, side-by-sides, or regular landscaping loads. More deck and higher ratings mean more cost and more tow vehicle — so size to the heaviest thing you'll realistically carry, plus margin.",
        ],
      },
      {
        heading: "Single vs tandem axle",
        paragraphs: [
          "Single-axle trailers are lighter, cheaper, and simpler — good to roughly 3,000 lb capacity. Tandem (two axles) carries more, tows more stably on the highway, and is safer in a blowout, but weighs and costs more. Light and local leans single; heavy, frequent, or highway leans tandem.",
          "Read the GVWR and subtract the trailer's empty weight for true payload — a '7K' trailer hauls 7,000 lb minus itself, not 7,000 lb of cargo.",
        ],
      },
      {
        heading: "Used-by-owner vs new-with-delivery",
        paragraphs: [
          "Used trailers for sale by owner can be strong value — just inspect frame, floor, tires (by age), lights, and coupler, and confirm the title. No warranty applies on a private sale. New stock costs more but arrives with known condition, a clean title, and flat-rate freight to your address.",
          "Either way, confirm hitch class, ball size, and whether you need a brake controller before pickup or delivery — the mismatch there is the most common day-one snag.",
        ],
      },
    ],
    faqs: [
      {
        q: "Single or tandem axle for a utility trailer?",
        a: "Single-axle suits light, local hauling up to about 3,000 lb. Choose tandem for heavier loads, frequent use, or highway towing, where the extra stability and blowout safety are worth the weight and cost.",
      },
      {
        q: "Do you deliver utility trailers nationwide?",
        a: "Yes — Ironwood ships trailers by flat-rate freight to the contiguous 48 states, with the delivered total on your invoice before you pay. Alaska, Hawaii, and remote sites are quoted separately.",
      },
    ],
  },
  {
    slug: "nationwide-trailer-delivery-explained",
    title: "Nationwide Trailer Delivery Explained: From Our Yard to Your Property",
    keyword: "trailer for sale usa by owner",
    metaTitle: "Trailer Delivery Across the USA: How Nationwide Freight Works | Ironwood",
    metaDescription:
      "How buying a trailer with nationwide delivery works in the USA versus local lots and by-owner sales — plus how equipment trailers differ from mobile-home trailers.",
    excerpt:
      "Local lot, by-owner, or delivered nationwide — how the channels compare, how freight delivery works, and why 'mobile home trailer' is a different product entirely.",
    intro:
      "Look for a trailer for sale in the USA and you'll weigh three routes: a local lot you can tow home today, a by-owner deal with a long drive to inspect, or a national seller who delivers. Each has a place. Here's how they compare, how nationwide delivery actually works, and one naming mix-up worth settling.",
    sections: [
      {
        heading: "Local, by-owner, or delivered",
        paragraphs: [
          "A local dealer means same-day pickup but limited nearby stock. Buying trailer-for-sale-USA-by-owner can be cheaper but carries no warranty and a lot of inspection driving. A national seller that delivers gives the widest selection with the trailer brought to you — you trade instant pickup for not chasing listings across state lines.",
          "There's no master 'USA trailer locations' directory that lists every seller; most buyers either shop what's local or pick someone who ships nationwide. If selection and convenience beat same-day pickup for you, delivered is the low-hassle route.",
        ],
      },
      {
        heading: "How delivery works",
        paragraphs: [
          "With delivered stock you choose the trailer, get a delivered quote to your ZIP, approve an itemized invoice, and it ships by freight to your address. Ironwood delivers to the contiguous 48 states at a flat rate, so the driveway price is clear before you pay — no 'call for freight' surprise. Alaska, Hawaii, and remote or island sites are quoted separately.",
          "Have a firm, level spot with a clear truck approach, and confirm who'll be on site to receive it. Timelines follow distance and carrier scheduling, which we confirm on the order.",
        ],
      },
      {
        heading: "Equipment trailers vs mobile-home trailers",
        paragraphs: [
          "Quick clarification: a used mobile-home trailer (a manufactured or park-model home) is a different product from the utility, cargo, dump, and equipment trailers we sell. If you need somewhere to live, that's a manufactured-housing dealer.",
          "Ironwood carries towable equipment and utility trailers — for hauling gear, vehicles, and materials — and we can deliver one to your property anywhere in the lower 48.",
        ],
      },
    ],
    faqs: [
      {
        q: "How does nationwide trailer delivery work?",
        a: "You pick the trailer, get a delivered quote to your ZIP, approve an itemized invoice, and it ships by freight to your address — flat-rate to the contiguous 48 states, with Alaska/Hawaii/remote quoted separately.",
      },
      {
        q: "Do you sell used mobile-home trailers?",
        a: "No. A mobile/manufactured home is different from the utility, cargo, dump, and equipment trailers Ironwood sells. For housing you'd want a manufactured-housing dealer.",
      },
    ],
  },
  {
    slug: "small-trailers-for-sale-usa",
    title: "Small Trailers for Sale in the USA: The Right Little Hauler for Mowers, ATVs and Dump Runs",
    keyword: "small trailer for sale usa",
    metaTitle: "Small Trailers for Sale in the USA: Sizes, Uses & Single-Axle Buyer's Guide",
    metaDescription:
      "Looking for a small trailer for sale in the USA? Compare the popular compact sizes, what each hauls, single-axle basics, and new vs used-by-owner — plus nationwide delivery.",
    excerpt:
      "The compact utility trailers that cover most jobs — sizes, what they haul, and how to buy one new-with-delivery or used-by-owner.",
    intro:
      "A small trailer is the most-used tool a lot of people never think about until they need one — hauling a mower, a couple of ATVs, mulch, or a dump run. If you're searching for a small trailer for sale in the USA, the trick is buying one big enough for your real loads but small enough to tow and store easily. Here's how the compact options compare.",
    sections: [
      {
        heading: "Popular small trailer sizes",
        paragraphs: [
          "The compact end runs roughly 4x6, 4x8, 5x8, and 5x10, almost always single-axle. A 4x8 or 5x8 handles a riding mower, a single ATV, landscaping loads, and trips to the dump — light to tow, easy to back, and simple to park in a garage or along a fence.",
          "If you occasionally carry two ATVs or a garden tractor, a 5x10 or 6x10 gives more deck without becoming a full-size trailer. Buy for your typical load plus a little margin — not the once-a-year big haul, which is what rentals are for.",
        ],
      },
      {
        heading: "Single-axle basics and ratings",
        paragraphs: [
          "Most small trailers are single-axle — lighter, cheaper, and simpler, good to around 3,000 lb of capacity. Check the GVWR and subtract the trailer's empty weight for true payload. For light, local use a single-axle is ideal; only step to tandem if you're regularly near the limit or towing at highway speed.",
          "Confirm your hitch class and ball size and whether the trailer needs lights-only or brakes. Small single-axle utility trailers usually don't require trailer brakes, but check your state's rules for the loaded weight.",
        ],
      },
      {
        heading: "New-with-delivery or used-by-owner",
        paragraphs: [
          "A used small trailer for sale by owner can be cheap and cheerful — just inspect the frame, floor, tires (by age), lights, and coupler, and confirm the title. No warranty applies to a private sale. New stock costs a bit more but arrives with known condition and a clean title, and Ironwood delivers it by flat-rate freight to your address.",
          "For a small trailer specifically, the price gap between used and new is often modest, so a new unit with delivery and zero mystery is an easy call for many buyers.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the most useful small trailer size?",
        a: "A 5x8 single-axle is the sweet spot for most people — it hauls a mower, a single ATV, landscaping loads, and dump runs, yet stays easy to tow, back, and store. Step to 5x10 or 6x10 only if you regularly carry more.",
      },
      {
        q: "Do small trailers need brakes?",
        a: "Small single-axle utility trailers usually don't, but requirements depend on the loaded weight and your state's rules. Check the GVWR and your local regulations before towing.",
      },
    ],
  },
  {
    slug: "old-2-horse-trailers-for-sale-buying-guide",
    title: "Old 2-Horse Trailers for Sale: Buying Vintage, Restoring, and When to Walk Away",
    keyword: "old 2 horse trailer for sale",
    metaTitle: "Old 2-Horse Trailers for Sale: What's Worth Buying vs What to Avoid",
    metaDescription:
      "Thinking about an old 2-horse trailer for sale? Learn what still makes an older trailer safe to buy, the deal-breakers to walk away from, and restore-vs-replace math.",
    excerpt:
      "How to tell a solid older 2-horse trailer from a money pit — the parts that age out, the deal-breakers, and when restoring beats replacing.",
    intro:
      "An old 2-horse trailer for sale can be a genuine bargain or a rolling repair bill, and the price tag won't tell you which. Older steel trailers were often built heavy and last for decades — if they were maintained. The job when buying vintage is separating 'solid and cheap' from 'cheap for a reason.' Here's how.",
    sections: [
      {
        heading: "What ages out first",
        paragraphs: [
          "Three things kill old horse trailers: floors, frames, and tires. The wood or aluminum floor rots or corrodes from urine and moisture — lift the mats and probe every plank. The frame and lower crossmembers rust from the inside; check for scale, soft spots, and past welds. And tires age out on a calendar, not a tread gauge — cracked sidewalls on 7-year-old rubber are unsafe regardless of miles.",
          "Wiring, brakes, bearings, and the breakaway system also degrade with age and neglect. None are dealbreakers on their own, but budget to refresh them on any old trailer.",
        ],
      },
      {
        heading: "Deal-breakers — when to walk away",
        paragraphs: [
          "Walk away from a rotten or patched-over floor you can't fully replace, a frame with rust-through or crude structural welds, or any trailer whose title and VIN don't line up with the seller. On a rig that carries live animals, a compromised floor or frame isn't a project — it's a hazard.",
          "Be wary of fresh paint over unknown repairs; it often hides the very problems you're inspecting for. When in doubt, bring someone who's restored trailers before, or move on — there's always another one.",
        ],
      },
      {
        heading: "Restore vs replace",
        paragraphs: [
          "A structurally sound old steel 2-horse with a good floor and frame can be worth refreshing — new tires, bearings, wiring, and mats turn a tired trailer into a dependable one for modest money. But once you're replacing floors or cutting into the frame, the costs climb fast and the safety stakes rise.",
          "Run the math honestly: purchase price plus realistic repairs versus a sound newer trailer delivered. If the old one needs structural work, a known-condition trailer with a clean title — brought to your door — is often the better value and the safer choice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are old 2-horse trailers safe to buy?",
        a: "A well-maintained older steel trailer with a sound floor and frame can be very safe and good value. Rotten floors, rust-through frames, and age-cracked tires are the deal-breakers — inspect all three before buying.",
      },
      {
        q: "Is it worth restoring an old horse trailer?",
        a: "If the floor and frame are solid, refreshing tires, bearings, wiring, and mats is usually worthwhile. Once you're replacing the floor or repairing the frame, compare the total against a sound newer trailer delivered — replacement is often safer and cheaper.",
      },
    ],
  },
];
