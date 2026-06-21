"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { useTranslations } from "next-intl";

interface FeatureCard {
    title: string;
    description: string;
    image: string;
    alt: string;
}

export const Features = () => {
    const t = useTranslations("WordPressHosting.WordPressFeatures");
    const cards = t.raw("cards") as FeatureCard[];
    const topRows = cards.slice(0, 4);
    const bottomRow = cards.slice(4, 7);

    return (
        <section className="relative w-full py-16 lg:py-24 bg-[#13191d] overflow-hidden">
            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">

                {/* Visual Blop - Left side - optimized for iOS */}
                <div className="absolute top-0 left-0 -translate-x-1/2 translate-y-20 w-[300px] h-[300px] bg-[#9fa3a7]/10 blur-[40px] md:blur-[100px] rounded-full pointer-events-none gpu-accelerated" />

                {/* Section Header */}
                <FadeIn
                    direction="up"
                    duration={600}
                    className="text-center mb-12 lg:mb-20 space-y-4"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                        {t("title")}
                    </h2>
                    <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-3xl mx-auto leading-relaxed">
                        {t("subtitle")}
                    </p>
                </FadeIn>

                {/* Grid Layout */}
                <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {topRows.slice(0, 2).map((card, index) => (
                            <FadeIn
                                key={card.title}
                                delay={index * 200}
                                className="bg-[#e8eaeb] rounded-3xl flex flex-col items-center text-center overflow-hidden min-h-auto lg:min-h-[320px] transition-transform duration-300 hover:scale-[1.02]"
                            >
                                <div className="p-6 pb-0 lg:p-8 lg:pb-0 flex flex-col items-center">
                                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">{card.title}</h3>
                                    <p className="text-gray-600 text-sm lg:text-base mb-6 max-w-sm">
                                        {card.description}
                                    </p>
                                </div>
                                <div className="mt-auto w-full relative h-[200px] lg:h-[200px] lg:px-8 lg:pb-8">
                                    <Image
                                        src={card.image}
                                        alt={card.alt}
                                        fill
                                        className="object-contain object-bottom"
                                    />
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {topRows.slice(2, 4).map((card, index) => (
                            <FadeIn
                                key={card.title}
                                delay={300 + index * 200}
                                className={`rounded-3xl flex flex-col items-center text-center overflow-hidden min-h-auto lg:min-h-[320px] transition-transform duration-300 hover:scale-[1.02] ${index === 1 ? "bg-white" : "bg-[#e8eaeb]"}`}
                            >
                                <div className="p-6 pb-0 lg:p-8 lg:pb-0 flex flex-col items-center">
                                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">{card.title}</h3>
                                    <p className="text-gray-600 text-sm lg:text-base mb-6 max-w-md">
                                        {card.description}
                                    </p>
                                </div>
                                <div className="mt-auto w-full relative h-[200px] lg:h-[200px] lg:px-8 lg:pb-8">
                                    <Image
                                        src={card.image}
                                        alt={card.alt}
                                        fill
                                        className="object-contain object-bottom"
                                    />
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {bottomRow.map((card, index) => (
                            <FadeIn
                                key={card.title}
                                delay={600 + index * 100}
                                className="bg-white rounded-3xl p-8 flex flex-col items-center text-center overflow-hidden transition-transform duration-300 hover:scale-[1.04]"
                            >
                                <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-4">{card.title}</h3>
                                <p className="text-gray-600 text-sm mb-6">{card.description}</p>
                                <div className="mt-auto w-full relative h-[150px]">
                                    <Image
                                        src={card.image}
                                        alt={card.alt}
                                        fill
                                        className="object-contain object-bottom"
                                    />
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
