import akwaabaLogo from "@/public/images/brands/akwaaba.png";
import ashAndEmberLogo from "@/public/images/brands/ash-and-ember-logo.png";
import backCountryOrganicsJar from "@/public/images/brands/back-country-logo.png";
import bigBoyDroLogo from "@/public/images/brands/big-boy-dro.jpg";
import bobStashLogo from "@/public/images/brands/bob-stash-logo.png";
import boxLunchLogo from "@/public/images/brands/box-lunch.webp";
import budgetDabsLogo from "@/public/images/brands/budget-dabs.png";
import buzzed7gBag from "@/public/images/brands/buzzed-7g-bag.png";
import cannatrustLogo from "@/public/images/brands/cannatrust-logo.jpeg";
import chameleonCraftLogo from "@/public/images/brands/chameleon-craft.png";
import coffeeSupplyLogo from "@/public/images/brands/coffee-supply.png";
import dompenLogo from "@/public/images/brands/dompen.webp";
import elevensLogo from "@/public/images/brands/elevens.png";
import geekThcxLogo from "@/public/images/brands/geek-thcx-logo.webp";
import greenRiverExtractsLogo from "@/public/images/brands/green-river-extracts-logo.png";
import hashtagLogo from "@/public/images/brands/hashtag-logo.png";
import hellaMellowsLogo from "@/public/images/brands/hella-mellows-logo.jpg";
import high90sLogo from "@/public/images/brands/high-90s-logo.png";
import hypnoticBag from "@/public/images/brands/hypnotic.png";
import jeffsSessionsLogo from "@/public/images/brands/jeff-sessions-logo.png";
import koaLogo from "@/public/images/brands/koa.png";
import midsfactoryLogo from "@/public/images/brands/midsfactory.png";
import outTheDoorLogo from "@/public/images/brands/out-the-door-logo.jpg";
import parkJamsProductPackaging from "@/public/images/brands/park-jams.jpg";
import puffcoLogo from "@/public/images/brands/puffco.svg";
import roninRosinLogo from "@/public/images/brands/ronin-logo.jpg";
import sweetLeafLogo from "@/public/images/brands/sweetleaf-logo.png";
import togetherCannaSupplyLogo from "@/public/images/brands/together-canna-logo.jpg";
import comingSoonImage from "@/public/images/palm-tree.webp";

export type FeaturedBrand = (typeof BRANDS)[number];
export type BrandName = FeaturedBrand["name"];

const getTreezMenuSearchUrlByBrand = (brandName: string) =>
  `https://triplec.treez.io/onlinemenu/search?mjk=&customerType=ALL&typeSubtypes=%257B%257D&brands=${encodeURIComponent(brandName.toUpperCase())}`;

