import type { Metadata } from "next";
import Image from "next/image";
import { BlogBreadcrumbs, BackToPreviousButton } from "@/components/blogs/BlogBackNav";

export const metadata: Metadata = {
    title: "Protect by SSL Certificates | Kraken Hosting",
    description:
        "An SSL certificate is a vital security service that encrypts traffic between your website and visitors. Learn how SSL builds trust, improves SEO, and provides complete protection.",
};

export default function ProtectBySslCertificatesBlogPage() {
    return (
        <main className="w-full bg-[#13191d] min-h-[100dvh] overflow-x-hidden">
            <div className="w-[90%] lg:w-[85%] max-w-5xl mt-10 mx-auto py-10 lg:py-14">
                <BlogBreadcrumbs />

                {/* Sub-heading (same as section) */}
                <p className="text-[#89d957] font-medium tracking-wide text-base lg:text-lg mb-4">
                    SSL Certificates – Security You Can Trust
                </p>

                {/* Main heading (same as section) */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8 lg:mb-10">
                    Protect your customers&apos; data with industry-standard encryption.
                </h1>

                {/* Hero image */}
                <div className="relative w-full aspect-[21/10] md:aspect-[2/1] max-h-[360px] rounded-2xl overflow-hidden mb-12 lg:mb-16 bg-[#090a19] border border-white/5">
                    <Image
                        src="/images/domain/ssl-certificate.svg"
                        alt="SSL Certificate - secure encryption for your website"
                        fill
                        className="object-contain p-6"
                        priority
                    />
                </div>

                {/* Intro paragraph (same as section) */}
                <p className="text-gray-300 text-lg lg:text-xl leading-relaxed mb-10">
                    An SSL certificate is a vital security service that encrypts the traffic between
                    your website and your visitors. This makes it impossible for unauthorized
                    parties to intercept sensitive information, such as login credentials or credit
                    card details.
                </p>

                {/* Expanded content: same three pillars, with more detail */}
                <div className="space-y-12 lg:space-y-16">
                    <section>
                        <h2 className="text-xl lg:text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#89d957] shrink-0" />
                            Build Trust: Show your visitors that their security is your priority.
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            When visitors see the padlock icon and &quot;https://&quot; in the address bar,
                            they know their connection is encrypted. This small visual cue significantly
                            increases confidence in your site, especially for e‑commerce, login pages, and
                            any form that collects personal or payment data. Browser warnings for
                            non-HTTPS sites have become more prominent, so an SSL certificate helps you
                            avoid being marked as &quot;Not secure&quot; and keeps users from leaving before
                            they engage.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Trust also extends to compliance and best practices. Many standards and
                            payment frameworks expect or require encryption in transit. By protecting
                            data with SSL, you align with those expectations and show that you take
                            security seriously.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl lg:text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#89d957] shrink-0" />
                            SEO Benefits: Google and other search engines favor secure websites.
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            HTTPS is a confirmed ranking factor in Google&apos;s algorithm. Secure sites are
                            more likely to rank above similar non-HTTPS sites, all else being equal. Over
                            time, migrating to HTTPS and keeping your certificates valid can contribute
                            to better visibility in search results and more organic traffic.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Other search engines and platforms (e.g. social and ad networks) also prefer
                            or require secure URLs. Using SSL across your site ensures you don’t miss out
                            on those benefits and keeps your marketing and referral channels open.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl lg:text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#89d957] shrink-0" />
                            Complete Protection: Encryption for every byte of data transferred.
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            SSL/TLS encrypts the data exchanged between the user’s browser and your
                            server. That includes form submissions, cookies, session tokens, and all
                            HTTP traffic to and from your site. Without encryption, anyone on the same
                            network (e.g. public Wi‑Fi) could intercept or alter that data. With a valid
                            certificate, that traffic is confidential and tamper-resistant.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Deploying SSL site-wide (and using HSTS where appropriate) ensures that
                            every page and every request benefits from encryption. There’s no gap where
                            sensitive data could leak. At Kraken Hosting, we make it straightforward to
                            add and manage SSL so your site can offer this level of protection with
                            minimal overhead.
                        </p>
                    </section>
                </div>

                <BackToPreviousButton />
            </div>
        </main>
    );
}
