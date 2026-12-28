import {
  createTrapTakeoverEvent,
  type TrapTakeoverInput,
} from "@/app/(main-site)/deals/trap-takeover/create-trap-takeover-event";

const deals: IndividualDeal[] = [];

const eventData: TrapTakeoverInput = {
  year: 2027,
  month: 1,
  day: 1,
  featuredBrands: [
    "Dompen",
    "Koa Cannabis Co.",
    "High 90's",
    "Big Boy Dro",
    "Together Canna Supply",
    "Park Jams",
    "Hashtag",
    "Geek THCX",
    "Back Country Organics",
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