const BRANDS = [
  {
    name: "Akwaaba",
    alt: "Akwaaba Logo",
    url: "https://www.akwaabafarms.com/",
    image: akwaabaLogo,
  },
  {
    name: "And more...",
    alt: "More brands",
    url: "https://triplec.treez.io/onlinemenu/?customerType=ADULT",
    image: comingSoonImage,
  },
  {
    name: "Ash & Ember",
    alt: "Ash & Ember Logo",
    url: "https://weedmaps.com/brands/ash-ember",
    image: ashAndEmberLogo,
  },
  {
    name: "B.O.B Stash",
    alt: "B.O.B Stash Logo",
    url: getTreezMenuSearchUrlByBrand("B.O.B Stash"),
    image: bobStashLogo,
  },
  {
    name: "Back Country Organics",
    alt: "Back Country Organics Flower 3.5g Jar",
    url: getTreezMenuSearchUrlByBrand("Back Country Organics"),
    image: backCountryOrganicsJar,
  },
  {
    name: "Big Boy Dro",
    alt: "Big Boy Dro Logo",
    url: getTreezMenuSearchUrlByBrand("Big Boy Dro"),
    image: bigBoyDroLogo,
  },
  {
    name: "Box Lunch",
    alt: "Box Lunch Logo",
    url: getTreezMenuSearchUrlByBrand("Box Lunch"),
    image: boxLunchLogo,
  },
  {
    name: "Brands coming soon...",
    alt: "Brands coming soon",
    url: "https://triplec.treez.io/onlinemenu/?customerType=ADULT",
    image: comingSoonImage,
  },
  {
    name: "Budget Dabs",
    alt: "Budget Dabs Logo",
    url: getTreezMenuSearchUrlByBrand("Budget Dabs"),
    image: budgetDabsLogo,
  },
  {
    name: "Buzzed",
    alt: "Buzzed 7g Cannabis Flower Bag",
    url: getTreezMenuSearchUrlByBrand("Buzzed"),
    image: buzzed7gBag,
  },
  {
    name: "Cannatrust",
    alt: "Cannatrust Logo",
    url: getTreezMenuSearchUrlByBrand("Cannatrust"),
    image: cannatrustLogo,
  },
  {
    name: "Chameleon Craft",
    alt: "Chameleon Craft Logo",
    url: "https://www.chameleoncraftcannabis.com/",
    image: chameleonCraftLogo,
  },
  {
    name: "Coffee Supply",
    alt: "Coffee Supply Logo",
    url: getTreezMenuSearchUrlByBrand("Coffee Supply"),
    image: coffeeSupplyLogo,
  },
  {
    name: "Dompen",
    alt: "Dompen Logo",
    url: "https://www.dompen.co",
    image: dompenLogo,
  },
  {
    name: "Geek THCX",
    alt: "Geek THCX Logo",
    url: "https://geek-thcx.com",
    image: geekThcxLogo,
  },
  {
    name: "Green River Extracts",
    alt: "Green River Extracts Logo",
    url: "https://www.greenriverextracts.com",
    image: greenRiverExtractsLogo,
  },
  {
    name: "Hashtag",
    alt: "Hashtag Infused Flower",
    url: getTreezMenuSearchUrlByBrand("Hashtag"),
    image: hashtagLogo,
  },
  {
    name: "Hella Mellows",
    alt: "Hella Mellows Logo",
    url: "https://www.thesunspotcbd.com/sacred-alchemix",
    image: hellaMellowsLogo,
  },
  {
    name: "High 90's",
    alt: "High 90's Logo",
    url: "https://high90s.com",
    image: high90sLogo,
  },
  {
    name: "Hypnotic",
    alt: "Hypnotic 1g Hash Infused All-in-one",
    url: getTreezMenuSearchUrlByBrand("Hypnotic"),
    image: hypnoticBag,
  },
  {
    name: "Jeff's Sessions",
    alt: "Jeff's Sessions Logo",
    url: "https://jeffssessions.com/",
    image: jeffsSessionsLogo,
  },
  {
    name: "Koa Cannabis Co.",
    alt: "Koa Logo",
    url: "https://www.koacannabis.com/",
    image: koaLogo,
  },
  {
    name: "Midsfactory",
    alt: "Midsfactory Logo",
    url: "https://www.midsfactory.com/",
    image: midsfactoryLogo,
  },
  {
    name: "Out the Door",
    alt: "Out the Door Logo",
    url: getTreezMenuSearchUrlByBrand("Out the Door"),
    image: outTheDoorLogo,
  },
  {
    name: "Park Jams",
    alt: "Park Jams Gummy Pack",
    url: getTreezMenuSearchUrlByBrand("Park Jams"),
    image: parkJamsProductPackaging,
  },
  {
    name: "Puffco",
    alt: "Puffco Logo",
    url: "https://www.puffco.com",
    image: puffcoLogo,
  },
  {
    name: "Ronin",
    alt: "Ronin Rosin Logo",
    url: getTreezMenuSearchUrlByBrand("Ronin"),
    image: roninRosinLogo,
  },
  {
    name: "Sweetleaf Collective",
    alt: "Sweetleaf Collective Logo",
    url: "https://www.sweetleafcollective.org/",
    image: sweetLeafLogo,
  },
  {
    name: "The Elevens",
    alt: "The Elevens Logo",
    url: getTreezMenuSearchUrlByBrand("The Elevens"),
    image: elevensLogo,
  },
  {
    name: "Together Canna Supply",
    alt: "Together Canna Supply Logo",
    url: "https://www.instagram.com/together.canna.supply/?hl=en",
    image: togetherCannaSupplyLogo,
  },
] as const;

export const getFeaturedBrands = (...brandNames: BrandName[]) => {
  return BRANDS.filter((brand) => brandNames.includes(brand.name)).toSorted(
    (a, b) => ((a.name ?? "") > (b.name ?? "") ? 1 : -1),
  );
};
