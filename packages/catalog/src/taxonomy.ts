import type { CategoryGroup } from "./types";

/**
 * The store taxonomy. Seven top-level groups, informed by the combined-catalog
 * model (SLE Equipment) plus the container/power-station/outdoor scope.
 *
 * `googleProductCategory` values are the full Google product taxonomy paths
 * (valid feed values as-is), mapped in the recon SEO plan. Some subcategories
 * mix products that belong in sibling leaves (noted in the plan) — those are
 * handled with item-level overrides at feed-build time; the value here is the
 * primary/default category.
 */

const CONTAINER_CAT =
  "Business & Industrial > Industrial Storage > Shipping Containers";
const OUTDOOR_STRUCTURE_CAT =
  "Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures > Sheds, Garages & Carports";
const UTILITY_TRAILER_CAT =
  "Vehicles & Parts > Vehicle Parts & Accessories > Vehicle Storage & Cargo > Motor Vehicle Trailers > Utility & Cargo Trailers";
const TRAILER_PARENT_CAT =
  "Vehicles & Parts > Vehicle Parts & Accessories > Vehicle Storage & Cargo > Motor Vehicle Trailers";
const OUTDOOR_GRILL_CAT =
  "Home & Garden > Kitchen & Dining > Kitchen Appliances > Outdoor Grills";
const ATV_UTV_CAT =
  "Vehicles & Parts > Vehicles > Motor Vehicles > Off-Road and All-Terrain Vehicles > ATVs & UTVs";

