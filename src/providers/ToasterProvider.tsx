/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { useTheme } from 'next-themes';

export default function ToasterProvider() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <Toaster
            position="top-right"
            theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
            richColors
            closeButton
            duration={2000}
        />
    );
}
