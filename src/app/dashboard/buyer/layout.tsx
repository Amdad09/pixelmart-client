import type { ReactNode } from 'react';
import BuyerGuard from '@/features/dashboard/BuyerGuard';

export const instant = false;

export default function BuyerLayout({ children }: { children: ReactNode }) {
    return <BuyerGuard>{children}</BuyerGuard>;
}
