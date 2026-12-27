'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
    ArrowRight,
    ArrowUpRight,
    BadgeCheck,
    Download,
    GraduationCap,
    Layers3,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Store,
    Zap,
    Code2,
    Palette,
} from 'lucide-react';

import ProductGrid from '@/features/products/ProductGrid';
import { productService } from '@/services/products.service';
import { apiGet } from '@/lib/api';

import ScrollReveal from '@/components/home/ScrollReveal';

import type { Product } from '@/types/product';
import type { ApiResponse, Category } from '@/types/category';

const categoryIcons = [Code2, GraduationCap, Layers3, Palette];

const benefits = [
    {
        icon: ShieldCheck,
        title: 'Secure Payments',
        description:
            'Shop confidently with secure checkout and protected payment processing.',
    },
    {
        icon: Download,
        title: 'Instant Downloads',
        description:
            'Get access to your purchased digital products without waiting.',
    },
    {
        icon: BadgeCheck,
        title: 'Quality Products',
        description:
            'Discover products reviewed and approved before reaching the marketplace.',
    },
    {
        icon: Zap,
        title: 'Built for Creators',
        description:
            'Find useful resources to learn, create and build something great.',
    },
];

const steps = [
    {
        number: '01',
        icon: ShoppingBag,
        title: 'Explore',
        description: 'Browse digital products and find what you need.',
    },
    {
        number: '02',
        icon: ShieldCheck,
        title: 'Purchase',
        description: 'Complete your purchase through secure checkout.',
    },
    {
        number: '03',
        icon: Download,
        title: 'Download',
        description: 'Access your purchased files from your account.',
    },
];

