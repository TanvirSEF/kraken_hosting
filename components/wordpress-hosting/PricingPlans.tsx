"use client";

import { useTranslations } from "next-intl";
import { DynamicWordPressPricing } from "@/components/pricing/DynamicWordPressPricing";

export const PricingPlans = () => {
    const t = useTranslations("WordPressHosting.PricingPlans");
    const planSubtitles = [
        t("plan_subtitles.0"),
        t("plan_subtitles.1"),
        t("plan_subtitles.2"),
        t("plan_subtitles.3"),
    ];

    return (
        <DynamicWordPressPricing
            title={t("title")}
            subtitle={t("subtitle")}
            orderNowText={t("order_now")}
            planSubtitles={planSubtitles}
            currency="EUR"
            popularPlanIndex={-1}
            enableDynamicPricing={true}
        />
    );
};
