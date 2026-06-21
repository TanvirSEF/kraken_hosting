"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const CURRENT_PAGE_LABEL = "Protect by SSL Certificates";

function useBack() {
    const router = useRouter();
    return () => router.back();
}

export function BlogBreadcrumbs() {
    const handleBack = useBack();

    return (
        <nav className="mb-10 lg:mb-14" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400">
                <li className="flex items-center gap-x-2">
                    <Link href="/" className="hover:text-[#89d957] transition-colors">
                        Home
                    </Link>
                </li>
                <span className="text-white/40" aria-hidden>
                    /
                </span>
                <li className="flex items-center gap-x-2">
                    <button
                        type="button"
                        onClick={handleBack}
                        className="hover:text-[#89d957] transition-colors text-left"
                    >
                        Blogs
                    </button>
                </li>
                <span className="text-white/40" aria-hidden>
                    /
                </span>
                <li>
                    <span className="text-white font-medium" aria-current="page">
                        {CURRENT_PAGE_LABEL}
                    </span>
                </li>
            </ol>
        </nav>
    );
}

export function BackToPreviousButton() {
    const handleBack = useBack();

    return (
        <div className="mt-14 pt-10 border-t border-white/10">
            <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 text-[#89d957] font-bold hover:text-[#a3e635] transition-colors cursor-pointer bg-transparent border-none p-0"
            >
                <span aria-hidden>←</span>
                Back to Previous
            </button>
        </div>
    );
}
