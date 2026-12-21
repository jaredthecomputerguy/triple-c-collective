import {
  createTrapTakeoverEvent,
  type TrapTakeoverInput,
} from "@/app/(main-site)/deals/trap-takeover/create-trap-takeover-event";

const deals: IndividualDeal[] = [];

const eventData: TrapTakeoverInput = {
  year: 2026,
  month: 12,
  day: 24,
  featuredBrands: [
    "Akwaaba",
    "Back Country Organics",
    "Dompen",
    "Koa Cannabis Co.",
    "Ash & Ember",
    "Buzzed",
    "B.O.B Stash",
    "Together Canna Supply",
    "Hashtag",
    "High 90's",
  ],
  flags: {
    // True flags
    featuredBrands: true,
    flyer: true,
    // False flags
    giftBags: false,
    freeFood: false,
    specialArtPromo: false,
    specialPromo: false,
    video: false,
    individualDeals: false,
  },
  deals,
  numberOfGiftBags: 0,
};

export const trapTakeoverEvent = createTrapTakeoverEvent(eventData);
