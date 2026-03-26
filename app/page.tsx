import Link from "next/link";
import { Hero } from "@/components/landing/Hero";
import { IntroSection } from "@/components/landing/IntroSection";
import { CTAButton } from "@/components/landing/CTAButton";

export default function LandingPage() {
  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl space-y-12 text-center">
        <Hero />
        <IntroSection />
        <div className="flex flex-col items-center gap-4">
          <CTAButton />
          <Link
            href="/dashboard"
            className="text-sm text-stone-500 underline hover:text-stone-700"
          >
            View progress
          </Link>
        </div>
      </div>
    </div>
  );
}
