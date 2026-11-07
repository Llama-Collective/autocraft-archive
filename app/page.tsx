import Image from "next/image";
import Link from "next/link";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { Footer } from "@/components/layout/Footer";
import { LegacyRedirect } from "@/components/home/LegacyRedirect";
import { siteConfig } from "@/lib/siteConfig";
import { PillarCard } from "@/components/home/PillarCard";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createCollectionPageJsonLd } from "@/lib/jsonLd";

const homeTitle = siteConfig.siteName;
const homeDescription = siteConfig.siteDescription;

export default function Home() {
  const pillars = [
    {
      title: "Archive",
      body: "A curated list of autocrafting designs and creations submitted by community members.",
      href: "/archives/",
      cta: "Browse the archive",
    },
    {
      title: "Dictionary",
      body: "A dictionary of terms and concepts related to autocrafting technology.",
      href: "/dictionary/",
      cta: "Open the dictionary",
    },
    {
      title: "Community-first",
      body: "Learn with peers, ask questions, and share new breakthroughs in our Discord.",
      href: siteConfig.discordInviteUrl ?? "#",
      cta: "Join the Discord",
    },
  ];
  const homeJsonLd = createCollectionPageJsonLd({
    path: "/",
    title: homeTitle,
    description: homeDescription,
    type: "WebPage",
    numberOfItems: pillars.length,
    items: pillars.map((pillar) => ({
      name: pillar.title,
      description: pillar.body,
      url: pillar.href,
      type: "WebPage",
    })),
  });

  return (
    <>
      <PageJsonLd data={homeJsonLd} />
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
        <LegacyRedirect />
        <HeaderBar
          siteName={siteConfig.siteName}
          view="home"
          logoSrc={siteConfig.logoSrc}
          discordInviteUrl={siteConfig.discordInviteUrl}
        />

      <main className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <section className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          {/* <div className="overflow-hidden rounded-t-xl border-b border-gray-200 dark:border-gray-800">
            <Image
              src="/banner.webp"
              alt="LlamaMC banner"
              width={1600}
              height={480}
              className="h-auto w-full object-cover"
              preload={true}
              fetchPriority="high"
            />
          </div> */}
          <div className="px-6 py-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
              Welcome to the Autocrafting Archive
            </p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Craft things that craft things</h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-900 dark:text-gray-200">
              Autocrafting made easy. A community dedicated to building and sharing autocrafting technologies in Minecraft.
            </p>
          </div>
        </section>

        <section className="mt-12 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Find what you need</h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <PillarCard key={pillar.title} pillar={pillar} />
            ))}
          </div>
        </section>

      </main>

        <Footer />
      </div>
    </>
  );
}
