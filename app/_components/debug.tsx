"use client";

import { useState } from "react";

import { Active } from "@/app/_components/active";
import { CloseIcon } from "@/app/_components/icons/close-icon";
import { clearAgeConsent } from "@/lib/actions/age-consent-action";

export const Debug = ({ active }: { active: boolean }) => {
  const [isActive, setIsActive] = useState(active);

  return (
    <Active active={isActive}>
      <form
        action={clearAgeConsent}
        className="fixed inset-x-3 z-50 flex items-center justify-between ml-24 gap-2 rounded-xl border border-white/10 bg-zinc-950/95 p-2 pl-3 text-white shadow-2xl shadow-black/30 ring-1 ring-black/20 backdrop-blur-xl sm:inset-x-auto sm:right-6 bottom-6 sm:w-auto sm:justify-start sm:gap-3 sm:p-2 sm:pl-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>

          <div className="flex min-w-0 flex-col text-[10px]">
            <span className="font-logo font-bold tracking-widest text-white sm:text-[11px]">
              DEV TOOLS
            </span>
            <span className="hidden font-medium tracking-wide text-zinc-500 sm:block">
              LOCAL ENVIRONMENT
            </span>
          </div>
        </div>

        <div className="mx-1 hidden h-8 w-px bg-white/10 sm:block" />

        <button
          type="submit"
          className="min-h-10 shrink-0 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition-colors hover:border-red-500/40 hover:bg-red-500/20 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 sm:min-h-9 ">
          Clear Cookies
        </button>

        <button
          type="button"
          onClick={() => setIsActive(false)}
          aria-label="Close developer toolbar"
          className="flex size-10 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-8">
          <CloseIcon className="size-4" />
        </button>
      </form>
    </Active>
  );
};
