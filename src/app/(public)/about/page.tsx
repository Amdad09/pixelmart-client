import Link from 'next/link';
import {
    ArrowRight,
    ArrowUpRight,
    BadgeCheck,
    BookOpen,
    HeartHandshake,
    Layers3,
    ShieldCheck,
    Sparkles,
    Store,
    Truck,
    Users,
    Zap,
} from 'lucide-react';

const values = [
    {
        icon: ShieldCheck,
        title: 'Trust comes first',
        description:
            'A marketplace experience built around transparency, product moderation and secure checkout.',
    },
    {
        icon: HeartHandshake,
        title: 'People over products',
        description:
            'We want buyers and sellers to feel confident, supported and valued at every step.',
    },
    {
        icon: Zap,
        title: 'Simple by design',
        description:
            'Discover products, manage your cart and complete purchases through a smooth experience.',
    },
];

const features = [
    {
        number: '01',
        icon: Store,
        title: 'For sellers',
        description:
            'Build your store, publish products and manage your sales from one dedicated dashboard.',
    },
    {
        number: '02',
        icon: Users,
        title: 'For buyers',
        description:
            'Explore products, save your favourites and enjoy a straightforward shopping journey.',
    },
    {
        number: '03',
        icon: BadgeCheck,
        title: 'Quality focused',
        description:
            'Product moderation helps maintain a more reliable and organised marketplace.',
    },
];

