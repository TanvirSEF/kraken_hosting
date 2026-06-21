import { Hero, HeroProps } from "@/components/homepage/Hero";
import { HomepageDomainSearch } from "@/components/homepage/HomepageDomainSearch";
import { PricingPlans, PricingPlansProps } from "@/components/homepage/PricingPlans";
import { UltraFastHosting, UltraFastHostingProps } from "@/components/homepage/UltraFastHosting";
import { MigrationServices, MigrationServicesProps } from "@/components/homepage/MigrationServices";
import { NextGenHosting } from "@/components/homepage/NextGenHosting";
import { VisionSection, VisionSectionProps } from "@/components/homepage/VisionSection";
import { CoreFeatures, CoreFeaturesProps } from "@/components/homepage/CoreFeatures";
import homeTranslations from "@/translations/home/en.json";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("HomeMetadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function Home() {
  const stripHtml = (value: string) => value.replace(/<[^>]*>/g, "");
  const home = homeTranslations;

  const heroProps: HeroProps = {
    title: home.Hero.title,
    titleHighlight: home.Hero.title_highlight,
    subtitle: home.Hero.subtitle,
    ctaText: home.Hero.cta_primary,
    priceLabel: home.Hero.pricing.first_year,
    price: home.Hero.pricing.price,
    pricePeriod: home.Hero.pricing.period,
    originalPrice: home.Hero.pricing.original_price,
    features: home.Hero.features,
    readyText: home.Hero.ready_text,
    getStartedFrom: home.Hero.get_started_from,
    priceSuffix: home.Hero.price_suffix,
    bottomIcons: home.Hero.bottom_icons,
  };

  const pricingPlansProps: PricingPlansProps = {
    title: home.PricingPlans.title,
    subtitle: home.PricingPlans.subtitle,
    plans: Object.values(home.PricingPlans.plans).map((plan: { name: string; description: string; price: string; period?: string; original_price: string; features: string[]; first_year?: string }) => ({
      name: plan.name,
      description: plan.description,
      price: plan.price,
      period: plan.period ?? "",
      originalPrice: plan.original_price,
      first_year: plan.first_year,
      features: plan.features
    }))
  };

  const ultraFastHostingProps: UltraFastHostingProps = {
    title: home.UltraFastHosting.title,
    subtitle: home.UltraFastHosting.subtitle,
    badge: home.UltraFastHosting.badge,
    featureTitle: home.UltraFastHosting.feature_title,
    featureDescription: home.UltraFastHosting.feature_description
  };

  const coreFeaturesProps: CoreFeaturesProps = {
    features: Object.values(home.CoreFeatures).map((feature) => ({
      title: feature.title,
      description: feature.description
    }))
  };

  const migrationServicesProps: MigrationServicesProps = {
    floatingText: home.MigrationServices.floating_text,
    title: home.MigrationServices.title,
    description: home.MigrationServices.description,
    ctaText: home.MigrationServices.cta_text
  };

  const visionSectionProps: VisionSectionProps = {
    title: home.VisionSection.title,
    subtitle: home.VisionSection.subtitle
  };

  return (
    <main className="w-full bg-[#13191d] min-h-[100dvh] overflow-x-hidden">
      <div className="relative w-full z-10 isolate transform-gpu">
        <Hero {...heroProps} />
      </div>
      <div className="relative w-full z-20 isolate transform-gpu">
        <HomepageDomainSearch />
      </div>
      <div className="relative w-full z-30 isolate transform-gpu">
        <PricingPlans {...pricingPlansProps} />
      </div>
      <div className="relative w-full z-40 isolate transform-gpu">
        <UltraFastHosting {...ultraFastHostingProps} />
      </div>
      <div className="relative w-full z-30 isolate transform-gpu">
        <CoreFeatures {...coreFeaturesProps} />
      </div>
      <div className="relative w-full z-20 isolate transform-gpu">
        <MigrationServices {...migrationServicesProps} />
      </div>
      <div className="relative w-full z-20 isolate transform-gpu">
        <NextGenHosting />
      </div>
      <div className="relative w-full z-30 isolate transform-gpu [transform:translate3d(0,0,0)] [backface-visibility:hidden] pt-px clear-both">
        <VisionSection {...visionSectionProps} />
      </div>
    </main>
  );
}
