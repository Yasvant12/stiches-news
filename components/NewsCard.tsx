"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const CATEGORY_STYLES = {
  Technology: "bg-indigo-100 text-indigo-600",
  World: "bg-teal-100 text-teal-700",
  Business: "bg-amber-100 text-amber-700",
  Sports: "bg-green-100 text-green-700",
  Science: "bg-purple-100 text-purple-700",
  Politics: "bg-rose-100 text-rose-600",
  Culture:    "bg-pink-100 text-pink-700",
} as const;

type Category = keyof typeof CATEGORY_STYLES;

/**
 * NewsCard component
 *
 * Props:
 *  - title: string
 *  - description: string
 *  - category: string       — e.g. "Technology", "World"
 *  - author: string
 *  - publishedAt: string    — ISO date string
 *  - imageUrl: string
 *  - articleUrl: string
 *  - readTime: number       — minutes
 *  - variant: 'default' | 'featured'
 */
export default function NewsCard({
  title = "Breaking: Major Development Shakes Global Markets",
  description = "A significant event has emerged that could reshape the landscape of international trade and affect millions of people across the globe.",
  category = "World",
  author = "Jane Doe",
  publishedAt = "2024-01-01T00:00:00.000Z",
  imageUrl = "https://picsum.photos/seed/news/800/450",
  articleUrl = "#",
  readTime = 4,
  variant = "default",
}: {
  title?: string;
  description?: string;
  category?: Category;
  author?: string;
  publishedAt?: string;
  imageUrl?: string;
  articleUrl?: string;
  readTime?: number;
  variant?: "default" | "featured";
}) {
  const [bookmarked, setBookmarked] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formattedDate = (() => {
    if (!publishedAt) return "";

    const date = new Date(publishedAt);

    if (Number.isNaN(date.getTime())) {
      return publishedAt;
    }

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  })();

  const badgeClass = CATEGORY_STYLES[category] ?? "bg-slate-100 text-slate-500";

  const isFeatured = variant === "featured";

  return (
    <article
      className={`group font-sans bg-white rounded-2xl overflow-hidden border border-slate-100
                  shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200
                  ${isFeatured ? "flex flex-row max-h-64" : "flex flex-col"}`}
    >
      {/* ── Image ── */}
      <div
        className={`relative overflow-hidden bg-slate-100 flex-shrink-0
                    ${isFeatured ? "w-[42%]" : "w-full aspect-video"}`}
      >
        {!imageError ? (
          <Image
            src={imageUrl}
            alt={title}
            width={800}
            height={450}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center
                          bg-linear-to-br from-slate-200 to-slate-300 text-slate-400"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}

        {/* Bookmark Button */}
        <button
          onClick={() => setBookmarked((b) => !b)}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark article"}
          className={`absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center
                      rounded-lg backdrop-blur-sm transition-all duration-150 border-0 cursor-pointer
                      ${
                        bookmarked
                          ? "bg-slate-900/80 text-amber-400"
                          : "bg-slate-900/60 text-white hover:bg-rose-600/90"
                      }`}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill={bookmarked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 min-w-0 p-4 sm:p-5">
        {/* Category Badge */}
        <div className="mb-2.5">
          <span
            className={`inline-block text-xs font-bold uppercase tracking-wider
                            px-2 py-0.5 rounded-md ${badgeClass}`}
          >
            {category}
          </span>
        </div>

        {/* Title */}
        <Link
          href={articleUrl}
          className={`font-bold text-slate-900 leading-snug mb-2 no-underline
                      hover:text-rose-600 transition-colors duration-150 line-clamp-3
                      ${isFeatured ? "text-lg line-clamp-2" : "text-base"}`}
        >
          {title}
        </Link>

        {/* Description */}
        <p
          className={`text-sm text-slate-500 leading-relaxed mb-0
                       ${isFeatured ? "line-clamp-3" : "line-clamp-2"}`}
        >
          {description}
        </p>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
          {/* Author */}
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-full bg-linear-to-br from-rose-500 to-purple-600
                            flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            >
              {author.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {author}
            </span>
          </div>

          {/* Time + Read */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>{formattedDate}</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full" />
            <span>{readTime} min read</span>
          </div>
        </div>

        {/* Read link */}
        <Link
          href={articleUrl}
          className="inline-flex items-center gap-1 mt-3 text-xs font-semibold
                     text-rose-600 hover:gap-2 transition-all duration-150 no-underline w-fit"
        >
          Read article
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
