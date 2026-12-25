import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SiFacebook, SiGithub, SiLinkerd, SiYoutube } from '@icons-pack/react-simple-icons';
const footerLinks = {
    marketplace: [
        { label: 'Explore Products', href: '/explore' },
        { label: 'Become a Seller', href: '/become-a-seller' },
    ],
    company: [
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms' },
    ],
};

export default function Footer() {
    return (
        <footer className="border-t bg-card">
            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link
                            href="/"
                            className="text-2xl font-bold tracking-tight"
                        >
                            Pixel<span className="text-primary">Mart</span>
                        </Link>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
                            Discover quality digital products, support
                            independent creators, and turn your creativity into
                            something valuable.
                        </p>

                        <div className="mt-6 flex items-center gap-4">
                            <Link
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="text-muted-foreground transition-colors hover:text-primary"
                            >
                                <SiGithub size={19} />
                            </Link>
                            <Link
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="text-muted-foreground transition-colors hover:text-primary"
                            >
                                <SiLinkerd size={19} />
                            </Link>
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="text-muted-foreground transition-colors hover:text-primary"
                            >
                                <SiFacebook size={19} />
                            </Link>
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="text-muted-foreground transition-colors hover:text-primary"
                            >
                                <SiYoutube size={19} />
                            </Link>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-sm font-semibold">Marketplace</h3>
                        <ul className="mt-5 space-y-3">
                            {footerLinks.marketplace.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">Company</h3>
                        <ul className="mt-5 space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">Legal</h3>
                        <ul className="mt-5 space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted-foreground">
                        © 2026 PixelMart. All rights
                        reserved.
                        {/* © {new Date().getFullYear()} PixelMart. All rights
                        reserved. */}
                    </p>

                    <Link
                        href="/explore"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                        Start exploring <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
