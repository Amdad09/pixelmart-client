import { cn } from '@/lib/utils';
import ThemeProvider from '@/providers/ThemeProvider';
import ToasterProvider from '@/providers/ToasterProvider';
import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist, Inter } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/providers/QueryProvider';
import FloatingShoppingAssistant from '@/features/ai/FloatingShoppingAssistant';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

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
        <html
            lang="en"
            suppressHydrationWarning
            className={cn('font-sans', geist.variable)}
        >
            <body className={`${inter.variable} ${bricolage.variable}`}>
                <ThemeProvider>
                    <QueryProvider>
                        {children}
                        <FloatingShoppingAssistant />
                        <ToasterProvider />
                    </QueryProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
