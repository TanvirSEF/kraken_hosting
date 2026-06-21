"use client";

import { useState, useRef, useEffect } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Mail, Ticket, MessageSquare, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { toast } from "sonner";

export const ContactContent = () => {
    const tInfo = useTranslations("Contact.Info");
    const tForm = useTranslations("Contact.Form");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const chatButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const btn = chatButtonRef.current;
        if (!btn) return;
        const handleChatClick = (e: Event) => {
            e.preventDefault();
            e.stopPropagation();
            try {
                const crisp = (window as unknown as { $crisp?: { push: (cmd: unknown[]) => void } }).$crisp;
                crisp?.push?.(["do", "chat:open"]);
            } catch {
                // Crisp SDK not ready
            }
        };
        btn.addEventListener("click", handleChatClick);
        return () => btn.removeEventListener("click", handleChatClick);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedSubject = subject.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
            toast.error("Please fill in all fields.");
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    subject: trimmedSubject,
                    message: trimmedMessage,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error ?? "Failed to send message.");
            }

            toast.success(data.message ?? "Message sent successfully!");
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="py-16 lg:py-24 relative px-4 md:px-0">
            <div className="container-ultrawide w-full mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-8 xl:gap-12">

                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        {/* Live Chat */}
                        <FadeIn delay={100} className="w-full bg-[#161b20] border border-white/5 p-10 rounded-3xl hover:border-[#bff747]/50 transition-colors duration-300 group">
                            <div className="w-12 h-12 bg-[#bff747]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#bff747] transition-all duration-300">
                                <MessageSquare className="w-6 h-6 text-[#bff747] group-hover:text-[#161b20] transition-colors duration-300 ml-0.5" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{tInfo("live_chat_title")}</h3>
                            <p className="text-gray-400 mb-6 font-light">{tInfo("live_chat_desc")}</p>
                            <button
                                ref={chatButtonRef}
                                type="button"
                                className="inline-flex items-center text-[#bff747] font-semibold hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer text-left"
                            >
                                {tInfo("live_chat_button")} &rarr;
                            </button>
                        </FadeIn>

                        {/* Email */}
                        <FadeIn delay={200} className="w-full bg-[#161b20] border border-white/5 p-10 rounded-3xl hover:border-[#bff747]/50 transition-colors duration-300 group">
                            <div className="w-12 h-12 bg-[#bff747]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#bff747] transition-all duration-300">
                                <Mail className="w-6 h-6 text-[#bff747] group-hover:text-[#161b20] transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{tInfo("email_title")}</h3>
                            <p className="text-gray-400 mb-6 font-light">{tInfo("email_desc")}</p>
                            <a
                                href="mailto:support@krakenhosting.io"
                                className="inline-flex items-center text-[#bff747] font-semibold hover:text-white transition-colors"
                            >
                                support@krakenhosting.io &rarr;
                            </a>
                        </FadeIn>

                        {/* Ticket System */}
                        <FadeIn delay={300} className="w-full bg-[#161b20] border border-white/5 p-10 rounded-3xl hover:border-[#bff747]/50 transition-colors duration-300 group">
                            <div className="w-12 h-12 bg-[#bff747]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#bff747] transition-all duration-300">
                                <Ticket className="w-6 h-6 text-[#bff747] group-hover:text-[#161b20] transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{tInfo("ticket_title")}</h3>
                            <p className="text-gray-400 mb-6 font-light">{tInfo("ticket_desc")}</p>
                            <Link
                                href="https://my.krakenhosting.io/supporttickets.php"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-[#bff747] font-semibold hover:text-white transition-colors"
                            >
                                {tInfo("ticket_button")} &rarr;
                            </Link>
                        </FadeIn>
                    </div>

                    {/* Contact Form */}
                    <FadeIn delay={400} className="lg:col-span-2">
                        <div className="w-full bg-[#161b20] border border-white/5 rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-14 relative overflow-hidden flex flex-col justify-center">
                            {/* Form Background Pattern */}
                            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none" />

                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{tForm("title")}</h2>
                                <p className="text-gray-400 mb-10">{tForm("response_time")}</p>

                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="contact-name" className="text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">{tForm("name_label")}</label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder={tForm("name_placeholder")}
                                                disabled={isSubmitting}
                                                className="w-full bg-[#0b0f11] border border-white/5 rounded-xl md:rounded-2xl px-5 py-4 md:px-6 md:py-5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#bff747]/50 focus:bg-[#0e1214] transition-all duration-200 disabled:opacity-60"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="contact-email" className="text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">{tForm("email_label")}</label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder={tForm("email_placeholder")}
                                                disabled={isSubmitting}
                                                className="w-full bg-[#0b0f11] border border-white/5 rounded-xl md:rounded-2xl px-5 py-4 md:px-6 md:py-5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#bff747]/50 focus:bg-[#0e1214] transition-all duration-200 disabled:opacity-60"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="contact-subject" className="text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">{tForm("subject_label")}</label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                            placeholder={tForm("subject_placeholder")}
                                            disabled={isSubmitting}
                                            className="w-full bg-[#0b0f11] border border-white/5 rounded-xl md:rounded-2xl px-5 py-4 md:px-6 md:py-5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#bff747]/50 focus:bg-[#0e1214] transition-all duration-200 disabled:opacity-60"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="contact-message" className="text-sm font-medium text-gray-400 ml-1 uppercase tracking-wider">{tForm("message_label")}</label>
                                        <textarea
                                            id="contact-message"
                                            rows={6}
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder={tForm("message_placeholder")}
                                            disabled={isSubmitting}
                                            className="w-full bg-[#0b0f11] border border-white/5 rounded-xl md:rounded-2xl px-5 py-4 md:px-6 md:py-5 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#bff747]/50 focus:bg-[#0e1214] transition-all duration-200 resize-none disabled:opacity-60"
                                        />
                                    </div>

                                    <div className="pt-6">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-[#89d957] to-[#c9e265] text-[#1a1a1a] text-lg font-bold rounded-xl md:rounded-2xl hover:brightness-110 transition-all duration-200 shadow-[0_0_20px_rgba(137,217,87,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    {tForm("submit_button")}
                                                </>
                                            ) : (
                                                tForm("submit_button")
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};
