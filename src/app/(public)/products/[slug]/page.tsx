'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Check,
    Clock3,
    Download,
    FileArchive,
    FileText,
    GraduationCap,
    Layers3,
    Loader2,
    LockKeyhole,
    ShieldCheck,
    ShoppingCart,
    Sparkles,
} from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { cartService } from '@/services/cart.service';
import { orderService } from '@/services/orders.service';
import { toast } from 'sonner';
import { productService } from '@/services/products.service';
import type { Product } from '@/types/product';
import { useParams, useRouter } from 'next/navigation';

const formatPrice = (amount: number) =>
    new Intl.NumberFormat('en-BD', {
        style: 'currency',
        currency: 'BDT',
        maximumFractionDigits: 0,
    }).format(amount);

const formatFileSize = (bytes: number) => {
    if (!bytes) return 'Not specified';

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const productTypeLabels: Record<string, string> = {
    course: 'Online Course',
    'source-code': 'Source Code',
    template: 'Template',
    ebook: 'E-book',
    'digital-asset': 'Digital Asset',
};

function ProductDetailsContent() {
    const params = useParams<{ slug: string }>();
    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [selectedImage, setSelectedImage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { data: session, isPending } = authClient.useSession();

    const userRole = (session?.user as { role?: string } | undefined)?.role;
    const isBuyer = userRole === 'buyer';

    const [purchaseLoading, setPurchaseLoading] = useState(false);
    const [cartLoading, setCartLoading] = useState(false);
    useEffect(() => {
        let active = true;

        const loadProduct = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await productService.getPublicBySlug(params.slug);

                if (!active) return;

                setProduct(data);
                setSelectedImage(data.imageUrl);
            } catch {
                if (active) {
                    setError('This product could not be found.');
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        if (params.slug) loadProduct();

        return () => {
            active = false;
        };
    }, [params.slug]);

    const handleAddToCart = async () => {
        if (isPending) return;

        if (!session) {
            router.push(
                `/login?callbackUrl=${encodeURIComponent(`/products/${product?.slug}`)}`,
            );
            return;
        }

        if (!isBuyer) {
            toast.error('Only buyers can add products to cart.');
            return;
        }

        if (!product) return;

        try {
            setCartLoading(true);

            await cartService.addItem(product._id);

            toast.success('Product added to cart!');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Could not add product to cart.',
            );
        } finally {
            setCartLoading(false);
        }
    };

    const handlePurchase = async () => {
        if (isPending || !product || purchaseLoading) return;

        if (!session) {
            router.push(
                `/login?callbackUrl=${encodeURIComponent(`/products/${product.slug}`)}`,
            );
            return;
        }

        if (!isBuyer) {
            toast.error('Only buyers can purchase products.');
            return;
        }

        try {
            setPurchaseLoading(true);

            // Buy Now purchases only this product.
            // It does not add anything to the cart.
            const result = await orderService.checkout(product._id);

            window.location.assign(result.checkoutUrl);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Unable to start checkout.',
            );

            setPurchaseLoading(false);
        }
    };

    if (loading) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center">
                <div className="flex items-center gap-3 text-muted-foreground">
                    <Loader2 className="animate-spin" size={22} />
                    Loading product...
                </div>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center border border-border bg-surface text-muted-foreground">
                    <FileArchive size={28} />
                </div>

                <h1 className="text-2xl font-black">Product not found</h1>

                <p className="mt-3 text-sm text-muted-foreground">
                    This product may have been removed or is no longer
                    available.
                </p>

                <Link
                    href="/products"
                    className="btn-pro mt-7 inline-flex items-center gap-2 px-6 py-3"
                >
                    Explore products
                    <ArrowRight size={17} />
                </Link>
            </main>
        );
    }

    const currentPrice = product.discountPrice ?? product.price;

    const discountPercentage =
        product.discountPrice && product.price > product.discountPrice
            ? Math.round(
                  ((product.price - product.discountPrice) / product.price) *
                      100,
              )
            : 0;

    const images = Array.from(
        new Set(
            [product.imageUrl, ...(product.previewImages ?? [])].filter(
                Boolean,
            ),
        ),
    );

    const isCourse = product.productType === 'course';

    const totalLessons =
        product.courseDetails?.modules?.reduce(
            (total, module) => total + (module.lessons?.length ?? 0),
            0,
        ) ?? 0;

    return (
        <main className="min-h-screen overflow-hidden pb-20">
            <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
                <Link
                    href="/products"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary"
                >
                    <ArrowLeft
                        size={17}
                        className="transition-transform group-hover:-translate-x-1"
                    />
                    Back to marketplace
                </Link>

                <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
                    {/* Product gallery */}
                    <section className="min-w-0">
                        <div className="relative aspect-[4/3] overflow-hidden border border-border bg-surface">
                            <Image
                                src={selectedImage || product.imageUrl}
                                alt={product.title}
                                fill
                                priority
                                unoptimized
                                sizes="(max-width: 1024px) 100vw, 60vw"
                                className="object-cover"
                            />

                            <div className="absolute left-5 top-5 border border-accent/30 bg-background/90 px-3 py-2 text-xs font-bold tracking-wider text-accent uppercase backdrop-blur">
                                {
                                    productTypeLabels[
                                        product.productType ?? 'digital-asset'
                                    ]
                                }
                            </div>
                        </div>

                        {images.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                                {images.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        onClick={() => setSelectedImage(image)}
                                        className={`relative aspect-[4/3] overflow-hidden border transition ${
                                            selectedImage === image
                                                ? 'border-primary'
                                                : 'border-border opacity-65 hover:opacity-100'
                                        }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.title} preview ${index + 1}`}
                                            fill
                                            unoptimized
                                            sizes="150px"
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Description */}
                        <section className="mt-12">
                            <div className="flex items-center gap-3">
                                <span className="h-7 w-1 bg-primary" />
                                <h2 className="text-xl font-black">
                                    About this product
                                </h2>
                            </div>

                            {product.shortDescription && (
                                <p className="mt-6 text-base leading-8 text-foreground">
                                    {product.shortDescription}
                                </p>
                            )}

                            <div className="mt-4 whitespace-pre-line text-sm leading-8 text-muted-foreground">
                                {product.description}
                            </div>
                        </section>

                        {/* Course information */}
                        {isCourse && product.courseDetails && (
                            <section className="mt-12">
                                <div className="flex items-center gap-3">
                                    <span className="h-7 w-1 bg-accent" />
                                    <h2 className="text-xl font-black">
                                        What you will learn
                                    </h2>
                                </div>

                                {product.courseDetails.learningOutcomes
                                    ?.length ? (
                                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                        {product.courseDetails.learningOutcomes.map(
                                            (item, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-start gap-3 border border-border bg-surface p-4"
                                                >
                                                    <Check
                                                        size={17}
                                                        className="mt-1 shrink-0 text-accent"
                                                    />
                                                    <p className="text-sm leading-6">
                                                        {item}
                                                    </p>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ) : (
                                    <p className="mt-5 text-sm text-muted-foreground">
                                        Course learning outcomes will be
                                        available soon.
                                    </p>
                                )}

                                {product.courseDetails.requirements?.length ? (
                                    <div className="mt-8">
                                        <h3 className="font-bold">
                                            Requirements
                                        </h3>

                                        <ul className="mt-4 space-y-3">
                                            {product.courseDetails.requirements.map(
                                                (item, index) => (
                                                    <li
                                                        key={index}
                                                        className="flex items-start gap-3 text-sm text-muted-foreground"
                                                    >
                                                        <Check
                                                            size={16}
                                                            className="mt-0.5 text-accent"
                                                        />
                                                        {item}
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </div>
                                ) : null}
                            </section>
                        )}

                        {/* Curriculum */}
                        {isCourse && product.courseDetails?.modules?.length ? (
                            <section className="mt-12">
                                <div className="flex items-center justify-between gap-4">
                                    <h2 className="text-xl font-black">
                                        Course curriculum
                                    </h2>

                                    <span className="text-xs text-muted-foreground">
                                        {product.courseDetails.modules.length}{' '}
                                        modules · {totalLessons} lessons
                                    </span>
                                </div>

                                <div className="mt-6 space-y-3">
                                    {product.courseDetails.modules.map(
                                        (module, moduleIndex) => (
                                            <div
                                                key={moduleIndex}
                                                className="border border-border bg-card"
                                            >
                                                <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-4">
                                                    <h3 className="font-bold">
                                                        {String(
                                                            moduleIndex + 1,
                                                        ).padStart(2, '0')}
                                                        . {module.title}
                                                    </h3>

                                                    <span className="text-xs text-muted-foreground">
                                                        {module.lessons.length}{' '}
                                                        lessons
                                                    </span>
                                                </div>

                                                <div className="divide-y divide-border">
                                                    {module.lessons.map(
                                                        (
                                                            lesson,
                                                            lessonIndex,
                                                        ) => (
                                                            <div
                                                                key={
                                                                    lessonIndex
                                                                }
                                                                className="flex items-center justify-between gap-4 px-5 py-4"
                                                            >
                                                                <div className="flex min-w-0 items-center gap-3">
                                                                    <BookOpen
                                                                        size={
                                                                            16
                                                                        }
                                                                        className="shrink-0 text-muted-foreground"
                                                                    />

                                                                    <span className="truncate text-sm">
                                                                        {
                                                                            lesson.title
                                                                        }
                                                                    </span>
                                                                </div>

                                                                <div className="flex shrink-0 items-center gap-3">
                                                                    {lesson.isPreview && (
                                                                        <span className="text-[10px] font-bold tracking-wider text-accent uppercase">
                                                                            Preview
                                                                        </span>
                                                                    )}

                                                                    {lesson.duration && (
                                                                        <span className="text-xs text-muted-foreground">
                                                                            {
                                                                                lesson.duration
                                                                            }
                                                                        </span>
                                                                    )}

                                                                    {!lesson.isPreview && (
                                                                        <LockKeyhole
                                                                            size={
                                                                                14
                                                                            }
                                                                            className="text-muted-foreground"
                                                                        />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </section>
                        ) : null}
                    </section>

                    {/* Purchase panel */}
                    <aside className="lg:sticky lg:top-24 lg:h-fit">
                        <div className="border border-border bg-card p-6 sm:p-8">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="border border-accent/30 bg-accent/5 px-3 py-1.5 text-[10px] font-bold tracking-widest text-accent uppercase">
                                    {
                                        productTypeLabels[
                                            product.productType ??
                                                'digital-asset'
                                        ]
                                    }
                                </span>

                                {isCourse && (
                                    <span className="border border-border px-3 py-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                                        Lifetime access
                                    </span>
                                )}
                            </div>

                            <h1 className="mt-6 text-3xl leading-tight font-black tracking-tight sm:text-4xl">
                                {product.title}
                            </h1>

                            <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                {product.shortDescription ||
                                    'A digital product designed to help you create, learn and build faster.'}
                            </p>

                            {/* Price */}
                            <div className="mt-8 border-y border-border py-6">
                                <div className="flex flex-wrap items-end gap-3">
                                    <span className="text-4xl font-black tracking-tight text-primary">
                                        {formatPrice(currentPrice)}
                                    </span>

                                    {discountPercentage > 0 && (
                                        <>
                                            <span className="pb-1 text-lg text-muted-foreground line-through">
                                                {formatPrice(product.price)}
                                            </span>

                                            <span className="mb-1 border border-accent/30 bg-accent/10 px-2 py-1 text-xs font-bold text-accent">
                                                {discountPercentage}% OFF
                                            </span>
                                        </>
                                    )}
                                </div>

                                <p className="mt-2 text-xs text-muted-foreground">
                                    One-time payment · BDT
                                </p>
                            </div>

                            {/* Purchase actions */}
                            {/* Purchase actions */}
                            <div className="mt-7 space-y-3">
                                <button
                                    type="button"
                                    onClick={handlePurchase}
                                    disabled={isPending || purchaseLoading}
                                    className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-6 py-4 text-sm font-bold text-primary-foreground shadow-[0_8px_30px_-10px_var(--color-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_-10px_var(--color-primary)] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {purchaseLoading ? (
                                        <>
                                            <Loader2 className="h-5 w-5 animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            Buy Now
                                            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                                                →
                                            </span>
                                        </>
                                    )}
                                </button>

                                {isBuyer && (
                                    <button
                                        type="button"
                                        onClick={handleAddToCart}
                                        disabled={isPending || cartLoading}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-6 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/60 hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {cartLoading ? (
                                            <>
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                Adding...
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                                                Add to Cart
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>

                            <div className="mt-7 space-y-4 border-t border-border pt-6">
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <ShieldCheck
                                        size={18}
                                        className="text-accent"
                                    />
                                    Secure checkout with Stripe
                                </div>

                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <Download
                                        size={18}
                                        className="text-accent"
                                    />
                                    {isCourse
                                        ? 'Access your course after payment'
                                        : 'Private download after payment'}
                                </div>

                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <LockKeyhole
                                        size={18}
                                        className="text-accent"
                                    />
                                    Protected buyer access
                                </div>
                            </div>
                        </div>

                        {/* Product information */}
                        <div className="mt-5 border border-border bg-surface p-6">
                            <h2 className="text-sm font-black tracking-wider uppercase">
                                Product information
                            </h2>

                            <div className="mt-5 space-y-4">
                                <InfoRow
                                    icon={<Layers3 size={16} />}
                                    label="Category"
                                    value={
                                        product.category ||
                                        product.categoryId ||
                                        'Digital product'
                                    }
                                />

                                <InfoRow
                                    icon={<FileText size={16} />}
                                    label="File type"
                                    value={
                                        product.file?.fileType ||
                                        (isCourse
                                            ? 'Online course'
                                            : 'Digital file')
                                    }
                                />

                                {product.file && (
                                    <InfoRow
                                        icon={<FileArchive size={16} />}
                                        label="File size"
                                        value={formatFileSize(
                                            product.file.fileSize,
                                        )}
                                    />
                                )}

                                {isCourse && (
                                    <>
                                        <InfoRow
                                            icon={<GraduationCap size={16} />}
                                            label="Level"
                                            value={
                                                product.courseDetails?.level ||
                                                'All levels'
                                            }
                                        />

                                        <InfoRow
                                            icon={<Clock3 size={16} />}
                                            label="Duration"
                                            value={
                                                product.courseDetails
                                                    ?.duration ||
                                                `${totalLessons} lessons`
                                            }
                                        />
                                    </>
                                )}

                                {product.courseDetails?.language && (
                                    <InfoRow
                                        icon={<BookOpen size={16} />}
                                        label="Language"
                                        value={product.courseDetails.language}
                                    />
                                )}
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Tags */}
                {product.tags?.length ? (
                    <section className="mt-16 border-t border-border pt-8">
                        <h2 className="text-sm font-black tracking-wider uppercase">
                            Related tags
                        </h2>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {product.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="border border-border bg-surface px-4 py-2 text-xs font-semibold text-muted-foreground"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </section>
                ) : null}

                <div className="mt-16 flex flex-col items-center border border-border bg-surface px-6 py-10 text-center">
                    <div className="flex h-12 w-12 items-center justify-center border border-primary/30 bg-primary/10 text-primary">
                        <Sparkles size={22} />
                    </div>

                    <h2 className="mt-5 text-xl font-black">
                        Ready to get started?
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                        Get access to this digital product and start creating
                        something great.
                    </p>

                    <button
                        type="button"
                        onClick={handlePurchase}
                        className="btn-pro mt-6 inline-flex items-center gap-3 px-7 py-3.5"
                    >
                        Get this product
                        <ArrowRight size={17} />
                    </button>
                </div>
            </div>
        </main>
    );
}

export default function ProductDetailsPage() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-[70vh] items-center justify-center">
                    <div className="flex items-center gap-3 text-muted-foreground">
                        <Loader2 className="animate-spin" size={22} />
                        Loading product...
                    </div>
                </main>
            }
        >
            <ProductDetailsContent />
        </Suspense>
    );
}

function InfoRow({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
                {icon}
                {label}
            </div>

            <span className="text-right font-semibold">{value}</span>
        </div>
    );
}
