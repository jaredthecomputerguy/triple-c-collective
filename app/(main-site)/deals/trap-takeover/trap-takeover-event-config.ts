import {
  createTrapTakeoverEvent,
  type TrapTakeoverInput,
} from "@/app/(main-site)/deals/trap-takeover/create-trap-takeover-event";

const deals: IndividualDeal[] = [];

const eventData: TrapTakeoverInput = {
  year: 2026,
  month: 12,
  day: 11,
  featuredBrands: [
    "Ash & Ember",
    "Buzzed",
    "Cannatrust",
    "B.O.B Stash",
    "Dompen",
    "Koa Cannabis Co.",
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
  numberOfGiftBags: 100,
};

export const trapTakeoverEvent = createTrapTakeoverEvent(eventData);
