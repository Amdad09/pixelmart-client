import Link from 'next/link';
import {
    ArrowDownToLine,
    ArrowRight,
    ArrowUpRight,
    Code2,
    FileArchive,
    GraduationCap,
    Layers3,
    ShieldCheck,
    Sparkles,
    Zap,
} from 'lucide-react';

const categories = [
    {
        icon: Code2,
        title: 'Source Code',
        description: 'Ready-to-use projects',
        className: 'hero-category-code',
    },
    {
        icon: GraduationCap,
        title: 'Courses',
        description: 'Learn something new',
        className: 'hero-category-course',
    },
    {
        icon: Layers3,
        title: 'Templates',
        description: 'Build faster',
        className: 'hero-category-template',
    },
];

export default function HeroSection() {
    return (
        <main className="overflow-hidden">
            <section className="pixel-hero relative isolate">
                {/* Animated background */}
                <div className="pixel-hero-grid" aria-hidden="true" />
                <div
                    className="pixel-hero-glow pixel-hero-glow-one"
                    aria-hidden="true"
                />
                <div
                    className="pixel-hero-glow pixel-hero-glow-two"
                    aria-hidden="true"
                />

                <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:py-24">
                    {/* LEFT CONTENT */}
                    <div className="pixel-hero-content relative z-10 mx-auto w-full max-w-2xl lg:mx-0">
                        <div className="hero-enter hero-delay-1 inline-flex items-center gap-3 border border-accent/30 bg-accent/5 px-4 py-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                            </span>

                            <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase">
                                The Digital Marketplace
                            </span>

                            <Sparkles size={15} className="text-primary" />
                        </div>

                        <h1 className="hero-enter hero-delay-2 mt-8 text-5xl leading-[1.06] font-black tracking-[-0.065em] sm:text-6xl lg:text-[4.65rem] xl:text-[5.2rem]">
                            <span className="block">Ideas deserve</span>
                            <span className="block">better tools.</span>

                            <span className="hero-highlight relative mt-1 block w-fit text-primary">
                                Find yours here.
                                <span className="hero-highlight-line" />
                            </span>
                        </h1>

                        <p className="hero-enter hero-delay-3 mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                            Discover premium courses, source code, templates and
                            digital assets. Everything you need to learn, build
                            and create — all in one marketplace.
                        </p>

                        <div className="hero-enter hero-delay-4 mt-9 flex flex-col gap-4 sm:flex-row">
                            <Link
                                href="/products"
                                className="btn-pro group min-h-14 w-full gap-3 px-7 py-4 text-sm sm:w-auto"
                            >
                                Explore Marketplace
                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/dashboard/seller"
                                className="group inline-flex min-h-14 items-center justify-center gap-3 border border-border bg-surface px-7 py-4 text-sm font-bold transition-all duration-300 hover:border-accent hover:text-accent"
                            >
                                Start Selling
                                <ArrowRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>

                        {/* Trust indicators */}
                        <div className="hero-enter hero-delay-5 mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-border pt-7">
                            <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                                <ShieldCheck
                                    size={17}
                                    className="text-accent"
                                />
                                Secure Payments
                            </div>

                            <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                                <Zap size={17} className="text-primary" />
                                Instant Access
                            </div>

                            <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                                <ArrowDownToLine
                                    size={17}
                                    className="text-accent"
                                />
                                Digital Downloads
                            </div>
                        </div>
                    </div>

                    {/* RIGHT VISUAL */}
                    <div className="pixel-hero-visual relative mx-auto w-full max-w-[570px]">
                        <div className="hero-visual-glow" aria-hidden="true" />

                        {/* Floating top label */}
                        <div className="hero-float hero-float-label absolute -right-1 top-5 z-20 flex items-center gap-3 border border-accent/30 bg-card p-3 shadow-xl sm:-right-7">
                            <div className="flex h-10 w-10 items-center justify-center bg-accent/10 text-accent">
                                <ArrowDownToLine size={19} />
                            </div>
                            <div>
                                <p className="text-xs font-bold">
                                    Instant Download
                                </p>
                                <p className="mt-1 text-[10px] text-muted-foreground">
                                    Your files, ready to go
                                </p>
                            </div>
                        </div>

                        {/* Main product panel */}
                        <div className="hero-main-card relative z-10 border border-border bg-card p-4 shadow-2xl sm:p-6">
                            <div className="flex items-center justify-between border-b border-border pb-5">
                                <div>
                                    <p className="text-[10px] font-bold tracking-[0.22em] text-muted-foreground uppercase">
                                        PixelMart / Marketplace
                                    </p>
                                    <h2 className="mt-1.5 text-lg font-bold">
                                        Explore digital worlds.
                                    </h2>
                                </div>

                                <div className="flex h-11 w-11 items-center justify-center bg-primary text-primary-foreground">
                                    <Sparkles size={21} />
                                </div>
                            </div>

                            {/* Featured product */}
                            <div className="hero-featured relative mt-5 overflow-hidden border border-primary/25 bg-surface p-5 sm:p-7">
                                <div
                                    className="hero-featured-orb"
                                    aria-hidden="true"
                                />

                                <div className="relative z-10 flex items-start justify-between gap-4">
                                    <div>
                                        <div className="inline-flex items-center gap-2 border border-accent/25 bg-accent/10 px-3 py-1.5 text-[10px] font-bold tracking-widest text-accent uppercase">
                                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                            Digital Collection
                                        </div>

                                        <h3 className="mt-6 text-3xl leading-tight font-black tracking-tight sm:text-4xl">
                                            Create
                                            <br />
                                            without
                                            <br />
                                            <span className="text-primary">
                                                limits.
                                            </span>
                                        </h3>
                                    </div>

                                    <div className="hero-zip-icon flex h-20 w-20 shrink-0 items-center justify-center border border-primary/30 bg-primary/10 text-primary sm:h-28 sm:w-28">
                                        <FileArchive
                                            size={54}
                                            strokeWidth={1.25}
                                        />
                                    </div>
                                </div>

                                <div className="relative z-10 mt-8 flex items-center justify-between border-t border-border pt-4">
                                    <div>
                                        <p className="text-sm font-bold">
                                            Premium Source Code
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Downloadable digital product
                                        </p>
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground">
                                        <ArrowUpRight size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* Category cards */}
                            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                                {categories.map((category) => {
                                    const Icon = category.icon;

                                    return (
                                        <div
                                            key={category.title}
                                            className={`hero-category border border-border bg-surface p-3 sm:p-4 ${category.className}`}
                                        >
                                            <div className="flex h-10 w-10 items-center justify-center">
                                                <Icon size={21} />
                                            </div>

                                            <p className="mt-3 text-xs font-bold sm:text-sm">
                                                {category.title}
                                            </p>

                                            <p className="mt-1 hidden text-[10px] text-muted-foreground sm:block">
                                                {category.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                                <p className="text-[9px] font-bold tracking-[0.2em] text-muted-foreground uppercase sm:text-[10px]">
                                    Discover. Create. Grow.
                                </p>

                                <p className="text-xs font-black tracking-widest text-primary">
                                    PM / 001
                                </p>
                            </div>
                        </div>

                        {/* Floating bottom label */}
                        <div className="hero-float hero-float-bottom absolute -bottom-6 -left-1 z-20 border border-primary/30 bg-card px-4 py-3 shadow-xl sm:-left-7">
                            <p className="text-[10px] font-bold tracking-widest text-primary uppercase">
                                Made for creators
                            </p>
                            <p className="mt-1 text-xs font-semibold">
                                Buy. Sell. Build.
                            </p>
                        </div>

                        {/* Decorative orbit */}
                        <div className="hero-orbit" aria-hidden="true">
                            <span />
                        </div>
                    </div>
                </div>

                {/* Bottom scroll indicator */}
                <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase md:flex">
                    <span className="h-px w-8 bg-border" />
                    Scroll to explore
                    <span className="h-px w-8 bg-border" />
                </div>
            </section>
        </main>
    );
}