export default function HomeSections() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [categoryProducts, setCategoryProducts] = useState<
        Record<string, Product[]>
    >({});

    const [loading, setLoading] = useState(true);
    const [categoryLoading, setCategoryLoading] = useState(true);
    const [categoryProductsLoading, setCategoryProductsLoading] =
        useState(true);

    useEffect(() => {
        let active = true;

        const loadProducts = async () => {
            try {
                const result = await productService.getPublicProducts({
                    page: 1,
                    limit: 8,
                    sort: 'latest',
                });

                if (active) {
                    setProducts(result.products);
                }
            } catch (error) {
                console.error('Failed to load homepage products:', error);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        const loadCategories = async () => {
            try {
                const response =
                    await apiGet<ApiResponse<Category[]>>('/api/categories');

                if (!active) return;

                setCategories(response.data);

                const results = await Promise.all(
                    response.data.map(async (category) => {
                        try {
                            const result =
                                await productService.getPublicProducts({
                                    page: 1,
                                    limit: 4,
                                    categoryId: category._id,
                                    sort: 'latest',
                                });

                            return [category._id, result.products] as const;
                        } catch (error) {
                            console.error(
                                `Failed to load products for ${category.name}:`,
                                error,
                            );

                            return [category._id, []] as const;
                        }
                    }),
                );

                if (active) {
                    setCategoryProducts(Object.fromEntries(results));
                }
            } catch (error) {
                console.error('Failed to load homepage categories:', error);
            } finally {
                if (active) {
                    setCategoryLoading(false);
                    setCategoryProductsLoading(false);
                }
            }
        };

        loadProducts();
        loadCategories();

        return () => {
            active = false;
        };
    }, []);

    return (
        <div className="overflow-hidden">
            {/* CATEGORY PRODUCTS */}
            <section className="border-y border-border bg-secondary/40 py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <ScrollReveal>
                        <div className="mb-16 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>
                                <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-accent uppercase">
                                    <span className="h-px w-7 bg-accent" />
                                    Explore Categories
                                </p>

                                <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                    Find your next
                                    <span className="text-primary">
                                        {' '}
                                        big idea.
                                    </span>
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                                    Explore digital resources designed to help
                                    you learn, create and build faster.
                                </p>
                            </div>

                            <Link
                                href="/products"
                                className="group inline-flex items-center gap-2 text-sm font-bold transition-colors hover:text-primary"
                            >
                                Explore marketplace
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </ScrollReveal>

                    {categoryLoading || categoryProductsLoading ? (
                        <div className="space-y-16">
                            {Array.from({ length: 2 }).map((_, index) => (
                                <div key={index} className="space-y-6">
                                    <div className="h-8 w-48 animate-pulse bg-card" />
                                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                                        {Array.from({ length: 4 }).map(
                                            (_, productIndex) => (
                                                <div
                                                    key={productIndex}
                                                    className="h-64 animate-pulse border border-border bg-card"
                                                />
                                            ),
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : categories.length > 0 ? (
                        <div className="space-y-24">
                            {categories.map((category, index) => {
                                const categoryItems =
                                    categoryProducts[category._id] || [];

                                if (categoryItems.length === 0) {
                                    return null;
                                }

                                const Icon =
                                    categoryIcons[index % categoryIcons.length];

                                const categoryUrl = `/products?categoryId=${category._id}`;

                                return (
                                    <ScrollReveal
                                        key={category._id}
                                        delay={(index % 3) * 100}
                                    >
                                        <div className="space-y-8">
                                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                                                <Link
                                                    href={categoryUrl}
                                                    className="group flex items-start gap-4"
                                                >
                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-primary/20 bg-primary/10 text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                                                        <Icon size={23} />
                                                    </div>

                                                    <div>
                                                        <h3 className="text-2xl font-black tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
                                                            {category.name}
                                                        </h3>

                                                        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                                                            {category.description ||
                                                                `Explore our ${category.name.toLowerCase()} collection.`}
                                                        </p>
                                                    </div>
                                                </Link>

                                                <Link
                                                    href={categoryUrl}
                                                    className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold transition-colors hover:text-primary"
                                                >
                                                    View All
                                                    <ArrowRight
                                                        size={17}
                                                        className="transition-transform group-hover:translate-x-1"
                                                    />
                                                </Link>
                                            </div>

                                            <ProductGrid
                                                products={categoryItems}
                                                loading={false}
                                            />

                                            <div className="flex justify-center border-b border-border pb-2">
                                                <Link
                                                    href={categoryUrl}
                                                    className="group inline-flex items-center gap-2 text-xs font-bold tracking-widest text-muted-foreground uppercase transition-colors hover:text-primary"
                                                >
                                                    Explore {category.name}
                                                    <ArrowUpRight
                                                        size={15}
                                                        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                                    />
                                                </Link>
                                            </div>
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="border border-border bg-card py-12 text-center text-sm text-muted-foreground">
                            Categories will appear here soon.
                        </p>
                    )}
                </div>
            </section>

            {/* LATEST PRODUCTS */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <ScrollReveal>
                        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>
                                <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-accent uppercase">
                                    <span className="h-px w-7 bg-accent" />
                                    Freshly Added
                                </p>

                                <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                    Latest from
                                    <span className="text-primary">
                                        {' '}
                                        creators.
                                    </span>
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                                    Discover the latest approved digital
                                    products from creators on PixelMart.
                                </p>
                            </div>

                            <Link
                                href="/products"
                                className="group inline-flex items-center gap-2 text-sm font-bold transition-colors hover:text-primary"
                            >
                                Explore marketplace
                                <ArrowRight
                                    size={17}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <ProductGrid products={products} loading={loading} />
                    </ScrollReveal>
                </div>
            </section>

            {/* WHY PIXELMART */}
            <section className="border-y border-border bg-secondary/40 py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <ScrollReveal>
                        <div className="mx-auto mb-16 max-w-2xl text-center">
                            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-accent uppercase">
                                The PixelMart Advantage
                            </p>

                            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                More than a marketplace.
                                <span className="text-primary">
                                    {' '}
                                    A better way to create.
                                </span>
                            </h2>

                            <p className="mt-5 text-sm leading-7 text-muted-foreground">
                                Everything you need for a smoother digital
                                shopping experience.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <ScrollReveal
                                    key={benefit.title}
                                    delay={index * 100}
                                >
                                    <div className="group h-full bg-card p-7 transition-colors hover:bg-surface">
                                        <div className="mb-7 flex h-12 w-12 items-center justify-center border border-primary/20 bg-primary/10 text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                                            <Icon size={22} />
                                        </div>

                                        <p className="mb-3 text-xs font-bold tracking-widest text-muted-foreground">
                                            0{index + 1}
                                        </p>

                                        <h3 className="text-lg font-bold">
                                            {benefit.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <ScrollReveal>
                        <div className="mb-16 text-center">
                            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-accent uppercase">
                                Simple Process
                            </p>

                            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                From discovery to download.
                            </h2>

                            <p className="mt-4 text-sm text-muted-foreground">
                                Three simple steps. That&apos;s all it takes.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid gap-10 md:grid-cols-3">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <ScrollReveal
                                    key={step.number}
                                    delay={index * 120}
                                >
                                    <div className="relative h-full border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                                        <div className="mb-8 flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center bg-primary/10 text-primary">
                                                <Icon size={25} />
                                            </div>

                                            <span className="font-mono text-4xl font-black text-border">
                                                {step.number}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold">
                                            {step.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                            {step.description}
                                        </p>

                                        {index !== 2 && (
                                            <ArrowRight
                                                size={22}
                                                className="absolute -right-7 top-1/2 hidden -translate-y-1/2 text-primary lg:block"
                                            />
                                        )}
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SELLER CTA */}
            <section className="px-5 pb-20 sm:px-8">
                <ScrollReveal>
                    <div className="relative mx-auto max-w-7xl overflow-hidden border border-accent/30 bg-surface px-7 py-16 sm:px-14 lg:px-20">
                        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />

                        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
                            <div className="max-w-2xl">
                                <p className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-accent uppercase">
                                    <Store size={16} />
                                    For Digital Creators
                                </p>

                                <h2 className="text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                                    Have something
                                    <span className="text-primary">
                                        {' '}
                                        worth sharing?
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                                    Turn your skills and digital creations into
                                    opportunities. Start selling your products
                                    on PixelMart.
                                </p>
                            </div>

                            <Link
                                href="/become-a-seller"
                                className="btn-pro group inline-flex min-h-14 items-center justify-center gap-3 px-7 py-4 text-sm"
                            >
                                Become a Seller
                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* FINAL CTA */}
            <section className="border-t border-border py-24">
                <ScrollReveal>
                    <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
                        <Sparkles
                            size={28}
                            className="mx-auto mb-6 text-primary"
                        />

                        <h2 className="text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                            Your next great idea
                            <span className="text-primary"> starts here.</span>
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                            Explore digital products, discover new possibilities
                            and find the tools to bring your ideas to life.
                        </p>

                        <Link
                            href="/products"
                            className="btn-pro group mx-auto mt-9 inline-flex min-h-14 items-center justify-center gap-3 px-8 py-4 text-sm"
                        >
                            Explore PixelMart
                            <ArrowUpRight
                                size={19}
                                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </ScrollReveal>
            </section>
        </div>
    );
}
