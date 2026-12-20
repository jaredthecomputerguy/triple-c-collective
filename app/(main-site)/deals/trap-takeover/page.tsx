import type { Metadata } from "next";

import { TrapTakeoverCountdown } from "@/app/(main-site)/deals/trap-takeover-countdown";
import { trapTakeoverEvent } from "@/app/(main-site)/deals/trap-takeover/trap-takeover-event-config";
import { FeaturedBrands } from "@/app/_components/trap-takeover/featured-brands";
import { FreeFood } from "@/app/_components/trap-takeover/free-food";
import { GiftBags } from "@/app/_components/trap-takeover/gift-bags";
import { IndividualDeals } from "@/app/_components/trap-takeover/individual-deals";
import { SpecialArtPromo } from "@/app/_components/trap-takeover/special-art-promo";
import { SpecialPromo } from "@/app/_components/trap-takeover/special-promo";
import { TrapTakeoverFlyer } from "@/app/_components/trap-takeover/trap-takeover-flyer";
import { TrapTakeoverRaffleRules } from "@/app/_components/trap-takeover/trap-takeover-raffle-rules";
import { TrapTakeoverVideo } from "@/app/_components/trap-takeover/trap-takeover-video";
import { createMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const title = `Trap Takeover Sale - ${trapTakeoverEvent.dateWithSuffix}`;
  return createMetadata({
    title,
    description:
      "Join us at Triple C Collective for our Trap Takeover event in collaboration with Illa Guerrilla! Enjoy unbeatable BOGO deals on select premium cannabis brands, meet the Illa Guerrilla sales rep, and enter our raffle for a chance to win exclusive prize packs.",
    keywords: [
      "cannabis",
      "cannabis store",
      "dispensary",
      "marijuana",
      "weed",
      "pot",
      "Lake County",
      "California",
      "Triple C Collective",
      "flower",
      "dab",
      "concentrate",
      "edibles",
      "cbd",
      "kratom",
      "wellness",
      "Clearlake",
      "trap takeover",
      "cannabis sale",
      "cannabis bogo",
      "flower sale",
      "edible sale",
      "cartridge sale",
      `Trap Takeover ${trapTakeoverEvent.dateWithSuffix} sale`,
    ],
    openGraph: {
      title,
      siteName: "Triple C Collective",
      locale: "en_US",
      type: "website",
    },
  });
}

const ChristmasEveTrapTakeoverCallout = () => {
  return (
    <section
      aria-label="Trap Takeover holiday schedule"
      className="relative overflow-hidden rounded-xl border border-white/40 bg-primary-purple px-5 py-6 text-white sm:px-8 sm:py-7">
      <div className="relative z-10">
        <span className="mb-3 inline-flex items-center rounded-full bg-red-800 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Special Holiday Schedule
        </span>

        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          We're Taking Over Christmas Eve!
        </h2>

        <p className="mt-2 text-xl font-bold text-yellow-400 sm:text-2xl">
          Thursday, December 24<sup>th</sup> 2026
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white sm:text-base">
          Your usual Friday Trap Takeover is moving to Christmas Eve this week!
          Join us for the same great deals, just a day early.
        </p>
      </div>
    </section>
  );
};

export default function TrapTakeoverPage() {
  return (
    <main className="bg-[#fefefe]">
      <div className="mx-auto max-w-7xl bg-[#fefefe] px-4 py-6 sm:py-12">
        <span className="pb-1 text-gray-600">
          {trapTakeoverEvent.dateString}
        </span>
        <h1 className="font-logo pb-4 text-4xl font-semibold">Trap Takeover</h1>
        <hr className="pb-4" />
        <ChristmasEveTrapTakeoverCallout />
        <h2 className="font-logo py-8 pb-12 text-center text-2xl font-semibold md:text-left md:text-4xl">
          Double Up on Your Favorites Every Month
        </h2>
        <div className="trap-takeover bg-primary-purple rounded-lg p-8 text-white">
          <p className="pb-4 text-2xl">
            We’re teaming up with Illa Guerrilla to bring you unbeatable deals
            and a night to remember. Here’s what you can look forward to:
          </p>
          <ul className="list-inside list-decimal space-y-6">
            <li>
              <strong className="text-semibold">Buy One, Get One Free:</strong>{" "}
              Stock up on your favorites with BOGO deals on select premium
              brands. It’s the perfect opportunity to explore new products or
              get more of what you love.
            </li>
            <li>
              <strong>Learn about Illa Guerrilla:</strong> Our Illa Guerrilla
              sales rep will be on-site with a booth, showcasing product
              displays and ready to answer all your cannabis questions.{" "}
            </li>
            <li>
              <strong>Sweepstakes Prizes:</strong> For every promo purchase,
              you’ll receive a ticket. At 6 PM, we’ll draw a ticket for a chance
              to win an exclusive prize pack filled with promo products and swag
              from top cannabis brands. Don’t miss your chance to win big!
            </li>
            <GiftBags
              active={trapTakeoverEvent.flags.giftBags}
              numberOfGiftBags={trapTakeoverEvent.numberOfGiftBags}
            />
          </ul>
        </div>

        <FreeFood active={trapTakeoverEvent.flags.freeFood} />

        <SpecialArtPromo active={trapTakeoverEvent.flags.specialArtPromo} />

        <SpecialPromo
          active={trapTakeoverEvent.flags.specialPromo}
          title="T-Shirts for the First 50 Customers!"
          description="The first 50 customers in line get an exclusive T-shirt free just for coming in!"
        />

        <FeaturedBrands
          active={trapTakeoverEvent.flags.featuredBrands}
          featuredBrands={trapTakeoverEvent.featuredBrands}
        />

        <IndividualDeals
          active={trapTakeoverEvent.flags.individualDeals}
          deals={trapTakeoverEvent.deals}
        />

        <TrapTakeoverVideo active={trapTakeoverEvent.flags.video} />

        <TrapTakeoverFlyer
          active={trapTakeoverEvent.flags.flyer}
          flyerImagePath={trapTakeoverEvent.flyer.image}
          flyerPDFPath={trapTakeoverEvent.flyer.pdf}
          flyerImageAlt={`${trapTakeoverEvent.dateString} Trap Takeover Flyer`}
        />

        <TrapTakeoverRaffleRules />

        <TrapTakeoverCountdown
          linkUrl="https://illaguerrilla.com"
          target="_blank"
          labelText="Check out Illa Guerrilla"
        />
      </div>
    </main>
  );
}
