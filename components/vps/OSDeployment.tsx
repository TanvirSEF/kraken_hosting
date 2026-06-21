'use client';

import { useState } from 'react';
import { FadeIn } from "@/components/ui/FadeIn";
import { useTranslations } from "next-intl";


type TabType = 'applications' | 'plainos' | 'controlpanel';

interface AppItem {
    name: string;
    icon: string;
}

export const OSDeployment = () => {
    const [activeTab, setActiveTab] = useState<TabType>('applications');
    const t = useTranslations("VPSDeployment");
    const applications = t.raw("applications") as AppItem[];
    const plainOS = t.raw("plain_os") as AppItem[];
    const controlPanels = t.raw("control_panel") as AppItem[];

    const getTabData = (): AppItem[] => {
        switch (activeTab) {
            case 'applications':
                return applications;
            case 'plainos':
                return plainOS;
            case 'controlpanel':
                return controlPanels;
            default:
                return applications;
        }
    };

    return (
        <section className="relative w-full py-16 lg:py-24 xl:py-32 overflow-hidden bg-[#13191d]">
            <div className="w-[90%] lg:w-[85%] mx-auto container-ultrawide relative z-10">

                {/* Section Header */}
                <FadeIn
                    direction="up"
                    duration={600}
                    className="text-center mb-12 lg:mb-16 xl:mb-20 space-y-4"
                >
                    <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl text-white">
                        {t("title")}
                    </h2>
                    <p className="text-gray-400 text-sm lg:text-base xl:text-lg max-w-2xl mx-auto leading-relaxed">
                        {t("subtitle")}
                    </p>
                </FadeIn>

                {/* Tab Navigation */}
                <div className="flex justify-center mb-8 lg:mb-10 xl:mb-12">
                    <FadeIn
                        direction="zoom"
                        delay={200}
                        duration={500}
                        className="inline-flex items-center rounded-full p-1 bg-[#0d1117] border border-[#7424e1]"
                    >
                        <button
                            onClick={() => setActiveTab('applications')}
                            className={`px-4 sm:px-6 lg:px-8 py-2 lg:py-2.5 rounded-full text-xs sm:text-sm lg:text-base font-medium transition-all duration-300 ${activeTab === 'applications' ? 'bg-[#7424e1] text-white shadow-[0_10px_25px_-5px_rgba(116,36,225,0.3)]' : 'bg-transparent text-[#9ca3af]'}`}
                        >
                            {t("tabs.applications")}
                        </button>
                        <button
                            onClick={() => setActiveTab('plainos')}
                            className={`px-4 sm:px-6 lg:px-8 py-2 lg:py-2.5 rounded-full text-xs sm:text-sm lg:text-base font-medium transition-all duration-300 ${activeTab === 'plainos' ? 'bg-[#7424e1] text-white shadow-[0_10px_25px_-5px_rgba(116,36,225,0.3)]' : 'bg-transparent text-[#9ca3af]'}`}
                        >
                            {t("tabs.plain_os")}
                        </button>
                        <button
                            onClick={() => setActiveTab('controlpanel')}
                            className={`px-4 sm:px-6 lg:px-8 py-2 lg:py-2.5 rounded-full text-xs sm:text-sm lg:text-base font-medium transition-all duration-300 ${activeTab === 'controlpanel' ? 'bg-[#7424e1] text-white shadow-[0_10px_25px_-5px_rgba(116,36,225,0.3)]' : 'bg-transparent text-[#9ca3af]'}`}
                        >
                            {t("tabs.control_panel")}
                        </button>
                    </FadeIn>
                </div>

                {/* Apps Grid Container */}
                <div
                    className="rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 bg-[#13191d] border border-[#7424e1]"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 xl:gap-6">
                        {getTabData().map((app, index) => (
                            <FadeIn
                                key={app.name}
                                duration={400}
                                delay={0}
                                className="h-full"
                            >
                                <div
                                    className="rounded-xl p-3 sm:p-4 lg:p-5 flex items-center gap-3 lg:gap-4 cursor-pointer bg-[#13191d] border border-[#7424e1] hover:scale-105 hover:-translate-y-1 hover:border-[#bfeb5d] transition-all h-full"
                                >
                                    <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 xl:w-12 xl:h-12 flex items-center justify-center flex-shrink-0">
                                        {/* Using img tag for external SVGs from simple icons */}
                                        <img
                                            src={app.icon}
                                            alt={app.name}
                                            className="w-full h-full object-contain"
                                            loading="lazy"
                                        />
                                    </div>
                                    <span className="text-white text-xs sm:text-sm lg:text-base font-medium">
                                        {app.name}
                                    </span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
