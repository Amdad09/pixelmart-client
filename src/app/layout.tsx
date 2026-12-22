import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter, Geist } from 'next/font/google';
import ThemeProvider from '@/providers/ThemeProvider';
import './globals.css';
import ToasterProvider from '@/providers/ToasterProvider';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
});

const bricolage = Bricolage_Grotesque({
    subsets: ['latin'],
    variable: '--font-heading',
});

export const metadata: Metadata = {
    title: 'PixelMart | Digital Marketplace',
    description: 'Discover, buy and sell digital products on PixelMart.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
            <body className={`${inter.variable} ${bricolage.variable}`}>
                <ThemeProvider>{children}<ToasterProvider/></ThemeProvider>
            </body>
        </html>
    );
}
