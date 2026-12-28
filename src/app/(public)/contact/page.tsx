/* eslint-disable react/no-unescaped-entities */
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Send,
    Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function ContactPage() {
    const [isSending, setIsSending] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!contactEmail) {
            toast.error(
                'Contact email is not configured yet. Please try again later.',
            );
            return;
        }

        const formData = new FormData(event.currentTarget);
        const name = String(formData.get('name') || '');
        const email = String(formData.get('email') || '');
        const subject = String(formData.get('subject') || '');
        const message = String(formData.get('message') || '');

        if (
            !name.trim() ||
            !email.trim() ||
            !subject.trim() ||
            !message.trim()
        ) {
            toast.error('Please complete all fields.');
            return;
        }

        setIsSending(true);

        const mailSubject = encodeURIComponent(
            `[PixelMart Contact] ${subject}`,
        );
        const mailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        );

        window.location.href = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;

        window.setTimeout(() => setIsSending(false), 1000);
    };

    return (
        <main className="overflow-hidden bg-background">
            <style>{`
                @keyframes contact-enter {
                    from { opacity: 0; transform: translateY(24px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes contact-float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-12px); }
                }
                .contact-enter { animation: contact-enter .75s ease-out both; }
                .contact-float { animation: contact-float 6s ease-in-out infinite; }
                .contact-delay-1 { animation-delay: .15s; }
                .contact-delay-2 { animation-delay: .3s; }
                @media (prefers-reduced-motion: reduce) {
                    .contact-enter, .contact-float {
                        animation: none !important;
                    }
                }
            `}</style>

            {/* Hero */}
            <section className="relative isolate border-b border-border">
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute -right-20 -top-32 size-[380px] rounded-full bg-primary/20 blur-[100px]" />
                    <div className="absolute -bottom-32 -left-20 size-[320px] rounded-full bg-accent/10 blur-[100px]" />
                    <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30" />
                </div>

                <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28">
                    <div className="contact-enter inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-foreground">
                        <MessageCircle className="size-4 text-accent" />
                        We&apos;d love to hear from you
                    </div>

                    <h1 className="contact-enter contact-delay-1 mx-auto mt-7 max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        Let&rsquo;s start a
                        <span className="text-primary"> conversation.</span>
                    </h1>

                    <p className="contact-enter contact-delay-2 mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                        Have a question, need help or want to share an idea? We
                        would love to hear from you. Send us a message and let's
                        make something better together.
                    </p>
                </div>
            </section>

            {/* Contact content */}
            <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-8">
                {/* Information */}
                <div className="contact-enter">
                    <p className="text-xs font-extrabold uppercase tracking-[.2em] text-accent">
                        Contact PixelMart
                    </p>

                    <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl">
                        We're here to
                        <span className="text-primary"> help.</span>
                    </h2>

                    <p className="mt-5 leading-8 text-muted-foreground">
                        Whether you're shopping, selling or exploring PixelMart,
                        your questions and feedback matter to us.
                    </p>

                    <div className="mt-9 space-y-4">
                        <div className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <Mail className="size-5" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-bold text-foreground">
                                    Email us
                                </p>
                                <p className="mt-1 break-all text-sm text-muted-foreground">
                                    {contactEmail ||
                                        'Support email coming soon'}
                                </p>
                                <p className="mt-2 text-xs text-muted-foreground">
                                    For questions and support requests
                                </p>
                            </div>
                        </div>

                        <div className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <Clock3 className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-foreground">
                                    We're listening
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Send your message anytime.
                                </p>
                                <p className="mt-2 text-xs text-muted-foreground">
                                    We'll get back to you as soon as possible.
                                </p>
                            </div>
                        </div>

                        <div className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <MapPin className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-foreground">
                                    Our marketplace
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Online marketplace
                                </p>
                                <p className="mt-2 text-xs text-muted-foreground">
                                    Discover PixelMart from anywhere.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-float relative mt-8 overflow-hidden rounded-3xl bg-foreground p-7">
                        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/25 blur-3xl" />
                        <div className="relative">
                            <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <Sparkles className="size-5" />
                            </div>
                            <h3 className="mt-5 text-xl font-extrabold text-background">
                                New to PixelMart?
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-background/65">
                                Explore our marketplace and discover what makes
                                shopping simpler.
                            </p>
                            <Link
                                href="/explore"
                                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-3"
                            >
                                Explore products
                                <ArrowUpRight className="size-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="contact-enter contact-delay-2">
                    <div className="rounded-[28px] border border-border bg-card p-6 shadow-xl shadow-black/[0.03] sm:p-9">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-accent">
                                    Send a message
                                </p>
                                <h2 className="mt-3 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                                    How can we help?
                                </h2>
                            </div>
                            <div className="hidden size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:flex">
                                <Send className="size-5" />
                            </div>
                        </div>

                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                            Fill in the details below. Your email application
                            will open with your message ready to send.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-8 space-y-5"
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="mb-2 block text-sm font-bold text-foreground"
                                    >
                                        Your name
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        required
                                        maxLength={80}
                                        placeholder="Enter your name"
                                        className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="mb-2 block text-sm font-bold text-foreground"
                                    >
                                        Email address
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        required
                                        maxLength={120}
                                        placeholder="you@example.com"
                                        className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="mb-2 block text-sm font-bold text-foreground"
                                >
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    name="subject"
                                    type="text"
                                    required
                                    maxLength={120}
                                    placeholder="What would you like to discuss?"
                                    className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-sm font-bold text-foreground"
                                >
                                    Your message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    minLength={10}
                                    maxLength={2000}
                                    rows={6}
                                    placeholder="Tell us how we can help..."
                                    className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm leading-7 text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                                />
                                <p className="mt-2 text-right text-xs text-muted-foreground">
                                    Maximum 2,000 characters
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={isSending}
                                className="group inline-flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 text-sm font-extrabold text-primary-foreground shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSending
                                    ? 'Opening email...'
                                    : 'Prepare message'}
                                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                            </button>

                            <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
                                <CheckCircle2 className="size-3.5 text-accent" />
                                Your message will be prepared in your email app.
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="border-t border-border bg-secondary/40">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
                    <div>
                        <h2 className="text-xl font-black text-foreground sm:text-2xl">
                            Ready to explore PixelMart?
                        </h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Your next discovery is just a click away.
                        </p>
                    </div>

                    <Link
                        href="/explore"
                        className="inline-flex h-12 items-center gap-3 rounded-xl bg-foreground px-6 text-sm font-bold text-background transition-all duration-300 hover:-translate-y-1 hover:opacity-90"
                    >
                        Explore marketplace
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
