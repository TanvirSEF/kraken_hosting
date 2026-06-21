"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { useTranslations } from "next-intl";

export interface CoreFeaturesProps {
    features?: {
        title: string;
        description: string;
    }[];
}

const featureImages = [
    "/images/wordpress-hosting/features/ssl.svg",
    "/images/wordpress-hosting/features/security.svg",
    "/images/wordpress-hosting/features/money-back.svg"
];

export const CoreFeatures = ({ features }: CoreFeaturesProps) => {
    const t = useTranslations("CoreFeatures");
    const translatedFeatures = [
        { title: t("ssl.title"), description: t("ssl.description") },
        { title: t("updates.title"), description: t("updates.description") },
        { title: t("moneyback.title"), description: t("moneyback.description") },
    ];
    const displayFeatures = features && features.length > 0 ? features : translatedFeatures;

    return (
        <section className="relative w-full bg-[#13191d] py-16 lg:py-24">
            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {displayFeatures.map((feature, index) => (
                        <FadeIn
                            key={index}
                            delay={(index + 1) * 100}
                            duration={500}
                            className="bg-white rounded-3xl p-8 flex flex-col items-center text-center overflow-hidden"
                        >
                            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                            <p className="text-gray-600 text-sm mb-6">
                                {feature.description}
                            </p>
                            <div className="mt-auto w-full relative h-[150px]">
                                <Image
                                    src={featureImages[index] || featureImages[0]}
                                    alt={feature.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-contain object-bottom"
                                />
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};
