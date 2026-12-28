'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowUp,
    Bot,
    MessageCircle,
    RotateCcw,
    UserRound,
    Loader2,
    ShoppingBag,
} from 'lucide-react';

import { aiService, type AIProduct } from '@/services/ai.service';

interface ChatMessage {
    id: number;
    role: 'assistant' | 'user';
    content: string;
    products?: AIProduct[];
}

const suggestions = [
    'Recommend some useful web development templates',
    'I need a professional portfolio website',
    'Show me some programming courses',
    'Find affordable digital products',
];

const formatPrice = (price: number) => `৳${price.toLocaleString('en-BD')}`;

const initialMessage: ChatMessage = {
    id: 1,
    role: 'assistant',
    content:
        "Hello! I'm PixelMart's AI Shopping Assistant. Tell me what you're looking for, and I'll help you discover the right digital products.",
};

export default function ShoppingAssistant() {
    const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);

    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = messagesContainerRef.current;

        if (container) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages, isLoading]);

    const handleSend = async (event?: FormEvent<HTMLFormElement>) => {
        event?.preventDefault();

        const prompt = message.trim();

        if (!prompt || isLoading) return;

        const userMessage: ChatMessage = {
            id: Date.now(),
            role: 'user',
            content: prompt,
        };

        setMessages((previous) => [...previous, userMessage]);
        setMessage('');
        setIsLoading(true);

        try {
            const response = await aiService.chat(prompt);

            const assistantMessage: ChatMessage = {
                id: Date.now() + 1,
                role: 'assistant',
                content: response.reply,
                products: response.products,
            };

            setMessages((previous) => [...previous, assistantMessage]);
        } catch (error) {
            setMessages((previous) => [
                ...previous,
                {
                    id: Date.now() + 1,
                    role: 'assistant',
                    content:
                        error instanceof Error
                            ? error.message
                            : 'Something went wrong. Please try again.',
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        if (isLoading) return;

        setMessages([
            {
                ...initialMessage,
                id: Date.now(),
                content:
                    'Hello again! What digital product are you looking for today?',
            },
        ]);

        setMessage('');
    };

    return (
        <div className="flex h-full min-h-0 flex-col bg-background">
            {/* New conversation action */}
            <div className="flex shrink-0 justify-end px-4 pt-3">
                <button
                    type="button"
                    onClick={handleReset}
                    disabled={isLoading}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-50"
                >
                    <RotateCcw size={13} />
                    New conversation
                </button>
            </div>

            {/* Scrollable messages */}
            <div
                ref={messagesContainerRef}
                className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4"
            >
                {messages.map((item) => (
                    <div
                        key={item.id}
                        className={`flex gap-2.5 ${
                            item.role === 'user'
                                ? 'justify-end'
                                : 'justify-start'
                        }`}
                    >
                        {item.role === 'assistant' && (
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Bot size={17} />
                            </div>
                        )}

                        <div
                            className={`min-w-0 max-w-[88%] space-y-3 ${
                                item.role === 'user'
                                    ? 'flex flex-col items-end'
                                    : ''
                            }`}
                        >
                            <div
                                className={`rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${
                                    item.role === 'user'
                                        ? 'rounded-tr-sm bg-primary text-primary-foreground'
                                        : 'rounded-tl-sm border bg-muted/40'
                                }`}
                            >
                                {item.content}
                            </div>

                            {item.products && item.products.length > 0 && (
                                <div className="w-full space-y-2">
                                    <p className="text-xs font-semibold text-muted-foreground">
                                        Recommended products
                                    </p>

                                    <div className="grid grid-cols-1 gap-3">
                                        {item.products.map((product) => (
                                            <Link
                                                key={product.id}
                                                href={`/products/${product.slug}`}
                                                className="group overflow-hidden rounded-xl border bg-card transition hover:border-primary/50 hover:shadow-md"
                                            >
                                                <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                                                    {product.imageUrl ? (
                                                        <Image
                                                            src={
                                                                product.imageUrl
                                                            }
                                                            alt={product.title}
                                                            fill
                                                            unoptimized
                                                            sizes="(max-width: 640px) 100vw, 400px"
                                                            className="object-cover transition duration-300 group-hover:scale-105"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-muted-foreground">
                                                            <ShoppingBag
                                                                size={28}
                                                            />
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="space-y-2 p-3">
                                                    <h3 className="line-clamp-2 text-sm font-semibold transition group-hover:text-primary">
                                                        {product.title}
                                                    </h3>

                                                    <p className="line-clamp-2 text-xs text-muted-foreground">
                                                        {
                                                            product.shortDescription
                                                        }
                                                    </p>

                                                    <div className="flex items-center gap-2">
                                                        <span className="font-bold text-primary">
                                                            {formatPrice(
                                                                product.discountPrice ??
                                                                    product.price,
                                                            )}
                                                        </span>

                                                        {product.discountPrice !==
                                                            null &&
                                                            product.discountPrice <
                                                                product.price && (
                                                                <span className="text-xs text-muted-foreground line-through">
                                                                    {formatPrice(
                                                                        product.price,
                                                                    )}
                                                                </span>
                                                            )}
                                                    </div>

                                                    <div className="flex items-center justify-between border-t pt-2 text-xs font-medium">
                                                        <span className="text-muted-foreground">
                                                            View product
                                                        </span>
                                                        <span className="text-primary">
                                                            →
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {item.role === 'user' && (
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                                <UserRound size={17} />
                            </div>
                        )}
                    </div>
                ))}

                {isLoading && (
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Bot size={17} />
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
                            <Loader2 size={15} className="animate-spin" />
                            Finding the right products...
                        </div>
                    </div>
                )}

                {/* Suggestions */}
                {messages.length === 1 && !isLoading && (
                    <div className="space-y-3 pt-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            Try asking
                        </p>

                        <div className="flex flex-col gap-2">
                            {suggestions.map((suggestion) => (
                                <button
                                    key={suggestion}
                                    type="button"
                                    onClick={() => setMessage(suggestion)}
                                    className="rounded-xl border px-3 py-2.5 text-left text-xs leading-5 transition hover:border-primary hover:bg-primary/5 hover:text-primary"
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Fixed input area */}
            <form
                onSubmit={handleSend}
                className="shrink-0 border-t bg-background px-3 py-3"
            >
                <div className="flex items-end gap-2 rounded-xl border bg-muted/20 p-2 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                    <textarea
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !event.shiftKey) {
                                event.preventDefault();
                                void handleSend();
                            }
                        }}
                        placeholder="Ask me anything..."
                        rows={1}
                        maxLength={500}
                        disabled={isLoading}
                        className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground disabled:opacity-50"
                    />

                    <button
                        type="submit"
                        disabled={!message.trim() || isLoading}
                        aria-label="Send message"
                        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {isLoading ? (
                            <Loader2 size={17} className="animate-spin" />
                        ) : (
                            <ArrowUp size={19} />
                        )}
                    </button>
                </div>

                <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <MessageCircle size={11} />
                        AI can make mistakes.
                    </span>

                    <span>{message.length}/500</span>
                </div>
            </form>
        </div>
    );
}
