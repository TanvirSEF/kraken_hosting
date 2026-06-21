import { ContactHero } from "@/components/contact/ContactHero";
import { ContactContent } from "@/components/contact/ContactContent";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Contact.Metadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function ContactPage() {
  return (
    <main className="w-full min-h-[100dvh] bg-[#13191d] overflow-x-hidden">
      <div className="relative w-full z-10 isolate transform-gpu">
        <ContactHero />
      </div>
      <div className="relative w-full z-30 md:px-4 isolate transform-gpu [transform:translate3d(0,0,0)] [backface-visibility:hidden] pt-px clear-both">
        <ContactContent />
      </div>
    </main>
  );
}
