import { Temporal } from "@js-temporal/polyfill";
import { z } from "zod";

import {
  getFeaturedBrands,
  type BrandName,
} from "@/app/_components/trap-takeover/trap-takeover-brands";
import { getTrapTakeoverDateWithSuffix } from "@/lib/utils/server";

export const deepEquals = (a: any, b: any) => {
  if (Object.is(a, b)) return true;

  if (
    typeof a !== "object" ||
    a === null ||
    typeof b !== "object" ||
    b === null
  ) {
    return false;
  }

  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);

  if (aKeys.length !== bKeys.length) return false;

  for (const key of aKeys) {
    if (!Object.hasOwn(b, key) || !deepEquals(a[key], b[key])) {
      return false;
    }
  }

  return true;
};

const TIME_ZONE = "America/Los_Angeles";

const eventDateSchema = z
  .object({
    year: z.number().min(1900).max(2100),
    month: z.number().min(1).max(12),
    day: z.number().min(1).max(31),
  })
  .refine(
    (d) => {
      if (deepEquals(d, { year: 2026, day: 24, month: 12 })) {
        return true;
      }

      const { year, month, day } = d;
      const FRIDAY = 5;

      try {
        const date = new Temporal.PlainDate(year, month, day);
        return date.dayOfWeek === FRIDAY;
      } catch {
        return false;
      }
    },
    { message: "Date must be a valid Friday" },
  );

/** For example, "06232023" */
const fileNameFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  month: "2-digit",
  day: "2-digit",
  year: "2-digit",
});

/** For example, "Friday, June 23, 2023" */
const readableDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "short",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export type TrapTakeoverInput = {
  year: number;
  month: number;
  day: number;
  featuredBrands?: BrandName[];
  flags?: Partial<TrapTakeoverEventConfig["flags"]>;
  deals: IndividualDeal[];
  numberOfGiftBags?: number;
};

const defaultFlags: TrapTakeoverEventConfig["flags"] = {
  featuredBrands: true,
  flyer: true,
  giftBags: false,
  freeFood: false,
  specialArtPromo: false,
  specialPromo: false,
  video: false,
  individualDeals: false,
};

function createEventDate(year: number, month: number, day: number): Date {
  const parsedDate = eventDateSchema.parse({ year, month, day });

  const plainDate = new Temporal.PlainDate(
    parsedDate.year,
    parsedDate.month,
    parsedDate.day,
  );

  return new Date(
    plainDate.toZonedDateTime({
      timeZone: TIME_ZONE,
      plainTime: new Temporal.PlainTime(12, 0),
    }).epochMilliseconds,
  );
}

function formatDateForFile(
  date: Date,
  fileType: "png" | "pdf",
  year: number,
  month: number,
): string {
  const filePrefix = fileNameFormatter.format(date).replaceAll("/", "");
  const paddedMonth = String(month).padStart(2, "0");

  return `/images/trap-takeover/${year}/${paddedMonth}/${filePrefix}-flyer.${fileType}`;
}

export function createTrapTakeoverEvent({
  year,
  month,
  day,
  featuredBrands,
  deals,
  flags = {},
  numberOfGiftBags,
}: TrapTakeoverInput): TrapTakeoverEventConfig {
  const eventDate = createEventDate(year, month, day);
  const resolvedFeaturedBrands: BrandName[] = featuredBrands ?? [];
  return {
    date: eventDate,
    dateString: readableDateFormatter.format(eventDate),
    dateWithSuffix: getTrapTakeoverDateWithSuffix(eventDate),
    flyer: {
      image: formatDateForFile(eventDate, "png", year, month),
      pdf: formatDateForFile(eventDate, "pdf", year, month),
    },
    featuredBrands: getFeaturedBrands(...resolvedFeaturedBrands),
    flags: {
      ...defaultFlags,
      ...flags,
    },
    deals,
    numberOfGiftBags,
  };
}