export const TAXONOMY: CategoryGroup[] = [
  {
    slug: "storage-structures",
    name: "Storage & Structures",
    description:
      "Shipping containers and everything that stores, shelters, or houses — the anchor category.",
    defaultFulfilment: "freight",
    subcategories: [
      { slug: "shipping-containers", name: "Shipping Containers (10/20/40 ft)", googleProductCategory: CONTAINER_CAT },
      { slug: "high-cube-containers", name: "High-Cube Containers", googleProductCategory: CONTAINER_CAT },
      { slug: "insulated-refrigerated", name: "Insulated & Refrigerated (Reefer)", googleProductCategory: CONTAINER_CAT },
      { slug: "container-conversions", name: "Container Conversions (office, workshop, tiny home)", googleProductCategory: CONTAINER_CAT },
      { slug: "sheds-portable-buildings", name: "Sheds & Portable Buildings", googleProductCategory: OUTDOOR_STRUCTURE_CAT },
      { slug: "carports-garages", name: "Carports & Metal Garages", googleProductCategory: OUTDOOR_STRUCTURE_CAT },
      { slug: "barns-greenhouses", name: "Barns & Greenhouses", googleProductCategory: OUTDOOR_STRUCTURE_CAT },
    ],
  },
  {
    slug: "trailers-towables",
    name: "Trailers & Towables",
    description: "Utility, cargo, dump, livestock and specialty trailers, plus parts.",
    defaultFulfilment: "freight",
    subcategories: [
      { slug: "utility-trailers", name: "Utility Trailers", googleProductCategory: UTILITY_TRAILER_CAT },
      { slug: "horse-livestock-trailers", name: "Horse & Livestock Trailers", googleProductCategory: "Vehicles & Parts > Vehicle Parts & Accessories > Vehicle Storage & Cargo > Motor Vehicle Trailers > Horse & Livestock Trailers" },
      { slug: "enclosed-cargo-trailers", name: "Enclosed Cargo Trailers", googleProductCategory: UTILITY_TRAILER_CAT },
      { slug: "dump-trailers", name: "Dump Trailers", googleProductCategory: UTILITY_TRAILER_CAT },
      { slug: "car-haulers-flatbeds", name: "Car Haulers & Flatbeds", googleProductCategory: UTILITY_TRAILER_CAT },
      { slug: "boat-atv-trailers", name: "Boat & ATV Trailers", googleProductCategory: "Vehicles & Parts > Vehicle Parts & Accessories > Vehicle Storage & Cargo > Motor Vehicle Trailers > Boat Trailers" },
      { slug: "gooseneck-trailers", name: "Gooseneck Trailers", googleProductCategory: UTILITY_TRAILER_CAT },
      { slug: "concession-food-trailers", name: "Concession & Food Trailers", googleProductCategory: TRAILER_PARENT_CAT },
      { slug: "trailer-parts", name: "Trailer Parts & Accessories", googleProductCategory: "Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Towing" },
    ],
  },
  {
    slug: "outdoor-power",
    name: "Outdoor Power Equipment",
    description: "Mowers, tractors, saws, pressure washers and generators.",
    defaultFulfilment: "mixed",
    subcategories: [
      { slug: "zero-turn-mowers", name: "Zero-Turn Mowers", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Riding Mowers" },
      { slug: "riding-mowers-tractors", name: "Riding Mowers & Lawn Tractors", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Riding Mowers" },
      { slug: "walk-behind-push-mowers", name: "Walk-Behind & Push Mowers", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Walk-Behind Mowers" },
      { slug: "robotic-mowers", name: "Robotic Mowers", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Robotic Mowers" },
      { slug: "compact-tractors", name: "Compact Tractors & 3-Point Implements", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Tractors" },
      { slug: "log-splitters-chippers", name: "Log Splitters & Chippers", googleProductCategory: "Hardware > Tools > Log Splitters" },
      { slug: "snow-blowers", name: "Snow Blowers", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Snow Blowers" },
      { slug: "chainsaws-handheld", name: "Chainsaws & Handheld Power Tools", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Chainsaws" },
      { slug: "pressure-washers", name: "Pressure Washers", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Power Equipment > Pressure Washers" },
      { slug: "generators", name: "Fuel Generators", googleProductCategory: "Hardware > Power & Electrical Supplies > Generators" },
      { slug: "power-stations", name: "Portable Power Stations & Solar", googleProductCategory: "Hardware > Power & Electrical Supplies > Generators" },
    ],
  },
  {
    slug: "grilling-cooking",
    name: "Grilling & Outdoor Cooking",
    description: "Grills, smokers, griddles, pizza ovens and fire features.",
    defaultFulfilment: "mixed",
    subcategories: [
      { slug: "gas-charcoal-grills", name: "Gas & Charcoal Grills", googleProductCategory: OUTDOOR_GRILL_CAT },
      { slug: "pellet-grills", name: "Pellet Grills", googleProductCategory: OUTDOOR_GRILL_CAT },
      { slug: "smokers", name: "Smokers (Offset & Pellet)", googleProductCategory: OUTDOOR_GRILL_CAT },
      { slug: "griddles", name: "Flat-Top Griddles", googleProductCategory: OUTDOOR_GRILL_CAT },
      { slug: "pizza-ovens", name: "Pizza Ovens", googleProductCategory: "Home & Garden > Kitchen & Dining > Kitchen Appliances > Ovens" },
      { slug: "fire-pits-kitchens", name: "Fire Pits & Outdoor Kitchens", googleProductCategory: OUTDOOR_GRILL_CAT },
    ],
  },
  {
    slug: "farm-ranch",
    name: "Farm, Ranch & Property",
    description: "Fencing, gates, water storage and animal husbandry gear.",
    defaultFulfilment: "mixed",
    subcategories: [
      { slug: "gates-panels-fencing", name: "Gates, Panels & Fencing", googleProductCategory: "Hardware > Fencing & Barriers" },
      { slug: "water-tanks-troughs", name: "Water Tanks & Troughs", googleProductCategory: "Business & Industrial > Agriculture > Animal Husbandry > Livestock Feeders & Waterers" },
      { slug: "feeders", name: "Feeders", googleProductCategory: "Business & Industrial > Agriculture > Animal Husbandry > Livestock Feeders & Waterers" },
      { slug: "chicken-coops", name: "Chicken Coops", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures" },
      { slug: "sprayers", name: "Sprayers", googleProductCategory: "Home & Garden > Lawn & Garden > Gardening" },
    ],
  },
  {
    slug: "outdoor-living",
    name: "Outdoor Living",
    description: "Structures and features for the backyard.",
    defaultFulfilment: "freight",
    subcategories: [
      { slug: "gazebos-pergolas", name: "Gazebos & Pergolas", googleProductCategory: "Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures > Canopies & Gazebos" },
      { slug: "saunas-cold-plunge", name: "Saunas & Cold Plunge", googleProductCategory: "Home & Garden > Pool & Spa > Saunas" },
      { slug: "hot-tubs", name: "Hot Tubs", googleProductCategory: "Home & Garden > Pool & Spa > Spas" },
      { slug: "playsets", name: "Playsets & Swing Sets", googleProductCategory: "Toys & Games > Outdoor Play Equipment > Swing Sets & Playsets" },
    ],
  },
  {
    slug: "powersports",
    name: "Powersports",
    description:
      "ATVs, UTVs and carts. Sold with VIN/title/registration handling per region.",
    defaultFulfilment: "freight",
    subcategories: [
      { slug: "atvs", name: "ATVs", googleProductCategory: ATV_UTV_CAT },
      { slug: "utvs-side-by-sides", name: "UTVs / Side-by-Sides", googleProductCategory: ATV_UTV_CAT },
      { slug: "golf-carts", name: "Golf Carts", googleProductCategory: "Vehicles & Parts > Vehicles > Motor Vehicles > Golf Carts" },
      { slug: "go-karts", name: "Go-Karts", googleProductCategory: "Vehicles & Parts > Vehicles > Motor Vehicles > Off-Road and All-Terrain Vehicles > Go Karts & Dune Buggies" },
    ],
  },
];
