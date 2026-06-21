"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { useTranslations } from "next-intl";


export const DetailedFeatures = () => {
    const t = useTranslations("DedicatedDetailedFeatures");

    return (
        <section className="relative w-full bg-[#13191d] py-16 lg:py-24 overflow-hidden">
            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10 flex flex-col gap-12 lg:gap-20">

                {/* ROW 1: Free Migration */}
                <FadeIn
                    direction="up"
                    duration={700}
                    className="flex flex-col lg:flex-row items-stretch rounded-3xl overflow-hidden"
                >
                    {/* Left: Image (Darker BG) */}
                    <div className="w-full lg:w-1/2 bg-[#090a19] flex items-center justify-center p-8 lg:p-12 min-h-[300px] lg:h-auto relative">
                        <div className="relative w-full h-full min-h-[250px] lg:min-h-[350px]">
                            {/* Uses Image from Home assets */}
                            <Image
                                src="/images/home/migration-guy.png"
                                alt="Free Migration"
                                fill
                                className="object-contain"
                            />
                        </div>
                        {/* Floating Text */}
                        <FadeIn
                            direction="zoom"
                            delay={500}
                            duration={400}
                            className="absolute top-[25%] right-[15%] lg:right-[20%] text-white text-lg font-medium hidden lg:block"
                        >
                            {t("migration.floating_text")}
                        </FadeIn>
                    </div>
                    {/* Right: Text Content (Light BG) */}
                    <div className="w-full lg:w-1/2 bg-[#e8eaeb] p-8 lg:p-16 flex flex-col justify-center text-[#13191d]">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-center lg:text-left">
                            {t("migration.title")}
                        </h3>
                        <p className="text-sm lg:text-base xl:text-lg leading-relaxed text-center lg:text-left text-gray-700">
                            {t("migration.description")}
                        </p>
                    </div>
                </FadeIn>

                {/* ROW 2: 24/7 Support */}
                <FadeIn
                    direction="up"
                    delay={200}
                    duration={700}
                    className="flex flex-col lg:flex-row-reverse items-stretch rounded-3xl overflow-hidden"
                >
                    {/* Right: Image (Darker BG) */}
                    <div className="w-full lg:w-1/2 bg-[#090a19] flex items-center justify-center p-0 min-h-[300px] lg:h-auto lg:min-h-[400px]">
                        <div className="relative w-full h-full min-h-[300px] lg:min-h-[400px]">
                            <Image
                                src="/images/vps/VPS (5).svg"
                                alt="24/7 Support"
                                fill
                                className="object-cover lg:object-cover"
                            />
                        </div>
                    </div>
                    {/* Left: Text Content (Light BG) */}
                    <div className="w-full lg:w-1/2 bg-[#e8eaeb] p-8 lg:p-16 flex flex-col justify-center text-[#13191d]">
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-center lg:text-left">
                            {t("support.title")}
                        </h3>
                        <p className="text-sm lg:text-base xl:text-lg leading-relaxed text-center lg:text-left text-gray-700">
                            {t("support.description")}
                        </p>
                    </div>
                </FadeIn>

            </div>
        </section>
    );
};
