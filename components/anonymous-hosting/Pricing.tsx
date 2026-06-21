import { useTranslations } from "next-intl";
import { DynamicAnonymousPricing } from "./DynamicPricing";
import { PRODUCT_GROUP_IDS } from "@/lib/whmcs-types";

export const Pricing = () => {
    const t = useTranslations("AnonymousPricing");

    const uiText = {
        title: t("title"),
        subtitle: t("subtitle"),
        managed_server: t("managed_server"),
        order_now: t("order_now"),
    };

    return (
        <DynamicAnonymousPricing
            gid={PRODUCT_GROUP_IDS.PRIVACY_SHARED_HOSTING}
            currency="EUR"
            uiText={uiText}
            context="anonymous"
            enableDynamicPricing={true}
            maxPlans={3}
        />
    );
};
