import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { formatDate, readingTime, type Article } from "@/lib/posts";

export function BlogCard({ post }: { post: Article }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-navy">
        {post.cover && (
          <Image
            src={post.cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-105"
            unoptimized={post.cover.endsWith(".svg")}
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy backdrop-blur">{post.category}</span>
      </div>
      <div className="mt-6 flex items-center gap-3 text-sm text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden className="size-1 rounded-full bg-muted/50" />
        <span className="inline-flex items-center gap-1.5">
          <Clock aria-hidden className="size-3.5" /> {readingTime(post)} min read
        </span>
      </div>
      <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-navy transition-colors group-hover:text-red">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 line-clamp-2 leading-relaxed text-muted">{post.excerpt}</p>
    </article>
  );
}
