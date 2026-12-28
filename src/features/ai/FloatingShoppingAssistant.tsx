'use client';

import { useState } from 'react';
import { Bot, Sparkles, X } from 'lucide-react';

import ShoppingAssistant from './ShoppingAssistant';

export default function FloatingShoppingAssistant() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-5 right-5 z-[100]">
            {isOpen && (
                <div className="absolute bottom-[76px] right-0 flex h-[min(600px,calc(100dvh-7rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl">
                    <header className="flex shrink-0 items-center justify-between border-b px-4 py-3">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <Bot className="size-5" />
                            </div>

                            <div>
                                <p className="font-semibold">PixelMart AI</p>
                                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <span className="size-2 rounded-full bg-green-500" />
                                    Shopping Assistant
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close assistant"
                            className="rounded-full p-2 transition hover:bg-muted"
                        >
                            <X className="size-5" />
                        </button>
                    </header>

                    <div className="min-h-0 flex-1 overflow-hidden">
                        <ShoppingAssistant />
                    </div>
                </div>
            )}

            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-label="Toggle AI assistant"
                className="group relative flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
                {isOpen ? (
                    <X className="size-7" />
                ) : (
                    <>
                        <Sparkles className="absolute right-3 top-3 size-4 opacity-80" />
                        <Bot className="size-8 transition-transform group-hover:scale-110" />
                    </>
                )}
            </button>
        </div>
    );
}