export default function AboutPage() {
    return (
        <main className="overflow-hidden bg-background">
            <style>{`
                @keyframes about-float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-14px); }
                }
                @keyframes about-glow {
                    0%, 100% { opacity: .35; transform: scale(1); }
                    50% { opacity: .65; transform: scale(1.08); }
                }
                @keyframes about-enter {
                    from { opacity: 0; transform: translateY(22px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .about-enter { animation: about-enter .8s ease-out both; }
                .about-float { animation: about-float 6s ease-in-out infinite; }
                .about-glow { animation: about-glow 5s ease-in-out infinite; }
                .about-delay-1 { animation-delay: .15s; }
                .about-delay-2 { animation-delay: .3s; }
                .about-delay-3 { animation-delay: .45s; }
                @media (prefers-reduced-motion: reduce) {
                    .about-enter, .about-float, .about-glow {
                        animation: none !important;
                    }
                }
            `}</style>

            {/* Hero */}
            <section className="relative isolate border-b border-border">
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="about-glow absolute -right-32 -top-32 size-[420px] rounded-full bg-primary/20 blur-[100px]" />
                    <div className="absolute -bottom-40 -left-32 size-[400px] rounded-full bg-accent/10 blur-[100px]" />
                    <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30" />
                </div>

                <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-32">
                    <div className="about-enter">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-foreground">
                            <Sparkles className="size-4 text-accent" />
                            More than a marketplace
                        </div>

                        <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                            Discover more.
                            <br />
                            <span className="relative inline-block text-primary">
                                Shop smarter.
                                <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-primary/20" />
                            </span>
                        </h1>

                        <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                            PixelMart brings buyers and sellers together in one
                            convenient digital marketplace. Discover products,
                            grow a store and enjoy a simpler way to shop online.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-3">
                            <Link
                                href="/explore"
                                className="group inline-flex h-13 items-center gap-3 rounded-xl bg-primary px-6 text-sm font-extrabold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                Explore marketplace
                                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex h-13 items-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-bold text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary"
                            >
                                Get in touch
                                <ArrowRight className="size-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="about-enter about-delay-2 relative mx-auto w-full max-w-lg">
                        <div className="absolute inset-10 rounded-[40px] bg-primary/20 blur-3xl" />

                        <div className="relative rounded-[32px] border border-border bg-card/80 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
                            <div className="flex items-center justify-between border-b border-border pb-5">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[.18em] text-muted-foreground">
                                        Welcome to
                                    </p>
                                    <p className="mt-1 text-2xl font-black tracking-tight text-foreground">
                                        Pixel
                                        <span className="text-primary">
                                            Mart
                                        </span>
                                    </p>
                                </div>
                                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                                    <Layers3 className="size-6" />
                                </div>
                            </div>

                            <div className="about-float relative mt-6 overflow-hidden rounded-2xl bg-secondary p-6 sm:p-8">
                                <div className="absolute -right-8 -top-8 size-36 rounded-full bg-primary/20 blur-2xl" />
                                <div className="relative">
                                    <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                                        <Store className="size-7" />
                                    </div>
                                    <p className="mt-8 text-3xl font-black leading-tight text-foreground sm:text-4xl">
                                        One place.
                                        <br />
                                        More possibilities.
                                    </p>
                                    <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                                        A connected shopping experience for
                                        people who love discovering something
                                        new.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-2xl border border-border bg-background p-4">
                                    <BookOpen className="size-5 text-accent" />
                                    <p className="mt-3 text-sm font-bold text-foreground">
                                        Discover
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Find something new
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-border bg-background p-4">
                                    <ShieldCheck className="size-5 text-accent" />
                                    <p className="mt-3 text-sm font-bold text-foreground">
                                        Shop confidently
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        A smoother journey
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="about-float absolute -left-5 top-20 hidden items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-xl sm:flex">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                <HeartHandshake className="size-5" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-foreground">
                                    Built around people
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Buyers & sellers
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[.2em] text-accent">
                        Our purpose
                    </p>
                    <h2 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-5xl">
                        Making online shopping feel
                        <span className="text-primary"> effortless.</span>
                    </h2>
                    <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
                        We believe shopping online should feel simple,
                        accessible and enjoyable. PixelMart is designed to
                        connect people with products and give sellers the tools
                        to manage their marketplace journey.
                    </p>
                </div>

                <div className="mt-14 grid gap-5 md:grid-cols-3">
                    {values.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.title}
                                className={`about-enter group rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 about-delay-${index + 1}`}
                            >
                                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-foreground transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Icon className="size-6" />
                                </div>
                                <h3 className="mt-7 text-xl font-extrabold text-foreground">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* Marketplace */}
            <section className="border-y border-border bg-secondary/50">
                <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-accent">
                            One marketplace, two experiences
                        </p>
                        <h2 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-5xl">
                            Built for both sides of shopping.
                        </h2>
                        <p className="mt-5 leading-8 text-muted-foreground">
                            Whether you are looking for your next favourite
                            product or building your own store, PixelMart brings
                            the essentials together.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-5 md:grid-cols-3">
                        {features.map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.number}
                                    className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                                >
                                    <span className="absolute right-6 top-5 text-5xl font-black text-primary/10 transition-colors group-hover:text-primary/20">
                                        {item.number}
                                    </span>
                                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-foreground">
                                        <Icon className="size-5" />
                                    </div>
                                    <h3 className="mt-8 text-xl font-extrabold text-foreground">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                        {item.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
                <div className="relative isolate overflow-hidden rounded-[32px] bg-foreground px-7 py-14 text-center sm:px-12 sm:py-20">
                    <div className="absolute -right-20 -top-32 -z-10 size-80 rounded-full bg-primary/30 blur-[90px]" />
                    <div className="absolute -bottom-40 -left-20 -z-10 size-80 rounded-full bg-accent/20 blur-[90px]" />

                    <div className="mx-auto max-w-2xl">
                        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                            <Sparkles className="size-7" />
                        </div>
                        <h2 className="mt-7 text-3xl font-black tracking-tight text-background sm:text-5xl">
                            Your next discovery starts here.
                        </h2>
                        <p className="mt-5 leading-8 text-background/65">
                            Explore the marketplace and find something worth
                            discovering today.
                        </p>
                        <Link
                            href="/explore"
                            className="group mt-9 inline-flex h-13 items-center gap-3 rounded-xl bg-primary px-7 text-sm font-extrabold text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            Start exploring
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
